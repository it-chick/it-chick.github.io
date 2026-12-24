/* Working with AI · Unit 6 · Choosing tools, and talking about AI at work */
ICA.addUnit({
  id:"t5u6",
  track:"t5",
  n:6,
  title:"Choosing tools, and talking about AI at work",
  icon:"⚖️",
  blurb:"How to decide whether an AI tool is worth using, and how to talk about it with other people. You run a small, fair test and add up the hidden costs. You practice answering a worried coworker and a very eager one, look at decisions that affect people’s lives, and make a plan to keep your own skills.",
  goals:[
    "Test an AI tool on your own work, with a pass bar set in advance and a clock",
    "Add up the full cost of a tool, including checking, dependence and energy",
    "Talk with skeptics and enthusiasts, and turn an argument into a small, safe trial",
    "Recognize decisions about people that need a real human review, and ask for one yourself",
    "Protect the skills that matter to you, and follow AI news calmly"
  ],
  read:[
    {book:"nistgai", where:"Sections 2.5 “Environmental Impacts” and 2.7 “Human-AI Configuration”", note:"Two short parts of an official list of risks."},
    {
      book:"ofis",
      where:"Section 12.3 “Ethics of Artificial Intelligence Development and Machine Learning”",
      note:"Fairness, transparency and human oversight."
    }
  ],
  lessons:[
    {
      id:"t5u6-l1",
      title:"Is it any good? A small, fair test",
      minutes:60,
      hook:{
        q:"In 2025, 16 experienced software developers did 246 real tasks, some with AI tools and some without. Afterward, they believed AI had made them about 20% faster. What did the measurements show?",
        options:["They were about 40% faster", "They were about 20% faster", "There was no difference", "They took about 19% longer"],
        answer:3,
        reveal:"**They took about 19% longer when AI was allowed.** The research group METR ran the study. The developers knew their projects well, and they still misjudged their own speed. So “it feels faster” is not a test result. This lesson shows how to run a small, fair test of any AI tool, with a few real jobs and a clock."
      },
      goals:[
        "Explain why feeling faster isn’t the same as being faster",
        "Plan a small test: a real task, a pass bar set in advance, and similar jobs done both ways",
        "Score answers on the things that matter, including the time spent checking",
        "Say what a small test can and can’t tell you"
      ],
      learn:[
        {
          h:"Sixteen developers and a clock",
          body:[
            {lead:"In early 2025, METR, a nonprofit research group in the United States, tested AI coding tools on real work."},
            "Sixteen developers took part. Each had worked for years on a large open-source project. They listed 246 real jobs from those projects, and each job was assigned at random: AI allowed, or not allowed.",
            {
              table:[
                ["When", "What was found"],
                ["Before the work", "They expected AI to make them 24% faster"],
                ["After the work", "They believed it had made them about 20% faster"],
                ["Measured", "They took 19% longer when AI was allowed"]
              ]
            },
            "This was one small study of experts who worked on projects they knew very well. METR says it doesn’t show that AI slows most people down. In February 2026, the group published newer results that leaned toward a speedup, with wide uncertainty. It said AI probably helps developers more now than in early 2025, but it called its data very weak evidence of how much. One reason was that many developers no longer wanted to do tasks without AI, so the comparison was harder to trust.",
            "One finding is a useful warning for the rest of us. In this study, the people doing the work misjudged whether the tool was saving them time."
          ]
        },
        {
          h:"Why our impressions mislead us",
          body:[
            "You try a tool, it writes a neat page in ten seconds, and it feels like magic. Several things can hide the full picture.",
            {
              table:[
                ["What you notice", "What is easy to miss"],
                ["The first draft appears in seconds", "The minutes spent asking, reading, checking and fixing"],
                ["One excellent answer", "The three ordinary ones, and the one that was wrong"],
                ["The task in the demo", "Your task, with your odd cases and messy notes"],
                ["Smooth, confident sentences", "A wrong price inside one of them"]
              ]
            },
            "A test puts the hidden parts back into the picture. It doesn’t need special software. You need a task, a clock and an honest way to score."
          ]
        },
        {
          h:"A fair test in five steps",
          body:[
            "A **[[fair-test-ai|fair test]]** gives both ways of working the same chance. These five steps are enough for most everyday decisions.",
            {
              fig:"<svg viewBox=\"0 0 340 398\"><defs><marker id=\"t5f-u6l1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"20\" y=\"8\" width=\"300\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"30\" text-anchor=\"middle\">1 Pick one real task</text><text class=\"s\" x=\"170\" y=\"47\" text-anchor=\"middle\">something you do often</text><path class=\"d-ink\" d=\"M170 58 L170 74\" stroke-width=\"2\" marker-end=\"url(#t5f-u6l1)\"/><rect class=\"d-gold\" x=\"20\" y=\"78\" width=\"300\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"100\" text-anchor=\"middle\">2 Set the pass bar</text><text class=\"s\" x=\"170\" y=\"117\" text-anchor=\"middle\">what “good enough” means, in writing</text><path class=\"d-ink\" d=\"M170 128 L170 144\" stroke-width=\"2\" marker-end=\"url(#t5f-u6l1)\"/><rect class=\"d-lup\" x=\"20\" y=\"148\" width=\"300\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"170\" text-anchor=\"middle\">3 Do similar jobs both ways</text><text class=\"s\" x=\"170\" y=\"187\" text-anchor=\"middle\">a coin decides: with AI or without</text><path class=\"d-ink\" d=\"M170 198 L170 214\" stroke-width=\"2\" marker-end=\"url(#t5f-u6l1)\"/><rect class=\"d-lup\" x=\"20\" y=\"218\" width=\"300\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"240\" text-anchor=\"middle\">4 Time everything</text><text class=\"s\" x=\"170\" y=\"257\" text-anchor=\"middle\">asking + checking + fixing</text><path class=\"d-ink\" d=\"M170 268 L170 284\" stroke-width=\"2\" marker-end=\"url(#t5f-u6l1)\"/><rect class=\"d-sage\" x=\"20\" y=\"288\" width=\"300\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"310\" text-anchor=\"middle\">5 Score without the labels</text><text class=\"s\" x=\"170\" y=\"327\" text-anchor=\"middle\">the scorer can’t see which is which</text><path class=\"d-ink\" d=\"M170 338 L170 354\" stroke-width=\"2\" marker-end=\"url(#t5f-u6l1)\"/><rect class=\"d-rose\" x=\"20\" y=\"358\" width=\"300\" height=\"32\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"380\" text-anchor=\"middle\">Decide: use it, limit it or skip it</text></svg>",
              alt:"A flow chart of a fair test. One, pick one real task. Two, set the pass bar in writing. Three, do similar jobs both ways, with a coin to decide which. Four, time everything: asking, checking and fixing. Five, score without the labels. Then decide: use it, limit it or skip it.",
              cap:"Steps 1 and 2 happen before you open the tool."
            },
            {
              list:[
                "**The [[ai-pass-bar|pass bar]] comes first.** If you see the answers first, you will be tempted to call them good enough.",
                "**A coin decides.** If you choose, you may give the easy jobs to the tool without noticing.",
                "**The scorer doesn’t know.** People may judge a text differently when they know a machine wrote it. Remove the labels and ask a coworker to score."
              ]
            }
          ]
        },
        {
          h:"Example: a repair shop tests quote emails",
          body:[
            "Imagine that you own a three-person bicycle repair shop. You write price quotes every day, and you wonder if an assistant could draft them. You write your pass bar first: “Every price and date is right. No promise that we don’t make. Faster than my usual time.” Here is one of your test jobs.",
            {
              ex:"Write a friendly quote email to a customer. Job: replace the chain and cassette on a city bike. Parts 48, labor 30, total 78. We need the bike for two days.",
              label:"The request"
            },
            {
              ex:"Subject: Your repair quote\n\nHi there,\n\nThanks for thinking of us! Replacing the chain and cassette on your city bike will cost 78 in total: 48 for parts and 30 for labor. We’ll have it ready the same day, and all our repairs come with a six-month guarantee. Just reply YES to book your place.\n\nBest wishes,\nThe repair team",
              label:"Sample AI answer (written for this lesson)"
            },
            "The prices are right and the tone is friendly. But two promises are false. You wrote “two days,” and the draft says “the same day.” Your shop has no six-month guarantee: the tool produced a sentence that often appears in emails like this. A customer would be right to expect both."
          ]
        },
        {
          h:"What the clock said",
          body:[
            "The example continues. You have ten similar quotes to write. You toss a coin for each one until one group has five, and the rest go to the other group. You time every part of the work.",
            {
              table:[
                ["Five quotes each way", "Without AI", "With AI"],
                ["Writing, or asking for a draft", "55 min", "20 min"],
                ["Checking and fixing", "10 min", "40 min"],
                ["Total", "65 min", "60 min"],
                ["Average per quote", "13 min", "12 min"],
                ["Errors found in the drafts", "1", "4"]
              ]
            },
            "Before you add up the times, you might guess that AI has cut the work in half. The writing was much faster, but the checking took most of that time back. You saved about one minute per quote, and you had to catch four errors instead of one.",
            "A sensible decision is not to use AI for ordinary quotes. A short template with blanks for the prices and the days would do the job. You could keep the assistant for one task: finding a kinder way to explain an expensive repair."
          ]
        },
        {
          h:"Your turn 1: repair an unfair test",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** you manage the office of a language school. A coworker wants the school to buy a writing assistant and reports this test:",
            {
              ex:"“I tried it on three thank-you notes on Monday. They were really good, and I’m sure it was twice as fast. I showed them to the team, told everyone the AI wrote them, and they loved them. Let’s use it for all our emails to parents.”",
              label:"The coworker’s report"
            },
            "Find four problems with this test. For each one, write a short fix. The answers are in the next part."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Problem", "Fix"],
                ["Thank-you notes are easy. Emails to parents about fees or absences are harder", "Test the task you plan to use it for"],
                ["“Really good” was decided afterward", "Write the pass bar before you start"],
                ["“I’m sure it was twice as fast”", "Time both ways, including checking"],
                ["Everyone knew the AI had written them", "Hide the labels, and mix in notes written by people"]
              ]
            },
            "You may also have written that three examples are too few, or that nobody wrote any notes without AI to compare. Both are right."
          ]
        },
        {
          h:"What to score",
          body:[
            "Choose three or four points that matter for your task. A 0–1–2 scale is enough: 0 is wrong, 1 needs fixing, and 2 is ready to use.",
            {
              table:[
                ["Point", "Ask"],
                ["Correct", "Are all the facts, names, prices and dates right?"],
                ["Complete", "Is everything important there, including exceptions?"],
                ["Fits the reader", "Would this person understand it and find it polite?"]
              ]
            },
            "Then name your **red lines**: errors that fail a draft even if everything else is excellent. For a repair shop, a false promise is a red line. For a clinic, it might be a wrong dose. An average can hide a red line, so report it separately: “5.5 out of 6 on average, but one draft invented a guarantee.”"
          ]
        },
        {
          h:"Your turn 2: read the results",
          body:[
            {h:"Your turn 2"},
            "**Practice case:** the events organizer at a public library tested an assistant on eight event notices, four each way. A coworker scored the first drafts without the labels. Red line: a wrong date, time or place.",
            {
              table:[
                ["", "Without AI", "With AI"],
                ["Average time, with checking", "22 min", "14 min"],
                ["Average score (out of 6)", "4.75", "5.0"],
                ["Red-line errors, first draft", "0", "1 (a wrong day)"],
                ["Red-line errors after checking", "0", "0"]
              ]
            },
            "What should the organizer decide? Write two or three sentences: a decision, a condition, and one thing this test can’t show."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"The organizer can use the assistant for first drafts of event notices, because it saved about eight minutes each and the quality was similar. The condition: a person checks every date, time and place against the booking calendar before anything is printed, because one draft had a wrong day. Four notices each way is a small test, so it can’t show how often errors like that will happen. The organizer should keep a count for the next month.",
              label:"Model answer"
            },
            "Your decision may be more careful than this one. Check that it uses the numbers, includes a condition and admits a limit."
          ]
        },
        {
          h:"What a small test can’t tell you",
          body:[
            {
              list:[
                "**Rare problems.** If a serious error appears once in 50 answers, a test of ten will probably miss it. Keep checking after the test.",
                "**Other tasks.** A test of price quotes tells you about quotes. It says nothing about translating a supplier’s letter.",
                "**The future.** Tools change, sometimes without notice. Keep your test jobs and run them again after a big update. Unit 7 makes this part of a whole workflow ({{responsible-ai-workflow}}).",
                "**Other costs.** Money, energy and dependence on one company don’t show on a clock. Lesson 2 looks at those."
              ]
            },
            {key:"Test the tool on your own task, set the bar before you look, and count every minute."}
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to do"],
                ["A free trial", "Save up some real jobs first. Start the trial when you are ready to test"],
                ["A product page that says “10 times faster”", "Ask: faster at what task, for whom, and who measured it?"],
                ["A new AI button in an app you already use", "Try it on something you have already finished, and compare"],
                ["A friend’s recommendation", "Ask what they use it for. Their task may not be yours"]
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
                ["Testing with a toy question, such as a poem about your cat", "Test with last week’s real work, with private details removed"],
                ["Stopping the clock when the draft appears", "Stop it when the text is ready to send"],
                ["Trying again until one answer is great, then judging that one", "Judge the first answer, or count every attempt"],
                ["Testing once and trusting it forever", "Repeat the same jobs after a big update"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["fair-test-ai", "ai-pass-bar"]}]}
      ],
      try:[
        {
          id:"t5u6-l1-x1",
          after:0,
          type:"mcq",
          q:"What does METR’s 2025 study support?",
          options:[
            {
              t:"AI tools make most people slower at most kinds of work",
              why:"METR says clearly that its study doesn’t show this. It tested 16 experts on projects they knew very well."
            },
            {t:"People can misjudge how much time a tool saves them", ok:true, why:"Yes. The developers felt about 20% faster, and the tasks took 19% longer."},
            {t:"Developers with less experience would have been faster", why:"The study didn’t test that. All 16 were experienced."},
            {
              t:"The developers were careless about their estimates",
              why:"Nothing suggests that. Skilled people gave wrong estimates, and that makes the finding useful."
            }
          ]
        },
        {
          id:"t5u6-l1-x2",
          after:2,
          type:"order",
          q:"Put the steps of a fair test in order.",
          items:[
            {t:"Choose one real task that you do often", why:"Everything else depends on the task."},
            {t:"Write down what “good enough” means", why:"The bar has to be set before you see any answers."},
            {t:"Toss a coin to share similar jobs between the two ways", why:"Chance stops you from giving the easy jobs to one side."},
            {t:"Time each job until the result is ready to use", why:"Checking and fixing count as part of the work."},
            {t:"Ask someone to score the results without labels", why:"A scorer who can’t see the source judges only the work."},
            {t:"Decide to use the tool, limit it or skip it", why:"The decision comes last and uses the bar from step 2."}
          ]
        },
        {
          id:"t5u6-l1-x3",
          after:3,
          type:"spot",
          q:"A library’s events organizer asked an assistant for a notice with these facts: chess club for beginners, Thursday, May 14, 5–6:30 p.m., Room 2, free, sets provided. Tap the parts of this sample AI answer that are wrong or invented.",
          ask:"is wrong or invented",
          parts:[
            {t:"Beginners’ Chess Club", flag:false, why:"This matches the facts in the request."},
            " ",
            {t:"Join us on Thursday, May 14, from 5 to 7 p.m.", flag:true, why:"The time is wrong. The club ends at 6:30."},
            " ",
            {t:"in Room 2.", flag:false, why:"The room is right."},
            " ",
            {t:"It’s free, and we provide the chess sets.", flag:false, why:"Both facts match."},
            " ",
            {
              t:"Our expert coach will help you improve quickly.",
              flag:true,
              why:"Nobody mentioned a coach. Sentences like this are common in notices, so the tool produced one."
            },
            " ",
            {t:"Snacks and drinks are included.", flag:true, why:"This is invented too, and visitors would expect it."}
          ]
        },
        {
          id:"t5u6-l1-x4",
          after:4,
          type:"number",
          q:"The front desk of a clinic tests an assistant on four general notices with no patient details. For the four together, asking took 12 minutes, checking took 28 minutes and fixing took 16 minutes. What was the average time per notice, in minutes?",
          answer:14,
          tol:0.1,
          unit:"minutes",
          why:"12 + 28 + 16 = 56 minutes. 56 ÷ 4 = **14 minutes** per notice.",
          wrongs:[
            {v:3, tol:0.1, why:"That counts only the asking (12 ÷ 4). Checking and fixing are part of the work."},
            {v:10, tol:0.1, why:"That leaves out the fixing: (12 + 28) ÷ 4. The notice isn’t finished until it is fixed."},
            {v:56, tol:0.1, why:"That is the total for all four notices. Divide by 4 for the average."}
          ],
          hint2:"Add all three kinds of time first. Then divide by the number of notices."
        },
        {
          id:"t5u6-l1-x5",
          after:2,
          type:"sort",
          q:"Is each choice fair, or does it give one side an advantage?",
          buckets:["Fair", "Gives one side an advantage"],
          items:[
            {t:"A coin decides which jobs are done with AI", b:0, why:"Chance shares easy and hard jobs without a favorite."},
            {t:"The short jobs go to the tool, because it is new", b:1, why:"Short jobs are easier, so the tool will look better than it is."},
            {t:"The scorer reads all the texts with the labels removed", b:0, why:"The scorer can judge only the text."},
            {
              t:"You write your versions tired, late at night, and test the tool in the morning",
              b:1,
              why:"The conditions differ, so the comparison isn’t only about the tool."
            },
            {t:"You ask the tool six times and score only the best answer", b:1, why:"In real work, those six attempts all take time. Count them."},
            {t:"Both ways use the same facts and the same pass bar", b:0, why:"This is what makes the results comparable."}
          ]
        },
        {
          id:"t5u6-l1-x6",
          after:10,
          type:"mcq",
          q:"A tool passes a library’s test for event notices, with no errors left after checking. What is the best next step?",
          options:[
            {
              t:"Stop checking the notices, because the tool has now passed a fair test",
              why:"A few notices can’t show that errors never happen. The checking is what caught the wrong day."
            },
            {
              t:"Use it for grant applications too, since writing is writing",
              why:"A test covers only the task you tested. A grant application needs its own test."
            },
            {
              t:"Repeat the whole test every day until an error appears",
              why:"That would cost more time than the tool saves. A simple count during normal work is enough."
            },
            {
              t:"Use it for notices, keep checking dates, and count errors for a month",
              ok:true,
              why:"Yes. A small test can miss rare errors, so the checking and counting continue."
            }
          ]
        },
        {
          id:"t5u6-l1-x7",
          type:"explain",
          q:"A friend says, “I don’t need to test it. I use it every day, and I can feel how much time it saves.” Explain kindly why that feeling may be wrong, and suggest a small test.",
          size:"3–5 sentences",
          model:"You may be right, but it’s hard to feel this kind of thing. In one 2025 study, experienced developers believed AI had made them about 20% faster, but their tasks took 19% longer. We notice how fast a draft appears, and we forget the minutes we spend checking and fixing it. Try this: next week, take six similar jobs, let a coin decide which ones to do with AI, and time each one until it is ready to send. Then you’ll have a number as well as a feeling.",
          points:[
            "Says that the feeling may be wrong without insulting the friend",
            "Gives a reason, such as forgotten checking time, or the study",
            "Suggests a comparison of similar jobs done both ways",
            "Says to time the whole job, including checking and fixing"
          ]
        }
      ],
      apply:{
        intro:"Plan a small test. You don’t need an AI tool: you can compare any two ways of doing a task, such as a template and a blank page, or typing and dictating.",
        tasks:[
          {
            t:"A test plan that fits on half a page",
            how:[
              "Choose one task you do often. Leave out anything private.",
              "Write your pass bar: two or three points and one red line.",
              "Decide how many jobs you’ll do each way, and how a coin or another chance method will share them.",
              "Say who could score the results without the labels.",
              "If you use an assistant, you can run the test with nothing private in it. If you don’t, run it with two ordinary methods, or keep the plan."
            ],
            write:"My task… The two ways I’ll compare… My pass bar… My red line… How many jobs each way… Who scores… What this test won’t tell me…"
          }
        ],
        proof:"A written test plan with a pass bar, a red line and one honest limit."
      },
      read:[{book:"openintro", where:"Chapter 1, section 1.4 “Experiments”", note:"Why chance should decide who gets what, and why it helps if judges don’t know which is which. The examples are medical."}, {book:"nistgai", where:"Section 2.7 “Human-AI Configuration”", note:"A short section on how people can trust AI output too much, or too little."}],
      sources:[
        {
          t:"METR (July 2025), Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity (summary)",
          url:"https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/"
        },
        {t:"The same METR study as a full paper (arXiv preprint 2507.09089, 2025)", url:"https://arxiv.org/pdf/2507.09089"},
        {t:"METR (February 24, 2026), update on its developer productivity experiment", url:"https://metr.org/blog/2026-02-24-uplift-update/"},
        {
          t:"US National Institute of Standards and Technology (2024), Generative AI Profile, NIST AI 600-1",
          url:"https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"
        }
      ]
    },
    {
      id:"t5u6-l2",
      title:"Hidden costs",
      minutes:55,
      hook:{
        q:"In a UK government trial of an AI office assistant, researchers watched a few staff do set tasks, some with the assistant and some without. In which task were the people with the assistant slower and less accurate?",
        options:["Summarizing long reports", "Analyzing data in a spreadsheet", "Writing emails", "None of them: they were faster at every task"],
        answer:1,
        reveal:"**Analyzing data in a spreadsheet.** They took about 25 minutes, and people without the assistant took under 21. Their answers were also less accurate. With long reports it was the opposite: the assistant’s users were much faster and more accurate. A tool can save time in one job and cost time in the next, and the price tag shows neither. This lesson helps you add up the full cost."
      },
      goals:[
        "Name the costs that a price tag doesn’t show",
        "Work out the time a tool saves after checking, fixing and upkeep",
        "Ask how you would leave a tool before you start to depend on it",
        "Describe AI’s energy use fairly, with figures and their limits"
      ],
      learn:[
        {
          h:"A trial with 1,000 licenses",
          body:[
            {
              lead:"From October to December 2024, the UK’s Department for Business and Trade gave 1,000 staff an AI assistant built into their office programs: Microsoft 365 Copilot."
            },
            "The department published its evaluation in 2025. The results were mixed, and that makes them useful.",
            {
              table:[
                ["Question", "What the evaluation found"],
                ["Did people like it?", "72% of those who kept a diary for the study were satisfied"],
                ["Did it save time?", "People reported savings in many tasks, such as drafting documents. They reported a loss for scheduling and making images"],
                ["Was the output right?", "22% said they had noticed invented information, 43% had not, and the others were unsure or didn’t answer"],
                ["Did the department get more done?", "No strong evidence that it did. The trial wasn’t designed to measure this well"]
              ]
            },
            "The study had limits, and its authors list them. Most of the people who kept diaries had volunteered for the trial, and they estimated their own time. Only about a third of those invited sent usable diaries. The researchers watched just 11 task sessions, so the spreadsheet result comes from a handful of people. A trial of the same product elsewhere could give different results.",
            "Still, it raises a good question for any tool. If people save minutes, where do the minutes go?"
          ]
        },
        {
          h:"The price tag is one line of the bill",
          body:[
            "The **[[total-cost-ownership|total cost of ownership]]** is everything you spend on a tool while you use it. People first used the idea for machines and computers. It fits AI tools well.",
            {
              table:[
                ["Cost", "What it looks like"],
                ["Learning", "Hours of practice, and new questions for the helpful coworker"],
                ["Checking and fixing", "Reading every draft against the facts"],
                ["Upkeep", "Updating saved instructions, accounts and permissions"],
                ["Readers’ time", "Long, smooth messages that take others longer to read"],
                ["Dependence", "Files, habits and skills tied to one company"],
                ["Price changes", "A free plan that ends, or a feature that moves to a paid plan"],
                ["Energy and equipment", "Electricity, water and computers used somewhere else"]
              ]
            },
            "Some of these are paid by someone who never chose the tool. If you send a five-page AI report that needed one page, your readers pay."
          ]
        },
        {
          h:"Example: adding up the minutes",
          body:[
            "Suppose you organize the volunteers at a food bank, and one of them suggests a tool that drafts meeting notes. You are doubtful, so you try it for a month with everyone’s agreement and keep a list. (Unit 5 covers meeting notes and consent.)",
            {
              fig:"<svg viewBox=\"0 0 340 262\"><text x=\"170\" y=\"20\" text-anchor=\"middle\">One month, ten meetings</text><text x=\"20\" y=\"48\">Typing time saved</text><text x=\"320\" y=\"48\" text-anchor=\"end\">300 min</text><rect class=\"d-sage\" x=\"20\" y=\"55\" width=\"300\" height=\"24\" rx=\"4\" stroke-width=\"2\"/><text x=\"20\" y=\"100\">Checking the notes</text><text x=\"320\" y=\"100\" text-anchor=\"end\">− 120</text><rect class=\"d-rose\" x=\"200\" y=\"107\" width=\"120\" height=\"24\" rx=\"4\" stroke-width=\"2\"/><text x=\"20\" y=\"152\">Rewriting two bad ones</text><text x=\"320\" y=\"152\" text-anchor=\"end\">− 60</text><rect class=\"d-rose\" x=\"140\" y=\"159\" width=\"60\" height=\"24\" rx=\"4\" stroke-width=\"2\"/><text x=\"20\" y=\"204\">Accounts and permissions</text><text x=\"320\" y=\"204\" text-anchor=\"end\">− 45</text><rect class=\"d-rose\" x=\"95\" y=\"211\" width=\"45\" height=\"24\" rx=\"4\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"20\" y=\"237\" width=\"75\" height=\"20\" rx=\"4\" stroke-width=\"2\"/><text x=\"106\" y=\"252\">Left over: 75 min</text></svg>",
              alt:"A bar chart of one month of meeting notes. Typing time saved is 300 minutes. Three bars take time away: checking 120 minutes, rewriting two bad ones 60 minutes, and accounts and permissions 45 minutes. What is left over is 75 minutes.",
              cap:"Each red bar takes away part of the green one. The gold bar is the real saving."
            },
            "The tool saved 300 minutes of typing. After the other work, 75 minutes were left. Learning the tool also took you three hours in the first month, so the saving will cover that only in the third month.",
            "Is 75 minutes a month worth the price? That is your decision, and now it’s a clear one. Without the list, you would have heard only “it saves five hours.”"
          ]
        },
        {
          h:"Your turn 1: do the sums",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** a language school sends 40 routine emails to parents each month. With an assistant:",
            {
              list:[
                "each email takes 5 minutes less to write",
                "each draft takes 2 minutes to check",
                "4 drafts a month go wrong, and each one takes 15 minutes to rewrite",
                "updating the saved instructions takes 20 minutes a month"
              ]
            },
            "How many minutes does the school really save each month? What would you suggest to the office manager? The answers are in the next part."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Step", "Minutes"],
                ["Saved in writing: 40 × 5", "200"],
                ["Checking: 40 × 2", "− 80"],
                ["Rewriting: 4 × 15", "− 60"],
                ["Updating instructions", "− 20"],
                ["Real saving", "40"]
              ]
            },
            "Forty minutes a month is one minute per email. A sensible suggestion is to look at the biggest losses first. Which four emails went wrong? If they were all about fees, the office could write those by hand and keep the assistant for the easy ones. It could also use ordinary templates and skip the AI. (Unit 5 covers reusable templates.)"
          ]
        },
        {
          h:"Before you depend on it",
          body:[
            "**[[vendor-lock-in|Vendor lock-in]]** means that leaving a product has become so hard or expensive that you stay, even when you would like to go. (A vendor is a company that sells something.) It usually grows slowly. You save 80 instructions in one app. Your team learns its buttons. Then the price goes up, or the feature you need disappears.",
            "You don’t have to avoid every paid tool. Make an [[ai-exit-plan|exit plan]] while leaving is still easy:",
            {
              list:[
                "**Export.** Can we take our files, notes and saved instructions with us, in a common format?",
                "**Copy.** Do we keep our best instructions in our own document, outside the app?",
                "**Backup.** Who can do this task without the tool, and when did they last do it?",
                "**Delete.** What happens to our information after we close the account?"
              ]
            },
            {tip:"Keep reusable instructions in an ordinary shared document. They will work, with small changes, in almost any assistant."}
          ]
        },
        {
          h:"Energy: what we know, and what we don’t",
          body:[
            "AI runs in data centers, large buildings full of computers. The International Energy Agency (IEA) publishes the most widely used figures. They cover all data centers, which also run email, video, banking and much more.",
            {
              table:[
                ["Question", "What was published"],
                ["How much electricity did data centers use in 2025?", "About 485 terawatt-hours, 17% more than in 2024 (IEA, 2026)"],
                ["And AI-focused data centers?", "Their use grew faster, by about 50% in 2025"],
                ["What about 2030?", "The IEA expects about 950 terawatt-hours, around 3% of the world’s electricity. This is a projection, and it could be wrong"],
                ["How much for one short text question?", "Google reported 0.24 watt-hours for a typical text prompt in its Gemini app in 2025"]
              ]
            },
            "Read the last figure with care. Google measured its own product, and the number leaves out the energy used to train the model. It is about what a 1,000-watt microwave uses in one second. So one short question is a small thing.",
            "The type of task matters more. The IEA says that making a video, or giving an AI a long job with many steps, can use hundreds or thousands of times more energy than a simple text answer. It also says that companies should publish more data. When someone gives you one exact number for “the energy of AI,” ask what it includes.",
            {key:"One short question uses little energy. Billions of questions, and heavy tasks such as video, add up to a lot."}
          ]
        },
        {
          h:"Your turn 2: questions before you sign up",
          body:[
            {h:"Your turn 2"},
            "**Practice case:** you run a small repair shop, and you ask an assistant about the cost of a tool.",
            {ex:"We are three people. A scheduling assistant costs 12 per person per month. What will it cost us in a year?", label:"The request"},
            {
              ex:"The total cost will be 12 × 3 × 12 = 432 per year. Since the tool will save each of you about two hours a week, it pays for itself almost immediately. There are no other costs to consider.",
              label:"Sample AI answer (written for this lesson)"
            },
            "The multiplication is right. What is wrong with the rest? Write down two problems, and then write three questions that you should ask the company before you pay."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              list:[
                "**“About two hours a week”** has no source. The request gave no information about time, so the tool produced a likely-sounding number.",
                "**“No other costs”** is wrong. Learning, checking, upkeep and leaving all cost something."
              ]
            },
            {
              ex:"1. What is included in the price, and how will you tell us if it changes?\n2. Can we export our calendar and customer list in a common format?\n3. If we close the account, when is our customers’ information deleted?",
              label:"Model questions"
            },
            "Good questions about training time, extra charges or support also count. Put them to the company, and read its terms, because the assistant can’t promise what the company will do."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "Hidden cost to look for"],
                ["A free trial that asks for a card", "The date it ends, and the steps to cancel"],
                ["A subscription that now “includes AI”", "A higher price. Look for a plan without it"],
                ["A coworker’s very long AI summary", "Your reading time. Ask for the main point in three lines"],
                ["News about AI and energy", "Does the number cover one question, one company or all data centers?"]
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
                ["“It’s free, so it costs nothing.”", "You may pay with checking time, with your data or with a later price"],
                ["“It saved ten minutes, so we gained ten minutes.”", "Subtract the checking and fixing first"],
                ["“One AI question uses a huge amount of energy.”", "One short text answer uses little. The number of uses and the heavy tasks matter"],
                ["“AI’s energy use is nothing to think about.”", "Data centers’ use is growing quickly, and much of that growth comes from AI"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["total-cost-ownership", "vendor-lock-in", "ai-exit-plan"]}]}
      ],
      try:[
        {
          id:"t5u6-l2-x1",
          after:0,
          type:"mcq",
          q:"Which sentence reports the UK trial fairly?",
          options:[
            {t:"The trial proved that AI assistants are useless in offices", why:"People reported real savings in some tasks, and the summaries were better."},
            {
              t:"Many users liked it and reported saving time, but there was no strong evidence that more work got done",
              ok:true,
              why:"Yes. It gives both sides and stays with what was measured."
            },
            {t:"72% of the department’s work was done by the assistant", why:"72% is the share of diary-keepers who were satisfied."},
            {
              t:"The assistant saved everyone time in every task, so the whole department became 72% more productive",
              why:"The figure is about satisfaction. The trial found no strong evidence on productivity."
            }
          ]
        },
        {
          id:"t5u6-l2-x2",
          after:1,
          type:"match",
          q:"Match each situation with the hidden cost.",
          pairs:[
            ["An office worker spends Friday afternoons renewing passwords and permissions for the tool", "Upkeep", "Keeping a tool running takes regular work."],
            ["A team would lose three years of notes if it changed apps", "Dependence", "Leaving has become expensive."],
            ["Eight people read a six-page update that needed one page", "Readers’ time", "The writer saved time and the readers lost it."],
            ["An editor compares each figure in a draft with the original", "Checking and fixing", "Someone has to do this each time."],
            ["A feature moves from the free plan to a paid one", "Price changes", "Free today doesn’t mean free next year."]
          ]
        },
        {
          id:"t5u6-l2-x3",
          after:2,
          type:"number",
          q:"A librarian uses an assistant for 12 book descriptions a month. Each one takes 10 minutes less to write and 4 minutes to check. Three a month need 8 extra minutes of fixing. How many minutes does this really save each month?",
          answer:48,
          tol:0.5,
          unit:"minutes",
          why:"12 × 10 = 120 saved. 12 × 4 = 48 for checking, and 3 × 8 = 24 for fixing. 120 − 48 − 24 = **48 minutes**.",
          wrongs:[
            {v:120, tol:0.5, why:"That is the writing time saved, before checking and fixing."},
            {v:72, tol:0.5, why:"You subtracted the checking. Now subtract the fixing too: 3 × 8 = 24."},
            {v:96, tol:0.5, why:"You subtracted the fixing but not the checking: 12 × 4 = 48."}
          ],
          hint2:"Work out the three totals first: writing saved, checking, fixing."
        },
        {
          id:"t5u6-l2-x4",
          after:5,
          type:"sort",
          q:"Does each habit make it easier to leave a tool, or harder?",
          buckets:["Easier to leave", "Harder to leave"],
          items:[
            {t:"Keeping your best instructions in a shared document", b:0, why:"You can paste them into any other tool."},
            {t:"Storing the only copy of your notes in the app", b:1, why:"If you leave, you may lose them."},
            {t:"Exporting your files to a common format every month", b:0, why:"You always have a copy that other programs can open."},
            {t:"Paying for three years in advance for a small discount", b:1, why:"You have already paid, so leaving early wastes money."},
            {t:"Letting one person be the only one who knows how it works", b:1, why:"If that person is away, nobody can move the work anywhere else."},
            {t:"Doing the task by hand from time to time", b:0, why:"The team still knows how to work without the tool."}
          ]
        },
        {
          id:"t5u6-l2-x5",
          after:6,
          type:"mcq",
          q:"Imagine a post that says: “Every AI question uses as much electricity as a house uses in a day!” What is the most useful reply?",
          options:[
            {t:"Say that AI uses no important amount of energy", why:"Data centers used about 485 terawatt-hours in 2025, and AI is a growing part of that."},
            {
              t:"Share it, because the general message about energy is true",
              why:"A true concern doesn’t make a wrong number right. It gives people a reason to doubt the concern."
            },
            {t:"Reply that Google’s figure of 0.24 watt-hours applies to every AI tool", why:"It covers one company’s text prompts, measured by that company."},
            {
              t:"Ask what kind of question it means, and where the number comes from",
              ok:true,
              why:"Yes. A short text answer and a video differ greatly, and a good figure has a source."
            }
          ]
        },
        {
          id:"t5u6-l2-x6",
          after:8,
          type:"spot",
          q:"A manager asked an assistant whether to buy a translation tool. The only facts given were the price (20 a month) and the number of staff (6). Tap the claims in this sample AI answer that have no support.",
          ask:"has no support",
          parts:[
            {t:"You have six staff, and the tool costs 20 a month.", flag:false, why:"Both facts come from the request."},
            " ",
            {t:"If the price is per person, that is 120 a month.", flag:false, why:"The sum is right, and “if” shows that this must be checked."},
            " ",
            {t:"Your team will save around 15 hours a week.", flag:true, why:"Nothing in the request says how much translation the team does."},
            " ",
            {
              t:"Most offices like yours recover the cost in ten days.",
              flag:true,
              why:"There is no source, and the tool has no information about “offices like yours.”"
            },
            " ",
            {t:"Before you buy, check whether the price is per person or per office.", flag:false, why:"This is a sensible question that the request left open."},
            " ",
            {
              t:"Switching to another tool later will be easy.",
              flag:true,
              why:"The assistant can’t know this. Ask the company about export and closing the account."
            }
          ]
        },
        {
          id:"t5u6-l2-x7",
          type:"explain",
          q:"Your manager says, “It’s only a few coins a month, so there’s no harm in buying it for everyone.” Explain why the price isn’t the full cost.",
          size:"3–5 sentences",
          model:"The monthly price is the smallest part of the cost. Everyone will need time to learn the tool, and someone has to check and fix what it writes. If ten people each spend 20 minutes a week on that, we lose more than three hours every week. We could also come to depend on it, and then a higher price would be hard to refuse. Could two of us try it for a month and write down the minutes we save and the minutes we spend?",
          points:[
            "Names at least two costs besides the price",
            "Gives an example with time or numbers",
            "Mentions checking, or the difficulty of leaving later",
            "Suggests a small trial or another next step"
          ]
        }
      ],
      apply:{
        intro:"Look at one tool or subscription you already pay for, with money or with time. It doesn’t have to use AI: a photo storage app or a calendar app works well.",
        tasks:[
          {
            t:"The full bill for one tool",
            how:[
              "Choose the tool. Don’t write any account details.",
              "List what you gain from it in a normal month.",
              "List the costs: price, learning, checking or fixing, upkeep, and anything it costs other people.",
              "Answer the four exit questions: export, copy, backup, delete. If you don’t know an answer, look in the app’s help pages.",
              "Decide: keep it, limit it or leave it."
            ],
            write:"The tool… What I gain… What it costs besides money… How I would leave… My decision and why…"
          }
        ],
        proof:"A list of gains and costs for one tool, and answers to the four exit questions."
      },
      read:[
        {
          book:"nistgai",
          where:"Section 2.5 “Environmental Impacts”",
          note:"A short official summary of what is known about energy use, and what is uncertain."
        }
      ],
      sources:[
        {
          t:"UK Department for Business and Trade (2025), Evaluation of the M365 Copilot pilot (PDF)",
          url:"https://assets.publishing.service.gov.uk/media/68adbe409e1cebdd2c96a19d/dbt-microsoft-365-copilot-evaluation.pdf"
        },
        {
          t:"UK Department for Business and Trade (September 25, 2025), summary of the evaluation",
          url:"https://digitaltrade.blog.gov.uk/2025/09/25/discover-dbts-m365-copilot-evaluation-report"
        },
        {
          t:"International Energy Agency (2026), Key Questions on Energy and AI: Executive summary",
          url:"https://iea.org/reports/key-questions-on-energy-and-ai/executive-summary"
        },
        {
          t:"International Energy Agency (April 16, 2026), Data centre electricity use surged in 2025",
          url:"https://iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions"
        },
        {
          t:"Google researchers (2025), measuring the environmental impact of AI prompts at Google (arXiv preprint 2508.15734; the company’s own measurements)",
          url:"https://arxiv.org/abs/2508.15734"
        }
      ]
    },
    {
      id:"t5u6-l3",
      title:"Talking to a skeptic, and to someone too eager",
      minutes:55,
      hook:{
        q:"In July 2025, Commonwealth Bank of Australia said an AI “voice bot” would replace 45 customer service jobs. What happened a month later?",
        options:[
          "It announced 450 more cuts",
          "It said the decision was a mistake and apologized to the staff",
          "It switched off all of its AI tools",
          "A court ordered it to close the bot"
        ],
        answer:1,
        reveal:"**It said the decision was a mistake and apologized to the staff.** The staff’s union said calls were going up, and that managers were offering overtime and asking team leaders to answer phones. The bank said it hadn’t considered everything it should have. This lesson is about the conversation that should come first."
      },
      goals:[
        "Find the good point inside a skeptic’s worry and an enthusiast’s plan",
        "Show that you have understood before you disagree",
        "Turn an argument about AI into a small trial with a safe limit",
        "Say no clearly when the risk is too high"
      ],
      learn:[
        {
          h:"Forty-five jobs and a voice bot",
          body:[
            {
              lead:"Commonwealth Bank is one of Australia’s largest banks. In July 2025, it said that 45 customer service roles were no longer needed, because a voice bot was taking calls."
            },
            "The Finance Sector Union, which represents bank workers, challenged this. It said the number of calls was rising. According to the union, the bank was offering overtime, and team leaders were answering customers.",
            "On August 21, the bank confirmed that it had changed its mind. It said its first assessment “did not adequately consider all relevant business considerations,” and that the roles were still needed. It apologized to the employees. They could stay in their jobs, move to another role or leave with the payment they had been offered.",
            "A voice bot can be useful. The missing step was simple: listen to the people who answer the phones, and check the numbers, before you decide."
          ]
        },
        {
          h:"Both sides have a point",
          body:[
            "In most teams, somebody wants AI everywhere and somebody wants it nowhere. Labels such as “dreamer” and “dinosaur” end the conversation. Listen for the useful part instead.",
            {
              table:[
                ["What they say", "The good point inside", "A question that moves you forward"],
                ["“It makes things up.”", "That is true, and somebody has to check", "“Which mistakes would hurt us most?”"],
                ["“It will replace us.”", "Jobs can change, and people deserve honest answers", "“What would you want to be promised before we try it?”"],
                ["“It could do all of this overnight!”", "There may be dull work that nobody would miss", "“Which part is the most boring and the least risky?”"],
                ["“Everyone else is using it.”", "Others may have learned something", "“What do they use it for, and how did they check?”"]
              ]
            },
            "Some worries are about values: privacy, fairness, creative work or the environment. A demonstration won’t answer them, and it shouldn’t. Ask what matters to the person, and include it in the plan."
          ]
        },
        {
          h:"Show that you understood first",
          body:[
            "Michael Yeomans, Julia Minson and their colleagues studied how people talk when they disagree. They published the work in 2020. They looked for language that shows a willingness to engage with the other side, which they call **[[conversational-receptiveness|conversational receptiveness]]**.",
            "In one part, government executives discussed policies on which they disagreed. Partners preferred working with those who used more of this language. In another, people learned to write this way. Readers found them more persuasive and were more willing to work with them. There was one surprise: people were poor judges of how receptive they sounded themselves.",
            "Minson sums up the habits with the word HEAR:",
            {
              table:[
                ["Letter", "Habit", "Example"],
                ["H", "Hedge: leave room for doubt", "“I think it might help with the weekly list.”"],
                ["E", "Emphasize agreement", "“We both want fewer mistakes.”"],
                ["A", "Acknowledge their view", "“You’re worried that nobody will check it.”"],
                ["R", "Reframe to the positive", "“I’d feel good about it if a person read each one.”"]
              ]
            },
            "You don’t have to agree or hide your view. You show that you heard the other person, and then you say what you think. For more on this, see {{disagreeing-across-cultures}} and {{answering-objections}}."
          ]
        },
        {
          h:"Example: a worry about the volunteers’ notes",
          body:[
            "Picture this: a library and a food bank are planning a community day. The library’s events organizer suggests an assistant for sorting the volunteers’ notes. The food bank’s volunteer coordinator doesn’t like the idea.",
            {
              ex:"**The coordinator:** “No. Those notes have people’s phone numbers in them. And last time, a summary left out the one person who can’t lift boxes.”\n\n**Version 1:** “That was an old tool. You worry too much. It will be fine.”\n\n**Version 2:** “You’re right that the notes have private details, and that lifting problem was serious. I want that list to be safe too. What if we remove the names and numbers first, and you compare the summary with the notes? If it misses anything about health or safety, we stop and do it by hand.”",
              label:"Example: two versions of the organizer’s reply"
            },
            "Version 1 dismisses a real error. Version 2 repeats the coordinator’s two worries, agrees with the goal and offers a limit that the coordinator controls. The answer may still be no. If so, it will be a no to a clear plan and not to a vague promise."
          ]
        },
        {
          h:"Your turn 1: listen first",
          body:[
            {h:"Your turn 1"},
            "Rewrite these replies so that they show understanding first. One or two sentences each is enough.",
            {
              ol:[
                "To a coworker who doubts AI: “You just don’t understand the technology.”",
                "To a coworker who loves AI: “That’s a crazy idea. Forget it.”",
                "To a volunteer who fears losing a role: “Nobody is losing anything. Calm down.”"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ex:"1. “You’ve seen it get things wrong, and so have I. Which mistakes worry you most here?”\n\n2. “I can see how many hours this would save you. I’m worried about the replies that go to upset customers. Could we start with the ones about opening hours?”\n\n3. “It sounds as if you’re wondering what this means for you, and that’s a fair question. I don’t have the full answer yet. I’ll ask on Monday and tell you what I hear.”",
              label:"Model answers"
            },
            "Yours will be different. Check that each one names the other person’s point and contains no insult. The third model doesn’t promise something the speaker can’t promise. That matters more than sounding kind."
          ]
        },
        {
          h:"From argument to small trial",
          body:[
            "People can argue for months about whether AI is “good.” It is easier to agree on one step for one task. The steps below go from safe to risky.",
            {
              fig:"<svg viewBox=\"0 0 340 252\"><defs><marker id=\"t5f-u6l3\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-sage\" x=\"20\" y=\"8\" width=\"300\" height=\"64\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"30\" text-anchor=\"middle\">Step 1: AI drafts, a person sends</text><text class=\"s\" x=\"170\" y=\"47\" text-anchor=\"middle\">Every message is read first.</text><text class=\"s\" x=\"170\" y=\"63\" text-anchor=\"middle\">Start here.</text><path class=\"d-ink\" d=\"M170 74 L170 90\" stroke-width=\"2\" marker-end=\"url(#t5f-u6l3)\"/><rect class=\"d-gold\" x=\"20\" y=\"94\" width=\"300\" height=\"64\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"116\" text-anchor=\"middle\">Step 2: AI answers a few set questions</text><text class=\"s\" x=\"170\" y=\"133\" text-anchor=\"middle\">Only from approved text, such as opening hours.</text><text class=\"s\" x=\"170\" y=\"149\" text-anchor=\"middle\">Everything else goes to a person.</text><path class=\"d-ink\" d=\"M170 160 L170 176\" stroke-width=\"2\" marker-end=\"url(#t5f-u6l3)\"/><rect class=\"d-rose\" x=\"20\" y=\"180\" width=\"300\" height=\"64\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"202\" text-anchor=\"middle\">Step 3: AI sends on its own</text><text class=\"s\" x=\"170\" y=\"219\" text-anchor=\"middle\">Nobody reads first. A mistake reaches the</text><text class=\"s\" x=\"170\" y=\"235\" text-anchor=\"middle\">customer before it reaches you.</text></svg>",
              alt:"Three steps from safe to risky. Step 1: AI drafts and a person sends, so every message is read first. Step 2: AI answers a few set questions from approved text, and everything else goes to a person. Step 3: AI sends on its own and nobody reads first, so a mistake reaches the customer before it reaches you.",
              cap:"Move down one step only when your own records show that the step above works. Many tasks should stay at step 1."
            },
            "Agree on four things in advance: the task, the end date, what you will count, and what will make you stop. This is the fair test from Lesson 1, used to settle an argument. The skeptic helps to choose the red line, and the enthusiast helps to run the trial."
          ]
        },
        {
          h:"What happens overnight",
          body:[
            "**Practice case:** you run a small bicycle repair shop. A teammate, one of your mechanics, has a plan: “Let the AI answer every customer email overnight. We’ll wake up to an empty inbox!” To test it, you invent a customer’s email and ask for a reply.",
            {
              ex:"Reply to this customer: “I picked up my bike yesterday. The front brake doesn’t work and I nearly hit a car. What are you going to do?”",
              label:"The request"
            },
            {
              ex:"Hi! Thanks for choosing us, and we’re so glad you’re enjoying your bike! We’re sorry for any inconvenience. A small adjustment is normal after a service, so feel free to keep riding and drop by any time this month. We’ve also added a full refund to your account.",
              label:"Sample AI answer (written for this lesson)"
            },
            "The reply is polite and fast, and it is dangerous. It tells someone to ride a bike with a broken brake. It promises a refund that nobody approved. And it is cheerful with a person who has just had a fright."
          ]
        },
        {
          h:"Your turn 2: answer your teammate",
          body:[
            {h:"Your turn 2"},
            {
              lab:"write",
              tool:"draft",
              task:"t5u6-l3-s2",
              t:"Your turn 2: a reply to an eager teammate",
              prompt:"You run the repair shop. Reply to your teammate’s message in 80 to 140 words. Show what is good in the idea, explain the risk with one example, and offer a small trial with a limit and an end date.",
              textLabel:"Your teammate’s message",
              text:"**Your teammate writes:**\n\n“Hi! We got 34 emails last week, and I spent hours on them. Most were the same three questions: when are you open, is my bike ready, and how much is a basic service? Let’s connect the AI to our inbox tonight and let it answer everything while we sleep. Imagine an empty inbox every morning! Can I set it up?”\n\n**What you know:**\n\n- Two of last week’s emails were about safety problems.\n\n- Only a person can see whether a bike is ready.\n\n- A wrong price or promise costs the shop money and trust.",
              words:[80, 140],
              rubric:[
                "I named something good in my teammate’s idea",
                "I explained the risk with one concrete example",
                "I offered a smaller step in which a person reads before sending",
                "I gave an end date and something to count",
                "I gave my teammate a real part in the trial"
              ]
            },
            "You can also write on paper. A model is in the next part."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"Hi [name],\n\nYou’re right: we answer the same three questions again and again, and I’d like you back at the workbench. Thanks for counting them.\n\nI don’t want anything sent without one of us reading it. Two of last week’s emails were about safety. If a customer with a broken brake gets a cheerful wrong answer at 2 a.m., someone could be hurt.\n\nLet’s try something smaller. For two weeks, use saved replies for opening hours and basic prices, and let the assistant draft the others, with names removed. You read and send them each morning. Count the minutes, and note every draft you had to correct. Then we’ll look at the list together. Could you start on Monday?\n\n[your name]",
              label:"Model answer"
            },
            "The model says yes to the goal and no to the method, and your teammate gets a real job in the trial."
          ]
        },
        {
          h:"When the answer is no",
          body:[
            "Not every idea deserves a trial. If a plan would share private records, break a rule or let software make a serious decision about a person, say so plainly: “I can’t support this, because it would put patients’ details into a public tool. Can we look for another way?” One clear reason is better than five weak ones.",
            "Respect other people’s no as well. Someone who prefers to write their own emails, and writes them well, doesn’t need to be converted.",
            {key:"Name the good point, name the risk, and offer a step small enough for both sides to accept."}
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What may happen"],
                ["A team chat", "Someone posts an exciting demo. Ask which task it would help with first"],
                ["A family group", "One person trusts every AI answer, and another trusts none. Check one answer together"],
                ["A parents’ or residents’ meeting", "A plan to “use AI” with no details. Ask who will read the output"],
                ["A company’s help chat", "Step 2 or step 3 from the diagram. Look for the way to reach a person"]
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
                ["Sending the skeptic five articles", "Ask one question about their worry"],
                ["Laughing at a big idea", "Find the small, safe part and try it"],
                ["Calling something a trial when the decision is already made", "Say what result would change your mind"],
                ["“Nobody will lose out,” when you don’t know", "“I don’t know yet. Here is who I will ask”"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["conversational-receptiveness", "fair-test-ai"]}]}
      ],
      try:[
        {
          id:"t5u6-l3-x1",
          after:0,
          type:"mcq",
          q:"What is the fairest lesson from the Commonwealth Bank case?",
          options:[
            {
              t:"Voice bots never work, so companies shouldn’t use them",
              why:"The case shows a poor decision about jobs. It doesn’t show that every voice bot fails."
            },
            {t:"Check the real workload before you cut roles", ok:true, why:"Yes. The bank said its assessment had missed important points."},
            {t:"A company should never admit a mistake about AI", why:"Admitting it early let the staff keep their roles."},
            {
              t:"Unions are always right about technology",
              why:"In this case the bank accepted that the roles were needed. That doesn’t settle every other case."
            }
          ]
        },
        {
          id:"t5u6-l3-x2",
          after:2,
          type:"match",
          q:"Match each sentence with the HEAR habit it shows.",
          pairs:[
            ["“This could possibly save us an hour.”", "Hedge", "“Could possibly” leaves room for doubt."],
            ["“We both want parents to get clear answers.”", "Emphasize agreement", "It starts from a shared goal."],
            ["“You’re concerned that the tone will feel cold.”", "Acknowledge their view", "It repeats the other person’s point."],
            ["“I’d be happy with it if you approved each reply.”", "Reframe to the positive", "It says what would work, instead of what won’t."]
          ]
        },
        {
          id:"t5u6-l3-x3",
          after:3,
          type:"sort",
          q:"Does each reply open the conversation or close it?",
          buckets:["Opens it", "Closes it"],
          items:[
            {t:"“Which part of the job would you never give to a tool?”", b:0, why:"It asks for the person’s knowledge."},
            {t:"“People said the same thing about calculators.”", b:1, why:"It treats a real worry as silly and answers no question."},
            {t:"“You’ve seen this go wrong before. What happened?”", b:0, why:"It takes the person’s experience seriously."},
            {t:"“We’re doing it, so please be positive.”", b:1, why:"The decision is already made, and the feeling is being corrected."},
            {t:"“I hadn’t thought about the evening staff. Tell me more.”", b:0, why:"It admits a gap and invites more."},
            {t:"“Trust me, it’s basically human now.”", b:1, why:"It asks for trust and gives a false claim as the reason."}
          ]
        },
        {
          id:"t5u6-l3-x4",
          after:6,
          type:"order",
          q:"A team wants help from AI with customer questions. Put these setups in order, from the safest to the riskiest.",
          items:[
            {t:"AI suggests wording, and staff read and send each reply", why:"A person sees every message before the customer does."},
            {
              t:"AI answers questions about opening hours from approved text; staff answer the rest",
              why:"A mistake could reach a customer, but only about simple facts."
            },
            {
              t:"AI answers every question alone, and staff read the messages each morning",
              why:"Staff can find mistakes, but only after customers have received them."
            },
            {t:"AI answers alone, issues refunds, and nobody reads the messages", why:"Mistakes cost money and nobody will notice them."}
          ]
        },
        {
          id:"t5u6-l3-x5",
          after:7,
          type:"spot",
          q:"A customer of a language school wrote: “My son came home in tears. The teacher shouted at him. I want to talk to someone.” Tap the parts of this sample AI reply that a person should not send.",
          ask:"should not be sent",
          parts:[
            {t:"Thank you for telling us about this.", flag:false, why:"This is a calm and polite opening."},
            " ",
            {t:"We’re delighted that your son is enjoying his lessons!", flag:true, why:"The mother or father said the opposite. The tone is badly wrong."},
            " ",
            {t:"We have spoken to the teacher, who will be removed.", flag:true, why:"Nobody has done this. It is an invented action about a real person’s job."},
            " ",
            {t:"We take what you say seriously.", flag:false, why:"This is fine if a person then acts on it."},
            " ",
            {
              t:"Would you like our office manager to call you?",
              flag:false,
              why:"The parent asked to talk to someone, and this offers it without inventing a time."
            },
            " ",
            {t:"As compensation, next month’s fees are free.", flag:true, why:"This promises money that nobody approved."}
          ]
        },
        {
          id:"t5u6-l3-x6",
          after:10,
          type:"mcq",
          q:"A clinic coworker wants to paste patients’ messages into a free public chatbot to “save time for real care.” What should you say?",
          options:[
            {
              t:"“Let’s try it for two weeks and count the minutes.”",
              why:"A trial would already share private health information. Some plans shouldn’t be tested."
            },
            {
              t:"“You obviously don’t care about our patients, or you would never suggest this.”",
              why:"The coworker’s reason shows care. An attack makes it harder to agree on a safe way."
            },
            {t:"“I’m not sure, maybe ask somebody else sometime.”", why:"This leaves the risk open. The coworker may take it as a yes."},
            {
              t:"“I want more time for care too, but this would share private details.”",
              ok:true,
              why:"Yes. It accepts the goal, gives one clear reason and doesn’t offer a trial of something that shouldn’t happen."
            }
          ]
        },
        {
          id:"t5u6-l3-x7",
          type:"explain",
          q:"Why can a skeptic be the most useful person in an AI trial? Use an example from the lesson or your own.",
          size:"3–5 sentences",
          model:"A skeptic looks for what could go wrong, and enthusiastic people often miss that. In the lesson, the food bank’s coordinator remembered that an earlier summary had left out a volunteer who can’t lift boxes. That memory gives the team a precise thing to check and a reason to stop. If the skeptic helps to set the red line, the test becomes stricter. And if the tool passes a test that a skeptic helped to design, the others have a good reason to trust the result.",
          points:[
            "Says that skeptics notice risks that others miss",
            "Gives a concrete example",
            "Explains how the worry becomes a check or a red line",
            "Says why the result is then easier to trust"
          ]
        }
      ],
      apply:{
        intro:"Prepare for a real or imagined conversation about AI. The other person can be a coworker, a relative or a member of a club. Don’t write their name.",
        tasks:[
          {
            t:"One conversation, prepared",
            how:[
              "Decide whether the person is more of a skeptic or more of an enthusiast.",
              "Write what they say in one sentence, in words they would accept.",
              "Write the good point inside it.",
              "Write your reply with at least two HEAR habits.",
              "Offer one small step, with a limit and an end date. If the plan should not go ahead, write a clear no with one reason."
            ],
            write:"What they say… The good point… My reply… The small step or my clear no… What would make us stop…"
          }
        ],
        proof:"A reply that starts with the other person’s point and ends with one small step or one clear reason."
      },
      read:[{book:"bcs", where:"Chapter 17, “Delivering a Negative News Message”", note:"Useful when your answer to an eager plan is no."}],
      sources:[
        {
          t:"Australian Computer Society, Information Age (August 21, 2025), CBA reverses AI-driven job cuts, admits ‘error’",
          url:"https://ia.acs.org.au/article/2025/cba-reverses-ai-driven-job-cuts--admits--error-.html"
        },
        {
          t:"iTnews (August 2025), CBA to keep roles it had reviewed after installing AI bot (with the bank’s statement)",
          url:"https://www.itnews.com.au/news/cba-to-keep-roles-it-had-reviewed-after-installing-ai-bot-619751"
        },
        {
          t:"Bloomberg (August 21, 2025), Australia’s Biggest Bank Reverses Plan to Replace Jobs With AI",
          url:"https://www.bloomberg.com/news/articles/2025-08-21/commonwealth-bank-reverses-job-cuts-decision-over-ai-chatbots"
        },
        {
          t:"Yeomans, M., Minson, J. and others (2020), Conversational receptiveness: Improving engagement with opposing views, Organizational Behavior and Human Decision Processes 160: 131–148",
          url:"https://www.hks.harvard.edu/publications/conversational-receptiveness-improving-engagement-opposing-views"
        },
        {
          t:"Greater Good Science Center, University of California, Berkeley, Four steps to help people feel listened to",
          url:"https://greatergood.berkeley.edu/article/item/four_steps_to_help_people_feel_listened_to"
        }
      ]
    },
    {
      id:"t5u6-l4",
      title:"When a decision affects a person",
      minutes:60,
      hook:{
        q:"In 2014, a team at Amazon began building a tool to score job applicants’ resumes. According to Reuters, one word made it lower a resume’s score. Which word?",
        options:["“Unemployed”", "“Women’s”", "“Volunteer”", "“Part-time”"],
        answer:1,
        reveal:"**“Women’s,” as in “women’s chess club captain.”** The tool had learned from ten years of resumes, and most of them came from men. Amazon ended the project, and it said recruiters never used the tool to evaluate candidates. Nobody had told the software to prefer men. This lesson is about decisions that change someone’s life, and what a fair process needs."
      },
      goals:[
        "Recognize decisions about people that need extra care",
        "Tell a real human review from a rubber stamp",
        "Design a process with four duties: tell, explain, review, correct",
        "Write a short, polite request for a person to review a decision about you"
      ],
      learn:[
        {
          h:"The tool that learned from the past",
          body:[
            {lead:"In October 2018, the Reuters journalist Jeffrey Dastin reported on a project that Amazon had closed."},
            "The team wanted software that could read many resumes and give each person one to five stars. They trained it on resumes that people had sent to the company over ten years. Most came from men, as in much of the technology industry.",
            "By 2015, the company had seen that the scores for technical jobs were not fair to women. The tool lowered the score of resumes with the word “women’s,” and of graduates of two women’s colleges. It also favored verbs that appeared more often in male engineers’ resumes, such as “executed.” And it often recommended people who weren’t qualified. By the start of 2017, the team had been closed.",
            "Amazon told Reuters that its recruiters never used the tool to evaluate candidates. It didn’t deny that they had looked at its recommendations.",
            "The software copied a pattern from old decisions. This is one kind of [[algorithmic-bias|algorithmic bias]], and {{data-power}} explains it in more depth. Here we ask a practical question: what should you do when a tool’s output could change someone’s job, home, grade or income?"
          ]
        },
        {
          h:"Which decisions need extra care",
          body:[
            "Ask two questions. Could this seriously affect a person’s life? Would it be hard to undo? If either answer is yes, slow down.",
            {
              table:[
                ["Lower risk", "Needs extra care"],
                ["Choosing a picture for a notice", "Choosing who gets a job interview"],
                ["Suggesting a title for an event", "Deciding who receives a grant or a place"],
                ["Sorting emails by topic", "Deciding whose complaint is “not serious”"],
                ["Finding spelling mistakes in a report", "Giving a grade, or accusing someone of cheating"]
              ]
            }
          ]
        },
        {
          h:"Three drivers and a “symbolic act”",
          body:[
            "Four drivers went to court in Amsterdam after Uber closed their accounts because of suspected fraud. They wanted to know how the decisions had been made. Uber said that its staff had checked the cases. The drivers lost in the first court and appealed.",
            "On April 4, 2023, the Amsterdam Court of Appeal ruled for three of the four. According to the court, Uber hadn’t shown that the human part was much more than a “purely symbolic act.” There was no evidence that anyone had contacted these drivers or given them a chance to reply. Under European data protection law, they had a right to meaningful information about the automated decisions.",
            "The fourth driver lost. Uber had held a personal interview with that driver before closing the account, so the court accepted that a human had really been involved.",
            "Uber said it was disappointed, and it repeated that people had reviewed the cases. In October 2023, the Amsterdam District Court ordered it to pay €584,000, because it still hadn’t given two of the drivers the information they were owed.",
            "In 2026, the Dutch data protection authority fined Uber about €825 million in a separate case about automated decisions on drivers’ accounts. Uber strongly disagreed and appealed. It says its current process includes human review. As of December 2026, that case isn’t finished.",
            "Look at what made the difference in the 2023 ruling: a conversation with the person, before the decision."
          ]
        },
        {
          h:"A rubber stamp or a real review",
          body:[
            "“A human is in the loop” sounds safe. It means little if that human clicks “approve” 200 times an hour. That is a **rubber stamp**: approval without a real check. People also tend to follow a machine’s suggestion, a habit called [[automation-bias|automation bias]] (Unit 3).",
            {
              table:[
                ["", "Rubber stamp", "Real review"],
                ["Information", "Sees only the score", "Sees the full case and the reasons"],
                ["Time", "Seconds for each case", "Enough time to think"],
                ["Power", "Must explain any “no” to the tool", "Can disagree without trouble"],
                ["The person", "Never hears about it", "Can add facts and be heard"],
                ["Record", "The tool is almost never overruled", "Some suggestions are changed, and the reasons are written down"]
              ]
            },
            "The last row is an easy check. If nobody has ever disagreed with the tool, probably nobody is really reviewing."
          ]
        },
        {
          h:"Four duties",
          body:[
            "Fair processes share a principle called **[[contestability]]**: a person who is affected by a decision can question it and get a real answer. Four duties make that possible.",
            {
              fig:"<svg viewBox=\"0 0 340 290\"><defs><marker id=\"t5f-u6l4\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"20\" y=\"8\" width=\"300\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"30\" text-anchor=\"middle\">1 Tell</text><text class=\"s\" x=\"170\" y=\"47\" text-anchor=\"middle\">“We used software to help sort the forms.”</text><path class=\"d-ink\" d=\"M170 58 L170 74\" stroke-width=\"2\" marker-end=\"url(#t5f-u6l4)\"/><rect class=\"d-gold\" x=\"20\" y=\"78\" width=\"300\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"100\" text-anchor=\"middle\">2 Explain</text><text class=\"s\" x=\"170\" y=\"117\" text-anchor=\"middle\">“The main reason was a missing date.”</text><path class=\"d-ink\" d=\"M170 128 L170 144\" stroke-width=\"2\" marker-end=\"url(#t5f-u6l4)\"/><rect class=\"d-lup\" x=\"20\" y=\"148\" width=\"300\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"170\" text-anchor=\"middle\">3 Review</text><text class=\"s\" x=\"170\" y=\"187\" text-anchor=\"middle\">A named person looks at the whole case again.</text><path class=\"d-ink\" d=\"M170 198 L170 214\" stroke-width=\"2\" marker-end=\"url(#t5f-u6l4)\"/><rect class=\"d-sage\" x=\"20\" y=\"218\" width=\"300\" height=\"64\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"240\" text-anchor=\"middle\">4 Correct</text><text class=\"s\" x=\"170\" y=\"257\" text-anchor=\"middle\">Change the decision if it was wrong.</text><text class=\"s\" x=\"170\" y=\"273\" text-anchor=\"middle\">Then fix the cause, for everyone it touched.</text></svg>",
              alt:"Four duties in order. One, tell the person that software helped. Two, explain the main reason. Three, review: a named person looks at the whole case again. Four, correct: change the decision if it was wrong, then fix the cause for everyone it touched.",
              cap:"The person can enter this process only if step 1 happens. A secret decision can’t be questioned."
            },
            "These duties are good practice anywhere. The law differs by country. In the European Union, for example, Article 22 of the data protection law known as the GDPR limits decisions made only by machines when they have serious effects. There are exceptions, but even then people can often ask for a human to step in. If you make decisions like this at work, ask what your local rules say."
          ]
        },
        {
          h:"Example: small grants at a library",
          body:[
            "Imagine a public library that gives small grants to community groups. This year there are 40 applications for 5 grants. Someone suggests an assistant, so the team tries it with three made-up applications.",
            {ex:"Rank these three grant applications from best to worst. Give each a score out of 10 and a reason.", label:"The request"},
            {
              ex:"1. Application A, a choir: 9/10. Professional, confident and beautifully written.\n2. Application B, a repair café: 7/10. Clear plan, but the text is short.\n3. Application C, a homework club for newcomers: 3/10. The English is weak, which suggests poor organization. I recommend rejecting this application.",
              label:"Sample AI answer (written for this lesson)"
            },
            "The reasons show the problem. The request never said what the grants are for, so the tool used the quality of the writing as its measure. Then it made a jump: weak English means poor organization. That is false, and it could shut out a group that the grants are meant to help.",
            "So the team changes the plan. They write three criteria first: how many people benefit, whether the costs are realistic, and whether the group has a safe place to meet. Two people score every application by hand. They use software only to check that each form is complete. A missing answer leads to a phone call, never to a rejection."
          ]
        },
        {
          h:"Your turn 1: repair the process",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** a language school has a waiting list for free evening classes. A volunteer suggests this process:",
            {
              ex:"1. An AI tool reads each application letter and gives a “motivation score.”\n2. The top 20 people get a place.\n3. The office manager looks at the list on Friday at 4:55 and approves it.\n4. Everyone else gets the message: “Unfortunately, you were not selected.”",
              label:"The suggested process"
            },
            "Find one problem in each step. Then rewrite the process in four or five steps, using the four duties."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Step", "Problem"],
                ["1", "“Motivation” can’t be read from a letter. The score may measure writing skill, in a language that people want to learn"],
                ["2", "A number decides, and nobody has explained what it means"],
                ["3", "Five minutes on a Friday is a rubber stamp"],
                ["4", "It gives no reason and no way to ask"]
              ]
            },
            {
              ex:"1. Publish the rules first: places go to people who can come on both evenings, in the order they applied.\n2. Software checks only that each form is complete. If something is missing, we call.\n3. Two staff members make the list from the rules, and note any difficult case.\n4. The message gives the reason and says, “If something has changed, reply to [name] by June 10, and we will look again.”\n5. If a mistake is found, we correct it and check the other forms for the same mistake.",
              label:"A model process"
            },
            "The model hardly uses AI, because a clear rule was fairer than a clever score. Your process may differ. Check that a person with time and power reviews real cases."
          ]
        },
        {
          h:"When to leave AI out",
          body:[
            "A better review can’t repair every plan. Leave the tool out if:",
            {
              list:[
                "**you can’t explain the decision** to the person’s face in plain words;",
                "**the measure isn’t what you care about**, such as writing style in place of need;",
                "**the person can’t find out or object**;",
                "**the tool claims to see things that can’t be seen**, such as honesty in a face, or proof of cheating in a writing style."
              ]
            },
            "The last point matters in schools. Programs that claim to detect AI writing make mistakes. A 2023 study tested 14 of them and found that they weren’t accurate or reliable. Such a score isn’t proof that a student cheated. Talk to the student."
          ]
        },
        {
          h:"Your turn 2: when the decision is about you",
          body:[
            {h:"Your turn 2"},
            "You may be on the other side one day. A bank, a rental website or an employer says no, and software may have helped. You can always ask politely. In some places, you have a legal right to an answer.",
            "**Practice case:** you applied to rent an apartment through a website. Two minutes later, a message said: “Your application does not meet our criteria.” You have two part-time jobs, and you think the system may have missed one of them. Write a request in 60 to 100 words: what happened, what you want to know, what you want done, and by when."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"Subject: Request for a person to review my application\n\nHello,\n\nOn May 3, I applied for the apartment at [address] and was refused two minutes later. The message didn’t give a reason.\n\nCould you please tell me which criteria I didn’t meet, and whether an automated system made or helped to make the decision? I have two part-time jobs, and I think one of them may have been missed.\n\nI would like a member of staff to review my application, and I can send documents if they help. Please reply by May 10.\n\nThank you,\n[your name]",
              label:"Model answer"
            },
            "It asks for a reason, asks about automation, offers a possible error and requests a person by a clear date. Keep a dated copy of a request like this."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to look for"],
                ["Online job applications", "A note in the privacy notice about automated processing"],
                ["A blocked account on an app", "An “appeal” or “request a review” button. Add facts to your message"],
                ["Loans and insurance", "The reason for the decision, and how to ask for a review"],
                ["Schools and courses", "The policy on AI detectors and on appeals"]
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
                ["“Software has no feelings, so it’s neutral.”", "It can repeat unfair patterns from the past, as Amazon’s tool did"],
                ["“We removed gender from the data, so it’s fair.”", "Other details, such as a club or a college, can point to the same thing"],
                ["“A person clicks OK, so a person decided.”", "Only if that person had the information, the time and the power to say no"],
                ["“Asking for a review makes trouble.”", "It helps to find mistakes that may affect other people too"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["contestability", "algorithmic-bias", "automation-bias"]}]}
      ],
      try:[
        {
          id:"t5u6-l4-x1",
          after:0,
          type:"mcq",
          q:"Why did Amazon’s test tool lower the scores of some women’s resumes?",
          options:[
            {t:"A programmer told it to prefer men", why:"The report describes no such instruction."},
            {t:"It had learned from past resumes, mostly from men", ok:true, why:"Yes. Nobody wrote a rule against women. The pattern came from the data."},
            {t:"Women’s resumes had more spelling mistakes", why:"The report says nothing like this."},
            {
              t:"It couldn’t read the resumes of people who had studied at a women’s college",
              why:"It could read them. It lowered the score of graduates of two women’s colleges."
            }
          ]
        },
        {
          id:"t5u6-l4-x2",
          after:1,
          type:"sort",
          q:"Would you let a tool do this with a light check, or does it need extra care?",
          buckets:["A light check is enough", "Needs extra care"],
          items:[
            {t:"Suggesting three titles for a photo exhibition", b:0, why:"A poor title is easy to change and hurts nobody."},
            {t:"Choosing which tenants must leave first during repairs", b:1, why:"It affects people’s homes and is hard to undo."},
            {t:"Putting last year’s menus in order by date", b:0, why:"This is a simple task, and the result is easy to check."},
            {t:"Ranking nurses for a promotion", b:1, why:"It affects careers and income."},
            {t:"Marking an exam answer as “copied”", b:1, why:"An accusation can harm a student, even if it is later withdrawn."}
          ]
        },
        {
          id:"t5u6-l4-x3",
          after:2,
          type:"mcq",
          q:"In the Amsterdam case, why was the fourth driver’s result different?",
          options:[
            {t:"That driver had never been suspected of anything", why:"All four accounts were closed because of suspected fraud."},
            {t:"That driver used a different app", why:"The case was about four Uber drivers."},
            {t:"The court didn’t have time to study that case in detail", why:"The court looked at it and gave a reason."},
            {t:"Uber had held a personal interview with that driver", ok:true, why:"Yes. The court accepted this as real human involvement."}
          ]
        },
        {
          id:"t5u6-l4-x4",
          after:4,
          type:"match",
          q:"Match each action with the duty it carries out.",
          pairs:[
            ["“A program helped us sort the applications.”", "Tell", "The person learns that software was involved."],
            ["“We couldn’t accept it because the budget page was empty.”", "Explain", "It gives the main reason in plain words."],
            ["A staff member who didn’t make the first decision reads the whole file again", "Review", "Someone with a fresh view looks at the full case."],
            ["The team changes the result and checks 30 other files for the same error", "Correct", "It repairs this case and the cause."]
          ]
        },
        {
          id:"t5u6-l4-x5",
          after:5,
          type:"spot",
          q:"Suppose a shop owner asked an assistant to compare two applicants for a sales job. Tap the statements in this sample AI answer that should not influence the decision.",
          ask:"should not influence the decision",
          parts:[
            {t:"Applicant A has worked in a shop for three years.", flag:false, why:"This is relevant experience, if it’s in the application."},
            " ",
            {
              t:"Applicant B’s name suggests that customers may find it hard to talk with them.",
              flag:true,
              why:"A name says nothing about how someone speaks or sells. This is unfair, and in many countries it is illegal to use."
            },
            " ",
            {t:"Applicant A can work on Saturdays, which the job needs.", flag:false, why:"This is a real requirement of the job."},
            " ",
            {
              t:"Applicant B had a gap of two years, so they are probably unreliable.",
              flag:true,
              why:"A gap can have many causes, such as illness, study or care for a child. The tool guessed."
            },
            " ",
            {t:"Applicant B speaks three languages.", flag:false, why:"This may help in the job."},
            " ",
            {t:"Applicant A’s writing sounds more confident, so A will sell more.", flag:true, why:"Confident writing isn’t evidence of sales skill."}
          ]
        },
        {
          id:"t5u6-l4-x6",
          after:4,
          type:"order",
          q:"A college uses software to help sort requests for financial help. Put these steps in a fair order.",
          items:[
            {t:"Publish the criteria, and say that software helps with sorting", why:"People know the rules before they apply."},
            {t:"Software checks that each form is complete", why:"This is a small task, and a person can check it."},
            {t:"Two staff members read each case and decide", why:"People with time and information make the decision."},
            {t:"Send each person the result and the main reason", why:"The person needs a reason in order to respond."},
            {t:"A different staff member reviews any case that a student questions", why:"Someone new is more likely to see a mistake."},
            {t:"Correct errors, and check whether others were affected", why:"One mistake may point to a wider problem."}
          ]
        },
        {
          id:"t5u6-l4-x7",
          type:"explain",
          q:"A coworker says, “It’s fine, a human approves every decision.” What would you ask before you believe that the review is real?",
          size:"3–5 sentences",
          model:"I would ask what the person sees: only a score, or the whole case and the reasons? I would ask how long they have for each one, because nobody can think carefully about 200 cases an hour. I would also ask how often they disagree with the tool. If the answer is never, the approval may be a rubber stamp. Finally, I would ask whether the person affected can add facts before the decision is final.",
          points:[
            "Asks what information the reviewer sees",
            "Asks about time",
            "Asks whether the reviewer can disagree, or how often it happens",
            "Asks whether the affected person is heard"
          ]
        }
      ],
      apply:{
        intro:"Look at a decision process from both sides. Use an imaginary case, or a public process such as a library’s rules. Don’t write about a real person.",
        tasks:[
          {
            t:"Check one process against the four duties",
            how:[
              "Choose a decision about people: places on a course, a rental, a grant, a club membership.",
              "Write how the decision is made, in three or four steps.",
              "For each duty (tell, explain, review, correct), write “yes,” “no” or “I can’t find out.”",
              "Choose the weakest duty. Write one change that would improve it.",
              "Write the sentence that you would want to receive if the answer were no."
            ],
            write:"The decision… How it’s made… Tell… Explain… Review… Correct… One change… The sentence I’d want to receive…"
          }
        ],
        proof:"A short check of one process against the four duties, with one improvement."
      },
      read:[
        {
          book:"ofis",
          where:"Section 12.3 “Ethics of Artificial Intelligence Development and Machine Learning”: “Artificial Intelligence’s Impact on Fairness, Bias, Transparency, and Explainability”",
          note:"How automated decisions can treat groups unfairly, and why explanations matter."
        }
      ],
      sources:[
        {
          t:"RNZ, from Reuters (October 11, 2018), Amazon scraps sexist AI recruiting tool",
          url:"https://www.rnz.co.nz/news/world/368488/amazon-scraps-sexist-ai-recruiting-tool"
        },
        {
          t:"Irish Times, from Reuters (October 2018), Amazon scraps secret AI recruiting tool that showed bias against women",
          url:"https://www.irishtimes.com/business/technology/amazon-scraps-secret-ai-recruiting-tool-that-showed-bias-against-women-1.3658651"
        },
        {
          t:"BDK Advokati, Uber judgment: On human involvement in automated decision-making (Amsterdam Court of Appeal, April 4, 2023)",
          url:"https://bdkadvokati.com/uber-judgment-on-human-involvement-in-automated-decision-making"
        },
        {
          t:"Eurofound, Amsterdam Court of Appeal rules Uber violated data protection rights",
          url:"https://apps.eurofound.europa.eu/platformeconomydb/amsterdam-court-of-appeal-rules-uber-violated-data-protection-rights-110150"
        },
        {
          t:"TechCrunch (April 5, 2023), report on the appeal rulings, with Uber’s reply",
          url:"https://techcrunch.com/2023/04/05/uber-ola-gdpr-worker-data-access-rights-appeal/"
        },
        {
          t:"WageIndicator, court case summary: Uber and drivers, Amsterdam Court of Appeal, April 2023 (source of the “symbolic act” wording in English)",
          url:"https://wageindicator.org/work/platform-economy/research/court-cases/uber-amsterdam-appeal"
        },
        {
          t:"WageIndicator (October 2023), Uber ordered to pay €584,000 in penalties",
          url:"https://wageindicator.org/what-we-do/news-stories/gig-news/2023/october-2023-uber-ordered-to-pay-20ac584-000-in-penalties-for-failure-to-comply-with-court-order-for-algorithmic-transparency/"
        },
        {
          t:"European Data Protection Board (October 8, 2026), Dutch authority fines Uber for automated decision-making (Uber has appealed)",
          url:"https://edpb.europa.eu/news/dutch-dpa-fines-uber-eur-824-990-000-for-unlawful-automated-decision-making-and-insufficient_en"
        },
        {
          t:"DutchNews (August 21, 2026), report on the fine, with Uber’s reply",
          url:"https://dutchnews.nl/2026/08/dutch-privacy-watchdog-fines-uber-e825m-over-drivers-rights"
        },
        {
          t:"General Data Protection Regulation (EU) 2016/679, Article 22, as adopted",
          url:"https://www.legislation.gov.uk/eur/2016/679/article/22/adopted"
        },
        {
          t:"Weber-Wulff, D. and others (2023), Testing of detection tools for AI-generated text, International Journal for Educational Integrity (free version on arXiv)",
          url:"https://arxiv.org/abs/2306.15666v2"
        }
      ]
    },
    {
      id:"t5u6-l5",
      title:"Keeping your skills sharp, and staying current calmly",
      minutes:60,
      hook:{
        q:"Doctors at four centers in Poland began using AI to help them find small growths during bowel examinations. A few months later, researchers looked at the examinations these doctors did without AI. What had happened to the share in which they found a growth?",
        options:["It rose from about 28% to 34%", "It stayed at about 28%", "It fell from about 28% to 22%", "Nobody could compare them"],
        answer:2,
        reveal:"**It fell from about 28% to 22%.** The study, published in *The Lancet Gastroenterology & Hepatology* in 2025, can’t prove that AI was the cause. But it raises a fair question for anyone who uses a helpful tool: what happens to you on the day it isn’t there? This lesson helps you choose which skills to protect, and how to follow AI news without stress."
      },
      goals:[
        "Describe what two studies found about skills and AI, with their limits",
        "Decide which of your skills to protect, which to let go and which to learn",
        "Use a “try first” routine that keeps you practicing",
        "Follow news about AI calmly, with a few good questions"
      ],
      learn:[
        {
          h:"Four centers in Poland",
          body:[
            {
              lead:"In a colonoscopy, a doctor uses a small camera to look for growths in the bowel. This study counted adenomas, a kind that can become cancer. Finding and removing them early can prevent the disease."
            },
            "At the end of 2021, four centers in Poland began using AI that marks possible growths on the screen. After that, some examinations used it, and others didn’t. The 19 doctors were experienced: each had done more than 2,000 of these examinations. The researchers studied only the ones **without** AI: 795 from the three months before the change, and 648 from the three months after.",
            {table:[["Examinations without AI", "Share in which a growth was found"], ["Before AI arrived", "28.4%"], ["After AI arrived", "22.4%"]]},
            "The authors suggest that regular use of AI may have weakened the doctors’ own searching. Losing a skill because a machine now does the work is called **[[deskilling]]**.",
            "Be careful with this result. The researchers looked back at records from before and after the change. Something else may have changed too, or the two groups of patients may have differed in ways the study didn’t capture. It covered a few months, in one country. It is a warning sign, and more studies are needed. It is also about examinations without AI: the study doesn’t say that patients should avoid AI-assisted ones. For questions about your own care, ask your doctor."
          ]
        },
        {
          h:"Practice is where the learning happens",
          body:[
            "A second study looked at learners. Hamsa Bastani and her colleagues worked with almost 1,000 high school students in Turkey, and published the results in *PNAS* in 2025. The students practiced math in one of three ways. Then everyone took an exam without AI.",
            {
              table:[
                ["Group", "During practice", "In the exam, without AI"],
                ["Ordinary chatbot", "Grades 48% higher", "Grades 17% lower"],
                ["Tutor version with safeguards", "Grades 127% higher", "About the same as no AI"],
                ["No AI", "The comparison group", "The comparison group"]
              ]
            },
            "The tutor version was designed to protect learning. For example, it gave hints and kept back the full answer. The ordinary chatbot gave answers, and the authors say students used it as a “crutch,” something to lean on.",
            "This was one study, in one subject, with teenagers. But the idea makes sense for adults as well. The effort feels slow, and the effort is what teaches you."
          ]
        },
        {
          h:"Which skills are worth protecting?",
          body:[
            "You can’t practice everything. Most of us have happily forgotten how to read a paper road map in the rain. For each skill, ask: **if the tool were gone on a bad day, who would be hurt?**",
            {
              table:[
                ["Choice", "When", "Examples"],
                ["Protect", "You need it to check the tool, in an emergency, or because you love it", "Reading a contract, first aid, writing in your own voice"],
                ["Let go", "The task is dull, and mistakes are small and easy to see", "Making a neat list from a messy one"],
                ["Learn", "The tool creates a new need", "Asking clearly, checking sources, testing a tool"]
              ]
            },
            "The first reason is easy to forget. You can judge a translation only if you know both languages. If the skill disappears, so does your ability to check.",
            "Thinking skills may need the most practice. In a small 2014 study, 16 airline pilots flew in a simulator with different amounts of automation. Their hands-on flying was mostly still good. They had more trouble with the thinking tasks, such as keeping track of where the plane was and deciding what came next."
          ]
        },
        {
          h:"Try first, then ask",
          body:[
            "You don’t need to give up the tool. Change the order. When you want to learn something or keep a skill, use this loop.",
            {
              fig:"<svg viewBox=\"0 0 340 300\"><defs><marker id=\"t5f-u6l5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"85\" y=\"8\" width=\"170\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"31\" text-anchor=\"middle\">1 Try alone</text><text class=\"s\" x=\"170\" y=\"50\" text-anchor=\"middle\">write your own answer</text><rect class=\"d-lup\" x=\"190\" y=\"118\" width=\"142\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text x=\"261\" y=\"141\" text-anchor=\"middle\">2 Ask</text><text class=\"s\" x=\"261\" y=\"160\" text-anchor=\"middle\">for a hint or a check</text><rect class=\"d-sage\" x=\"85\" y=\"230\" width=\"170\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"253\" text-anchor=\"middle\">3 Explain it back</text><text class=\"s\" x=\"170\" y=\"272\" text-anchor=\"middle\">in your own words</text><rect class=\"d-rose\" x=\"8\" y=\"118\" width=\"142\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text x=\"79\" y=\"141\" text-anchor=\"middle\">4 Repeat later</text><text class=\"s\" x=\"79\" y=\"160\" text-anchor=\"middle\">without the tool</text><path class=\"d-ink\" d=\"M230 64 L254 114\" stroke-width=\"2\" marker-end=\"url(#t5f-u6l5)\"/><path class=\"d-ink\" d=\"M254 174 L230 226\" stroke-width=\"2\" marker-end=\"url(#t5f-u6l5)\"/><path class=\"d-ink\" d=\"M110 228 L86 176\" stroke-width=\"2\" marker-end=\"url(#t5f-u6l5)\"/><path class=\"d-ink\" d=\"M86 116 L110 66\" stroke-width=\"2\" marker-end=\"url(#t5f-u6l5)\"/></svg>",
              alt:"A loop of four steps. One, try alone and write your own answer. Two, ask for a hint or a check. Three, explain it back in your own words. Four, repeat later without the tool. An arrow leads back to step one.",
              cap:"Step 4 is the test. If you can do it without the tool, the skill is yours."
            },
            {
              list:[
                "**Ask for less.** “Give me a hint” or “Tell me which step is wrong, and don’t correct it.”",
                "**Keep some practice free of AI.** Choose one email a day, or one repair a week, to do on your own. This is [[ai-free-practice|AI-free practice]].",
                "**Stay the first reader.** Form your own opinion of a report before you read the AI summary."
              ]
            }
          ]
        },
        {
          h:"Example: the clicking bike",
          body:[
            "Suppose you are learning to find faults in bicycles. A customer’s bike clicks when the rider pedals hard, and you ask an assistant.",
            {ex:"A bike clicks when the rider pedals hard. What is wrong with it?", label:"The request"},
            {
              ex:"The problem is the bottom bracket, the part that the pedals turn around. Replace it, and the clicking will stop.",
              label:"Sample AI answer (written for this lesson)"
            },
            "The answer sounds expert. A worn bottom bracket can click, but so can a loose pedal, a loose chainring bolt or even a dry seatpost. The tool gave one likely cause as if it were certain. You could sell the customer a part that isn’t needed.",
            "Try another order. First, write down your own three guesses and a quick test for each. Then ask, “Here are my guesses. What else could cause this, and how would I test for it?” Test the cheap causes first. If it is only a loose pedal, one turn of a wrench may fix it.",
            "You still use the tool this way. But you do the thinking, and the next clicking bike will be easier."
          ]
        },
        {
          h:"Your turn 1: a skill map",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** you manage the office of a language school, and you use an assistant for many tasks. Decide for each: **protect**, **let go** or **learn**. Give a short reason.",
            {
              ol:[
                "Calling a worried parent and finding the right words",
                "Turning a typed list of rooms into a table",
                "Checking an AI translation of a letter to families",
                "Adding up the month’s fees, to see whether a total looks right",
                "Changing the date format in 60 rows"
              ]
            },
            "Then add one skill of your own that you want to protect."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Task", "A sensible choice"],
                ["1 The parent’s call", "Protect. It happens live, and a person needs to be heard"],
                ["2 The room table", "Let go. Mistakes are easy to see"],
                ["3 The translation", "Learn or protect. Someone who reads both languages has to check it"],
                ["4 A quick estimate of the fees", "Protect. It is how you notice a wrong total"],
                ["5 The date format", "Let go. It’s dull, and a quick look will show errors"]
              ]
            },
            "You may have chosen differently, and a good reason counts more than the label. For your own skill, write when you will practice it: “I’ll write my Monday update without help.” A skill without a time on the calendar usually fades."
          ]
        },
        {
          h:"Staying current without the stress",
          body:[
            "New AI tools appear every week, and the news about them can feel like homework that never ends. You can ignore most of it. Some things change fast, and others hardly move.",
            {
              table:[
                ["Changes fast", "Changes slowly"],
                ["Product names, prices and buttons", "Asking clearly, with a goal and limits"],
                ["Which tool is “the best” this month", "Checking facts against a source"],
                ["What a free plan includes", "Protecting private details"],
                ["Rules at work and in law (check the date)", "Being responsible for what you send"]
              ]
            },
            "Everything in the right column is in this track. Put your effort there. For the left column, a small routine is enough:",
            {
              list:[
                "**Once a month**, read one or two calm sources: your workplace’s policy, a public library, a consumer group or a national data protection office.",
                "**When a tool you use changes**, run your saved test jobs again (Lesson 1).",
                "**When you have a real need**, look for a tool. Don’t look for a need because you saw a tool.",
                "**Skip the rest.** You can learn about something useful next month too."
              ]
            }
          ]
        },
        {
          h:"Your turn 2: read a headline calmly",
          body:[
            {h:"Your turn 2"},
            "Imagine this headline. It sounds like many real ones:",
            {ex:"“New AI beats doctors: 95% correct! Will you ever need a clinic again?”", label:"Practice headline"},
            "Write four questions you would ask before you believe it or share it."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              table:[
                ["Question", "Why it helps"],
                ["Correct at what?", "Answering exam questions is different from caring for a patient"],
                ["Compared with whom?", "With specialists, students or doctors who had two minutes?"],
                ["Who measured it?", "The company that sells it, or independent researchers?"],
                ["What happened in the other 5%?", "A few dangerous mistakes can matter more than many right answers"]
              ]
            },
            "Other good questions: Was it tested on real people? Has the study been published? You can also wait a week and see what other sources say."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "A small habit"],
                ["Maps on your phone", "Look at the whole route before you start. Now and then, find your own way"],
                ["Autocomplete in email", "Think of your sentence first, and then look at the suggestion"],
                ["Language apps and translators", "Write your own version, then compare"],
                ["Social media posts about “the AI you must learn today”", "Ask what the person is selling, and wait a week"]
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
                ["“Using AI makes you stupid.”", "It depends on how you use it. In the PNAS study, a version that gave hints largely avoided the harm"],
                ["“If I’m good at something, I’ll stay good at it.”", "The Polish doctors were experienced too. Skills need practice"],
                ["“I’m already too far behind.”", "The slow-changing habits matter most, and you can start any time"],
                ["“Real experts don’t use AI.”", "Many do. They can check it, because they kept their skill"]
              ]
            },
            {key:"Protect the skills you need for checking, for emergencies and for joy. Let the dull ones go."}
          ]
        },
        {h:"Key terms", body:[{terms:["deskilling", "ai-free-practice"]}]}
      ],
      try:[
        {
          id:"t5u6-l5-x1",
          after:0,
          type:"mcq",
          q:"Which sentence describes the Polish study fairly?",
          options:[
            {
              t:"AI caused the doctors to lose about a fifth of their skill, and the study shows that they will not get it back",
              why:"The study looked back at a few months. It can’t prove a cause or a lasting effect."
            },
            {
              t:"After AI arrived, doctors found growths in a smaller share of examinations without AI; the cause isn’t proven",
              ok:true,
              why:"Yes. It gives the finding and its limit."
            },
            {t:"AI found fewer growths than the doctors did", why:"The study compared examinations without AI, before and after."},
            {t:"The study shows that patients should refuse examinations with AI", why:"It studied examinations without AI and gives no such advice."}
          ]
        },
        {
          id:"t5u6-l5-x2",
          after:1,
          type:"match",
          q:"Match each request with what it does for the learner.",
          pairs:[
            ["“Give me the full answer.”", "You get a result with little practice", "This is close to the ordinary chatbot in the PNAS study."],
            ["“Give me a hint for the next step.”", "You keep doing the thinking", "The tutor version worked in a similar way."],
            ["“Here is my answer. Which part should I look at again?”", "You try first and then find your own mistake", "The effort comes before the help."],
            ["“Ask me five questions about this page.”", "You practice remembering", "Pulling something from memory helps you to keep it."]
          ]
        },
        {
          id:"t5u6-l5-x3",
          after:2,
          type:"sort",
          q:"For most people, is this a skill to protect or a task to let go?",
          buckets:["Protect", "Let go"],
          items:[
            {
              t:"Noticing that a medicine leaflet contradicts what the pharmacist said",
              b:0,
              why:"A mistake could hurt someone, and you need the skill to check."
            },
            {t:"Putting 80 names in alphabetical order", b:1, why:"It’s dull, and errors are easy to see."},
            {t:"Comforting a friend in your own words", b:0, why:"The person wants you, and the words come from knowing them."},
            {t:"Making every bullet point in a list the same shape", b:1, why:"Nobody is hurt if a tool does it."},
            {t:"Estimating whether a bill looks too high", b:0, why:"This is how you notice a wrong total."},
            {t:"Renaming 200 photo files by date", b:1, why:"A tool can do this, and you can check a few."}
          ]
        },
        {
          id:"t5u6-l5-x4",
          after:3,
          type:"order",
          q:"You want to improve your business emails in English. Put the steps of the “try first” loop in order.",
          items:[
            {t:"You write the email yourself", why:"The first try is where the practice happens."},
            {t:"You ask which two sentences are unclear, without asking for corrections", why:"You get help, and there is still work for you to do."},
            {t:"You rewrite the sentences and explain to yourself what was wrong", why:"Explaining shows whether you understood."},
            {t:"The next week, you write a similar email with no help", why:"This shows whether the skill stayed."}
          ]
        },
        {
          id:"t5u6-l5-x5",
          after:4,
          type:"spot",
          q:"A new mechanic asked about a bike whose brakes squeal. Tap the parts of this sample AI answer that claim too much.",
          ask:"claims too much",
          parts:[
            {t:"Squealing often comes from dirt or oil on the pads or the rim.", flag:false, why:"“Often” is careful, and this is a common cause."},
            " ",
            {t:"Your brakes are definitely safe to use.", flag:true, why:"The tool can’t see the bike. A person has to check the brakes."},
            " ",
            {t:"Clean the braking surfaces, and then test the brakes again.", flag:false, why:"This is a cheap first step with a check."},
            " ",
            {t:"The pads may also be worn, so look at how thick they are.", flag:false, why:"“May” leaves room for other causes, and it gives a test."},
            " ",
            {t:"Cleaning will certainly solve the problem.", flag:true, why:"There are several possible causes, so nothing is certain yet."},
            " ",
            {t:"There is no need to ask an experienced mechanic.", flag:true, why:"Brakes affect safety. A new mechanic who isn’t sure should ask."}
          ]
        },
        {
          id:"t5u6-l5-x6",
          after:7,
          type:"mcq",
          q:"You feel bad because you haven’t tried any of the five AI tools that a video called “essential this week.” What is the best plan?",
          options:[
            {t:"Try all five this weekend, so that you don’t fall behind", why:"Tools change quickly. Most of that weekend would be wasted."},
            {t:"Stop using technology, because it changes too fast", why:"You can ignore most news and still use what helps you."},
            {t:"Choose the tool with the most views and use it for everything", why:"Views measure attention. They don’t show whether it does your task well."},
            {t:"Wait for a real need, then test one tool on it", ok:true, why:"Yes. The need comes first, and a small test tells you whether the tool helps."}
          ]
        },
        {
          id:"t5u6-l5-x7",
          type:"explain",
          q:"Why might someone do better during practice with AI, and worse later without it? Use the study from Turkey.",
          size:"3–5 sentences",
          model:"During practice, the chatbot could give students the answer. So their grades went up, but the tool had done part of the thinking. In the exam they had to think alone, and they had practiced that less. The students with an ordinary chatbot scored 17% lower than students who never had AI. A version that gave hints and kept back the answers largely avoided the problem, because the students still had to do the work.",
          points:[
            "Says that the tool did part of the thinking in practice",
            "Explains that the exam tested what students could do alone",
            "Mentions the lower exam result",
            "Contrasts it with the version that gave hints"
          ]
        }
      ],
      apply:{
        intro:"Make a small plan to protect one skill for a month. It works with or without AI.",
        tasks:[
          {
            t:"One skill, one month",
            how:[
              "List three things that a tool now does for you: maps, spelling, sums, writing, translating.",
              "Ask of each one: if the tool were gone on a bad day, who would be hurt?",
              "Choose one skill to protect.",
              "Decide when you’ll practice it without help, and how you’ll know that it’s still there.",
              "Choose one source to read once a month, and one kind of AI news to ignore."
            ],
            write:"Three things a tool does for me… The skill I’ll protect, and why… When I’ll practice… How I’ll check… What I’ll read… What I’ll ignore…"
          }
        ],
        proof:"A plan with one skill, a time to practice it, and one source to read once a month."
      },
      read:[{book:"teachtog", where:"Chapter 5, section 5.1 “Six Strategies”", note:"Six ways to learn that lasts. For this lesson, see “Retrieval Practice”: try it from memory first, and look afterward."}, 
        {
          book:"nistgai",
          where:"Section 2.7 “Human-AI Configuration”",
          note:"Read it again after this lesson, and look for what it says about relying on AI too much."
        }
      ],
      sources:[
        {
          t:"Budzyń, K. and others (2025), Endoscopist deskilling after exposure to artificial intelligence in colonoscopy: a multicentre, observational study, The Lancet Gastroenterology & Hepatology 10(10): 896–903",
          url:"https://wrap.warwick.ac.uk/id/eprint/191005"
        },
        {
          t:"The ASCO Post (August 2025), news report on the Polish study, with the doctors’ experience and the study’s limits",
          url:"https://ascopost.com/articles/2025/08-august/routine-ai-assistance-may-lead-to-loss-of-skills-in-endoscopists-study-shows/"
        },
        {
          t:"Bastani, H. and others (2025), Generative AI without guardrails can harm learning: Evidence from high school mathematics, PNAS 122(26), e2422633122",
          url:"https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html"
        },
        {
          t:"Knowledge at Wharton, University of Pennsylvania, the researchers’ university on the same study (how the tutor version gave hints, and the exam results)",
          url:"https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education"
        },
        {
          t:"Casner, S. and others (2014), The retention of manual flying skills in the automated cockpit, Human Factors",
          url:"https://journals.sagepub.com/doi/10.1177/0018720814535628"
        },
        {
          t:"Human Factors and Ergonomics Society, via EurekAlert (2014), summary of the pilot study",
          url:"https://www.eurekalert.org/news-releases/804303"
        }
      ]
    }
  ],
  checkpoint:["t5u6-q02", "t5u6-q04", "t5u6-q06", "t5u6-q08", "t5u6-q09", "t5u6-q12", "t5u6-q15", "t5u6-q17", "t5u6-q20", "t5u6-q23", "t5u6-q27", "t5u6-q30"],
  cpBank:[
    {
      id:"t5u6-cp01",
      lesson:"t5u6-l1",
      level:1,
      q:"You want to test an AI tool that writes product descriptions. What should you do first?",
      options:[
        {t:"Ask the tool for its best description, to see what is possible", why:"Then your idea of “good” may follow whatever the tool produced."},
        {t:"Ask other shops which tool they like", why:"Their task may be different, and you still need a standard."},
        {t:"Write down what a good description must include", ok:true, why:"Yes. The pass bar comes before the first answer."},
        {t:"Pay for the full version, so that the test is realistic", why:"You can decide about paying after the test."}
      ]
    },
    {
      id:"t5u6-cp02",
      lesson:"t5u6-l2",
      level:1,
      q:"Which question is about leaving a tool?",
      options:[
        {t:"“Can we download all our records in a common format?”", ok:true, why:"Yes. An export lets you take your work with you."},
        {t:"“How many languages does it support, and which ones are best?”", why:"This is about what the tool can do."},
        {t:"“How long does it take to learn?”", why:"This is about the cost of starting."},
        {t:"“Can two people use it at the same time?”", why:"This is about daily use."}
      ]
    },
    {
      id:"t5u6-cp03",
      lesson:"t5u6-l5",
      level:1,
      q:"What is the main purpose of AI-free practice?",
      options:[
        {t:"To show coworkers and friends that you don’t depend on machines", why:"It isn’t a protest. Many people who use AI do it."},
        {t:"To save the electricity that an assistant would use", why:"It saves a little, but that isn’t the purpose."},
        {t:"To finish the work faster than the tool would", why:"It is often slower. The value is in the practice."},
        {t:"To keep a skill that you may need when no tool is there", ok:true, why:"Yes. Regular practice helps to stop a skill from fading."}
      ]
    },
    {
      id:"t5u6-cp04",
      lesson:"t5u6-l1",
      level:2,
      q:"You test a tool on six letters. You give it the three short ones and write the three long ones yourself. The tool’s letters take half the time. What can you conclude?",
      options:[
        {t:"The tool halves the time you need for any kind of letter", why:"The short letters may explain the whole difference."},
        {t:"Very little, because the two groups of letters were different", ok:true, why:"Yes. Shorter letters would be faster for anyone."},
        {t:"The tool is faster, but only for people who write slowly", why:"Nothing in the test shows this."},
        {t:"You should write long letters by hand and short ones with AI", why:"You haven’t compared the two ways on the same kind of letter."}
      ]
    },
    {
      id:"t5u6-cp05",
      lesson:"t5u6-l2",
      level:2,
      q:"An assistant saves a clinic’s office 6 hours a month. Checking takes 3 hours, fixing takes 1 hour, and updating its instructions takes 1 hour. A manager writes, “We save 6 hours.” What should the report say?",
      options:[
        {t:"“We save about 3 hours, because checking is the only real cost.”", why:"Fixing and updating take time too."},
        {t:"“We save about 1 hour after checking, fixing and updating.”", ok:true, why:"Yes. 6 − 3 − 1 − 1 = 1."},
        {t:"“We save 6 hours, and checking is a separate matter.”", why:"The drafts can’t be used without checking."},
        {t:"“We lose 5 hours a month.”", why:"The 5 hours are costs, but the tool also saves 6."}
      ]
    },
    {
      id:"t5u6-cp06",
      lesson:"t5u6-l3",
      level:2,
      q:"A coworker loves AI and wants it to write all condolence cards for your company’s customers. Which reply is best?",
      options:[
        {
          t:"“That’s awful. How could you suggest such a cold thing for people who have just lost someone they love?”",
          why:"The shock is understandable, but the coworker’s good aim is lost."
        },
        {t:"“Great, let’s start today and see if anyone complains.”", why:"Grieving people would be the ones to find the mistakes."},
        {t:"“AI will be banned soon, so there’s no point in planning anything.”", why:"This is an unsupported claim, and it avoids the question."},
        {
          t:"“You want nobody to be forgotten, and I agree. Let’s have it remind us, and we’ll write the cards.”",
          ok:true,
          why:"Yes. It accepts the good point and moves AI to a safer part of the task."
        }
      ]
    },
    {
      id:"t5u6-cp07",
      lesson:"t5u6-l4",
      level:2,
      q:"A housing office says each AI-suggested refusal is “checked by a person.” Which fact would best support that claim?",
      options:[
        {t:"Staff changed 14 of last month’s 90 suggestions and recorded why", ok:true, why:"Yes. Changes with reasons show that somebody is thinking."},
        {t:"Staff approve each suggestion in under ten seconds, so nobody waits", why:"That speed suggests a rubber stamp."},
        {t:"The software company says that its tool is very accurate", why:"This is about the tool, and it comes from the seller."},
        {t:"No applicant has complained so far", why:"Applicants may not know that they can complain, or that software was used."}
      ]
    },
    {
      id:"t5u6-cp08",
      lesson:"t5u6-l5",
      level:2,
      q:"You read: “This AI tutor doubles learning!” Which question matters most?",
      options:[
        {t:"“How many people have downloaded it?”", why:"Downloads don’t measure learning."},
        {t:"“Is the tutor friendly, and does it have a pleasant voice?”", why:"A pleasant voice may help people to continue, but it doesn’t show learning."},
        {t:"“How did the students do later, without the tutor?”", ok:true, why:"Yes. Practice results can rise while learning doesn’t."},
        {t:"“Does it use the newest AI model?”", why:"A newer model doesn’t show that students learn more."}
      ]
    },
    {
      id:"t5u6-cp09",
      lesson:"t5u6-l3",
      level:3,
      q:"Two coworkers disagree about AI notes. One, a fan, says they save an hour a week. The other, a skeptic, says they miss important decisions. What is the best next step?",
      options:[
        {t:"Vote at the next team meeting, and let the majority choose the method", why:"A vote counts opinions. Neither claim would be tested."},
        {
          t:"Let the fan use AI notes and the skeptic write notes by hand, so nobody has to argue",
          why:"The team would have two records, and nobody would know which is right."
        },
        {t:"For three weeks, time the whole job, and let the skeptic check the decisions", ok:true, why:"Yes. It tests both claims and gives each person a part."},
        {t:"Ask the assistant whether its notes are complete", why:"It isn’t an independent judge of its own notes."}
      ]
    },
    {
      id:"t5u6-cp10",
      lesson:"t5u6-l4",
      level:3,
      q:"Suppose a company tests a hiring tool on 200 old applications. It agrees with past managers 97% of the time. The company calls the tool fair. What is missing?",
      options:[
        {t:"A check on whether the past decisions were fair", ok:true, why:"Yes. A tool can agree perfectly with unfair decisions."},
        {t:"A score of 100%, because anything less is unfair", why:"Full agreement with unfair decisions would be worse."},
        {t:"More applications, because 200 are too few to compare anything", why:"More cases would still be compared with the same past decisions."},
        {t:"The opinion of the managers who made the past decisions", why:"They are likely to agree with themselves."}
      ]
    },
    {
      id:"t5u6-cp11",
      lesson:"t5u6-l2",
      level:3,
      q:"A museum’s guide texts are all in one AI app. The price will double. The staff no longer remember how to write the texts, and the app has no export button. Which two problems from this unit does this show?",
      options:[
        {t:"A rubber stamp and a red line", why:"No review or test is described here."},
        {t:"An unfair test and a missing pass bar", why:"These may be true as well, but the story doesn’t say so."},
        {t:"Contestability and automation bias", why:"Nobody is questioning a decision or trusting a suggestion too much here."},
        {t:"Vendor lock-in and deskilling", ok:true, why:"Yes. The files can’t leave easily, and the skill has faded."}
      ]
    },
    {
      id:"t5u6-cp12",
      lesson:"t5u6-l1",
      level:3,
      q:"A tool passes a fair test for writing event posters. Then the office starts using it to answer complaints from residents. What is the most important problem?",
      options:[
        {t:"The poster test should have included many more posters", why:"A longer poster test would still say nothing about complaints."},
        {
          t:"The test covered a different task, with different risks",
          ok:true,
          why:"Yes. A complaint involves a real person and needs its own test and more care."
        },
        {t:"Residents prefer posters to written answers", why:"Nothing supports this, and a complaint needs an answer."},
        {t:"The tool will now forget how to write posters", why:"Using it for a second task doesn’t cause this."}
      ]
    }
  ],
  codex:[
    {
      id:"testing-an-ai-tool",
      title:"Testing an AI tool",
      aka:["fair test", "pass bar", "trial", "pilot", "red line"],
      tags:["ai", "work", "evidence"],
      summary:"How to find out whether an AI tool helps with your own work: a real task, a pass bar set in advance, similar jobs done both ways, a clock and a scorer who can’t see the labels.",
      levels:{
        starter:[
          "A tool can feel fast and still cost you time. The first draft appears in seconds, and it is easy to forget the minutes you spend checking and fixing it. A small test gives you a number to go with the feeling.",
          {
            ol:[
              "Pick one real task that you do often.",
              "Write down what “good enough” means. This is your pass bar.",
              "Do some similar jobs with the tool and some without. Let a coin decide which.",
              "Time everything, until the result is ready to use.",
              "Ask someone to score the results without knowing which is which."
            ]
          },
          "Then decide: use it, limit it or skip it. A cook tastes the soup before serving it to guests, and a test does the same for a tool. Leave private details out of your test jobs.",
          {key:"Set the bar before you look, and count every minute."}
        ],
        builder:[
          "Start with the pass bar. Choose three or four points, such as correct, complete and right for the reader, and give each one 0, 1 or 2. Add one or two red lines: errors that fail a draft even if everything else is excellent. A false promise is a red line for a shop. A wrong dose is one for a clinic.",
          "Use chance to share the jobs. If you choose, you may give the easy ones to the tool without noticing. A coin has no favorite. Keep the facts and the pass bar the same for both ways.",
          "Time the whole job: asking, reading, checking, fixing and sending. If you ask six times to get one good answer, count all six.",
          {
            table:[
              ["Result", "A sensible decision"],
              ["Faster, and the quality is the same or better", "Use it, and keep checking"],
              ["Faster, with a red-line error", "Limit it to a safer part, or stop"],
              ["No faster", "Try a template, or skip it"]
            ]
          },
          "Report red lines separately from the average. “5.5 out of 6, and one draft invented a guarantee” is more useful than “5.5.” Write down the date and the version of the tool, if you can see it, because tools change."
        ],
        pro:[
          "Research shows why impressions aren’t enough. In METR’s 2025 randomized study, 16 experienced open-source developers did 246 tasks in projects they knew well. They expected AI to make them 24% faster, and afterward they believed it had made them about 20% faster. With AI allowed, the tasks took 19% longer. METR warned against applying the result to other people or tasks.",
          "Its 2026 follow-up shows how hard such tests are. Newer results leaned toward a speedup, but the ranges were wide enough to include no change. Many developers no longer wanted to work without AI, and some left out tasks that they didn’t want to do without it. METR thinks AI probably helps developers more now than in early 2025. It called its data very weak evidence of how much, because of this selection.",
          "Small tests have limits. An error that appears once in 50 answers will probably be missed in ten jobs. Treat a passed test as permission to continue with checking, and count errors during normal work.",
          "A test is also valid only for the task, the users and the version you tested. NIST’s Generative AI Profile recommends evaluation before use and regularly afterward. Save your test jobs, and run them again after a major update."
        ]
      },
      related:["hidden-costs-of-ai", "choosing-the-right-tool", "checking-ai-output"],
      read:[{book:"nistgai", where:"Section 2.7 “Human-AI Configuration”"}],
      sources:[
        {
          t:"METR (2025), Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity",
          url:"https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/"
        },
        {t:"METR (February 2026), update on its developer productivity experiment", url:"https://metr.org/blog/2026-02-24-uplift-update/"},
        {t:"NIST (2024), Generative AI Profile, NIST AI 600-1", url:"https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"}
      ],
      checked:"2026-12"
    },
    {
      id:"hidden-costs-of-ai",
      title:"Hidden costs of AI tools",
      aka:["total cost of ownership", "vendor lock-in", "exit plan", "AI energy use"],
      tags:["ai", "work", "money"],
      summary:"What an AI tool costs besides its price: learning, checking, upkeep, readers’ time, dependence on one company, and energy.",
      levels:{
        starter:[
          "The price of a tool is only one line of the bill. You also pay with time: learning it, checking what it writes, fixing mistakes and keeping it up to date. Other people may pay too, for example when they have to read a long AI-written message.",
          "A printer is a good comparison. The machine is cheap, and then you buy ink for years. With AI, the “ink” is mostly your checking time.",
          {
            ex:"Suppose an assistant saves 200 minutes a month in writing. Checking takes 80, rewriting takes 60 and updating takes 20. The real saving is 40 minutes.",
            label:"Example: the real saving"
          },
          "Before you depend on a tool, ask how you would leave it. Can you take your files with you? Can someone still do the task without it?",
          {key:"Real saving = time saved − checking − fixing − upkeep."}
        ],
        builder:[
          "The total cost of ownership is everything you spend on a tool while you use it: price, learning, checking, fixing, upkeep and leaving. Write the list for one normal month. Learning costs are highest at the start, so work out when the savings will cover them.",
          "Vendor lock-in means that leaving has become so hard that you stay. It grows slowly, as files, saved instructions and habits collect in one app. A simple exit plan has four questions:",
          {
            list:[
              "Export: can we take our work with us in a common format?",
              "Copy: do we keep our best instructions outside the app?",
              "Backup: who can do this without the tool?",
              "Delete: what happens to our information after we leave?"
            ]
          },
          "Energy is a cost that you don’t see on the bill. One short text question uses little. Making a video, or giving an AI a long job with many steps, can use hundreds or thousands of times more, according to the International Energy Agency. Choose the lightest tool that does the job."
        ],
        pro:[
          "The UK Department for Business and Trade tested Microsoft 365 Copilot with 1,000 licenses from October to December 2024. Most diary-keepers were satisfied, and people reported time savings in many tasks. But the evaluation found no strong evidence that this led to higher productivity. In a small number of watched tasks, users summarized reports faster and better. In spreadsheet analysis, they were slower and less accurate. The authors note a 32% response rate, self-reported times and no measurements from before the trial.",
          "On energy, the IEA estimated that all data centers used about 485 terawatt-hours of electricity in 2025, 17% more than the year before. Use by AI-focused data centers grew by about 50%. It projects about 950 terawatt-hours in 2030, around 3% of world demand. These figures cover far more than chatbots, and projections can be wrong.",
          "Figures for one question depend on what is counted. Google reported 0.24 watt-hours for a median text prompt in its Gemini app in 2025. It measured this itself, and the figure leaves out training. The IEA has asked companies to publish more data. When you compare figures, check the task, the boundary (what is included), the date and who measured."
        ]
      },
      related:["testing-an-ai-tool", "choosing-the-right-tool", "keeping-skills-with-ai"],
      read:[{book:"nistgai", where:"Section 2.5 “Environmental Impacts”"}],
      sources:[
        {
          t:"UK Department for Business and Trade (2025), Evaluation of the M365 Copilot pilot",
          url:"https://assets.publishing.service.gov.uk/media/68adbe409e1cebdd2c96a19d/dbt-microsoft-365-copilot-evaluation.pdf"
        },
        {
          t:"International Energy Agency (2026), Key Questions on Energy and AI",
          url:"https://iea.org/reports/key-questions-on-energy-and-ai/executive-summary"
        },
        {t:"Google researchers (2025), measuring the environmental impact of AI prompts (preprint)", url:"https://arxiv.org/abs/2508.15734"}
      ],
      checked:"2026-12"
    },
    {
      id:"ai-decisions-about-people",
      title:"AI and decisions about people",
      aka:["automated decisions", "human review", "rubber stamp", "contestability", "right to explanation"],
      tags:["ai", "fairness", "work"],
      summary:"What a fair process needs when software helps to decide about a job, a grant, a home or a grade: tell, explain, review and correct.",
      levels:{
        starter:[
          "Some decisions change a person’s life: a job, a home, a grade, a loan. If software helps to make them, extra care is needed, because it can repeat unfair patterns from the past.",
          "Four duties keep the process fair:",
          {
            list:[
              "**Tell** people that software was used.",
              "**Explain** the main reason in plain words.",
              "**Review:** a real person looks at the whole case again.",
              "**Correct** mistakes, and look for others like them."
            ]
          },
          "Think of a referee in a sport. Technology can help the referee to see. But the players know the rules, a person makes the call, and there is a way to question it.",
          "If a decision about you seems wrong, ask politely for the reason, and ask for a person to review it.",
          {key:"A secret decision can’t be questioned. Tell people first."}
        ],
        builder:[
          "Ask two questions about any decision: could it seriously affect someone, and would it be hard to undo? If either answer is yes, a person should decide, with real information and enough time.",
          {
            table:[
              ["Rubber stamp", "Real review"],
              ["Sees only a score", "Sees the full case"],
              ["Has seconds", "Has time to think"],
              ["Almost never disagrees", "Changes some suggestions and records why"],
              ["Doesn’t hear from the person", "Lets the person add facts"]
            ]
          },
          "Check what the tool measures. If you ask it to rank applications without criteria, it may reward polished writing, which isn’t the same as need or ability. Write your criteria first, and use software for small tasks, such as checking that a form is complete.",
          "Leave AI out if you couldn’t explain the decision to the person, or if the tool claims to see something that can’t be seen, such as honesty in a face.",
          "To ask for a review of a decision about you, say what happened, ask for the reason, ask whether an automated system was used, give any fact that may have been missed, and name a date for a reply."
        ],
        pro:[
          "Two cases show the range. Reuters reported in 2018 that Amazon had built and closed an experimental resume tool. It was trained on ten years of resumes, most of them from men, and it lowered scores for resumes with the word “women’s.” Amazon said that recruiters never used it to evaluate candidates.",
          "In April 2023, the Amsterdam Court of Appeal ruled on four drivers whose Uber accounts were closed for suspected fraud. For three of them, it found that Uber hadn’t shown that human involvement was much more than a “purely symbolic act.” Under the EU’s GDPR, those drivers were entitled to meaningful information about the automated decisions. For the fourth, Uber had held a personal interview, and the court accepted that this was real involvement. Uber disagreed with the ruling and said that people had reviewed the cases. In October 2023, the Amsterdam District Court ordered it to pay €584,000 for not giving two drivers the required information. In 2026, the Dutch data protection authority fined Uber about €825 million in a separate case. Uber has appealed.",
          "Removing a field such as gender doesn’t guarantee fairness, because other details can be linked to it. Agreement with past decisions isn’t proof of fairness either. Compare results across groups, and look at the errors.",
          "Legal rights differ by country. Article 22 of the GDPR limits decisions based only on automated processing that have legal or similarly serious effects. There are exceptions for some contracts, for consent and for decisions allowed by law. For contracts and consent, the person can still ask for a human, give their view and contest the decision. Check the local rules, and get qualified advice before you design such a system."
        ]
      },
      related:["data-power", "automation-bias-explained", "ai-high-stakes-topics"],
      read:[{book:"ofis", where:"Section 12.3 “Ethics of Artificial Intelligence Development and Machine Learning”"}],
      sources:[
        {
          t:"RNZ, from Reuters (2018), Amazon scraps sexist AI recruiting tool",
          url:"https://www.rnz.co.nz/news/world/368488/amazon-scraps-sexist-ai-recruiting-tool"
        },
        {
          t:"BDK Advokati, Uber judgment: On human involvement in automated decision-making",
          url:"https://bdkadvokati.com/uber-judgment-on-human-involvement-in-automated-decision-making"
        },
        {
          t:"Eurofound, Amsterdam Court of Appeal rules Uber violated data protection rights",
          url:"https://apps.eurofound.europa.eu/platformeconomydb/amsterdam-court-of-appeal-rules-uber-violated-data-protection-rights-110150"
        },
        {
          t:"WageIndicator, court case summary: Uber and drivers, Amsterdam Court of Appeal, April 2023",
          url:"https://wageindicator.org/work/platform-economy/research/court-cases/uber-amsterdam-appeal"
        },
        {
          t:"European Data Protection Board (October 8, 2026), Dutch authority fines Uber for automated decision-making",
          url:"https://edpb.europa.eu/news/dutch-dpa-fines-uber-eur-824-990-000-for-unlawful-automated-decision-making-and-insufficient_en"
        },
        {t:"General Data Protection Regulation (EU) 2016/679, Article 22, as adopted", url:"https://www.legislation.gov.uk/eur/2016/679/article/22/adopted"}
      ],
      checked:"2026-12"
    },
    {
      id:"keeping-skills-with-ai",
      title:"Keeping your skills while using AI",
      aka:["deskilling", "try first", "AI-free practice", "over-reliance"],
      tags:["ai", "learning", "work"],
      summary:"How to use AI and stay able to work without it: choose which skills to protect, try first and ask second, and practice without help from time to time.",
      levels:{
        starter:[
          "If a machine always does something for you, you may slowly lose the skill. This is called deskilling. A path through a field disappears when nobody walks on it, and skills are similar.",
          "You can’t protect everything, so choose. Ask: if the tool were gone on a bad day, who would be hurt? Protect skills that you need for checking, for emergencies or because you love them. Let dull ones go.",
          "When you want to learn or keep a skill, change the order:",
          {ol:["Try alone first.", "Ask for a hint or a check.", "Explain it back in your own words.", "Do it again later without the tool."]},
          {key:"Try first, then ask."}
        ],
        builder:[
          "Help that gives you the answer and help that makes you think have different effects. Ask for less: “Which step is wrong? Don’t correct it.” Form your own opinion before you read a summary.",
          {
            table:[
              ["Choice", "When", "Example"],
              ["Protect", "You need it to check the tool, or in an emergency", "Reading a contract"],
              ["Let go", "Dull work, with errors that are easy to see", "Changing a date format"],
              ["Learn", "The tool creates a new need", "Checking sources"]
            ]
          },
          "Put practice on the calendar, such as one report a week without help. Combine practice with checking: count one shelf yourself and compare it with the app. You keep the skill and test the tool at the same time.",
          "To stay current, spend your effort on habits that change slowly: asking clearly, checking facts, protecting private details and taking responsibility. For news about products, one or two calm sources a month are enough. When a claim sounds amazing, ask: good at what, compared with whom, and who measured it?"
        ],
        pro:[
          "The evidence is growing but still limited. Budzyń and colleagues (2025) studied colonoscopies at four centers in Poland. In examinations without AI, the share in which an adenoma (a kind of growth that can become cancer) was found fell from 28.4% (226 of 795) before AI arrived to 22.4% (145 of 648) after. The 19 doctors were experienced, and the study was observational, with three months on each side, so it can’t show that AI was the cause.",
          "Bastani and colleagues (2025) ran a field experiment with nearly 1,000 high school math students in Turkey. Access to an ordinary GPT-4 chatbot raised practice grades by 48%, but once it was removed, those students did 17% worse than students who never had it. A tutor version with safeguards raised practice grades by 127% and largely removed the later harm.",
          "In aviation, Casner and colleagues (2014) tested 16 airline pilots in a simulator. Hands-on flying skills were mostly intact. Thinking tasks, such as tracking the plane’s position, caused more problems. Skills that nobody can see, such as keeping a picture of the situation in your head, may need the most deliberate practice.",
          "For a team, this suggests three rules: name the skills that are needed when the tool fails, schedule work without the tool, and check performance without it from time to time."
        ]
      },
      related:["testing-an-ai-tool", "automation-bias-explained", "ai-chatbot-accuracy"],
      read:[{book:"nistgai", where:"Section 2.7 “Human-AI Configuration”"}],
      sources:[
        {
          t:"Budzyń and others (2025), Endoscopist deskilling after exposure to artificial intelligence in colonoscopy (The Lancet Gastroenterology & Hepatology)",
          url:"https://wrap.warwick.ac.uk/id/eprint/191005"
        },
        {
          t:"Bastani and others (2025), Generative AI without guardrails can harm learning (PNAS)",
          url:"https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html"
        },
        {
          t:"Casner and others (2014), The retention of manual flying skills in the automated cockpit (Human Factors)",
          url:"https://journals.sagepub.com/doi/10.1177/0018720814535628"
        }
      ],
      checked:"2026-12"
    }
  ],
  terms:[
    {
      id:"fair-test-ai",
      term:"Fair test (of an AI tool)",
      def:"A comparison that gives both ways of working the same chance: similar jobs, the same standard, and all the time counted.",
      codex:"testing-an-ai-tool"
    },
    {id:"ai-pass-bar", term:"Pass bar", def:"A written description of “good enough,” decided before you see any answers.", codex:"testing-an-ai-tool"},
    {
      id:"total-cost-ownership",
      term:"Total cost of ownership",
      def:"Everything you spend on a tool while you use it: the price, and also learning, checking, fixing, upkeep and leaving.",
      codex:"hidden-costs-of-ai"
    },
    {
      id:"vendor-lock-in",
      term:"Vendor lock-in",
      def:"When leaving a company’s product has become so hard or expensive that you stay, even if you would like to change.",
      codex:"hidden-costs-of-ai"
    },
    {
      id:"ai-exit-plan",
      term:"Exit plan",
      def:"A simple plan for leaving a tool: how to take your files, who can do the work without it, and how your information is deleted.",
      codex:"hidden-costs-of-ai"
    },
    {
      id:"conversational-receptiveness",
      term:"Conversational receptiveness",
      def:"Language that shows you are willing to engage with someone’s opposing view, for example by repeating their point before you give yours.",
      codex:"disagreeing-across-cultures"
    },
    {
      id:"contestability",
      term:"Contestability",
      def:"The principle that a person affected by a decision can question it, have it reviewed and get a mistake corrected.",
      codex:"ai-decisions-about-people"
    },
    {id:"deskilling", term:"Deskilling", def:"Losing a skill because a machine or a system now does that work for you.", codex:"keeping-skills-with-ai"},
    {
      id:"ai-free-practice",
      term:"AI-free practice",
      def:"Doing a task without AI help from time to time, so that you keep the skill.",
      codex:"keeping-skills-with-ai"
    }
  ],
  bank:[
    {
      id:"t5u6-q01",
      lesson:"t5u6-l1",
      level:1,
      q:"What is a pass bar in a small test of an AI tool?",
      options:[
        {t:"A written rule for “good enough,” set before you see any answers", ok:true, why:"Yes. Setting it early stops you from lowering it later."},
        {
          t:"The highest score that the tool reached at any point during the whole test",
          why:"That is a result. A pass bar is decided before there are results."
        },
        {t:"The number of people who must like the tool", why:"Being popular isn’t the same as doing the task well."},
        {t:"A limit on how many questions a free account can ask", why:"That is a usage limit, which has nothing to do with quality."}
      ]
    },
    {
      id:"t5u6-q02",
      lesson:"t5u6-l1",
      level:1,
      q:"Why should a coin decide which jobs are done with AI?",
      options:[
        {t:"So the test finishes sooner", why:"A coin doesn’t save time. It makes the comparison fair."},
        {t:"So that the scorer can tell the two groups apart later", why:"The scorer should not be able to tell them apart."},
        {t:"So the easy jobs don’t all go to one side", ok:true, why:"Yes. Chance has no favorite."},
        {
          t:"So the tool gets a mix of topics that it hasn’t seen before",
          why:"The coin shares jobs between two ways of working. It says nothing about what the tool has seen."
        }
      ]
    },
    {
      id:"t5u6-q03",
      lesson:"t5u6-l1",
      level:2,
      q:"You time five reports with AI. You stop the clock when each draft appears, and then spend ten minutes correcting each one. What is wrong with your numbers?",
      options:[
        {t:"They need more decimal places", why:"More precise numbers would still leave out the correcting."},
        {t:"They should count only the time the tool spent producing the text", why:"That would hide even more of your work."},
        {t:"They leave out part of the work", ok:true, why:"Yes. The ten minutes of correcting belong in the total."},
        {t:"Nothing, because every report needs some correcting", why:"Then it should be counted for both ways, so that the totals can be compared."}
      ]
    },
    {
      id:"t5u6-q04",
      lesson:"t5u6-l1",
      level:2,
      q:"A shop owner’s test gives a tool an average of 5.6 out of 6, but one answer gave a customer the wrong delivery address. A wrong address was a red line. What should the owner report?",
      options:[
        {t:"The average and the red-line error, separately", ok:true, why:"Yes. An average can hide one serious mistake, so both belong in the report."},
        {t:"Only the average, because one error in many is normal", why:"The owner decided in advance that this error matters more than an average."},
        {t:"Only the average, with a note that the tool will improve with time", why:"This hides the error, and nothing shows that the tool will improve."},
        {t:"A new pass bar that allows one wrong address", why:"Changing the bar after seeing the results makes the test useless."}
      ]
    },
    {
      id:"t5u6-q05",
      lesson:"t5u6-l1",
      level:3,
      q:"A team compares AI drafts with drafts by a new employee on the employee’s first day. The AI drafts score higher. The manager concludes that AI writes better than the team. What is the main problem?",
      options:[
        {t:"The drafts were scored, and writing can’t be scored fairly", why:"Writing can be scored with clear points. The problem is what was compared."},
        {
          t:"The manager should have asked the AI tool for its own opinion of the drafts",
          why:"A tool’s opinion of its own work is not independent evidence."
        },
        {t:"The new employee should have used AI as well", why:"Then nobody would have worked without it, and there would be nothing to compare."},
        {t:"The comparison isn’t with how the team normally works", ok:true, why:"Yes. A first-day draft doesn’t represent the team’s usual quality."}
      ]
    },
    {
      id:"t5u6-q06",
      lesson:"t5u6-l1",
      level:3,
      q:"You tested a tool in January, and it passed. In June, the company announces a major new version. You still have your ten test jobs. What is the most sensible plan?",
      options:[
        {t:"Trust the new version, because an update improves every task", why:"An update can improve some tasks and make others worse."},
        {t:"Run the ten jobs again with the same pass bar", ok:true, why:"Yes. The same jobs and the same bar show whether anything changed for your task."},
        {t:"Stop using the tool until other people have reviewed it", why:"Reviews may help, but they won’t test your task, and you can check it yourself."},
        {t:"Write ten harder jobs, so the new version has a challenge", why:"Then you couldn’t compare June with January."}
      ]
    },
    {
      id:"t5u6-q07",
      lesson:"t5u6-l2",
      level:1,
      q:"What does “total cost of ownership” mean?",
      options:[
        {t:"Everything you spend on a tool while you use it, in money, time and effort", ok:true, why:"Yes. The price is only one part."},
        {t:"The price of buying a tool for every person in the organization at the same time", why:"That is still only the price."},
        {t:"The amount a company charges when you close your account", why:"That is one possible cost of leaving."},
        {t:"The money you get back when you sell a tool to someone else", why:"That is a resale value."}
      ]
    },
    {
      id:"t5u6-q08",
      lesson:"t5u6-l2",
      level:1,
      q:"Which is the clearest example of vendor lock-in?",
      options:[
        {t:"A shop forgets its password and has to reset it", why:"That is a small problem with an account."},
        {t:"A shop chooses a tool after comparing three", why:"The shop chose freely, and it can choose again."},
        {t:"A shop can’t move its customer records to another app", ok:true, why:"Yes. Leaving has become so costly that the shop stays."},
        {t:"A shop pays a little more for a tool that its staff enjoy using", why:"Paying for quality is a choice. Nothing stops the shop from leaving."}
      ]
    },
    {
      id:"t5u6-q09",
      lesson:"t5u6-l2",
      level:2,
      q:"A tool saves you 90 minutes a week in writing. You spend 50 minutes checking and 15 minutes fixing. What is your real saving?",
      options:[
        {t:"40 minutes", why:"That leaves out the 15 minutes of fixing."},
        {t:"75 minutes", why:"That leaves out the 50 minutes of checking."},
        {t:"25 minutes", ok:true, why:"Yes. 90 − 50 − 15 = 25."},
        {t:"155 minutes", why:"That adds the lost time to the saving. It should be subtracted."}
      ]
    },
    {
      id:"t5u6-q10",
      lesson:"t5u6-l2",
      level:2,
      q:"Which action best protects a small charity from becoming too dependent on one AI app?",
      options:[
        {t:"Keep copies of files and instructions outside the app", ok:true, why:"Yes. Then it can move to another tool, or work without one."},
        {
          t:"Ask the app’s company to promise never to raise its price",
          why:"Few companies would promise that, and the files would still be only in the app."
        },
        {t:"Buy the most expensive plan, because it includes more help", why:"More features can make leaving harder."},
        {t:"Give every volunteer a separate account, so there is always a spare", why:"More accounts in the same app don’t make it easier to leave."}
      ]
    },
    {
      id:"t5u6-q11",
      lesson:"t5u6-l2",
      level:3,
      q:"Suppose a report says: “Staff said the assistant saved them 30 minutes a day, so the office gained 30 minutes of output per person.” What is the best criticism?",
      options:[
        {t:"Thirty minutes is too short to make any real difference in an office", why:"It could matter a lot. The problem is the missing evidence."},
        {t:"Reports about time should never use numbers", why:"Numbers are useful when we know how they were collected."},
        {t:"The staff were probably not telling the truth", why:"They may be sincere and still wrong, as the developers in Lesson 1 were."},
        {
          t:"The time is self-reported, and nobody showed what the saved time produced",
          ok:true,
          why:"Yes. A feeling of saved time isn’t a measure of finished work."
        }
      ]
    },
    {
      id:"t5u6-q12",
      lesson:"t5u6-l2",
      level:3,
      q:"You want to cut the energy your team uses for AI. The team asks 60 short text questions a week and makes 40 test videos for a small web page. What should you look at first?",
      options:[
        {t:"The text questions, because there are more of them", why:"The number is higher, but each one uses far less energy."},
        {t:"The videos", ok:true, why:"Yes. Video can use hundreds or thousands of times more energy than a short text answer."},
        {t:"The length of the emails that the team writes by hand", why:"Typing an email uses very little energy next to 40 AI videos."},
        {t:"Nothing, because one person’s team can’t change global figures", why:"Your team can still avoid waste, and the biggest use is easy to find."}
      ]
    },
    {
      id:"t5u6-q13",
      lesson:"t5u6-l3",
      level:1,
      q:"In the study by Yeomans, Minson and colleagues, what is conversational receptiveness?",
      options:[
        {t:"Language that shows you are willing to engage with an opposing view", ok:true, why:"Yes. You can use it and still disagree."},
        {t:"The habit of agreeing with everyone, so that no argument can begin", why:"Receptive people still disagree. They show that they listened first."},
        {t:"Speaking as little as possible in a meeting", why:"Silence doesn’t show that you understood."},
        {t:"The ability to change another person’s opinion quickly", why:"It may help with persuasion, but it describes how you talk, not whether you win."}
      ]
    },
    {
      id:"t5u6-q14",
      lesson:"t5u6-l3",
      level:1,
      q:"What does the first step, “AI drafts, a person sends,” protect against?",
      options:[
        {t:"The cost of paying for an AI tool that nobody uses", why:"The step says nothing about price."},
        {t:"Customers who write too many messages", why:"The number of messages stays the same."},
        {t:"Mistakes that reach a customer before anyone sees them", ok:true, why:"Yes. A person reads each message first."},
        {t:"Staff who prefer to write their own replies", why:"They can still write their own. The step is about reading before sending."}
      ]
    },
    {
      id:"t5u6-q15",
      lesson:"t5u6-l3",
      level:2,
      q:"A coworker says, “AI notes are useless. They got my name wrong twice.” Which reply uses the lesson’s advice best?",
      options:[
        {t:"“Nobody else has complained about the notes, so it can’t be that bad.”", why:"This dismisses a real error."},
        {t:"“You should try speaking more clearly in meetings, so that the tool can hear your name.”", why:"This blames the coworker for the tool’s mistake."},
        {
          t:"“Twice is annoying. Would it help if you checked the names before we share the notes?”",
          ok:true,
          why:"Yes. It accepts the complaint and offers one small step."
        },
        {t:"“Fine, then we’ll stop taking notes completely.”", why:"This jumps to an extreme and solves nothing."}
      ]
    },
    {
      id:"t5u6-q16",
      lesson:"t5u6-l3",
      level:2,
      q:"Which plan for a trial is the most useful?",
      options:[
        {
          t:"Draft replies about parking for two weeks, count the corrections, and stop after any wrong price",
          ok:true,
          why:"Yes. It has a task, an end date, a count and a reason to stop."
        },
        {
          t:"Use AI for as many things as possible for a while and see how everybody feels about it",
          why:"There is no clear task, no end date and nothing to count."
        },
        {t:"Let the most enthusiastic person try it privately and report whether it’s good", why:"One enthusiast’s impression isn’t a fair test."},
        {t:"Buy it for a year, then review it", why:"A year is a long commitment before any evidence."}
      ]
    },
    {
      id:"t5u6-q17",
      lesson:"t5u6-l3",
      level:3,
      q:"A manager announces a “trial” of an AI phone system and, on the same day, cancels the contracts of the people who answer the phones. What is the strongest objection?",
      options:[
        {t:"Trials should always last at least one year", why:"No fixed length fits every trial."},
        {t:"Phone systems can’t use AI at all", why:"Some do. The problem is the order of the decisions."},
        {t:"The staff should have been asked to praise the new system first", why:"They should be heard, but praise isn’t the goal."},
        {t:"If the trial fails, there is no way back", ok:true, why:"Yes. A real trial keeps the old way available until the results are known."}
      ]
    },
    {
      id:"t5u6-q18",
      lesson:"t5u6-l3",
      level:3,
      q:"A coworker who doubts AI asks: “What result would make you give up this plan?” The manager, who loves AI, can’t answer. What does this show?",
      options:[
        {t:"The question is unfair, because plans should be positive", why:"It is one of the most useful questions about any plan."},
        {t:"The manager hasn’t really planned a test", ok:true, why:"Yes. A test needs a result that could count against the idea."},
        {t:"The tool can’t fail, so the question has no answer", why:"Any tool can fail at some task."},
        {t:"They should ask the AI tool to settle the disagreement", why:"A tool can’t decide what risk the team should accept."}
      ]
    },
    {
      id:"t5u6-q19",
      lesson:"t5u6-l4",
      level:1,
      q:"What does contestability mean?",
      options:[
        {
          t:"A person affected by a decision can question it and get a real answer",
          ok:true,
          why:"Yes. It needs information, a review and the chance of a correction."
        },
        {t:"Two companies compete to sell the same tool", why:"That is competition between businesses."},
        {t:"A tool’s answers are different each time you ask it the same question", why:"That describes variation in the output."},
        {t:"Staff may argue about which AI tool to buy", why:"They may, but the word is about people affected by a decision."}
      ]
    },
    {
      id:"t5u6-q20",
      lesson:"t5u6-l4",
      level:1,
      q:"Which is a sign of a rubber stamp?",
      options:[
        {t:"The reviewer sometimes asks for more documents", why:"That suggests a careful look."},
        {t:"The reviewer writes down the reasons for each change", why:"A record like this belongs to a real review."},
        {t:"The reviewer has never disagreed with the tool", ok:true, why:"Yes. Over many cases, a real review almost always changes something."},
        {t:"The reviewer telephones people when a form is unclear", why:"Hearing from the person is part of a real review."}
      ]
    },
    {
      id:"t5u6-q21",
      lesson:"t5u6-l4",
      level:2,
      q:"A sports club uses a tool to choose which children get free places. Which message to parents best fits the duties to tell and explain?",
      options:[
        {
          t:"“Our advanced system has carefully compared all the children and selected the best candidates for this season.”",
          why:"It mentions a system but gives no reason, and it judges the children."
        },
        {t:"“We’re sorry. We can’t discuss individual decisions.”", why:"This refuses to explain."},
        {
          t:"“Software helped us sort the forms. Your form had no birth date, so we couldn’t check the age rule.”",
          ok:true,
          why:"Yes. It says that software was used and gives the main reason."
        },
        {t:"“You were not selected. Good luck!”", why:"It is short and friendly, but it says nothing about how or why."}
      ]
    },
    {
      id:"t5u6-q22",
      lesson:"t5u6-l4",
      level:2,
      q:"You must check 300 AI-suggested refusals in one hour. What should you tell your manager?",
      options:[
        {
          t:"“I can’t review these fairly at this speed. I need more time or fewer cases.”",
          ok:true,
          why:"Yes. That is 12 seconds per case, which is too short to be a real review."
        },
        {t:"“I’ll approve them all, because the tool has seen more cases than I have.”", why:"The tool’s suggestions are what you were asked to check."},
        {t:"“I’ll check the first ten and approve the others if those look right.”", why:"The other 290 people would get no review."},
        {t:"“I’ll refuse to use the tool for anything from now on.”", why:"The tool may be useful elsewhere. The problem is the time for review."}
      ]
    },
    {
      id:"t5u6-q23",
      lesson:"t5u6-l4",
      level:3,
      q:"A company removes names and gender from resumes before a tool scores them. Women still receive lower scores. What is the most likely explanation?",
      options:[
        {t:"The tool must have found the names somewhere else", why:"No secret source is needed. The remaining details are enough."},
        {t:"The scores must be fair now, because the names are gone", why:"Removing names doesn’t remove every pattern from past decisions."},
        {
          t:"The women in this group must have been less qualified",
          why:"The result needs checking. A score from an unproven tool isn’t evidence of ability."
        },
        {
          t:"Other details, such as clubs or career breaks, point to the same information",
          ok:true,
          why:"Yes. A pattern can return through details that are linked to gender."
        }
      ]
    },
    {
      id:"t5u6-q24",
      lesson:"t5u6-l4",
      level:3,
      q:"A school’s software marks an essay as “92% AI.” The student denies using AI. What is the fairest next step?",
      options:[
        {t:"Fail the essay, because 92% is close to complete certainty", why:"The number is an estimate by a program that makes mistakes."},
        {t:"Talk with the student, and look at drafts and notes", ok:true, why:"Yes. The score isn’t proof, and the student must be heard."},
        {t:"Run the essay through the same software again", why:"The same program can repeat the same error."},
        {t:"Ask a chatbot whether it wrote the essay", why:"Its answer would not be reliable evidence."}
      ]
    },
    {
      id:"t5u6-q25",
      lesson:"t5u6-l5",
      level:1,
      q:"What does “deskilling” mean?",
      options:[
        {t:"Losing a skill because a machine now does that work", ok:true, why:"Yes. The skill fades when you stop using it."},
        {t:"Choosing not to learn a skill that you never needed", why:"That is a choice about learning. Nothing has been lost."},
        {t:"Moving to a job that needs fewer qualifications", why:"That is a change of job."},
        {t:"Teaching a machine to copy a human skill step by step", why:"That is about the machine. Deskilling happens to people."}
      ]
    },
    {
      id:"t5u6-q26",
      lesson:"t5u6-l5",
      level:1,
      q:"Which of these changes slowly, so that learning it well is a good use of your effort?",
      options:[
        {t:"The names of this month’s newest tools", why:"Names change all the time."},
        {t:"The position of the buttons in one app", why:"The next update may move them."},
        {t:"Checking facts against a source", ok:true, why:"Yes. This habit works with every tool."},
        {t:"The limits of one company’s free plan", why:"Companies can change these at any time."}
      ]
    },
    {
      id:"t5u6-q27",
      lesson:"t5u6-l5",
      level:2,
      q:"You are learning to write reports. Which request keeps the most practice for you?",
      options:[
        {t:"“Write the report, and I’ll read it carefully to learn from it.”", why:"Reading a finished report is much less practice than writing one."},
        {t:"“Rewrite my draft in a professional style, and explain each change to me.”", why:"The explanations may help, but the tool does the rewriting."},
        {
          t:"“Tell me which paragraph is hardest to follow, and don’t rewrite it.”",
          ok:true,
          why:"Yes. You get useful information and still do the writing."
        },
        {t:"“Give me three finished versions, so that I can choose the best one.”", why:"Choosing is useful, but you don’t practice writing."}
      ]
    },
    {
      id:"t5u6-q28",
      lesson:"t5u6-l5",
      level:2,
      q:"You manage a warehouse. An app now counts the stock. Which habit helps you most to notice when the app is wrong?",
      options:[
        {t:"Counting one shelf a week yourself", ok:true, why:"Yes. You keep the skill and test the app at the same time."},
        {t:"Reading the app’s own accuracy report every morning", why:"The app can’t report errors that it hasn’t noticed."},
        {t:"Asking the app twice and comparing the two answers", why:"The same error can appear in both."},
        {t:"Waiting for customers to report missing items", why:"By then, the mistake has already caused trouble."}
      ]
    },
    {
      id:"t5u6-q29",
      lesson:"t5u6-l5",
      level:3,
      q:"Suppose a newspaper writes: “AI makes doctors worse, study proves.” It means the Polish study. What is the best correction?",
      options:[
        {t:"“The study was wrong, because AI always improves medical examinations.”", why:"The study’s result stands, and “always” has no support."},
        {
          t:"“The study is useless, because it looked at only 1,443 patients.”",
          why:"That is a fair number. The main limit is the way the groups were compared."
        },
        {t:"“AI makes doctors worse, but only doctors in Poland.”", why:"This still claims a proven cause, and it adds a claim about one country."},
        {t:"“One study found a drop after AI arrived, but it can’t show that AI caused it.”", ok:true, why:"Yes. It keeps the finding and adds the limit."}
      ]
    },
    {
      id:"t5u6-q30",
      lesson:"t5u6-l5",
      level:3,
      q:"You have used an AI translator for your emails in French for a year. Your French has become weaker, and now you can’t tell whether a translation is right. What is the most serious risk?",
      options:[
        {t:"You will spend more time on each email than you did before", why:"You may even be faster. The risk is what you can’t see."},
        {t:"You can no longer check the tool’s work", ok:true, why:"Yes. When the skill fades, the ability to check goes with it."},
        {t:"Your readers will be sorry that you don’t write by hand", why:"The issue is mistakes that nobody notices."},
        {
          t:"The translator will get worse, because you no longer correct it",
          why:"The tool’s quality doesn’t depend on your corrections. Your own checking does."
        }
      ]
    }
  ]
});
