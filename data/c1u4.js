/* Teaching and Making a Course · Unit 4 · Exercises and Fair Tests */
ICA.addUnit({
 "id": "c1u4",
 "track": "c1",
 "n": 4,
 "title": "Exercises and Fair Tests",
 "icon": "📝",
 "blurb": "Practice that helps people learn, and tests that tell the truth. Write a good question, answer a wrong answer well, grade a project fairly, and plan for a world with AI tools in it.",
 "goals": [
  "Decide whether a task is practice or a test, and design it for that job",
  "Write a multiple-choice question that only knowledge can answer",
  "Write replies to wrong answers that help with the next try",
  "Build a short rubric, and grade a pile of work in a fair way",
  "Choose when to watch people work and when to let them use any tool",
  "Find and repair the weak questions in a quiz"
 ],
 "read": [],
 "lessons": [
  {
   "id": "c1u4-l1",
   "read": [{"book":"carpteach", "where":"Chapter 2, section 2.7 “Designing Exercises”", "note":"Practice and tests under their technical names: formative and summative assessment. It also shows how to choose a type of exercise."}],
   "title": "Practice or test? Two jobs, two designs",
   "minutes": 50,
   "goals": [
    "Say which job a task has: helping people learn, or finding out what they can do",
    "Name what else a test might be measuring by accident",
    "Set a pass mark that protects the points that matter most",
    "Plan practice for a big group without a pile of papers"
   ],
   "hook": {
    "q": "New staff at a clinic take a quiz with 20 questions. The pass mark is 80%. Someone gets 17 right, which is 85%. All three wrong answers are about allergies. Is this person ready?",
    "options": [
     "Yes, 85% is above the pass mark",
     "No, 85% is too low for a clinic",
     "The score alone can’t tell you"
    ],
    "answer": 2,
    "reveal": "**The score alone can’t tell you.** Seventeen right answers can’t make up for three wrong ones, if those three protect people. The total hides which questions were missed. In this lesson, you’ll see how to design a test so that this can’t happen."
   },
   "learn": [
    {
     "h": "Two Saturdays with bread dough",
     "body": [
      {
       "lead": "The baker puts three bowls on the table. “Press each one with a finger. Which dough is ready for the oven?”"
      },
      "People press. Some choose the wrong bowl, and there’s laughter. “Press it again,” says the baker. “Look how it springs back. What does that tell you?” Nobody writes down a grade.",
      "A month later, there’s another table and another question. Two people from the group want to sell bread at the street market, and the baker has to say whether they can work alone. Now each of them bakes a loaf from start to finish. The baker watches, and helps nobody.",
      "Both times, someone asked a question and looked at the answer. But the first was [[teach-practice-or-test|practice]] and the second was a test. If you mix up the two, you get practice that frightens people and tests that tell you nothing."
     ]
    },
    {
     "h": "What changes when the job changes",
     "body": [
      "Practice helps people learn. A test finds out what they can do now, because somebody has to make a decision. Almost every design choice follows from that.",
      {
       "table": [
        [
         "Design choice",
         "Practice",
         "Test"
        ],
        [
         "Mistakes",
         "Welcome. They show what to work on.",
         "They count."
        ],
        [
         "Help",
         "Hints, notes, a neighbor",
         "Only what the real situation would allow"
        ],
        [
         "Feedback",
         "Soon, with a reason and another try",
         "After everyone has finished, and still with reasons"
        ],
        [
         "How often",
         "Often and small",
         "Seldom, and announced"
        ],
        [
         "The same question again",
         "Yes, please",
         "No. Use a new version."
        ],
        [
         "Who sees the result",
         "The person who did it, and you",
         "Also the people who need it for the decision"
        ]
       ]
      },
      "People also say **[[teach-low-stakes|low-stakes]]** and *high-stakes*. The stakes are what someone can win or lose: a place at a school, a job, a license, or only five minutes of pride. The higher the stakes, the more care the test needs.",
      "A test can also teach. A review from 2021 combined more than 200 studies of quizzes in real classes, and found that quizzes helped people learn, on average. The unit *Making It Stick* explains why, and {{study-practice-test}} shows the learner’s side. You can have that benefit without any grade at all."
     ]
    },
    {
     "h": "What a grade does to practice",
     "body": [
      "So why not simply grade everything, so that people take it seriously? Because a grade changes what people pay attention to.",
      "In a study from 1986, Ruth Butler and Mordecai Nisan compared three kinds of response to students’ work: a comment about the task, a grade, or nothing at all. After comments, students stayed interested. After grades, their interest fell, and it fell after silence, too. In 1988, Butler reported a second study, with pupils in grades 5 and 6 in Israel. Comments did better than grades again.",
      "Is that only one team’s result? In 2021, Alison Koenka and five colleagues combined the research from elementary and secondary schools, and the pattern held. Students who got grades did less well, and felt less motivated, than students who got comments. When the choice was a grade or no feedback at all, the picture was mixed: grades helped results, but hurt motivation.",
      "Many teachers have to give grades, and there’s nothing wrong with that. But you can choose *when*. Let people try, make mistakes, get a comment and try again, and grade something later."
     ]
    },
    {
     "h": "Does it measure what you think it measures?",
     "body": [
      "A test is **[[teach-valid-test|valid]]** for a purpose if the result really supports the decision you want to make. That sounds obvious, but it goes wrong easily.",
      {
       "fig": "<svg viewBox=\"0 0 340 250\"><text x=\"170\" y=\"20\" text-anchor=\"middle\">What can be inside one score</text>\n<rect class=\"d-sage\" x=\"20\" y=\"34\" width=\"118\" height=\"180\" rx=\"6\" stroke-width=\"2\"/><text x=\"79\" y=\"112\" text-anchor=\"middle\">the skill you</text><text x=\"79\" y=\"130\" text-anchor=\"middle\">meant to test</text>\n<rect class=\"d-gold\" x=\"160\" y=\"34\" width=\"160\" height=\"38\" rx=\"6\"/><text class=\"s\" x=\"240\" y=\"58\" text-anchor=\"middle\">reading long questions</text>\n<rect class=\"d-gold\" x=\"160\" y=\"81\" width=\"160\" height=\"38\" rx=\"6\"/><text class=\"s\" x=\"240\" y=\"105\" text-anchor=\"middle\">working fast</text>\n<rect class=\"d-gold\" x=\"160\" y=\"128\" width=\"160\" height=\"38\" rx=\"6\"/><text class=\"s\" x=\"240\" y=\"152\" text-anchor=\"middle\">knowing this kind of test</text>\n<rect class=\"d-gold\" x=\"160\" y=\"175\" width=\"160\" height=\"38\" rx=\"6\"/><text class=\"s\" x=\"240\" y=\"199\" text-anchor=\"middle\">a lucky guess</text>\n<path class=\"d-ink\" d=\"M20 222 H320\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"241\" text-anchor=\"middle\">A sketch, not measured data</text></svg>",
       "alt": "A box for the skill that you meant to test, and next to it four smaller boxes for things that can also change the score: reading long questions, working fast, knowing this kind of test, and a lucky guess. A sketch, not measured data.",
       "cap": "The yellow boxes get into the score unless you keep them out."
      },
      "In 2001, Jamal Abedi and Carol Lord reported on 1,174 grade 8 students in the United States. The students solved math problems, some with their original wording and some with simpler wording. With the simpler wording, scores were slightly higher. Some groups gained more, among them students who were still learning English. The difference was small, but part of the first score had been *reading*.",
      "So look at each demand in your test, and ask: **is this part of the skill?** For a nurse who has to read labels quickly, speed and reading belong in the test. For the bread group, neither does. A newcomer who bakes a perfect loaf shouldn’t fail because of the words *spring back*.",
      "The same question helps with fairness. Extra time, large print, or a test in another language doesn’t lower the level, as long as speed, eyesight or that language isn’t what you’re testing. {{study-adjustment}} shows such changes from the learner’s side."
     ]
    },
    {
     "h": "How good is good enough?",
     "body": [
      "A pass mark of 80% feels official. It’s a habit. No law of learning says that 80% means *ready*. Two questions help more than a round number:",
      {
       "list": [
        "What could happen if someone passes who isn’t ready?",
        "What does it cost someone to fail who *is* ready?"
       ]
      },
      "Then look for the points that can’t be made up elsewhere. Our nurse, who trains new staff between shifts, could mark four **[[teach-must-pass|must-pass]]** points: checks who the patient is, asks about allergies, cleans hands, asks for help when unsure. All four have to be right, whatever the total is. The other points can have an ordinary pass mark. (In a real clinic, official rules come first.)",
      "And plan what happens after a *not yet*: more practice, a date, and a second try with new questions. A test without a second try mostly measures how someone did on one day."
     ]
    },
    {
     "h": "Practice for seventy people, without seventy papers",
     "body": [
      "Practice doesn’t have to be written, and you don’t have to check it all. With a large group and little time, try these:",
      {
       "list": [
        "**Answer cards or fingers.** Everybody shows A, B or C at the same moment, and you see the whole room.",
        "**Small boards.** A slate, or paper in a plastic sleeve with a pen that wipes off. Everybody writes, everybody lifts.",
        "**Pairs with a key.** One person answers, and the other checks with an answer sheet. Then they change roles.",
        "**Five from the pile.** Read five papers, find the most common mistake, and begin tomorrow with that."
       ]
      },
      "What research says about answer cards, how long to wait, and what to ask: all of that is in Unit 3, *Questions that make everybody think*."
     ]
    },
    {
     "h": "Your turn: one skill, two designs",
     "body": [
      "The language volunteer has an evening group of newcomers. The goal for this month: *ask for directions in the street, and follow the answer.* Design two things. **A:** a practice task for Tuesday. **B:** a short check at the end of the month, which decides who moves to the next group.",
      "For each one, write four lines: what people do, what help they have, what happens with a mistake, and who sees the result.",
      {
       "h": "Check Your turn"
      },
      {
       "ex": "A, practice. In pairs, with a simple map. One asks the way, the other explains, and then they change. Help: a list of phrases on the wall. A mistake: the partner asks, “Left or right?”, and they go again. Only the pair knows how it went.\n\nB, check. Each person asks me the way to one place on a new map, and draws the route. No list on the wall. A person may say “Again, please”, because you can say that in a real street. I write down: did they get there? They and I see the result, and next week I explain it to each person.",
       "label": "One way to do it"
      },
      "Compare the help in your two designs. Is it different? And does B test speaking and listening, or does it test drawing a neat map? If you graded the drawing, your test measured something extra."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "Easy to think",
         "What helps instead"
        ],
        [
         "“If it isn’t graded, nobody will do it.”",
         "Make it short, use it at once in the lesson, and say what it’s for."
        ],
        [
         "“A hard test is a good test.”",
         "A test can be hard for the wrong reasons, such as tiny print or long sentences."
        ],
        [
         "“A surprise test shows who really studied.”",
         "It also shows who slept badly. If a decision depends on it, announce it."
        ],
        [
         "“Fair means the same for everybody.”",
         "The *skill* should be the same. The way to show it may differ."
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**In a music lesson:** the teacher hums the line for you and lets you start again. At the audition, nobody hums.",
        "**In a language app:** you can try again as often as you like, and nobody signs a certificate for it.",
        "**In a kitchen:** “Taste this. What’s missing?” is practice. Cooking for the inspector is a test."
       ]
      },
      {
       "key": "Decide on the job first. Practice needs help, feedback and another try. A test needs a clear purpose, fair conditions, and must-pass points where a mistake could hurt someone."
      },
      "There’s a short version in {{teach-practice-or-test}}. The next lesson takes the most common kind of question in the world, and shows how to write a good one.",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "teach-practice-or-test",
        "teach-low-stakes",
        "teach-valid-test",
        "teach-must-pass"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "c1u4-l1-x1",
     "after": 1,
     "type": "sort",
     "q": "Is each design choice for practice or for a test?",
     "buckets": [
      "Practice",
      "Test"
     ],
     "items": [
      {
       "t": "A hint appears after the first wrong answer",
       "b": 0,
       "why": "When people are still learning, it’s fine to help them during the task."
      },
      {
       "t": "Everyone gets a new version for the second try",
       "b": 1,
       "why": "A decision depends on the result, so people need new questions. If the questions were the same, they could just remember them."
      },
      {
       "t": "The same five questions come back tomorrow and next week",
       "b": 0,
       "why": "People remember things better when they come back to a question."
      },
      {
       "t": "The conditions are the same for everyone, apart from agreed adjustments",
       "b": 1,
       "why": "A decision is only fair if everyone could show the skill under fair conditions."
      },
      {
       "t": "Neighbors compare answers and argue about them",
       "b": 0,
       "why": "People learn a lot when they argue about an answer."
      },
      {
       "t": "The result decides who may work alone",
       "b": 1,
       "why": "If the result decides something about a person, it’s a test."
      }
     ]
    },
    {
     "id": "c1u4-l1-x2",
     "after": 3,
     "type": "match",
     "q": "Each test measures something extra by accident. What is it?",
     "pairs": [
      [
       "A baking test in which people write an essay about dough",
       "Writing",
       "Somebody can bake well and still write slowly."
      ],
      [
       "Forty sums in five minutes, for people who will do the accounts with no hurry",
       "Speed",
       "On the job, people will have enough time, so the test shouldn’t be about speed."
      ],
      [
       "A first-aid test with sentences of forty words",
       "Reading",
       "People may know a lot about first aid and still get lost in the long sentences."
      ],
      [
       "A quiz on a phone for people who have never used one",
       "Using the device",
       "Let people try the phone first, or use paper."
      ]
     ]
    },
    {
     "id": "c1u4-l1-x3",
     "after": 4,
     "type": "number",
     "q": "A safety test has 25 questions, and the pass mark is 80%. Five of the questions are about safety that protects lives. How many of those five can a person get wrong and still pass?",
     "answer": 5,
     "tol": 0.1,
     "unit": "questions",
     "why": "80% of 25 is 20, so a person can get 5 questions wrong. All five can be the ones that protect lives, so these points need their own rule: every one of them has to be right.",
     "wrongs": [
      {
       "v": 1,
       "tol": 0.1,
       "why": "You worked out 80% of the five safety questions. The pass mark is for the whole test, not for each part."
      },
      {
       "v": 0,
       "tol": 0.1,
       "why": "It *should* be like that, but an ordinary pass mark doesn’t protect those questions. Work out 80% of 25 first."
      },
      {
       "v": 20,
       "tol": 0.1,
       "why": "A person needs 20 right answers to pass. The question asks how many can be wrong."
      }
     ]
    },
    {
     "id": "c1u4-l1-x4",
     "after": 2,
     "type": "mcq",
     "q": "A trainer gives a grade for every practice task. After two weeks, people choose only easy tasks. Which change fits best with the research in this lesson?",
     "options": [
      {
       "t": "Comment on practice, and grade a later task",
       "ok": true,
       "why": "People still get feedback, and the grade comes later, when they’re ready."
      },
      {
       "t": "Take away all feedback, so that nobody feels judged",
       "why": "If people don’t get any feedback, they don’t know what to work on."
      },
      {
       "t": "Make the grades stricter, so that easy tasks bring fewer points",
       "why": "People would still work for the points."
      },
      {
       "t": "Keep the grades, and announce the best three people each week",
       "why": "People would think even more about their rank, and less about the work."
      }
     ]
    },
    {
     "id": "c1u4-l1-x5",
     "after": 5,
     "type": "spot",
     "q": "This message invites people to a *practice* quiz. Tap the parts that belong to a test and don’t fit.",
     "ask": "doesn’t fit practice",
     "parts": [
      {
       "t": "On Thursday we’ll do a short quiz about the machine.",
       "flag": false,
       "why": "A short quiz is good for practice."
      },
      " ",
      {
       "t": "You have one try.",
       "flag": true,
       "why": "In practice, people learn the most from the second try."
      },
      " ",
      {
       "t": "You may look at your notes if you’re stuck.",
       "flag": false,
       "why": "People may use help in practice. It’s even better if they try without it first."
      },
      " ",
      {
       "t": "Results will go to your manager.",
       "flag": true,
       "why": "Now something depends on the result, so people will hide what they don’t know."
      },
      " ",
      {
       "t": "We’ll go through each answer together.",
       "flag": false,
       "why": "In practice, people learn from talking about the answers."
      },
      " ",
      {
       "t": "I won’t tell you which answers were wrong.",
       "flag": true,
       "why": "If people don’t know what was wrong, they can’t improve. Even after a test, they should get reasons."
      }
     ]
    },
    {
     "id": "c1u4-l1-x6",
     "after": 4,
     "type": "order",
     "q": "Put these steps for planning a test in a sensible order.",
     "items": [
      {
       "t": "Name the decision that depends on the result",
       "why": "If you don’t have to make a decision, you may not need a test at all."
      },
      {
       "t": "List what a person must be able to do for that decision",
       "why": "The decision tells you what people must be able to do, and you’ll make the tasks from this list."
      },
      {
       "t": "Choose tasks that show those things, and little else",
       "why": "Now that you have tasks, check if they also measure extras such as reading or speed."
      },
      {
       "t": "Set the pass mark and the must-pass points",
       "why": "You need the tasks before you can say how many of them must be right."
      },
      {
       "t": "Tell people what the test will be like",
       "why": "You can describe the test only when you’ve planned everything. Then there won’t be any surprises for people."
      }
     ]
    },
    {
     "id": "c1u4-l1-x7",
     "after": 7,
     "type": "explain",
     "q": "A colleague says, “I give a surprise test every Monday and it counts. It keeps them awake.” Answer in three or four friendly sentences.",
     "size": "3–4 sentences",
     "model": "I like that they come back to the material every week, because regular quizzes can help people learn. But when it counts and comes as a surprise, it also measures who had a bad weekend. What if you kept the Monday quiz, went through the answers right away, and didn’t count it? Then you could announce one test at the end of the month.",
     "points": [
      "Keeps what’s good: regular questions",
      "Explains a problem with the surprise or with the grade",
      "Offers a change that the colleague can try"
     ]
    }
   ],
   "apply": {
    "intro": "Look at one task that already exists. No class? Use a quiz from a book, an app or a course that you once took.",
    "tasks": [
     {
      "t": "Name the job, then check the design",
      "how": [
       "Choose one exercise, quiz or test.",
       "Write down its job: practice or test. If it’s a test, name the decision.",
       "Go through the rows of the table in this lesson. Mark every row that doesn’t fit the job.",
       "Change one row."
      ],
      "write": "The task: … Its job: … What didn’t fit: … My change: …"
     },
     {
      "t": "Find the hidden extras",
      "how": [
       "Take the same task. Write the one skill that it should show.",
       "List everything else that a person needs in order to do it: reading, speed, a device, money, a quiet room.",
       "Cross out or repair one extra."
      ],
      "write": "The skill: … The extras: … I’ll remove … by …"
     }
    ],
    "proof": "One task with a clear job, and one design choice that you changed for a reason."
   },
   "sources": [
    {
     "t": "Yang and others (2021), Testing (quizzing) boosts classroom learning: A systematic and meta-analytic review, Psychological Bulletin",
     "url": "https://doi.org/10.1037/bul0000309"
    },
    {
     "t": "Butler and Nisan (1986), Effects of no feedback, task-related comments, and grades on intrinsic motivation and performance, Journal of Educational Psychology",
     "url": "https://doi.org/10.1037/0022-0663.78.3.210"
    },
    {
     "t": "Butler (1988), Enhancing and undermining intrinsic motivation: the effects of task-involving and ego-involving evaluation on interest and performance, British Journal of Educational Psychology",
     "url": "https://doi.org/10.1111/j.2044-8279.1988.tb00874.x"
    },
    {
     "t": "Koenka and others (2021), A meta-analysis on the impact of grades and comments on academic motivation and achievement, Educational Psychology",
     "url": "https://doi.org/10.1080/01443410.2019.1659939"
    },
    {
     "t": "Abedi and Lord (2001), The language factor in mathematics tests, Applied Measurement in Education",
     "url": "https://doi.org/10.1207/S15324818AME1403_2"
    },
    {
     "t": "AERA, APA and NCME (2014), Standards for Educational and Psychological Testing",
     "url": "https://www.apa.org/science/programs/testing/standards"
    }
   ]
  },
  {
   "id": "c1u4-l2",
   "read": [{"book":"teachtog", "where":"Chapter 2, section 2.1 “Are People Learning?”", "note":"See how each wrong answer to 37 + 15 shows a different mistake, and what a teacher can do with the results."}],
   "title": "Writing a good multiple-choice question",
   "minutes": 55,
   "goals": [
    "Name the parts of a multiple-choice question",
    "Write a question that people can answer before they see the options",
    "Take wrong options from real mistakes",
    "Find and remove the clues that give an answer away"
   ],
   "hook": {
    "q": "These words mean nothing. Which option would a practiced test-taker choose anyway? *Why does a florn need a pellick?* A: To dorve. B: Because the pellick usually keeps the florn from trasking while it’s still wet. C: It never needs one.",
    "options": [
     "A",
     "B",
     "C"
    ],
    "answer": 1,
    "reveal": "**B.** It’s the longest and the most careful option, with *usually* and a condition. C contains *never*, which is seldom right. Question writers often work hardest on the right answer, and it shows. So someone who knows nothing can collect the point, and your test measures skill in taking tests."
   },
   "learn": [
    {
     "h": "When the question fails, and not the student",
     "body": [
      {
       "lead": "A bad question looks like a small thing. But some questions help to decide who becomes a doctor."
      },
      "In 2005, Steven Downing looked closely at four exams for first- and second-year medical students. In each exam, between about one third and two thirds of the questions broke at least one standard rule of question writing. Then he compared the results. Over the four exams, 53 in every 100 students passed on the sound questions, and 47 on the flawed ones. The gap was usually small, but on one exam it was large. The flaws had made some questions harder for no good reason.",
      "Three years later, Marie Tarrant and James Ware published a study of ten nursing tests at a university in Hong Kong. Nearly half of the questions had a flaw. With those questions in the test, a few more weak students passed, and fewer strong students reached a top score. So the flaws did harm in both ways.",
      "Both studies are about health students and a limited number of tests. But anybody who writes questions can make the same mistakes, and most of them take a minute to repair."
     ]
    },
    {
     "h": "The parts, and their names",
     "body": [
      {
       "fig": "<svg viewBox=\"0 0 340 322\">\n<rect class=\"d-panel\" x=\"8\" y=\"8\" width=\"324\" height=\"306\" rx=\"10\"/>\n<rect class=\"d-lup\" x=\"20\" y=\"34\" width=\"300\" height=\"68\" rx=\"6\"/><text class=\"s\" x=\"24\" y=\"27\">stem: a full question about one situation</text>\n<text x=\"30\" y=\"58\">The dough has rested for an hour in a</text><text x=\"30\" y=\"75\">cold kitchen, and it hasn’t grown.</text><text x=\"30\" y=\"91\">What’s the best first step?</text>\n<text class=\"s\" x=\"24\" y=\"120\">options: alike in kind, length and tone</text>\n<rect class=\"d-gold\" x=\"20\" y=\"128\" width=\"300\" height=\"40\" rx=\"6\"/><text x=\"30\" y=\"145\">A  Add more yeast, and knead again</text><text class=\"s\" x=\"48\" y=\"161\">distractor: “no growth means no yeast”</text>\n<rect class=\"d-sage\" x=\"20\" y=\"176\" width=\"300\" height=\"40\" rx=\"6\" stroke-width=\"2\"/><text x=\"30\" y=\"193\">B  Move it to a warmer place, and wait</text><text class=\"s\" x=\"48\" y=\"209\">key: yeast works slowly in the cold</text>\n<rect class=\"d-gold\" x=\"20\" y=\"224\" width=\"300\" height=\"40\" rx=\"6\"/><text x=\"30\" y=\"241\">C  Bake it now, before it dries out</text><text class=\"s\" x=\"48\" y=\"257\">distractor: “the oven will do the rest”</text>\n<text class=\"s\" x=\"170\" y=\"287\" text-anchor=\"middle\">Each wrong option is a mistake that</text><text class=\"s\" x=\"170\" y=\"303\" text-anchor=\"middle\">a real beginner could make.</text></svg>",
       "alt": "A multiple-choice question with its parts marked. The stem: The dough has rested for an hour in a cold kitchen, and it hasn’t grown. What’s the best first step? Option A, a distractor: Add more yeast, and knead again. Option B, the key: Move it to a warmer place, and wait. Option C, a distractor: Bake it now, before it dries out.",
       "cap": "The baker’s question. The small print shows what each option is for."
      },
      "The part at the top is the **[[teach-stem|stem]]**. The right option is called the *key*. The wrong ones are **[[teach-distractor|distractors]]**: each one should attract a person who hasn’t understood yet, and nobody else.",
      "Notice that this question doesn’t ask, “What does yeast do?” It gives a small situation and asks for a decision. If your goal is that people can *do* something, ask about a moment when they have to do it."
     ]
    },
    {
     "h": "Five steps",
     "body": [
      {
       "ol": [
        "**Start from the goal.** What should people be able to decide, find or explain? One question, one point.",
        "**Write the stem as a full question,** with everything that’s needed in it.",
        "**Write the key.** Keep it short, and make sure an expert would agree that it’s the best answer.",
        "**Write the distractors** from mistakes that people really make.",
        "**Cover and check.** Hide the options. Can a person who knows the subject answer from the stem alone? If they can’t, the stem isn’t finished."
       ]
      },
      "Step 5 is a quick test of your own stem. *Which of these is true about dough?* fails it, because the answer could be anything. *What happens to dough in a cold kitchen?* passes.",
      "If you ask for the *best* first step, the other options may be possible in some kitchen, somewhere. Add the details that make one answer clearly better: how long, how cold, what the dough looks like."
     ]
    },
    {
     "h": "Where good distractors come from",
     "body": [
      "The hardest part is finding wrong answers that anyone would choose. So don’t make them up at your desk. Borrow them.",
      {
       "list": [
        "Ask the question **without options** to five or ten people. Their wrong answers are your distractors, free of charge.",
        "Write down the mistakes that you see during practice.",
        "Think of the half-truth: a rule that’s right somewhere else.",
        "Remember what *you* believed as a beginner."
       ]
      },
      "How many do you need? In 2005, Michael Rodriguez reviewed 80 years of research, and his answer surprised many teachers. Three options, one key and two distractors, are usually enough. Writers often can’t find a third distractor that works. When Tarrant and two colleagues checked 514 questions with four options, only about half of the wrong options did their job. If your exam rules ask for four, that’s fine. But two believable distractors are better than two believable ones and a joke.",
      "And yes, some people will guess right. With three options, that’s about one time in three for each question. So never decide anything important from two or three questions."
     ]
    },
    {
     "h": "Clues that give the answer away",
     "body": [
      "An **[[teach-answer-clue|answer clue]]** is a detail that points to the key, or away from a distractor, for people who don’t know the subject.",
      {
       "table": [
        [
         "The clue",
         "Why it helps a guesser",
         "The repair"
        ],
        [
         "The key is the longest option",
         "Careful writers add conditions to the truth",
         "Shorten the key, or give all options the same detail"
        ],
        [
         "*Always, never, all*",
         "Few things are always true",
         "Use such words in no option, or only where they’re correct"
        ],
        [
         "A word from the stem comes back in the key",
         "It sounds as if they belong together",
         "Use the word in all options, or in none"
        ],
        [
         "The stem ends in *an*, and only one option starts with a vowel",
         "Grammar answers the question",
         "Put the article into the options"
        ],
        [
         "Two options mean the same",
         "Both can’t be right, so both are out",
         "Replace one of them"
        ],
        [
         "A silly option",
         "Three options become two",
         "Take it out"
        ]
       ]
      },
      "Three more habits cause trouble without giving clues. *Which is NOT…?* is easy to misread, so turn it around where you can. If you must use it, print the NOT in large letters. *All of the above* gives points to a person who knows only two of the facts. And a trick question tells you who notices tricks.",
      "Where do such rules come from? In 2002, Thomas Haladyna and two colleagues went through 27 textbooks and 27 newer studies and reviews, and made a list of 31 guidelines. Some of the rules have been tested in experiments. Others rest on the experience of test writers. So treat them as good practical advice, and use your judgment."
     ]
    },
    {
     "h": "When to leave it out",
     "body": [
      "This kind of question is quick to check, which matters a lot if you teach 70 people. It can test understanding as well as facts. But choosing is different from making. If the goal is to speak, sew, write or comfort a patient, watch people do it.",
      "Read your question aloud once, as a tired person with a small phone would hear it. Are the words short and simple? Good. You’re testing the subject."
     ]
    },
    {
     "h": "Your turn: repair this one",
     "body": [
      "The baker’s helper wrote this question for the practice sheet. Find at least four problems. Then write a better question for the goal *knows when bread is done*.",
      {
       "ex": "Bread:\nA) should never be taken out early.\nB) is done when it’s golden brown and a thermometer in the middle of the loaf shows between 90 and 99 °C (195 and 210 °F).\nC) is an\nD) All of the above.",
       "label": "Practice text: a question to repair"
      },
      {
       "h": "Check Your turn"
      },
      "The stem is one word, so you can’t answer it with the options covered. B is far longer than the rest. A has *never* in it. C isn’t a full option at all. D can’t be right, because C says nothing. And the question isn’t about one point.",
      {
       "ex": "Your plain white loaf is golden brown. A thermometer in the middle shows 75 °C (167 °F). What now?\nA) Bake it a little longer.\nB) Take it out, and let it cool.\nC) Turn the oven up as high as it goes.",
       "label": "One way to do it"
      },
      "The key is A. Inside a done loaf, it’s hotter than that, whatever the crust looks like. B is what people choose who go by color alone. C comes from people who want to save time, and burn the crust. Is your key the longest option? Would a real beginner choose each distractor?"
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "Easy to think",
         "What helps instead"
        ],
        [
         "“Multiple choice is only for facts.”",
         "Give a small situation, and ask for a decision."
        ],
        [
         "“More options make a better question.”",
         "Better *wrong* options do. Two good ones are often enough."
        ],
        [
         "“If many people get it wrong, it’s a good, hard question.”",
         "Perhaps. Or the stem is unclear. Ask two of them what they understood."
        ],
        [
         "“A tricky wording keeps them awake.”",
         "It tests reading under pressure, unless reading is your subject."
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**In a driving theory test:** a picture of a crossing, and the question *What do you do?*",
        "**In a magazine quiz:** the clues are everywhere. Try to win without knowing the subject.",
        "**In a staff survey:** the same skill helps. Clear stems, and options that don’t overlap."
       ]
      },
      {
       "key": "Ask one clear thing, take the wrong options from real mistakes, make all options look alike, and then hide them to test the stem."
      },
      "There’s a short version in {{teach-choice-question}}. A wrong option can do more than catch a mistake. The next lesson shows what to *say* to the person who chose it.",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "teach-choice-question",
        "teach-stem",
        "teach-distractor",
        "teach-answer-clue"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "c1u4-l2-x1",
     "after": 2,
     "type": "match",
     "q": "Match each name with its part in this question: *What cuts a fresh loaf without crushing it? A: a knife with teeth. B: a spoon. C: a smooth, thin knife.*",
     "pairs": [
      [
       "Stem",
       "What cuts a fresh loaf without crushing it?",
       "The stem asks the full question before you see any options."
      ],
      [
       "Key",
       "a knife with teeth",
       "This is the right answer. The teeth cut the bread, so you don’t have to press so much."
      ],
      [
       "Good distractor",
       "a smooth, thin knife",
       "A smooth, thin knife looks sharp and sensible, so a beginner could easily choose it."
      ],
      [
       "Weak distractor",
       "a spoon",
       "Nobody cuts bread with a spoon, so no real beginner would choose it."
      ]
     ]
    },
    {
     "id": "c1u4-l2-x2",
     "after": 3,
     "type": "mcq",
     "q": "You cover the options. Which stem can a person who knows the subject still answer?",
     "options": [
      {
       "t": "Which of the following is true about plants?",
       "why": "Thousands of things are true about plants, so nobody knows which one you mean."
      },
      {
       "t": "Sunlight:",
       "why": "There’s only one word here, so people don’t know what you’re asking."
      },
      {
       "t": "Why do the leaves of a plant in a dark room turn pale?",
       "ok": true,
       "why": "The stem asks about one thing, and you can understand it without the options."
      },
      {
       "t": "Which statement about plants, light and water would most experts agree with?",
       "why": "The stem sounds serious, but nobody could answer it without the options."
      }
     ]
    },
    {
     "id": "c1u4-l2-x3",
     "after": 4,
     "type": "mcq",
     "q": "The question: *A lamp costs 60, and it’s 25% off. What do you pay?* The key is 45. Which wrong option is the best distractor?",
     "options": [
      {
       "t": "35",
       "ok": true,
       "why": "Some people take away 25 instead of 25%, and then they get 35."
      },
      {
       "t": "6,000",
       "why": "Nobody pays a hundred times more in a sale, so nobody would choose this option."
      },
      {
       "t": "Blue",
       "why": "“Blue” isn’t a price, so people can see at once that it’s wrong, and guessing gets easier."
      },
      {
       "t": "44.95 plus tax, depending on the shop",
       "why": "The other options are simple prices. This one also talks about tax and the shop, and the stem doesn’t mention them."
      }
     ]
    },
    {
     "id": "c1u4-l2-x4",
     "after": 5,
     "type": "spot",
     "q": "Tap the clues that help a guesser. The question: *Why should you wash rice before you cook it?*",
     "ask": "gives a clue",
     "parts": [
      {
       "t": "A) To take off loose starch, so that the grains stick together less when you cook them in a pot with a lid.",
       "flag": true,
       "why": "This option is much longer and more careful than the others, so everyone can see that it’s the key."
      },
      " ",
      {
       "t": "B) To make the grains grow longer.",
       "flag": false,
       "why": "This option is short and wrong, like a normal distractor, so it doesn’t help a guesser."
      },
      " ",
      {
       "t": "C) To make it cook in half the time.",
       "flag": false,
       "why": "A beginner could believe this, so it’s a good distractor."
      },
      " ",
      {
       "t": "D) Because raw rice must always be washed by everyone.",
       "flag": true,
       "why": "When a guesser sees *always* and *everyone*, they know that this option is probably wrong."
      }
     ]
    },
    {
     "id": "c1u4-l2-x5",
     "after": 4,
     "type": "number",
     "q": "A test has 30 questions with 3 options each. Someone guesses every answer. How many right answers can you expect, on average?",
     "answer": 10,
     "tol": 0.1,
     "unit": "right answers",
     "why": "One option in three is right, so 30 ÷ 3 = 10. This is an average: one person may get 7, and another 14. A pass mark near 10 would mean very little.",
     "wrongs": [
      {
       "v": 15,
       "tol": 0.1,
       "why": "You divided by two. With two options, such as true or false, this would be right."
      },
      {
       "v": 7.5,
       "tol": 0.1,
       "why": "You divided by four. With four options, 30 ÷ 4 would be right."
      },
      {
       "v": 0,
       "tol": 0.1,
       "why": "If you guess every answer, you still get some right by chance."
      }
     ]
    },
    {
     "id": "c1u4-l2-x6",
     "after": 3,
     "type": "order",
     "q": "Put the steps for writing a multiple-choice question in order.",
     "items": [
      {
       "t": "Decide what the question should show",
       "why": "You need to know the goal before you can write anything."
      },
      {
       "t": "Write the stem as a full question",
       "why": "Write the stem before the options, so that people can understand it without them."
      },
      {
       "t": "Write a short key",
       "why": "You need the right answer before you can write wrong ones that people would believe."
      },
      {
       "t": "Write distractors from real mistakes",
       "why": "The distractors should be about as long as the key and of the same kind."
      },
      {
       "t": "Cover the options and try to answer",
       "why": "In the last step, you check if people can understand the stem without the options."
      }
     ]
    },
    {
     "id": "c1u4-l2-x7",
     "after": 7,
     "type": "explain",
     "q": "Rewrite this question for new library helpers: *Which is NOT a book that shouldn’t go on the returns shelf? A) Borrowed books. B) New books that haven’t been borrowed yet and need a label. C) Never put any books there.* Make one stem and three options.",
     "size": "1 question, 3 options",
     "model": "A visitor hands you a book that they borrowed last week. Where do you put it? A) On the returns shelf. B) On the new-books shelf. C) Back in its place on the shelf. (The key is A. B and C are places where a new helper could really put it.)",
     "points": [
      "The stem asks one thing, without NOT",
      "You can answer it with the options covered",
      "The options have about the same length, and no *never*"
     ]
    }
   ],
   "apply": {
    "intro": "Write for a subject that you know well, even if you have no class: a game, a recipe, your job, the rules of your building.",
    "tasks": [
     {
      "t": "One question from real mistakes",
      "how": [
       "Choose one thing that beginners get wrong.",
       "Ask three people a question about it, without options. Say that it’s for practice, and that wrong answers help you.",
       "Use two of their wrong answers as distractors. If nobody has time, use two mistakes that you once made.",
       "Cover the options, and check the stem."
      ],
      "write": "Stem: … Key: … Distractor 1, and where it comes from: … Distractor 2: …"
     },
     {
      "t": "Hunt for clues",
      "how": [
       "Find any quiz: in a magazine, an app or an old workbook.",
       "Pick five questions, and try to find the key without using what you know.",
       "Name the clue each time."
      ],
      "write": "Question … gives itself away because …"
     }
    ],
    "proof": "One question with three options, and a real mistake behind each wrong one."
   },
   "sources": [
    {
     "t": "Haladyna, Downing and Rodriguez (2002), A Review of Multiple-Choice Item-Writing Guidelines for Classroom Assessment, Applied Measurement in Education",
     "url": "https://doi.org/10.1207/S15324818AME1503_5"
    },
    {
     "t": "Rodriguez (2005), Three Options Are Optimal for Multiple-Choice Items: A Meta-Analysis of 80 Years of Research, Educational Measurement: Issues and Practice",
     "url": "https://doi.org/10.1111/j.1745-3992.2005.00006.x"
    },
    {
     "t": "Downing (2005), The Effects of Violating Standard Item Writing Principles on Tests and Students, Advances in Health Sciences Education",
     "url": "https://doi.org/10.1007/s10459-004-4019-5"
    },
    {
     "t": "Tarrant and Ware (2008), Impact of item-writing flaws in multiple-choice questions on student achievement in high-stakes nursing assessments, Medical Education",
     "url": "https://doi.org/10.1111/j.1365-2923.2007.02957.x"
    },
    {
     "t": "Tarrant, Ware and Mohammed (2009), An assessment of functioning and non-functioning distractors in multiple-choice questions, BMC Medical Education",
     "url": "https://doi.org/10.1186/1472-6920-9-40"
    },
    {
     "t": "Al-Faris and others (2010), A practical discussion to avoid common pitfalls when constructing multiple choice questions items, Journal of Family and Community Medicine",
     "url": "https://doi.org/10.4103/1319-1683.71992"
    },
    {
     "t": "Iowa State University Extension (2021), Yeast Bread Baking (temperatures for the bread question)",
     "url": "https://blogs.extension.iastate.edu/answerline/2021/01/12/yeast-bread-baking-a-kitchen-science-drama/"
    }
   ]
  },
  {
   "id": "c1u4-l3",
   "title": "Wrong answers that teach: feedback inside an exercise",
   "minutes": 50,
   "goals": [
    "Read the thought behind a wrong answer",
    "Write a reply that names the thought, shows the difference and gives a next step",
    "Choose when a hint, an answer or a reason should appear",
    "Give useful replies on paper, or to a large group"
   ],
   "hook": {
    "q": "In a digital exercise, the computer says only “Right” or “Wrong” after each answer. A review of 40 studies compared this with other kinds of reply. How much did it help people learn, on average?",
    "options": [
     "A lot",
     "A fair amount",
     "Hardly at all"
    ],
    "answer": 2,
    "reveal": "**Hardly at all.** Showing the right answer helped more, and an explanation helped most. “Wrong” tells people *that* there’s a mistake. It doesn’t say what they were thinking, or what to think next. You can say that, because you’re the one who writes the exercise."
   },
   "learn": [
    {
     "h": "Three answers to one bus",
     "body": [
      {
       "lead": "A bus leaves at 9:50 and takes 25 minutes. When does it arrive?"
      },
      "Here are three answers from a practice sheet: **10:15**, **9:75** and **10:25**. The first is right. Before you read on, look at the other two. What was each person thinking?",
      "The person who wrote 9:75 added 50 and 25, and they added perfectly. They used a rule that works for prices, where 100 makes a new whole. For hours, it’s 60. The person who wrote 10:25 may have rounded 9:50 up to 10:00, and then forgotten to go back.",
      "Two wrong answers, two thoughts, and two different kinds of help. A red cross gives both people the same message. In this lesson, you’ll learn to answer the thought."
     ]
    },
    {
     "h": "What a reply can carry",
     "body": [
      "The review from the opening question was made by Fabienne van der Kleij and two colleagues, and published in 2015. It covered digital exercises, mostly for students. The researchers sorted the replies into three kinds:",
      {
       "table": [
        [
         "The reply says…",
         "For the bus question",
         "Effect on learning, on average"
        ],
        [
         "Right or wrong",
         "Wrong.",
         "Close to none"
        ],
        [
         "The right answer",
         "Wrong. It’s 10:15.",
         "Small"
        ],
        [
         "An explanation",
         "An hour has 60 minutes. From 9:50, ten minutes bring you to 10:00, and 15 are left.",
         "Medium"
        ]
       ]
      },
      "The third kind is called **[[teach-exercise-feedback|explanatory feedback]]**. The gain was larger for tasks where people have to understand or use something than for simple facts. For a simple fact, such as a name or a date, the right answer may be all that’s needed.",
      "An average hides a lot, of course. A long explanation that nobody reads helps nobody. The lesson *Feedback: where to find it, and how to use it* (How Learning Works, Unit 5) takes the learner’s side of this, and so does {{study-feedback}}. Here, we’re writing it."
     ]
    },
    {
     "h": "People can remember a wrong option",
     "body": [
      "There’s another reason to reply. In a good multiple-choice question, each distractor sounds believable. So what happens if somebody picks one, and nobody says anything?",
      "In 2005, Henry Roediger and Elizabeth Marsh found that students sometimes brought wrong options along to a later test, and wrote them down as facts. The more wrong options they had read, the more often it happened. In 2008, Andrew Butler and Roediger tested the cure. When students saw the right answers after the first test, whether at once or a little later, they remembered more of the right ones and fewer of the wrong ones.",
      "These were experiments with short texts and general knowledge, and not with real courses. Still, the advice is simple and cheap: **never let a practice quiz end without the answers.**",
      "People who were right need a word, too. They may have guessed, or have had the right answer for a wrong reason. In another study from the same team, feedback doubled what people kept of right answers that they hadn’t been sure about. One line is enough: “Yes. You counted to 10:00 first, and then added the rest.”"
     ]
    },
    {
     "h": "A reply in three moves",
     "body": [
      "When someone picks a wrong option, you know something about their thinking, because you took that option from a real mistake. So your reply can do three things:",
      {
       "ol": [
        "**Name the thought,** and say what’s right about it if something is.",
        "**Show the difference** between that thought and this case.",
        "**Give one next step** that the person can do now."
       ]
      },
      {
       "ex": "9:75? You added 50 and 25 correctly. But a clock starts a new hour after 60 minutes, not after 100. Go to 10:00 first. How many of the 25 minutes are left?",
       "label": "The three moves, for 9:75"
      },
      "It has about 30 words. It doesn’t say “be careful”, since the person was careful. And it ends with something to do, so the next try starts right there.",
      "You can’t be sure what someone was thinking. Say “You may have…” if there are several possible reasons. If you have no idea why anyone would choose an option, that tells you something about the option."
     ]
    },
    {
     "h": "Hint, answer, reason: in what order?",
     "body": [
      {
       "fig": "<svg viewBox=\"0 0 340 356\"><defs><marker id=\"c1u4-l3-m\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 z\"/></marker></defs>\n<rect class=\"d-lup\" x=\"90\" y=\"8\" width=\"160\" height=\"40\" rx=\"8\"/><text x=\"170\" y=\"33\" text-anchor=\"middle\">first try</text>\n<path class=\"d-ink\" d=\"M130 48 V84\" stroke-width=\"2\" marker-end=\"url(#c1u4-l3-m)\"/><text class=\"s\" x=\"122\" y=\"70\" text-anchor=\"end\">wrong</text>\n<path class=\"d-ink\" d=\"M250 28 H296 V222\" stroke-width=\"2\" marker-end=\"url(#c1u4-l3-m)\"/><text class=\"s\" x=\"268\" y=\"21\" text-anchor=\"start\">right</text>\n<rect class=\"d-gold\" x=\"14\" y=\"88\" width=\"232\" height=\"44\" rx=\"8\"/><text x=\"130\" y=\"107\" text-anchor=\"middle\">a hint about the thought</text><text class=\"s\" x=\"130\" y=\"123\" text-anchor=\"middle\">without the answer</text>\n<path class=\"d-ink\" d=\"M130 132 V160\" stroke-width=\"2\" marker-end=\"url(#c1u4-l3-m)\"/>\n<rect class=\"d-lup\" x=\"50\" y=\"164\" width=\"160\" height=\"36\" rx=\"8\"/><text x=\"130\" y=\"187\" text-anchor=\"middle\">second try</text>\n<path class=\"d-ink\" d=\"M130 200 V222\" stroke-width=\"2\" marker-end=\"url(#c1u4-l3-m)\"/>\n<rect class=\"d-sage\" x=\"14\" y=\"226\" width=\"312\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"245\" text-anchor=\"middle\">the answer, with a reason</text><text class=\"s\" x=\"170\" y=\"261\" text-anchor=\"middle\">for everybody, also after a right answer</text>\n<path class=\"d-ink\" d=\"M170 270 V298\" stroke-width=\"2\" marker-end=\"url(#c1u4-l3-m)\"/>\n<rect class=\"d-panel\" x=\"50\" y=\"302\" width=\"240\" height=\"44\" rx=\"8\"/><text x=\"170\" y=\"321\" text-anchor=\"middle\">a similar question</text><text class=\"s\" x=\"170\" y=\"337\" text-anchor=\"middle\">later today, or another day</text></svg>",
       "alt": "A path through one exercise. After a wrong first try comes a hint about the thought, without the answer, and then a second try. After a right first try, or after the second try, comes the answer with a reason, for everybody. At the end comes a similar question, later today or another day.",
       "cap": "One path that suits many practice exercises."
      },
      "In practice, the hint comes before the answer, because a second try is a second chance to think. Two tries are plenty for most questions. After five, people are only clicking.",
      "Should the answer come at once, or later? In the review from 2015, late replies did worse on average, but it wasn’t clear that this holds for every kind of task. A sensible rule: reply right away if the next step builds on this one. For a set of separate questions, you can wait until the end. Just make sure that people will really look.",
      "Then use the idea again in a new question. If the person can solve it, the reply worked."
     ]
    },
    {
     "h": "No computer? No problem",
     "body": [
      {
       "list": [
        "**An answer sheet with reasons.** Fold it, or print it on the back. For each wrong option, write one line: “If you chose B, …”.",
        "**One reply for the whole room.** You’ve found the most common mistake in a few papers, as in *Practice or test?*. Write it on the board without a name, and let the group find the three moves for it.",
        "**Code letters.** Write T for *time*, U for *unit*, S for *step missing*. People look up the letter on a poster and repair their own work.",
        "**Ask for the thought.** In a small group, say “How did you get that?” Say it after right answers as well, so that it isn’t a warning sign."
       ]
      },
      "The nurse who trains new staff uses the last one at the medicine cupboard. It’s the same sentence for every person, every time: “Tell me why.” Nobody hears it as an accusation, because everybody gets it."
     ]
    },
    {
     "h": "Your turn: talk to two wrong answers",
     "body": [
      "The language volunteer wrote this question: *Yesterday she ___ to the market. A) go. B) goed. C) went.* The key is C. Write a reply to A and a reply to B, with the three moves. Stay under 40 words for each.",
      {
       "h": "Check Your turn"
      },
      {
       "ex": "To A: “Go” is the right verb. Look at the first word of the sentence, though: “yesterday”. The verb has to show that it’s over. Which form of “go” do you use when you tell a story about last week?\n\nTo B: You added -ed for the past, and that’s the rule for most verbs: walked, cooked. “Go” is one of the few that change completely. You know the word from “I went home”. Try the sentence again with it.",
       "label": "One way to do it"
      },
      "The reply to B gives the answer away, on purpose. Nobody can work out *went* by thinking, so there’s no point in hiding it. For A, a hint makes sense, because the person may well know the form.",
      "Now check your own. Could you send your reply to A to a person who chose B? If yes, it’s too general."
     ]
    },
    {
     "h": "How your corrections sound",
     "body": [
      "Feedback in an exercise comes without a face or a friendly voice. Words sound harsher in print. Talk about the answer, never about the person.",
      {
       "table": [
        [
         "Instead of…",
         "Try…"
        ],
        [
         "“Wrong! Read the question again.”",
         "“The question asks for the *arrival*. You found how long the trip takes.”"
        ],
        [
         "“Careless mistake.”",
         "“The first step is right. Look at the minus sign in the second.”"
        ],
        [
         "“Obviously, it’s B.”",
         "“It’s B, because the plant had water but no light.”"
        ],
        [
         "“Great job, you’re so clever!”",
         "“Yes. You checked the unit before you added.”"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**In a navigation app:** “You missed the turn” would be useless. It says, “Turn around at the next light.”",
        "**In a sewing group:** a neighbor holds two sleeves side by side and says nothing. You see the difference.",
        "**In a phone manual:** the page “If the light blinks red” is feedback, written in advance."
       ]
      },
      {
       "key": "Behind most wrong answers, there’s a thought. Name it, show the difference, and give one next step. Always end practice with the right answer and its reason."
      },
      "You’ll find a short version in {{teach-exercise-feedback}}. Some work can’t be answered by choosing A, B or C. The next lesson is about loaves, posters, talks and other projects.",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "teach-exercise-feedback",
        "teach-distractor"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "c1u4-l3-x1",
     "after": 0,
     "type": "match",
     "q": "A question asks: *What is half of 0.5?* The right answer is 0.25. Match each wrong answer with the likely thought behind it.",
     "pairs": [
      [
       "1",
       "Dividing by one half, not by two",
       "If you read *half of* as *divide by a half*, you get 0.5 ÷ 0.5 = 1."
      ],
      [
       "0.5",
       "Thinking that 0.5 is already the answer, since it means one half",
       "The person knows that 0.5 means one half, but didn’t take half of it."
      ],
      [
       "2.5",
       "Halving 5, and losing the place of the decimal point",
       "Half of 5 is 2.5, but the number was 0.5. The person forgot to move the point one place."
      ]
     ]
    },
    {
     "id": "c1u4-l3-x2",
     "after": 3,
     "type": "order",
     "q": "Someone converts 3 km into meters and writes 300. Put the sentences of this reply in the order that works best.",
     "items": [
      {
       "t": "You multiplied, and that’s the right idea.",
       "why": "First, say what the person was thinking and what’s right about it."
      },
      {
       "t": "But *kilo* means a thousand, and you used a hundred.",
       "why": "Then show why this idea doesn’t fit here."
      },
      {
       "t": "Try 1 km first. How many meters is that?",
       "why": "At the end, give the person one small step that they can do now."
      }
     ]
    },
    {
     "id": "c1u4-l3-x3",
     "after": 3,
     "type": "mcq",
     "q": "The question: *Why is the sky dark at night?* Someone chose “Because clouds cover the sun”. Which reply teaches the most?",
     "options": [
      {
       "t": "That’s not correct. The right answer is A",
       "why": "The person gets the answer, but still believes the idea about the clouds."
      },
      {
       "t": "Clouds do block some light, but we can see stars on a dark night. Where’s the sun then?",
       "ok": true,
       "why": "The reply takes the idea about clouds seriously, shows a case that doesn’t fit, and asks a question that helps the person go on."
      },
      {
       "t": "Please read the chapter about the Earth and the sun again, from the beginning to the end, and then come back",
       "why": "The person has to read a lot and doesn’t know what to look for."
      },
      {
       "t": "Good try! Never mind, it’s a difficult question",
       "why": "The reply is kind, but the person doesn’t learn anything new."
      }
     ]
    },
    {
     "id": "c1u4-l3-x4",
     "after": 4,
     "type": "sort",
     "q": "A hint first, or the full answer right away?",
     "buckets": [
      "A hint first",
      "The answer right away"
     ],
     "items": [
      {
       "t": "A person mixed up two steps that they did correctly yesterday",
       "b": 0,
       "why": "The person knew this yesterday, so a small hint can help them remember it."
      },
      {
       "t": "A person doesn’t know the word for *bridge* in a new language, and has never seen it",
       "b": 1,
       "why": "Nobody can work out a word that they’ve never seen or heard."
      },
      {
       "t": "A sum is right except for one minus sign",
       "b": 0,
       "why": "If you say “Look at line two”, the person can find the mistake alone."
      },
      {
       "t": "The question asks for the date of a local festival, and the guess is wrong",
       "b": 1,
       "why": "A date is a plain fact, so the person can’t find it by thinking longer."
      },
      {
       "t": "Someone chose the right tool, but gave no reason that fits",
       "b": 0,
       "why": "If you ask, “What would happen with the other tool?”, the person can find the reason alone."
      }
     ]
    },
    {
     "id": "c1u4-l3-x5",
     "after": 7,
     "type": "spot",
     "q": "A learner wrote instructions for a recipe and left out the salt. Tap the sentences in this reply that *don’t* help.",
     "ask": "doesn’t help",
     "parts": [
      {
       "t": "Your steps are in a clear order.",
       "flag": false,
       "why": "The sentence is true and clear, so the person knows what to do again next time."
      },
      " ",
      {
       "t": "You really need to concentrate more.",
       "flag": true,
       "why": "The sentence is about the person, and it doesn’t tell them what to do."
      },
      " ",
      {
       "t": "One ingredient from your list never appears in the steps.",
       "flag": false,
       "why": "The learner hears what kind of mistake it is but can still find the ingredient alone."
      },
      " ",
      {
       "t": "Tick off each ingredient as you read the steps, and you’ll find it.",
       "flag": false,
       "why": "The learner gets a next step now, and can use it for other recipes later."
      },
      " ",
      {
       "t": "Everybody else noticed this.",
       "flag": true,
       "why": "It hurts to be compared with others, and the learner still doesn’t know what’s wrong."
      }
     ]
    },
    {
     "id": "c1u4-l3-x6",
     "after": 2,
     "type": "mcq",
     "q": "A practice quiz ends with “You got 6 of 10. Goodbye!” What’s the most important thing to add?",
     "options": [
      {
       "t": "A clock that shows how long it took",
       "why": "The time doesn’t tell people what they misunderstood."
      },
      {
       "t": "The average score of everybody else who did the quiz today",
       "why": "The average only shows people where they stand. They still don’t know what was wrong with their four answers."
      },
      {
       "t": "The right answers, each with a short reason",
       "ok": true,
       "why": "If people don’t see the right answers, they may remember a wrong option as if it were true."
      },
      {
       "t": "A second screen that says “Well done for trying!”",
       "why": "It’s nice to read something friendly, but people don’t learn anything about their four mistakes."
      }
     ]
    },
    {
     "id": "c1u4-l3-x7",
     "after": 6,
     "type": "explain",
     "q": "In a class about the calendar, the question was: *How many days after March 28 is April 3?* Someone wrote 25, because 28 minus 3 is 25. The answer is 6. Write a reply with three moves.",
     "size": "up to 40 words",
     "model": "You looked for the difference between the numbers, and that works inside one month. Here, a new month starts in between. Count from March 28 to March 31 first. Then add the days in April. What do you get?",
     "points": [
      "Names the thought: subtracting the two numbers",
      "Shows why it doesn’t fit here: a new month begins",
      "Ends with one small step, in friendly words"
     ]
    }
   ],
   "apply": {
    "intro": "Use the question that you wrote in the last lesson, or any question whose wrong answers you know well.",
    "tasks": [
     {
      "t": "Write the replies",
      "how": [
       "Take one question with two wrong options.",
       "For each option, finish the sentence: “A person who chooses this may think that…”",
       "Write a reply with the three moves, under 40 words.",
       "Write one line for the right answer, with a reason."
      ],
      "write": "If you chose …: … If you chose …: … If you were right: …"
     },
     {
      "t": "Try it on one person",
      "how": [
       "Ask someone to do the question. If they’re right, ask them to read the reply to a wrong option, and imagine that they chose it.",
       "Ask: “What would you do next?” If they can’t say, change the last sentence."
      ],
      "write": "What they’d do next: … What I changed: …"
     }
    ],
    "proof": "One question with a reply to each option, tested on one person."
   },
   "sources": [
    {
     "t": "Van der Kleij, Feskens and Eggen (2015), Effects of Feedback in a Computer-Based Learning Environment on Students’ Learning Outcomes: A Meta-Analysis, Review of Educational Research",
     "url": "https://doi.org/10.3102/0034654314564881"
    },
    {
     "t": "Butler and Roediger (2008), Feedback enhances the positive effects and reduces the negative effects of multiple-choice testing, Memory & Cognition",
     "url": "https://doi.org/10.3758/MC.36.3.604"
    },
    {
     "t": "Roediger and Marsh (2005), The Positive and Negative Consequences of Multiple-Choice Testing, Journal of Experimental Psychology: Learning, Memory, and Cognition",
     "url": "https://doi.org/10.1037/0278-7393.31.5.1155"
    },
    {
     "t": "Butler, Karpicke and Roediger (2008), Correcting a Metacognitive Error: Feedback Increases Retention of Low-Confidence Correct Responses, Journal of Experimental Psychology: Learning, Memory, and Cognition",
     "url": "https://doi.org/10.1037/0278-7393.34.4.918"
    }
   ]
  },
  {
   "id": "c1u4-l4",
   "read": [{"book":"teachtog", "where":"Chapter 5, section 5.3 “Peer Assessment”", "note":"How learners can grade each other’s work with a rubric, and when that works. Mostly studies with university students."}],
   "title": "Projects, and grading them fairly",
   "minutes": 55,
   "goals": [
    "Choose a project that shows the goal, and that everybody can afford",
    "Write a short rubric with things that you can see or hear",
    "Grade a pile of work in an order that keeps you fair",
    "Give one comment that helps with the next project"
   ],
   "hook": {
    "q": "In 1912, two researchers in the United States published an experiment. They had sent the same two English exam papers to 200 high schools. They compared the grades of 142 teachers, on a scale up to 100. How far apart could the grades for one and the same paper be?",
    "options": [
     "About 5 points",
     "About 15 points",
     "More than 30 points"
    ],
    "answer": 2,
    "reveal": "**More than 30 points: as much as 35 or 40.** These weren’t careless people. Nearly all of them had written a mark and a comment for each answer. Even so, the weaker paper failed with 22 teachers and passed with 120. Nobody had agreed on what *good* meant."
   },
   "learn": [
    {
     "h": "One paper, 142 opinions",
     "body": [
      {
       "lead": "Daniel Starch and Edward Elliott wanted to know how much a grade depends on the person who gives it. So they asked by mail."
      },
      "It isn’t an old problem that has gone away. In 2011, Hunter Brimi repeated the idea in one school district in the United States. The teachers had just been trained in the same method for grading writing. 73 of them graded one student paper on a 100-point scale. Their grades went from 50 to 96.",
      "Does that mean that projects can’t be graded? No. It means that a feeling of quality isn’t enough. The rest of this lesson is about agreeing with other people, and with yourself on a tired Thursday, about what you’re looking for."
     ]
    },
    {
     "h": "First, a project that fits",
     "body": [
      "Use a project when the goal is to *make, do or decide* something that no set of questions can show. For the bread group, it’s obvious: bake a loaf. For a history class, it could be a two-minute guided walk along one street.",
      "Before you announce it, test the idea with four questions:",
      {
       "list": [
        "**Does it show the goal?** A poster about bread shows drawing, and hardly any baking.",
        "**Is it small enough?** One loaf, one page, three minutes. A small project can be repeated, and that’s where people improve.",
        "**Can everybody afford it?** Think of money, a printer, a quiet table, and a helper with free time. A model volcano often shows who had help at home. If you can, give time and materials in class.",
        "**Is there a choice of form?** If the goal is to explain, some people could speak and others could write."
       ]
      },
      "In a group project, the product belongs to everyone, but the learning may not. Ask each person to explain one part that somebody else made. Then you know a little about each of them."
     ]
    },
    {
     "h": "Say what “good” looks like",
     "body": [
      "A rubric is a table with the parts that you look at and a few levels for each. The usual words are [[rubric-criterion|criterion]] for a part, and [[rubric-descriptor|descriptor]] for the text that describes a level. In the tracks Writing Craft and Articulation, people use one to look at their own work. Now you’re making one for the work of others.",
      "This is the baker’s. The goal is: *bake a plain loaf alone, and explain one decision.*",
      {
       "table": [
        [
         "Part",
         "Not yet",
         "Nearly",
         "Ready"
        ],
        [
         "Shape",
         "The loaf is flat or has burst open",
         "It holds its shape, but it’s uneven",
         "It’s even, with no large tears"
        ],
        [
         "Inside",
         "Raw or sticky in the middle",
         "Baked, with dense places",
         "Baked through, with bubbles all over"
        ],
        [
         "Reason",
         "Says what they did",
         "Gives a reason that doesn’t fit this dough",
         "Gives a reason that fits what they saw or felt"
        ]
       ]
      },
      "Look at the words. You can *see* a flat loaf. You can *hear* a reason. Compare that with “effort”, “creativity” or “attitude”. If you can’t point at something in the work, you’ll be grading a feeling.",
      "How do you find such words? Take three pieces of work: a strong one, a weak one and one in between. Put them side by side, and write down every difference that matters for the goal. Your rubric is in that list. Keep three to five parts. With ten, nobody can hold them in mind.",
      "And keep the three pieces. An example that shows a level is called an **[[teach-anchor-piece|anchor example]]**. It explains “nearly” better than any sentence can. If it’s someone’s real work, ask first and take the name off. Or make one yourself."
     ]
    },
    {
     "h": "What research says about rubrics",
     "body": [
      "In 2007, Anders Jonsson and Gunilla Svingby reviewed 75 studies. Rubrics can make grades agree better, above all when they’re written for one kind of task, have examples, and the graders have practiced with them. But a table isn’t magic. People can agree perfectly about the wrong thing.",
      "Do rubrics help people *learn*? A review from 2023, led by Ernesto Panadero, combined the available studies and found a moderate gain in results, on average. The gain in confidence was small and uncertain. It’s sensible to think that a rubric helps most if people get it before they start, and use it on a draft.",
      "So hand it out on the first day. Let the group judge an anchor example with it. If two people disagree about a level, that’s a good moment. You may need a clearer descriptor."
     ]
    },
    {
     "h": "The name on the page",
     "body": [
      "In India, Rema Hanna and Leigh Linden ran an exam competition for children, with a large prize, and asked teachers to grade the papers. The researchers had put made-up details on each cover, by chance: age, sex and caste. So the same quality of work could appear under any label. Papers that were said to come from children of lower castes got slightly lower grades.",
      "The difference was small. But the work hadn’t changed. Only the label had. And it isn’t only India, or only caste. In 2016, John Malouff and Einar Thorsteinsson combined 20 experiments with 1,935 graders. The graders had been told something about the student that had nothing to do with the work, such as looks, background or earlier results. On average, it changed the grades.",
      "It can happen to anyone, and it’s hard to notice in yourself. So change the way you work:",
      {
       "fig": "<svg viewBox=\"0 0 340 262\"><defs><marker id=\"c1u4-l4-m\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 z\"/></marker></defs>\n<text class=\"s\" x=\"138\" y=\"24\" text-anchor=\"middle\">1. shape</text><text class=\"s\" x=\"216\" y=\"24\" text-anchor=\"middle\">2. inside</text><text class=\"s\" x=\"294\" y=\"24\" text-anchor=\"middle\">3. reason</text><text class=\"s\" x=\"138\" y=\"42\" text-anchor=\"middle\">all loaves</text><text class=\"s\" x=\"216\" y=\"42\" text-anchor=\"middle\">all loaves</text><text class=\"s\" x=\"294\" y=\"42\" text-anchor=\"middle\">all loaves</text>\n<text class=\"s\" x=\"16\" y=\"81\">loaf A</text><rect class=\"d-sage\" x=\"104\" y=\"62\" width=\"68\" height=\"30\" rx=\"5\"/><rect class=\"d-gold\" x=\"182\" y=\"62\" width=\"68\" height=\"30\" rx=\"5\"/><rect class=\"d-lup\" x=\"260\" y=\"62\" width=\"68\" height=\"30\" rx=\"5\"/><text class=\"s\" x=\"16\" y=\"121\">loaf B</text><rect class=\"d-sage\" x=\"104\" y=\"102\" width=\"68\" height=\"30\" rx=\"5\"/><rect class=\"d-gold\" x=\"182\" y=\"102\" width=\"68\" height=\"30\" rx=\"5\"/><rect class=\"d-lup\" x=\"260\" y=\"102\" width=\"68\" height=\"30\" rx=\"5\"/><text class=\"s\" x=\"16\" y=\"161\">loaf C</text><rect class=\"d-sage\" x=\"104\" y=\"142\" width=\"68\" height=\"30\" rx=\"5\"/><rect class=\"d-gold\" x=\"182\" y=\"142\" width=\"68\" height=\"30\" rx=\"5\"/><rect class=\"d-lup\" x=\"260\" y=\"142\" width=\"68\" height=\"30\" rx=\"5\"/><text class=\"s\" x=\"16\" y=\"201\">loaf D</text><rect class=\"d-sage\" x=\"104\" y=\"182\" width=\"68\" height=\"30\" rx=\"5\"/><rect class=\"d-gold\" x=\"182\" y=\"182\" width=\"68\" height=\"30\" rx=\"5\"/><rect class=\"d-lup\" x=\"260\" y=\"182\" width=\"68\" height=\"30\" rx=\"5\"/>\n<path class=\"d-ink\" d=\"M138 68 V204\" stroke-width=\"2\" marker-end=\"url(#c1u4-l4-m)\"/><path class=\"d-ink\" d=\"M216 68 V204\" stroke-width=\"2\" marker-end=\"url(#c1u4-l4-m)\"/><path class=\"d-ink\" d=\"M294 68 V204\" stroke-width=\"2\" marker-end=\"url(#c1u4-l4-m)\"/>\n<text class=\"s\" x=\"170\" y=\"236\" text-anchor=\"middle\">Go down one column, then start the next.</text><text class=\"s\" x=\"170\" y=\"253\" text-anchor=\"middle\">Loaf A’s shape can’t color loaf A’s reason.</text></svg>",
       "alt": "A grid with four loaves, A to D, in rows and three parts of the rubric in columns: shape, inside and reason. Arrows show the order of grading: first the shape of all loaves, then the inside of all loaves, then the reason for all loaves.",
       "cap": "Grade one part for everybody, and then the next part."
      },
      {
       "list": [
        "**Cover the names** where you can. This is called [[teach-blind-grading|blind grading]]. Numbers on the back are enough.",
        "**One part at a time,** for everybody. Then change the order of the pile.",
        "**Start and finish with the same three.** Grade the first three again at the end. If you give them different grades now, you’ve changed the way you grade.",
        "**Ask someone else** to read the pieces that are close to the line between two levels."
       ]
      },
      "In a group of eight you’ll know every handwriting, and you’ll have watched every loaf rise. That’s normal. Then the rubric and the order help more than hidden names."
     ]
    },
    {
     "h": "If there are sixty of them",
     "body": [
      "Sixty projects at ten minutes each make ten hours. Many teachers have that pile on the kitchen table, next to dinner. You don’t have to grade everything that people make.",
      {
       "list": [
        "Grade **one** part this time, and say which one: “This week, I’m looking only at the reasons.”",
        "Give a level and **one** comment: “Your reason fits. Next time, say what the dough felt like.”",
        "Let people comment on each other’s drafts with the rubric. A review from 2020 combined 54 studies in which people assessed each other’s work. It found a small to medium gain in results, compared with no assessment. So [[teach-peer-comment|peer comments]] are worth the time. Keep the grade itself in your own hands.",
        "See some projects live: five a day, two minutes each, while the others work."
       ]
      }
     ]
    },
    {
     "h": "Your turn: repair a rubric",
     "body": [
      "A volunteer at a youth club wants to judge short guided walks through the neighborhood. The rubric says: *Creativity: 0 to 10 points. Effort: 0 to 10 points. Good voice: 0 to 10 points.* The goal is *a visitor can follow the walk and learns three things about the place.*",
      "Write two better parts, each with three levels.",
      {
       "h": "Check Your turn"
      },
      {
       "table": [
        [
         "Part",
         "Not yet",
         "Nearly",
         "Ready"
        ],
        [
         "Can visitors follow?",
         "They get lost or stand in the road",
         "They follow, but have to ask where to look",
         "They always know where to go and where to look"
        ],
        [
         "What do they learn?",
         "No fact that belongs to this place",
         "One or two facts about this place",
         "Three facts, each at the spot where you can see it"
        ]
       ]
      },
      "Where did *voice* go? If visitors can’t hear, they can’t follow, so it’s inside the first part. A person with a quiet voice can use a small group or a sign. And *creativity*? Praise it in your comment. In a grade, it would mostly show whose ideas are like yours.",
      "Check your own version: could two strangers use it on the same walk, and mostly agree?"
     ]
    },
    {
     "h": "Before you put the pen down",
     "body": [
      {
       "table": [
        [
         "A common mistake",
         "A better way"
        ],
        [
         "The rubric appears together with the grade",
         "Give it out with the task, and use it on a draft"
        ],
        [
         "Points for *effort*",
         "You can’t see effort. Describe what careful work leaves behind"
        ],
        [
         "Ten small parts of ten points each",
         "Three to five parts, tied to the goal"
        ],
        [
         "A long list of everything that’s wrong",
         "One comment that helps with the next piece"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      "At a dog show, in a job interview with fixed questions, at a science fair. In each of them, somebody once had to decide what *good* means, and write it down.",
      {
       "key": "Choose a small project that shows the goal. Describe what you can see or hear. Hide the names if you can, grade one part at a time, and give one comment for next time."
      },
      "The short version is in {{teach-grading-fairly}}. But what if a tool wrote the project? That’s next.",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "teach-anchor-piece",
        "teach-blind-grading",
        "teach-peer-comment",
        "rubric-criterion",
        "rubric-descriptor"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "c1u4-l4-x1",
     "after": 2,
     "type": "sort",
     "q": "Look at these points from a rubric. Can two graders *point at* each one in the work, or would they grade a feeling?",
     "buckets": [
      "You can point at it",
      "A feeling"
     ],
     "items": [
      {
       "t": "Each step of the instructions starts with a verb",
       "b": 0,
       "why": "Anybody can look at the page and check this."
      },
      {
       "t": "Shows real passion for the subject",
       "b": 1,
       "why": "People show passion in different ways, so a quiet person would get a worse grade."
      },
      {
       "t": "The seam is straight, and no thread hangs out",
       "b": 0,
       "why": "Two graders can look at the same seam and see the same thing."
      },
      {
       "t": "Worked very hard",
       "b": 1,
       "why": "You didn’t see how people worked at home in the evenings, and some of them had no time to spare."
      },
      {
       "t": "Names one source for each number",
       "b": 0,
       "why": "Two graders can count the numbers and the sources."
      },
      {
       "t": "Has a certain something",
       "b": 1,
       "why": "You may feel it, but the next grader may not."
      }
     ]
    },
    {
     "id": "c1u4-l4-x2",
     "after": 1,
     "type": "mcq",
     "q": "The goal: *people can plan a cheap, balanced meal for four.* Which project shows it best?",
     "options": [
      {
       "t": "A poster with photos of beautiful meals from magazines",
       "why": "A poster shows how people cut and arrange pictures. They don’t have to plan anything or count money."
      },
      {
       "t": "A shopping list with prices for one dinner, and two lines on why it fits",
       "ok": true,
       "why": "People have to plan a meal and check its price, and that’s the goal."
      },
      {
       "t": "A five-course dinner, cooked at home for the whole family and filmed by a relative",
       "why": "The goal is much smaller than this. The dinner also depends on money, a kitchen and a helper."
      },
      {
       "t": "A test about the names of vitamins",
       "why": "Somebody can know all the names and still not be able to plan a meal."
      }
     ]
    },
    {
     "id": "c1u4-l4-x3",
     "after": 4,
     "type": "order",
     "q": "You have 24 short reports to grade. Put these steps in a fair order.",
     "items": [
      {
       "t": "Cover the names, and put a number on each report",
       "why": "You have to do this before you start reading, or you’ll know whose report it is."
      },
      {
       "t": "Read three reports without grading, to get a feel for the work",
       "why": "You see what the group did before you give the first grade."
      },
      {
       "t": "Grade part 1 of the rubric in all the reports",
       "why": "You only have to think about one question at a time."
      },
      {
       "t": "Shuffle the pile, and grade part 2 in all of them",
       "why": "If you change the order, nobody is always first, or always last when you’re tired."
      },
      {
       "t": "Grade the first three again, and compare",
       "why": "You may have become stricter or kinder on the way, and now you’ll notice it."
      }
     ]
    },
    {
     "id": "c1u4-l4-x4",
     "after": 5,
     "type": "number",
     "q": "You have 45 projects to grade. For one part of the rubric, each project takes 2 minutes to read and 1 minute for a comment. How many hours is that?",
     "answer": 2.25,
     "tol": 0.02,
     "unit": "hours",
     "why": "You need 2 + 1 = 3 minutes for each project. That’s 45 × 3 = 135 minutes, and 135 ÷ 60 = 2.25 hours, or two hours and a quarter.",
     "wrongs": [
      {
       "v": 135,
       "tol": 0.5,
       "why": "You worked out the number of minutes. Divide it by 60."
      },
      {
       "v": 1.5,
       "tol": 0.02,
       "why": "You counted only the reading. Add one minute for each comment."
      },
      {
       "v": 2.15,
       "tol": 0.02,
       "why": "135 minutes are 2 hours and 15 minutes. A quarter of an hour is 0.25 hours, not 0.15."
      }
     ]
    },
    {
     "id": "c1u4-l4-x5",
     "after": 5,
     "type": "spot",
     "q": "Tap the parts of this comment that help the person with their *next* project.",
     "ask": "helps next time",
     "parts": [
      {
       "t": "Nice!",
       "flag": false,
       "why": "The comment is friendly, but the person can’t use it for the next project."
      },
      " ",
      {
       "t": "Your map shows every stop in the right order.",
       "flag": true,
       "why": "The comment says what worked well, so the person can do it again."
      },
      " ",
      {
       "t": "I expected more from you.",
       "flag": false,
       "why": "The comment is about the person, and it doesn’t say what was missing."
      },
      " ",
      {
       "t": "At stop 2, say where visitors should look before you start the story.",
       "flag": true,
       "why": "The comment gives the person one clear thing to change on the next walk."
      },
      " ",
      {
       "t": "7 out of 10.",
       "flag": false,
       "why": "With a number, people can compare themselves, but they don’t know what to change."
      }
     ]
    },
    {
     "id": "c1u4-l4-x6",
     "after": 3,
     "type": "mcq",
     "q": "Two trainers use the same rubric. One gives “ready” to a talk, and the other gives “not yet”, for the same part. What should they do first?",
     "options": [
      {
       "t": "Take the average, and tell the speaker “nearly”",
       "why": "The two trainers understand the words differently, and an average hides that."
      },
      {
       "t": "Let the trainer with more years of experience decide",
       "why": "A trainer with more experience can’t make an unclear descriptor clear."
      },
      {
       "t": "Give the part more points, so that the difference looks smaller",
       "why": "The trainers would still disagree about this part."
      },
      {
       "t": "Each points at the evidence in the talk, and they repair the descriptor",
       "ok": true,
       "why": "When they both point at the evidence, they find out which words they read differently."
      }
     ]
    },
    {
     "id": "c1u4-l4-x7",
     "after": 6,
     "type": "explain",
     "q": "Turn “Good teamwork: 0 to 5 points” into something that you can see or hear. The task: a group of four plans a picnic for 20 people. Write the part and three levels.",
     "size": "1 part, 3 levels",
     "model": "Shared knowledge of the plan. Not yet: only one person can explain the plan. Nearly: each person can explain their own job. Ready: each person can explain their own job, and one job that somebody else did.",
     "points": [
      "Describes something that you can see or hear",
      "The three levels differ in one clear way",
      "A quiet person can reach the top level"
     ]
    }
   ],
   "apply": {
    "intro": "Make a rubric so small that you’ll really use it.",
    "tasks": [
     {
      "t": "A rubric with three parts",
      "how": [
       "Choose something that people make or do: a cake, a phone greeting, a poster, a clean workshop.",
       "Write the goal in one sentence.",
       "Find or remember three examples: weak, middle, strong. Write down what differs.",
       "Write three parts with three levels. Use only things that you can see, hear, taste or count."
      ],
      "write": "Goal: … Part 1: … Part 2: … Part 3: …"
     },
     {
      "t": "Two graders, one piece",
      "how": [
       "Ask another person to use your rubric on the same piece, without talking.",
       "Compare. Where you disagree, look for the word that caused it, and change it.",
       "No second person? Use it today, and again in three days, without looking at the first result."
      ],
      "write": "We disagreed about … I changed … to …"
     }
    ],
    "proof": "A rubric with three parts, tested twice on the same piece."
   },
   "sources": [
    {
     "t": "Starch and Elliott (1912), Reliability of the Grading of High-School Work in English, The School Review",
     "url": "https://doi.org/10.1086/435971"
    },
    {
     "t": "Brimi (2011), Reliability of Grading High School Work in English, Practical Assessment, Research, and Evaluation",
     "url": "https://doi.org/10.7275/j531-fz38"
    },
    {
     "t": "Jonsson and Svingby (2007), The use of scoring rubrics: Reliability, validity and educational consequences, Educational Research Review",
     "url": "https://doi.org/10.1016/j.edurev.2007.05.002"
    },
    {
     "t": "Panadero and others (2023), Effects of Rubrics on Academic Performance, Self-Regulated Learning, and Self-Efficacy: a Meta-analytic Review, Educational Psychology Review",
     "url": "https://doi.org/10.1007/s10648-023-09823-4"
    },
    {
     "t": "Hanna and Linden (2012), Discrimination in Grading, American Economic Journal: Economic Policy",
     "url": "https://doi.org/10.1257/pol.4.4.146"
    },
    {
     "t": "Malouff and Thorsteinsson (2016), Bias in grading: A meta-analysis of experimental research findings, Australian Journal of Education",
     "url": "https://doi.org/10.1177/0004944116664618"
    },
    {
     "t": "Double, McGrane and Hopfenbeck (2020), The Impact of Peer Assessment on Academic Performance: A Meta-analysis of Control Group Studies, Educational Psychology Review",
     "url": "https://doi.org/10.1007/s10648-019-09510-3"
    }
   ]
  },
  {
   "id": "c1u4-l5",
   "title": "Tests in the age of AI",
   "minutes": 55,
   "goals": [
    "Explain why a feeling, or a detector, isn’t proof that a tool wrote something",
    "Decide when you need to watch people work, and when any tool is fine",
    "Write an AI rule for a task in one clear sentence",
    "Change a take-home task so that it still shows what a person can do"
   ],
   "hook": {
    "q": "Researchers at a university in the UK handed in online exam answers that an AI tool had written, under the names of students who didn’t exist. The people who graded them didn’t know. How many of these answers were *not* reported as suspicious?",
    "options": [
     "About a quarter",
     "About half",
     "More than nine in ten"
    ],
    "answer": 2,
    "reveal": "**More than nine in ten: 94%.** On average, they also got better grades than the work of real students. It was one university, one subject and one kind of exam, which people wrote at home with no one watching. But it shows that *I’d notice* isn’t a plan."
   },
   "learn": [
    {
     "h": "The essay that sounds too good",
     "body": [
      {
       "lead": "You read a page from someone in your course. It’s smooth and polite, and it doesn’t sound like them. What now?"
      },
      "Your feeling may be right. It may also be wrong. People ask a cousin for help, use a grammar tool, or have simply worked harder than usual. The exam study from the opening question, by Peter Scarfe and colleagues (2024), shows the other side: work by a tool may give you no strange feeling at all.",
      "So could a program decide? In 2023, Debora Weber-Wulff and an international group tested 14 tools that promise to detect AI text. They found them neither accurate nor reliable. The tools leaned toward calling AI text human, and rewording the text made them clearly worse. In another study from 2023, detectors often did the opposite with people who write in English as a second language: they called real human work AI.",
      "Tools on both sides change quickly. One thing doesn’t: a score on a screen can’t tell you what happened while somebody was writing at home. If you want to see the numbers behind false alarms, look at {{base-rates}}."
     ]
    },
    {
     "h": "A better question than “Who cheated?”",
     "body": [
      "Phillip Dawson and three colleagues in Australia wrote an article in 2024 with a clear title: *Validity matters more than cheating*. Their point is useful for a village course as well as for a university. The main question isn’t how to catch people. It’s this: **does the result show what you say that it shows?**",
      "You know that question from the first lesson of this unit. If a tool can do the whole task, then the task no longer shows what the person can do. That’s true for the honest people in the group, too.",
      "So start with yourself, and not with them. What do I need to know about this person? And how sure do I have to be?"
     ]
    },
    {
     "h": "Two kinds of task",
     "body": [
      {
       "fig": "<svg viewBox=\"0 0 340 330\"><defs><marker id=\"c1u4-l5-m\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 z\"/></marker></defs>\n<rect class=\"d-lup\" x=\"40\" y=\"8\" width=\"260\" height=\"46\" rx=\"8\"/><text x=\"170\" y=\"28\" text-anchor=\"middle\">Does somebody rely on the result?</text><text class=\"s\" x=\"170\" y=\"45\" text-anchor=\"middle\">a license, a job, the next course</text>\n<path class=\"d-ink\" d=\"M96 54 V92\" stroke-width=\"2\" marker-end=\"url(#c1u4-l5-m)\"/><text class=\"s\" x=\"88\" y=\"77\" text-anchor=\"end\">yes</text>\n<path class=\"d-ink\" d=\"M244 54 V92\" stroke-width=\"2\" marker-end=\"url(#c1u4-l5-m)\"/><text class=\"s\" x=\"252\" y=\"77\">no</text>\n<rect class=\"d-rose\" x=\"12\" y=\"96\" width=\"152\" height=\"100\" rx=\"8\" stroke-width=\"2\"/><text x=\"88\" y=\"118\" text-anchor=\"middle\">supervised check</text><text class=\"s\" x=\"88\" y=\"140\" text-anchor=\"middle\">You see who does it.</text><text class=\"s\" x=\"88\" y=\"158\" text-anchor=\"middle\">Few of them,</text><text class=\"s\" x=\"88\" y=\"174\" text-anchor=\"middle\">well prepared</text>\n<rect class=\"d-sage\" x=\"176\" y=\"96\" width=\"152\" height=\"100\" rx=\"8\" stroke-width=\"2\"/><text x=\"252\" y=\"118\" text-anchor=\"middle\">open task</text><text class=\"s\" x=\"252\" y=\"140\" text-anchor=\"middle\">Tools are allowed.</text><text class=\"s\" x=\"252\" y=\"158\" text-anchor=\"middle\">Many of them,</text><text class=\"s\" x=\"252\" y=\"174\" text-anchor=\"middle\">with comments</text>\n<path class=\"d-ink\" d=\"M88 196 V234\" stroke-width=\"2\" marker-end=\"url(#c1u4-l5-m)\"/><path class=\"d-ink\" d=\"M252 196 V234\" stroke-width=\"2\" marker-end=\"url(#c1u4-l5-m)\"/>\n<rect class=\"d-panel\" x=\"12\" y=\"238\" width=\"152\" height=\"80\" rx=\"8\"/><text class=\"s\" x=\"88\" y=\"260\" text-anchor=\"middle\">bake here, today</text><text class=\"s\" x=\"88\" y=\"280\" text-anchor=\"middle\">explain your own plan</text><text class=\"s\" x=\"88\" y=\"300\" text-anchor=\"middle\">solve a new case</text>\n<rect class=\"d-panel\" x=\"176\" y=\"238\" width=\"152\" height=\"80\" rx=\"8\"/><text class=\"s\" x=\"252\" y=\"260\" text-anchor=\"middle\">draft at home</text><text class=\"s\" x=\"252\" y=\"280\" text-anchor=\"middle\">improve a tool’s answer</text><text class=\"s\" x=\"252\" y=\"300\" text-anchor=\"middle\">a local project</text></svg>",
       "alt": "A decision path. Question: does somebody rely on the result, for example for a license, a job or the next course? If yes, a supervised check: you see who does it, there are few of them, and they are well prepared. Examples: bake here today, explain your own plan, solve a new case. If no, an open task: tools are allowed, there are many of them, with comments. Examples: draft at home, improve a tool’s answer, a local project.",
       "cap": "Most courses need many open tasks and a few supervised checks."
      },
      "In a **[[teach-supervised-check|supervised check]]**, you can see who does the work and with what help. In an **[[teach-open-task|open task]]**, people may use whatever they’d use in real life. The University of Sydney works with a similar division, and calls it two lanes, secure and open. The secure checks are planned mainly for a whole degree program. So not every task has to be watched.",
      "What about a middle way: a task at home, with the rule “no AI, please”? You can ask for it, and many people will respect it. But you can’t check it. Thomas Corbin and two colleagues, also in Australia, warned in 2025 that such rules can make a test look safer than it is. So don’t let anything important depend on them."
     ]
    },
    {
     "h": "Ways to see the thinking",
     "body": [
      "A supervised check doesn’t have to be a silent hall with rows of desks. Each way has a price:",
      {
       "table": [
        [
         "What people do",
         "What it shows",
         "The price"
        ],
        [
         "Talk with you about their work for three minutes",
         "Whether they understand their own choices",
         "Time. Some people freeze, or need another language"
        ],
        [
         "Do it in front of you: bake, repair, greet a guest",
         "The skill itself",
         "Space, material and your full attention"
        ],
        [
         "Write a short piece in the room, by hand or on a device",
         "What they can do alone, right now",
         "Slow writers need more time"
        ],
        [
         "Get their own task back, with one detail changed",
         "Whether they can use the idea again",
         "You have to write the variation"
        ],
        [
         "Show their steps: notes, first version, what they changed",
         "How the work grew",
         "Useful in a talk, but steps can be made up, too"
        ]
       ]
      },
      "Tell people in advance what it will be like, and let them practice it once. Speaking may be hard for someone who stutters, who is deaf or who is new to the language. Offer another way to show the same thing: a sign language interpreter, written questions, a second meeting.",
      "Some exam systems watch people at home through a camera. That raises questions about privacy and fairness, which you’ll meet in Unit 6. For a small course, ten minutes of real conversation is cheaper and kinder."
     ]
    },
    {
     "h": "One sentence about AI for each task",
     "body": [
      "People often break a rule because nobody told them what it was. “Use AI responsibly” isn’t a rule. Write one [[teach-ai-rule|AI rule]] for each task, with a reason:",
      {
       "list": [
        "**None:** “Write this without AI, because I want to hear which words you already have.”",
        "**For some steps:** “You may use AI to check spelling, but not for ideas. Tell me at the end what you used.”",
        "**Free:** “Use any tool. I’ll ask you to explain two of your choices.”"
       ]
      },
      "Is a tool needed for the task? Then everyone needs access to it, and a way without an account. Children need special care. Age limits and school rules differ, so find yours first.",
      "In a place with few devices, this may all sound far away. Then you have an advantage. Slates, voices and paper show you the person directly."
     ]
    },
    {
     "h": "When you suspect something",
     "body": [
      "Speak with the person, privately, before you decide anything. Begin with the work: “Tell me how you wrote the second part.” Then: “What would you change if the shop were smaller?” Listen. A person who did the work can usually say something about it, although nerves can make it hard to talk.",
      "If they did use a tool against the rule, ask why. Not enough time? Afraid of mistakes in a new language? The answer may tell you what to change in the course. If your school or employer has a procedure, follow it. A detector score alone isn’t a fair reason to punish anybody."
     ]
    },
    {
     "h": "Your turn: a task that a tool can do",
     "body": [
      "The retired engineer, who makes free online lessons about bicycles, gives this homework: *Write 300 words about why you should check a bicycle before you ride it.* An AI tool answers it in seconds. The engineer wants to know: *Can people do the check, and decide whether to ride?* Nobody gets a license for it.",
      "Is it an open task or a supervised check? Change the homework, and write the AI rule.",
      {
       "h": "Check Your turn"
      },
      {
       "ex": "It can stay open, because no official decision depends on it.\n\nNew homework: “Check a real bicycle today, yours or a neighbor’s. Write down one thing that was fine, one thing that you weren’t sure about, and whether you’d ride it. No bicycle? Use the photo with the open wheel lever.”\n\nAI rule: “You may ask a tool what a part is called. The check has to be done by your own hands and eyes, because a tool can’t squeeze your brakes.”",
       "label": "One way to do it"
      },
      "If the course gave out a certificate for a job in a repair shop, the engineer would need more: a short video call, or a trusted person on site, with a bicycle in front of them."
     ]
    },
    {
     "h": "What to keep, and what to let go",
     "body": [
      {
       "table": [
        [
         "Let go of",
         "Keep"
        ],
        [
         "“I can always tell.”",
         "Asking people about their work, all of them, as a habit"
        ],
        [
         "A detector as the judge",
         "A conversation, and the rules of your place"
        ],
        [
         "One big essay at the end of the course",
         "Small open tasks, and one supervised check"
        ],
        [
         "Harder and stranger tasks to beat the tool",
         "Tasks about real things, places and choices"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**In a language school:** homework may be done with any tool. The level test is a talk with two teachers.",
        "**In a workplace:** the report can be written with AI, and the author answers questions about it in the meeting.",
        "**In an old tradition:** a music teacher has never asked who practiced at home. You play, and they can hear whether you practiced."
       ]
      },
      {
       "key": "Ask what you need to know, and how sure you need to be. Watch a few important moments, leave the rest open, and give each task one clear sentence about AI."
      },
      "There’s a short version in {{teach-tests-and-ai}}. How AI can help *you* prepare lessons is a topic for Unit 6. Next, you’ll take everything from this unit and repair a bad quiz.",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "teach-supervised-check",
        "teach-open-task",
        "teach-ai-rule",
        "teach-valid-test"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "c1u4-l5-x1",
     "after": 2,
     "type": "sort",
     "q": "Which of these need a supervised check, and which can be an open task?",
     "buckets": [
      "Supervised check",
      "Open task"
     ],
     "items": [
      {
       "t": "A nurse must show that they can calculate a dose before they work alone",
       "b": 0,
       "why": "The patient has to be sure that the nurse can do this."
      },
      {
       "t": "A garden group writes ideas for next spring",
       "b": 1,
       "why": "Nobody is judged here, so people can use any tool."
      },
      {
       "t": "A language group practices a letter to a friend at home",
       "b": 1,
       "why": "The group is only practicing, so comments are more useful than proof."
      },
      {
       "t": "A crane driver gets a license",
       "b": 0,
       "why": "Other people can get hurt if the crane driver isn’t good enough."
      },
      {
       "t": "A history group collects questions for a museum visit",
       "b": 1,
       "why": "Nobody has to prove anything here. The group just needs useful questions."
      },
      {
       "t": "A result decides who gets the last place in a paid training program",
       "b": 0,
       "why": "The result matters to every person who applies, so the check has to be fair, and you have to be sure who did the work."
      }
     ]
    },
    {
     "id": "c1u4-l5-x2",
     "after": 0,
     "type": "mcq",
     "q": "An AI detector says “82% AI” about an essay. What do you know?",
     "options": [
      {
       "t": "That 82% of the sentences were written by a tool",
       "why": "Nobody counted or checked the sentences to get this number."
      },
      {
       "t": "That a program found the text similar to AI text. No more than that",
       "ok": true,
       "why": "The detector can be wrong in both directions, so its number isn’t proof."
      },
      {
       "t": "That the writer broke the rules of the course",
       "why": "Even if the writer used a tool, the rules may have allowed it."
      },
      {
       "t": "That the essay is weak",
       "why": "The number doesn’t tell you if the essay is good or weak."
      }
     ]
    },
    {
     "id": "c1u4-l5-x3",
     "after": 3,
     "type": "number",
     "q": "You want to talk with each person about their project. There are 32 people. Each talk takes 5 minutes, and after every talk you need one minute to write a note. How many minutes do you need in total?",
     "answer": 192,
     "tol": 0.5,
     "unit": "minutes",
     "why": "You need 5 + 1 = 6 minutes for each person. 32 × 6 = 192 minutes, a little more than three hours. So you’d do this for one important project, or with a few people each week.",
     "wrongs": [
      {
       "v": 160,
       "tol": 0.5,
       "why": "You counted only the talking: 32 × 5. Add one minute for each note."
      },
      {
       "v": 161,
       "tol": 0.5,
       "why": "You added only one minute. You need one minute after every talk."
      },
      {
       "v": 37,
       "tol": 0.5,
       "why": "You added 32 and 5. Every person needs this time, so multiply."
      }
     ]
    },
    {
     "id": "c1u4-l5-x4",
     "after": 4,
     "type": "spot",
     "q": "Someone wrote rules about AI for their tasks. Tap the ones that are clear enough to follow.",
     "ask": "clear enough to follow",
     "parts": [
      {
       "t": "Be sensible with AI.",
       "flag": false,
       "why": "Two sensible people could read this and do opposite things."
      },
      " ",
      {
       "t": "You may translate single words with a tool, but write the sentences yourself.",
       "flag": true,
       "why": "People know what they may do with a tool and what they have to do themselves."
      },
      " ",
      {
       "t": "Don’t overuse it.",
       "flag": false,
       "why": "How much is too much? Nobody can know that from this rule."
      },
      " ",
      {
       "t": "Use any tool, and write one line at the end about what it did.",
       "flag": true,
       "why": "People may use any tool, and they know what they have to write about it."
      },
      " ",
      {
       "t": "AI is allowed where appropriate.",
       "flag": false,
       "why": "Who decides what’s appropriate? The reader has to guess what you think."
      }
     ]
    },
    {
     "id": "c1u4-l5-x5",
     "after": 5,
     "type": "order",
     "q": "You suspect that an AI tool wrote someone’s homework, although your rule allowed no AI. Put the steps in a fair order.",
     "items": [
      {
       "t": "Read the work and your own rule again",
       "why": "First make sure that your rule was clear and that the work really breaks it."
      },
      {
       "t": "Ask the person for a private talk",
       "why": "If you ask in front of the group, you’re already punishing the person."
      },
      {
       "t": "Let them explain how they did it, and ask about one choice",
       "why": "Listen to the person before you decide anything."
      },
      {
       "t": "Decide, by the rules of your school or group",
       "why": "Now you’ve heard the person, so you can decide."
      },
      {
       "t": "Think about whether the task needs a change",
       "why": "A better task helps the next group, whatever happened this time."
      }
     ]
    },
    {
     "id": "c1u4-l5-x6",
     "after": 3,
     "type": "mcq",
     "q": "A course for tour guides ends with a written essay at home: *Describe a good tour.* The organizer has to decide who may lead groups. Which change helps most?",
     "options": [
      {
       "t": "Ask for 2,000 words where it was 500, so that it takes more work",
       "why": "A tool can easily write a longer text, and you still don’t see if the person can guide a group."
      },
      {
       "t": "Add the sentence “AI is strictly forbidden” in red",
       "why": "Nobody can check if people follow this rule, and an important decision depends on it."
      },
      {
       "t": "Run each essay through two detectors and compare them",
       "why": "If two scores are unreliable, you can’t trust them more just because there are two."
      },
      {
       "t": "Each person guides the organizer for five minutes",
       "ok": true,
       "why": "The organizer can see who does it and if they can guide people."
      }
     ]
    },
    {
     "id": "c1u4-l5-x7",
     "after": 7,
     "type": "explain",
     "q": "Change this homework for a cooking group so that it stays useful when everyone has an AI tool: *Write a text about why we cook rice in different ways.* Add a one-sentence AI rule. No official decision depends on it.",
     "size": "2–4 sentences",
     "model": "Ask two people how they cook rice at home, and cook it one of those ways. Write down what was different from your own way, and what you’d keep. AI rule: use a tool for spelling if you like, but the two people and the rice have to be real.",
     "points": [
      "The task needs real people, things or choices",
      "It still fits the topic of cooking rice",
      "The AI rule says what’s allowed and what isn’t"
     ]
    }
   ],
   "apply": {
    "intro": "Choose a task from your own teaching, or from a course that you’ve taken. The second task works without any AI account.",
    "tasks": [
     {
      "t": "Which kind of task is it?",
      "how": [
       "Write down what you need to know about the person, and who relies on the result.",
       "Decide: supervised check or open task.",
       "If you have a tool and want to, give it the task. How far does it get? Don’t type in anybody’s name or work.",
       "Change one thing in the task so that it fits its kind."
      ],
      "write": "I need to know … Somebody relies on it: yes / no. My change: …"
     },
     {
      "t": "Write three rules",
      "how": [
       "Write one AI rule for a task with none, one for a task with some steps, and one for a free task.",
       "Add the reason to each.",
       "Read them to somebody. Ask: “What would you be allowed to do?”"
      ],
      "write": "None: … Some steps: … Free: …"
     }
    ],
    "proof": "One task that you’ve changed, and an AI rule that another person understood correctly."
   },
   "sources": [
    {
     "t": "Scarfe and others (2024), A real-world test of artificial intelligence infiltration of a university examinations system: A “Turing Test” case study, PLOS ONE",
     "url": "https://doi.org/10.1371/journal.pone.0305354"
    },
    {
     "t": "Weber-Wulff and others (2023), Testing of detection tools for AI-generated text, International Journal for Educational Integrity",
     "url": "https://doi.org/10.1007/s40979-023-00146-z"
    },
    {
     "t": "Dawson and others (2024), Validity matters more than cheating, Assessment & Evaluation in Higher Education",
     "url": "https://doi.org/10.1080/02602938.2024.2386662"
    },
    {
     "t": "Liang and others (2023), GPT detectors are biased against non-native English writers, Patterns",
     "url": "https://doi.org/10.1016/j.patter.2023.100779"
    },
    {
     "t": "Corbin, Dawson and Liu (2025), Talk is cheap: why structural assessment changes are needed for a time of GenAI, Assessment & Evaluation in Higher Education",
     "url": "https://doi.org/10.1080/02602938.2025.2503964"
    },
    {
     "t": "University of Sydney, Frequently asked questions about the two-lane approach to assessment in the age of AI",
     "url": "https://educational-innovation.sydney.edu.au/teaching@sydney/frequently-asked-questions-about-the-two-lane-approach-to-assessment-in-the-age-of-ai/"
    }
   ]
  },
  {
   "id": "c1u4-l6",
   "title": "Hands-on: Repair a bad quiz",
   "minutes": 60,
   "goals": [
    "Mark up a quiz and name what’s wrong with each question",
    "Rewrite it for one clear goal, with a reply to each wrong answer",
    "Read the answers of a small group, and decide what to change",
    "Repair a quiz of your own"
   ],
   "hook": {
    "q": "Twelve people take a new quiz. In question 3, the four people with the best results all choose C. The answer sheet says B. What do you check first?",
    "options": [
     "What those four people misunderstood",
     "The answer sheet",
     "Whether the question was too hard"
    ],
    "answer": 1,
    "reveal": "**The answer sheet.** When the people who know the subject best all choose the same “wrong” option, the mistake may be yours. It takes a minute to check, and it happens to careful writers, too. If the sheet is right, read the stem again. Perhaps it can be understood in two ways."
   },
   "learn": [
    {
     "h": "The quiz to repair",
     "body": [
      {
       "lead": "This quiz belongs to a free online lesson about bicycles. The retired engineer wrote it late one evening, and it has plenty of problems."
      },
      {
       "ex": "BICYCLE TEST! 10 points each. One try only.\n\n1. Tires: A) should be pumped up until they reach the range of numbers that’s printed on the side of the tire. B) are round. C) never need air. D) All of the above.\n\n2. In which decade did the “safety bicycle”, with two wheels of similar size, appear? A) 1850s. B) 1880s. C) 1920s.\n\n3. Which is NOT a part that you shouldn’t check before a ride? A) The bell. B) The brakes. C) The saddle.\n\n4. You squeeze the front brake and push the bicycle forward. The front wheel still turns. A) Sing a song. B) Have the brake fixed before you ride. C) Eat lunch.\n\n5. True or false: a clean chain runs well, and all tires need the same amount of air.\n\nYou have ___ points. Goodbye!",
       "label": "Practice text: the bad quiz"
      },
      "The goal of the lesson is this: *Before a ride, people check air, brakes, chain and wheels, and decide whether to ride.* Keep that sentence next to the quiz. You’ll need it for every question."
     ]
    },
    {
     "h": "Step 1: What’s this quiz for?",
     "body": [
      "Nobody gets a license here. Nobody else sees the result. People do it alone, on a phone, to find out whether they’ve understood. So the job is **practice**.",
      "Then three things at the top are wrong already: the word *test*, the points, and *one try only*. And at the bottom, *Goodbye!* leaves people alone with their mistakes."
     ]
    },
    {
     "h": "Step 2: Your turn with the red pen",
     "body": [
      "Read the five questions as three different people, one after the other:",
      {
       "ol": [
        "**The guesser** knows nothing about bicycles. Where can they score anyway?",
        "**The expert** knows it all. Where would they hesitate, because the question is unclear?",
        "**The goal keeper** holds the sentence with the goal. Which question doesn’t belong to it?"
       ]
      },
      "Write at least one problem for each question. Do it now, before you read on. If you like, note which of the three people found it.",
      {
       "h": "Check Your turn"
      },
      {
       "table": [
        [
         "Question",
         "What’s wrong",
         "Who notices"
        ],
        [
         "1",
         "The key is much longer than the rest. B is silly but true. *Never* in C. D doesn’t work, since C is false. The stem is one word.",
         "The guesser"
        ],
        [
         "2",
         "It’s about history. You can check a bicycle well without knowing it.",
         "The goal keeper"
        ],
        [
         "3",
         "Two negatives. Turned around, it asks what you *should* check, and all three answers could be right.",
         "The expert"
        ],
        [
         "4",
         "The situation is good! But A and C are jokes, so there’s nothing to decide.",
         "The guesser"
        ],
        [
         "5",
         "Two statements in one. The first is true, and the second is false. What should people tap?",
         "The expert"
        ]
       ]
      },
      "Did you find something else? The quiz is missing a thing, too. Nobody ever touches a bicycle."
     ]
    },
    {
     "h": "Step 3: Cut, rewrite, reply",
     "body": [
      "Question 2 goes. It could be a nice line in the lesson. Questions 3 and 5 become something that people do with their hands. Here are the first three questions of the new version, with the replies.",
      {
       "ex": "**Practice: Ready to ride?** Try as often as you like. Nobody sees your answers but you.\n\n**1. How do you know how much air a tire needs?**\nA) The pump gets hard to push. → That tells you there’s *some* air in it. How much is right depends on the tire. Look at its side: can you find numbers?\nB) It’s usually printed on the side of the tire. → Yes. Pump to that number or range, and measure with a gauge if you can.\nC) It’s the same for every bicycle. → It would be easier! But tires differ, and so does the right amount. Where could a tire tell you its own number?",
       "label": "The repaired quiz, part 1"
      },
      {
       "ex": "**2. You squeeze the front brake and push the bicycle forward. The front wheel still turns. What now?**\nA) Ride, but use only the back brake. → Two brakes are there for a reason. If one fails on a hill, you need the other. What has to happen before you ride?\nB) Don’t ride until it’s fixed. → Yes. It’s the one decision that you never put off.\nC) Pump up the front tire. → Air matters, but it doesn’t stop the wheel. Which part should be holding it?\n\n**3. The lever that holds the front wheel is open. What do you do first?**\nA) Take the lever off. → It holds the wheel in place, so it has to stay.\nB) Close it firmly, and test the wheel. → Yes. If you aren’t sure that it’s tight, ask someone who knows, before you ride.\nC) Ride slowly for a few meters. → The wheel could come loose while you’re on it. Test it standing still.",
       "label": "The repaired quiz, part 2"
      },
      "Now look for the clues again. In each question, the options are about equally long. Each wrong one is something that a sensible beginner might do. And nobody has to know the word *quick-release*."
     ]
    },
    {
     "h": "Step 4: Add a hands-on task",
     "body": [
      "The goal says *check* and *decide*. Three questions on a phone can’t show that. So the last part of the quiz is a small task:",
      {
       "ex": "**4. Go to a real bicycle.** Check air, brakes, chain and wheels, and say aloud what you see. Then finish this sentence: “I would ride it / I wouldn’t ride it, because…” Is there something that you can’t judge? Then the right answer is: “I’ll ask first.”",
       "label": "The repaired quiz, part 3"
      },
      "In an online course, the engineer can’t watch. For practice, that’s fine. If somebody needed proof, it would take a supervised check, as in the last lesson."
     ]
    },
    {
     "h": "Step 5: Let people answer, then read the pattern",
     "body": [
      "First, give the quiz to two or three people, and watch where they stop. How to do that well is a topic for Unit 7. Later, when a group has answered, count how many chose each option. This is called **[[teach-item-analysis|item analysis]]**. You don’t need any statistics for it.",
      {
       "fig": "<svg viewBox=\"0 0 340 292\"><text x=\"16\" y=\"20\">1. How much air?</text><text class=\"s\" x=\"16\" y=\"40\">A</text><rect class=\"d-gold\" x=\"40\" y=\"29\" width=\"90\" height=\"14\" rx=\"3\"/><text class=\"s\" x=\"138\" y=\"40\">5</text><text class=\"s\" x=\"16\" y=\"60\">B</text><rect class=\"d-sage\" x=\"40\" y=\"49\" width=\"108\" height=\"14\" rx=\"3\"/><text class=\"s\" x=\"156\" y=\"60\">6  (key)</text><text class=\"s\" x=\"16\" y=\"80\">C</text><rect class=\"d-gold\" x=\"40\" y=\"69\" width=\"18\" height=\"14\" rx=\"3\"/><text class=\"s\" x=\"66\" y=\"80\">1</text><text x=\"16\" y=\"112\">2. The brake doesn’t hold</text><text class=\"s\" x=\"16\" y=\"132\">A</text><rect class=\"d-gold\" x=\"40\" y=\"121\" width=\"2\" height=\"14\" rx=\"3\"/><text class=\"s\" x=\"50\" y=\"132\">0</text><text class=\"s\" x=\"16\" y=\"152\">B</text><rect class=\"d-sage\" x=\"40\" y=\"141\" width=\"216\" height=\"14\" rx=\"3\"/><text class=\"s\" x=\"264\" y=\"152\">12  (key)</text><text class=\"s\" x=\"16\" y=\"172\">C</text><rect class=\"d-gold\" x=\"40\" y=\"161\" width=\"2\" height=\"14\" rx=\"3\"/><text class=\"s\" x=\"50\" y=\"172\">0</text><text x=\"16\" y=\"204\">3. The open wheel lever</text><text class=\"s\" x=\"16\" y=\"224\">A</text><rect class=\"d-gold\" x=\"40\" y=\"213\" width=\"72\" height=\"14\" rx=\"3\"/><text class=\"s\" x=\"120\" y=\"224\">4</text><text class=\"s\" x=\"16\" y=\"244\">B</text><rect class=\"d-sage\" x=\"40\" y=\"233\" width=\"72\" height=\"14\" rx=\"3\"/><text class=\"s\" x=\"120\" y=\"244\">4  (key)</text><text class=\"s\" x=\"16\" y=\"264\">C</text><rect class=\"d-gold\" x=\"40\" y=\"253\" width=\"72\" height=\"14\" rx=\"3\"/><text class=\"s\" x=\"120\" y=\"264\">4</text><text class=\"s\" x=\"170\" y=\"284\" text-anchor=\"middle\">Practice numbers: 12 people, one answer each</text></svg>",
       "alt": "Answers of 12 people to three questions. Question 1, how much air: A 5, B 6, C 1, and B is the key. Question 2, the brake doesn’t hold: A 0, B 12, C 0, and B is the key. Question 3, the open wheel lever: A 4, B 4, C 4, and B is the key.",
       "cap": "Three questions, three patterns."
      },
      {
       "list": [
        "**Question 1: one wrong option is popular.** Five people think that a hard pump means enough air. The question works well. The *lesson* needs another look at that point.",
        "**Question 2: everybody is right.** They may have learned it, or the options may give it away. Ask one person, “Why not A?”",
        "**Question 3: the answers are spread evenly.** It looks like guessing. Perhaps the lesson never showed that lever, or nobody understood the stem."
       ]
      },
      "With 12 people, chance plays a large part. So a pattern is a reason to read the question again and to ask someone. It isn’t proof."
     ]
    },
    {
     "h": "Now your own",
     "body": [
      "Take a quiz of your own, or the spare one in the Apply part. Work through it in this order:",
      {
       "ol": [
        "Write the goal, and the job: practice or test.",
        "Read it as the guesser, the expert and the goal keeper.",
        "Cut every question that doesn’t serve the goal.",
        "Rewrite the rest. Two good distractors are enough.",
        "Write a reply for each option.",
        "Add something to do, if the goal is something that people do.",
        "Check your answer sheet. Then ask two people to try the quiz."
       ]
      },
      {
       "table": [
        [
         "Easy to get wrong",
         "A better way"
        ],
        [
         "Repairing the wording before looking at the goal",
         "The goal first. You may not need the question at all"
        ],
        [
         "Keeping a question because it took an hour to write",
         "Put it into a file for another lesson"
        ],
        [
         "Making everything harder at the same time",
         "Remove the clues first, and see how people do"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      "Large testing programs often try out new questions before they count. App makers can look at the question where most people give up. And in a village school, a teacher reads yesterday’s slates and says, “I asked that badly. Let’s do it again.”",
      {
       "key": "Goal and job first. Then read as a guesser, an expert and a goal keeper. Cut, rewrite, reply, add a hands-on task, and let real answers show you what to change next."
      },
      "In Unit 5, you’ll make the materials around the quiz: pages, pictures, short videos.",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "teach-item-analysis",
        "teach-answer-clue",
        "teach-distractor"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "c1u4-l6-x1",
     "after": 2,
     "type": "match",
     "q": "Match each quiz problem with its repair.",
     "pairs": [
      [
       "*Which is NOT unsafe?*",
       "Ask what’s safe, in positive words",
       "A question with two negatives tests if people read patiently. It doesn’t test if they know what’s safe."
      ],
      [
       "*True or false: soap cleans, and water is dry*",
       "Make two questions, or drop one half",
       "The first half is true and the second half is false, so people can’t give one answer."
      ],
      [
       "The key has 25 words, and the others have 4",
       "Shorten the key",
       "If the key is much longer, a guesser can see where to tap."
      ],
      [
       "*Well done!* or *Wrong!* after each answer",
       "Add a reason to each option",
       "People learn very little if they only hear that they’re right or wrong."
      ]
     ]
    },
    {
     "id": "c1u4-l6-x2",
     "after": 2,
     "type": "spot",
     "q": "A quiz for volunteers who open and close a village hall. The goal: *They can lock up safely alone.* Tap the questions that don’t serve the goal.",
     "ask": "doesn’t serve the goal",
     "parts": [
      {
       "t": "1. You smell gas in the kitchen. What do you do first?",
       "flag": false,
       "why": "Volunteers are alone in the hall, so this could really happen to them."
      },
      " ",
      {
       "t": "2. Who painted the picture in the entrance?",
       "flag": true,
       "why": "It’s nice to know, but volunteers can lock up without it."
      },
      " ",
      {
       "t": "3. The last guest is still in the restroom. What do you check before you lock the door?",
       "flag": false,
       "why": "Volunteers have to do this whenever they lock up."
      },
      " ",
      {
       "t": "4. In which year was the roof repaired?",
       "flag": true,
       "why": "Nobody needs this fact when they lock up at ten in the evening."
      },
      " ",
      {
       "t": "5. Where’s the main switch for the lights?",
       "flag": false,
       "why": "Volunteers need the switch every time they open or close the hall."
      }
     ]
    },
    {
     "id": "c1u4-l6-x3",
     "after": 5,
     "type": "mcq",
     "q": "Twenty people answer a question with the key A. The result: A 6, B 13, C 1. The answer sheet is right, and people say that the question is clear. What does it tell you?",
     "options": [
      {
       "t": "The question is bad, so delete it",
       "why": "The question is clear, and it shows you a mistake that many people share, so it’s very useful."
      },
      {
       "t": "Many people share the idea behind B, so teach that point again",
       "ok": true,
       "why": "Now you know what you have to explain again, and to whom."
      },
      {
       "t": "Option C should become the key next time",
       "why": "The key has to be true. It doesn’t matter how many people choose it."
      },
      {
       "t": "Thirteen people didn’t pay attention during the whole lesson and should repeat it alone",
       "why": "If so many people choose the same option, look at your lesson first."
      }
     ]
    },
    {
     "id": "c1u4-l6-x4",
     "after": 6,
     "type": "order",
     "q": "Put the steps of the repair in order.",
     "items": [
      {
       "t": "Write down the goal, and whether it’s practice or a test",
       "why": "You need the goal for all of the other steps."
      },
      {
       "t": "Cut the questions that don’t serve the goal",
       "why": "If you do this early, you don’t repair a question that you don’t need."
      },
      {
       "t": "Rewrite the questions that stay",
       "why": "Now you spend your time only on questions that you’ll keep."
      },
      {
       "t": "Write a reply to each option",
       "why": "Wait until the options are final, or you’ll have to write new replies."
      },
      {
       "t": "Ask two people to try it",
       "why": "The quiz should be finished enough for somebody else to use it."
      },
      {
       "t": "Count the answers of the first group, and look for patterns",
       "why": "You can’t see a pattern until you have answers from more people."
      }
     ]
    },
    {
     "id": "c1u4-l6-x5",
     "after": 5,
     "type": "number",
     "q": "In a group of 25 people, 15 chose the key. What percentage is that?",
     "answer": 60,
     "tol": 0.1,
     "unit": "%",
     "why": "15 ÷ 25 = 0.6, which is 60%. Test makers call this share the *difficulty* of a question, although a high number means that the question was easy for the group.",
     "wrongs": [
      {
       "v": 40,
       "tol": 0.1,
       "why": "You worked out the share of people who did *not* choose the key: 10 of 25."
      },
      {
       "v": 15,
       "tol": 0.1,
       "why": "This is the number of people. Divide it by 25, and multiply by 100."
      },
      {
       "v": 0.6,
       "tol": 0.01,
       "why": "You divided correctly. Now write 0.6 as a percentage: 60%."
      }
     ]
    },
    {
     "id": "c1u4-l6-x6",
     "after": 3,
     "type": "mcq",
     "q": "The stem: *You smell smoke in the laundry room. What do you do first?* The key: *Get everyone out.* Which distractor is the best one?",
     "options": [
      {
       "t": "Dance",
       "why": "This is a joke, so nobody will choose it, and guessing gets easier."
      },
      {
       "t": "Never go into a laundry room again in your whole life",
       "why": "The option is silly, and the word *never* shows guessers that it’s wrong."
      },
      {
       "t": "Look for the cause yourself",
       "ok": true,
       "why": "Many people would really want to look first. If they choose this, you find a dangerous mistake."
      },
      {
       "t": "Get everybody out",
       "why": "This means the same as the key, so there would be two right answers."
      }
     ]
    },
    {
     "id": "c1u4-l6-x7",
     "after": 3,
     "type": "explain",
     "q": "Repair this practice question for the goal *people can keep a sourdough starter alive*: *Sourdough: A) is old. B) A starter that’s kept at room temperature usually needs fresh flour and water once or twice a day. C) is never sour.* Write a stem, three options, and a reply to one wrong option.",
     "size": "1 question and 1 reply",
     "model": "Your starter has been on the kitchen table for a day. What does it need now? A) Fresh flour and water. B) A spoon of salt. C) Nothing until next week. Reply to C: It may look quiet, but it’s alive, and at room temperature it uses up its food quickly. In the fridge, it could wait longer. Where is yours?",
     "points": [
      "The stem describes one situation and asks one thing",
      "The options have a similar length and kind",
      "The reply names the thought and gives a next step"
     ]
    }
   ],
   "apply": {
    "intro": "Repair one quiz from start to finish. If you have none, use the spare one.",
    "tasks": [
     {
      "t": "The repair",
      "how": [
       "Use your own quiz, or this spare one. Its goal: *Neighbors can look after my plants for a week.*",
       "Spare 1: *Plants: A) need water, but only when the soil feels dry about a finger deep, for most of the plants in my home. B) are green. C) never need water.*",
       "Spare 2: *Which isn’t a place where you shouldn’t put the cactus? A) The dark hall. B) The sunny window. C) The fridge.*",
       "Spare 3: *What’s the Latin name of my fern?*",
       "Go through the seven steps of the lesson. Write the new version by hand or on a screen."
      ],
      "write": "Goal and job: … I cut … because … New question 1: … Replies: …"
     },
     {
      "t": "Two people, a few answers",
      "how": [
       "Ask two people to try your version. Tell them that you’re testing the quiz, and not them.",
       "Note only the answers and the places where they hesitated. No names needed.",
       "Change one thing."
      ],
      "write": "They hesitated at … I changed …"
     }
    ],
    "proof": "A repaired quiz with a goal, replies to every option, and one change that came from a real person’s answer."
   },
   "sources": [
    {
     "t": "Haladyna, Downing and Rodriguez (2002), A Review of Multiple-Choice Item-Writing Guidelines for Classroom Assessment, Applied Measurement in Education",
     "url": "https://doi.org/10.1207/S15324818AME1503_5"
    },
    {
     "t": "Van der Kleij, Feskens and Eggen (2015), Effects of Feedback in a Computer-Based Learning Environment on Students’ Learning Outcomes, Review of Educational Research",
     "url": "https://doi.org/10.3102/0034654314564881"
    },
    {
     "t": "National Highway Traffic Safety Administration (US), Bicycle Safety: Pre-Ride Safety Check",
     "url": "https://www.nhtsa.gov/document/bike-safety-pre-ride-bicycle-safety-check"
    },
    {
     "t": "Al-Faris and others (2010), A practical discussion to avoid common pitfalls when constructing multiple choice questions items, Journal of Family and Community Medicine",
     "url": "https://doi.org/10.4103/1319-1683.71992"
    }
   ]
  }
 ],
 "checkpoint": [
  "c1u4-q02",
  "c1u4-q05",
  "c1u4-q08",
  "c1u4-q11",
  "c1u4-q14",
  "c1u4-q17",
  "c1u4-q20",
  "c1u4-q23",
  "c1u4-q26",
  "c1u4-q29",
  "c1u4-q32",
  "c1u4-q35"
 ],
 "cpBank": [
  {
   "id": "c1u4-cp01",
   "lesson": "c1u4-l1",
   "level": 1,
   "q": "Which sentence describes the job of practice?",
   "options": [
    {
     "t": "It decides who moves up",
     "why": "If the result decides something, it’s a test."
    },
    {
     "t": "It helps people learn",
     "ok": true,
     "why": "In practice, people can get hints and reasons, and they can try again."
    },
    {
     "t": "It shows managers who is the best",
     "why": "Practice isn’t there to put people in order from best to worst."
    },
    {
     "t": "It fills the time at the end of a lesson",
     "why": "Practice is too useful to be only a way to fill time."
    }
   ]
  },
  {
   "id": "c1u4-cp02",
   "lesson": "c1u4-l1",
   "level": 3,
   "q": "A choir leader must decide who can sing a solo next week. Which plan is the most sensible?",
   "options": [
    {
     "t": "A written quiz about famous singers, because it’s quick to grade",
     "why": "You’d find out who knows famous singers, but not who can sing."
    },
    {
     "t": "A surprise audition tonight, with no warm-up",
     "why": "You’d also test who has good nerves and good luck."
    },
    {
     "t": "Everyone who’s interested sings the piece on Friday, after practicing it with comments",
     "ok": true,
     "why": "The singers do what they’ll have to do next week, and they’ve had time to prepare."
    },
    {
     "t": "The leader chooses from memory",
     "why": "People usually remember the loudest and best-known singers, so this isn’t fair to the others."
    }
   ]
  },
  {
   "id": "c1u4-cp03",
   "lesson": "c1u4-l2",
   "level": 1,
   "q": "According to the review of 80 years of research, how many options does a question usually need?",
   "options": [
    {
     "t": "Two, so that people can answer quickly",
     "why": "With two options, people get half of their guesses right."
    },
    {
     "t": "Three",
     "ok": true,
     "why": "In most cases, it’s enough to have one key and two distractors that people could believe."
    },
    {
     "t": "Five, because guessing gets too easy with fewer",
     "why": "Few people choose the extra options."
    },
    {
     "t": "As many as you have ideas for",
     "why": "If the extra options are weak, people only have more to read."
    }
   ]
  },
  {
   "id": "c1u4-cp04",
   "lesson": "c1u4-l2",
   "level": 2,
   "q": "The stem ends: *This tool is called an…* Only one option begins with a vowel. What’s the problem?",
   "options": [
    {
     "t": "The grammar gives away the key",
     "ok": true,
     "why": "“An” goes before a vowel, so people can find the key even if they don’t know the tool."
    },
    {
     "t": "The stem is too short for a real test",
     "why": "The length of the stem isn’t the problem here."
    },
    {
     "t": "The question has too few options to choose from",
     "why": "If you added more options, people could still see the clue."
    },
    {
     "t": "Tools can’t be tested with questions",
     "why": "You can ask questions about a tool. But if you want to know if people can use it, watch them."
    }
   ]
  },
  {
   "id": "c1u4-cp05",
   "lesson": "c1u4-l3",
   "level": 1,
   "q": "Why should a multiple-choice practice quiz always end with the right answers?",
   "options": [
    {
     "t": "Because people like to see a long page at the end",
     "why": "The length of the page isn’t the reason."
    },
    {
     "t": "Because the law in most countries asks for it",
     "why": "The reason has to do with learning, not with the law."
    },
    {
     "t": "Because wrong options can stay in memory as if they were true",
     "ok": true,
     "why": "If people see the right answers, they’re less likely to remember the wrong ones."
    },
    {
     "t": "Because it makes the quiz look finished",
     "why": "How the quiz looks isn’t the reason."
    }
   ]
  },
  {
   "id": "c1u4-cp06",
   "lesson": "c1u4-l3",
   "level": 2,
   "q": "Which sentence is the best last line of a reply to someone who added 1/2 and 1/3 and got 2/5?",
   "options": [
    {
     "t": "Please be more careful with fractions from now on.",
     "why": "The person doesn’t learn what to do, and being *careful* wouldn’t have helped."
    },
    {
     "t": "Fold one paper strip in halves and one in thirds. Is 2/5 more than 1/2?",
     "ok": true,
     "why": "When the person folds the strips, they can see the problem themselves."
    },
    {
     "t": "Fractions like these will be in the test on Friday, so practice them well.",
     "why": "The person feels more pressure but doesn’t get any help."
    },
    {
     "t": "The answer is 5/6.",
     "why": "The answer is right, but now the person has nothing left to think about."
    }
   ]
  },
  {
   "id": "c1u4-cp07",
   "lesson": "c1u4-l4",
   "level": 2,
   "q": "When should people see the rubric for their project?",
   "options": [
    {
     "t": "After the grades, so that they can understand their result",
     "why": "At that point, people can’t use it for this project anymore."
    },
    {
     "t": "Only if they ask for it",
     "why": "Confident people will ask for it, and shy people won’t."
    },
    {
     "t": "With the task, before they start",
     "ok": true,
     "why": "People can use the rubric to check their own draft."
    },
    {
     "t": "Never, because they would only work for the points",
     "why": "The points should describe the goal, so it’s fine if people work for them."
    }
   ]
  },
  {
   "id": "c1u4-cp08",
   "lesson": "c1u4-l4",
   "level": 3,
   "q": "In the study in India, what does it mean that the details on the cover were given *by chance*?",
   "options": [
    {
     "t": "The researchers forgot to write down who the children were",
     "why": "The researchers planned this, and chance was part of the design."
    },
    {
     "t": "The label, and not the work, explains the gap in the grades",
     "ok": true,
     "why": "The labels were mixed by chance, so on average the work was equally good in each group."
    },
    {
     "t": "The teachers could choose which papers they wanted to grade",
     "why": "The words *by chance* are about the details on the cover, not about the teachers’ choice."
    },
    {
     "t": "The children with better papers got higher-caste labels",
     "why": "If you give out the labels by chance, this can’t be the reason."
    }
   ]
  },
  {
   "id": "c1u4-cp09",
   "lesson": "c1u4-l5",
   "level": 1,
   "q": "What did the test of 14 detection tools in 2023 conclude?",
   "options": [
    {
     "t": "They’re reliable if you use two of them together",
     "why": "The researchers didn’t find the tools reliable."
    },
    {
     "t": "They’re neither accurate nor reliable",
     "ok": true,
     "why": "The tools often make mistakes, so a score from them can’t be proof."
    },
    {
     "t": "They only fail with very short texts",
     "why": "The tools had problems with texts in general, and even more when the texts were reworded."
    },
    {
     "t": "They work for people, but not for machines",
     "why": "The tools should tell people’s texts from machines’ texts, and they weren’t good at that."
    }
   ]
  },
  {
   "id": "c1u4-cp10",
   "lesson": "c1u4-l5",
   "level": 3,
   "q": "A teacher makes homework more and more complicated, so that AI tools fail. What’s the likely result?",
   "options": [
    {
     "t": "Honest people have the hardest time, and tools soon catch up",
     "ok": true,
     "why": "The homework no longer fits its goal, and after a short time the tools can do it anyway."
    },
    {
     "t": "Everybody learns faster, because hard tasks are better tasks",
     "why": "A task can be hard and still not be useful."
    },
    {
     "t": "Nobody will ever use a tool again for that course",
     "why": "There are new tools all the time, and people find new ways to use them."
    },
    {
     "t": "The teacher can now trust the results completely",
     "why": "The teacher still can’t see what happens at home."
    }
   ]
  },
  {
   "id": "c1u4-cp11",
   "lesson": "c1u4-l6",
   "level": 2,
   "q": "You read your quiz as *the guesser*. What are you looking for?",
   "options": [
    {
     "t": "Points that somebody can get without knowing the subject",
     "ok": true,
     "why": "A guesser can use the length, the grammar, silly options and words like *never*."
    },
    {
     "t": "Words that are missing from the dictionary",
     "why": "A proofreader looks for these words."
    },
    {
     "t": "Questions that even an expert can’t answer",
     "why": "You find those when you read the quiz as the expert."
    },
    {
     "t": "Facts that would be interesting for the group",
     "why": "A question can be interesting and still be easy to guess."
    }
   ]
  },
  {
   "id": "c1u4-cp12",
   "lesson": "c1u4-l6",
   "level": 2,
   "q": "Thirty people answer a question with three options. The result: 10, 11 and 9. What does this pattern suggest?",
   "options": [
    {
     "t": "Everyone has understood the point",
     "why": "In that case, most people would have chosen the key."
    },
    {
     "t": "One strong wrong idea is shared by the group",
     "why": "In that case, many more people would have chosen one of the wrong options."
    },
    {
     "t": "Many people may have been guessing",
     "ok": true,
     "why": "Maybe nobody taught this point, or the stem is unclear."
    },
    {
     "t": "The key was in the wrong place on the page",
     "why": "The answers wouldn’t be so even just because of the key’s place."
    }
   ]
  }
 ],
 "codex": [
  {
   "id": "teach-practice-or-test",
   "title": "Practice or test: choose the job first",
   "aka": [
    "formative and summative assessment",
    "low-stakes quiz"
   ],
   "tags": [
    "teaching",
    "tests",
    "practice"
   ],
   "summary": "Practice helps people learn. A test finds out what they can do, for a decision. The two need different designs.",
   "levels": {
    "starter": [
     "Before you write a question, ask what it’s for.",
     {
      "list": [
       "**Practice** helps people learn. Mistakes are welcome, help is allowed, and there’s another try.",
       "**A test** finds out what a person can do now, because somebody has to decide something: who gets the license, who can work alone."
      ]
     },
     "Think of a swimming teacher. In the lesson, there’s a hand under your back. On the day of the test, you swim alone.",
     "Trouble starts when the two get mixed. If every small exercise is graded, people hide what they don’t know. If a test is full of hints, it can’t tell you who is ready.",
     "So use a lot of practice, with comments and no grades. Use few tests, and announce them. And after a *not yet*, offer more practice and a new try."
    ],
    "builder": [
     "Teachers often say **formative assessment** for checks that guide the next step, and **summative assessment** for checks that sum up what someone has learned. The names describe how you *use* the result. The same ten questions can do either job.",
     {
      "table": [
       [
        "Ask",
        "If it’s practice",
        "If it’s a test"
       ],
       [
        "What depends on it?",
        "The next lesson",
        "A decision about a person"
       ],
       [
        "What help is there?",
        "Whatever moves people forward",
        "What the real situation allows"
       ],
       [
        "What happens with a wrong answer?",
        "A reason, and another try",
        "It counts, and the reason comes later"
       ],
       [
        "Can people see it again?",
        "Yes, several times",
        "A new version"
       ]
      ]
     },
     "**Keep the extras out.** Reading, speed, a device or a certain kind of question can change a score. Leave them in only if they belong to the skill.",
     "**Set the pass mark from the consequences.** What happens if someone passes too early? What if someone fails who is ready? Points that protect people get their own rule: all of them must be right.",
     "**Say it aloud.** Tell people which of the two it is: “This is practice. Nobody sees it but you.” Then keep your word.",
     "**Save your time.** Practice doesn’t have to be collected. Cards, small boards, pairs with an answer sheet, or a look at five papers can tell you what to teach tomorrow."
    ],
    "pro": [
     "**Validity belongs to a use, not to a test.** The Standards for Educational and Psychological Testing (AERA, APA and NCME, 2014) describe validity as the degree to which evidence and theory support an interpretation of scores for a proposed use. A reading test may be a sound basis for choosing a book, and a poor one for choosing a career.",
     "**Two ways to miss.** A test can leave out part of the skill, for example speaking in a language exam (*construct underrepresentation*). Or it can let in something else, such as reading load in a math test (*construct-irrelevant variance*).",
     "**Pass marks need a method.** For high-stakes tests, panels often judge each question: how likely is it that a person who is only just ready would get it right? The Angoff method adds up such judgments. It’s still judgment, so exam bodies record who decided and how, and look at the results.",
     "**Total or hurdle?** With a total score, strength in one part makes up for weakness in another. With a hurdle, each part must be passed. Hurdles protect vital skills, but every extra hurdle also means more people fail by chance. Use few, and allow a second try.",
     "**Grades and practice.** Reviews such as Koenka and others (2021) favor comments over grades for learning and motivation. Studies differ in age, task and kind of comment, and many school systems require grades. When they come is easier to change than whether they come."
    ]
   },
   "related": [
    "teach-choice-question",
    "teach-exercise-feedback",
    "study-practice-test"
   ],
   "sources": [
    {
     "t": "Standards for Educational and Psychological Testing (AERA, APA, NCME, 2014)",
     "url": "https://www.apa.org/science/programs/testing/standards"
    },
    {
     "t": "Koenka and others (2021), grades and comments: a meta-analysis",
     "url": "https://doi.org/10.1080/01443410.2019.1659939"
    },
    {
     "t": "Yang and others (2021), quizzes in classrooms: a meta-analysis",
     "url": "https://doi.org/10.1037/bul0000309"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "teach-choice-question",
   "title": "Writing a multiple-choice question",
   "aka": [
    "multiple-choice question",
    "MCQ",
    "item writing"
   ],
   "tags": [
    "teaching",
    "tests",
    "questions"
   ],
   "summary": "One clear stem, one key, and wrong options that come from real mistakes, with nothing that gives the answer away.",
   "levels": {
    "starter": [
     "A multiple-choice question has a **stem** (the question), a **key** (the right option) and **distractors** (the wrong ones).",
     {
      "ol": [
       "Decide what the question should show.",
       "Write a full question. Better still, describe a small situation.",
       "Write a short right answer.",
       "Write two wrong answers that a beginner could believe.",
       "Cover the options. Could someone who knows the subject answer now?"
      ]
     },
     "Think of a fork in a forest path. If one path is wide and sunny and the others are full of thorns, nobody needs a map. All the paths should look equally good to a person without a map.",
     "So keep the options alike in length, tone and grammar. Leave out jokes, *always* and *never*, and *all of the above*."
    ],
    "builder": [
     "**Distractors from life.** Ask the question without options first, and collect wrong answers. Each distractor should stand for one mistake. Later, when someone chooses it, you know what to explain.",
     {
      "table": [
       [
        "Check",
        "Repair"
       ],
       [
        "The key is the longest",
        "Cut it, or give the others the same detail"
       ],
       [
        "Options of different kinds (a number, a word, a sentence)",
        "Make them all the same kind"
       ],
       [
        "*Which is NOT…*",
        "Ask the positive question, or print NOT in large letters"
       ],
       [
        "Two options overlap, such as *5–10* and *10–15*",
        "Change the borders: *5–9* and *10–14*"
       ],
       [
        "The answer to question 3 is in the text of question 7",
        "Read the whole quiz once, only for this"
       ]
      ]
     },
     "**Three options** are usually enough. A review of 80 years of research (2005) supports three. In a Hong Kong study of four-option questions (2009), only about half of the distractors did their job.",
     "**Order.** Put numbers in order of size. For everything else, mix the place of the key, because writers often hide it in the middle.",
     "**Fit the question to the level.** For beginners, let the distractors be clearly different from the key. Later, move them closer together, so that people have to see a small difference: two similar signs, two similar sounds.",
     "**Limits.** Choosing isn’t making. For skills of the hands or the voice, watch people. For short facts, an open question such as *What’s the word for…?* takes no longer, and nobody can guess from the options."
    ],
    "pro": [
     "**What the guidelines rest on.** Haladyna, Downing and Rodriguez (2002) went through 27 textbooks and 27 newer studies and reviews, and listed 31 guidelines. A rule that many textbooks repeat hasn’t always been tested in an experiment. The number of options is one of the best-studied points.",
     "**What flaws do.** They can make a question easier for people who are good at tests (*testwiseness*), or harder for reasons that have nothing to do with the subject (*irrelevant difficulty*). Downing (2005) found flaws in 36% to 65% of questions on four medical exams, and the flawed ones were up to 15 percentage points harder. Tarrant and Ware (2008) found that flaws let a few more students pass, and that high achievers were the most likely to be hurt by them.",
     "**Best answer or only answer?** In *single best answer* questions, several options may be partly right, and experts have to agree on the best. They suit decisions in medicine, law or teaching. They need more detail in the stem and more than one expert to check the key.",
     "**Numbers to look at later.** *Difficulty* is the share of people who chose the key. *Discrimination* shows whether people with high total scores choose it more often than people with low scores. A question with negative discrimination often has the wrong key, or an unclear stem. With small groups, both numbers jump around, so use them as a reason to read the question again.",
     "**Guessing.** Some exams take away points for wrong answers. This also measures who dares to guess: cautious people may leave more questions blank. More questions are a better protection."
    ]
   },
   "related": [
    "teach-practice-or-test",
    "teach-exercise-feedback"
   ],
   "sources": [
    {
     "t": "Haladyna, Downing and Rodriguez (2002), item-writing guidelines",
     "url": "https://doi.org/10.1207/S15324818AME1503_5"
    },
    {
     "t": "Rodriguez (2005), three options",
     "url": "https://doi.org/10.1111/j.1745-3992.2005.00006.x"
    },
    {
     "t": "Downing (2005), flawed questions in medical exams",
     "url": "https://doi.org/10.1007/s10459-004-4019-5"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "teach-exercise-feedback",
   "title": "Feedback written into an exercise",
   "aka": [
    "explanatory feedback",
    "elaborated feedback"
   ],
   "tags": [
    "teaching",
    "feedback",
    "exercises"
   ],
   "summary": "A prepared reply to each likely answer: name the thought, show the difference, give one next step.",
   "levels": {
    "starter": [
     "When you write an exercise, you can also write what it says back.",
     "“Wrong” says very little. A better reply has three moves:",
     {
      "ol": [
       "**Name the thought.** “You added the minutes as if 100 made an hour.”",
       "**Show the difference.** “An hour has 60 minutes.”",
       "**Give one next step.** “Go to 10:00 first. What’s left?”"
      ]
     },
     "It’s like asking for directions. “You’re lost” is true and useless. “You turned left at the bank. Go back there, and turn right” brings you home.",
     "Reply to right answers as well, in one line, because some of them were lucky guesses. And always show the right answers at the end of practice. If nobody corrects a wrong option, it can stay in memory as if it were true."
    ],
    "builder": [
     "**Start from the mistakes.** You can only answer a thought that you know. Collect wrong answers, and for each one, write “A person who writes this may think that…”",
     {
      "table": [
       [
        "What went wrong",
        "A useful reply"
       ],
       [
        "A rule from somewhere else (0.12 is larger than 0.3)",
        "Show where the rule works, and why not here"
       ],
       [
        "A missing step",
        "Point to the place: “What happens between line 2 and line 3?”"
       ],
       [
        "A fact that they never met",
        "Tell them. Then ask for it again later."
       ],
       [
        "A question read too quickly",
        "Quote the word that they missed"
       ]
      ]
     },
     "**Hint or answer?** Give a hint if the person could find the answer by thinking. Give the answer if it’s a plain fact. After two tries, explain.",
     "**Length.** One thought, about 40 words. If you need more, the exercise may be too large, or it needs a picture.",
     "**Without a screen.** Put the replies on the back of the page, use code letters for common mistakes, or answer the two most common mistakes in the next lesson.",
     "**Check it.** After the reply, can the person solve a *similar* question? If they can only repeat the answer to this one, rewrite the reply."
    ],
    "pro": [
     "**Terms in research.** Studies separate *knowledge of results* (right or wrong), *knowledge of correct response* (the answer), and *elaborated feedback* (explanations, hints, examples). Van der Kleij, Feskens and Eggen (2015) reported average effects of about 0.05, 0.32 and 0.49 in digital learning environments. The advantage of elaborated feedback was larger for higher-order tasks. Effects were smaller in primary and high school, so don’t expect the same numbers with children.",
     "**Timing.** In the same review, delayed feedback did worse on average. The numbers hinted that delay may suit complex tasks better than simple ones, but that difference wasn’t statistically clear. Whether people read the feedback at all may matter more than the minute when it appears.",
     "**Wrong options.** Roediger and Marsh (2005) showed that lures from a multiple-choice test can turn up later as answers. Butler and Roediger (2008) showed that feedback reduces this, whether immediate or delayed. Little and colleagues (2012) add a positive side: with believable options, people also think about why the others are wrong, and learn something about those.",
     "**Design warning.** If a hint is always one tap away, people may tap before they think. Ask for a try first. If answers are visible in the page, some will read them instead. That isn’t laziness. It’s a sign that the task is too long, too hard, or graded too early.",
     "**Keep the data honest.** If you count mistakes to improve an exercise, collect only the answers, and no names, unless you need them and people know about it."
    ]
   },
   "related": [
    "teach-choice-question",
    "teach-practice-or-test",
    "study-feedback",
    "feedback-conversations"
   ],
   "sources": [
    {
     "t": "Van der Kleij, Feskens and Eggen (2015), feedback in digital exercises: a meta-analysis",
     "url": "https://doi.org/10.3102/0034654314564881"
    },
    {
     "t": "Butler and Roediger (2008), feedback after multiple-choice tests",
     "url": "https://doi.org/10.3758/MC.36.3.604"
    },
    {
     "t": "Little and others (2012), Multiple-choice tests exonerated, at least of some charges",
     "url": "https://doi.org/10.1177/0956797612443370"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "teach-grading-fairly",
   "title": "Grading a project fairly",
   "aka": [
    "rubric for teachers",
    "blind grading",
    "scoring guide"
   ],
   "tags": [
    "teaching",
    "grading",
    "projects"
   ],
   "summary": "Decide what good work looks like, write it down as things you can see, and grade in an order that keeps you fair.",
   "levels": {
    "starter": [
     "Two people can look at the same project and give very different grades. Neither of them is lazy. They’re looking for different things.",
     {
      "ol": [
       "**Choose a small project that shows the goal.** Everybody should be able to afford it.",
       "**Write a rubric** with three to five parts. For each part, say what *not yet*, *nearly* and *ready* look like.",
       "**Give it out with the task,** and not after it.",
       "**Grade fairly:** cover the names, do one part for everybody, then the next part.",
       "**Write one comment** for next time."
      ]
     },
     "It’s like judging apples at a village fair. “A lovely apple” starts an argument. “No spots, firm, sweet” lets three judges agree before lunch.",
     "Your rubric won’t be perfect the first time. Change the words that people read in different ways."
    ],
    "builder": [
     "**Find the words in the work.** Put a strong, a middling and a weak example side by side. What’s different, and does it matter for the goal? Those differences become your rubric.",
     {
      "table": [
       [
        "Vague",
        "Something you can point at"
       ],
       [
        "Creative",
        "Has an idea that wasn’t in the example from class"
       ],
       [
        "Well organized",
        "A reader can find the price, the date and the place in ten seconds"
       ],
       [
        "Good effort",
        "Has a first and a second version, with a real change"
       ]
      ]
     },
     "**Three kinds of rubric.** An [[analytic-rubric|analytic rubric]] has a level for each part. A [[holistic-rubric|holistic rubric]] has one level for the whole. A *single-point rubric* describes only the “ready” level, and leaves space for comments on both sides. It’s quick to write and good for practice.",
     "**Keep yourself steady.** Read a few pieces before you grade the first. Shuffle the pile between parts. Grade the first three again at the end. Take a break when you begin to sigh.",
     "**Talk about one piece together.** Before a group uses a rubric, let everybody judge the same example. Where the levels differ, the wording needs work.",
     "**In a group project,** give a level for the product, and ask every person about a part that somebody else made."
    ],
    "pro": [
     "**Reliability.** Agreement between graders rises with training, anchor examples and a rubric written for the task. Jonsson and Svingby (2007) concluded from 75 studies that rubrics can support reliable scoring, but don’t bring valid judgments by themselves. In Brimi’s study (2011), 73 trained teachers gave one paper anything from 50 to 96 points out of 100. Fewer levels leave less room for such differences.",
     "**Bias.** Experiments change a name or a label and keep the work the same. Hanna and Linden (2012) found a small penalty for a lower-caste label in India. A review of 20 experiments (Malouff and Thorsteinsson, 2016) found a small to medium average effect of irrelevant information about the student. Blind grading takes away one source. It can’t hide a dialect or a topic.",
     "**Comparing instead of scoring.** In *comparative judgment*, graders see two pieces at a time and say which is better. A model turns many such decisions into a scale. Results can be very consistent, but it takes work: in a review of 49 assessments (Verhavert and others, 2019), each piece needed 10 to 14 comparisons for fair reliability, and 26 to 37 for high reliability. And the result doesn’t tell people what to improve.",
     "**Criticism of rubrics.** Some teachers fear that rubrics make work alike, and that people write for the boxes. That can happen, above all with long lists of small points. A rubric with a few broad parts, plus real examples of very different good work, leaves more room.",
     "**Learning.** Panadero and others (2023) found a moderate average gain in performance when people used rubrics. For self-regulated learning and confidence, the average gains were small and uncertain."
    ]
   },
   "related": [
    "teach-practice-or-test",
    "writing-rubric-six-parts",
    "speaking-rubric-six-parts"
   ],
   "sources": [
    {
     "t": "Jonsson and Svingby (2007), a review of scoring rubrics",
     "url": "https://doi.org/10.1016/j.edurev.2007.05.002"
    },
    {
     "t": "Brimi (2011), 73 teachers, one paper",
     "url": "https://doi.org/10.7275/j531-fz38"
    },
    {
     "t": "Malouff and Thorsteinsson (2016), bias in grading: a meta-analysis",
     "url": "https://doi.org/10.1177/0004944116664618"
    },
    {
     "t": "Verhavert and others (2019), reliability of comparative judgment: a meta-analysis",
     "url": "https://doi.org/10.1080/0969594X.2019.1602027"
    },
    {
     "t": "Panadero and others (2023), effects of rubrics: a meta-analysis",
     "url": "https://doi.org/10.1007/s10648-023-09823-4"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "teach-tests-and-ai",
   "title": "Tests when AI tools are around",
   "aka": [
    "AI and assessment",
    "supervised and open tasks",
    "two-lane approach"
   ],
   "tags": [
    "teaching",
    "tests",
    "AI"
   ],
   "summary": "Watch a few important moments, leave the rest open, and write one clear AI rule for each task.",
   "levels": {
    "starter": [
     "AI tools can write essays, solve exercises and answer many quizzes. So homework no longer tells you for sure what a person can do alone.",
     "You can’t solve this by guessing, or with a detector. Both make mistakes, and a wrong accusation hurts. Instead, sort your tasks:",
     {
      "list": [
       "**Supervised checks:** somebody relies on the result, so you watch the person do it. Have only a few.",
       "**Open tasks:** people may use any tool, as they would in life. Have many, and give comments."
      ]
     },
     "Think of a driving school. You may read, watch and ask whatever you like at home. But one day, you drive, and somebody beside you watches.",
     "For each task, write one sentence about AI: none, for some steps, or free. Add the reason."
    ],
    "builder": [
     "**Start from the decision.** Who relies on the result? If the answer is *nobody except the person*, leave the task open.",
     {
      "table": [
       [
        "Instead of",
        "Try"
       ],
       [
        "An essay at home that decides the grade",
        "An essay at home, and a talk of three minutes about it"
       ],
       [
        "“No AI!” for homework",
        "An open task that needs real people, places or things"
       ],
       [
        "The same worksheet for everyone",
        "The same method, used on a new case in class"
       ],
       [
        "Hoping that you’d notice",
        "Asking everyone about their work, as a habit"
       ]
      ]
     },
     "**The AI rule.** One sentence, one reason. Say which steps are allowed, and what people should tell you. If a tool is needed, everyone needs access.",
     "**Plan the whole course at once.** Mark the two or three moments when you really need to be sure. Watch those. Everything else can stay open, and it can be playful.",
     "**Fair for everybody.** Announce the form of the check, and let people practice it. Offer other ways to people who can’t speak, write or see in the usual way. The skill stays the same.",
     "**If you suspect something,** talk first, in private, about the work. Follow the rules of your place. Don’t paste other people’s work into a detector without permission. It’s their text, and it may contain private details."
    ],
    "pro": [
     "**How good are people at noticing?** In a study at the University of Reading (Scarfe and others, 2024), 94% of AI-written answers in online psychology exams weren’t flagged. Their grades were about half a grade level higher, on average. It was a single university with one kind of exam. Results may differ for other subjects, for long projects, and where teachers know their students well.",
     "**How good are detectors?** Weber-Wulff and others (2023) tested 14 tools and found them neither accurate nor reliable, with a tendency to call AI text human. Newer versions may do better on some texts. But the share of false alarms in your own group stays unknown, and small rates still hit real people.",
     "**Validity first.** Dawson and others (2024) argue that cheating belongs inside a larger question, validity. Some measures against cheating can even make validity worse, for example when they shut people out. A supervised exam that tests the wrong skill isn’t better than an open task that tests the right one.",
     "**Rules or a new design?** Corbin, Dawson and Liu (2025) separate two kinds of change. *Discursive* changes only tell students what to do, such as traffic-light rules for AI, and students can ignore them. *Structural* changes alter the task itself. The authors argue that only the second kind protects validity. Clear rules still help people who want to follow them.",
     "**Costs.** Oral and practical checks take time, and graders can be influenced by accent, appearance or confidence. Use a short rubric, ask everyone comparable questions, and take notes."
    ]
   },
   "related": [
    "teach-practice-or-test",
    "teach-grading-fairly",
    "base-rates"
   ],
   "sources": [
    {
     "t": "Scarfe and others (2024), AI answers in university exams",
     "url": "https://doi.org/10.1371/journal.pone.0305354"
    },
    {
     "t": "Weber-Wulff and others (2023), testing detection tools",
     "url": "https://doi.org/10.1007/s40979-023-00146-z"
    },
    {
     "t": "Dawson and others (2024), Validity matters more than cheating",
     "url": "https://doi.org/10.1080/02602938.2024.2386662"
    },
    {
     "t": "Corbin, Dawson and Liu (2025), Talk is cheap: why structural assessment changes are needed for a time of GenAI",
     "url": "https://doi.org/10.1080/02602938.2025.2503964"
    }
   ],
   "checked": "2026-12"
  }
 ],
 "terms": [
  {
   "id": "teach-practice-or-test",
   "term": "Practice (compared with a test)",
   "def": "A task whose job is to help people learn. A test has another job: it finds out what someone can do now, because a decision depends on it.",
   "codex": "teach-practice-or-test"
  },
  {
   "id": "teach-low-stakes",
   "term": "Low-stakes",
   "def": "Said of a quiz or task when little depends on the result. When a job, a place or a license depends on it, it’s high-stakes."
  },
  {
   "id": "teach-valid-test",
   "term": "Valid (of a test)",
   "def": "A test is valid for a purpose if its results really support the decision that you want to make from them."
  },
  {
   "id": "teach-must-pass",
   "term": "Must-pass point",
   "def": "A point in a test that has to be right, whatever the total score is, usually because a mistake there could hurt someone."
  },
  {
   "id": "teach-choice-question",
   "term": "Multiple-choice question",
   "def": "A question with a few possible answers to choose from, of which one is right or clearly the best.",
   "codex": "teach-choice-question"
  },
  {
   "id": "teach-stem",
   "term": "Stem",
   "def": "The part of a multiple-choice question that comes before the options. It should ask a full question."
  },
  {
   "id": "teach-distractor",
   "term": "Distractor",
   "def": "A wrong option in a multiple-choice question. A good one comes from a mistake that beginners really make."
  },
  {
   "id": "teach-answer-clue",
   "term": "Answer clue",
   "def": "A detail that gives the right option away to someone who doesn’t know the subject, such as extra length or grammar."
  },
  {
   "id": "teach-exercise-feedback",
   "term": "Explanatory feedback",
   "def": "A reply to an answer that gives a reason: what the thought behind it was, why it doesn’t fit, and what to try next.",
   "codex": "teach-exercise-feedback"
  },
  {
   "id": "teach-anchor-piece",
   "term": "Anchor example",
   "def": "A piece of work that shows what a certain level looks like, so that graders and learners mean the same thing by it."
  },
  {
   "id": "teach-blind-grading",
   "term": "Blind grading",
   "def": "Grading without knowing whose work it is, for example with numbers in place of names."
  },
  {
   "id": "teach-peer-comment",
   "term": "Peer comment",
   "def": "A comment on someone’s work by another person in the same group, usually on a draft and with a few agreed points to look at."
  },
  {
   "id": "teach-supervised-check",
   "term": "Supervised check",
   "def": "A test situation in which you can see who does the work and what help they use, such as a talk, a demonstration or a written task in the room.",
   "codex": "teach-tests-and-ai"
  },
  {
   "id": "teach-open-task",
   "term": "Open task",
   "def": "A task in which people may use the tools and the help that they’d use in real life. It suits practice, projects and comments."
  },
  {
   "id": "teach-ai-rule",
   "term": "AI rule (for a task)",
   "def": "One sentence that says which use of AI is allowed in a task, and why."
  },
  {
   "id": "teach-item-analysis",
   "term": "Item analysis",
   "def": "Looking at how a group answered each question of a quiz: how many chose the key, and which wrong options were popular."
  }
 ],
 "bank": [
  {
   "id": "c1u4-q01",
   "lesson": "c1u4-l1",
   "level": 1,
   "q": "What makes a task a *test* and not practice?",
   "options": [
    {
     "t": "It’s written on paper and takes a long time",
     "why": "A test can be short or spoken, or people can do something with their hands."
    },
    {
     "t": "Somebody has to make a decision from the result",
     "ok": true,
     "why": "A decision about people depends on the result, so the conditions have to be fair."
    },
    {
     "t": "The questions are harder than in the lesson",
     "why": "Practice questions can be hard too."
    },
    {
     "t": "People do it alone, in silence",
     "why": "People can also practice alone and in silence."
    }
   ]
  },
  {
   "id": "c1u4-q02",
   "lesson": "c1u4-l1",
   "level": 1,
   "q": "What does *low-stakes* mean?",
   "options": [
    {
     "t": "Little depends on the result",
     "ok": true,
     "why": "People can make a mistake, and nothing bad happens."
    },
    {
     "t": "The questions are easy for nearly everybody",
     "why": "A low-stakes task can be easy or hard."
    },
    {
     "t": "The test costs little money to make",
     "why": "*Stakes* means what a person can win or lose, not what the test costs."
    },
    {
     "t": "Only a few people take part in it",
     "why": "A task for many people can be low-stakes too."
    }
   ]
  },
  {
   "id": "c1u4-q03",
   "lesson": "c1u4-l1",
   "level": 2,
   "q": "A cook must show that they can keep raw and cooked food apart. Which check fits best?",
   "options": [
    {
     "t": "An essay about the history of food safety rules",
     "why": "The essay would mostly show how well the cook writes and remembers things."
    },
    {
     "t": "A quiz with a strict time limit of one minute",
     "why": "With this time limit, you’d also measure how fast the cook is."
    },
    {
     "t": "Watching them prepare a meal with both",
     "ok": true,
     "why": "You see the cook use the skill in the kitchen, where they need it."
    },
    {
     "t": "A question that asks whether they are a careful person",
     "why": "A cook can say yes and still mix up the boards."
    }
   ]
  },
  {
   "id": "c1u4-q04",
   "lesson": "c1u4-l1",
   "level": 2,
   "q": "A teacher has 65 pupils and no time to grade papers tonight. Which practice still shows what the *whole* group thinks?",
   "options": [
    {
     "t": "Calling on the first hand that goes up",
     "why": "You hear only one person, and it’s usually somebody confident."
    },
    {
     "t": "Everyone holds up card A, B or C at the same moment",
     "ok": true,
     "why": "The teacher can look around the room once and see all the answers."
    },
    {
     "t": "Asking, “Is that clear to everybody?”",
     "why": "Most people will nod, even if they didn’t understand."
    },
    {
     "t": "Giving a longer explanation of the same point, with more examples",
     "why": "A longer explanation may help, but you still don’t know what people think."
    }
   ]
  },
  {
   "id": "c1u4-q05",
   "lesson": "c1u4-l1",
   "level": 3,
   "q": "A warehouse test has 30 questions. Three are about stopping the machine in an emergency. The trainer wants nobody to pass without those three. What’s the best design?",
   "options": [
    {
     "t": "Raise the pass mark from 80% to 90% for everyone",
     "why": "At 90%, people can still get three answers wrong, and it could be those three."
    },
    {
     "t": "Put the three questions at the beginning of the test",
     "why": "The questions count the same, wherever they are in the test."
    },
    {
     "t": "Give those questions double points",
     "why": "A person could still get enough points from the other questions."
    },
    {
     "t": "Require all three to be right, whatever the total is",
     "ok": true,
     "why": "With this must-pass rule, nobody can pass without the three questions."
    }
   ]
  },
  {
   "id": "c1u4-q06",
   "lesson": "c1u4-l1",
   "level": 3,
   "q": "Newcomers fail a test about recycling rules, but they sort real trash correctly. The questions are long and full of rare words. What’s the most likely problem?",
   "options": [
    {
     "t": "The test measured reading as well as recycling",
     "ok": true,
     "why": "The newcomers know how to sort trash, but the long questions and rare words hid that."
    },
    {
     "t": "The newcomers forgot everything during the test",
     "why": "The newcomers haven’t forgotten it, because they sort real trash correctly."
    },
    {
     "t": "Sorting real trash is too easy to count as evidence",
     "why": "The rules are about sorting real trash, so it’s very good evidence."
    },
    {
     "t": "The pass mark was too high for a test of this kind",
     "why": "With a lower pass mark, the questions would still be too hard to read."
    }
   ]
  },
  {
   "id": "c1u4-q07",
   "lesson": "c1u4-l2",
   "level": 1,
   "q": "What is a *distractor*?",
   "options": [
    {
     "t": "The part of the question that comes first",
     "why": "The first part of a question is called the stem."
    },
    {
     "t": "A picture that makes the page look nicer",
     "why": "A picture can distract people, but the word means something else here."
    },
    {
     "t": "A wrong option that a beginner could believe",
     "ok": true,
     "why": "A good distractor comes from a mistake that people really make."
    },
    {
     "t": "A sound or a person that disturbs the test",
     "why": "People use the word like this in everyday life, but it means something else when you write questions."
    }
   ]
  },
  {
   "id": "c1u4-q08",
   "lesson": "c1u4-l2",
   "level": 1,
   "q": "You cover the options and read only the stem. What should be true?",
   "options": [
    {
     "t": "An expert can answer it",
     "ok": true,
     "why": "If an expert can answer it, the stem asks a full, clear question."
    },
    {
     "t": "Nobody can answer it, so that the test stays hard",
     "why": "If nobody can answer the stem, something is missing from it."
    },
    {
     "t": "It gives a hint about how long the answer is",
     "why": "You don’t want to give people hints about the key."
    },
    {
     "t": "It names all the topics of the course",
     "why": "One question should be about one point only."
    }
   ]
  },
  {
   "id": "c1u4-q09",
   "lesson": "c1u4-l2",
   "level": 2,
   "q": "A question about fever: *A) 38.5 °C. B) Hot. C) 36.6 °C.* What should the writer change first?",
   "options": [
    {
     "t": "Add a fourth and a fifth option, to make it harder",
     "why": "If you add more options, one of them still doesn’t fit with the others."
    },
    {
     "t": "Make option A longer, so that it looks more scientific",
     "why": "A longer option would give guessers a clue."
    },
    {
     "t": "Put the options in order of size",
     "why": "It’s good to put numbers in order, but *Hot* isn’t a number."
    },
    {
     "t": "Turn *Hot* into a temperature like the others",
     "ok": true,
     "why": "All the options should be of the same kind, so *Hot* should be a temperature too."
    }
   ]
  },
  {
   "id": "c1u4-q10",
   "lesson": "c1u4-l2",
   "level": 2,
   "q": "Which question asks people to make a decision?",
   "options": [
    {
     "t": "What’s the name of the red bucket on the wall?",
     "why": "People only have to remember a name."
    },
    {
     "t": "A pan of oil catches fire. What do you do first?",
     "ok": true,
     "why": "People have to imagine the situation and choose what to do."
    },
    {
     "t": "In which year did the kitchen get its first fire blanket?",
     "why": "Nobody needs this fact when there’s a fire."
    },
    {
     "t": "What does the word *flammable* mean in a kitchen?",
     "why": "People have to give a definition. It may be useful, but they don’t decide anything."
    }
   ]
  },
  {
   "id": "c1u4-q11",
   "lesson": "c1u4-l2",
   "level": 3,
   "q": "On a quiz with four options, nobody has ever chosen option D. What’s the most sensible change?",
   "options": [
    {
     "t": "Keep D, because four options look more official",
     "why": "The quiz may look more official, but nobody uses option D."
    },
    {
     "t": "Make D the right answer next time, to surprise people",
     "why": "The key has to be true, and you don’t want to surprise people."
    },
    {
     "t": "Take D out, or replace it with a mistake that people make",
     "ok": true,
     "why": "In most cases, three good options are enough."
    },
    {
     "t": "Add an option E as well, so that D isn’t alone",
     "why": "You’d have two options to improve instead of one."
    }
   ]
  },
  {
   "id": "c1u4-q12",
   "lesson": "c1u4-l2",
   "level": 3,
   "q": "A quiz for bus drivers has the key as the longest option in 9 of 10 questions. A new driver gets 9 right. What do you know about this driver?",
   "options": [
    {
     "t": "They’ve understood nine of the ten points well",
     "why": "They may have. But somebody who always chooses the longest option gets the same score."
    },
    {
     "t": "They cheated during the quiz",
     "why": "It isn’t cheating to notice a pattern, and the writer of the quiz put it there."
    },
    {
     "t": "They’re ready to drive alone, since 90% is a high score",
     "why": "You need much better evidence before somebody drives a bus alone."
    },
    {
     "t": "Very little, until the options are repaired",
     "ok": true,
     "why": "A driver who knows the answers and a driver who looks for the longest option get the same score."
    }
   ]
  },
  {
   "id": "c1u4-q13",
   "lesson": "c1u4-l3",
   "level": 1,
   "q": "A 2015 review of studies compared kinds of replies in digital exercises. Which kind of reply helped learning most on average?",
   "options": [
    {
     "t": "The words *right* or *wrong*, given at once",
     "why": "In that review, this kind of reply had almost no effect."
    },
    {
     "t": "An explanation",
     "ok": true,
     "why": "An explanation tells people why their answer doesn’t fit."
    },
    {
     "t": "The right answer, with no further words",
     "why": "This helped a little, but an explanation helped more."
    },
    {
     "t": "A score at the end, with a small picture",
     "why": "A score alone tells people very little."
    }
   ]
  },
  {
   "id": "c1u4-q14",
   "lesson": "c1u4-l3",
   "level": 1,
   "q": "What are the three moves of a good reply to a wrong answer?",
   "options": [
    {
     "t": "Praise the person, correct the person, praise the person again",
     "why": "This pattern is about feelings. It doesn’t say anything about what the person was thinking."
    },
    {
     "t": "Repeat the question, count the points, show the rank",
     "why": "None of these moves explains the mistake."
    },
    {
     "t": "Name the thought, show the difference, give a next step",
     "ok": true,
     "why": "This reply starts with what the person was thinking."
    },
    {
     "t": "Say it’s wrong, give the page number, move on",
     "why": "The page number may help, but nobody has talked about what the person was thinking."
    }
   ]
  },
  {
   "id": "c1u4-q15",
   "lesson": "c1u4-l3",
   "level": 2,
   "q": "Someone says that 0.12 is larger than 0.3, “because 12 is larger than 3”. Which reply fits this thought?",
   "options": [
    {
     "t": "Fill up the places: 0.30 and 0.12. Which is larger now?",
     "ok": true,
     "why": "With the same number of places, the person can see why the rule for whole numbers doesn’t work here."
    },
    {
     "t": "No, 0.3 is larger. Please learn the decimals again",
     "why": "The person gets the answer but still believes the old rule."
    },
    {
     "t": "Look more carefully at the numbers before you answer",
     "why": "The person did look carefully, but used a rule for whole numbers."
    },
    {
     "t": "Decimals are hard for everybody, so don’t worry about it",
     "why": "The reply is friendly, but the person still believes the same thing."
    }
   ]
  },
  {
   "id": "c1u4-q16",
   "lesson": "c1u4-l3",
   "level": 2,
   "q": "A person got the answer right. When does a short reason still help?",
   "options": [
    {
     "t": "Only when they ask for more points",
     "why": "The reason isn’t about points."
    },
    {
     "t": "Never, because right answers need no comment",
     "why": "Somebody can be right just because they were lucky."
    },
    {
     "t": "Only in subjects with numbers and formulas",
     "why": "A reason also helps with words and decisions."
    },
    {
     "t": "When they may have guessed",
     "ok": true,
     "why": "If they only guessed, one line can explain why they were right."
    }
   ]
  },
  {
   "id": "c1u4-q17",
   "lesson": "c1u4-l3",
   "level": 3,
   "q": "A teacher of 80 pupils can’t write replies to each one. Which plan gives the most useful feedback for the time?",
   "options": [
    {
     "t": "Write “Good” or “Work harder” on every paper",
     "why": "The teacher needs the whole evening, and nobody learns what to change."
    },
    {
     "t": "Give the papers back with a score, and begin the next topic",
     "why": "The pupils will make the same mistakes in the next topic."
    },
    {
     "t": "Find the two most common mistakes, and work through them tomorrow",
     "ok": true,
     "why": "Many pupils made one of these mistakes, so they’ll hear a reason that helps them."
    },
    {
     "t": "Write long comments for the ten best papers",
     "why": "The other seventy pupils need comments more than these ten."
    }
   ]
  },
  {
   "id": "c1u4-q18",
   "lesson": "c1u4-l3",
   "level": 3,
   "q": "An online exercise gives the same reply to every wrong option: “Remember to check the units.” Two people made a mistake with units. A third read the graph wrongly. What does this show?",
   "options": [
    {
     "t": "The reply is fine, since it helped two people out of three",
     "why": "The third person will now look for a mistake with units and won’t find one."
    },
    {
     "t": "Each option needs its own reply",
     "ok": true,
     "why": "People choose different options for different reasons, so one reply can’t fit all of them."
    },
    {
     "t": "The question should have no wrong options",
     "why": "If all the options were right, you couldn’t learn anything from the answers."
    },
    {
     "t": "Replies should be shorter, so that everybody reads them to the end",
     "why": "The reply is already short, but it isn’t about the third person’s mistake."
    }
   ]
  },
  {
   "id": "c1u4-q19",
   "lesson": "c1u4-l4",
   "level": 1,
   "q": "What did a well-known 1912 study of school grading show?",
   "options": [
    {
     "t": "Teachers in 1912 were careless with their grades",
     "why": "The teachers graded carefully. Nearly every answer had its own mark and comment."
    },
    {
     "t": "Papers got better grades when they were long",
     "why": "The teachers graded one and the same paper, so its length was the same for everyone."
    },
    {
     "t": "The same paper can get very different grades",
     "ok": true,
     "why": "In one case, 142 teachers graded the same paper, and their grades were up to 35 or 40 points apart."
    },
    {
     "t": "English papers shouldn’t be graded at all",
     "why": "The study shows that there’s a problem. A rubric is one way to make it smaller."
    }
   ]
  },
  {
   "id": "c1u4-q20",
   "lesson": "c1u4-l4",
   "level": 1,
   "q": "What is an *anchor example*?",
   "options": [
    {
     "t": "A piece of work that shows what one level looks like",
     "ok": true,
     "why": "People understand a level better when they see an example than when they read about it."
    },
    {
     "t": "The best project of the year, which hangs on the wall",
     "why": "An anchor example can hang on the wall, but it should show what a level looks like."
    },
    {
     "t": "A project that nobody could finish",
     "why": "If nobody can finish a project, the task may be too hard. You don’t learn what a level looks like."
    },
    {
     "t": "The first paper in the pile",
     "why": "It doesn’t matter where the paper is in the pile."
    }
   ]
  },
  {
   "id": "c1u4-q21",
   "lesson": "c1u4-l4",
   "level": 2,
   "q": "A rubric says: *Good presentation.* Which descriptor is a better replacement?",
   "options": [
    {
     "t": "Excellent, very good or good presentation",
     "why": "The three words are different, but they all describe the same feeling."
    },
    {
     "t": "The speaker is confident and has a pleasant way of talking",
     "why": "Every listener has a different idea of *pleasant*, and quiet people would lose points."
    },
    {
     "t": "Presentation as discussed in class last week",
     "why": "Some people may have been ill that day, and they can’t know what this means."
    },
    {
     "t": "People at the back can hear every sentence",
     "ok": true,
     "why": "You can stand at the back and check it."
    }
   ]
  },
  {
   "id": "c1u4-q22",
   "lesson": "c1u4-l4",
   "level": 2,
   "q": "Why should you grade part 1 in all the papers before you begin part 2?",
   "options": [
    {
     "t": "It’s required by most rubrics",
     "why": "A rubric doesn’t say this. You can choose the order yourself."
    },
    {
     "t": "A strong start then can’t raise the grade for the rest",
     "ok": true,
     "why": "If you’ve just read a very good part 1, you may be too kind to part 2 of the same paper."
    },
    {
     "t": "You need to read only half of the pages",
     "why": "You still have to read everything that belongs to the part."
    },
    {
     "t": "People get their papers back one part at a time",
     "why": "People get their papers back when all the parts are done."
    }
   ]
  },
  {
   "id": "c1u4-q23",
   "lesson": "c1u4-l4",
   "level": 3,
   "q": "A school asks for a family tree with photos as a project. Two children don’t know their relatives, and one has no printer. What’s the best change?",
   "options": [
    {
     "t": "Excuse the three children, and let them read during that time",
     "why": "Everybody would notice the three children, and they’d learn nothing about the topic."
    },
    {
     "t": "Keep the task, but lower the points for the photos",
     "why": "The task would still be just as hard for these three children."
    },
    {
     "t": "Let everyone draw the “family” of a character from a story",
     "ok": true,
     "why": "The children still show how people are related, and nobody has to share private things."
    },
    {
     "t": "Give the children more time to find the photos",
     "why": "The children don’t have these photos, so more time doesn’t help them."
    }
   ]
  },
  {
   "id": "c1u4-q24",
   "lesson": "c1u4-l4",
   "level": 3,
   "q": "Two graders agree on nearly every project. But people who get top grades can’t do the job afterward. What’s wrong?",
   "options": [
    {
     "t": "The rubric describes the wrong things",
     "ok": true,
     "why": "Two graders can agree with each other and still grade the wrong things."
    },
    {
     "t": "The graders should disagree more often",
     "why": "If the graders disagreed more, the grades still wouldn’t show who can do the job."
    },
    {
     "t": "The graders were too friendly with the group and gave points away",
     "why": "In that case, weak projects would also get top grades. Ask what people get their points for."
    },
    {
     "t": "The projects need more levels, for example ten",
     "why": "If the rubric measures the wrong thing, ten levels don’t help."
    }
   ]
  },
  {
   "id": "c1u4-q25",
   "lesson": "c1u4-l5",
   "level": 1,
   "q": "Researchers handed in AI-written answers to online exams at a UK university, under made-up names. What did they find?",
   "options": [
    {
     "t": "Most of the AI answers weren’t noticed",
     "ok": true,
     "why": "The graders didn’t report 94% of the AI answers as suspicious."
    },
    {
     "t": "Experienced graders noticed nearly all of the AI answers",
     "why": "The graders noticed very few of the AI answers."
    },
    {
     "t": "AI answers got the lowest grades in every course",
     "why": "On average, the AI answers got higher grades than the real students did."
    },
    {
     "t": "Students used AI in half of all exams",
     "why": "The study didn’t count how many real students used AI."
    }
   ]
  },
  {
   "id": "c1u4-q26",
   "lesson": "c1u4-l5",
   "level": 1,
   "q": "What is a *supervised check*?",
   "options": [
    {
     "t": "A test that a computer grades",
     "why": "It doesn’t matter here who grades the check."
    },
    {
     "t": "A check in which you can see who does the work",
     "ok": true,
     "why": "You see the person do the work, so you know that the result is theirs."
    },
    {
     "t": "Homework that a parent has to sign",
     "why": "A parent can sign the homework, but you still don’t know who did it."
    },
    {
     "t": "A second look at your own grades",
     "why": "It’s useful to look at your grades again, but this has another name."
    }
   ]
  },
  {
   "id": "c1u4-q27",
   "lesson": "c1u4-l5",
   "level": 2,
   "q": "Which sentence is a clear AI rule?",
   "options": [
    {
     "t": "Please use AI in a fair and responsible way at all times",
     "why": "Everybody will understand *fair* and *responsible* in a different way."
    },
    {
     "t": "AI is part of our future, so think about it",
     "why": "This is an opinion. People don’t learn what they may do."
    },
    {
     "t": "Use AI for ideas, and write the text yourself",
     "ok": true,
     "why": "People know what they may do and what they may not do."
    },
    {
     "t": "I’ll know if you use it",
     "why": "This is a threat, and it’s probably not true."
    }
   ]
  },
  {
   "id": "c1u4-q28",
   "lesson": "c1u4-l5",
   "level": 2,
   "q": "A sewing course wants to know whether people can put in a zipper alone. What’s the most sensible check?",
   "options": [
    {
     "t": "An essay at home about the history of the zipper",
     "why": "You wouldn’t see if the person can sew, or know who wrote the essay."
    },
    {
     "t": "A photo of a finished zipper, sent from home",
     "why": "You can’t see in a photo who sewed the zipper."
    },
    {
     "t": "A quiz about the parts of a zipper, with all the notes allowed",
     "why": "Somebody can know all the parts and still not be able to sew."
    },
    {
     "t": "Each person puts in a zipper during the lesson",
     "ok": true,
     "why": "You can see who does it and how well they do it."
    }
   ]
  },
  {
   "id": "c1u4-q29",
   "lesson": "c1u4-l5",
   "level": 3,
   "q": "A detector reports three essays. All three writers learned English as adults. What’s the fairest next step?",
   "options": [
    {
     "t": "Fail all three, since the tool agrees about them",
     "why": "The tool may be making the same mistake three times."
    },
    {
     "t": "Talk with each writer about how they worked",
     "ok": true,
     "why": "You can learn things in a conversation that a score doesn’t show you."
    },
    {
     "t": "Ignore it, and use no more written work in the course",
     "why": "People still learn from writing. The teacher can change the task or the check."
    },
    {
     "t": "Ask the three to write in their first language from now on",
     "why": "You still wouldn’t know who wrote the essays, and you’d treat these three differently from the others."
    }
   ]
  },
  {
   "id": "c1u4-q30",
   "lesson": "c1u4-l5",
   "level": 3,
   "q": "A course has twelve pieces of homework with the rule *no AI*, and the average decides who passes. The teacher can’t watch any of them. What’s the main problem?",
   "options": [
    {
     "t": "The pass decision rests on work that nobody can be sure about",
     "ok": true,
     "why": "The teacher can’t know who did the homework, so the average may not show what people can do."
    },
    {
     "t": "Twelve pieces of homework are too few for a fair average",
     "why": "With more homework, the teacher would have the same problem."
    },
    {
     "t": "The rule is unclear",
     "why": "The rule is quite clear, but nobody can check it."
    },
    {
     "t": "People learn nothing from homework without AI",
     "why": "People can learn a lot from homework. It only becomes a problem when it decides who passes."
    }
   ]
  },
  {
   "id": "c1u4-q31",
   "lesson": "c1u4-l6",
   "level": 1,
   "q": "What does *item analysis* mean?",
   "options": [
    {
     "t": "Checking the spelling of every question",
     "why": "Somebody who checks the spelling is proofreading."
    },
    {
     "t": "Looking at how people answered each question",
     "ok": true,
     "why": "The pattern of the answers shows you which questions you should read again."
    },
    {
     "t": "Counting how many questions a quiz has",
     "why": "You can count the questions, but that doesn’t tell you if they’re good."
    },
    {
     "t": "Asking an expert to write better questions",
     "why": "An expert can help you, but then you aren’t looking at people’s answers."
    }
   ]
  },
  {
   "id": "c1u4-q32",
   "lesson": "c1u4-l6",
   "level": 1,
   "q": "Which is the first step in repairing a quiz?",
   "options": [
    {
     "t": "Write down its goal and what it’s for",
     "ok": true,
     "why": "When you know the goal, you can see which questions belong in the quiz."
    },
    {
     "t": "Add a few more difficult questions",
     "why": "If you add new questions, the old ones still have the same problems."
    },
    {
     "t": "Correct the grammar of the first question",
     "why": "You may take this question out a minute later."
    },
    {
     "t": "Ask a large group to answer it as it is",
     "why": "You’d waste their time, because you can see many of the mistakes yourself."
    }
   ]
  },
  {
   "id": "c1u4-q33",
   "lesson": "c1u4-l6",
   "level": 2,
   "q": "*True or false: tea contains caffeine, and it grows in Antarctica.* What’s the problem?",
   "options": [
    {
     "t": "It’s too easy for people who drink tea every day",
     "why": "The question may be easy, but that isn’t the main problem."
    },
    {
     "t": "The word *caffeine* is too technical for a quiz",
     "why": "Many packages have this word on them, so people know it."
    },
    {
     "t": "It puts two statements into one answer",
     "ok": true,
     "why": "The first statement is true and the second is false, so neither answer fits."
    },
    {
     "t": "True-or-false questions are never allowed",
     "why": "A true-or-false question is fine if it has one clear statement."
    }
   ]
  },
  {
   "id": "c1u4-q34",
   "lesson": "c1u4-l6",
   "level": 2,
   "q": "All 18 people choose the right option. What’s a sensible next step?",
   "options": [
    {
     "t": "Give the whole group a prize, and stop teaching the topic",
     "why": "You don’t know yet why all of them were right."
    },
    {
     "t": "Change the key, so that some people get it wrong",
     "why": "The key has to be true, even if everybody gets it right."
    },
    {
     "t": "Delete the question, since it’s useless",
     "why": "Maybe people really learned this, so find out first."
    },
    {
     "t": "Ask somebody why the other options are wrong",
     "ok": true,
     "why": "If somebody can explain it, they know it. If they can’t, look for a clue in the question."
    }
   ]
  },
  {
   "id": "c1u4-q35",
   "lesson": "c1u4-l6",
   "level": 3,
   "q": "In a quiz for cooks, the best cooks often choose C in question 7, and the beginners often choose the key, A. What’s the most likely reason?",
   "options": [
    {
     "t": "The best cooks were tired when they came to question 7",
     "why": "Tired cooks would make mistakes in other questions too."
    },
    {
     "t": "The key is wrong, or the stem can be read in two ways",
     "ok": true,
     "why": "People who know a lot may have seen something that the writer missed."
    },
    {
     "t": "The beginners studied harder for this question than for the others",
     "why": "This is possible, but it’s much more common that the question has a mistake."
    },
    {
     "t": "The question is perfect, because it surprises the experts",
     "why": "A question isn’t good if people get it wrong because they know more."
    }
   ]
  },
  {
   "id": "c1u4-q36",
   "lesson": "c1u4-l6",
   "level": 3,
   "q": "The goal of a course: *people can calm an angry customer on the phone.* Its quiz has ten good multiple-choice questions, without any clues. What’s still missing?",
   "options": [
    {
     "t": "Ten more questions of the same kind",
     "why": "Ten more questions like these would only show you the same thing again."
    },
    {
     "t": "A stricter pass mark, such as 95%",
     "why": "You still wouldn’t know if people can calm a customer, even with a higher pass mark."
    },
    {
     "t": "A call, played with a partner",
     "ok": true,
     "why": "People should learn to do this with their voice, so you have to hear them."
    },
    {
     "t": "A question about the history of the telephone",
     "why": "Nobody needs this to calm an angry customer."
    }
   ]
  }
 ]
});
