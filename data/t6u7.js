/* How Modern IT Works · Unit 7 · IT support, and working in IT */
ICA.addUnit({
  id:"t6u7",
  track:"t6",
  n:7,
  title:"IT support, and working in IT",
  icon:"🛟",
  blurb:"The help desk from both sides. You sort and write tickets, ask questions that find the cause, explain technology with respect, and pass a problem on without losing the facts. You look at honest work with other people’s data and at dated job figures from several countries. Then you answer five tickets from people in five different moods.",
  goals:[
    "Sort help requests by impact and urgency, and write a ticket that someone can act on",
    "Ask questions that find a cause without blaming anyone",
    "Explain a technical problem so that a worried person knows what to do",
    "Write notes and handovers that save the next person time",
    "Handle other people’s data with a clear reason and an identity check",
    "Read job figures and course promises critically"
  ],
  read:[
    {
      book:"ofis",
      where:"Section 1.3 “Connections between Information Systems and Information Technology”",
      note:"What IT people and information systems people do, with a part on training."
    }
  ],
  checkpoint:[
    "t6u7-q02",
    "t6u7-q05",
    "t6u7-q08",
    "t6u7-q10",
    "t6u7-q15",
    "t6u7-q17",
    "t6u7-q21",
    "t6u7-q24",
    "t6u7-q28",
    "t6u7-q30",
    "t6u7-q34",
    "t6u7-q41"
  ],
  cpBank:[
    {
      id:"t6u7-cp01",
      lesson:"t6u7-l1",
      level:1,
      q:"At a hotel, a guest’s room has no hot water, and another guest would like an extra pillow. In help desk language, what are these?",
      options:[
        {
          t:"Two incidents, because both guests are unhappy and waiting",
          why:"The guest who wants a pillow has a normal request. Nothing in that room has stopped working."
        },
        {t:"Two service requests, because hotels offer both things", why:"A hotel offers hot water, but this guest’s water worked before and has stopped."},
        {
          t:"The water is a workaround, and the pillow is a fix",
          why:"A workaround is a temporary way to carry on. Here, two guests are only reporting what they need."
        },
        {
          t:"The water is an incident, and the pillow is a service request",
          ok:true,
          why:"The hot water should work, and it has failed. The other guest is asking for something normal."
        }
      ]
    },
    {
      id:"t6u7-cp02",
      lesson:"t6u7-l2",
      level:1,
      q:"Which sentence in a report gives the reader the most to work with?",
      options:[
        {t:"“The ticket machine has been acting strangely for a while”", why:"“Strangely” and “a while” could mean anything, so the reader doesn’t know where to start."},
        {t:"“The ticket machine shows ‘Card not read’ since 8:15”", ok:true, why:"The reader learns which machine it is, what the message says and when it started."},
        {t:"“I think that somebody has damaged the ticket machine again”", why:"The writer is guessing about the cause and doesn’t say what the machine does."},
        {t:"“Everyone is angry about the ticket machine this morning”", why:"The reader learns how people feel, but not what the machine does."}
      ]
    },
    {
      id:"t6u7-cp03",
      lesson:"t6u7-l6",
      level:1,
      q:"A library worker’s account can open every reader’s loan history. When may the worker open one?",
      options:[
        {t:"Whenever the library is quiet, for practice", why:"If the worker wants to practice, the library can use test records."},
        {t:"When a friend asks what a neighbor is reading", why:"Readers trust the library not to tell others what they borrow."},
        {t:"At any time, since the account was given these rights", why:"The rights only show what the worker is able to open. They don’t give the worker a reason to do it."},
        {t:"When a task needs it, such as a reader’s own question", ok:true, why:"The worker has a reason and could explain it later if somebody asked."}
      ]
    },
    {
      id:"t6u7-cp04",
      lesson:"t6u7-l5",
      level:2,
      q:"A night-shift worker writes, “Alarm in the cold room stopped after I unplugged the old fridge. It’s fine now.” What is missing if this should become a fix note?",
      options:[
        {t:"The name of the person who bought the old fridge", why:"Nobody needs to know who bought the fridge to understand why the alarm stopped."},
        {t:"An apology to the people who heard the alarm", why:"An apology may be polite, but it doesn’t belong in a fix note."},
        {
          t:"The cause, and a test of the alarm",
          ok:true,
          why:"Maybe the fridge caused a false alarm, or maybe the alarm is now off. The next person needs to know which."
        },
        {t:"A longer story about the whole night shift", why:"A longer story won’t help if the important facts are still missing."}
      ]
    },
    {
      id:"t6u7-cp05",
      lesson:"t6u7-l3",
      level:2,
      q:"In a school, video doesn’t play in rooms 11, 12 and 13. It plays in every other room, and the same laptops play it there. Where is the best place to look first?",
      options:[
        {t:"At something that the three rooms share", ok:true, why:"The same laptops work in other rooms, so the problem must have something to do with these three rooms."},
        {t:"At the laptops, which may need an update", why:"The same laptops play video in other rooms, so they’re probably fine."},
        {t:"At the video website, which may be down", why:"Video plays in the other rooms, so the website must be working."},
        {
          t:"At the teachers’ accounts, which may have the wrong permissions",
          why:"If an account were the problem, the teacher would have it in other rooms too."
        }
      ]
    },
    {
      id:"t6u7-cp06",
      lesson:"t6u7-l4",
      level:2,
      q:"A bank’s app says “Transaction declined.” A customer thinks that they’ve done something illegal. Which message is better?",
      options:[
        {
          t:"“Transaction declined. Error 51. See the terms of use for a list of codes.”",
          why:"The customer is already worried, and now they have to look up a code in a long document."
        },
        {
          t:"“Payment not completed. Your money hasn’t moved. Try another card.”",
          ok:true,
          why:"The customer learns that their money is safe and what they can do next."
        },
        {
          t:"“Payment declined. You should have checked your balance first.”",
          why:"The message blames the customer, and it may be wrong about the cause."
        },
        {
          t:"“Oops! Something funny happened to your payment!”",
          why:"The message sounds friendly, but the customer still doesn’t know where the money is."
        }
      ]
    },
    {
      id:"t6u7-cp07",
      lesson:"t6u7-l2",
      level:2,
      q:"A factory worker reports a problem with the time clock, and attaches a photo of the full screen. The photo also shows the names and sick days of 15 coworkers. What should the support worker do?",
      options:[
        {
          t:"Keep the photo as it is, because only IT staff will read the ticket",
          why:"Tickets are kept for a long time, and several people can open them. The private details would stay there."
        },
        {
          t:"Reject the ticket and ask the worker to follow the rules in the future",
          why:"The time clock really does have a problem. If you reject the ticket, the worker may not report the next one."
        },
        {
          t:"Replace it with a cropped photo, and tell the worker why, kindly",
          ok:true,
          why:"The photo still shows the problem, but the private details are gone. The worker also knows what to do next time."
        },
        {t:"Forward it to the 15 coworkers, so they know what was shared", why:"If you forward the photo, even more people see the private details."}
      ]
    },
    {
      id:"t6u7-cp08",
      lesson:"t6u7-l6",
      level:2,
      q:"A caller to a university help desk says that he is a professor at an airport. He needs his password reset in the next five minutes. What is the safest helpful answer?",
      options:[
        {
          t:"“I’ll call the number in our staff list now, and we’ll do it together.”",
          ok:true,
          why:"This is quick, and it’s safe because the caller didn’t give you that number himself."
        },
        {
          t:"“I’ll read you a new password now, but please change it when you land.”",
          why:"If the caller isn’t the professor, he now has the professor’s account."
        },
        {t:"“Tell me your old password first, so that I know it’s you.”", why:"A help desk should never ask anyone for a password."},
        {
          t:"“Professors must wait until they are back at the university.”",
          why:"If he really is the professor, there are safe ways to help him today."
        }
      ]
    },
    {
      id:"t6u7-cp09",
      lesson:"t6u7-l7",
      level:3,
      q:"Imagine a 2026 article that says, “Support jobs will shrink, so nobody should train for them.” The forecast behind it also shows thousands of openings each year. Which reply is fairest?",
      options:[
        {
          t:"“The article is wrong, because openings prove that the job is growing.”",
          why:"There can be openings because people leave, even while the total number of jobs falls."
        },
        {t:"“The article is right, because a falling total means no new workers.”", why:"When workers retire or move to another job, many of them still have to be replaced."},
        {
          t:"“Forecasts are only guesses, so they should be ignored completely.”",
          why:"Forecasts are uncertain, but they’re still more useful than a feeling."
        },
        {
          t:"“Both facts matter. Look at local ads, and at how many people apply.”",
          ok:true,
          why:"This reply uses the forecast and also looks at things the forecast can’t show."
        }
      ]
    },
    {
      id:"t6u7-cp10",
      lesson:"t6u7-l3",
      level:3,
      q:"A heating system fails on Mondays. The caretaker says that the new cleaner, who works on Sundays, must have broken it. What should you do first?",
      options:[
        {t:"Ask the cleaner why they break the heating every week", why:"You’d be accusing the cleaner, and nobody has shown that they did anything."},
        {
          t:"Ask what else happens on weekends, and look at the system on a Sunday",
          ok:true,
          why:"You test the caretaker’s idea, but you may also find another cause, such as a weekend timer."
        },
        {t:"Replace the heating system before the next Monday arrives", why:"A new system is expensive, and the cause may only be a setting."},
        {
          t:"Give the cleaner a different day, and close the ticket if Monday is fine",
          why:"The heating could be fine on one Monday by chance, and the cleaner would get the blame."
        }
      ]
    },
    {
      id:"t6u7-cp11",
      lesson:"t6u7-l5",
      level:3,
      q:"A handover says: “Phones at reception are dead since 7:30. Restarted, tried another cable. Please help.” What would improve it most?",
      options:[
        {t:"More polite words at the beginning and at the end", why:"The message is already polite. The next person needs more facts."},
        {t:"A guess about which company made the faulty phones", why:"Guessing who made the phones doesn’t help anyone find the fault."},
        {t:"The word “URGENT” in the subject line", why:"Everyone can see that dead phones at reception are urgent. The word doesn’t tell the reader anything new."},
        {
          t:"The test results, and whether other phones work",
          ok:true,
          why:"With the results, the next person doesn’t have to repeat the tests. They can also see how many phones are affected."
        }
      ]
    },
    {
      id:"t6u7-cp12",
      lesson:"t6u7-l1",
      level:3,
      q:"A help desk has one worker. A director asks for help with slides for a meeting in ten days and is annoyed to be third in line. How should the worker explain the order?",
      options:[
        {
          t:"“I’m sorry. I’ll do yours now, and the others can wait a little longer.”",
          why:"The director would go first because of a title, while other people can’t work at all."
        },
        {
          t:"“Everyone waits here, and I don’t have to explain my decisions.”",
          why:"The order may be right, but people accept it more easily when they know the reason."
        },
        {t:"“Two people can’t work at all. I’ll call you at 2:00.”", ok:true, why:"The director hears why others go first and when to expect a call."},
        {
          t:"“The system chose this order, so there’s nothing that I can do.”",
          why:"The worker chose the order, so the worker can also explain it."
        }
      ]
    }
  ],
  lessons:[
    {
      id:"t6u7-l1",
      title:"What a help desk does",
      minutes:55,
      hook:{
        q:"You work at an IT help desk. It is 8:50 on a Monday morning, and four messages are waiting. Which problem should you start with?",
        options:[
          "The director would like a second screen for the office",
          "The café can’t take card payments, and customers are waiting",
          "A teacher asks how to share a folder before next week",
          "A volunteer’s email signature shows an old phone number"
        ],
        answer:1,
        reveal:"**The café.** The problem stops several people’s work, and it is happening now. A director’s job title doesn’t move a second screen to the front of the line. Help desks sort by effect and by time, and this lesson shows you how."
      },
      goals:[
        "Describe what a help desk does, from the first message to a closed ticket",
        "Tell an incident from a service request",
        "Put tickets in order by impact and urgency, and explain the order",
        "Know what to expect, and what to give, when you ask for help"
      ],
      learn:[
        {
          h:"Monday, 8:50 a.m.",
          body:[
            {
              lead:"You have just sat down at the help desk, and four people already want your help. Who gets it first?"
            },
            "**Practice case:** a community center has three buildings: the main building, a classroom building and a café building. It has 24 staff and many volunteers. The IT team is two people, you and your manager. This is your list on Monday morning:",
            {
              table:[
                ["From", "Message"],
                ["The director", "“When you have a moment, I’d like a second screen.”"],
                ["The café manager", "“The card reader says NO CONNECTION. I have nine people in line.”"],
                ["An evening teacher", "“How do I share a folder with my class? They start next week.”"],
                ["The events coordinator", "“My email signature has the old phone number. Can you help?”"]
              ]
            },
            "It’s tempting to start with the director, because of the title. But ask yourself another question: who can’t work right now?",
            "That question changes the order. The café can’t take card payments. The other three can work normally while they wait."
          ]
        },
        {
          h:"More than fixing computers",
          body:[
            "Think of the front desk at a busy clinic. The person there doesn’t treat every patient. They listen, write things down, decide who can’t wait, and send people to the right room. A **[[it-help-desk|help desk]]** does the same for technology. Some organizations call it a *service desk*.",
            "Most messages are one of two kinds. IT teams in many countries use these names for them:",
            {
              table:[
                ["Kind", "What it means", "At the center"],
                [
                  "**Incident**",
                  "Something that worked has stopped or got worse. The goal is to get people working again quickly",
                  "The café’s card reader has no connection"
                ],
                [
                  "**[[it-service-request|Service request]]**",
                  "Someone needs something normal: access, equipment, information. Nothing is broken",
                  "A second screen, a new account, a how-to question"
                ]
              ]
            },
            "The line isn’t always clear. The University of Wisconsin–Madison gives a good example in its guide for its own IT staff. A password reset is a routine request. But if you can’t sign in, your work has stopped, and that is an incident too. When in doubt, ask what the person can’t do.",
            "A help desk also does something that nobody asks for. It sees everybody’s problems, so it can notice patterns. One slow laptop is a slow laptop. Six slow laptops in the same building on the same morning are a clue."
          ]
        },
        {
          h:"The path of a ticket",
          body:[
            "Each problem becomes a [[support-ticket|support ticket]]: a numbered record that stays open until the problem is solved.",
            {
              fig:"<svg viewBox=\"0 0 340 430\"><defs><marker id=\"t6f-u7l1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"20\" y=\"8\" width=\"300\" height=\"40\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"32.5\" text-anchor=\"middle\">A message, call or visit comes in</text><path class=\"d-ink\" d=\"M170 50 L170 64\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l1)\"/><rect class=\"d-lup\" x=\"20\" y=\"68\" width=\"300\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"88\" text-anchor=\"middle\">1 Log it</text><text class=\"s\" x=\"170\" y=\"105\" text-anchor=\"middle\">number, name, time, exact words</text><path class=\"d-ink\" d=\"M170 118 L170 132\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l1)\"/><rect class=\"d-lup\" x=\"20\" y=\"136\" width=\"300\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"156\" text-anchor=\"middle\">2 Sort it</text><text class=\"s\" x=\"170\" y=\"173\" text-anchor=\"middle\">incident or request? how urgent?</text><path class=\"d-ink\" d=\"M170 186 L170 200\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l1)\"/><rect class=\"d-lup\" x=\"20\" y=\"204\" width=\"300\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"224\" text-anchor=\"middle\">3 Work on it</text><text class=\"s\" x=\"170\" y=\"241\" text-anchor=\"middle\">ask, test, fix</text><path class=\"d-ink\" d=\"M170 254 L170 268\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l1)\"/><rect class=\"d-sage\" x=\"20\" y=\"272\" width=\"300\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"292\" text-anchor=\"middle\">4 Check with the person</text><text class=\"s\" x=\"170\" y=\"309\" text-anchor=\"middle\">“Does it work for you now?”</text><path class=\"d-ink\" d=\"M170 322 L170 336\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l1)\"/><rect class=\"d-soft\" x=\"20\" y=\"340\" width=\"300\" height=\"34\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"361.5\" text-anchor=\"middle\">5 Close it, and save what you learned</text><path class=\"d-ink\" d=\"M20 296 L8 296 L8 228 L16 228\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l1)\"/><text class=\"s\" x=\"170\" y=\"398\" text-anchor=\"middle\">If the answer in step 4 is no, go back to step 3.</text><text class=\"s\" x=\"170\" y=\"416\" text-anchor=\"middle\">Closing without asking hides problems.</text></svg>",
              alt:"A flow chart of a ticket’s path. A message, call or visit comes in. One, log it: number, name, time, exact words. Two, sort it: incident or request, and how urgent. Three, work on it: ask, test, fix. Four, check with the person: does it work for you now? Five, close it and save what you learned. If the answer in step four is no, an arrow goes back to step three.",
              cap:"The number matters less than the record. Anyone can open the ticket and see what has happened so far."
            },
            "Why write it down, when the café manager is standing in front of you? Because you may be ill tomorrow. Because your manager may remember that the same thing happened in June. And because “I told someone last week” is hard to prove without a record."
          ]
        },
        {
          h:"Who goes first?",
          body:[
            "Two questions decide the [[it-ticket-priority|priority]] of a ticket:",
            {list:["**Impact:** how many people are affected, and how badly?", "**Urgency:** how soon will waiting cause harm?"]},
            {
              table:[
                ["", "It can wait", "It can’t wait"],
                ["**Many people**, or an important service", "Medium", "High: start now"],
                ["**One person**, with small effects", "Low", "Medium"]
              ]
            },
            "This is a simple version, and each team has its own. Some things don’t fit the table. A risk to someone’s safety goes first, even if only one person is affected. So does a possible security problem, such as “I typed my password into a strange page.” It looks small, and it can become very big in an hour.",
            "Two things are **not** in the table: the person’s job title, and the number of exclamation marks. The director’s screen is a low priority. If the director can’t open a contract that must be signed at 10:00, that is different, because the deadline is real."
          ]
        },
        {
          h:"Your turn 1: sort the afternoon",
          body:[
            {h:"Your turn 1"},
            "You’re still at the community center’s help desk. Four new tickets arrive at 2:00 p.m. Write High, Medium or Low for each one, with a short reason. The answers are in the next part.",
            {
              ol:[
                "Nobody in the classroom building can get online. Two classes start at 5:00.",
                "Someone in finance: “One column in my report is too narrow. It’s ugly, but I can read it.”",
                "A volunteer can’t sign in. She needs the visitor list for a children’s event at 3:00.",
                "A teacher: “A window opened and asked for my email password. I typed it. Now I’m not sure it was ours.”"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Ticket", "Priority", "Why"],
                ["1 The offline building", "High", "A whole building is affected, and there is a deadline at 5:00"],
                ["2 The narrow column", "Low", "One person, and the report can still be read"],
                [
                  "3 The visitor list",
                  "Medium, and soon",
                  "One person, but the event is in an hour. Someone could also print the list for her now"
                ],
                ["4 The strange window", "High", "It may be a stolen password. Every minute gives a stranger more time"]
              ]
            },
            "Tickets 1 and 4 are both high, and you are one person. Call your manager at once. One of you looks at the classroom building while the other helps the teacher change the password. Asking for a second pair of hands is part of sorting.",
            "If you put ticket 3 higher, your reason is probably good. The table is a guide, and two careful people can disagree by one step."
          ]
        },
        {
          h:"First line, second line, supplier",
          body:[
            "Support is often arranged in levels, or *lines*. Each line has deeper knowledge of a smaller area.",
            {
              table:[
                ["Line", "Who, at the center", "Typical work"],
                ["First", "You", "Common problems, requests, good questions, clear notes"],
                ["Second", "Your manager", "The network, the old server, changes that could affect everyone"],
                ["Supplier", "The company that makes the center’s booking system", "Faults inside the supplier’s own product"]
              ]
            },
            "Passing a ticket to the next line is called [[escalation]], and lesson 5 is about doing it well. Big companies may have many teams behind each line. In a small organization, all three lines may be one person with a phone.",
            "Some organizations now put a chatbot in front of the first line. It can answer common questions at any hour. It needs a clear way to reach a person, because the unusual problems are the ones that it can’t solve."
          ]
        },
        {
          h:"On the other side of the desk",
          body:[
            "You may never work in IT, but you will ask for help. Ticket systems show a status, and each word tells you who has to act.",
            {
              table:[
                ["Status", "What it usually means", "What you can do"],
                ["New", "Nobody has started yet", "Nothing. Add details if things change"],
                ["In progress", "Someone is working on it", "Stay reachable"],
                ["Waiting for you", "They asked a question and can’t continue", "**Answer it.** A ticket can wait here for days"],
                ["On hold", "They are waiting for a part, a supplier or approval", "Ask for the next date"],
                ["Resolved", "They think it is fixed", "Test it. Say so if it isn’t"]
              ]
            },
            "The names differ from system to system. The idea is the same: a ticket moves when somebody acts, and sometimes that somebody is you."
          ]
        },
        {
          h:"The corridor problem",
          body:[
            "You’re carrying a laptop to a class. On the stairs, a friendly coworker in a hurry says, “Quick one! The badge printer is making stripes again.” By lunchtime, you have forgotten the badge printer.",
            "Neither of you did anything terrible. The system failed: there was no record. Next time, have an answer ready:",
            {
              ex:"“Oh no, stripes. I want to get that right, and I’ll forget it if I don’t write it down. Could you send it to the help desk with a photo of a badge? Then my manager can see it too, if I’m out.”",
              label:"Example: a kind way to ask for a ticket"
            },
            "This gives a reason, and the reason is about helping your coworker. “You have to submit a ticket” is also true, but it sounds like you’re refusing to help."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "The same idea"],
                ["A hospital emergency room", "The sickest person goes first, not the first to arrive"],
                ["A landlord’s repair line", "No heating in winter comes before a scratched door"],
                ["An online shop’s help page", "A case number, and a status that you can check"],
                ["Your own family’s “tech person”", "They need a list, an order and some patience too"]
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
                ["“The loudest person goes first”", "Compare impact and urgency, and tell people the order"],
                ["Closing a ticket when *you* think it’s fixed", "Ask the person to try it first"],
                ["Sending the same problem by email, chat and phone", "Use one ticket. Copies make people do the work twice"],
                ["Apologizing for asking at all", "Reporting a small problem early can prevent a big one"]
              ]
            },
            {key:"A help desk gets people working again. It sorts by impact and urgency, and it writes things down."}
          ]
        },
        {h:"Key terms", body:[{terms:["it-help-desk", "it-service-request", "it-ticket-priority"]}]}
      ],
      try:[
        {
          id:"t6u7-l1-x1",
          after:1,
          type:"sort",
          q:"Incident or service request?",
          buckets:["Incident", "Service request"],
          items:[
            {t:"“The door doesn’t open with my card. It worked yesterday.”", b:0, why:"The card opened the door yesterday and doesn’t today. Something has stopped working, so this is an incident."},
            {t:"“A new teacher starts on Monday and needs an account.”", b:1, why:"A new teacher needs an account, and that’s normal and planned. Nothing is broken."},
            {
              t:"“Shared files have been opening very slowly since this morning.”",
              b:0,
              why:"The files still open, but much more slowly than before. When a service gets worse, that also counts as an incident."
            },
            {t:"“Could I have a headset for online meetings?”", b:1, why:"Someone needs equipment, and nothing has failed. That’s a standard request."},
            {t:"“The booking page shows an error to every visitor.”", b:0, why:"The booking page has stopped working for many people, so this is an incident."},
            {t:"“How do I turn off notifications during class?”", b:1, why:"The person wants to know how to do something. Nothing has failed."}
          ]
        },
        {
          id:"t6u7-l1-x2",
          after:2,
          type:"order",
          q:"Put the path of a ticket in order.",
          items:[
            {t:"Record who called, when, and their exact words", why:"Write everything down first. Without a record, you’d have to rely on one person’s memory."},
            {
              t:"Decide how many people are affected and how soon it matters",
              why:"Sort the tickets before you start fixing, so the worst problem isn’t left waiting."
            },
            {t:"Ask questions, test an idea and make the change", why:"Now that you know how urgent the problem is, you can look for the cause and fix it."},
            {t:"Ask the person to try it again", why:"Only the person who reported the problem can tell you that they can work again."},
            {t:"Close the ticket with a short note about the cause", why:"Your note will help the next person who has the same problem."}
          ]
        },
        {
          id:"t6u7-l1-x3",
          after:3,
          type:"mcq",
          q:"Three tickets arrive together. Which one should you start with?",
          options:[
            {
              t:"The director writes “URGENT!!!” about the color of a slide for next month",
              why:"The slide is for next month, and capital letters don’t make it more urgent."
            },
            {
              t:"A volunteer has waited two days for a new mouse and has a spare one",
              why:"Two days is a long wait, so the volunteer deserves an update. But she has a spare mouse and can work."
            },
            {
              t:"The front desk can’t open the booking system, and parents are arriving",
              ok:true,
              why:"Parents are arriving, and the front desk needs the booking system right now."
            },
            {
              t:"Finance would like a new program for a project that starts next quarter",
              why:"The project starts next quarter, so there’s time to talk about what finance needs."
            }
          ]
        },
        {
          id:"t6u7-l1-x4",
          after:7,
          type:"match",
          q:"Match each ticket status with the most useful thing the person can do.",
          pairs:[
            ["Waiting for you", "Answer the question in the ticket", "The support team can’t continue until you reply."],
            ["Resolved", "Try the task again and say if it still fails", "The support team thinks it’s fixed, but you’re the one who can confirm it."],
            ["On hold", "Ask for the next date", "The support team is waiting for someone else. If you know the next date, you can plan."],
            ["In progress", "Stay easy to reach", "Someone is working on your ticket and may have a question for you."]
          ]
        },
        {
          id:"t6u7-l1-x5",
          after:1,
          type:"mcq",
          q:"On one morning, five people in the same building report slow video calls. You have five separate tickets. What does the pattern suggest?",
          options:[
            {
              t:"One shared cause, so you should look for what the five have in common",
              ok:true,
              why:"All five people are in the same building and had trouble on the same morning. They probably share the cause."
            },
            {
              t:"Five people need training in how to use video calls",
              why:"It’s possible, but five people probably didn’t all forget how to use video calls on the same morning."
            },
            {
              t:"Five different faults, which you should take one at a time in the order they arrived",
              why:"If you take them one at a time, you may find the same cause five times."
            },
            {
              t:"Nothing, because slow calls are a normal part of working online",
              why:"Calls are sometimes slow, but five reports on one morning are a clue."
            }
          ]
        },
        {
          id:"t6u7-l1-x6",
          after:6,
          type:"mcq",
          q:"You work at a help desk. The booking system that your organization uses shows an error after its maker changed something overnight. Who can repair the cause?",
          options:[
            {
              t:"You, by restarting every computer in the building",
              why:"The program runs on the supplier’s side, so restarting your own computers can’t repair it."
            },
            {
              t:"Your manager, by replacing the network cables in the basement",
              why:"The page still reaches you, so the network is fine. The fault is in the booking system itself."
            },
            {t:"The staff, by using a different browser until it goes away", why:"The fault is in the booking system, so a different browser would show the same error."},
            {
              t:"The supplier, with a clear report from you",
              ok:true,
              why:"The booking system belongs to the supplier. With a good report from you, they can find the fault faster."
            }
          ]
        },
        {
          id:"t6u7-l1-x7",
          after:8,
          type:"explain",
          q:"A coworker says, “Why must I send a ticket? I can tell you now, it’s faster.” Explain kindly why the ticket helps them.",
          size:"3–4 sentences",
          model:"You’re right, telling me is quick. The trouble is that I may forget it on the way to the next job, and then you wait for nothing. With a ticket, there’s a record: if I’m out tomorrow, my manager can see your problem and what we’ve tried. You can also check how it’s going without looking for me.",
          points:[
            "Agrees that talking is quick, or shows respect in another way",
            "Gives a reason that helps the coworker, such as a problem that isn’t forgotten",
            "Says that someone else can continue the work",
            "Doesn’t use “rules” as the only reason"
          ]
        }
      ],
      apply:{
        intro:"Find out how help works in a place you know. You don’t need a job in IT, or any job.",
        tasks:[
          {
            t:"A help card for one place",
            how:[
              "Choose a workplace, school, library, apartment building or online shop.",
              "Find out how to ask for help: a form, an email address, a phone number or a person.",
              "Find out the opening hours, and what to do when they are closed.",
              "Write down what counts as an emergency there. If nobody says, write what you think should count.",
              "Leave out private phone numbers and names if you share the card."
            ],
            write:"The place… How to ask for help… Hours… If it is closed… What can’t wait… What can wait… What information they will ask me for…"
          }
        ],
        proof:"A short help card that would work for someone on their first day."
      },
      read:[
        {
          book:"ofis",
          where:"Section 1.3 “Connections between Information Systems and Information Technology”",
          note:"How IT and information systems people divide the work."
        }
      ],
      sources:[
        {
          t:"University of Wisconsin–Madison (June 2026), WiscIT: Incidents vs. Service Requests (vs. Tasks)",
          url:"https://kb.wisc.edu/161932"
        },
        {
          t:"LeTourneau University service desk (2021), Understanding Impact, Urgency, and Priority",
          url:"https://servicedesk.letu.edu/TDClient/2460/Portal/KB/ArticleDet?ID=124740"
        },
        {
          t:"US Bureau of Labor Statistics (August 2026), Occupational Outlook Handbook: Computer Support Specialists",
          url:"https://www.bls.gov/ooh/computer-and-information-technology/computer-support-specialists.htm"
        }
      ]
    },
    {
      id:"t6u7-l2",
      title:"Writing and reading a good ticket",
      minutes:60,
      hook:{
        q:"Researchers asked software developers which information helps them most when someone reports a fault. Which answer won clearly?",
        options:[
          "A screenshot of the screen",
          "What the person expected to happen",
          "The steps that make the fault happen again",
          "The name of the person’s computer"
        ],
        answer:2,
        reveal:"**The steps that make the fault happen again.** In the 2008 study, 83% of the developers who had used such steps put them in their top three. Screenshots reached 26%. But about half of the people who write reports said that steps are hard to give. This lesson makes them easier."
      },
      goals:[
        "Write a ticket that someone can act on without asking five more questions",
        "Separate facts, feelings and guesses in a message from an upset person",
        "Describe the steps that lead to a problem",
        "Keep passwords and private details out of tickets and screenshots"
      ],
      learn:[
        {
          h:"What 130 developers said",
          body:[
            {lead:"In 2008, Nicolas Bettenburg and five colleagues published a study with a simple title: “What Makes a Good Bug Report?”"},
            "They asked people on three large open-source software projects, Apache, Eclipse and Mozilla. Their results use the answers of 130 developers, who read reports, and 215 people who write them.",
            {
              table:[
                ["Question", "Answer"],
                ["Developers: what helps most?", "Steps to reproduce the fault. 83% of those who had used them put them in their top three"],
                ["Developers: what causes the worst trouble?", "Mistakes in the steps (79%) and missing information (74%)"],
                ["Writers: is it easy to give the steps?", "51% said it’s difficult"]
              ]
            },
            "So the most useful information is also hard to give. That isn’t laziness. When something breaks, we remember the surprise, and we forget what we clicked before it.",
            "The study was about software projects, and not about office help desks. Still, a support worker has the same difficulty as those developers: they weren’t there when it happened."
          ]
        },
        {
          h:"One problem, two tickets",
          body:[
            "**Practice case:** you work at the help desk of a community center with three buildings. On Thursday afternoon, a class list won’t print. The teacher is tired, and writes this:",
            {
              ex:"Subject: HELP\n\nThe printer is broken AGAIN. This happens every single time. I have a class!! Please fix it.",
              label:"Example: ticket A"
            },
            "You can’t start. Which printer? Broken how? When is the class? You have to write back, and the teacher is now on a bus. The same facts could look like this:",
            {
              ex:"Subject: Can’t print class lists on laptop 4 (room 2), needed by 5:45 today\n\nI’m trying to print tonight’s class list from laptop 4. Since 3:40 today, it says “Printer not found.” It worked on Tuesday. Laptop 5, next to it, prints normally. I restarted laptop 4 once, and I got the same message. My class starts at 6:00, so I need the list by 5:45.",
              label:"Example: ticket B"
            },
            "Ticket B isn’t written by a technical person. It has no technical words. But you already know a lot: the printer works, the room’s network works, and the trouble is on one laptop."
          ]
        },
        {
          h:"Six answers",
          body:[
            "Unit 7 of Digital Foundations has a full list for asking anyone for help ({{getting-help}}). At work, these six answers are usually enough:",
            {
              fig:"<svg viewBox=\"0 0 340 348\"><defs><marker id=\"t6f-u7l2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"170\" y=\"18\" text-anchor=\"middle\">Ticket 0212: Can’t print class lists</text><rect class=\"d-gold\" x=\"10\" y=\"30\" width=\"108\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"64\" y=\"56.5\" text-anchor=\"middle\">Trying to</text><rect class=\"d-soft\" x=\"124\" y=\"30\" width=\"206\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"134\" y=\"49\" text-anchor=\"start\">print tonight’s list</text><text class=\"s\" x=\"134\" y=\"66\" text-anchor=\"start\">for my 6:00 class</text><rect class=\"d-rose\" x=\"10\" y=\"80\" width=\"108\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"64\" y=\"106.5\" text-anchor=\"middle\">Happened</text><rect class=\"d-soft\" x=\"124\" y=\"80\" width=\"206\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"134\" y=\"99\" text-anchor=\"start\">message: “Printer not found”</text><text class=\"s\" x=\"134\" y=\"116\" text-anchor=\"start\">(photo attached)</text><rect class=\"d-lup\" x=\"10\" y=\"130\" width=\"108\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"64\" y=\"156.5\" text-anchor=\"middle\">Where</text><rect class=\"d-soft\" x=\"124\" y=\"130\" width=\"206\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"134\" y=\"157\" text-anchor=\"start\">laptop 4, room 2</text><rect class=\"d-lup\" x=\"10\" y=\"180\" width=\"108\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"64\" y=\"206.5\" text-anchor=\"middle\">Since when</text><rect class=\"d-soft\" x=\"124\" y=\"180\" width=\"206\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"134\" y=\"199\" text-anchor=\"start\">today, 3:40 p.m.</text><text class=\"s\" x=\"134\" y=\"216\" text-anchor=\"start\">It worked on Tuesday</text><rect class=\"d-sage\" x=\"10\" y=\"230\" width=\"108\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"64\" y=\"256.5\" text-anchor=\"middle\">Who else</text><rect class=\"d-soft\" x=\"124\" y=\"230\" width=\"206\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"134\" y=\"257\" text-anchor=\"start\">laptop 5, next to it, prints</text><rect class=\"d-sage\" x=\"10\" y=\"280\" width=\"108\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"64\" y=\"306.5\" text-anchor=\"middle\">Tried, needed</text><rect class=\"d-soft\" x=\"124\" y=\"280\" width=\"206\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"134\" y=\"299\" text-anchor=\"start\">restarted once, same message</text><text class=\"s\" x=\"134\" y=\"316\" text-anchor=\"start\">I need the list by 5:45</text><text class=\"s\" x=\"170\" y=\"342\" text-anchor=\"middle\">Six answers that save a day of questions</text></svg>",
              alt:"A sample ticket with six labeled parts. Title: Can’t print class lists. Trying to: print tonight’s list for my 6:00 class. Happened: message, Printer not found, photo attached. Where: laptop 4, room 2. Since when: today, 3:40 p.m., it worked on Tuesday. Who else: laptop 5, next to it, prints. Tried, needed: restarted once, same message; I need the list by 5:45.",
              cap:"Two parts are special to workplaces: who else has the problem, and when you need the result."
            },
            {
              list:[
                "**Copy the message exactly.** “It gave some error” could be a thousand things. “Printer not found” is one.",
                "**Give the steps if you can.** “I opened the list, chose Print, chose Room-2, and the message appeared.” Write them as you do it a second time.",
                "**Say when it last worked.** It tells the reader where to start looking.",
                "**Say what you can’t do.** “I can’t print the list” is a fact. “The system is useless” is a feeling, even if it’s a fair one."
              ]
            },
            "If you don’t know an answer, write “I don’t know.” That is information too, and it is much better than a guess."
          ]
        },
        {
          h:"Your turn 1: help someone write it",
          body:[
            {h:"Your turn 1"},
            "The community center’s events coordinator sends this from a phone: “The booking system is DOWN and the whole weekend will be a disaster!!!” You call back and hear these facts:",
            {
              list:[
                "The coordinator was adding a room for Saturday’s spring market, in the booking system.",
                "After a click on Save, the screen said “You don’t have permission to edit this booking.”",
                "It happened today at 11:15, on the coordinator’s own laptop, two times.",
                "All the other bookings are visible. Another coordinator added a room this morning without trouble.",
                "The market starts at 9:00 on Saturday, and the room must be booked by Friday noon."
              ]
            },
            {
              lab:"write",
              tool:"draft",
              task:"t6u7-l2-s1",
              words:[50, 110],
              textLabel:"What the coordinator told you",
              t:"Your turn 1: the coordinator’s ticket",
              prompt:"Write the ticket that the coordinator could send next time. Give it a subject line, and use the six answers. Leave out guesses and exclamation marks.",
              text:"**Practice case: facts from the phone call**\n\nTrying to: add a room for Saturday’s spring market in the booking system.\n\nMessage after clicking Save: “You don’t have permission to edit this booking.”\n\nToday, 11:15, on the coordinator’s own laptop, two times.\n\nAll other bookings are visible. Another coordinator added a room this morning.\n\nThe market starts Saturday at 9:00. The room must be booked by Friday noon.",
              rubric:[
                "The subject line names the system and the problem",
                "The exact message is there, in quotation marks",
                "It says when, where and who else",
                "It says what is needed, and by when",
                "It has no guesses, such as “the system is down”"
              ]
            },
            "Write it in the Writing Lab or on paper. Then compare it with the next part."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ex:"Subject: Booking system won’t let me edit the spring market booking (needed by Friday noon)\n\nI’m trying to add a room to Saturday’s spring market. When I click Save, it says “You don’t have permission to edit this booking.” It happened twice today, at about 11:15, on my own laptop. I can see all the other bookings, and another coordinator added a room this morning. The market starts at 9:00 on Saturday, so I need the room booked by Friday noon.",
              label:"Model answer"
            },
            "Notice what disappeared. The system was never down: the coordinator could open it, and another coordinator could use it. The real problem is much smaller. One person can’t edit one booking.",
            "With the first message, you might have called the supplier. With this one, you check who owns the booking. It takes two clicks."
          ]
        },
        {
          h:"Reading a ticket: fact, feeling, guess",
          body:[
            "Now practice the reading side. A message arrives at your help desk with everything mixed together. Read it three times, with three different questions.",
            {
              table:[
                ["Look for", "Example", "What to do with it"],
                ["**Facts:** things someone saw", "“The page is white after I sign in.”", "Work with these"],
                ["**Feelings:** how they are", "“I’m so fed up with this.”", "Answer them once, kindly and briefly"],
                ["**Guesses:** what they think the cause is", "“The server is down.”", "Keep it as a clue. Don’t treat it as true"]
              ]
            },
            "Guesses need care in both directions. “The server is down” often means “something didn’t open.” But people know their own work. If someone in finance says that a total looks wrong, take it seriously. That person may have seen the same report every month for years.",
            {
              tip:"Look for the hidden deadline. It is often in the angriest sentence: “I have a class!!” means “I need this before my class.”"
            }
          ]
        },
        {
          h:"Your turn 2: read an angry one",
          body:[
            {h:"Your turn 2"},
            "Find two facts, one feeling and one guess in this message. Then write the one question that you would ask first.",
            {
              ex:"I am honestly losing patience. Somebody clearly deleted my photos of the summer party. The folder is there but it’s EMPTY. I opened it last Friday and everything was fine. I promised the pictures to the families.",
              label:"Example: an angry message"
            }
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              table:[
                ["Part", "In the message"],
                ["Facts", "The folder is there, and it’s empty. On Friday, the pictures were there"],
                ["Feeling", "“I am losing patience.” There is also worry about the promise to the families"],
                ["Guess", "“Somebody clearly deleted my photos.” They may have been moved, or this may be a different folder with the same name"]
              ]
            },
            "A good first question is: “Which folder is it, and are you on the same computer as last Friday?” It is easy to answer, and it separates two big possibilities.",
            "A good first *sentence* is: “I can see why that’s worrying. Let’s find them.” It doesn’t promise success, and it doesn’t argue about who deleted what."
          ]
        },
        {
          h:"What to leave out",
          body:[
            "Many people can read a ticket, sometimes for years. Before you send one, check for these:",
            {
              list:[
                "**Passwords and codes.** No honest help desk needs yours. If someone asks for it in a ticket, that is a reason to stop.",
                "**Other people’s details.** A screenshot of a class list can show names, phone numbers and birthdays. Crop it, or cover the names.",
                "**Private reasons.** “I need it by noon” is enough. You don’t have to explain a medical appointment.",
                "**A second problem.** Two problems in one ticket often means that one is forgotten. Send two."
              ]
            }
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "The same six answers help"],
                ["Telling a mechanic about a noise", "When it started, at what speed, and since what repair"],
                ["Reporting a fault in an app", "The steps, the message and the version"],
                ["Talking to a doctor", "What, since when, how often, and what you have tried"],
                ["Reporting a broken streetlight", "The exact place, and the number on the pole"]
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
                ["Subject line: “Help” or “Problem”", "“Can’t open the March invoice folder”"],
                ["“It doesn’t work”", "What you did, and what happened instead"],
                ["Telling IT the solution: “Reinstall the calendar”", "Tell them the problem. The solution may be easier"],
                ["Waiting a week, then writing “This has never worked”", "Report it on the first day, with the date"]
              ]
            },
            {key:"Say what you tried to do, what happened, where, since when, who else, and by when you need it."}
          ]
        },
        {h:"Key terms", body:[{terms:["support-ticket", "it-steps-to-reproduce"]}]}
      ],
      try:[
        {
          id:"t6u7-l2-x1",
          after:1,
          type:"spot",
          q:"Tap the parts of this ticket that give you a **fact you can use**.",
          ask:"is a useful fact",
          parts:[
            {t:"Everything is a mess today.", flag:false, why:"You learn how the person feels, but there’s no fact that you could test."},
            " ",
            {
              t:"When I open the April budget, I see “File is locked for editing.”",
              flag:true,
              why:"The person tells you what they did and which message they saw. No other part of the ticket helps you as much."
            },
            " ",
            {t:"It started at about 10:00 this morning.", flag:true, why:"When you know the start time, you can ask what changed around 10:00."},
            " ",
            {t:"I bet it’s that new update.", flag:false, why:"The person is guessing. The guess may be right, but it needs a test."},
            " ",
            {t:"The March budget opens normally.", flag:true, why:"One file opens and the other doesn’t, so you have much less to search."},
            " ",
            {t:"This is so typical.", flag:false, why:"The person is annoyed, but there’s nothing in this sentence that you can check."}
          ]
        },
        {
          id:"t6u7-l2-x2",
          after:2,
          type:"mcq",
          q:"Which subject line helps the help desk most?",
          options:[
            {t:"No sound in video calls, room 3 laptop, since Monday", ok:true, why:"The help desk can see what the problem is, where it is and when it started."},
            {t:"URGENT!!! Please read this first!!!", why:"The writer sounds upset, but the help desk still doesn’t know what the problem is."},
            {t:"A question about the computer in our room", why:"The help desk can’t tell which question, which computer or which room you mean."},
            {
              t:"Something strange that I noticed the other day and wanted to mention to you",
              why:"The subject line is polite, but the reader still doesn’t know what happened."
            }
          ]
        },
        {
          id:"t6u7-l2-x3",
          after:2,
          type:"match",
          q:"Match each weak sentence with a better one.",
          pairs:[
            ["“It gave me some error.”", "“It says ‘Connection timed out.’”", "The help desk can search for the exact words and compare them with other cases."],
            ["“It never works.”", "“It failed on Monday and today. Tuesday was fine.”", "The dates may show a pattern. If you write “never,” nobody can see it."],
            ["“Nobody can use it.”", "“Three of us in the office see the same page.”", "“Three of us” is a number that the reader can trust."],
            ["“I need it soon.”", "“I need it by 4:00 today.”", "If the help desk knows the real deadline, it can plan the order of work."]
          ]
        },
        {
          id:"t6u7-l2-x4",
          after:5,
          type:"sort",
          q:"Fact, feeling or guess?",
          buckets:["Fact", "Feeling", "Guess"],
          items:[
            {t:"“The light on the printer is orange.”", b:0, why:"Anyone in the room could look at the printer and see the orange light."},
            {t:"“I think the cleaners unplugged something.”", b:2, why:"The cleaners may have caused the problem, but nobody has checked yet."},
            {t:"“I’m embarrassed to ask this again.”", b:1, why:"The person feels embarrassed, so put one kind sentence in your reply."},
            {t:"“My phone gets the page, and my laptop doesn’t.”", b:0, why:"The person tried two devices and got two different results, and that’s very useful."},
            {t:"“It must be a virus.”", b:2, why:"Many problems look like a virus and turn out to be something else. Keep the idea as a clue."},
            {t:"“This is ruining my week.”", b:1, why:"The person really feels that way, but you can’t test it."}
          ]
        },
        {
          id:"t6u7-l2-x5",
          after:2,
          type:"order",
          q:"A teacher writes the steps that lead to a printing problem. Put them in order.",
          items:[
            {t:"I sign in to laptop 4", why:"The reader first needs to know which computer to use."},
            {t:"I open tonight’s class list", why:"The teacher has to open the class list before printing it."},
            {t:"I choose File, then Print", why:"The teacher gives the print command once the list is open."},
            {t:"I choose the printer called Room-2", why:"The computer asks which printer to use, and the choice may be important."},
            {t:"The message “Printer not found” appears", why:"End with what happened, and copy the message word for word."}
          ]
        },
        {
          id:"t6u7-l2-x6",
          after:8,
          type:"mcq",
          q:"You need help, and you want to attach a screenshot to your ticket. It shows an error message above a list of 30 children’s names and phone numbers. What should you do?",
          options:[
            {
              t:"Attach it, because the help desk works for the same organization",
              why:"Many people read tickets, and tickets are kept for a long time. The help desk doesn’t need the children’s names."
            },
            {t:"Describe the screen in general words and leave out the message", why:"The help desk needs the exact message to find the problem."},
            {
              t:"Send it to a support worker’s private phone, so it stays out of the system",
              why:"The children’s details would then be on a private phone, where nobody controls them."
            },
            {t:"Crop it so that only the message shows", ok:true, why:"The help desk sees the message it needs, and the children’s details stay private."}
          ]
        },
        {
          id:"t6u7-l2-x7",
          after:5,
          type:"explain",
          q:"A friend starts a job in support and says, “People always tell me the wrong cause. I’ve stopped reading that part.” Explain why a guess is still worth reading.",
          size:"3–4 sentences",
          model:"You’re right that you shouldn’t trust the guess. But it often hides a fact. When someone says “it’s because of the new update,” you’ve learned that something changed, and maybe when. People also know their own work well, so if they say a number looks wrong, it probably does. Write the guess down as a clue, and then test it.",
          points:[
            "Agrees that a guess isn’t proof",
            "Says that a guess can contain a clue, such as a recent change",
            "Mentions that people know their own work, or gives an example",
            "Says to test it"
          ]
        }
      ],
      apply:{
        intro:"Write one good ticket about something real. A dripping faucet or a slow bus app is fine.",
        tasks:[
          {
            t:"A six-answer report",
            how:[
              "Choose a small problem at home, at work, in an app or in your street.",
              "If it’s safe, make it happen again, and write each step as you do it.",
              "Answer the six questions. Write “I don’t know” where you don’t know.",
              "Write a subject line that would make sense on its own in a list.",
              "Take out passwords, names and other private details."
            ],
            write:"Subject… I was trying to… What happened (exact words)… Where… Since when, and when it last worked… Who else… What I tried… What I need, and by when…"
          }
        ],
        proof:"A report that a stranger could act on. If the problem is real, you can send it."
      },
      read:[
        {
          book:"ofis",
          where:"Section 1.3 “Connections between Information Systems and Information Technology”",
          note:"It names user and customer support among the skills of the field."
        }
      ],
      sources:[
        {
          t:"Bettenburg, Just, Schröter, Weiss, Premraj and Zimmermann (2008), What Makes a Good Bug Report? (paper from the FSE-16 conference)",
          url:"https://web.eecs.umich.edu/~xwangsd/courses/w23/readings/bugreport.pdf"
        },
        {
          t:"Vrije Universiteit Amsterdam, research portal: summary of the longer 2010 version (466 responses in total)",
          url:"https://research.vu.nl/en/publications/what-makes-a-good-bug-report-2/"
        },
        {
          t:"Zimmermann and others (2010), What Makes a Good Bug Report? (the longer version, IEEE Transactions on Software Engineering)",
          url:"https://thomas-zimmermann.com/publications/files/zimmermann-tse-2010.pdf"
        }
      ]
    },
    {
      id:"t6u7-l3",
      title:"Asking questions that find the cause",
      minutes:60,
      hook:{
        q:"In the 1990s, the head of a university statistics department told the email administrator that they couldn’t send email more than about 500 miles. What was wrong?",
        options:[
          "Nothing. It was a joke for the new administrator",
          "The mail server gave up after a few thousandths of a second",
          "Mail to faraway cities needs a more expensive connection",
          "The receiving cities had blocked the university"
        ],
        answer:1,
        reveal:"**The server gave up almost at once.** A system update had left one setting at zero. Nearby computers could answer in time, and distant ones couldn’t, because even light needs time to travel. The strange report was correct. This lesson is about questions that turn a strange report into a cause."
      },
      goals:[
        "Use one question about scope to remove most of the possible causes",
        "Ask what changed without blaming anyone",
        "Change a “why did you” question into one that people can answer safely",
        "Test an idea before you believe it"
      ],
      learn:[
        {
          h:"The email that couldn’t reach Boston",
          body:[
            {
              lead:"Trey Harris ran the email system at the University of North Carolina at Chapel Hill. One day in the mid-1990s, as he remembers it, the head of the statistics department called him with an impossible problem."
            },
            "The department couldn’t send mail farther than about 500 miles, or 800 kilometers. The caller had evidence. Specialists in the department had tested it and made a map.",
            "Email doesn’t normally work that way, and Harris said so. But he stayed calm and asked if something had changed. A consultant had updated the department’s server a few days earlier. The consultant had said, honestly, that he hadn’t touched the email system. So Harris sent his own test messages.",
            {
              table:[
                ["Destination", "Distance", "Result"],
                ["New York", "About 420 miles (680 km)", "Arrived"],
                ["Providence", "About 580 miles (930 km)", "Failed"],
                ["Memphis", "About 600 miles (970 km)", "Failed"]
              ]
            },
            "The pattern was real, so he looked at the server itself. The update had replaced the mail program with an older version. The old version couldn’t read the newer settings, so it used zero for the time to wait for an answer.",
            "Harris published the story in 2002. He says that it is true, that he changed or simplified some technical details, and that he no longer has his notes."
          ]
        },
        {
          h:"What everybody did right",
          body:[
            {
              table:[
                ["Who", "What they did", "Why it helped"],
                ["The department", "Tested several places and brought a pattern", "A pattern points to a cause. One failure doesn’t"],
                ["The caller", "Reported what they saw, even though it sounded silly", "The silly part was the clue"],
                ["Harris", "Repeated the test himself", "Now he had facts and no longer depended on a story"],
                [
                  "Harris",
                  "Asked about changes, and then looked at the server himself",
                  "“I didn’t touch the email” was honest, and the update still caused the fault"
                ]
              ]
            },
            "Remember the last row. People can only tell you what they know. That is why support workers ask, and then check."
          ]
        },
        {
          h:"The best first question: who else?",
          body:[
            "Imagine that one lamp in your home goes out. You look at the bulb. If every lamp goes out, you look at the street. You have already used the most powerful question in support: the **[[it-scope|scope]]** of the problem.",
            {
              fig:"<svg viewBox=\"0 0 340 320\"><defs><marker id=\"t6f-u7l3\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"85\" y=\"18\" text-anchor=\"middle\">Who has the problem?</text><text x=\"258\" y=\"18\" text-anchor=\"middle\">Look here first</text><rect class=\"d-gold\" x=\"10\" y=\"30\" width=\"150\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"85\" y=\"52\" text-anchor=\"middle\">One person,</text><text x=\"85\" y=\"69\" text-anchor=\"middle\">on one device only</text><path class=\"d-ink\" d=\"M162 56 L182 56\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l3)\"/><rect class=\"d-rose\" x=\"186\" y=\"30\" width=\"144\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"258\" y=\"52\" text-anchor=\"middle\">That device</text><text x=\"258\" y=\"69\" text-anchor=\"middle\">or its settings</text><rect class=\"d-gold\" x=\"10\" y=\"98\" width=\"150\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"85\" y=\"120\" text-anchor=\"middle\">One person,</text><text x=\"85\" y=\"137\" text-anchor=\"middle\">on every device</text><path class=\"d-ink\" d=\"M162 124 L182 124\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l3)\"/><rect class=\"d-rose\" x=\"186\" y=\"98\" width=\"144\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"258\" y=\"120\" text-anchor=\"middle\">Their account</text><text x=\"258\" y=\"137\" text-anchor=\"middle\">or permissions</text><rect class=\"d-gold\" x=\"10\" y=\"166\" width=\"150\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"85\" y=\"188\" text-anchor=\"middle\">Everyone in one</text><text x=\"85\" y=\"205\" text-anchor=\"middle\">room or building</text><path class=\"d-ink\" d=\"M162 192 L182 192\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l3)\"/><rect class=\"d-lup\" x=\"186\" y=\"166\" width=\"144\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"258\" y=\"188\" text-anchor=\"middle\">What they share:</text><text class=\"s\" x=\"258\" y=\"205\" text-anchor=\"middle\">Wi-Fi, cable, power</text><rect class=\"d-gold\" x=\"10\" y=\"234\" width=\"150\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"85\" y=\"256\" text-anchor=\"middle\">Everyone,</text><text x=\"85\" y=\"273\" text-anchor=\"middle\">in every building</text><path class=\"d-ink\" d=\"M162 260 L182 260\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l3)\"/><rect class=\"d-sage\" x=\"186\" y=\"234\" width=\"144\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"258\" y=\"256\" text-anchor=\"middle\">The service itself</text><text x=\"258\" y=\"273\" text-anchor=\"middle\">or its supplier</text><text class=\"s\" x=\"170\" y=\"310\" text-anchor=\"middle\">One question removes most of the suspects.</text></svg>",
              alt:"Four pairs of boxes. If one person has the problem on one device only, look first at that device or its settings. If one person has it on every device, look at their account or permissions. If everyone in one room or building has it, look at what they share: Wi-Fi, cable or power. If everyone in every building has it, look at the service itself or its supplier.",
              cap:"This tells you where to look first. It doesn’t prove the cause."
            },
            "Imagine that a booking system won’t open for a coworker in finance. You ask one thing: “Could you try it on your phone, with mobile data?” If it opens there, the coworker’s account and the booking system are both fine. The problem is in the work computer or in the building’s network. That is half of the search, done in one minute."
          ]
        },
        {
          h:"Five questions, in a useful order",
          body:[
            {
              ol:[
                "**What were you trying to do, and what happened?** Let the person tell the story first. Don’t interrupt.",
                "**Who else has it, and where does it work?** This is scope.",
                "**When did it last work?** The cause is probably between that moment and now.",
                "**What has changed since then?** An update, a new cable, a different room, a new password, a moved desk.",
                "**Can you show me?** Many problems become clear when you watch. Some disappear, and that is a clue too."
              ]
            },
            "Start with an open question, and then use closed ones. An **open question** gives you things you wouldn’t have thought of: “Tell me what happened.” A **closed question** has a short answer and removes suspects: “Is the light on the box green?”",
            "The six-step method behind this is in Digital Foundations ({{troubleshooting-method}}). Here, the new skill is doing it through another person’s eyes."
          ]
        },
        {
          h:"Questions that don’t accuse",
          body:[
            "People hide things when they feel judged. If a question sounds like blame, you get a defense and not a fact.",
            {
              table:[
                ["It sounds like blame", "It asks for the same fact"],
                ["“Did you delete it?”", "“When did you last see the file?”"],
                ["“What did you do to it?”", "“What was on the screen just before this?”"],
                ["“Did you even plug it in?”", "“Could you push the plug in at both ends? They work loose.”"],
                ["“Why didn’t you report this earlier?”", "“Has it happened before today?”"]
              ]
            },
            "The third example has a useful trick inside it. It gives the person a way to fix a simple mistake without admitting it. The plug goes in, the screen lights up, and nobody is embarrassed."
          ]
        },
        {
          h:"“Have you restarted it?”",
          body:[
            "People make jokes about this question, but there is a reason for it. A running computer slowly collects open programs, full memory and half-finished tasks. A restart clears them, and the computer begins again from a known point.",
            "It has a cost too. A restart can remove the evidence. So the careful order is: copy the message, save the work, and then restart.",
            "If a restart helps for a day and the trouble returns, the restart removed a symptom. The [[root-cause|root cause]] is still there."
          ]
        },
        {
          h:"Your turn 1: choose the next question",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** you work at the help desk of a community center with three buildings. An accounting teacher calls you from the classroom building, ten minutes before class.",
            {
              ex:"**Teacher:** The booking system says I have no classes. The whole evening list is empty!\n\n**You:** That’s a bad surprise. Can you see it on your phone?\n\n**Teacher:** Wait… yes. On my phone, it’s all there.\n\n**You:** Good. So your classes are safe. Which computer are you on?\n\n**Teacher:** Laptop 7. The teacher next door has laptop 8, and hers is fine.",
              label:"Example: the call"
            },
            "Answer three questions. What do you now know is working? Where is the problem? What would you ask next?"
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              list:[
                "**Working:** the teacher’s account and the booking system (the phone shows the list), and the room’s network (laptop 8 is fine).",
                "**Where:** on laptop 7. It is one person on one device.",
                "**Next question:** “When did it last work on laptop 7?” or “Can you read me everything at the top of the page?”"
              ]
            },
            "You ask the second one. The teacher reads slowly: “Filter: main building only.” The person who used laptop 7 that afternoon had chosen one building, and the browser remembered it. This teacher’s classes are in the classroom building, so the list was empty. One click brings them back.",
            "Look at the order of the call. You said that the classes were safe before you looked for the cause. You could say so because the phone had just shown it."
          ]
        },
        {
          h:"The trap: “after” isn’t “because”",
          body:[
            "A problem starts on Tuesday. An update was installed on Monday night. It is tempting to stop there.",
            "Recent changes are good suspects, and that is why we ask about them. But many things happen on any Monday. Before you believe an idea, ask: **if this is the cause, what else should be true?** If the update broke the printers, then computers without the update should still print. Try one. If it can’t print either, the update isn’t the whole story.",
            "Change one thing at a time when you test. If you change three things and it works, you don’t know which one to write down."
          ]
        },
        {
          h:"Your turn 2: where would you look?",
          body:[
            {h:"Your turn 2"},
            "Use the picture from this lesson. For each report, write where you would look first.",
            {
              ol:[
                "A coordinator can’t open the volunteer folder on a laptop, a phone or the front desk computer. Other coworkers can.",
                "Nobody in the youth club can get online. The café, in the same building, is fine.",
                "The center’s website is down for staff, for visitors at home, and for somebody’s sister in another country."
              ]
            }
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              table:[
                ["Report", "Look first at", "Why"],
                ["1 The volunteer folder", "The coordinator’s account or permissions", "The problem follows the person from device to device"],
                [
                  "2 The youth club",
                  "What that room shares: its Wi-Fi equipment or cable",
                  "Same building, one area. The building’s internet works"
                ],
                ["3 The website", "The website’s own service or its supplier", "It fails everywhere, so the center’s own network isn’t the cause"]
              ]
            },
            "These are first places to look. If the first test says no, go to the next suspect. A test that says no has still taught you something."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "The question"],
                ["Your phone has no signal", "“Does the person next to me have signal, with the same phone company?”"],
                ["A child has a stomachache", "“Who else ate it?”"],
                ["The bank app shows an error", "“Does it fail on Wi-Fi *and* on mobile data?”"],
                ["A recipe fails this time", "“What was different from last time?”"]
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
                ["Starting to fix before the person has finished talking", "Listen to the whole story. The clue is often at the end"],
                ["Asking three questions in one message", "Ask the one that removes the most suspects"],
                ["“That’s impossible”", "“That’s strange. Show me”"],
                ["Trusting the first idea that fits", "Look for one test that could prove it wrong"]
              ]
            },
            {key:"Ask who else has it, when it last worked and what changed. Then test before you believe."}
          ]
        },
        {h:"Key terms", body:[{terms:["it-scope", "root-cause"]}]}
      ],
      try:[
        {
          id:"t6u7-l3-x1",
          after:0,
          type:"mcq",
          q:"Trey Harris ran a university’s email system. A department said its email couldn’t travel more than 500 miles. Why did Harris send his own test messages?",
          options:[
            {t:"A repeated test gave him facts that he could compare", ok:true, why:"He repeated the same test and could compare where it worked and where it failed."},
            {t:"He wanted to prove to the department that it was wrong", why:"His tests showed that the department was right."},
            {t:"The department had refused to show him its own results", why:"The department had already brought him a map and clear results."},
            {t:"He needed to fill the time until a consultant came", why:"He wasn’t passing the time. His tests were the first real step toward the cause."}
          ]
        },
        {
          id:"t6u7-l3-x2",
          after:2,
          type:"match",
          q:"Match each report with the best place to look first.",
          pairs:[
            ["Only one coworker, and only on a work laptop", "Settings or programs on that laptop", "Nobody else has the problem, and it only happens on one device."],
            ["Only one coworker, on a laptop, a phone and a tablet", "The coworker’s account", "The coworker has the problem on every device, so the devices aren’t the cause."],
            ["Everyone on the second floor", "The network equipment on that floor", "The people on the second floor share equipment that the other floors don’t use."],
            [
              "Every customer of a booking system, in many towns",
              "The company that runs the system",
              "The customers are in many towns, so nothing in one customer’s building could cause this."
            ]
          ]
        },
        {
          id:"t6u7-l3-x3",
          after:3,
          type:"sort",
          q:"Open question or closed question?",
          buckets:["Open", "Closed"],
          items:[
            {t:"“Tell me what happened after you signed in.”", b:0, why:"The person can say anything, even something you didn’t expect."},
            {t:"“Is the light on the front green?”", b:1, why:"The person can only say yes or no. Either way, you can cross off one possible cause."},
            {t:"“What were you working on when it started?”", b:0, why:"The person will probably tell you a short story, and it may have clues in it."},
            {t:"“Did it work on Friday?”", b:1, why:"One word is enough for an answer, and you learn something about the date."},
            {t:"“How does your usual Monday report get made?”", b:0, why:"The person describes the whole process. It may have five steps, and you hear about all of them."},
            {t:"“Are you on Wi-Fi or on a cable?”", b:1, why:"The person can only choose between two answers."}
          ]
        },
        {
          id:"t6u7-l3-x4",
          after:4,
          type:"mcq",
          q:"A folder of photos is missing. Which question is most likely to get a useful, honest answer?",
          options:[
            {t:"“You didn’t delete it by accident, did you?”", why:"The question pushes the person to say no, even if they aren’t sure."},
            {t:"“Who was careless with the shared folder?”", why:"The question looks for a guilty person, so people will try to protect themselves."},
            {t:"“Why do these things always happen in your department?”", why:"This question is an insult, and nobody can answer it with a fact."},
            {t:"“When did you last open it, and from which computer?”", ok:true, why:"You ask for two facts, and you don’t accuse anybody."}
          ]
        },
        {
          id:"t6u7-l3-x5",
          after:5,
          type:"order",
          q:"A coworker sees a strange message. The program still responds. Put the careful steps in order.",
          items:[
            {t:"Copy or photograph the exact message", why:"Do this first, because the message may disappear after a restart."},
            {t:"Save any open work", why:"Your coworker could lose unsaved changes in the restart."},
            {t:"Restart the computer", why:"A restart clears the memory, so the program begins again from a known point."},
            {t:"Do the same task again", why:"You only know whether the restart helped when you repeat the task."},
            {t:"Write down the message, and whether it came back", why:"If the problem comes back next week, you already have a note about it."}
          ]
        },
        {
          id:"t6u7-l3-x6",
          after:8,
          type:"mcq",
          q:"Three printers stopped on Tuesday, the morning after an update. You think the update is the cause. Which test could prove you wrong?",
          options:[
            {t:"Read the update’s web page to see how large it was", why:"The size of the update tells you nothing about these printers."},
            {t:"Print from a computer that didn’t get the update", ok:true, why:"If printing fails there too, the update can’t be the whole cause."},
            {t:"Ask the three people if they also blame the update", why:"You’d get three more opinions, but you wouldn’t have tested anything."},
            {
              t:"Install the update again on the same three computers",
              why:"If the printers still fail, you won’t know whether the update was ever the cause."
            }
          ]
        },
        {
          id:"t6u7-l3-x7",
          after:4,
          type:"explain",
          q:"A new support worker asks every caller, “What did you do?” Explain why the answers are often unhelpful, and suggest a better question.",
          size:"3–5 sentences",
          model:"“What did you do?” sounds like “What did you do wrong?” People then defend themselves, and they say “Nothing!” The worker needs facts, such as what was on the screen and when it last worked. A better question is, “What was on the screen just before this happened?” It asks for the same information, and the person doesn’t have to protect themselves.",
          points:[
            "Says that the question sounds like blame",
            "Explains the effect: people hide things or say “nothing”",
            "Gives a new question that asks for a fact",
            "The new question is one that the person can answer safely"
          ]
        }
      ],
      apply:{
        intro:"Practice on a problem that has already been solved. You’ll see which question would have found the answer sooner.",
        tasks:[
          {
            t:"Five questions for one old problem",
            how:[
              "Remember a problem with a device, a machine, a delivery or a plan. Choose one where you later found the cause.",
              "Write the five questions from this lesson, and answer them as you would have on the first day.",
              "Mark the answer that pointed to the cause.",
              "Write one test that would have checked the idea.",
              "If you can’t remember a problem, use the teacher’s laptop 7 from this lesson."
            ],
            write:"The problem… What happened… Who else, and where it worked… When it last worked… What changed… What I saw… The question that helped most… A test…"
          }
        ],
        proof:"Five answers, one marked clue and one test."
      },
      read:[
        {
          book:"ofis",
          where:"Section 1.3 “Connections between Information Systems and Information Technology”",
          note:"A short background on what IT people look after."
        }
      ],
      sources:[
        {t:"Trey Harris (2002), The case of the 500-mile email", url:"https://ibiblio.org/harris/500milemail.html"},
        {
          t:"Trey Harris, FAQ on the 500-mile email (what he changed, and what he isn’t sure of)",
          url:"https://ibiblio.org/harris/500milemail-faq.html"
        },
        {
          t:"Bettenburg and others (2008), What Makes a Good Bug Report? (on steps that repeat a fault)",
          url:"https://web.eecs.umich.edu/~xwangsd/courses/w23/readings/bugreport.pdf"
        }
      ]
    },
    {
      id:"t6u7-l4",
      title:"Explaining tech without talking down",
      minutes:60,
      hook:{
        q:"A doctor says, “Your chest X-ray was impressive.” Researchers asked 215 adults in the United States whether that is good or bad news. How many knew that the doctor meant bad news?",
        options:["About 21%", "About 45%", "About 67%", "About 90%"],
        answer:0,
        reveal:"**About 21%.** To doctors, “impressive” means that something serious is easy to see. To most other people, it sounds like praise. People rarely ask about a word that they think they know. IT has words like this too, and this lesson helps you find them and replace them."
      },
      goals:[
        "Spot everyday words that have a special meaning in IT",
        "Explain a problem in three steps: what it means for you, a picture, what happens next",
        "Remove small words that make people feel stupid",
        "Answer a person’s feelings briefly, and ask for a clearer explanation when you need one"
      ],
      learn:[
        {
          h:"An impressive X-ray",
          body:[
            {lead:"In 2021, researchers from the University of Minnesota took a list of questions to their state fair."},
            "They asked 215 adults without medical training what common medical phrases mean. The results were published in 2022. Here are four of the phrases, in short form.",
            {
              table:[
                ["What the doctor says", "What it means", "Understood correctly"],
                ["“Your cancer screening was negative.”", "Good news: no cancer was found", "96%"],
                ["“Your tumor is progressing.”", "Bad news: it is growing", "79%"],
                ["“Your nodes are positive.”", "Bad news: the cancer has spread", "67%"],
                ["“Your chest X-ray was impressive.”", "Bad news: a problem is easy to see", "21%"]
              ]
            },
            "The study has limits. The people were visitors at one fair, and as a group they had more education than the state average. Results in other places may be different.",
            "The lesson is useful far from hospitals. A long, strange word at least looks difficult. A common word doesn’t, so people may not notice that they have understood the opposite."
          ]
        },
        {
          h:"IT has its own “impressive” words",
          body:[
            "These words are normal in an IT office. Look at what another person may hear.",
            {
              table:[
                ["IT says", "A listener may think", "Say this"],
                [
                  "“Your account is locked.”",
                  "“I’m in trouble.”",
                  "“The system stopped sign-ins after five wrong tries. It does that to protect you.”"
                ],
                ["“The file is corrupt.”", "“Someone did something criminal.”", "“Part of the file is damaged, so the program can’t read it.”"],
                [
                  "“The server is down.”",
                  "“Something fell over in the basement.”",
                  "“The computer that keeps our shared files isn’t answering.”"
                ],
                ["“I’ll remote in.”", "“You’ll what?”", "“I can look at your screen from here, if you say yes.”"],
                [
                  "“Clear your cache.”",
                  "“Delete my… cash?”",
                  "“The browser is showing you an old copy of the page. Let’s make it get a new one.”"
                ]
              ]
            },
            "These words are short, and they are exact for people who share them. The trouble starts when the listener doesn’t. Adding a definition may not be enough. In a US study of 650 adults, published in 2020, technical words made readers less interested, even when a definition was available. A plain word is safer. Why experts stop noticing this is in {{curse-of-knowledge-explaining}}."
          ]
        },
        {
          h:"Three steps for a clear explanation",
          body:[
            "When something breaks, people have one question first: “What does this mean for me?” Answer that before you explain anything.",
            {
              fig:"<svg viewBox=\"0 0 340 316\"><defs><marker id=\"t6f-u7l4\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-rose\" x=\"20\" y=\"8\" width=\"300\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"28.5\" text-anchor=\"middle\">1 What it means for you</text><text class=\"s\" x=\"170\" y=\"45.5\" text-anchor=\"middle\">“Your files are safe.</text><text class=\"s\" x=\"170\" y=\"62.5\" text-anchor=\"middle\">You can’t save new ones yet.”</text><path class=\"d-ink\" d=\"M170 76 L170 92\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l4)\"/><rect class=\"d-gold\" x=\"20\" y=\"96\" width=\"300\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"116.5\" text-anchor=\"middle\">2 A picture of what is happening</text><text class=\"s\" x=\"170\" y=\"133.5\" text-anchor=\"middle\">“The shared cupboard is full.</text><text class=\"s\" x=\"170\" y=\"150.5\" text-anchor=\"middle\">Nothing else fits on the shelves.”</text><path class=\"d-ink\" d=\"M170 164 L170 180\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l4)\"/><rect class=\"d-sage\" x=\"20\" y=\"184\" width=\"300\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"204.5\" text-anchor=\"middle\">3 What happens next, and when</text><text class=\"s\" x=\"170\" y=\"221.5\" text-anchor=\"middle\">“I’ll make space by 2:00.</text><text class=\"s\" x=\"170\" y=\"238.5\" text-anchor=\"middle\">Please keep your file open.”</text><text class=\"s\" x=\"170\" y=\"276\" text-anchor=\"middle\">Many people need no more than step 1.</text><text class=\"s\" x=\"170\" y=\"294\" text-anchor=\"middle\">Technical words can come later, if they ask.</text></svg>",
              alt:"Three boxes from top to bottom. One, what it means for you: your files are safe, you can’t save new ones yet. Two, a picture of what is happening: the shared cupboard is full, nothing else fits on the shelves. Three, what happens next and when: I’ll make space by two o’clock, please keep your file open.",
              cap:"The order matters. A worried person listens better after they know that their work is safe."
            },
            "The picture in step 2 should come from ordinary life and match the part that matters. A full cupboard is good for a full disk, because the answer is the same: remove something or get a bigger one. For more on choosing a comparison, see {{examples-and-analogies}}.",
            "If you don’t know when it will be fixed, say so, and give a time for the next news: “I don’t know yet. I’ll call you at 11:00, even if I have nothing new.”"
          ]
        },
        {
          h:"Example: the read-only file",
          body:[
            "Imagine someone in finance who is excellent with numbers and wants to finish a report. The file opens, but it can’t be changed. The help desk could answer in two ways.",
            {
              ex:"“It’s a lock file issue. Another session has the workbook open with write access, so you’re getting a read-only instance. You just need to wait till the handle is released.”",
              label:"Example: correct, and no help"
            },
            {
              ex:"“Your report is fine, and nothing is lost. The program lets only one person change this file at a time, like a library book that someone has borrowed. The director’s computer has it now. I’ll ask the director to close it, and you should be able to type in about five minutes.”",
              label:"Example: the same facts in three steps"
            },
            "The second answer isn’t simplified until it’s wrong. It says what is happening, who has the file, and when it will change. The listener can explain it to a coworker next week, and that is a good test of any explanation."
          ]
        },
        {
          h:"Small words that sting",
          body:[
            "You can choose the right facts and still make a person feel small. Usually one little word does it.",
            {
              table:[
                ["The sentence", "What the person hears", "Better"],
                ["“You just click Settings.”", "“Everyone else can do this.”", "“Click Settings, at the top right.”"],
                ["“It’s easy.”", "“So why can’t you do it?”", "“It takes three steps. I’ll stay with you.”"],
                ["“As I said before…”", "“You didn’t listen.”", "Say it again, in different words"],
                ["“You should have saved it.”", "“This is your fault.”", "“Let’s see if there’s an older copy.”"]
              ]
            },
            "The opposite mistake is talking to an adult as if they were a child. A slow, sweet voice and “Well done!” for a mouse click can sting as much as “obviously.” An expert in finance doesn’t need praise. They need their file."
          ]
        },
        {
          h:"Your turn 1: rewrite an answer",
          body:[
            {h:"Your turn 1"},
            "A coworker’s mailbox is full, and this answer is in the ticket. The facts are correct. Rewrite it in three steps, in 40 to 80 words.",
            {
              ex:"“Your mailbox has hit its quota, so inbound mail is bouncing. Obviously you need to archive or purge. Just sort by size and get rid of the big stuff.”",
              label:"Example: the first answer"
            },
            "Two facts to help you: a full mailbox can’t receive new messages, and the people who wrote to the coworker got a notice that their mail wasn’t delivered. The old messages are safe."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ex:"“Hi! Your old emails are all safe, but new ones can’t reach you at the moment. Your mailbox is full, like a box at the front door that nobody has emptied. People who wrote to you since this morning got a note saying so. To make space, sort your mail by size and delete the largest ones that you don’t need. Shall we do it together at 2:00? It should take about ten minutes.”",
              label:"Model answer"
            },
            "Check your own version. Does it start with what is safe? Is there a picture? Does the coworker know what to do, and when? Did *obviously* and *just* disappear?"
          ]
        },
        {
          h:"Check that it’s clear, without a quiz",
          body:[
            "“Do you understand?” is a weak question, because almost everyone says yes. Try one of these:",
            {
              list:[
                "**Ask about the next step:** “What will you try first tomorrow morning?”",
                "**Let them drive.** Their hand stays on the mouse, and you point and talk. It’s easier to remember something that you did yourself.",
                "**Take the blame for the question:** “I explained that quickly. Which part should I say again?”"
              ]
            },
            "There is more on this skill in {{checking-understanding}}. If you write the steps down for them, use the words that are on the screen."
          ]
        },
        {
          h:"When the person is upset",
          body:[
            "People contact a help desk on bad days. Most aren’t angry with you. They are afraid of being late, of losing work or of looking foolish.",
            {
              table:[
                ["How they sound", "What may be behind it", "A first sentence"],
                [
                  "Angry: “This is the third time!”",
                  "They have lost trust",
                  "“Three times is too many. I’ll find out why it keeps coming back.”"
                ],
                ["Ashamed: “I’m so stupid with computers.”", "They expect to be judged", "“This one surprises lots of people. Let’s look.”"],
                ["In a panic: “Everything is gone!”", "They fear a loss", "“Don’t close anything. Let’s check what’s still there.”"]
              ]
            },
            "Say one sentence about the feeling, and then do something useful. A long apology keeps the person waiting. If someone insults or threatens you, you may stop: “I want to help, and I can’t do it while you shout. I’ll call you back in ten minutes.” More in {{de-escalation}}."
          ]
        },
        {
          h:"Your turn 2: say it out loud",
          body:[
            {h:"Your turn 2"},
            "Support is often a voice on a phone. Say this explanation aloud, or write it if you prefer.",
            {
              lab:"speak",
              task:"t6u7-l4-s1",
              t:"Your turn 2: the door card",
              prompt:"Explain the problem on the card to a coworker in about 40 seconds. Say what it means for them, give a simple picture, and say what happens next and when. Your coworker is standing outside in the rain.",
              seconds:40,
              textLabel:"Your card",
              text:"**Practice case:** A coworker’s new staff card doesn’t open the door of the café building.\n\n**Facts you know:**\n\n- The card is fine. It was added to the list of cards this morning.\n\n- Each door keeps its own copy of the list. This door hasn’t received the new copy yet.\n\n- The café manager is inside, and can open the door now.\n\n- Your manager will send the new list again. It should work by 10:30.",
              rubric:[
                "I said first how my coworker can get in now",
                "I explained the cause with a picture or in plain words",
                "I said when the card should work",
                "I used no words that my coworker would have to look up",
                "My voice sounded friendly, and not like a teacher’s"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"“Hi! The café manager is inside, and is coming to let you in. There’s nothing wrong with your card. Each door has its own guest list, and that door still has yesterday’s list, so it doesn’t know you yet. My manager is sending the new list now, and your card should work by 10:30. If it doesn’t, call me, and I’ll come over.”",
              label:"Model answer"
            },
            "The first sentence gets your coworker out of the rain. That is step 1. The guest list is the picture, and it is close to what really happens."
          ]
        },
        {
          h:"If you are the one who doesn’t understand",
          body:[
            "You have a right to an explanation that you can use. These sentences are polite, and they work with doctors, banks and mechanics too:",
            {
              list:[
                "“Could you say that again without the technical words?”",
                "“What does that mean for my work today?”",
                "“Let me check: my files are safe, and I should wait until 2:00. Is that right?”"
              ]
            },
            "The third one is the strongest. You say back what you understood, and the other person can correct it at once."
          ]
        },
        {
          h:"Where you’ll see this, and common mistakes",
          body:[
            {
              list:[
                "**Where:** helping a parent with a new phone, explaining your job to a friend, showing a new coworker how the coffee machine works."
              ]
            },
            {
              table:[
                ["Mistake", "Better"],
                ["Explaining the cause first", "Say first what it means for the person"],
                ["Leaving out every technical name", "Give the name once if they’ll see it on a screen or need it to ask for help"],
                ["Taking the mouse and fixing it in silence", "Say what you’re doing, or let them do it"],
                ["Making it so simple that it’s false", "Keep the picture true for the part that matters"]
              ]
            },
            {key:"Start with what it means for the person. Then give a true picture, and say what happens next."}
          ]
        },
        {h:"Key terms", body:[{terms:["it-false-friend-word", "jargon"]}]}
      ],
      try:[
        {
          id:"t6u7-l4-x1",
          after:0,
          type:"mcq",
          q:"A doctor says, “Your chest X-ray was impressive,” and means bad news. In a study, few people understood this. Why?",
          options:[
            {t:"The word is long and rare, so most people had never seen it", why:"“Impressive” is a common word that most people know, and that caused the trouble."},
            {
              t:"The researchers explained the phrase badly before the test",
              why:"The researchers only tested whether people understood the phrase. They didn’t teach anything before it."
            },
            {
              t:"Most of the visitors had never had an X-ray",
              why:"The study didn’t report that. The word has two meanings, and this alone can explain the confusion."
            },
            {
              t:"They knew the word, and it means something different to doctors",
              ok:true,
              why:"People thought they understood the word, so they didn’t ask."
            }
          ]
        },
        {
          id:"t6u7-l4-x2",
          after:1,
          type:"match",
          q:"Match what IT says with a clearer sentence.",
          pairs:[
            ["“The file is corrupt.”", "“Part of the file is damaged.”", "“Corrupt” is also a word for dishonest people, so it can be confusing."],
            ["“You’re locked out.”", "“Sign-in is paused to protect your account.”", "The person learns what happened and can see that it isn’t a punishment."],
            ["“It’s a known issue.”", "“Others have this too, and it’s being repaired.”", "“Known issue” can sound as if you don’t care."],
            ["“You have no permissions.”", "“This folder isn’t open to your account yet.”", "“No permissions” can sound as if the person did something wrong."]
          ]
        },
        {
          id:"t6u7-l4-x3",
          after:2,
          type:"order",
          q:"Put this help desk message in the best order for a worried coworker.",
          items:[
            {t:"Your photos are safe.", why:"Your coworker is most afraid of losing the photos, so talk about that first."},
            {t:"You can’t add new ones this morning.", why:"Once they know the photos are safe, tell them what the problem means for today."},
            {t:"The shared space is full, like a cupboard with no free shelf.", why:"The cupboard is something everyone can picture, so one line is enough to explain the cause."},
            {t:"I’m making more room now.", why:"After the cause, say what you’re doing about it."},
            {t:"Please try again at 11:00.", why:"Give a time at the end, so your coworker knows when to come back."}
          ]
        },
        {
          id:"t6u7-l4-x4",
          after:4,
          type:"sort",
          q:"Respectful, or does it talk down?",
          buckets:["Respectful", "Talks down"],
          items:[
            {t:"“I’ll send you the three steps, so you have them for next time.”", b:0, why:"The person gets something useful to keep."},
            {t:"“Even my grandmother can do this.”", b:1, why:"The sentence insults the listener, and grandmothers too."},
            {t:"“This menu is hard to find. It’s under the three dots.”", b:0, why:"You admit that the menu is hard to find, and you say where it is."},
            {t:"“Good girl! You clicked the right button!”", b:1, why:"The listener is an adult at work, and this is how people talk to a small child."},
            {t:"“It’s very technical, so don’t worry about it.”", b:1, why:"The person asked a question, and this answer shuts them out."},
            {t:"“Would you like the short version or the details?”", b:0, why:"The listener can decide how much they want to know."}
          ]
        },
        {
          id:"t6u7-l4-x5",
          after:4,
          type:"spot",
          q:"You drafted this message to a teacher. Tap the parts that could make the teacher feel stupid.",
          ask:"talks down",
          parts:[
            {t:"Hi, your class files are all safe.", flag:false, why:"This is a good start, because the teacher is probably most worried about the files."},
            " ",
            {t:"As I already explained,", flag:true, why:"The teacher will hear “you didn’t listen.” You can leave this part out."},
            " ",
            {t:"the projector and the laptop have to use the same screen setting.", flag:false, why:"You explain the cause clearly and in plain words."},
            " ",
            {
              t:"You simply press two keys, which is really easy.",
              flag:true,
              why:"If this were easy for the teacher, there would be no ticket. Just say which two keys to press."
            },
            " ",
            {
              t:"I’ve put a card with the keys next to the projector.",
              flag:false,
              why:"The card is useful, and it will still be there next time."
            },
            " ",
            {t:"Try to remember it this time!", flag:true, why:"You sound like a teacher who is tired of a pupil. With the card, nobody has to remember the keys."}
          ]
        },
        {
          id:"t6u7-l4-x6",
          after:8,
          type:"mcq",
          q:"A coworker calls and shouts, “My presentation is gone, and I’m on stage in 20 minutes!” What should you say first?",
          options:[
            {
              t:"“Please calm down, because I can’t help you when you’re like this.”",
              why:"“Calm down” rarely calms anyone. Your coworker hasn’t insulted you and is only afraid."
            },
            {
              t:"“Twenty minutes is enough to look. What was the file called?”",
              ok:true,
              why:"You give your coworker hope without promising anything, and you start searching right away."
            },
            {
              t:"“I’m so sorry. I know how awful this is. The same thing happened to me once, and…”",
              why:"The story is kind, but it uses up part of the 20 minutes."
            },
            {t:"“Did you save it? You should always save to the shared folder.”", why:"The advice may be right, but it can wait until tomorrow."}
          ]
        },
        {
          id:"t6u7-l4-x7",
          after:7,
          type:"explain",
          q:"Explain “updating the software” to a person who thinks that updates only exist to change where the buttons are. Use a picture from ordinary life, and don’t talk down.",
          size:"3–5 sentences",
          model:"You’re right that updates sometimes move the buttons, and that’s annoying. Most of the work is in places you can’t see. It’s like a building where someone checks the locks at night and repairs the weak ones. People who break in learn about weak locks too, so it’s better to repair them early. If you choose a time for updates, such as during lunch, they won’t interrupt you.",
          points:[
            "Takes the person’s complaint seriously",
            "Uses a picture that matches: repairs, locks, maintenance",
            "Gives a reason why it matters to the person",
            "Has no “just,” “obviously” or “simply”"
          ]
        }
      ],
      apply:{
        intro:"Choose one thing that you understand well. It can be from any part of life: a bus card, a sewing machine, a game, a form.",
        tasks:[
          {
            t:"One explanation for one real person",
            how:[
              "Think of a person who doesn’t know this thing. Keep that person in mind.",
              "Write down two words that you use and that they might misunderstand.",
              "Write your explanation in three steps: what it means for them, a picture, what to do next.",
              "Read it aloud. Take out *just*, *simply*, *easy* and *obviously*.",
              "If you can, try it on the person. Ask what they will do first."
            ],
            write:"The person… The thing… Two risky words, and what I’ll say in their place… What it means for you… It’s like… Next, you…"
          }
        ],
        proof:"An explanation of 60 to 100 words that starts with the listener."
      },
      read:[
        {
          book:"ofis",
          where:"Section 1.3 “Connections between Information Systems and Information Technology”",
          note:"See the list of skills. Working with people is there beside the technical ones."
        }
      ],
      sources:[
        {
          t:"Gotlieb and others (2022), Accuracy in Patient Understanding of Common Medical Phrases, JAMA Network Open",
          url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9713608"
        },
        {
          t:"US Agency for Healthcare Research and Quality, PSNet: summary page for the same study",
          url:"https://psnet.ahrq.gov/issue/accuracy-patient-understanding-common-medical-phrases"
        },
        {
          t:"Ohio State University (February 2020), The use of jargon kills people’s interest in science, politics (report on the study of 650 adults)",
          url:"https://news.osu.edu/the-use-of-jargon-kills-peoples-interest-in-science-politics/"
        }
      ]
    },
    {
      id:"t6u7-l5",
      title:"Documenting the fix, and knowing when to escalate",
      minutes:60,
      hook:{
        q:"In a village in Wales, the internet slowed down or stopped every morning at 7:00. It went on for about 18 months, and new cables didn’t help. What was the cause?",
        options:[
          "Too many people checking their email before work",
          "A secret test by the phone company",
          "One resident switching on an old television",
          "Cold night air in the cables"
        ],
        answer:2,
        reveal:"**An old television.** It was second-hand, and it sent out a burst of electrical noise each time it was switched on. Local engineers had tried everything they had. Then one of them asked a specialist team for help, with a clear pattern to follow. This lesson is about good notes, and about passing a problem on well."
      },
      goals:[
        "Write a fix note that a coworker can use next year",
        "Decide when to stop trying and pass a problem on",
        "Hand over a problem so that nobody has to start again",
        "Tell a workaround from a fix, and ask politely for a problem to be escalated"
      ],
      learn:[
        {
          h:"A walk in the rain at 6:00 a.m.",
          body:[
            {
              lead:"Aberhosan is a small village in the hills of Wales. For about 18 months, its internet connection became slow or failed at the same time each morning."
            },
            "Engineers from Openreach, the company that looks after the lines, came again and again. Their tests showed that the network was working. They replaced large parts of the cable. At 7:00 the next morning, the trouble was back.",
            "So Michael Jones, a local engineer, asked the company’s chief engineer team to help. The team drove 55 miles in the early morning. At 6:00, in heavy rain, they walked through the village with a device that shows electrical noise. At 7:00, it showed a large burst.",
            "They followed it to one house. The person who lived there switched on an old second-hand television every day at 7:00. The television’s noise disturbed the lines of the whole village. The owner agreed to stop using it, and the problem ended. Openreach told the story in September 2020."
          ]
        },
        {
          h:"Why the handover worked",
          body:[
            {
              table:[
                ["The local engineers had", "The specialists had"],
                ["A clear pattern: every morning, 7:00", "Equipment that shows electrical noise"],
                ["Tests and new cables that hadn’t helped", "Knowledge of rare causes"]
              ]
            },
            "If Jones had written “Internet bad in Aberhosan, please check,” the specialists might have arrived at noon. The words “every morning at 7:00” sent them there at 6:00.",
            "Passing a problem to someone with other skills, tools or rights is called [[escalation]]. It isn’t a failure."
          ]
        },
        {
          h:"The fix note",
          body:[
            "Most problems come back, often on a day when the person who solved them is away. A **[[it-fix-note|fix note]]** is a short record that lets someone else repeat the solution. Four parts are enough.",
            {
              table:[
                ["Part", "The question it answers"],
                ["Symptom", "What did the person see, in *their* words?"],
                ["Cause", "Why did it happen? If you don’t know, write “not known”"],
                ["Fix", "What were the steps, in order?"],
                ["Check", "How do you know that it worked?"]
              ]
            },
            "Suppose that a teacher’s class list was empty on one shared laptop, and the help desk found out why:",
            {
              ex:"**Title:** Booking system shows no classes (empty list) on a shared laptop\n\n**Symptom:** The teacher’s list is empty on one laptop. The same teacher sees the classes on a phone.\n\n**Cause:** The person before them chose one building in the filter. The browser remembers it.\n\n**Fix:** 1. Look for “Filter” at the top of the list. 2. Choose “All buildings.” 3. Reload the page.\n\n**Check:** The teacher sees tonight’s class.\n\n**Written by** the help desk, February 9. **Seen:** 1 time.",
              label:"Example: a fix note"
            },
            "The title uses the words that a teacher would use. Next time, somebody will search for “no classes.” Nobody will search for “persistent filter state.” When many notes like this are collected in one searchable place, you have a [[knowledge-base|knowledge base]]."
          ]
        },
        {
          h:"What doesn’t belong in a note",
          body:[
            {
              list:[
                "**Passwords and keys.** Write where they are kept, and who may use them.",
                "**Names of people who made mistakes.** “Someone unplugged the box” is enough. A note that embarrasses people makes the next person hide a problem.",
                "**Private details from the ticket.** The cause was a filter, and the teacher’s name isn’t needed.",
                "**“Fixed it.”** Two words that help nobody."
              ]
            },
            "Put a date on every note. Steps that were right in February may be wrong in December, after the program has changed."
          ]
        },
        {
          h:"Your turn 1: repair a note",
          body:[
            {h:"Your turn 1"},
            "You work at a help desk, and you find this note from two years ago:",
            {
              ex:"“Projector room 2. Same as last time. Did the usual, OK now. Password is on the yellow paper. (Same teacher again!!)”",
              label:"Example: the old note"
            },
            "You ask your manager, who remembers it. The projector showed “No signal.” The cable behind it had worked loose, because people move the table. Your manager pushed the cable in, turned the projector off and on, and saw the laptop’s picture. The yellow paper is still there.",
            "Write a better note with four parts. Then say what should happen to the yellow paper."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ex:"**Title:** Projector says “No signal” (room 2)\n\n**Symptom:** The projector is on and shows “No signal.” The laptop works.\n\n**Cause:** The cable behind the projector works loose when the table is moved.\n\n**Fix:** 1. Push the cable in at both ends. 2. Turn the projector off and on.\n\n**Check:** The laptop’s picture is on the wall.\n\n**Idea:** Fasten the cable to the wall, so it stops happening.",
              label:"Model answer"
            },
            "The yellow paper should be taken away, and the password should be changed, because anyone in the room could have read it. The comment about the teacher is gone too. The teacher reported a fault, and the table was the cause.",
            "The last line is a bonus. A note that is used again and again is a sign that something needs a permanent repair."
          ]
        },
        {
          h:"When to pass it on",
          body:[
            "New support workers often worry about asking too early. These questions help. The first “yes” is enough.",
            {
              fig:"<svg viewBox=\"0 0 340 342\"><defs><marker id=\"t6f-u7l5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"10\" y=\"8\" width=\"196\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"108\" y=\"27\" text-anchor=\"middle\">Could someone be hurt, or</text><text x=\"108\" y=\"44\" text-anchor=\"middle\">data be stolen or lost?</text><path class=\"d-ink\" d=\"M208 31 L236 31\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l5)\"/><text class=\"s\" x=\"222\" y=\"24\" text-anchor=\"middle\">yes</text><rect class=\"d-rose\" x=\"240\" y=\"8\" width=\"90\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"285\" y=\"35.5\" text-anchor=\"middle\">Pass it on</text><path class=\"d-ink\" d=\"M108 56 L108 74\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l5)\"/><text class=\"s\" x=\"120\" y=\"69\" text-anchor=\"start\">no</text><rect class=\"d-gold\" x=\"10\" y=\"76\" width=\"196\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"108\" y=\"95\" text-anchor=\"middle\">Does the fix need rights</text><text x=\"108\" y=\"112\" text-anchor=\"middle\">that I don’t have?</text><path class=\"d-ink\" d=\"M208 99 L236 99\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l5)\"/><text class=\"s\" x=\"222\" y=\"92\" text-anchor=\"middle\">yes</text><rect class=\"d-rose\" x=\"240\" y=\"76\" width=\"90\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"285\" y=\"103.5\" text-anchor=\"middle\">Pass it on</text><path class=\"d-ink\" d=\"M108 124 L108 142\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l5)\"/><text class=\"s\" x=\"120\" y=\"137\" text-anchor=\"start\">no</text><rect class=\"d-gold\" x=\"10\" y=\"144\" width=\"196\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"108\" y=\"163\" text-anchor=\"middle\">Could my change affect</text><text x=\"108\" y=\"180\" text-anchor=\"middle\">many people?</text><path class=\"d-ink\" d=\"M208 167 L236 167\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l5)\"/><text class=\"s\" x=\"222\" y=\"160\" text-anchor=\"middle\">yes</text><rect class=\"d-rose\" x=\"240\" y=\"144\" width=\"90\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"285\" y=\"171.5\" text-anchor=\"middle\">Pass it on</text><path class=\"d-ink\" d=\"M108 192 L108 210\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l5)\"/><text class=\"s\" x=\"120\" y=\"205\" text-anchor=\"start\">no</text><rect class=\"d-gold\" x=\"10\" y=\"212\" width=\"196\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"108\" y=\"231\" text-anchor=\"middle\">Have I used my time limit</text><text x=\"108\" y=\"248\" text-anchor=\"middle\">without a new idea?</text><path class=\"d-ink\" d=\"M208 235 L236 235\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l5)\"/><text class=\"s\" x=\"222\" y=\"228\" text-anchor=\"middle\">yes</text><rect class=\"d-rose\" x=\"240\" y=\"212\" width=\"90\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"285\" y=\"239.5\" text-anchor=\"middle\">Pass it on</text><path class=\"d-ink\" d=\"M108 260 L108 278\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l5)\"/><text class=\"s\" x=\"120\" y=\"273\" text-anchor=\"start\">no</text><rect class=\"d-sage\" x=\"10\" y=\"280\" width=\"196\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"108\" y=\"299\" text-anchor=\"middle\">Keep going,</text><text x=\"108\" y=\"316\" text-anchor=\"middle\">and write notes</text></svg>",
              alt:"A decision flow with four questions. One, could someone be hurt, or data be stolen or lost? Two, does the fix need rights that I don’t have? Three, could my change affect many people? Four, have I used my time limit without a new idea? For each question, yes leads to pass it on. If all the answers are no, keep going and write notes.",
              cap:"Decide the time limit before you start. This lesson uses 30 minutes for a normal problem."
            },
            "Why a limit? After half an hour without a new idea, it’s easy to repeat the same three steps with more energy.",
            "The first question has no time limit at all. If something looks like a stolen password, call at once. You don’t need proof. A false alarm costs a few minutes."
          ]
        },
        {
          h:"A handover that saves an hour",
          body:[
            "The next person should be able to continue from where you stopped:",
            {
              list:[
                "**One sentence:** what is wrong, and who can’t work.",
                "**Facts:** scope, start time, exact message.",
                "**Tried:** each test and its *result*. “Restarted” is half a fact. “Restarted, same message” is a whole one.",
                "**Not tried:** what you left alone, and why.",
                "**The person:** who is waiting, what you promised, and when they need it."
              ]
            },
            {
              ex:"“A coworker in finance can’t open the finance archive on the old file server (FILES-01) since 8:30. Message: “Access denied.” It’s the same on two computers. Other people can open other folders there. I haven’t changed any permissions, because you decide those for the archive. She needs one file for a call at 11:00. I told her that you or I would call by 10:00.”",
              label:"Example: a handover to your manager"
            },
            "Your manager sees “same on two computers” and thinks of the account. The work can start at once.",
            "After the handover, you have one more job. Tell your coworker who has the problem now."
          ]
        },
        {
          h:"Workaround or fix?",
          body:[
            "A [[it-workaround|workaround]] lets people continue while the fault is still there. A fix removes the fault. Both are useful, if everybody knows which one they have.",
            {
              table:[
                ["Problem", "Workaround", "Fix"],
                ["The café’s card reader has no connection", "Take cash, and write a list of sales", "Repair the connection"],
                ["A file won’t open for one coworker", "Someone sends them a copy", "Correct the permission"],
                ["The projector’s cable falls out", "Push it in again", "Fasten it"]
              ]
            },
            "Write “workaround” in the ticket, and leave the ticket open. A workaround for one afternoon can easily stay for years."
          ]
        },
        {
          h:"Your turn 2: write the handover",
          body:[
            {h:"Your turn 2"},
            "**Practice case:** you work at the help desk of a community center with a café. The card reader there has stopped. Use the notes below, and write a handover to your manager.",
            {
              lab:"write",
              tool:"draft",
              task:"t6u7-l5-s1",
              words:[70, 140],
              textLabel:"Your notes",
              t:"Your turn 2: the café’s card reader",
              prompt:"Write a handover to your manager about the café’s card reader. Your manager should be able to start without calling the café. Include each result, what wasn’t tried, and what was promised.",
              text:"**Practice case: your notes**\n\nSince 11:40, card reader shows NO CONNECTION. Both cash registers.\n\nCafé manager takes cash. Lunch starts at 12:30, about 60 customers.\n\nWi-Fi for guests works. The café manager’s own phone works.\n\nRestarted reader 1: same message.\n\nMoved reader 1 to the other cash register’s cable: same.\n\nDidn’t touch the gray network box on the wall. Its label says “ask the IT manager.”\n\nCalled the payment company: no known problems today.\n\nTold the café manager: news by 12:10.",
              rubric:[
                "The first sentence says what is wrong and who is affected",
                "Each test has a result",
                "It says that both cash registers have the problem, and that the guest Wi-Fi works",
                "It says what you didn’t touch, and why",
                "It gives the workaround, the lunch deadline and the promise to the café manager"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"“The café can’t take card payments: both cash registers have shown NO CONNECTION since 11:40. The guest Wi-Fi works there. I restarted reader 1 and moved it to the other cash register’s cable, with the same message each time. The payment company says that it has no problems today. I haven’t touched the gray network box, because the label says to ask you. The café manager is taking cash as a workaround. Lunch starts at 12:30 with about 60 customers, and I promised news by 12:10. Can you look at the box now?”",
              label:"Model answer"
            },
            "Your manager can see the suspect: something that both cash registers share and the guest Wi-Fi doesn’t. Good notes often do that."
          ]
        },
        {
          h:"If you are the one waiting",
          body:[
            "You can ask for a problem to be passed on. Do it with facts, and without a threat:",
            {
              ex:"“Thank you for trying. This has stopped us three times this month, on the 3rd, the 10th and the 17th. Could someone look at why it keeps coming back? Who has it next, and when will I hear from them?”",
              label:"Example: a polite push"
            },
            "Dates are stronger than “always.” At the end, ask for a **person** and a **time**."
          ]
        },
        {
          h:"Where you’ll see this, and common mistakes",
          body:[
            {
              list:[
                "**Where:** nurses changing shifts, a note for the person who feeds your cat, a call to a bank that begins with “I’ve already spoken to two people.”"
              ]
            },
            {
              table:[
                ["Mistake", "Better"],
                ["“I’ll write the note later”", "Write it while the ticket is still open"],
                ["Passing on a problem with “It doesn’t work, please help”", "Give scope, tests and results"],
                ["Passing it on, and then forgetting the person", "Tell them who has it, and when they’ll hear"],
                ["Hiding a mistake that you made on the way", "Say it first. “I changed this setting at 10:15” can save hours"]
              ]
            },
            {key:"Write notes for a stranger with the same problem. Pass a problem on early, with results."}
          ]
        },
        {h:"Key terms", body:[{terms:["it-fix-note", "escalation", "it-workaround"]}]}
      ],
      try:[
        {
          id:"t6u7-l5-x1",
          after:1,
          type:"mcq",
          q:"Which piece of information helped the specialists most in Aberhosan?",
          options:[
            {
              t:"The problem had been there for a year and a half",
              why:"A year and a half shows how serious the problem was. It doesn’t tell anyone where to look."
            },
            {
              t:"The cables in the village had been replaced",
              why:"This was useful, because the cables were no longer a suspect. But it didn’t lead the specialists to the house."
            },
            {t:"The village is far from the nearest large town", why:"The specialists had a longer trip because of this, but it didn’t give them a clue."},
            {t:"The trouble came each morning at the same time", ok:true, why:"The specialists knew when to be in the village with their equipment."}
          ]
        },
        {
          id:"t6u7-l5-x2",
          after:3,
          type:"sort",
          q:"Should this be in a fix note?",
          buckets:["Put it in", "Leave it out"],
          items:[
            {t:"The exact message on the screen", b:0, why:"The next person with this problem will search for these words."},
            {t:"The administrator’s password", b:1, why:"Many people read these notes. Write down who to ask for the password."},
            {t:"The date", b:0, why:"The date helps the reader decide how much to trust the steps."},
            {t:"The name of the person who spilled the coffee", b:1, why:"You can write “Liquid in the keyboard.” That explains the cause without shaming anyone."},
            {t:"How to check that it worked", b:0, why:"Without a check, the reader can’t know whether the problem is solved."},
            {t:"“Cause not known”", b:0, why:"It’s fine to admit this. Otherwise the reader might trust a guess."}
          ]
        },
        {
          id:"t6u7-l5-x3",
          after:8,
          type:"match",
          q:"Workaround or fix? Match each action with its best description.",
          pairs:[
            [
              "Print the class list at the front desk today",
              "A workaround: the classroom printer is still broken",
              "The teacher can work today, but the classroom printer is still broken."
            ],
            ["Replace the printer’s damaged cable", "A fix: the cause is removed", "The damaged cable was the cause. With a new one, the printer works and will keep working."],
            [
              "Restart the program each morning before it freezes",
              "A workaround that has become a habit",
              "The restart hides the fault, so nobody looks for it anymore."
            ],
            [
              "Move the cable, so chairs can’t pull it out",
              "A fix that also prevents a repeat",
              "The chairs were the reason why the cable kept failing, and now they can’t reach it."
            ]
          ]
        },
        {
          id:"t6u7-l5-x4",
          after:6,
          type:"mcq",
          q:"You have worked on a normal problem for 35 minutes. Your limit was 30, and you have no new ideas. What should you do?",
          options:[
            {t:"Try the same steps again, more slowly", why:"If a test has failed, you’ll rarely learn anything new when you repeat it."},
            {t:"Pass it to your manager with your notes and results", ok:true, why:"You set a limit for times like this. Your notes will save the next person time."},
            {t:"Close the ticket and ask the person to write again next week", why:"The fault would still be there, and the person would lose a week."},
            {
              t:"Change several settings on the server, in case one of them helps",
              why:"A change on a server can affect many people. If one setting did help, nobody would know which one it was."
            }
          ]
        },
        {
          id:"t6u7-l5-x5",
          after:7,
          type:"order",
          q:"Put this handover in a clear order.",
          items:[
            {t:"The front desk can’t print visitor badges.", why:"Start with what is wrong and who is affected."},
            {t:"It started at 9:20, on both front desk computers.", why:"Once the problem is clear, say how many computers have it and when it started."},
            {t:"I restarted the printer, and it still shows “Offline.”", why:"Now the reader wants to know what you’ve tested and what happened."},
            {t:"I haven’t changed the network settings, because I don’t have the rights.", why:"After your tests, say what you haven’t tried and why."},
            {t:"A school group arrives at 11:00, and I promised them news by 10:15.", why:"Finish with the deadline and what you promised."}
          ]
        },
        {
          id:"t6u7-l5-x6",
          after:7,
          type:"spot",
          q:"This handover is missing results. Tap the parts that the next person **can’t use** as they are.",
          ask:"is too vague to use",
          parts:[
            {t:"The shared calendar is empty for all six youth club workers.", flag:false, why:"The next person learns which system it is, what is wrong and how many people have the problem."},
            " ",
            {t:"I checked some settings.", flag:true, why:"The next person can’t tell which settings you checked or what they showed."},
            " ",
            {t:"It began after 4:00 p.m. yesterday.", flag:false, why:"The next person can ask what changed at about that time."},
            " ",
            {t:"I tried the usual things.", flag:true, why:"“Usual” means something different to everyone, so the next worker will have to do it all again."},
            " ",
            {t:"Staff in the other buildings can see their calendars.", flag:false, why:"The next person can see that the problem is only in one place."},
            " ",
            {t:"They need it soon.", flag:true, why:"“Soon” could mean an hour or a week, so give a time."}
          ]
        },
        {
          id:"t6u7-l5-x7",
          after:6,
          type:"explain",
          q:"A new colleague says, “If I ask for help, people will think I can’t do the job.” Explain why passing a problem on can be part of doing the job well.",
          size:"3–5 sentences",
          model:"I felt like that too. But the job is to get people working again, and it isn’t to solve everything alone. In Aberhosan, the local engineers tried for months, and the problem was solved after one of them asked a specialist team. You also learn from it, because you see how the next person finds the cause. If you pass on clear notes with results, people will see that you did careful work.",
          points:[
            "Says what the goal of the job is",
            "Gives a reason or an example",
            "Mentions clear notes or results",
            "Answers the worry kindly"
          ]
        }
      ],
      apply:{
        intro:"Write a note for a problem that you have already solved. Your future self is the reader.",
        tasks:[
          {
            t:"One fix note",
            how:[
              "Choose something that you have solved more than once: a printer, a faucet, a game, a form, a stiff door.",
              "Write a title in the words that you would search for.",
              "Fill in the four parts: symptom, cause, fix, check. If you don’t know the cause, write “not known.”",
              "Add the date, and take out passwords and names.",
              "Ask someone to follow it. Watch where they stop, and repair that line."
            ],
            write:"Title… Symptom… Cause… Fix: 1… 2… 3… Check… Date… When to ask someone else…"
          }
        ],
        proof:"A note that another person could follow without calling you."
      },
      read:[
        {
          book:"ofis",
          where:"Section 1.3 “Connections between Information Systems and Information Technology”",
          note:"How different specialists work on the same systems."
        }
      ],
      sources:[
        {
          t:"Openreach (2020), Second-hand TV wipes out broadband for entire village",
          url:"https://www.openreach.com/news/second-hand-tv-wipes-out-broadband-for-entire-village"
        },
        {
          t:"Ofcom, the UK communications regulator (2020), Old TV responsible for broadband woes",
          url:"https://www.ofcom.org.uk/news-centre/2020/old-tv-responsible-for-broadband-woes"
        },
        {
          t:"The Irish Times (September 2020), The old television that brought down one village’s broadband",
          url:"https://www.irishtimes.com/culture/tv-radio-web/the-old-television-that-brought-down-one-village-s-broadband-1.4362309"
        }
      ]
    },
    {
      id:"t6u7-l6",
      title:"Working honestly with other people’s data",
      minutes:60,
      hook:{
        q:"In 2023, the US government reported that 23 security guards at one hospital had looked at medical records without a work reason. How did they get into the records?",
        options:[
          "They broke the lock on a file room",
          "They stole a doctor’s password",
          "They used their own logins",
          "They paid a computer expert"
        ],
        answer:2,
        reveal:"**They used their own logins.** No lock was broken. The system let them in, and nobody had a job reason to look. IT support has the same problem every day, because its work opens many doors. This lesson is about what to do when you *can* look."
      },
      goals:[
        "Tell the difference between being able to open something and having a reason to open it",
        "Protect people’s privacy during a support visit or a screen-sharing session",
        "Check who is asking before you reset a password or give access",
        "Know what to do if you see something by accident, or make a mistake"
      ],
      learn:[
        {
          h:"Twenty-three logins",
          body:[
            {
              lead:"Yakima Valley Memorial is a community hospital in Washington State, in the United States. In May 2018, a US government health office began to investigate after a report of a breach there."
            },
            "The office’s finding was that 23 security guards from the emergency department had used their own logins to open patients’ records. They had no reason connected with their work. The records belonged to 419 people. They showed names, dates of birth, addresses, some notes about treatment, and insurance information.",
            "In June 2023, the office announced an agreement. The hospital paid $240,000. It also agreed to improve its rules and its training, and to be watched by the government for two years.",
            "It’s easy to blame only the guards. But notice who paid and who had to change: the hospital. A rule against looking isn’t enough. Somebody also has to decide who needs which door, and check how the doors are used."
          ]
        },
        {
          h:"“I can” is not “I may”",
          body:[
            "A plumber who works in your kitchen can open your letters. They’re on the table. A good plumber doesn’t, and you don’t have to hide them.",
            "Working with data follows the same idea. It’s called **[[it-need-to-know|need to know]]**. Before you open something, you should be able to finish this sentence: “I’m opening this **because**…”, with a task at the end.",
            {
              table:[
                ["You can open it, and…", "May you?"],
                ["Ticket 0240 says that a coworker’s account is damaged, so you open it", "Yes. The task needs it"],
                ["You’re curious about what the coworker earns", "No. Being curious isn’t a task"],
                ["The coworker is your friend, and you want to know if they are ill", "No. Ask your friend"],
                ["You want to test a report, and the coworker’s record is the first one", "No. Use a test record, or ask for one"]
              ]
            },
            "Unit 1 of this track shows how to limit what each account can open. This lesson is about the part that no setting can do for you."
          ]
        },
        {
          h:"A nurse in Finland, and a missing log",
          body:[
            "The second case shows why records of access matter.",
            {
              table:[
                ["When", "What happened"],
                ["1989 to 1994", "A nurse works at a public hospital in Finland. She is also a patient there, and she has HIV"],
                ["1992", "She begins to suspect that coworkers have read her medical record without a reason"],
                ["1996", "She asks the authorities to find out. They can’t: the system didn’t record the names of the people who had opened it"],
                ["1998", "The system is changed, so that past access can be seen"],
                ["2008", "The European Court of Human Rights decides that Finland failed to protect her right to private life"]
              ]
            },
            "The Finnish courts had found no firm evidence that anyone had read her record. But the system had never kept that evidence. The European court said that the weak record keeping was the hospital’s, so she shouldn’t carry the burden of proof.",
            "An **[[it-access-log|access log]]** is a list that a system keeps by itself: who opened what, and when.",
            {
              fig:"<svg viewBox=\"0 0 340 308\"><defs><marker id=\"t6f-u7l6\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"170\" y=\"18\" text-anchor=\"middle\">Who opened this staff record?</text><rect class=\"d-sage\" x=\"8\" y=\"30\" width=\"324\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"18\" y=\"49\" text-anchor=\"start\">Mon 9:12  finance</text><text class=\"s\" x=\"18\" y=\"67\" text-anchor=\"start\">changed the address</text><text class=\"s\" x=\"322\" y=\"49\" text-anchor=\"end\">ticket 0231</text><rect class=\"d-sage\" x=\"8\" y=\"84\" width=\"324\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"18\" y=\"103\" text-anchor=\"start\">Tue 14:05  help desk</text><text class=\"s\" x=\"18\" y=\"121\" text-anchor=\"start\">repaired the account</text><text class=\"s\" x=\"322\" y=\"103\" text-anchor=\"end\">ticket 0240</text><rect class=\"d-rose\" x=\"8\" y=\"138\" width=\"324\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"18\" y=\"157\" text-anchor=\"start\">Tue 21:47  front desk 2</text><text class=\"s\" x=\"18\" y=\"175\" text-anchor=\"start\">viewed only</text><text class=\"s\" x=\"322\" y=\"157\" text-anchor=\"end\">no ticket</text><rect class=\"d-sage\" x=\"8\" y=\"192\" width=\"324\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"18\" y=\"211\" text-anchor=\"start\">Thu 10:30  finance</text><text class=\"s\" x=\"18\" y=\"229\" text-anchor=\"start\">viewed the contract date</text><text class=\"s\" x=\"322\" y=\"211\" text-anchor=\"end\">ticket 0252</text><text class=\"s\" x=\"170\" y=\"262\" text-anchor=\"middle\">The line with no ticket needs a question:</text><text class=\"s\" x=\"170\" y=\"280\" text-anchor=\"middle\">“What was this for?”</text><text class=\"s\" x=\"170\" y=\"298\" text-anchor=\"middle\">There may be a good answer. The log lets you ask.</text></svg>",
              alt:"An access log with four lines for one staff record. Monday 9:12, finance changed the address, ticket 0231. Tuesday 14:05, the help desk repaired the account, ticket 0240. Tuesday 21:47, front desk 2, viewed only, no ticket. Thursday 10:30, finance viewed the contract date, ticket 0252. A note says that the line with no ticket needs a question: what was this for?",
              cap:"A sample log. A log like this protects the person in the record, and it protects honest staff too."
            },
            "At the help desk, you’ll be glad to have the log. If someone asks why you opened that account, the ticket number answers for you."
          ]
        },
        {
          h:"Seven small habits",
          body:[
            "Support workers see a lot by accident: an open email, a family photo, a list of debts. These habits make it easier to be honest.",
            {
              ol:[
                "**Ask first.** “May I look at your screen now?” Wait for the yes.",
                "**Give a moment to tidy.** “Please close anything private first.”",
                "**Say what you are doing.** “I’m opening the printer settings.”",
                "**Look only where the problem is.** You need the file’s size, and you don’t need to read it.",
                "**Let the person type their own password.** Turn your head, or your camera. Never ask for it.",
                "**Finish clearly.** “I’ve disconnected. You should see that the session has ended.”",
                "**Keep the story to yourself.** Don’t tell it at lunch, even without the name. In a small team, everyone can guess."
              ]
            },
            "The first three take ten seconds, and they show respect."
          ]
        },
        {
          h:"Your turn 1: may I?",
          body:[
            {h:"Your turn 1"},
            "You work at the help desk of a community center. Imagine these five situations. For each one, decide: go on, stop, or ask someone first?",
            {
              ol:[
                "You repair the director’s email. The subject line of a message says “Possible job cuts, private.”",
                "A coworker asks, “Can you see if the events coordinator is away on vacation next week? I want to plan a surprise party.”",
                "To test a repair, you need to open one booking in the booking system.",
                "A teacher is away. Her class needs a file that is in her personal folder.",
                "Your manager asks you to delete old accounts. You find one that is still used every night."
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Situation", "A good decision"],
                ["1 The subject line", "Stop reading. Finish the repair with the list of messages closed. Don’t tell anyone what you saw"],
                ["2 The surprise party", "Stop. The coordinator’s days off aren’t yours to share. You can suggest that the coworker asks the coordinator’s team"],
                ["3 The test booking", "Go on, with a test booking. If that isn’t possible, open the one from the ticket"],
                [
                  "4 The teacher’s folder",
                  "Ask first. Call the teacher. If nobody can reach her, the person responsible decides, and you write it down"
                ],
                [
                  "5 The unknown account",
                  "Ask first. It could be a forgotten service, or someone who shouldn’t be there. Deleting it could destroy the evidence"
                ]
              ]
            },
            "Number 1 is the hardest. If it worries you, you can speak to the director in private, and to nobody else."
          ]
        },
        {
          h:"Who is asking?",
          body:[
            "A help desk is full of helpful people, and attackers use that. In May 2025, after attacks on several retailers, the UK’s National Cyber Security Centre published advice for all organizations. One point was about help desks: review how you check who a person is before you reset their password.",
            "The check must not depend on the message itself. A caller can know a birthday, a job title and the name of the boss. So use something that your organization already has:",
            {
              list:[
                "End the call and call back, using the number in the staff or volunteer list.",
                "Or ask the person to come to the desk, or to be confirmed by their manager on a call that *you* start.",
                "Never send a new password in a message to a new address."
              ]
            },
            {
              ex:"“I believe you, and I do this with everyone, including the director. I’m going to hang up and call you on the number in our list. It takes one minute, and it keeps your account safe.”",
              label:"Example: a kind way to say no for now"
            },
            "The rule needs to be the same for important people. An attacker may say that they are important, and that there’s no time."
          ]
        },
        {
          h:"When the boss asks",
          body:[
            "Imagine that the director writes to you: “The café manager is off sick. Can you give me access to her email? I need the bakery’s order.” The need is real.",
            "Don’t say yes or no by yourself. Look for the smallest thing that solves the problem. Could the café manager forward one message? Could the bakery send the order again? If access is the only way, get a written approval under your organization’s own rules. Open the mailbox for one task, with an end date, and make sure that the café manager is told.",
            "Laws about reading staff messages differ from country to country. So do workplace rules. A new support worker should know *who* to ask."
          ]
        },
        {
          h:"Your turn 2: an urgent message",
          body:[
            {h:"Your turn 2"},
            "This arrives in your help desk’s inbox at 4:55 p.m. from an address that you haven’t seen before. List what worries you, and write a reply of three or four sentences.",
            {
              ex:"“Hi, it’s your accounting teacher! New phone and I’m locked out of everything, writing from my private mail. Class starts in 5 min!! Please reset my password and send it here. The director knows about it. Thanks, you’re the best!”",
              label:"Example: the message"
            }
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            "The worries: a new address, a hurry, a new phone (so “don’t call my old number”), a password in a message, and the boss’s name. Each one could be innocent. Together, they mean that you should check.",
            {
              ex:"“Hi! I’d like to get you into your class quickly. I can’t send passwords by email, for anyone. I’m calling the number that we have in the staff list now. If that phone isn’t working, please go to the front desk in your building. They know you, and they can call me from there.”",
              label:"Model reply"
            },
            "If it really is the teacher, the check costs a few minutes. If it isn’t, an attacker has lost. The reply is friendly, because you don’t know yet which one is true."
          ]
        },
        {
          h:"If something goes wrong",
          body:[
            {
              list:[
                "**You saw something private by accident.** Close it, don’t save it, and don’t repeat it.",
                "**You sent something to the wrong person, or opened the wrong record.** Tell your manager the same day. Some laws give an organization only a short time to act.",
                "**You saw something that suggests a person is in danger or that a crime has happened.** Don’t investigate alone, and don’t copy files. Tell the person whose job it is, such as a manager or the police in an emergency."
              ]
            },
            "Reporting your own mistake is hard, and it’s a good reason for people to trust you."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to look for, or ask"],
                ["A phone repair shop", "“Do you need my passcode for this repair?” Make a backup, and remove what you can"],
                [
                  "A support session on your computer",
                  "You started the contact, you can see what they do, and you can end it. See {{tech-support-scams}}"
                ],
                ["Your doctor’s office or bank", "In some countries you can ask who has opened your record"],
                ["Helping a friend with a phone", "Give it back between steps. Don’t scroll"]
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
                ["“The system let me in, so it must be allowed”", "The system checks your account. You check your reason"],
                ["“I only looked. I didn’t change anything”", "Just looking already uses someone’s private information"],
                ["Keeping a private list of passwords, “to help people faster”", "Nobody else should hold them. Reset and let them choose"],
                ["Skipping the check for a voice that you know", "Voices can be copied. Call back"]
              ]
            },
            {key:"Open only what the task needs. Check who is asking. Leave a record that explains why."}
          ]
        },
        {h:"Key terms", body:[{terms:["it-need-to-know", "it-access-log"]}]}
      ],
      try:[
        {
          id:"t6u7-l6-x1",
          after:0,
          type:"mcq",
          q:"A US health office investigated Yakima hospital over how patients’ records had been opened. What was wrong?",
          options:[
            {
              t:"Attackers from outside had copied the hospital’s records",
              why:"The people who opened the records worked at the hospital, and they used their own logins."
            },
            {
              t:"Doctors had shared their passwords with the security guards",
              why:"According to the office, the guards used their own logins."
            },
            {
              t:"The hospital had kept its medical records for too many years",
              why:"The case was about who had looked at the records. How long they were kept didn’t matter."
            },
            {
              t:"Staff had opened records without a reason connected with their work",
              ok:true,
              why:"The staff used real logins, but they had no work reason to look."
            }
          ]
        },
        {
          id:"t6u7-l6-x2",
          after:1,
          type:"sort",
          q:"Does the support worker have a work reason to open it or look?",
          buckets:["Yes, the task needs it", "No"],
          items:[
            {
              t:"A ticket says that a file won’t open, and the owner asks you to try it",
              b:0,
              why:"The owner asked you to open the file, and you need to do that for the ticket."
            },
            {t:"You wonder what your new manager earned before", b:1, why:"You’re only curious, and nobody gave you a task. It doesn’t matter how easy the file is to find."},
            {t:"You check the size of a mailbox that is full", b:0, why:"You need the size of the mailbox, and you can check it without reading the messages."},
            {
              t:"A friend asks if her ex-husband has booked a class",
              b:1,
              why:"Your answer could put someone in danger. Don’t look, and don’t say that he’s in the system."
            },
            {t:"You read a coworker’s chat to see if they like you", b:1, why:"The chat is private, and reading it has nothing to do with support."},
            {
              t:"You look at the access log because a manager asked about one unusual entry",
              b:0,
              why:"Your manager gave you a real task with a clear question."
            }
          ]
        },
        {
          id:"t6u7-l6-x3",
          after:2,
          type:"mcq",
          q:"Why could nobody tell the nurse in Finland who had read her record?",
          options:[
            {t:"The hospital knew the names and refused to tell the court", why:"The authorities found that nobody had recorded the names."},
            {t:"The system hadn’t kept the names of the people who opened it", ok:true, why:"The hospital had no log, so there was nothing to check."},
            {
              t:"She had waited until all of her records were destroyed",
              why:"Her record still existed. What was missing was a list of the people who had opened it."
            },
            {
              t:"The law said that patients may never ask this question",
              why:"Finnish law did promise patients privacy, but the system didn’t support that promise."
            }
          ]
        },
        {
          id:"t6u7-l6-x4",
          after:3,
          type:"order",
          q:"Put a respectful screen-sharing session in order.",
          items:[
            {t:"Ask if now is a good time to look at the screen", why:"Always ask for permission before you do anything else."},
            {t:"Give them a moment to close private things", why:"The person needs a chance to do this before you can see the screen."},
            {t:"Connect, and say what you are opening", why:"If you say what you’re opening, the person can follow what happens on their own computer."},
            {t:"Ask them to type their password themselves", why:"The person types the password, so you never need to know it."},
            {t:"Disconnect, and tell them that you have", why:"At the end, the person should know that nobody is watching any longer."}
          ]
        },
        {
          id:"t6u7-l6-x5",
          after:6,
          type:"spot",
          q:"A caller leaves this voice message. Tap the parts that are a reason to **check carefully** before helping.",
          ask:"is a reason to check",
          parts:[
            {
              t:"Good morning, I’m one of the workers at the youth club.",
              flag:false,
              why:"Every caller says who they are. That’s normal, but it doesn’t prove anything."
            },
            " ",
            {
              t:"I’m calling from a new number.",
              flag:true,
              why:"The new number won’t match the one in your list. Call the listed number anyway."
            },
            " ",
            {t:"I can’t sign in to my email.", flag:false, why:"Many people have trouble signing in, so this isn’t suspicious."},
            " ",
            {t:"Please don’t call me back, just reset it.", flag:true, why:"The caller wants you to skip the check, and that should make you careful."},
            " ",
            {t:"You can read me the new password on my voicemail.", flag:true, why:"Anyone who has that phone could listen to the password."},
            " ",
            {t:"I need to send the trip list today.", flag:false, why:"The caller has a normal reason for work and a normal deadline."}
          ]
        },
        {
          id:"t6u7-l6-x6",
          after:10,
          type:"match",
          q:"Match each event with the best first step.",
          pairs:[
            [
              "You open the wrong person’s record by mistake",
              "Close it, and tell your manager today",
              "The log will show that you opened it. If you report it today, your manager will know why."
            ],
            [
              "The director asks for a coworker’s emails",
              "Look for a smaller solution, and ask for written approval",
              "Written approval protects the coworker, the director and you."
            ],
            ["A known voice asks for a quick password reset", "Call back on the number in your list", "A voice can sound familiar and still not prove who is calling."],
            [
              "You see a photo of a family party while you repair a laptop",
              "Close it, and say nothing about it",
              "You don’t need the photo for the repair, and it’s private."
            ]
          ]
        },
        {
          id:"t6u7-l6-x7",
          after:6,
          type:"explain",
          q:"A coworker is annoyed: “You’ve known me for a year. Why must you call me back before you reset my password?” Explain the reason kindly.",
          size:"3–4 sentences",
          model:"You’re right, and I do recognize your voice. But a voice can be copied, and people who steal accounts often pretend to be a coworker in a hurry. If I make an exception for you, someone could use your name to get the same exception. I call everyone back, the director too, and it takes about a minute.",
          points:[
            "Accepts that the coworker is annoyed",
            "Explains that a voice or a name isn’t proof",
            "Says that the rule is the same for everyone",
            "Shows how the check protects the coworker"
          ]
        }
      ],
      apply:{
        intro:"Write rules for one place where you see other people’s information. It can be a job, a club, a family computer or a shared phone.",
        tasks:[
          {
            t:"My “because” rule",
            how:[
              "List three kinds of private information that you can see there. Don’t write the information itself.",
              "For each one, write when you have a reason to open it: “I open this because…”",
              "Write one situation where you will stop or ask first.",
              "Write how you’ll check who is asking, if someone wants the information.",
              "Say who you would tell if you made a mistake."
            ],
            write:"The place… Three kinds of information I can see… I open them because… I stop or ask when… To check who is asking, I… If I make a mistake, I tell…"
          }
        ],
        proof:"A half-page rule that you would be happy to show to the people whose information it is."
      },
      read:[
        {
          book:"ofis",
          where:"Chapter 6, section 6.1 “Key Concepts in Data Privacy and Data Security”",
          note:"Background on privacy and security in organizations."
        }
      ],
      sources:[
        {
          t:"US Department of Health and Human Services (June 15, 2023), Snooping in Medical Records by Hospital Security Guards Leads to $240,000 HIPAA Settlement",
          url:"https://www.hhs.gov/about/news/2023/06/15/snooping-medical-records-by-hospital-security-guards-leads-240-000-hipaa-settlement.html"
        },
        {
          t:"Global Health and Human Rights Database, I v. Finland (summary of the 2008 judgment)",
          url:"https://www.globalhealthrights.org/i-v-finland/"
        },
        {
          t:"European Court of Human Rights (July 17, 2008), I v. Finland, full judgment",
          url:"https://www.5rb.com/wp-content/uploads/2013/10/I-v-Finland-ECHR-17-July-2008.pdf"
        },
        {
          t:"UK National Cyber Security Centre (May 4, 2025), Incidents impacting retailers: recommendations from the NCSC",
          url:"https://www.ncsc.gov.uk/blog-post/incidents-impacting-retailers"
        }
      ]
    },
    {
      id:"t6u7-l7",
      title:"Jobs in IT, and paths into them",
      minutes:70,
      hook:{
        q:"US government experts expect the number of computer support jobs to fall by about 3% between 2025 and 2035. How many job openings a year do they expect in the same work?",
        options:["None", "About 4,900", "About 48,700", "About 487,000"],
        answer:2,
        reveal:"**About 48,700 a year.** The total can shrink while jobs still open, because people retire or move to other work and are replaced. Both numbers are true, and an advertisement will usually show you only one. This lesson helps you read such numbers, and then lets you try the work for one morning."
      },
      goals:[
        "Read an official job forecast without too much hope or fear",
        "Describe several kinds of IT work, and the skills each one needs",
        "Judge a course or a job ad by asking for evidence",
        "Answer five tickets from people in different moods"
      ],
      learn:[
        {
          h:"Official numbers from six places",
          body:[
            {
              lead:"Some people say that IT jobs are safe forever. Others say that they are finished. Official figures are more useful."
            },
            {
              table:[
                ["Where", "What the figures say", "Source"],
                [
                  "United States",
                  "Computer support: 903,100 jobs in 2025. Forecast for 2025–2035: 3% fewer jobs, and about 48,700 openings a year",
                  "Bureau of Labor Statistics, August 2026"
                ],
                [
                  "Canada",
                  "User support: 119,200 jobs in 2023. For 2024–2033, about 52,600 openings and 52,300 job seekers",
                  "Government job forecast (COPS)"
                ],
                [
                  "Mexico",
                  "Technicians who install and repair networks and computer systems: about 164,000 workers in early 2026",
                  "Data México, Secretariat of Economy"
                ],
                [
                  "European Union",
                  "All ICT specialists: 10.45 million in 2025, or 1 in 20 workers. Growth of 2.6% in a year, after 7.1% in 2020",
                  "Eurostat, April 2026"
                ],
                [
                  "Singapore",
                  "“Tech professionals”: 222,200 in 2025, up 3.8% in a year. 59% work outside the ICT industry",
                  "IMDA, a government agency, 2026"
                ],
                [
                  "Rwanda",
                  "Everyone in the information and communication *industry*: about 17,500 in 2025, or 0.4% of workers",
                  "National statistics office, March 2026"
                ]
              ]
            },
            "*ICT* means information and communication technology. You can’t compare the rows directly. The first three count one kind of work. The European figure counts many, from help desks to programming. Rwanda’s counts an industry: a phone company’s driver is in it, and a hospital’s IT worker isn’t.",
            "No figure here can tell you about your town. For other countries, start with the national statistics office, or with [ILOSTAT](https://ilostat.ilo.org/), the free data site of the International Labour Organization."
          ]
        },
        {
          h:"How to read a job forecast",
          body:[
            "Ask four questions.",
            {
              table:[
                ["Question", "Why it matters"],
                [
                  "Is it the *change* or the *openings*?",
                  "A job can shrink and still need new people. In the US forecast, all the openings come from people who leave"
                ],
                ["Who is counted?", "“Tech jobs” can include managers, salespeople or only programmers"],
                [
                  "How many people want the jobs?",
                  "Canada expects almost the same number of openings and job seekers. Openings alone don’t show the competition"
                ],
                [
                  "When was it written, and by whom?",
                  "Old forecasts miss later changes. A school that sells courses has a reason to sound cheerful"
                ]
              ]
            },
            "Why does the US forecast fall? The bureau expects organizations to use more automated tools, such as chatbots, for simple problems, so fewer workers will be needed. It’s a projection: nobody knows how fast this will happen."
          ]
        },
        {
          h:"More than one kind of job",
          body:[
            {
              table:[
                ["Work", "A normal day", "It may suit you if…"],
                ["**Support**", "Talks with people, solves problems, writes notes", "You like people and variety"],
                ["**Networks and servers**", "Plans, repairs and watches systems that must not stop", "You like to know how things fit together"],
                ["**Security**", "Looks for signs of trouble, sets rules, trains staff", "You notice small things and stay calm"],
                ["**Software**", "Designs, writes and tests programs with a team", "You enjoy long puzzles"],
                ["**Data**", "Keeps numbers correct and makes them useful", "You ask, “Is that figure right?”"],
                ["**Projects, training, writing**", "Organizes work, teaches people, writes guides", "You explain well"]
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 372\"><defs><marker id=\"t6f-u7l7\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"85\" y=\"8\" width=\"170\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"26\" text-anchor=\"middle\">Help desk</text><text class=\"s\" x=\"170\" y=\"43\" text-anchor=\"middle\">people + problems</text><path class=\"d-ink\" d=\"M110 54 L84 92\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l7)\"/><path class=\"d-ink\" d=\"M230 54 L256 92\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l7)\"/><rect class=\"d-lup\" x=\"8\" y=\"96\" width=\"156\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"86\" y=\"121\" text-anchor=\"middle\">Networks, servers</text><text class=\"s\" x=\"86\" y=\"138\" text-anchor=\"middle\">from Units 2 and 3</text><rect class=\"d-lup\" x=\"176\" y=\"96\" width=\"156\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"254\" y=\"121\" text-anchor=\"middle\">Security</text><text class=\"s\" x=\"254\" y=\"138\" text-anchor=\"middle\">from Unit 5</text><path class=\"d-ink\" d=\"M170 54 L170 164 L86 164 L86 174\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l7)\"/><path class=\"d-ink\" d=\"M170 54 L170 164 L254 164 L254 174\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t6f-u7l7)\"/><rect class=\"d-sage\" x=\"8\" y=\"178\" width=\"156\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"86\" y=\"203\" text-anchor=\"middle\">Software: building,</text><text x=\"86\" y=\"220\" text-anchor=\"middle\">testing, planning</text><rect class=\"d-sage\" x=\"176\" y=\"178\" width=\"156\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"254\" y=\"203\" text-anchor=\"middle\">Training, writing,</text><text x=\"254\" y=\"220\" text-anchor=\"middle\">leading a team</text><rect class=\"d-soft\" x=\"8\" y=\"262\" width=\"324\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"288.5\" text-anchor=\"middle\">Many people stay in support, and like it</text><text class=\"s\" x=\"170\" y=\"330\" text-anchor=\"middle\">People also start in any of these boxes,</text><text class=\"s\" x=\"170\" y=\"348\" text-anchor=\"middle\">or come to them from a different job.</text></svg>",
              alt:"A map of paths from the help desk. Arrows lead from help desk, people and problems, to four boxes: networks and servers; security; software, building, testing and planning; and training, writing and leading a team. A box below says that many people stay in support, and like it. People also start in any of these boxes, or come from a different job.",
              cap:"Common moves, and not steps on a ladder. Help desk work is a real job, not just a place to wait for another one."
            },
            "The US bureau names security, network administration and software development as possible next steps from support."
          ]
        },
        {
          h:"What support work is like",
          body:[
            {
              table:[
                ["Often good", "Often hard"],
                ["You help someone every day, and you can see it", "Some people are rude, and some days have too many tickets"],
                ["You learn a little about every system", "The same small problems come back"],
                ["You meet the whole organization", "Nobody calls to say that everything is fine"],
                ["Some jobs allow work from home", "Some need nights, weekends or being on call"]
              ]
            },
            "Pay differs greatly between places. In the US, half of user support specialists earned less than $61,860 a year in May 2025. That tells you nothing about pay in Nairobi, Lima or Kraków, so look at job ads near you.",
            "Women are still a minority. They were 19.5% of the EU’s ICT specialists in 2025, and 19.3% of Mexico’s network and computer technicians in early 2026."
          ]
        },
        {
          h:"Paths in, and their limits",
          body:[
            {
              table:[
                ["Path", "Good for", "Ask about"],
                [
                  "A degree or a college diploma",
                  "People who have time, and want a broad base. Some employers ask for one",
                  "The cost, the final year’s projects, where students work later"
                ],
                ["An industry certificate", "Showing a set of basics", "Whether *local* job ads name it, the exam fee, how soon it ends"],
                ["An apprenticeship or trainee job", "Learning while you earn", "What you’ll be taught, and by whom"],
                ["A move inside your workplace", "People who already know the organization", "Helping the IT team with one small project first"],
                [
                  "Helping a club, school or charity",
                  "Practice, and a real example to talk about",
                  "Who checks your work, and which data you’ll see"
                ]
              ]
            },
            "In the EU, about 69% of ICT specialists had completed higher education, such as a degree, in 2025. So about 31% hadn’t. The US bureau says that requirements for support jobs vary, and that some people start with a high school diploma and certificates. So a degree is common, and it isn’t the only way.",
            "Your earlier work counts too. A waiter has handled angry customers while very busy. A nurse can explain hard things to frightened people."
          ]
        },
        {
          h:"Promises to walk away from",
          body:[
            {
              list:[
                "**“Guaranteed job after 6 weeks.”** Ask for it in writing, with the percentage and how it was counted.",
                "**“No experience, very high pay, start tomorrow.”** Real employers want to meet you.",
                "**“Pay us first for your equipment, visa or training.”** This is a common sign of a job scam.",
                "**“Everyone needs this certificate.”** Read 20 local job ads and count."
              ]
            },
            "A good school can answer three questions: How many people started? How many finished? How many of *those* found work in the field, and by when?"
          ]
        },
        {
          h:"Your turn 1: read a job ad",
          body:[
            {h:"Your turn 1"},
            "Read this ad. Which requirements are essential? What would you ask at the interview?",
            {
              ex:"**IT support assistant, public library network.** You’ll be the first contact for staff in six libraries. You must communicate clearly, keep good notes and be able to travel between sites. You should be comfortable with common office programs. Nice to have: experience with a ticket system, a basic IT certificate, a second language. Some Saturdays. One-year contract.",
              label:"Example: the ad"
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["In the ad", "What it tells you"],
                ["“You must…”: clear communication, notes, travel", "Essential, and none of them is technical"],
                ["“You should…”: office programs", "Expected. Have an example ready"],
                ["“Nice to have”: ticket system, certificate, language", "Helpful. You can apply without them"],
                ["“Some Saturdays. One-year contract”", "Ask how many Saturdays, how they are paid, and what usually happens after one year"]
              ]
            },
            "Also ask: “Who would I learn from?” For the interview itself, see {{star-interview-answers}}. You can use your tickets from this unit as examples, if you say that they were practice."
          ]
        },
        {
          h:"One morning at the desk: five tickets",
          body:[
            {h:"Your turn 2"},
            "Would you like this work? Try it. **Practice case:** you work at the help desk of a community center with three buildings. It is 9:00 a.m., and five tickets are waiting. Choose an order, and write a first reply to each.",
            {
              lab:"write",
              tool:"draft",
              task:"t6u7-l7-s1",
              words:[150, 340],
              textLabel:"Practice case: five tickets",
              t:"Your turn 2: five tickets, five moods",
              prompt:"Write your order (for example 3, 1, 5…). Then write a first reply to each ticket, in two to four sentences. Answer the feeling once, ask or say one useful thing, and tell the person what happens next.",
              text:"**1 · The events coordinator (in a hurry)**\n\n“Badge printer eats paper!!! Need 40 volunteer badges by NOON. Help!!”\n\n**2 · A finance worker (frightened)**\n\n“I think I’ve done something stupid. A page asked for my email password and I typed it. The page looks wrong now. I’m so sorry.”\n\n**3 · A teacher (annoyed)**\n\n“Projector in room 2, again. Third time I’ve written. Does anyone read these? My class is at 6:00 tonight.”\n\n**4 · The director (polite and vague)**\n\n“My computer seems a bit slow. No rush at all. Thank you.”\n\n**5 · A volunteer (embarrassed, from a private address)**\n\n“Sorry to bother you, I know you’re busy with important things. I forgot my password. Silly old me. I need the visitor list tomorrow.”",
              rubric:[
                "The order follows impact and urgency, not how loud the message is",
                "Each reply says what happens next, and when",
                "The teacher’s reply takes “third time” seriously",
                "The finance worker’s reply has no blame and acts at once",
                "The director gets one or two easy questions",
                "The volunteer’s reply is kind and includes an identity check",
                "No reply asks for a password"
              ]
            },
            "Look for the facts, the feeling, the guess and the hidden deadline."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            "One good order is **2, 1, 3, 5, 4**. A stolen password can’t wait. The badges have the next deadline, then the teacher’s class at 6:00, then the volunteer’s list for tomorrow. The director said that there’s no rush.",
            {
              ex:"“Let’s get those forty badges ready by noon. Please don’t pull the paper out, because small pieces can stay inside. I’ll be with you by 9:30. If the printer still isn’t working at 10:30, we’ll print them in another building.”",
              label:"Model reply 1: the events coordinator, in a hurry"
            },
            {
              ex:"“Thank you for telling me so quickly. That helps a lot. Please don’t type anything else on that page. I’m calling my manager and coming to your desk now, and we’ll change your password and check your account together. These pages are made to fool careful people.”",
              label:"Model reply 2: the finance worker, frightened (call, and don’t only write)"
            },
            {
              ex:"“You’re right, three times is too many, and I’m sorry you had to write again. I can see your two earlier tickets. We pushed the cable in each time, and we never fastened it. I’ll do that today, test it by 4:00 and write to you when it’s done.”",
              label:"Model reply 3: the teacher, annoyed"
            },
            {
              ex:"“Thank you. I have two quick questions, so I look in the right place: is it slow all day, or at certain times? And is it everything, or one program? I’ll come by this afternoon.”",
              label:"Model reply 4: the director, polite and vague"
            },
            {
              ex:"“You’re not bothering me at all. People forget passwords every day. To keep your account safe, I’ll call you this afternoon on the number in our volunteer list, and we’ll set a new one together. You’ll have the visitor list in time for tomorrow.”",
              label:"Model reply 5: the volunteer, embarrassed"
            },
            "Check your replies: is there a next step, is there a time, and would you be glad to receive it? Now look from the other side. Which one fact could each person have added to help the desk?"
          ]
        },
        {
          h:"Where you’ll see this, and common mistakes",
          body:[
            {
              list:["**Where:** job ads, school open days, news stories about “the jobs of the future.”"]
            },
            {
              table:[
                ["Mistake", "Better"],
                ["“AI will take all these jobs” or “IT is always safe”", "Read a dated forecast, and watch what employers near you do"],
                ["Collecting five certificates before the first application", "Apply when you meet the essential points"],
                ["Thinking that you must want an IT job to use this unit", "Clear reports, kind questions and good notes help in any job"]
              ]
            },
            {key:"Read the date, the place and who is counted. Then try the work itself, in a small way."}
          ]
        },
        {h:"Key terms", body:[{terms:["it-job-openings", "it-help-desk"]}]}
      ],
      try:[
        {
          id:"t6u7-l7-x1",
          after:1,
          type:"mcq",
          q:"A US forecast says a kind of job will have fewer places in ten years, but openings every year. How can both be true?",
          options:[
            {
              t:"The forecast must contain a mistake in one of the two numbers",
              why:"Both numbers can be true, because they measure different things."
            },
            {t:"New offices open each year, and each needs a large team", why:"If offices kept growing, the total number of jobs would rise. In this forecast, it falls."},
            {t:"Openings are counted in all countries, and jobs in only one", why:"Both numbers come from the US forecast, and both are about the United States."},
            {
              t:"People leave, and some of the places are filled again",
              ok:true,
              why:"The total falls, but many people who retire or move are still replaced."
            }
          ]
        },
        {
          id:"t6u7-l7-x2",
          after:0,
          type:"number",
          q:"The US forecast says that 903,100 support jobs in 2025 will fall by 24,300 by 2035. What percentage is that? Round to one decimal place.",
          answer:2.7,
          tol:0.05,
          unit:"%",
          why:"Divide the change by the starting number: 24,300 ÷ 903,100 = 0.0269, or about **2.7%**. The bureau rounds it to 3%.",
          wrongs:[
            {v:3, tol:0.05, why:"The bureau rounds the figure to 3%, but the question asks for one decimal place."},
            {v:27, tol:0.6, why:"Your decimal point is in the wrong place. 0.027 is 2.7%, not 27%."},
            {v:37.2, tol:0.3, why:"You divided 903,100 by 24,300. Turn it around: divide the change, which is the smaller number, by the starting number."},
            {v:0.027, tol:0.001, why:"You have the right number as a decimal. Multiply it by 100 to get a percentage."}
          ],
          hint2:"Divide the change by the number of jobs in 2025. Then multiply by 100."
        },
        {
          id:"t6u7-l7-x3",
          after:2,
          type:"match",
          q:"Match each person with work that may suit them.",
          pairs:[
            ["Enjoys calming worried people and has a new problem every hour", "Support", "A support worker talks to people all day and sees many different problems."],
            ["Wants to know how every cable and server connects", "Networks and servers", "People who work with networks and servers need to know how all the parts fit together."],
            ["Notices a strange sign-in that others missed", "Security", "In security, a small sign like this can be important."],
            [
              "Loves turning a confusing process into a clear guide",
              "Training and technical writing",
              "IT teams need people who can explain things well."
            ]
          ]
        },
        {
          id:"t6u7-l7-x4",
          after:5,
          type:"sort",
          q:"You read these lines in course ads. Useful evidence, or a warning sign?",
          buckets:["Useful evidence", "Warning sign"],
          items:[
            {
              t:"“Of 80 students who started last year, 61 finished, and 34 now work in IT.”",
              b:0,
              why:"The school gives a number for each step, and you can ask about them."
            },
            {t:"“Job guaranteed! Only today: 70% off!”", b:1, why:"The ad promises a job without giving any terms, and it pushes you to decide now."},
            {t:"“You can talk to three former students.”", b:0, why:"Former students were there, so you can ask them whether the claims are true."},
            {t:"“AI makes degrees worthless.”", b:1, why:"The claim is huge and has no source. It also comes from someone who sells another path."},
            {t:"“This exam costs extra. The fee is on this page.”", b:0, why:"The school tells you about the extra cost before you pay."},
            {
              t:"“We’ll find you a job abroad if you pay the visa fee first.”",
              b:1,
              why:"When you have to pay first for a promised job, it’s often a scam."
            }
          ]
        },
        {
          id:"t6u7-l7-x5",
          after:7,
          type:"mcq",
          q:"An ad says “You must be able to explain problems clearly. A certificate is nice to have.” You explain well and have no certificate. What should you do?",
          options:[
            {t:"Get the certificate first, and look for this job next year", why:"The ad doesn’t require a certificate, and the job may be gone next year."},
            {t:"Apply, and give a true example of explaining something", ok:true, why:"The ad says that you must be able to explain problems, and your example proves that you can."},
            {t:"Apply, and say that the certificate is almost finished", why:"You’d be lying, and one question in the interview would show it."},
            {t:"Wait until you find an ad with no mention of certificates", why:"Many ads list extra wishes like this, so you’d wait a long time."}
          ]
        },
        {
          id:"t6u7-l7-x6",
          after:9,
          type:"order",
          q:"Three tickets arrive together at 1:00 p.m., and there’s one support worker. Put them in the order to handle them.",
          items:[
            {
              t:"“I gave my sign-in code to someone on the phone.”",
              why:"A stranger may be in the account now, and the danger grows every minute."
            },
            {
              t:"“The sound in the hall doesn’t work. Our concert starts at 3:00.”",
              why:"Many people will be at the concert, and it starts in two hours."
            },
            {t:"“Could I get a mouse for left-handed people sometime?”", why:"The person has a good reason to ask, but the mouse can wait for a calm moment."}
          ]
        },
        {
          id:"t6u7-l7-x7",
          after:4,
          type:"explain",
          q:"A friend, 45, has worked in a restaurant for 20 years and says, “I’d like to try IT support, but I have nothing to offer.” Answer honestly: give one real strength, one limit and one small first step.",
          size:"4–6 sentences",
          model:"You have more to offer than you think. You’ve calmed hungry customers for 20 years, and support is full of people having a bad day. You’ll still need to learn the technical basics, and I can’t promise that you’ll find a job quickly, because it depends on where you live. As a first step, read ten local ads for support jobs and count what they ask for. You could also offer to help a club with its computers for a month, and see if you like the work.",
          points:[
            "Names a real strength from restaurant work",
            "Is honest about a limit, such as skills to learn or an uncertain market",
            "Suggests a small, cheap first step",
            "Makes no promise about getting a job"
          ]
        }
      ],
      apply:{
        intro:"Look for facts about one kind of work in one place. You can do this for yourself, for a friend or from curiosity.",
        tasks:[
          {
            t:"A one-page job check",
            how:[
              "Choose one kind of work from this lesson, and one place.",
              "Find one official figure from a statistics office or a government job site. Write the date and who is counted.",
              "Read five to ten job ads. Count what they call essential.",
              "Write one thing that you like about the work, and one that you wouldn’t.",
              "Write one small step that costs nothing. “This isn’t for me” is also a good result."
            ],
            write:"The work, and the place… An official figure, its date, who is counted… The ads ask most often for… I’d like… I wouldn’t like… One small step…"
          }
        ],
        proof:"One page with a dated figure, a count from real ads and a small next step."
      },
      read:[
        {
          book:"ofis",
          where:"Section 1.3 “Connections between Information Systems and Information Technology”, with the part “Career Focus: Training and Education Requirements for Information Systems Fields”",
          note:"The examples of certificates are mainly from the United States."
        }
      ],
      sources:[
        {
          t:"US Bureau of Labor Statistics (August 27, 2026), Occupational Outlook Handbook: Computer Support Specialists",
          url:"https://www.bls.gov/ooh/computer-and-information-technology/computer-support-specialists.htm"
        },
        {
          t:"Eurostat (data from April 2026), ICT specialists in employment",
          url:"https://ec.europa.eu/eurostat/statistics-explained/index.php/ICT_specialists_in_employment"
        },
        {
          t:"Employment and Social Development Canada, Canadian Occupational Projection System 2024–2033: User support technicians (NOC 22221)",
          url:"https://occupations.esdc.gc.ca/sppc-cops/occupationsummarydetail.jsp?tid=119"
        },
        {
          t:"Data México, Secretariat of Economy (first quarter of 2026), Technicians in the installation and repair of networks, equipment and computer systems (in Spanish)",
          url:"https://www.economia.gob.mx/datamexico/es/profile/occupation/tecnicos-en-la-instalacion-y-reparacion-de-redes-equipos-y-en-sistemas-computacionales"
        },
        {
          t:"Singapore Economic Development Board (2026), summary of IMDA’s Singapore Digital Economy Report 2026",
          url:"https://www.edb.gov.sg/en/market-and-industry-reports/singapore-digital-economy-report-2026"
        },
        {
          t:"National Institute of Statistics of Rwanda (March 2026), Labour Force Survey: Annual Report 2025, Tables 4.4 and 4.10",
          url:"https://statistics.gov.rw/sites/default/files/documents/2026-03/Annual%20LFS%202025%20Report..pdf"
        },
        {t:"International Labour Organization, ILOSTAT (labor statistics by country)", url:"https://ilostat.ilo.org/"}
      ]
    }
  ],
  bank:[
    {
      id:"t6u7-q01",
      lesson:"t6u7-l1",
      level:1,
      q:"What is an incident, in help desk language?",
      options:[
        {t:"Any message that contains an angry or worried word", why:"Feelings matter, but an angry message isn’t always about an incident."},
        {t:"A service that worked has stopped or got worse", ok:true, why:"When this happens, the help desk tries to get people working again quickly."},
        {t:"A planned change to a system that the team announces a week before", why:"The team planned this and calls it a change. Nobody plans an incident."},
        {t:"A request for new equipment, such as a chair or a screen", why:"Nothing is broken when someone wants new equipment, so it’s a service request."}
      ]
    },
    {
      id:"t6u7-q02",
      lesson:"t6u7-l1",
      level:1,
      q:"Which two questions set the priority of a ticket?",
      options:[
        {t:"Who sent it, and how senior are they?", why:"A job title doesn’t tell you how much harm it will cause to wait."},
        {
          t:"How long will the fix take, and which tool does it need?",
          why:"These questions help you plan, but a slow fix can still be the most important one."
        },
        {t:"When did it arrive, and how long is the message?", why:"If two tickets are equally important, you can take the earlier one first. But arrival time isn’t the main rule."},
        {t:"How many people are affected, and how soon does it matter?", ok:true, why:"The number of people affected is called impact, and how soon it matters is called urgency."}
      ]
    },
    {
      id:"t6u7-q03",
      lesson:"t6u7-l1",
      level:2,
      q:"You fix a printer setting and are sure it works. What should you do before closing the ticket?",
      options:[
        {
          t:"Close it now, because an open ticket makes the numbers look bad",
          why:"The numbers may look good, but your coworker won’t be happy if the printer still doesn’t work."
        },
        {t:"Leave it open for a month, in case something else goes wrong", why:"If you keep old tickets open, it’s harder to see the ones that need work."},
        {t:"Ask the person to print something", ok:true, why:"Only the person can confirm that their own task works again."},
        {
          t:"Write to the whole building that printing is fixed for everybody",
          why:"You only tested one setting for one person, so you can’t promise this to everybody."
        }
      ]
    },
    {
      id:"t6u7-q04",
      lesson:"t6u7-l1",
      level:2,
      q:"Your own ticket has said “Waiting for you” for four days. What has probably happened?",
      options:[
        {t:"Someone asked you a question, and the work stopped", ok:true, why:"Look for the question in your ticket and answer it, so the work can continue."},
        {t:"The team has decided that your problem isn’t important", why:"If your problem had a low priority, the ticket would usually say “new” or “on hold.”"},
        {t:"The system has lost your ticket, so you should send three more", why:"If you send copies, the information ends up in different places and everyone gets slower."},
        {
          t:"The part you need is still being delivered by the supplier",
          why:"The team would then be waiting for someone else, and the ticket would normally say “on hold.”"
        }
      ]
    },
    {
      id:"t6u7-q05",
      lesson:"t6u7-l1",
      level:3,
      q:"A small museum has one IT person. At 9:00, the ticket desk can’t sell tickets, the director’s calendar is missing one meeting, and a guard reports that a stranger phoned to ask for a password. The IT person can call one colleague for help. What is the best plan?",
      options:[
        {
          t:"Fix the calendar first, since it’s quick and the director will be pleased",
          why:"The calendar is quick to fix, but two serious problems would get worse in the meantime."
        },
        {
          t:"Share the ticket desk and the phone call between them, and do the calendar later",
          ok:true,
          why:"The ticket desk and the phone call can both cause real harm soon. The calendar can wait."
        },
        {
          t:"Do all three in the order they arrived, to be fair to everyone",
          why:"You can treat people fairly and still start with the most serious problems."
        },
        {
          t:"Repair the ticket desk, and ignore the call because no password was given",
          why:"The stranger may try someone else next, so the staff need a quick warning."
        }
      ]
    },
    {
      id:"t6u7-q06",
      lesson:"t6u7-l1",
      level:3,
      q:"A help desk closes 95% of its tickets on the same day, but staff say the same faults return every week. What is the most likely explanation?",
      options:[
        {t:"The staff are describing the faults badly in their messages", why:"The faults would come back even if the staff described them perfectly."},
        {t:"The team should work faster and close the other 5% too", why:"If the team only worked faster, the same faults would still return."},
        {
          t:"The team removes symptoms and doesn’t look for causes",
          ok:true,
          why:"The team closes a ticket after each quick repair, but the cause is still there."
        },
        {
          t:"Faults that return weekly are requests, so they shouldn’t be counted",
          why:"Something stops working each time the fault returns, so it isn’t a request."
        }
      ]
    },
    {
      id:"t6u7-q07",
      lesson:"t6u7-l2",
      level:1,
      q:"What does “steps to reproduce” mean in a ticket?",
      options:[
        {t:"The actions that will repair the problem for good", why:"Those actions are the fix. Steps to reproduce show how to cause the fault."},
        {t:"The actions that make the problem happen again", ok:true, why:"With these steps, the reader can see the fault without being there."},
        {t:"The list of people who have worked on the ticket so far", why:"You’d find those names in the ticket’s history."},
        {t:"The way to print a second copy of the ticket", why:"In a ticket, “reproduce” means “make it happen again.”"}
      ]
    },
    {
      id:"t6u7-q08",
      lesson:"t6u7-l2",
      level:1,
      q:"Which of these should never be in a ticket?",
      options:[
        {t:"The time when the problem started", why:"The start time is one of the most useful facts in a ticket."},
        {t:"The exact words of the error message on your screen", why:"The reader can use the exact words to search for the problem."},
        {t:"The name of the room where the computer is", why:"If you don’t name the place, the reader has to ask you."},
        {t:"Your password", ok:true, why:"Nobody needs your password to help you, and many people can read tickets."}
      ]
    },
    {
      id:"t6u7-q09",
      lesson:"t6u7-l2",
      level:2,
      q:"“The internet is broken in the library,” writes a librarian. Which question will narrow the problem most?",
      options:[
        {t:"“How long have you worked at the library?”", why:"The question is friendly, but the answer won’t tell you anything about the fault."},
        {t:"“Can you please describe the problem in more detail?”", why:"This question is too open, because the librarian doesn’t know which details matter."},
        {
          t:"“Does it happen on every computer there, or on one?”",
          ok:true,
          why:"You’ll find out whether only one computer has the problem or whether they all share it."
        },
        {
          t:"“Have you thought about using your phone’s connection instead?”",
          why:"A phone connection may help the librarian for an hour, but you still don’t know where the problem is."
        }
      ]
    },
    {
      id:"t6u7-q10",
      lesson:"t6u7-l2",
      level:2,
      q:"A ticket says, “Please reinstall the photo program on my computer.” What should the support worker ask first?",
      options:[
        {
          t:"“What happens when you try to use it now?”",
          ok:true,
          why:"The person is asking for a solution. If you know the problem behind it, you may find an easier one."
        },
        {
          t:"“Which version would you like, the old one or the new one?”",
          why:"You’d accept the person’s solution before you know what the problem is."
        },
        {t:"“Can you be without your computer for a whole day this week?”", why:"You can’t ask this yet, because you may not need to reinstall anything."},
        {t:"“Who told you that you could ask for that?”", why:"The question sounds like an accusation, and the answer wouldn’t give you any useful facts."}
      ]
    },
    {
      id:"t6u7-q11",
      lesson:"t6u7-l2",
      level:3,
      q:"Two tickets describe the same fault. Ticket 1: “Error 418 on the staff page, laptop 9, since 2:00.” Ticket 2: “The staff page is terrible, and I think our network was hacked!” What is the best way to use them?",
      options:[
        {
          t:"Work only with ticket 1, and delete ticket 2 because it’s emotional",
          why:"The person who wrote ticket 2 also needs an answer, and they may have seen something important."
        },
        {
          t:"Join them, start from the facts in ticket 1, and ask why ticket 2 says “hacked”",
          ok:true,
          why:"You can start with the facts from ticket 1, and one question is enough to check the worry about hacking."
        },
        {
          t:"Start with ticket 2, because hacking is the most serious word",
          why:"The writer is only guessing that it was hacking. So far, no fact in the ticket supports it."
        },
        {
          t:"Send both to the supplier now, so nobody in the building loses time",
          why:"The supplier would have to ask questions that you can ask right now."
        }
      ]
    },
    {
      id:"t6u7-q12",
      lesson:"t6u7-l2",
      level:3,
      q:"A 2008 study found developers valued steps to reproduce a fault most, but about half of the people who write reports found steps hard to give. Which change to a report form fits this best?",
      options:[
        {t:"Remove the box for steps, since people find it difficult", why:"The form would lose the information that developers find most useful."},
        {t:"Reject every report that has no complete list of steps", why:"Many people find steps hard to give, so many real problems would never be reported."},
        {
          t:"Add short prompts: “I opened… I clicked… Then I saw…”",
          ok:true,
          why:"The form still asks for the steps, and the prompts make them easier to write."
        },
        {t:"Ask for three screenshots in place of the steps", why:"Far fewer developers put screenshots among the three most useful things, so you’d lose something more useful."}
      ]
    },
    {
      id:"t6u7-q13",
      lesson:"t6u7-l3",
      level:1,
      q:"What does “scope” mean when someone reports a problem?",
      options:[
        {t:"How long the repair will probably take to finish", why:"The time a repair will take is an estimate, not the scope."},
        {t:"How angry the person sounds in the message", why:"If someone sounds angry, answer with a kind sentence. But their mood isn’t the scope."},
        {t:"How much a new device would cost", why:"The price of a new device is a question for the budget."},
        {t:"How many people, devices or places have it", ok:true, why:"When you know the scope, you know where to look first."}
      ]
    },
    {
      id:"t6u7-q14",
      lesson:"t6u7-l3",
      level:1,
      q:"Why is it useful to copy an error message before a restart?",
      options:[
        {t:"The message will slow down the computer after the restart", why:"A message on the screen doesn’t make the computer slower."},
        {
          t:"The computer won’t restart until the message has been saved somewhere",
          why:"A computer can restart even if there’s a message on the screen."
        },
        {t:"The restart may remove the message, and with it the clue", ok:true, why:"The exact words may be the best evidence you have, and a restart can delete them."},
        {t:"Copying the message usually repairs the problem", why:"You keep the evidence when you copy the message, but you don’t repair anything."}
      ]
    },
    {
      id:"t6u7-q15",
      lesson:"t6u7-l3",
      level:2,
      q:"You work at a help desk. A teacher can’t open her email on her laptop. It works on her phone and on a coworker’s computer. Where should you look first?",
      options:[
        {t:"At the email program or settings on her laptop", ok:true, why:"The teacher only has this problem on one device, her laptop."},
        {t:"At her email account", why:"Her account works on her phone and on a coworker’s computer."},
        {t:"At the company that provides the email", why:"If the email service had failed, she couldn’t open her email on any device."},
        {t:"At the building’s internet line, which may be too slow", why:"The email opens on a coworker’s computer in the same building, so the line works."}
      ]
    },
    {
      id:"t6u7-q16",
      lesson:"t6u7-l3",
      level:2,
      q:"Which question asks “Did you forget to charge it?” in a kinder way?",
      options:[
        {t:"“Are you sure you know how to charge this model?”", why:"You’d sound as if you doubt that the person can do it."},
        {t:"“Could you leave it on the charger for ten minutes?”", ok:true, why:"You find out whether the battery was empty, and nobody has to admit anything."},
        {t:"“Did somebody else forget to charge it again?”", why:"This question only blames somebody else."},
        {t:"“Why was it not charged before the class?”", why:"The person still has to give you an excuse."}
      ]
    },
    {
      id:"t6u7-q17",
      lesson:"t6u7-l3",
      level:3,
      q:"After a storm, the card machine in a shop fails. The owner says that the storm broke it. The machine in the bakery next door, on the same power line, works. What is the best next step?",
      options:[
        {t:"Buy a new machine, because storms often damage electronics", why:"Nobody has tested the machine yet, and maybe it’s fine."},
        {
          t:"Tell the owner that the storm can’t be the cause",
          why:"The storm could still be the cause. The bakery’s machine only shows that the power line works there."
        },
        {
          t:"Test the shop’s machine in the bakery",
          ok:true,
          why:"If the machine works in the bakery, it’s fine, and you should check the shop’s own connection."
        },
        {t:"Wait for the next storm, to see if the same thing happens", why:"The shop can’t take cards while you wait for another storm."}
      ]
    },
    {
      id:"t6u7-q18",
      lesson:"t6u7-l3",
      level:3,
      q:"A worker changes the cable, updates the program and restarts the computer. The problem is gone. Two weeks later, the same fault appears on 20 computers. What would have helped most?",
      options:[
        {
          t:"Making the three changes one at a time, and testing after each",
          ok:true,
          why:"The worker would know which change helped and could use it on the other 20 computers."
        },
        {t:"Doing the three changes faster on the first computer", why:"Working faster wouldn’t help, because nobody would know which of the three changes worked."},
        {
          t:"Asking the first person to describe their feelings in more detail",
          why:"It’s good to be kind, but you still wouldn’t know which change worked."
        },
        {t:"Making more changes on the first day, to be completely safe", why:"With even more changes, it would be harder to find out what the cause was."}
      ]
    },
    {
      id:"t6u7-q19",
      lesson:"t6u7-l4",
      level:1,
      q:"Why can “Your account is locked” be a risky sentence?",
      options:[
        {
          t:"The words are too technical for anyone outside IT to know",
          why:"Everyone knows the word “locked,” but they may take it in the wrong way."
        },
        {t:"It’s false, because an account can’t be locked", why:"Many systems really do lock an account after wrong tries."},
        {t:"It gives away a secret about how the system is protected", why:"Many people see this message, and it doesn’t give away any secrets."},
        {t:"People may think that they’re in trouble", ok:true, why:"Everyone knows the word “locked,” so people don’t ask what it means here."}
      ]
    },
    {
      id:"t6u7-q20",
      lesson:"t6u7-l4",
      level:1,
      q:"A coworker is worried about a problem. What should an explanation begin with?",
      options:[
        {t:"The technical name of the fault", why:"You can mention the name later, if your coworker needs it at all."},
        {t:"A list of the causes that you have already ruled out", why:"Another support worker might want to hear this, but your coworker is worried about something else."},
        {t:"What the problem means for that person", ok:true, why:"When people know what a problem means for them, they can listen better to the rest."},
        {t:"The rule that should have prevented the problem", why:"Your coworker may feel blamed, and the rule doesn’t help them now."}
      ]
    },
    {
      id:"t6u7-q21",
      lesson:"t6u7-l4",
      level:2,
      q:"Which sentence checks understanding best?",
      options:[
        {
          t:"“So, what will you do first when you open it tomorrow?”",
          ok:true,
          why:"The person has to explain it in their own words, so you hear what they’ve really understood."
        },
        {t:"“Is that clear?”", why:"Almost everyone says yes to this question, even if they haven’t understood."},
        {t:"“You’ve got all of that now, haven’t you?”", why:"The question pushes the person to agree with you."},
        {t:"“Shall I explain it for a third time?”", why:"You’re counting your explanations, and the person may feel blamed for that."}
      ]
    },
    {
      id:"t6u7-q22",
      lesson:"t6u7-l4",
      level:2,
      q:"The network has failed, and you can’t say when it will be back. What is the best message to staff?",
      options:[
        {t:"“It will be back in a few minutes” (to keep people calm)", why:"If the network isn’t back in a few minutes, nobody will believe your next message."},
        {t:"“We don’t know yet. The next update is at 11:00”", ok:true, why:"You admit what you don’t know, and people know when to look again."},
        {
          t:"“Please don’t ask, because the whole team is very busy with it at the moment”",
          why:"The team may really be busy, but people can’t plan anything with this message."
        },
        {t:"No message until the network works again", why:"If people hear nothing, they’ll start to guess and call you."}
      ]
    },
    {
      id:"t6u7-q23",
      lesson:"t6u7-l4",
      level:3,
      q:"Someone explains encryption like this: “It’s like a postcard in a locked box. Only a person with the key can read the card.” A listener asks, “So can the mail carrier see who it’s for?” What does the question show?",
      options:[
        {
          t:"The listener hasn’t understood the picture and needs an easier one",
          why:"The listener understands the picture so well that they can ask about the next detail."
        },
        {t:"The picture is wrong and should never be used", why:"The picture is right about the main point, because the content is protected."},
        {
          t:"The picture works, and it has led to a useful new detail",
          ok:true,
          why:"The address often stays visible. A good picture leads to questions like this."
        },
        {t:"The listener is testing the speaker and doesn’t want an answer", why:"The listener has asked a good question about a real limit of encryption."}
      ]
    },
    {
      id:"t6u7-q24",
      lesson:"t6u7-l4",
      level:3,
      q:"A volunteer writes, “Sorry, stupid question again, I can’t find the form.” It’s the fourth message about the same form this week, from four different people. What is the best response?",
      options:[
        {
          t:"Answer the volunteer, and ask for the form to be moved or renamed",
          ok:true,
          why:"If four people can’t find the form, it’s in the wrong place or has the wrong name."
        },
        {t:"Tell the volunteer to read the last three answers first", why:"The volunteer can’t see other people’s tickets, so they can’t read those answers."},
        {
          t:"Send everyone a message asking them to look more carefully",
          why:"You’d blame the people, and the form would still be hard to find."
        },
        {t:"Answer kindly, and wait to see if a fifth person writes", why:"It’s good to be kind, but after four messages you don’t need a fifth to see the pattern."}
      ]
    },
    {
      id:"t6u7-q25",
      lesson:"t6u7-l5",
      level:1,
      q:"What are the four parts of a fix note?",
      options:[
        {t:"Name, department, phone number, signature", why:"These details tell you who someone is, but they don’t explain a solution."},
        {t:"Price, supplier, model, guarantee", why:"You’d write these details down when you buy something."},
        {t:"Problem, blame, apology, promise", why:"A fix note explains what caused the problem. It doesn’t look for a guilty person."},
        {t:"Symptom, cause, fix, check", ok:true, why:"With these four parts, someone else can recognize the problem, repeat the steps and test the result."}
      ]
    },
    {
      id:"t6u7-q26",
      lesson:"t6u7-l5",
      level:1,
      q:"What is a workaround?",
      options:[
        {t:"A repair that removes the cause for good", why:"When you remove the cause for good, it’s called a fix."},
        {t:"A walk around the building to look for damaged equipment", why:"You might find a cause on a walk like this, but the word means something else."},
        {t:"A way to keep working while the fault is still there", ok:true, why:"A workaround helps people for now, but the fault still needs a fix."},
        {t:"A document that lists every step of a repair", why:"The steps of a repair are part of a fix note."}
      ]
    },
    {
      id:"t6u7-q27",
      lesson:"t6u7-l5",
      level:2,
      q:"Which title will be easiest for a coworker to find next year?",
      options:[
        {
          t:"“Printer prints blank pages after changing the ink”",
          ok:true,
          why:"A coworker with this problem would type these words into the search."
        },
        {t:"“Fix for Tuesday’s problem in the office”", why:"Next year, nobody will remember which Tuesday it was."},
        {t:"“Error message, solved (finally!)”", why:"There are thousands of error messages, and the title doesn’t say which one it was."},
        {
          t:"“Nozzle initialization failure on inkjet output device”",
          why:"The title may be correct, but most people would never search for these words."
        }
      ]
    },
    {
      id:"t6u7-q28",
      lesson:"t6u7-l5",
      level:2,
      q:"A volunteer reports that a stranger called and asked for her sign-in code, and she gave it. You work at the help desk, and you have never handled this before. What should you do?",
      options:[
        {
          t:"Try to solve it alone for 30 minutes, which is your usual limit",
          why:"Your limit is for normal problems. This one gets worse the longer you wait."
        },
        {
          t:"Call your manager at once, even though you aren’t sure",
          ok:true,
          why:"Someone may be stealing her access, so your manager needs to know immediately."
        },
        {
          t:"Ask the volunteer to write a full ticket and wait for an answer",
          why:"You’ll need a record, but first you have to stop the harm."
        },
        {
          t:"Look for proof that the caller was a criminal before telling anyone",
          why:"You can look for proof later. If you act early, you protect people."
        }
      ]
    },
    {
      id:"t6u7-q29",
      lesson:"t6u7-l5",
      level:3,
      q:"A team has a rule: after three uses, a fix note is discussed at the weekly meeting. What is the most likely reason?",
      options:[
        {t:"Notes wear out, and must be written again after three uses", why:"A note can get out of date, but it doesn’t wear out because people use it."},
        {t:"Staff should learn all the notes by heart", why:"Staff can look things up in the notes, so they don’t have to learn them by heart."},
        {
          t:"A problem that returns may need a permanent repair",
          ok:true,
          why:"If a note is used again and again, the team may only be treating the symptom."
        },
        {t:"The team wants to count who solved the most problems", why:"The rule counts how often a problem returns. It doesn’t count what people do."}
      ]
    },
    {
      id:"t6u7-q30",
      lesson:"t6u7-l5",
      level:3,
      q:"You pass on a problem to your manager at 3:00. Then you realize that you changed a setting at 2:15 and didn’t write it down. What should you do?",
      options:[
        {t:"Tell your manager now what you changed, and when", ok:true, why:"Your manager needs this fact, and you save time if you say it early."},
        {t:"Wait, and mention it if your manager asks", why:"Your manager doesn’t know that there’s something to ask. The search may take hours."},
        {t:"Change the setting back without a word", why:"Now you’ve made two changes, and nobody else knows about either of them."},
        {t:"Write in the ticket that the setting was already like that", why:"You’d be lying, and your manager would search in the wrong direction."}
      ]
    },
    {
      id:"t6u7-q31",
      lesson:"t6u7-l6",
      level:1,
      q:"What does “need to know” mean?",
      options:[
        {t:"You learn as much as possible about your coworkers", why:"“Need to know” limits what you look at. You shouldn’t collect more than that."},
        {
          t:"You may open anything that your account can reach",
          why:"Your account shows what you’re able to open. It doesn’t tell you what you’re allowed to open."
        },
        {t:"You must know the password of every person you help", why:"Support workers shouldn’t know anyone else’s password at all."},
        {t:"You open only the information that your task needs", ok:true, why:"You need a reason first. Only then do you open the information."}
      ]
    },
    {
      id:"t6u7-q32",
      lesson:"t6u7-l6",
      level:1,
      q:"What does an access log show?",
      options:[
        {t:"Which files are too large for the system", why:"You’d find file sizes in a report on storage."},
        {t:"The passwords that people have used since the system was installed", why:"A log should never contain passwords."},
        {t:"Who opened something, and when", ok:true, why:"With the log, someone can check later whether there was a reason."},
        {t:"How fast each person works during the day", why:"The log records who opened what. It isn’t meant to measure how fast people work."}
      ]
    },
    {
      id:"t6u7-q33",
      lesson:"t6u7-l6",
      level:2,
      q:"While you repair a laptop, a chat message about a coworker’s divorce appears on the screen. What should you do?",
      options:[
        {
          t:"Look away, close it if you can, and never mention it to others",
          ok:true,
          why:"You saw the message by accident, but you can choose what you do next."
        },
        {t:"Tell the coworker’s manager, who may want to help", why:"The divorce is private, and it’s not for you to tell anyone."},
        {t:"Read the rest, to be sure that it isn’t about work", why:"You don’t need to read the chat to repair the laptop."},
        {
          t:"Tell the owner everything that you read and give some advice",
          why:"The owner didn’t ask for advice, and you’d make a small accident bigger."
        }
      ]
    },
    {
      id:"t6u7-q34",
      lesson:"t6u7-l6",
      level:2,
      q:"A caller gives the correct name, birthday and job title of a staff member and asks for a password reset. What should happen next?",
      options:[
        {t:"Reset it, because three correct answers are enough", why:"Many people can find out a name, a birthday and a job title."},
        {
          t:"Call the number in the staff list, and continue there",
          ok:true,
          why:"The caller didn’t give you the number in the staff list, so you can use it to check."
        },
        {t:"Ask for the old password, to be certain", why:"You should never ask anyone for a password, not even an old one."},
        {
          t:"Refuse, and block the staff member’s account for a week",
          why:"If the caller really is the staff member, they can’t work for a week, and there’s no reason for that."
        }
      ]
    },
    {
      id:"t6u7-q35",
      lesson:"t6u7-l6",
      level:3,
      q:"A small company has no access log for its customer list. The owner says, “I trust my team, so we don’t need one.” What is the strongest reply?",
      options:[
        {
          t:"“You shouldn’t trust them, because most people look at private data.”",
          why:"Nobody has shown that “most people” do this, and you’d insult the team."
        },
        {t:"“With a log, you can give everyone access to every system.”", why:"A log shows who opened something. You still need limits on what each person can open."},
        {
          t:"“A log would also show that your team is honest, if a customer ever asks.”",
          ok:true,
          why:"A log protects honest people too. Without one, the team can’t prove that they did nothing wrong."
        },
        {t:"“Logs stop all wrong access, so you’ll never have a problem.”", why:"A log records who opened something, but it doesn’t stop them."}
      ]
    },
    {
      id:"t6u7-q36",
      lesson:"t6u7-l6",
      level:3,
      q:"The director asks for full access to the mailbox of a worker who is ill, to find one invoice. Which answer respects everybody?",
      options:[
        {
          t:"Ask the supplier for a copy first, and use an approved, limited way if that fails",
          ok:true,
          why:"You try the smallest solution first. If you need the next step, it’s approved and on record."
        },
        {
          t:"Give full access now, because the director is responsible for the organization",
          why:"The director could then read hundreds of private messages, all because of one invoice."
        },
        {t:"Refuse, and don’t offer any other way to get the invoice", why:"The director really does need the invoice, so help to find a smaller way."},
        {
          t:"Search the mailbox yourself and send only the invoice, without telling anyone",
          why:"The problem here is that you’d search in secret. The worker should know about it, and there should be a record."
        }
      ]
    },
    {
      id:"t6u7-q37",
      lesson:"t6u7-l7",
      level:1,
      q:"In a job forecast, what are “openings”?",
      options:[
        {t:"Jobs that didn’t exist before", why:"New jobs are only some of the openings. Many others come from people who leave."},
        {t:"The hours when an office is open to visitors", why:"The word can mean this elsewhere, but in a job forecast an opening is a job that needs a person."},
        {t:"Jobs that anyone can get without an interview", why:"The word “opening” doesn’t tell you how people are chosen for the job."},
        {
          t:"Places to be filled, including those of people who leave",
          ok:true,
          why:"People who leave have to be replaced, so there can be many openings even when the number of jobs falls."
        }
      ]
    },
    {
      id:"t6u7-q38",
      lesson:"t6u7-l7",
      level:1,
      q:"What did the US forecast of August 2026 say about computer support jobs until 2035?",
      options:[
        {t:"The total will double, because every company needs more support", why:"The forecast didn’t show any growth. It showed a small fall."},
        {
          t:"All of them will be replaced by chatbots",
          why:"Chatbots are one reason why the number falls, but most of the jobs are still there in the forecast."
        },
        {
          t:"The total will fall by about 3%, with openings every year",
          ok:true,
          why:"There are still openings because people retire or change jobs."
        },
        {t:"Nothing, because the bureau doesn’t publish figures on this work", why:"The bureau does publish detailed figures on this work."}
      ]
    },
    {
      id:"t6u7-q39",
      lesson:"t6u7-l7",
      level:2,
      q:"Imagine a news story that says, “Europe has 10 million IT workers, so there are 10 million help desk jobs.” What is wrong?",
      options:[
        {t:"The figure counts all kinds of ICT specialists", ok:true, why:"Help desk workers are only one of the groups in this figure."},
        {t:"The figure is too small, because Europe has more IT workers", why:"The number itself isn’t the problem. The story is wrong about who is counted in it."},
        {t:"The figure is from the wrong office, since only the US counts IT jobs", why:"Many countries publish figures about IT jobs, not only the US."},
        {t:"The story should have used the number of openings in the US", why:"The number of openings in the US tells you nothing about jobs in Europe."}
      ]
    },
    {
      id:"t6u7-q40",
      lesson:"t6u7-l7",
      level:2,
      q:"You want to know if a certificate is useful in your city. What is the best evidence?",
      options:[
        {t:"The website of the company that sells the exam", why:"The company earns money when people take the exam, so it isn’t neutral."},
        {t:"How many of 20 local job ads ask for it", ok:true, why:"The ads show you what employers near you want now."},
        {
          t:"A video by someone in another country who loved the course",
          why:"The person may be honest, but the job market in another country is different."
        },
        {
          t:"The number of people in the world who hold it",
          why:"You’d learn that the certificate is popular, but not whether local employers want it."
        }
      ]
    },
    {
      id:"t6u7-q41",
      lesson:"t6u7-l7",
      level:3,
      q:"A school says, “90% of our graduates work in IT.” It had 100 students, and 20 graduated. What should you conclude?",
      options:[
        {t:"About 90 of the 100 students found work in IT", why:"The 90% is only about the students who graduated."},
        {
          t:"The school is lying, because the two numbers can’t both be true",
          why:"Both numbers can be true. The school just doesn’t mention the students who didn’t finish."
        },
        {t:"About 18 of the 100 students who started work in IT", ok:true, why:"90% of the 20 graduates is 18 people. The school’s sentence leaves out the other 80 students."},
        {t:"Nine in ten people who join next year will find work in IT", why:"The 90% is only about graduates, and most people who joined didn’t even finish."}
      ]
    },
    {
      id:"t6u7-q42",
      lesson:"t6u7-l7",
      level:3,
      q:"Two tickets arrive at 9:00. A: “URGENT!!! My chair squeaks and I can’t think!!!” B: “No hurry, but the fire doors in building 2 don’t open with any card today.” Which order and reason are best?",
      options:[
        {
          t:"B first, because it may be a safety problem, whatever the tone",
          ok:true,
          why:"The writer sounds calm, but this could be the most serious ticket of the day."
        },
        {t:"A first, because the writer is upset and has asked for urgent help", why:"The writer really is upset, but a squeaking chair doesn’t put anyone in danger."},
        {
          t:"A first, because a chair is quick to repair and B may take all day",
          why:"The chair may be quick to repair, but it can still wait when people’s safety is involved."
        },
        {
          t:"Either order is fine, because both tickets arrived at the same time",
          why:"The tickets arrived at the same time, but they aren’t equally important."
        }
      ]
    }
  ],
  codex:[
    {
      id:"it-help-desk-work",
      title:"How a help desk works",
      aka:["service desk", "IT support", "tickets", "incident", "service request", "triage"],
      tags:["it", "support", "work"],
      summary:"What a help desk does with a request: record it, sort it by impact and urgency, solve it or pass it on, check with the person, and save what was learned.",
      levels:{
        starter:[
          "A help desk is the place where people ask for help with technology. It works like the front desk of a clinic. Someone listens, writes things down, decides who can’t wait, and sends each person to the right place.",
          "Each request becomes a ticket: a numbered record that stays open until the problem is solved. A ticket means that nothing depends on one person’s memory.",
          {
            list:[
              "**Incident:** something that worked has stopped or got worse.",
              "**Service request:** someone needs something normal, such as access, equipment or advice."
            ]
          },
          "Two questions decide who goes first. How many people are affected? How soon will waiting cause harm? A broken cash register with a line of customers comes before a director’s second screen.",
          "If you are the person asking, give the facts, answer questions quickly, and test the repair before the ticket is closed.",
          {key:"Record it, sort it, solve it or pass it on, and check with the person."}
        ],
        builder:[
          "Most help desks follow the same path: log, sort, work, confirm, close. The confirmation is easy to forget. Only the person who reported the problem can say that they can work again.",
          {
            table:[
              ["", "It can wait", "It can’t wait"],
              ["Many people, or an important service", "Medium", "High"],
              ["One person, small effects", "Low", "Medium"]
            ]
          },
          "Safety and possible security problems go first, even if one person reports them in a calm voice. A job title and exclamation marks don’t change the priority. A real deadline does.",
          "Support is often arranged in lines. The first line solves common problems and collects facts. The second line has deeper knowledge or special rights. The supplier repairs faults in its own product. In a small organization, one person may be the first and second line.",
          "The status of a ticket tells you who must act. “Waiting for you” means that your answer is needed. “On hold” usually means that a part, a supplier or an approval is missing. The names differ between systems.",
          "A help desk also sees patterns that nobody else can see. Several similar tickets from one building on one morning suggest one shared cause."
        ],
        pro:[
          "Many IT teams use words from ITIL, a widely used set of practices for running IT services. In ITIL’s language, an **incident** is an unplanned interruption or drop in quality, and the goal is to restore the service quickly. A **service request** is a normal, low-risk and repeatable need. A **problem** is a cause, or a possible cause, of one or more incidents. The three can end at different times: an incident can be closed with a workaround, while the problem stays open until the cause is removed.",
          "The line between them isn’t always clear. The University of Wisconsin–Madison’s guide for its own staff uses the password reset as an example: it is a routine request, and for a person who can’t sign in it is also a loss of service. Its ticket tool treats it by the form that is used. Your tool may do it differently.",
          "Be careful with numbers. If a team is judged by how quickly it closes tickets, tickets will be closed quickly, and some faults will return every week. Useful measures include how many tickets are reopened, how often the same fault returns, and whether people say that they could work again.",
          "Automated first lines, such as chatbots, take over some common questions. The US Bureau of Labor Statistics names them as one reason why it expects fewer user support jobs in 2035 than in 2025. The work that remains for people is likely to contain more unusual problems, so an easy way to reach a person matters."
        ]
      },
      related:["getting-help", "it-diagnostic-questions", "it-fix-notes-handover"],
      read:[{book:"ofis", where:"Section 1.3 “Connections between Information Systems and Information Technology”"}],
      sources:[
        {
          t:"University of Wisconsin–Madison (June 2026), WiscIT: Incidents vs. Service Requests (vs. Tasks)",
          url:"https://kb.wisc.edu/161932"
        },
        {
          t:"LeTourneau University service desk (2021), Understanding Impact, Urgency, and Priority",
          url:"https://servicedesk.letu.edu/TDClient/2460/Portal/KB/ArticleDet?ID=124740"
        },
        {
          t:"US Bureau of Labor Statistics (August 2026), Computer Support Specialists",
          url:"https://www.bls.gov/ooh/computer-and-information-technology/computer-support-specialists.htm"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"it-diagnostic-questions",
      title:"Questions that find the cause",
      aka:["scope", "open and closed questions", "diagnosis", "explaining tech"],
      tags:["it", "support", "communication"],
      summary:"How to find where a problem is by asking who else has it, when it last worked and what changed, and how to explain the answer without talking down.",
      levels:{
        starter:[
          "If one lamp goes out, you look at the bulb. If every lamp goes out, you look at the street. The best first question about any problem is the same: **who else has it?**",
          {
            list:[
              "One person, one device: look at the device.",
              "One person, every device: look at the account.",
              "Everyone in one room: look at what they share.",
              "Everyone everywhere: look at the service."
            ]
          },
          "Then ask when it last worked, and what has changed since then. Ask in a way that doesn’t blame. “When did you last see the file?” gets a better answer than “Did you delete it?”",
          "When you have the answer, explain it in three steps: what it means for the person, a picture from ordinary life, and what happens next.",
          {key:"Ask who else, since when and what changed. Then start your explanation with the person, and not with the cause."}
        ],
        builder:[
          "Use five questions, in this order:",
          {
            ol:[
              "What were you trying to do, and what happened?",
              "Who else has it, and where does it work?",
              "When did it last work?",
              "What has changed since then?",
              "Can you show me?"
            ]
          },
          "Begin with an open question, because the story may contain a clue that you wouldn’t have asked for. Then use closed questions to remove suspects: “Is the light green?”",
          "Treat a person’s own explanation as a clue. “The server is down” may be wrong, but it tells you that something didn’t open. If someone who knows a report well says that a number looks odd, check the number.",
          "Before you believe an idea, ask what else should be true. If an update broke the printers, a computer without the update should still print. Change one thing at a time, or you won’t know what worked.",
          {
            table:[
              ["Explain it like this", "Example"],
              ["What it means for you", "“Your files are safe. You can’t save new ones yet.”"],
              ["A picture", "“The shared cupboard is full.”"],
              ["What happens next, and when", "“I’ll make space by 2:00.”"]
            ]
          },
          "Leave out *just*, *easy* and *obviously*. They tell the listener that everyone else can already do it."
        ],
        pro:[
          "Changes are good suspects, but people can report only the changes that they know about. In Trey Harris’s story of the 500-mile email, a consultant said honestly that he hadn’t touched the mail system. His update had replaced the mail program with an older version, which couldn’t read the newer settings. The time to wait for an answer became zero, so only nearby servers could reply in time. Harris says that the story is true and that he simplified some technical details. Ask for every change, and also look at the system yourself.",
          "Repeating the fault is powerful evidence. In a 2008 survey about software faults, 83% of the developers who had used steps to reproduce put them among the three most helpful items. Half of the people who wrote reports said that such steps were hard to give. So don’t demand them. Do the task together, and write the steps down as you go.",
          "Everyday words with a special meaning are the hardest to notice. In a 2022 study of 215 adults at a fair in Minnesota, 21% understood that an “impressive” chest X-ray is bad news, and 96% understood a “negative” cancer screening. IT has similar words: *corrupt*, *locked*, *down*, *kill*. A listener who thinks that they know the word won’t ask. The sample was better educated than the state’s average, and results in other places may differ.",
          "To check understanding, ask about the next action: “What will you try first tomorrow?”"
        ]
      },
      related:["troubleshooting-method", "curse-of-knowledge-explaining", "checking-understanding", "it-help-desk-work"],
      read:[{book:"ofis", where:"Section 1.3 “Connections between Information Systems and Information Technology”"}],
      sources:[
        {t:"Trey Harris (2002), The case of the 500-mile email", url:"https://ibiblio.org/harris/500milemail.html"},
        {t:"Trey Harris, FAQ on the 500-mile email", url:"https://ibiblio.org/harris/500milemail-faq.html"},
        {
          t:"Gotlieb and others (2022), Accuracy in Patient Understanding of Common Medical Phrases, JAMA Network Open",
          url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9713608"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"it-fix-notes-handover",
      title:"Fix notes and good handovers",
      aka:["documentation", "escalation", "runbook", "knowledge article", "handover"],
      tags:["it", "support", "writing"],
      summary:"How to record a solution so that someone else can repeat it, when to pass a problem on, and what the next person needs from you.",
      levels:{
        starter:[
          "Most problems come back. A fix note lets someone else solve the problem next time, even when you are away. It is like a recipe card: short, dated and written for a person who wasn’t in the kitchen.",
          {
            list:[
              "**Symptom:** what the person saw, in their words",
              "**Cause:** why it happened, or “not known”",
              "**Fix:** the steps, in order",
              "**Check:** how you know that it worked"
            ]
          },
          "Sometimes you can’t solve a problem yourself. Pass it on if someone could be hurt, if data may be stolen, if you don’t have the rights, if many people could be affected, or if your time limit is over.",
          "Give the next person your tests **and their results**. Then tell the person who is waiting who has the problem now.",
          {key:"Write for a stranger with the same problem. Pass it on early, with results."}
        ],
        builder:[
          "Write the note while the ticket is still open. Give it a title in the words that a person with the problem would type: “Printer prints blank pages after changing the ink.” Put a date on it, because steps go out of date.",
          "Leave out passwords, private details and the names of people who made mistakes. Write where a password is kept and who may use it.",
          "A handover needs five things:",
          {
            ol:[
              "What is wrong, and who can’t work",
              "Scope, start time and exact message",
              "What you tried, with each result",
              "What you didn’t try, and why",
              "Who is waiting, what you promised, and the deadline"
            ]
          },
          "“Restarted” is half a fact. “Restarted, same message” saves the next person from doing it again.",
          {table:[["Word", "Meaning"], ["Workaround", "People can continue, and the fault is still there"], ["Fix", "The fault is gone"]]},
          "Mark a workaround clearly and leave the problem open. If the same note is used again and again, something needs a permanent repair."
        ],
        pro:[
          "Set the time limit before you begin. In our example it is thirty minutes for a normal problem, but your team may choose another. There is no waiting time for danger to people, possible stolen access or loss of data. A false alarm costs minutes.",
          "The Aberhosan case shows what a pattern is worth. For about 18 months, a Welsh village lost good internet service each morning at 7:00. Openreach’s local engineers tested the lines and replaced large sections of cable. Then a local engineer asked the company’s chief engineer team to help. Because the time was known, the specialists walked through the village at 6:00 with a device that shows electrical noise. At 7:00, they followed a burst of noise to an old television. The local team supplied the pattern and the list of failed tests, and the specialists supplied the equipment.",
          "If you changed something during your tests, say so first, with the time. An unreported change can send the next person in the wrong direction for hours. It is also the hardest sentence to write, so a team should thank people for it.",
          "Many teams separate two documents. A fix note answers a known symptom. A **runbook** gives the steps for a planned task or an emergency, such as restarting a server in the right order. Both need an owner and a review date, or they slowly become false."
        ]
      },
      related:["troubleshooting-method", "it-help-desk-work", "writing-instructions", "short-reports"],
      read:[{book:"ofis", where:"Section 1.3 “Connections between Information Systems and Information Technology”"}],
      sources:[
        {
          t:"Openreach (2020), Second-hand TV wipes out broadband for entire village",
          url:"https://www.openreach.com/news/second-hand-tv-wipes-out-broadband-for-entire-village"
        },
        {
          t:"Ofcom (2020), Old TV responsible for broadband woes",
          url:"https://www.ofcom.org.uk/news-centre/2020/old-tv-responsible-for-broadband-woes"
        },
        {
          t:"Bettenburg and others (2008), What Makes a Good Bug Report?",
          url:"https://web.eecs.umich.edu/~xwangsd/courses/w23/readings/bugreport.pdf"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"it-support-privacy",
      title:"Privacy in support work",
      aka:["need to know", "access log", "identity check", "password reset"],
      tags:["it", "privacy", "ethics"],
      summary:"How support workers handle access to other people’s information: a reason for each look, permission, an identity check and a record.",
      levels:{
        starter:[
          "A plumber in your kitchen can read the letters on your table. A good one doesn’t. Support workers have the same choice every day, because their work opens many doors.",
          "The rule is called **need to know**. Before you open something, finish the sentence “I’m opening this because…” with a task.",
          {
            list:[
              "Ask before you look at someone’s screen.",
              "Give them a moment to close private things.",
              "Never ask for a password.",
              "Check who is asking before you reset one: call back on a number that you already have.",
              "Don’t repeat what you saw."
            ]
          },
          "If you open the wrong thing by mistake, close it and tell your manager the same day.",
          {key:"The system checks your account. You check your reason."}
        ],
        builder:[
          "Being able to open a record isn’t permission to read it. In 2023, a US government health office announced that 23 security guards at a hospital in Washington State had used their own logins to read patients’ records without a work reason. The records belonged to 419 people. The hospital paid $240,000 and agreed to new training and two years of monitoring.",
          "An **access log** lists who opened what, and when. It protects the person in the record. It also protects honest staff, if the ticket number explains each line.",
          {
            table:[
              ["Someone asks for…", "A careful answer"],
              ["A password reset by phone", "Call back on the number in the staff list"],
              ["A new password by email", "Set it together, on a call that you started"],
              [
                "Access to a sick coworker’s mail",
                "Look for a smaller solution first. Then ask for written approval, for one task, with an end date"
              ],
              ["Information about a neighbor or friend", "No. Don’t even say whether the person is in the system"]
            ]
          },
          "Use made-up records for tests. If a real one is needed, use the one from the ticket.",
          "Make the check the same for everybody, the director included. Attackers often say that they are important and in a hurry."
        ],
        pro:[
          "In *I v. Finland* (2008), the European Court of Human Rights looked at a nurse who was also a patient at the hospital where she worked. She suspected that coworkers had read her record. In 1996 the authorities couldn’t say who had opened it, because the system hadn’t recorded the names. Finnish courts found no firm evidence that anyone had. The European court decided that Finland had failed to protect her private life. It said that putting the burden of proof on her overlooked the weak record keeping at the hospital. A promise of privacy in law needs a practical way to check it.",
          "In May 2025, the UK’s National Cyber Security Centre advised organizations to review how their help desks check a person’s identity before a password reset, above all for accounts with special rights. It wrote this after attacks on several retailers, and it mentioned reports that attackers had tricked help desks.",
          "Good checks use something that the caller didn’t supply: a call to a listed number, a visit to a desk where people know the person, or a manager reached through the directory. Birthdays, job titles and a familiar voice are weak proof.",
          "Rules on reading staff messages differ by country and workplace. Know who decides. A log also has to be read. If nobody looks at it, it records the harm and doesn’t limit it."
        ]
      },
      related:["privacy-settings", "tech-support-scams", "it-help-desk-work"],
      read:[{book:"ofis", where:"Chapter 6, section 6.1 “Key Concepts in Data Privacy and Data Security”"}],
      sources:[
        {
          t:"US Department of Health and Human Services (2023), settlement with Yakima Valley Memorial Hospital",
          url:"https://www.hhs.gov/about/news/2023/06/15/snooping-medical-records-by-hospital-security-guards-leads-240-000-hipaa-settlement.html"
        },
        {t:"Global Health and Human Rights Database, I v. Finland", url:"https://www.globalhealthrights.org/i-v-finland/"},
        {
          t:"UK National Cyber Security Centre (May 2025), Incidents impacting retailers",
          url:"https://www.ncsc.gov.uk/blog-post/incidents-impacting-retailers"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"it-jobs-and-paths",
      title:"Jobs in IT, and how to read the figures",
      aka:["IT careers", "job openings", "certificates", "labor statistics"],
      tags:["it", "work", "evidence"],
      summary:"Kinds of IT work, common ways in, and how to read official job figures without too much hope or fear.",
      levels:{
        starter:[
          "IT is many jobs. Some people help coworkers all day. Others look after networks, protect systems, build software, check data, teach or write guides. Several of these jobs need patience and clear language as much as technical skill.",
          "There are several ways in: a degree, a certificate, a trainee job, a move inside your workplace, or practice with a club or charity. None of them can promise you a job.",
          "Be careful with figures. A number has a date, a place and a group that it counts. “Tech jobs” may mean only programmers, or everyone in a technology company.",
          {key:"Ask when, where and who is counted. Then read real job ads near you."}
        ],
        builder:[
          "Here are official figures from six places, as they were in December 2026:",
          {
            table:[
              ["Place", "Figure"],
              ["United States", "903,100 computer support jobs in 2025. Forecast to 2035: 3% fewer, and about 48,700 openings a year"],
              ["European Union", "10.45 million ICT specialists of all kinds in 2025, 5.0% of all workers"],
              ["Canada", "119,200 user support jobs in 2023. About 52,600 openings and 52,300 job seekers for 2024–2033"],
              ["Mexico", "About 164,000 technicians for networks and computer systems in early 2026"],
              ["Singapore", "222,200 “tech professionals” in 2025, up 3.8% in a year"],
              ["Rwanda", "About 17,500 people in the information and communication industry in 2025, 0.4% of workers"]
            ]
          },
          "**Change** and **openings** are different. A job can shrink while it still needs new people, because workers retire or move to other work. Openings also don’t show how many people apply.",
          "To judge a course, ask how many students started, how many finished, and how many of *those* found work in the field, and by when. To judge a certificate, count how often local job ads ask for it.",
          "Walk away from guaranteed jobs, pressure to pay today, and employers who want money from you before you start.",
          "In a job ad, separate “must” from “nice to have.” If you meet the essential points and can give true examples, you can apply."
        ],
        pro:[
          "Definitions decide the size of a number. Eurostat counts ICT specialists by the work they do, in any kind of company, and includes user support technicians and also developers and managers of ICT services. The US handbook counts computer support specialists, in two groups: network support and user support. Rwanda’s figure counts everyone in one industry, whatever their job, and leaves out IT workers in hospitals or banks. The figures can’t be placed side by side.",
          "In the US forecast, the total falls by 24,300 jobs between 2025 and 2035, and all the expected openings come from replacing people who leave. The bureau gives the use of automated tools, such as chatbots, as a reason for fewer user support jobs. This is a projection, and it is revised regularly. Look for the newest edition.",
          "The EU’s growth in ICT specialists was 2.6% in 2025, after 7.1% in 2020. Growth can slow without becoming a fall. In 2025, 19.5% of these specialists were women, and 68.8% had completed higher education. So a degree is common in the field as a whole. The EU figure doesn’t show how common it is in support work alone.",
          "Canada’s forecast calls user support balanced: the expected numbers of openings and job seekers are close. Balanced at national level can still mean too many applicants in one city and too few in another.",
          "For other countries, look at the national statistics office or ILOSTAT, and check the year of the survey. Many countries publish only broad groups, so a detailed figure for one job may not exist. If a website gives one without a source, don’t use it."
        ]
      },
      related:["star-interview-answers", "it-help-desk-work", "hard-interview-questions"],
      read:[{book:"ofis", where:"Section 1.3 “Connections between Information Systems and Information Technology”"}],
      sources:[
        {
          t:"US Bureau of Labor Statistics (August 2026), Computer Support Specialists",
          url:"https://www.bls.gov/ooh/computer-and-information-technology/computer-support-specialists.htm"
        },
        {
          t:"Eurostat (data from April 2026), ICT specialists in employment",
          url:"https://ec.europa.eu/eurostat/statistics-explained/index.php/ICT_specialists_in_employment"
        },
        {
          t:"Employment and Social Development Canada, COPS 2024–2033: User support technicians",
          url:"https://occupations.esdc.gc.ca/sppc-cops/occupationsummarydetail.jsp?tid=119"
        },
        {
          t:"Data México (first quarter of 2026), Technicians for networks and computer systems (in Spanish)",
          url:"https://www.economia.gob.mx/datamexico/es/profile/occupation/tecnicos-en-la-instalacion-y-reparacion-de-redes-equipos-y-en-sistemas-computacionales"
        },
        {
          t:"Singapore Economic Development Board (2026), summary of the Singapore Digital Economy Report 2026",
          url:"https://www.edb.gov.sg/en/market-and-industry-reports/singapore-digital-economy-report-2026"
        },
        {
          t:"National Institute of Statistics of Rwanda (March 2026), Labour Force Survey: Annual Report 2025",
          url:"https://statistics.gov.rw/sites/default/files/documents/2026-03/Annual%20LFS%202025%20Report..pdf"
        }
      ],
      checked:"2026-12"
    }
  ],
  terms:[
    {
      id:"it-help-desk",
      term:"Help desk",
      def:"The people and the place that receive requests for help with technology, record them, and solve them or pass them on. Also called a service desk.",
      codex:"it-help-desk-work"
    },
    {
      id:"it-service-request",
      term:"Service request",
      def:"A request for something normal, such as access, equipment or advice. Nothing is broken.",
      codex:"it-help-desk-work"
    },
    {
      id:"it-ticket-priority",
      term:"Priority (of a ticket)",
      def:"A ticket’s place in the order of work. It depends on how many people are affected and how soon waiting will cause harm.",
      codex:"it-help-desk-work"
    },
    {
      id:"it-steps-to-reproduce",
      term:"Steps to reproduce",
      def:"The list of actions that makes a problem happen again, written so that someone else can follow it.",
      codex:"it-diagnostic-questions"
    },
    {
      id:"it-scope",
      term:"Scope (of a problem)",
      def:"How many people, devices or places have a problem. It tells you where to look first.",
      codex:"it-diagnostic-questions"
    },
    {
      id:"it-false-friend-word",
      term:"Everyday word with a special meaning",
      def:"A common word that experts use in their own way, such as “corrupt” or “locked.” Listeners may misunderstand it without noticing.",
      codex:"it-diagnostic-questions"
    },
    {
      id:"it-fix-note",
      term:"Fix note",
      def:"A short, dated record of a problem and its solution: symptom, cause, fix and check.",
      codex:"it-fix-notes-handover"
    },
    {
      id:"it-need-to-know",
      term:"Need to know",
      def:"The rule that you open only the information that your present task needs.",
      codex:"it-support-privacy"
    },
    {
      id:"it-access-log",
      term:"Access log",
      def:"A list, kept by a system, of who opened something and when.",
      codex:"it-support-privacy"
    },
    {
      id:"it-job-openings",
      term:"Job openings (in a forecast)",
      def:"The number of places that will need a person, including those of workers who retire or change jobs.",
      codex:"it-jobs-and-paths"
    }
  ]
});
