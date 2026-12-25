/* Teaching and Making a Course · Unit 3 · Teaching a Lesson */
ICA.addUnit({
  id:"c1u3",
  track:"c1",
  n:3,
  title:"Teaching a Lesson",
  icon:"🙋",
  blurb:"The plan is ready, and people are coming through the door. How to begin, how to show and then step back, how to ask so that everybody thinks, how to use pairs and groups, how to teach on a call, and what to do when it all goes differently.",
  goals:[
    "Open a lesson so that people start thinking in the first minute",
    "Give the smallest help that works, and plan how it will disappear",
    "Ask questions that reach the whole room, and respond well to answers",
    "Design pair and group tasks in which everybody has a part",
    "Plan a live online lesson around what people do",
    "Change a lesson while it’s running, and learn from it afterward"
  ],
  read:[],
  lessons:[
    {
      id:"c1u3-l1",
      title:"The first five minutes",
      minutes:50,
      goals:[
        "Name the four jobs of a good opening",
        "Write a starter task that people can begin without you",
        "Use a question before the teaching, and know what it can’t do",
        "Cut an opening that’s fun but leads away from the topic"
      ],
      hook:{
        q:"In a big biology class at a US university, students put folded name cards on their desks. Later, 78% of them said that a teacher of the course knew their name. For how many students was that true?",
        options:["About half", "About three quarters", "Nearly all"],
        answer:0,
        reveal:"**About half: 53%.** The cards helped a lot. The teachers could read a name and use it, and students felt known. You don’t need a wonderful memory to welcome people. You need a piece of paper and a pen."
      },
      learn:[
        {
          h:"Start here, before you read on",
          body:[
            "Think of the last lesson, course or training that you went to. **What was the very first thing that happened?** Write it down in one line. Don’t write what the lesson was about. Write what happened.",
            "Done? Then look at what this page just did. It gave you something to do in the first seconds. You could do it alone, with what you already had in your head. Nobody had to wait for a projector, a latecomer or a list of names.",
            "Many people remember something different: a teacher looking for a cable, or ten minutes of “Let me tell you a little about myself.” Those minutes aren’t a terrible thing. But everybody is fresh, everybody is looking at you, and nobody is thinking about the topic yet."
          ]
        },
        {
          h:"Four jobs for a small piece of time",
          body:[
            {
              table:[
                ["Job", "The question in people’s heads", "A small answer"],
                ["Welcome", "Am I in the right place? Does anyone see me?", "A greeting, a name, a seat"],
                ["Begin", "What do I do now?", "A task that’s already on the board"],
                ["Bring back", "What do I know that helps here?", "One question about last time, or about their own life"],
                ["Point ahead", "Why are we doing this?", "One sentence: “Today you’ll…”"]
              ]
            },
            "You can do all four in five minutes, because the first two happen at the same time. While people read the task, you greet the next person at the door.",
            "Does the time really matter? For a World Bank book from 2015, observers visited close to 15,000 classrooms in seven countries of Latin America and the Caribbean. The average teacher lost teaching time worth one whole day a week. Calling names and passing out papers were part of it. So were thin preparation and time away from the room. Teachers didn’t choose all of that. Taking attendance can be required by law, and seventy children don’t sit down in ten seconds. But a task that starts by itself gives you some of those minutes back."
          ]
        },
        {
          h:"At the door",
          body:[
            "In 2018, Clayton Cook and his colleagues published an experiment with middle school teachers. Chance decided which teachers learned a simple routine, called *positive greetings at the door*. The others didn’t learn it. Observers watched the classes before and after.",
            "Where teachers greeted students at the door, students spent more of the time on their work, and disturbed the lesson less. But be careful with this one. It counted behavior, and not learning. And an official US review said in 2020 that the study missed its standards, because the two groups may not have been alike at the start.",
            "You can borrow the idea without copying it. In some places a teacher shakes hands. In others, students stand and greet the teacher together. With seventy people, you might greet one row a day by name. If you’re blind, or you don’t remember faces, ask people to say their name when they first speak.",
            {
              tip:"Ask people how to say their name, and write it the way you hear it. Then use it. A name that’s said with care is a welcome that lasts all evening."
            }
          ]
        },
        {
          h:"A task that runs without you",
          body:[
            "A **[[teach-starter-task|starter task]]** is a short task that people begin as soon as they come in. It has five features: it’s written where all can find it, it’s quiet, it needs no help, it takes a few minutes, and it connects to today’s work.",
            {
              table:[
                ["The group", "On the board when people arrive"],
                ["The Saturday bread class", "“Smell the two bowls. Which one stood longer? Write one reason.”"],
                ["New hospital staff", "“From memory: what are the three things you check before you enter a room?”"],
                [
                  "Newcomers learning the language",
                  "“Write three things you bought this week. Compare with the person next to you.”"
                ],
                [
                  "A class of seventy, no paper",
                  "“Tell your neighbor one thing from yesterday. Then your neighbor tells you another.”"
                ]
              ]
            },
            "Two of these ask for something from last time. That’s recall practice, and it helps people remember ({{study-recall-practice}}). It also shows you, before you begin, what has stayed and what hasn’t.",
            "The task helps with latecomers, too. They can join quietly, because nothing important is said only in the first minutes. So never put a safety rule or a change of room there."
          ]
        },
        {
          h:"A question they can’t answer yet",
          body:[
            "You can also open with a question about something that you *haven’t* taught. This is a **[[teach-prequestion|prequestion]]**. The nurse might ask, “How long do you think germs can stay alive on a phone?” People guess, and most of them guess wrong.",
            "That’s fine. A review from 2023 found that guessing first often helps people learn, even if most guesses are wrong, as long as the right answer comes afterward. In 2025, Quentin King-Shepard and colleagues combined the studies. The gain was clear for the thing that the question was about. For everything else in the lesson, they found no clear gain.",
            "So ask about the thing that matters most today. Say aloud that it’s a guess and not a test. And always give the answer later. Without it, a wrong guess simply stays wrong."
          ]
        },
        {
          h:"The funny video problem",
          body:[
            {lead:"“I always start with something funny, to wake them up.”"},
            "A joke that belongs to the topic can be a gift. But look at what people will remember. Fun that leads away from the goal can make people learn less. Researchers call such extras **[[seductive-details|seductive details]]**, and you’ll meet them again in *Words and pictures together*, in Unit 5.",
            "So ask one question about your opening: **if they remember only this, is it the right thing to remember?**",
            {
              ex:"The engineer wants to open a lesson on brakes with a video of a spectacular bicycle crash. It’s exciting, and it says nothing about brakes. Another opening: “Squeeze your brake lever now. How far does it move before it stops?” It’s less exciting, and everybody is already in the lesson.",
              label:"Same topic, two openings"
            }
          ]
        },
        {
          h:"Your turn: rebuild an opening",
          body:[
            "This is how a volunteer has started an evening class for months. Rewrite the first five minutes. Keep it to things that the volunteer can prepare with one marker.",
            {
              ex:"7:00 The teacher waits, because four people are still missing.\n7:06 The teacher calls the names, one by one.\n7:10 “So, where were we last time?” Silence. The teacher answers.\n7:13 “Okay. Page 34.”",
              label:"The old opening"
            },
            {h:"Check Your turn"},
            {
              ex:"6:55 On the board: “Which two sentences from last week can you still say? Write them, then try them on your neighbor.”\n7:00 The volunteer stands at the door, greets people, and marks the list as they come in.\n7:03 Two pairs say a sentence. Everybody repeats the difficult one.\n7:05 “Tonight you’ll learn to say no politely. At the end, you’ll turn down three invitations.”",
              label:"One way to do it"
            },
            "Does yours start before the last person arrives? Do people have to *do* something in the first minute? Does the last sentence say what they’ll be able to do? Then it works, even if it looks nothing like this one."
          ]
        },
        {
          h:"Mix-ups, and where you’ll see this",
          body:[
            {
              table:[
                ["Easy to think", "What helps instead"],
                ["“I should wait until everybody is here.”", "Start on time with a task that latecomers can join."],
                ["“First I must introduce myself properly.”", "Two sentences. The rest can come when it helps them."],
                ["“A long list of goals shows that I’m prepared.”", "One sentence that a tired person can repeat."],
                ["“They couldn’t answer, so the opening failed.”", "Now you know where to begin. That was its job."]
              ]
            },
            {h:"Where you’ll see this"},
            {
              list:[
                "**In a sports club:** early arrivals pass a ball in pairs, and training has begun.",
                "**In a place of worship or a choir:** a known song brings everybody in, on time or late.",
                "**In a meeting:** the first question is on the invitation, so people arrive with an answer."
              ]
            },
            {
              key:"Welcome people, give them something to do, bring back what they know, and say where you’re going. Prepare the first task before you prepare the first slide."
            },
            "The plan around these five minutes is the subject of *A lesson plan that survives real life*, in Unit 2. For a shorter version of this lesson, see {{teach-opening-a-lesson}}.",
            {h:"Key terms"},
            {terms:["teach-starter-task", "teach-prequestion", "seductive-details"]}
          ]
        }
      ],
      try:[
        {
          id:"c1u3-l1-x1",
          after:1,
          type:"match",
          q:"Match each sentence from the start of a lesson to the job that it does.",
          pairs:[
            [
              "“Hello, Mrs. Rahman. There’s a seat by the window.”",
              "Welcome",
              "The sentence tells Mrs. Rahman that somebody has seen her, and where she can go."
            ],
            ["“The first task is on the board.”", "Begin", "People can start right away. Nobody has to wait or ask what to do."],
            ["“What did we find out about yeast last week?”", "Bring back", "The question helps people remember what they already know."],
            ["“By nine o’clock, you’ll be able to fill in this form.”", "Point ahead", "The sentence tells people what the lesson is for."]
          ]
        },
        {
          id:"c1u3-l1-x2",
          after:3,
          type:"spot",
          q:"A volunteer language teacher has written a starter task for people to do as they come in. Tap the parts that will **stop them from beginning alone**.",
          ask:"stops people from starting",
          parts:[
            {t:"Write the date of your last trip.", flag:false, why:"This is clear and short, and everybody can answer it."},
            " ",
            {
              t:"Use the form that I’ll hand out when we’re all here.",
              flag:true,
              why:"Nobody can start until the last person arrives."
            },
            " ",
            {t:"Two sentences are enough.", flag:false, why:"With this sentence, people know when they’re finished."},
            " ",
            {
              t:"Ask me if you need the words.",
              flag:true,
              why:"Ten people may now be waiting for one teacher. Put the words on the board instead."
            },
            " ",
            {t:"Then read it to your neighbor.", flag:false, why:"The people who came early have something to do next."}
          ]
        },
        {
          id:"c1u3-l1-x3",
          after:4,
          type:"mcq",
          q:"Before teaching how to clean phones, a nurse asks a question about it, and people guess. Which result fits the research best?",
          options:[
            {
              t:"People will remember everything from the lesson better",
              why:"A prequestion mostly helps with the part that it was about."
            },
            {
              t:"People will be too embarrassed by their mistakes to learn",
              why:"It helps to say that it’s a guess. Wrong guesses don’t usually harm learning if people get the answer later."
            },
            {
              t:"They’ll probably remember that one answer better",
              ok:true,
              why:"That’s why the question should be about the most important point."
            },
            {
              t:"It only works for people who guess right",
              why:"Wrong guesses can help as well, if people find out the answer later."
            }
          ]
        },
        {
          id:"c1u3-l1-x4",
          after:5,
          type:"sort",
          q:"A bread class is about to learn why dough must rest. Which openings lead into the topic, and which lead away?",
          buckets:["Leads in", "Leads away"],
          items:[
            {
              t:"Everybody presses a finger into two doughs and says what happens",
              b:0,
              why:"When people press the dough, they’re already working on today’s question."
            },
            {t:"A quiz about bakers in famous films", b:1, why:"It’s fun, but nobody will think about dough."},
            {t:"A photo of a flat loaf: “What went wrong here?”", b:0, why:"The photo makes people wonder what happened, and the lesson will give them the answer."},
            {
              t:"The story of how the baker’s oven got stuck in the elevator",
              b:1,
              why:"People will remember the elevator and not the dough. Keep the story for the break."
            },
            {
              t:"“When did you last wait for something, and it got better?”",
              b:0,
              why:"The question connects people’s own lives with the idea of resting, and it’s quick."
            }
          ]
        },
        {
          id:"c1u3-l1-x5",
          after:1,
          type:"number",
          q:"An evening course meets once a week for 12 weeks. Each time, 9 minutes pass before anybody does anything. With a starter task, it’s only 2 minutes. How many minutes does the group gain over the whole course?",
          answer:84,
          tol:0.5,
          unit:"minutes",
          why:"9 − 2 = 7 minutes each week, and 7 × 12 = 84 minutes. The group gets more than an hour of extra learning, and the course isn’t any longer.",
          wrongs:[
            {v:108, tol:0.5, why:"You calculated 9 × 12, which is all the lost time. The new opening still needs 2 minutes a week."},
            {v:24, tol:0.5, why:"You calculated 2 × 12. That’s the time that the starter task still needs."},
            {v:7, tol:0.5, why:"That’s what the group gains in one evening, but the course has 12."}
          ]
        },
        {
          id:"c1u3-l1-x6",
          after:6,
          type:"order",
          q:"Put the start of a lesson in an order that works, from before people arrive to the main part.",
          items:[
            {t:"Write the starter task on the board", why:"The task has to be there before the first person comes in."},
            {t:"Greet people at the door and point to the task", why:"Now you can welcome people while the others are already working."},
            {t:"Hear two or three answers", why:"People see that the task mattered, and you find out what they know."},
            {
              t:"Say in one sentence what they’ll be able to do today",
              why:"This sentence connects the answers with what comes next."
            },
            {t:"Begin the first new part", why:"Now everybody is here, awake and thinking about the topic."}
          ]
        },
        {
          id:"c1u3-l1-x7",
          after:7,
          type:"explain",
          q:"A friend who teaches says, “I lose the first ten minutes because people are late. I can’t change that.” Answer in three or four kind sentences, with one practical idea.",
          size:"3–4 sentences",
          model:"You’re right that you can’t change the buses, and it isn’t your fault that people come late. But the ones who are on time could start something. You could write a small task on the board, such as two things they remember from last week. Late people can join in quietly, and you haven’t said anything important that they missed.",
          points:[
            "Accepts that late arrivals are often nobody’s fault",
            "Suggests a task that starts without the teacher",
            "Says how latecomers can join, or keeps important news for later"
          ]
        }
      ],
      apply:{
        intro:"Write one opening that you could really use. No class? Write it for something you could teach one friend.",
        tasks:[
          {
            t:"Five minutes on one card",
            how:[
              "Choose a topic, and write who is coming.",
              "Write a starter task in one or two short sentences. Read it as a stranger: could you begin at once?",
              "Write the sentence that starts with “Today you’ll…”.",
              "Try it on one person, or read it aloud and time it."
            ],
            write:"Who: … Starter task: … I’ll greet people by… Today you’ll… When I tried it, …"
          }
        ],
        proof:"A card with a starter task that needs no explanation, and one sentence that points ahead."
      },
      sources:[
        {
          t:"Cooper, Haney, Krieg and Brownell (2017), What’s in a name? The importance of students perceiving that an instructor knows their names in a high-enrollment biology classroom, CBE Life Sciences Education",
          url:"https://doi.org/10.1187/cbe.16-08-0265"
        },
        {
          t:"Cook and others (2018), Positive greetings at the door: evaluation of a low-cost, high-yield proactive classroom management strategy, Journal of Positive Behavior Interventions",
          url:"https://doi.org/10.1177/1098300717753831"
        },
        {
          t:"Bruns and Luque (2015), Great Teachers: How to Raise Student Learning in Latin America and the Caribbean, World Bank",
          url:"https://openknowledge.worldbank.org/handle/10986/20488"
        },
        {
          t:"Pan and Carpenter (2023), Prequestioning and pretesting effects: a review of empirical research, theoretical perspectives, and implications for educational practice, Educational Psychology Review",
          url:"https://doi.org/10.1007/s10648-023-09814-5"
        },
        {
          t:"King-Shepard, Walker, Nokes-Malach, Carpenter and Fraundorf (2025), The effect of prequestions on learning: a multilevel meta-analysis, Educational Psychology Review",
          url:"https://doi.org/10.1007/s10648-025-10075-7"
        },
        {
          t:"What Works Clearinghouse (2020), review of the study by Cook and others, US Institute of Education Sciences",
          url:"https://ies.ed.gov/ncee/wwc/Study/88828"
        },
        {
          t:"Sundararajan and Adesope (2020), Keep it coherent: a meta-analysis of the seductive details effect, Educational Psychology Review",
          url:"https://doi.org/10.1007/s10648-020-09522-4"
        }
      ]
    },
    {
      id:"c1u3-l2",
      read: [{book:"teachtog", where:"Chapter 4, section 4.2 “Cognitive Load”", note:"See above all “Faded Examples” and “Cognitive Apprenticeship”: help that gets smaller step by step. Some examples are computer code."}],
      title:"Show, help, step back",
      minutes:55,
      goals:[
        "Choose the smallest help that gets a person moving again",
        "Demonstrate a skill in four steps, so that learners speak before they act",
        "Plan how your help will disappear",
        "Decide on the day whether people try first or watch first"
      ],
      hook:{
        q:"At a US university, three medical experts were filmed while they taught an emergency operation that opens the airway. Researchers compared their words with a full list of the steps. How many of the actions did they leave out, on average?",
        options:["Almost none", "About one in ten", "About half"],
        answer:2,
        reveal:"**About half: 51%.** Of the decisions along the way, they left out even more. It was a very small study, but earlier ones point the same way. These experts weren’t careless. When you know a skill well, some of the steps become automatic, so you don’t say them. It can happen to a good cook, driver or teacher. This lesson has a few ways to find the missing steps, and to help without taking over."
      },
      learn:[
        {
          h:"Twenty-one blocks",
          body:[
            "In the 1970s, a tutor sat down with thirty children, one after another. They were three, four and five years old. On the table were 21 blocks that could be fitted together to make a pyramid. The idea was to give a task that a child couldn’t yet do alone.",
            "The tutor had a rule: let the child do as much as possible. Help came first in words, and it depended on how the last try had gone. The tutor also kept the child interested, made the task simpler, pointed out what mattered, and kept frustration low.",
            "David Wood, Jerome Bruner and Gail Ross described this work in 1976. They called such help **[[psych-scaffolding|scaffolding]]**. The word is now used for many kinds of support. The important half is often forgotten: a scaffold is built to be taken down."
          ]
        },
        {
          h:"Help that goes up and down",
          body:[
            "How much help is right? In 1978, Wood and two colleagues tested four ways of teaching such a building task to 32 children of three and four. They expected the best results from a tutor who follows the child, and most of the results agreed. After a failure, that tutor gives a little more help. After a success, a little less. We’ll call it **[[teach-fitted-help|fitted help]]**. Researchers say *contingent* support.",
            "For that, you need more than two levels of help. Many of us have only “nothing” and “Let me do it for you.” So write a **[[teach-help-ladder|help ladder]]** before the lesson, from the smallest help to the largest.",
            {
              fig:"<svg viewBox=\"0 0 340 312\"><defs><marker id=\"c1u3-l2-ar\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><text class=\"s\" x=\"170\" y=\"18\" text-anchor=\"middle\">least help</text><rect class=\"d-sage\" x=\"72\" y=\"30\" width=\"196\" height=\"38\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"54\" text-anchor=\"middle\">Wait and watch</text><rect class=\"d-sage\" x=\"72\" y=\"80\" width=\"196\" height=\"38\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"104\" text-anchor=\"middle\">Ask: “What comes next?”</text><rect class=\"d-lup\" x=\"72\" y=\"130\" width=\"196\" height=\"38\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"154\" text-anchor=\"middle\">Point to the place</text><rect class=\"d-gold\" x=\"72\" y=\"180\" width=\"196\" height=\"38\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"204\" text-anchor=\"middle\">Say the next step</text><rect class=\"d-rose\" x=\"72\" y=\"230\" width=\"196\" height=\"38\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"254\" text-anchor=\"middle\">Do that step together</text><text class=\"s\" x=\"170\" y=\"288\" text-anchor=\"middle\">most help</text><path class=\"d-ink\" fill=\"none\" d=\"M34 96 L34 206\" stroke-width=\"2\" marker-end=\"url(#c1u3-l2-ar)\"/><path class=\"d-ink\" fill=\"none\" d=\"M306 206 L306 96\" stroke-width=\"2\" marker-end=\"url(#c1u3-l2-ar)\"/><text class=\"s\" x=\"34\" y=\"66\" text-anchor=\"middle\">Still</text><text class=\"s\" x=\"34\" y=\"82\" text-anchor=\"middle\">stuck?</text><text class=\"s\" x=\"34\" y=\"228\" text-anchor=\"middle\">One</text><text class=\"s\" x=\"34\" y=\"244\" text-anchor=\"middle\">down</text><text class=\"s\" x=\"306\" y=\"228\" text-anchor=\"middle\">It</text><text class=\"s\" x=\"306\" y=\"244\" text-anchor=\"middle\">worked?</text><text class=\"s\" x=\"306\" y=\"66\" text-anchor=\"middle\">One</text><text class=\"s\" x=\"306\" y=\"82\" text-anchor=\"middle\">up</text></svg>",
              alt:"Five boxes from top to bottom, from least help to most help. Wait and watch. Ask: what comes next? Point to the place. Say the next step. Do that step together. An arrow on the left goes down: still stuck, one down. An arrow on the right goes up: it worked, one up.",
              cap:"A help ladder. Start near the top, and move one box at a time."
            },
            "The ladder works without speech, too. A deaf learner may want your hand to point. A blind learner may ask you to put the tool in the right place and then let go. Ask before you touch anybody’s hands.",
            "There’s a price. Fitted help needs time to look first, and that’s hard with forty people. In 2015, Janneke van de Pol and colleagues reported on 30 teachers and 768 students who worked in small groups. Closely fitted help paid off when groups had long periods to work on their own. When help came often and those periods were short, *less* fitted help did better. So don’t watch over people all the time. Let people work, then look for those who are stuck in the same place, and help them together."
          ]
        },
        {
          h:"A demonstration in four steps",
          body:[
            "You may know *I do, we do, you do* from {{demonstrations-how-to}}. Teachers in health care often use a version with four steps, known as Peyton’s approach. Here the learner has to **say** the skill before doing it.",
            {
              table:[
                ["Step", "The baker, shaping a roll", "The learner"],
                ["1. Real speed", "Shapes one roll without a word", "Sees how it looks when it’s right"],
                ["2. Slowly", "Shapes another, and explains each move", "Listens, asks, looks again"],
                ["3. You tell me", "Does only what the learner says", "Gives the instructions, step by step"],
                ["4. Your turn", "Keeps quiet, hands behind the back", "Does it, and says each step aloud"]
              ]
            },
            "Step 3 is the clever one. It shows which steps the teacher forgot to say, as the experts did in the opening question. If the learner says “Now fold it” and forgets to turn the dough, the baker folds it without turning. Everyone sees the mistake, and nobody has failed.",
            "Does it work better than ordinary showing? In 2020, a review of studies from health training found a medium advantage right after the teaching. Later on, the advantage was uncertain. The method worked better in small groups, with few learners for each teacher. Treat the **[[teach-four-step-demo|four-step demonstration]]** as a good tool, and not as a law."
          ]
        },
        {
          h:"Plan the stepping back",
          body:[
            "Help that never ends teaches people to wait for it. On the other side, help that stops all at once feels like being pushed off a dock. So write down when each support will go.",
            {
              table:[
                ["Week", "What the baker still gives", "What the group does alone"],
                ["1", "Weighed flour, a card with pictures, a timer", "Mix and shape"],
                ["2", "The card and the timer", "Weigh, mix, shape"],
                ["3", "The card, face down on the table", "Everything; turn the card only if you’re stuck"],
                ["4", "A new kind of flour, and no card", "Everything, and decide when the dough is ready"]
              ]
            },
            "Which support goes first? Usually the one for the part that people can already do. You find that out by watching, and not from the calendar. If week 3 goes badly, the card comes back. That isn’t a defeat. Supports also leave at different times for different people.",
            "One thing doesn’t fade: an adjustment that a person needs. Captions, large print or a chair aren’t scaffolds. Nobody should have to grow out of them."
          ]
        },
        {
          h:"Show first, or let them try first?",
          body:[
            "Sometimes the best start is a problem that people can’t solve yet. They try, they mostly fail, and *then* you explain, using what they tried. We’ll call it **[[teach-try-first|try first]]**. In 2021, Tanmay Sinha and Manu Kapur combined 53 studies that compared the two orders. On average, people understood ideas somewhat better when they had tried first. For children in grades 2 to 5, it was the other way around: explaining first did better. And in all cases, an explanation really came.",
            "So neither side wins the old argument. On the day, ask three questions:",
            {
              ol:[
                "**Is it safe to get it wrong?** Think of bodies, money and other people’s things.",
                "**Do they know enough to have an idea?** Without one, people only wait for you.",
                "**Will I explain it afterward, and use what they tried?** If there’s no time for that, start with the explanation."
              ]
            },
            "Three times yes: let them try. The engineer can ask, “Why does this chain make a noise?” and let people look and listen for ten minutes. For anything that could hurt someone, show first, and stay beside them for the first tries."
          ]
        },
        {
          h:"Teaching without a lesson",
          body:[
            "Showing doesn’t have to mean a teacher at the front. The psychologist Barbara Rogoff describes a way of learning that seems to be especially common in many Indigenous communities of the United States, Mexico and Central America. Children are part of what their families and neighbors do. They watch closely, and they help with real work.",
            "This isn’t a trick for every classroom, and communities differ. But it raises a good question for a new volunteer or an apprentice: which small, *real* part of the job could this person do today?"
          ]
        },
        {
          h:"Your turn: a ladder for one skill",
          body:[
            "A new volunteer at a library must learn to put returned books back in the right place. The volunteer stands in front of the shelf with a book and doesn’t move. Write a help ladder with five steps, from the smallest help to the largest.",
            {h:"Check Your turn"},
            {
              ol:[
                "I wait for ten seconds and look at the shelf, not at the person.",
                "“What’s on the label?”",
                "I point to the first number on the label, and then to the sign on the shelf.",
                "“Go to the 600s first. Then look at the letters.”",
                "We find the place for this book together. The next one is yours."
              ]
            },
            "Is your first step really small? Does the last step still leave something for the person to do? And have you written what happens with the *next* book? That’s where the help should shrink."
          ]
        },
        {
          h:"Mix-ups, and where you’ll see this",
          body:[
            {
              table:[
                ["Easy to think", "What helps instead"],
                ["“A good teacher helps at once.”", "Look first. A person who’s quiet may be thinking."],
                [
                  "“They managed it with me, so they can do it.”",
                  "See it once without you, on another day or with another example."
                ],
                ["“If I explain it clearly, they don’t need to try.”", "The explanation is your work. The try is theirs."],
                [
                  "“I’ve told them every step.”",
                  "You’ve told them the steps that you noticed. Let somebody tell you the steps back."
                ]
              ]
            },
            {h:"Where you’ll see this"},
            {
              list:[
                "**On a building site:** the apprentice holds, then measures, then cuts.",
                "**At a swimming pool:** a hand under the back becomes one finger, and then only a voice.",
                "**In a language class:** the model dialogue loses three words each time it’s read."
              ]
            },
            {
              key:"Give the smallest help that gets a person moving, and take it away as soon as it has done its job. Plan the taking away before you begin."
            },
            "For the learner’s side of this, solved examples that lose a step each time, see {{study-solved-example}}. A short version of this lesson is in {{teach-fading-support}}.",
            {h:"Key terms"},
            {terms:["teach-fitted-help", "teach-help-ladder", "teach-four-step-demo", "teach-try-first"]}
          ]
        }
      ],
      try:[
        {
          id:"c1u3-l2-x1",
          after:2,
          type:"order",
          q:"A learner can’t thread a sewing machine. Put these helps in order, from the smallest to the largest.",
          items:[
            {t:"Wait a little and watch", why:"If you wait, the person may find the way alone."},
            {
              t:"“Where does the thread go after the first hook?”",
              why:"A question gives a direction, but the learner still does the thinking."
            },
            {t:"Point to the second hook", why:"You’ve shown the place, but the learner still has to find the movement."},
            {
              t:"“Go behind the hook, from right to left”",
              why:"You’ve said the whole step. The learner only has to do it."
            },
            {
              t:"Thread this part together, hand by hand",
              why:"This is the largest help that still leaves the learner a part."
            }
          ]
        },
        {
          id:"c1u3-l2-x2",
          after:2,
          type:"mcq",
          q:"A new nurse fits a bandage well after the trainer pointed to the starting place. What does *fitted help* suggest for the next bandage?",
          options:[
            {t:"Point again, because it worked", why:"The bandage went well, so now you can try with less help."},
            {t:"Explain the whole procedure once more from the start", why:"The nurse has just succeeded, so this would be much more help than needed."},
            {
              t:"Say nothing for the rest of the shift, whatever happens",
              why:"It’s right to help less, but you should give more help again if the person gets stuck."
            },
            {
              t:"Wait and watch, and point only if it’s needed",
              ok:true,
              why:"After a success, you move one step toward less help."
            }
          ]
        },
        {
          id:"c1u3-l2-x3",
          after:3,
          type:"match",
          q:"Someone teaches a neighbor to tie a strong knot in four steps. Match each step to what happens.",
          pairs:[
            ["Real speed", "The knot is tied once, in silence", "The learner sees what a good result looks like."],
            ["Slowly", "The knot is tied again, and each move is explained", "Now the learner hears the words together with the movement."],
            [
              "You tell me",
              "The teacher ties exactly what the learner says",
              "The learner must know the order, but doesn’t have to tie anything yet."
            ],
            ["Your turn", "The learner ties it and says each step", "The learner uses the words and the hands together."]
          ]
        },
        {
          id:"c1u3-l2-x4",
          after:5,
          type:"sort",
          q:"For each task, should you let people try first, or show them first?",
          buckets:["Try first", "Show first"],
          items:[
            {
              t:"Guess why one of two plants is yellow, before a lesson about light",
              b:0,
              why:"A guess is safe here, and everybody can have an idea."
            },
            {t:"Use a sharp slicing machine", b:1, why:"If someone uses the machine the wrong way, they could lose a finger."},
            {
              t:"Split a restaurant bill fairly when people ate different things, before a lesson on percentages",
              b:0,
              why:"People know the situation, and their different answers give you something to explain."
            },
            {
              t:"Mix two cleaning products",
              b:1,
              why:"Some mixtures are dangerous. Explain and show before anybody opens a bottle."
            },
            {
              t:"Sort ten words into two groups, before you explain the grammar",
              b:0,
              why:"Their groups show what they already notice."
            }
          ]
        },
        {
          id:"c1u3-l2-x5",
          after:4,
          type:"spot",
          q:"Here’s a plan for a four-week typing course. Tap the parts where the help **becomes less**.",
          ask:"reduces the help",
          parts:[
            {t:"Week 1: a picture of the keyboard is on the screen.", flag:false, why:"The support starts here, so it hasn’t become less yet."},
            " ",
            {
              t:"Week 2: the picture only shows the letters of the middle row.",
              flag:true,
              why:"People have to remember the other letters now."
            },
            " ",
            {
              t:"Week 2: there’s also a new worksheet about posture.",
              flag:false,
              why:"The worksheet is something new. It doesn’t take any support away."
            },
            " ",
            {
              t:"Week 3: the picture appears only after you press a key.",
              flag:true,
              why:"People look at the picture when they need it, and not all the time."
            },
            " ",
            {
              t:"Week 4: large letters stay on for the person who asked for them.",
              flag:false,
              why:"The large letters are an adjustment for this person, so they aren’t meant to fade."
            }
          ]
        },
        {
          id:"c1u3-l2-x6",
          after:3,
          type:"mcq",
          q:"An experienced cook writes down a recipe for a trainee. What’s the best way to find steps that are missing from it?",
          options:[
            {
              t:"The cook reads the recipe again very carefully",
              why:"The cook knows the steps so well that they won’t notice what’s missing."
            },
            {t:"The cook asks the trainee, “Is everything clear?”", why:"The trainee can’t know what isn’t there."},
            {
              t:"The cook does only what the trainee reads aloud from it",
              ok:true,
              why:"If a step is missing, everybody sees it at once, because nothing happens."
            },
            {
              t:"The cook adds more adjectives and exact measures",
              why:"If the cook only describes the same steps better, the missing ones are still missing."
            }
          ]
        },
        {
          id:"c1u3-l2-x7",
          after:4,
          type:"explain",
          q:"A colleague helps so kindly that the group can’t do anything alone after six weeks. What would you say? Use three or four sentences, and suggest one thing to try next week.",
          size:"3–4 sentences",
          model:"I can see how much the group trusts you, and that’s worth a lot. But I think they’ve learned to wait for your help. Next week, you could take away one thing they already manage, such as the word list, and leave the rest. If someone gets stuck, start with a question, and only say the answer if the question isn’t enough.",
          points:[
            "Recognizes the kindness",
            "Explains that help has to become smaller",
            "Suggests taking away one support, or starting with a smaller help"
          ]
        }
      ],
      apply:{
        intro:"Teach one small thing with your hands or on a screen. A person at your kitchen table is enough. If nobody’s there, write the plan.",
        tasks:[
          {
            t:"Show it, and then step back",
            how:[
              "Choose something that takes under five minutes, such as folding a letter or saving a file.",
              "Write a help ladder with five steps.",
              "Use the four-step demonstration. In step 3, do only what the person says.",
              "Notice which help you used, and how it became less."
            ],
            write:"The skill: … My ladder: 1 … 2 … 3 … 4 … 5 … In step 3, the person forgot… The smallest help that worked was…"
          }
        ],
        proof:"A ladder with five different helps, and one sentence about the smallest one that worked."
      },
      sources:[
        {
          t:"Wood, Bruner and Ross (1976), The role of tutoring in problem solving, Journal of Child Psychology and Psychiatry",
          url:"https://doi.org/10.1111/j.1469-7610.1976.tb00381.x"
        },
        {
          t:"Wood, Wood and Middleton (1978), An experimental evaluation of four face-to-face teaching strategies, International Journal of Behavioral Development",
          url:"https://doi.org/10.1177/016502547800100203"
        },
        {
          t:"van de Pol, Volman, Oort and Beishuizen (2015), The effects of scaffolding in the classroom: support contingency and student independent working time, Instructional Science",
          url:"https://doi.org/10.1007/s11251-015-9351-z"
        },
        {
          t:"Sullivan and others (2014), The use of cognitive task analysis to reveal the instructional limitations of experts in the teaching of procedural skills, Academic Medicine",
          url:"https://doi.org/10.1097/ACM.0000000000000224"
        },
        {
          t:"Sinha and Kapur (2021), When problem solving followed by instruction works: evidence for productive failure, Review of Educational Research",
          url:"https://doi.org/10.3102/00346543211019105"
        },
        {
          t:"Giacomino, Caliesch and Sattelmayer (2020), The effectiveness of the Peyton’s 4-step teaching approach on skill acquisition of procedures in health professions education, PeerJ",
          url:"https://doi.org/10.7717/peerj.10129"
        },
        {
          t:"Rogoff (2014), Learning by observing and pitching in to family and community endeavors: an orientation, Human Development",
          url:"https://doi.org/10.1159/000356757"
        }
      ]
    },
    {
      id:"c1u3-l3",
      read: [{book:"teachtog", where:"Chapter 9, section 9.2 “Peer Instruction”", note:"A well-tested routine: everybody votes, neighbors discuss, and everybody votes again."}],
      title:"Questions that make everybody think",
      minutes:55,
      goals:[
        "Ask a question so that the whole room has to think",
        "Use two pauses: one before the answer, one after it",
        "Choose between volunteers, a cold call, a warm call and an answer from everybody",
        "Respond to a wrong or thin answer in a way that keeps people thinking"
      ],
      hook:{
        q:"In some college classes, teachers often called on students who hadn’t raised a hand. In others, they did it less. What happened over the term to the number of students who volunteered in the first kind of class?",
        options:["It fell, because students waited to be called", "It stayed about the same", "It rose"],
        answer:2,
        reveal:"**It rose.** The students also felt more comfortable about speaking. That was the finding of a study in the *Journal of Management Education* in 2013. It doesn’t mean that being called on feels fine for everybody. You’ll meet the other side in this lesson, and a gentler way to do it."
      },
      learn:[
        {
          h:"Count the people who are thinking",
          body:[
            "A teacher in a class of forty asks, “Why does bread rise?” Three hands go up. The teacher smiles at the first one. “Because of the yeast!” “Very good.” And on goes the lesson.",
            "Now count. **How many people had to think?** One, certainly. Perhaps three. The other thirty-seven learned something too: if you look at your desk for two seconds, the question goes away.",
            "Nobody did anything wrong here. It’s how questions work in much of the world, and it feels lively from the front. But the teacher has found out what *one* person knows. This lesson has one idea in many forms: ask in such a way that everybody has to have an answer, even if only one person says it."
          ]
        },
        {
          h:"Two pauses",
          body:[
            "Try this order: **question, pause, name.** “Why might this loaf be flat?” Then wait. Then, “Amina, what do you think?” If you say the name first, everybody else can rest.",
            "The first pause is called [[wait-time|wait time]]. Around 1970, Mary Budd Rowe recorded science lessons in elementary schools. After a question, teachers waited for one second on average. With pauses of three to five seconds, answers grew longer, and more students spoke up without being asked. Fewer questions got no answer at all.",
            {
              fig:"<svg viewBox=\"0 0 340 300\"><defs><marker id=\"c1u3-l3-ar\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><rect class=\"d-lup\" x=\"60\" y=\"10\" width=\"220\" height=\"38\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"34\" text-anchor=\"middle\">You ask everybody</text><path class=\"d-ink\" fill=\"none\" d=\"M170 50 L170 66\" stroke-width=\"2\" marker-end=\"url(#c1u3-l3-ar)\"/><rect class=\"d-gold\" x=\"60\" y=\"68\" width=\"220\" height=\"38\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"92\" text-anchor=\"middle\">Pause 1: people think</text><path class=\"d-ink\" fill=\"none\" d=\"M170 108 L170 124\" stroke-width=\"2\" marker-end=\"url(#c1u3-l3-ar)\"/><rect class=\"d-sage\" x=\"60\" y=\"126\" width=\"220\" height=\"38\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"150\" text-anchor=\"middle\">One person answers</text><path class=\"d-ink\" fill=\"none\" d=\"M170 166 L170 182\" stroke-width=\"2\" marker-end=\"url(#c1u3-l3-ar)\"/><rect class=\"d-gold\" x=\"60\" y=\"184\" width=\"220\" height=\"38\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"208\" text-anchor=\"middle\">Pause 2: people add</text><path class=\"d-ink\" fill=\"none\" d=\"M170 224 L170 240\" stroke-width=\"2\" marker-end=\"url(#c1u3-l3-ar)\"/><rect class=\"d-lup\" x=\"60\" y=\"242\" width=\"220\" height=\"38\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"266\" text-anchor=\"middle\">You or others respond</text></svg>",
              alt:"Five boxes joined by arrows, from top to bottom. You ask everybody. Pause 1: people think. One person answers. Pause 2: people add. You or others respond.",
              cap:"Most teachers know the first pause. The second one is easy to forget."
            },
            "Rowe also measured a second one: **[[teach-second-wait|the pause after the answer]]**. It was even shorter, nine tenths of a second. We love to say “Good!” before the last word is out. Wait here too, for a breath or three. The speaker often adds the reason. Someone else may join in.",
            "How long is long enough? It depends on the question. For a name or a date, a long silence only feels strange. For “What would you do first?”, three seconds may be too short, above all in a second language. You can say it aloud: “Take ten seconds. No hands yet.” Then the silence has a job, and nobody has to be afraid of it."
          ]
        },
        {
          h:"Hands up, cold or warm?",
          body:[
            {
              table:[
                ["Way", "It sounds like", "Good for", "Take care"],
                ["Volunteers", "“Who’d like to start?”", "Opinions, personal stories", "The same three people"],
                ["Cold call", "“Amina, what do you think?”", "Keeping everybody ready", "Fear, if mistakes feel serious"],
                [
                  "Warm call",
                  "“Write one idea. In a minute, I’ll ask two of you to read yours.”",
                  "New groups, second languages, hard questions",
                  "It needs a little more time"
                ],
                [
                  "Everybody",
                  "“Show me with your fingers: one, two or three.”",
                  "A quick picture of the whole room",
                  "You see the choice, but not the reason"
                ]
              ]
            },
            "A **[[teach-cold-call|cold call]]** goes to someone who hasn’t volunteered. The study in our opening question, by Elise Dallimore and her colleagues, supports it. But in 2018, Katelyn Cooper and two colleagues reported on interviews with 52 students in large science classes. Clicker questions and group work made some people more anxious and others less. Being picked in public only made them more anxious. The main reason was the fear of being judged.",
            "Both can be true. Much depends on what happens after a mistake. That’s why the **[[teach-warm-call|warm call]]** is such a useful middle way: people get time, a note or a talk with a neighbor first. They also know what’s coming.",
            "Three rules make any call kinder. Tell the group early that you’ll invite people by name, and why. Let anybody say “Come back to me,” and then do come back. And never use a question to catch somebody who isn’t listening. That turns every later question into a trap."
          ]
        },
        {
          h:"Everybody answers",
          body:[
            "The strongest way to make everyone think is to ask for everyone’s answer. Give two to four choices. Count to three. All of them show at the same moment: fingers, a colored card, a word on a scrap of paper, a letter in the chat. This is an **[[teach-all-answer|all-answer question]]**.",
            "In 2007, Justus Randolph combined 18 studies of such cards. Compared with raising hands, they went with better test results, more participation and less disruption. A newer review added 15 later studies and found the same pattern.",
            "With seventy people and no paper, use fingers held in front of the chest. The neighbors can’t see them easily, but you can. For someone who can’t see your hands or the board, read all choices aloud. For someone who can’t lift an arm, agree on a word or a nod.",
            "Then *use* what you see. If nearly all are right, move on. If half are wrong, don’t say who. Say, “I see ones and threes. Tell your neighbor why you chose yours.” Vote again after a minute."
          ]
        },
        {
          h:"Questions that are worth a pause",
          body:[
            "“What’s the capital of…?” needs no thinking time. Either you know it or you don’t. Such questions have their use, for recall. But a thinking question gives people something to do with what they know.",
            {
              table:[
                ["Only checks a word", "Makes people think"],
                [
                  "What’s this part of the brake called?",
                  "The lever moves, and the wheel doesn’t slow down. Where would you look first?"
                ],
                ["What does “borrow” mean?", "Can I borrow a sandwich from you? Why does that sound odd?"],
                ["When do we wash our hands?", "I wash my hands, open the door and greet the patient. What’s the problem?"],
                ["Is this loaf ready?", "Here are two loaves. Which one needs five more minutes, and how can you tell?"]
              ]
            },
            "Look at the right column. The questions ask people to **predict, compare, find the mistake or choose and give a reason**. They’re about one concrete thing. And a wrong answer tells you something that you can use.",
            "Prepare two or three of these before each lesson, word for word. Good questions rarely arrive by themselves while forty people look at you."
          ]
        },
        {
          h:"What happens after the answer",
          body:[
            "In 2019, Christine Howe and her colleagues reported on lessons in 72 classes, with students aged ten and eleven. Two kinds of talk went with better results: building on what somebody said, and questioning it. But that held only where students took part a lot. The study shows a link. It can’t prove the cause.",
            "So don’t let the first good answer end the thinking. Some small sentences help:",
            {
              list:[
                "“Say a bit more about that.”",
                "“Who can add a reason?”",
                "“Does anybody see it differently?”",
                "“What made you choose that?” Ask this after right answers, too. Otherwise it always means “wrong”."
              ]
            },
            "**And when the answer is wrong?** Stay calm and exact. “That would be true for wheat flour. What’s different here?” You don’t have to call it right to be kind. Never leave the group unsure which answer holds. Come back to the speaker later with a question that they can answer."
          ]
        },
        {
          h:"Your turn: three better questions",
          body:[
            "The nurse has just explained how to report a broken wheelchair. These were the questions: “Is that clear? What’s a repair tag? Any volunteers to tell me the four points?” Write three questions that make all twelve people think. Say for each how they’ll answer.",
            {h:"Check Your turn"},
            {
              ol:[
                "**All-answer:** “Here are two short reports. Which one helps the repair team more, one or two? Fingers on three.” Then: “Tell your neighbor why.”",
                "**Warm call:** “Write the one thing that the repair team would call back to ask. In a minute, I’ll ask three of you to read yours.”",
                "**Second pause:** “What could go wrong if the third point is missing?” The nurse waits after the first answer, and somebody adds another."
              ]
            },
            "Check yours. Could anybody get through the question without having an answer? If so, change the way of answering before you change the words."
          ]
        },
        {
          h:"Mix-ups, and where you’ll see this",
          body:[
            {
              table:[
                ["Easy to think", "What helps instead"],
                [
                  "“Silence means that my question was bad.”",
                  "Silence often means that people are thinking. Count silently before you step in."
                ],
                [
                  "“Asking many questions makes a lively lesson.”",
                  "Three good ones with pauses often do more than thirty quick ones."
                ],
                [
                  "“I shouldn’t call on shy people at all.”",
                  "Invite them, with time and a note first. If you never ask them, that sends a message, too."
                ],
                ["“If one person says it, they’ve got it.”", "One person has got it. Look at the others."]
              ]
            },
            {h:"Where you’ll see this"},
            {
              list:[
                "**At a safety training:** all hold up a green or a red card for each picture.",
                "**At the dinner table:** “Everybody guess first. How old is this tree?”",
                "**On a tour:** a good guide asks which window is the oldest, and lets you look."
              ]
            },
            {
              key:"Ask everybody, pause, and choose who speaks only then. Pause again after the answer. If you need to know what the room knows, let the whole room answer."
            },
            "Pauses in talks and meetings are explained in {{touch-time-silence}}, and questions that check your own explanation in {{checking-understanding}}. This lesson in short: {{teach-questions-for-all}}.",
            {h:"Key terms"},
            {terms:["wait-time", "teach-second-wait", "teach-cold-call", "teach-warm-call", "teach-all-answer"]}
          ]
        }
      ],
      try:[
        {
          id:"c1u3-l3-x1",
          after:1,
          type:"mcq",
          q:"A teacher asks a class about bread dough. Which way of asking makes the most people think?",
          options:[
            {t:"“Pedro, why is the dough sticky?”", why:"The teacher says the name first, so the others can stop thinking."},
            {
              t:"“Why is the dough sticky?” (six seconds) “Pedro?”",
              ok:true,
              why:"Nobody knows who’ll be asked, so everybody thinks during the six seconds."
            },
            {t:"“The dough is sticky because of the water, isn’t it?”", why:"The question already gives the answer."},
            {
              t:"“Why is the dough sticky?” “It’s the water, of course.”",
              why:"The teacher answered before anybody could think."
            }
          ]
        },
        {
          id:"c1u3-l3-x2",
          after:2,
          type:"match",
          q:"Match each moment to the way of asking that fits best.",
          pairs:[
            [
              "You want to know quickly whether all thirty people can read the scale",
              "An all-answer question",
              "You can see the answers of the whole room at once."
            ],
            [
              "A hard question for a group that’s still new in the language",
              "A warm call",
              "People get time and can write a note before they have to speak."
            ],
            [
              "“Has anybody ever lived without electricity for a week?”",
              "Volunteers",
              "The question is personal, so people should choose whether to tell their story."
            ],
            [
              "A group that knows and trusts you, and a short question about yesterday",
              "A cold call",
              "Everybody stays ready, and nobody has to be afraid of a mistake."
            ]
          ]
        },
        {
          id:"c1u3-l3-x3",
          after:1,
          type:"order",
          q:"Put these moves in order for one good question.",
          items:[
            {t:"Ask the whole group", why:"Everybody may have to answer now, so everybody listens."},
            {t:"Wait", why:"People need this time to think."},
            {t:"Say a name", why:"By now, the others have already begun to think."},
            {t:"Wait again after the answer", why:"The speaker can add something, and so can the others."},
            {t:"Ask someone to build on it", why:"The group goes on thinking about the answer instead of stopping there."}
          ]
        },
        {
          id:"c1u3-l3-x4",
          after:4,
          type:"sort",
          q:"Which questions only check a word, and which ones make people think?",
          buckets:["Checks a word", "Makes people think"],
          items:[
            {t:"“What’s the name of this tool?”", b:0, why:"People know the name or they don’t. There’s nothing to think through."},
            {
              t:"“Which of these two tools would damage the screw, and why?”",
              b:1,
              why:"People have to compare and give a reason."
            },
            {t:"“What happens if we leave out the salt?”", b:1, why:"People have to predict what will happen."},
            {t:"“How do you spell *receipt*?”", b:0, why:"This is useful, but people only have to remember the spelling."},
            {
              t:"“I’ve filled in this form with one mistake. Where is it?”",
              b:1,
              why:"People have to check every part against what they know."
            },
            {t:"“In what year did the law change?”", b:0, why:"The year is a fact that people remember or look up."}
          ]
        },
        {
          id:"c1u3-l3-x5",
          after:5,
          type:"spot",
          q:"In a baking class, a learner says, “You always add more flour when the dough is wet.” Tap the parts of the baker’s reply that **keep the group thinking**.",
          ask:"keeps people thinking",
          parts:[
            {t:"“No.", flag:false, why:"The baker is honest, but if this were the whole answer, the talk would be over."},
            " ",
            {t:"When would that work?", flag:true, why:"The group has to look for a case in which the sentence is true."},
            " ",
            {
              t:"Some breads need a wet dough.",
              flag:false,
              why:"This is a correct fact, and it’s good to say. But here the baker does the thinking for the group."
            },
            " ",
            {
              t:"What would happen to this one with more flour?",
              flag:true,
              why:"Everybody can try to predict what would happen."
            },
            " ",
            {t:"Okay, page twelve.”", flag:false, why:"The baker moves on before anybody can answer the question."}
          ]
        },
        {
          id:"c1u3-l3-x6",
          after:3,
          type:"mcq",
          q:"Thirty people answer a question by showing 1, 2 or 3 fingers. Fourteen choose 1, which is wrong, and sixteen choose 3, which is right. What’s the best next step?",
          options:[
            {
              t:"Tell the fourteen that they should have listened",
              why:"This is unkind, and it teaches people to hide their answers."
            },
            {t:"Move on, because more than half were right", why:"Almost half of the room would go on with a mistake in their heads."},
            {
              t:"Explain everything again from the beginning",
              why:"You don’t yet know why they chose 1, and sixteen people don’t need it."
            },
            {
              t:"Let neighbors compare their reasons, and vote again",
              ok:true,
              why:"People hear another reason, and the second vote shows what has changed."
            }
          ]
        },
        {
          id:"c1u3-l3-x7",
          after:6,
          type:"explain",
          q:"“I never call on quiet students. I don’t want to hurt them.” Write three or four sentences to this teacher. Respect the worry, and offer another way.",
          size:"3–4 sentences",
          model:"Your worry is a real one, and some people do find it frightening to be picked in public. But if you never invite them, they may feel that you don’t expect anything from them. You could let everybody write one idea first, and tell two people that you’d like to hear theirs. They can always say, “Come back to me.”",
          points:[
            "Takes the worry seriously",
            "Explains what’s lost when someone is never asked",
            "Offers time, a note or a warning first"
          ]
        }
      ],
      apply:{
        intro:"You need one other person, or only a pen.",
        tasks:[
          {
            t:"One question, two pauses",
            how:[
              "Choose something you know well. Write one question that asks for a prediction, a comparison or a mistake.",
              "Ask one person, and count silently to five before you say anything.",
              "After the answer, count to three again. Notice what comes.",
              "Working alone? Write the question, two likely wrong answers, and what you’d say to each."
            ],
            write:"My question: … It asks people to… After the first pause: … After the second pause: … Next time, I’ll ask…"
          }
        ],
        proof:"A thinking question, and notes on what came after each pause (or two replies to wrong answers)."
      },
      sources:[
        {
          t:"Rowe (1972), Wait-time and rewards as instructional variables: their influence on language, logic, and fate control, conference paper, ERIC",
          url:"https://eric.ed.gov/?id=ED061103"
        },
        {
          t:"Rowe (1986), Wait time: slowing down may be a way of speeding up!, Journal of Teacher Education",
          url:"https://doi.org/10.1177/002248718603700110"
        },
        {
          t:"Dallimore, Hertenstein and Platt (2013), Impact of cold-calling on student voluntary participation, Journal of Management Education",
          url:"https://doi.org/10.1177/1052562912446067"
        },
        {
          t:"Cooper, Downing and Brownell (2018), The influence of active learning practices on student anxiety in large-enrollment college science classrooms, International Journal of STEM Education",
          url:"https://doi.org/10.1186/s40594-018-0123-6"
        },
        {
          t:"Randolph (2007), Meta-analysis of the research on response cards, Journal of Positive Behavior Interventions",
          url:"https://doi.org/10.1177/10983007070090020201"
        },
        {
          t:"Marsh, Cumming, Randolph and Michaels (2023), Updated meta-analysis of the research on response cards, Journal of Behavioral Education",
          url:"https://doi.org/10.1007/s10864-021-09463-0"
        },
        {
          t:"Howe, Hennessy, Mercer, Vrikki and Wheatley (2019), Teacher–student dialogue during classroom teaching: does it really impact on student outcomes?, Journal of the Learning Sciences",
          url:"https://doi.org/10.1080/10508406.2019.1573730"
        }
      ]
    },
    {
      id:"c1u3-l4",
      read: [{book:"teachtog", where:"Chapter 9, section 9.6 “Pair Programming”", note:"Two people, two roles, and regular changes. It was made for programming, but you can use the idea for other work."}, {book:"teachtog", where:"Chapter 9, section 9.8 “Sticky Notes”", note:"The part “To Distribute Attention” shows a simple way to include quiet people."}],
      title:"Pairs, groups and quiet people",
      minutes:55,
      goals:[
        "Run a pair task in three short steps",
        "Decide whether a task needs one person, two or a group",
        "Repair a group task, so that everybody has a part",
        "Make room for quiet people without forcing them to perform"
      ],
      hook:{
        q:"University students answered a hard biology question alone. Then they talked with their neighbors, and answered a new question about the same idea alone. What about those who said that *nobody* in their group had known the answer at first?",
        options:["They did worse, because wrong ideas spread", "Nothing changed", "They did better on the new question"],
        answer:2,
        reveal:"**They did better on the new question.** The study came from the University of Colorado in 2009. So talking isn’t only a way for the strong to hand answers to the weak. People who explain, doubt and compare can work something out together. It doesn’t happen in every group, though. The task decides a lot."
      },
      learn:[
        {
          h:"Eleven people and one pen",
          body:[
            "The language volunteer says, “Make three groups and talk about housing. You have fifteen minutes.” Here’s what happens.",
            {
              list:[
                "In the first group, a man who speaks well tells everybody about his landlord.",
                "In the second, one woman writes. Two people watch her pen. One looks for his glasses.",
                "The third group has finished after two minutes. “Yes, housing is expensive.” Now they’re talking about football, in their own language, and having a wonderful time."
              ]
            },
            "The volunteer thinks, *Group work doesn’t work with these people.* But look at the task. What should be ready after fifteen minutes? Who does what? Why would anybody need the others? The groups did exactly what the instruction asked for, and it asked for very little.",
            "Much of the difference is made before anybody moves a chair."
          ]
        },
        {
          h:"Begin with two",
          body:[
            "The pair is the smallest group and the most useful. Nobody can disappear in it, and you don’t have to move any furniture. A common routine has three steps, often called **[[teach-think-pair-share|think, pair, share]]**. Frank Lyman and his colleagues described it in 1981.",
            {
              ol:[
                "**Alone:** everybody writes or thinks for a minute. No talking yet.",
                "**Together:** two people compare. Give them a job: “Find one difference” or “Agree on one answer.”",
                "**Everybody:** a few pairs report. Ask for what the *other* person said, or for the point that they couldn’t agree on."
              ]
            },
            "Don’t skip the first step. Without it, the faster person speaks and the other one nods. With it, both arrive with something to say.",
            "The students in our opening question also answered alone first. The last person in an odd number joins a pair and makes it three. That isn’t a punishment, so don’t announce it like one."
          ]
        },
        {
          h:"Does this task need a group?",
          body:[
            "A group costs time. People have to move, agree and wait for each other. It’s worth it when several heads can do something that one can’t.",
            {
              table:[
                ["Work", "Best done", "Because"],
                ["Learn ten words, or practice a hand movement", "Alone", "Each person needs the practice"],
                ["Check an answer, or tell a short story", "In pairs", "Everybody speaks half of the time"],
                [
                  "Plan a meal for forty with little money",
                  "In a group of three or four",
                  "There are many good answers, and different experience helps"
                ],
                ["Hear the fire rules", "All together", "Everybody needs the same words at the same time"]
              ]
            },
            "So ask, “**What would the third person do?**” If you have no answer, make pairs. With four people, a quiet one can still get a turn. With seven, two or three people talk, and the rest become an audience."
          ]
        },
        {
          h:"What makes a group work",
          body:[
            "In 2013, Eva Kyndt and her colleagues combined 65 studies in which people learned together face to face. On average, learning together helped results, and how people felt about it, too. The size of the gain differed by subject, age and culture.",
            "But *when* does it help? In 1996, Robert Slavin reported on 99 studies in schools. Groups that only handed in one product together did hardly better than normal classes. Groups gained clearly when their success depended on what **each member** had learned. So two conditions belong together:",
            {
              list:[
                "**A shared goal.** The group succeeds together.",
                "**[[teach-own-part|An own part]].** What each person knows or can do is checked, and it counts. Nobody can hide, and nobody can do it all."
              ]
            },
            {
              ex:"“In groups of three, choose the best of these four apartments for a family of five. **One of you** reads the prices, **one** reads the rules, **one** has the map. Don’t show your sheet: tell the others. In twelve minutes, I’ll ask **any** of you for your choice and two reasons. That answer counts for all three.”",
              label:"The housing task, repaired"
            },
            "Now silence would cost the group something. The man who speaks well has to ask the woman with the map. And because *any* of them may be asked, they’ll make sure that all three can answer. Write the task where people can read it again, with the time and the result."
          ]
        },
        {
          h:"The famous puzzle",
          body:[
            "You may have heard of the **[[teach-jigsaw|jigsaw]]**. Each member of a group first learns one part of a topic with people from other groups. Then they all go home to their own group and teach it. Elliot Aronson and colleagues described it in a book in 1978. They hoped that children who need each other would learn to trust each other, and they studied it with Mexican American and Anglo (white, English-speaking) children in the United States.",
            "It’s a lovely idea. Does it help people learn more? In 2022, a team led by Arnaud Stanczak published five experiments with sixth graders. Taken together, the effect on learning was zero. A review of 69 studies in 2023 found results that differed widely from study to study.",
            "Why might that be? Slavin saw one problem: people study their own part well, and meet the other parts only briefly. There’s another risk. If one “expert” got it wrong, a whole group learns it wrong. If you use it, check the experts before they go home. And end with a short task in which everybody needs all the parts."
          ]
        },
        {
          h:"Quiet isn’t empty",
          body:[
            "Someone who says nothing for an hour may be bored. The same person may also be translating every sentence, or thinking hard, or tired after a night shift. In some families and schools, listening well is how you show respect. Some people are deaf or hard of hearing, and four voices at once are impossible to follow. You can’t tell from the front of the room.",
            "So don’t begin with “How do I make them talk?” Begin with “How can they take part?” There are many ways:",
            {
              list:[
                "Write first, and read it aloud later, or let a partner read it.",
                "Speak in the pair, and not in front of thirty people.",
                "Take the part that asks questions, or the part that draws.",
                "Hand in a note at the end: “One thing that I wanted to say.”",
                "Agree that only one person speaks at a time, and that everybody faces the group."
              ]
            },
            "There’s another reason for silence, and it’s less friendly. Groups soon decide who’s “good” at something, often by accent, gender, age or a school grade. Then they stop listening to the others. Elizabeth Cohen and Rachel Lotan studied this in 13 elementary classrooms. Where teachers worked against it more often, children with low status took part more. The others didn’t take part less.",
            "One way that you can try is to name, in public, a *real* skill that such a person has just shown. It has to be true and exact: “Listen to how Yusuf explained the map. We’ll need that for the next step.” False praise helps nobody, and everyone can hear it."
          ]
        },
        {
          h:"Your turn: repair a group task",
          body:[
            "The nurse plans this for eight new colleagues: “In two groups of four, discuss infection control. Then one person from each group tells us what you said.” Rewrite it. Say how many people work together, what they make, what each person does, and how the quiet ones get in.",
            {h:"Check Your turn"},
            {
              ex:"“Take one minute alone. Look at this photo of an empty treatment room, and write down two problems. Now compare in pairs, and agree on the most urgent one. Then two pairs meet: put your problems in order, and write one reason for each. In ten minutes, I’ll point to a problem on your list. The person with the shortest pencil explains it.”",
              label:"One way to do it"
            },
            "In yours, does everybody have something *before* the talking starts? Is there one result? Could one person do it all? If yes, take something away from that person: the pen, the sheet or the first word."
          ]
        },
        {
          h:"Mix-ups, and where you’ll see this",
          body:[
            {
              table:[
                ["Easy to think", "What helps instead"],
                ["“Talking means learning.”", "Look at what they make, and ask any member to explain it."],
                [
                  "“Strong people should always help weak ones.”",
                  "Sometimes. They also need work that challenges them, and nobody wants to be “the weak one” every week."
                ],
                [
                  "“The groups are busy, so I can check my messages.”",
                  "Walk around and listen. That’s where you find the next question."
                ],
                ["“Let the loudest group report.”", "Say early that anybody may be asked."]
              ]
            },
            {h:"Where you’ll see this"},
            {
              list:[
                "**In a workshop:** two people carry one long board, and neither can do it alone.",
                "**In a book club:** everybody brings one sentence on a card, and the talk begins with the cards.",
                "**In a kitchen brigade:** each person has one part of the plate, and the plate has to leave together."
              ]
            },
            {
              key:"Start alone, then in pairs. Use a group only when the task needs one. Then give it one goal, and check what each person can do."
            },
            "Leading a meeting or a debate is a different job. It’s in *Leading a discussion*, in Articulation. If group work feels harder to your learners than listening, that’s common, and {{study-fluency}} explains why. This lesson in short: {{teach-pairs-groups}}.",
            {h:"Key terms"},
            {terms:["teach-think-pair-share", "teach-own-part", "teach-jigsaw"]}
          ]
        }
      ],
      try:[
        {
          id:"c1u3-l4-x1",
          after:1,
          type:"order",
          q:"Put this pair task in order.",
          items:[
            {t:"“Look at the two labels. Say nothing yet.”", why:"Everybody needs a first look."},
            {t:"“Write down which one you’d buy, and why.”", why:"Now both people have something to say to each other."},
            {t:"“Compare with your neighbor. Find one difference.”", why:"The two people know what they’re looking for when they talk."},
            {t:"“Three pairs, please tell us: what did your *neighbor* say?”", why:"People can only answer if they listened to their neighbor."}
          ]
        },
        {
          id:"c1u3-l4-x2",
          after:2,
          type:"sort",
          q:"Alone, in pairs, or in a group of four? Choose the smallest size that the task really needs.",
          buckets:["Alone", "In pairs", "Group of four"],
          items:[
            {t:"Practice writing your own signature on a form", b:0, why:"You can only practice your signature with your own hand."},
            {t:"Say a phone number while somebody writes it down", b:1, why:"This task needs one speaker and one listener."},
            {
              t:"Plan a street party: food, music, permits and cleaning",
              b:2,
              why:"There are four different jobs and one shared result."
            },
            {t:"Read a text at your own speed", b:0, why:"People read at different speeds, and a partner doesn’t help here."},
            {
              t:"Ask and answer three questions about last weekend",
              b:1,
              why:"In a pair, each person speaks half of the time."
            },
            {
              t:"Judge a new product with one person each for price, safety, look and use",
              b:2,
              why:"The task needs four views, and each person has one of them."
            }
          ]
        },
        {
          id:"c1u3-l4-x3",
          after:3,
          type:"spot",
          q:"An engineer writes a group task. Tap the parts that make sure that **nobody can hide and nobody can do it all**.",
          ask:"gives everybody a part",
          parts:[
            {t:"Work in groups of three.", flag:false, why:"The size helps, but nobody has their own part yet."},
            " ",
            {
              t:"Each of you gets one of the three photos. Describe yours, but don’t show it.",
              flag:true,
              why:"The others can’t go on without this person’s photo."
            },
            " ",
            {
              t:"Find out what’s wrong with the bicycle.",
              flag:false,
              why:"The group has a clear shared result, but with only this sentence, one person could still do it all."
            },
            " ",
            {t:"You have ten minutes.", flag:false, why:"A time limit is useful, but it doesn’t decide who works."},
            " ",
            {t:"I’ll ask one of you, and I’ll choose who.", flag:true, why:"Nobody knows who’ll be asked, so everybody has to understand the answer."}
          ]
        },
        {
          id:"c1u3-l4-x4",
          after:4,
          type:"mcq",
          q:"In the jigsaw method, each group member becomes the “expert” on one part and teaches it. A colleague says it “always works.” What’s a fair reply?",
          options:[
            {
              t:"It’s been shown to be harmful, so nobody should use it",
              why:"The results of the studies differ, and some found the method helpful."
            },
            {
              t:"Results differ a lot, so check the “experts” before they teach",
              ok:true,
              why:"This fits what the research shows, and it gives you something practical to do."
            },
            {
              t:"It works for children, but never for adults",
              why:"The studies differ even among school classes, so age alone doesn’t explain it."
            },
            {t:"It’s only a game, and it was never studied", why:"The jigsaw method has been studied many times."}
          ]
        },
        {
          id:"c1u3-l4-x5",
          after:5,
          type:"match",
          q:"Match each reason for silence to something that could help.",
          pairs:[
            [
              "“I need time to find the words in this language.”",
              "A minute to write before anybody speaks",
              "People can find the words before they feel any pressure to speak."
            ],
            [
              "“I can’t hear when four people talk at once.”",
              "One speaker at a time, facing the group",
              "This helps lip-readers, people with hearing aids and everybody else."
            ],
            [
              "“They never listen to me anyway.”",
              "The teacher names a real skill that the person has just shown",
              "The group gets a true reason to listen."
            ],
            [
              "“I was taught that it’s rude to draw attention to yourself.”",
              "A fixed round in which each person has a turn",
              "With a fixed round, nobody has to push."
            ]
          ]
        },
        {
          id:"c1u3-l4-x6",
          after:3,
          type:"mcq",
          q:"A group of four produces an excellent poster. Later, only one of them can explain it. What was most likely missing?",
          options:[
            {t:"More time for coloring and design", why:"A prettier poster wouldn’t help the other three."},
            {t:"A bigger group with more ideas", why:"With more people, it’s even easier to stay out of the work."},
            {t:"A visible part for each person", ok:true, why:"All four shared the result, but they didn’t share the work."},
            {t:"A teacher who gives the answer first", why:"Then nobody would have had to think."}
          ]
        },
        {
          id:"c1u3-l4-x7",
          after:5,
          type:"explain",
          q:"A teacher gives points for “speaking often”. A quiet student writes excellent notes and never speaks up. What would you suggest to the teacher? Write three or four sentences.",
          size:"3–4 sentences",
          model:"I understand that you want everyone to take part. But points for speaking often reward one way of doing it, and people have good reasons for being quiet. You could count written ideas, good questions in pairs or a note at the end as well. And you could ask the student which way of joining in would feel possible.",
          points:[
            "Recognizes the teacher’s aim",
            "Says that taking part has several forms",
            "Offers at least one other way, or asks the student"
          ]
        }
      ],
      apply:{
        intro:"Take a real group task that you’ve met at school, at work or in a club. It may be a terrible one.",
        tasks:[
          {
            t:"Before and after",
            how:[
              "Write the old task in one or two sentences, as people heard it.",
              "Ask: what’s the result? What would the third person do? Could one person do it all?",
              "Write the new task. Add a minute alone, the size, one result, and one part for each person.",
              "Read it to someone, and ask: “What would you do first?”"
            ],
            write:"Old task: … What went wrong: … New task: … First everybody… Then in groups of… Each person… At the end… My listener would first…"
          }
        ],
        proof:"An old and a new version, in which the new one gives each person a visible part."
      },
      sources:[
        {
          t:"Smith, Wood, Adams, Wieman, Knight, Guild and Su (2009), Why peer discussion improves student performance on in-class concept questions, Science",
          url:"https://doi.org/10.1126/science.1165919"
        },
        {
          t:"Kyndt, Raes, Lismont, Timmers, Cascallar and Dochy (2013), A meta-analysis of the effects of face-to-face cooperative learning, Educational Research Review",
          url:"https://doi.org/10.1016/j.edurev.2013.02.002"
        },
        {
          t:"Slavin (1996), Research on cooperative learning and achievement: what we know, what we need to know, Contemporary Educational Psychology",
          url:"https://doi.org/10.1006/ceps.1996.0004"
        },
        {
          t:"Stanczak and others (2022), Do jigsaw classrooms improve learning outcomes? Five experiments and an internal meta-analysis, Journal of Educational Psychology",
          url:"https://doi.org/10.1037/edu0000730"
        },
        {
          t:"Cochon-Drouet and others (2023), Effects of the Jigsaw method on student educational outcomes: systematic review and meta-analyses, Frontiers in Psychology",
          url:"https://doi.org/10.3389/fpsyg.2023.1216437"
        },
        {
          t:"Aronson and others (1978), The Jigsaw Classroom, book, ERIC",
          url:"https://eric.ed.gov/?id=ED160576"
        },
        {
          t:"Cohen and Lotan (1995), Producing equal-status interaction in the heterogeneous classroom, American Educational Research Journal",
          url:"https://doi.org/10.3102/00028312032001099"
        }
      ]
    },
    {
      id:"c1u3-l5",
      read: [{book:"teachtog", where:"Chapter 11, section 11.3 “Hybrid Models”", note:"What live time is good for, and how live and recorded teaching can work together. Written before 2020."}],
      title:"Teaching live online",
      minutes:50,
      goals:[
        "Decide what belongs in a live session, and what people can do alone",
        "Plan something for people to do after each short part",
        "Invite cameras without demanding them",
        "Prepare breakout rooms, and a plan for weak connections"
      ],
      hook:{
        q:"In spring 2020, a biology course at Cornell University in the United States moved online. At the end, students were asked why they kept their cameras off. Which reason did they choose most often?",
        options:["Their internet was too slow", "They worried about how they looked", "They were doing something else"],
        answer:1,
        reveal:"**They worried about how they looked.** About four in ten chose that. About one in four didn’t want other people to be seen behind them, and one in five had a weak connection. It was one course, in one year. Still, a black square doesn’t tell you that nobody’s there. This lesson shows you other ways to find out."
      },
      learn:[
        {
          h:"Two students, one tutor, one screen",
          body:[
            "In 2021, students in Spain sat down after school for extra math. They were 12 to 15 years old, and they lived in very disadvantaged neighborhoods. The tutor was a qualified math teacher, somewhere else. There were two students on each call, three calls a week, for eight weeks.",
            "Chance decided who got a place. At the end, those in the program did better on math tests than those without one, and their grades in math were better, too. The economists Lucas Gortazar, Claudia Hupkau and Antonio Roldán-Monés reported this in 2024.",
            "Notice what made up this program: a trained teacher, tiny groups, a fixed time, several times a week. A call with eighty silent squares uses the same software, but it’s a different thing. **Live time is worth it when people do something with each other.** If they only listen, a recording would do, and they could pause it."
          ]
        },
        {
          h:"What’s worth being live for?",
          body:[
            "A lesson at a fixed time is called *synchronous*. We’ll call it a **[[teach-live-lesson|live lesson]]**. In 2021, Florence Martin and her colleagues combined 19 studies of such lessons. On what people learned, live online came out a little better than online courses without live meetings. Compared with a room, there was no clear difference.",
            "Live time is expensive. People change shifts, find a quiet corner and pay for data. So give it to the things that need other people.",
            {
              table:[
                ["Better live", "Better alone, before or after"],
                ["Trying something and getting an answer at once", "Watching a demonstration, twice if needed"],
                ["Questions that nobody expected", "Reading instructions and word lists"],
                ["Practicing a conversation", "Exercises at one’s own speed"],
                ["Finding out what the group can do", "Longer writing"]
              ]
            },
            "The engineer might send a six-minute video on Tuesday, and use Thursday’s call for the bicycles in people’s hallways: “Turn your pedal backward. What do you hear?”"
          ]
        },
        {
          h:"Online, you see fewer signs",
          body:[
            "In a room, you see pens stop, eyebrows go up, someone turn to a neighbor. Online, most of that is gone. You talk, and nothing comes back. So you have to *build in* the signs that a room gives you for free.",
            "After each short part, let everybody do one small thing. You don’t need a magic number of minutes. You need a rule: **never explain two new things in a row without an action between them.**",
            {
              list:[
                "**Type and hold.** “Write your answer in the chat, but don’t send it yet… Now send!” All the answers arrive together, and nobody copies the first one. This is [[teach-hold-send|type and hold]].",
                "**Show it.** People hold up a paper, the dough or the tool. Those without a camera describe it in five words.",
                "**Say one word.** Go through the list of names, one word each. It’s good for people on the phone.",
                "**Vote.** Use the poll, or numbers in the chat.",
                "**Draw or do.** “Close your eyes and find the brake cable with your fingers.”"
              ]
            },
            "Wait longer than in a room. The sound arrives late, people look for the button, and somebody is writing in a second language. If you count to three in a room, count to eight here."
          ]
        },
        {
          h:"Cameras: invite, don’t demand",
          body:[
            "It’s lonely to teach black squares, and it’s fair to say so: “I’d love to see a few faces if that works for you today.” But think twice before you make it a rule.",
            "In 2021, Kristen Shockley and her colleagues published an experiment with 103 employees that ran for four weeks. The same people worked with the camera on at some times, and off at others. With the camera on, they were more tired. On tired days, they spoke up less and felt less involved. The effect was stronger for women and for newer employees.",
            "There are other reasons, too. A camera shows a home, a baby or a bed in the kitchen. It uses data. So ask for faces when it matters, for example in the first two minutes, or in a pair. A learner who lip-reads may need to see whoever is speaking, so tell the group that: “Camera on while you speak, if you can.”",
            {
              tip:"Turn off the picture of yourself if your app allows it. Many people find it easier to look at the others."
            },
            "For children, the rules of the school and of the parents come first. Don’t teach a child alone on a private call that no other adult knows about. That protects both of you."
          ]
        },
        {
          h:"Small rooms that don’t go silent",
          body:[
            "A **[[teach-breakout-room|breakout room]]** is a small group in a call of its own. The usual accident is easy to describe. You explain the task, you press the button, and in each room someone says, “So… what are we supposed to do?”",
            {
              ol:[
                "**Before:** put the task in the chat or in a shared document, because your last slide often disappears. Ask one person to say it back.",
                "**Size:** two or three people. In a room of six, everybody waits for the others.",
                "**Product:** something small that they can bring back, such as one sentence or one number.",
                "**Time:** say it, and announce the last minute. Start shorter than you think.",
                "**Help:** show the group how to call you, and visit each room briefly. Say, “I’m only listening.”",
                "**After:** use what they made at once. Otherwise the next room will be quieter."
              ]
            },
            "You can’t hear all rooms at the same time. So let each one write its result in a shared place while it works. An empty line tells you where to go first."
          ]
        },
        {
          h:"When the connection is weak",
          body:[
            "Imagine that a third of your group joins from a phone, on a bus or behind a thin wall. That’s ordinary life in much of the world. Plan for them from the start.",
            {
              list:[
                "Send the pictures or the page beforehand. Then the call can continue with sound only.",
                "Say what’s on the screen: “On the left, there’s a clean chain.” It helps people on phones, blind people, and those who’ve looked away.",
                "Turn on captions if your app has them. They contain mistakes, so write names and numbers in the chat.",
                "Have a second way: a phone number, or a message group. Tell people what to do if *you* disappear: “Stay in the call for five minutes. If I’m not back, do task 3.”",
                "A helper can watch the chat and let people in. If you’re alone, plan pauses for the chat, and say when they come."
              ]
            },
            "A recording is kind to those who couldn’t come, but it catches faces and voices. Ask first. How to do that is in *Meetings and video calls*, in Tech Foundations."
          ]
        },
        {
          h:"Your turn: rescue a sixty-minute call",
          body:[
            "The baker’s first online class has fourteen people. The plan says: “10 minutes: technical questions. 35 minutes: presentation about sourdough with slides. 15 minutes: any questions?” Rewrite the hour. Mark each moment when people do something.",
            {h:"Check Your turn"},
            {
              ex:"**Two days before:** a page with pictures, and “Bring your starter in a glass.”\n**0:00** On the screen: “Smell your starter. Write one word in the chat.” Technical help for two people meanwhile.\n**0:08** A short demonstration: feeding the starter. Type and hold: “What will it look like tomorrow?”\n**0:20** Everybody feeds their own. Those without one say each step to a partner.\n**0:32** Rooms of two or three: “Compare your glasses. Bring back one difference.”\n**0:42** The differences, and what they mean.\n**0:52** “Write your plan for the next three days.” Two people read theirs.\n**0:58** What to do if it doesn’t bubble, and where to ask.",
              label:"One way to do it"
            },
            "The talk about sourdough isn’t lost. Part of it is on the page, and the rest comes when somebody’s glass raises the question."
          ]
        },
        {
          h:"Mix-ups, and where you’ll see this",
          body:[
            {
              table:[
                ["Easy to think", "What helps instead"],
                ["“I’ll do my normal lesson in front of a camera.”", "Keep the goal, and plan the actions again."],
                ["“Camera off means that nobody’s listening.”", "Ask for a word, a vote or a line in the chat."],
                ["“I need more tools.”", "Chat, voice and one shared page are enough. Learn those well."],
                ["“If I talk faster, I’ll get everything in.”", "Cut something. Sound delays and tired eyes need extra time."]
              ]
            },
            {h:"Where you’ll see this"},
            {
              list:[
                "**In health care:** a nurse shows a family by video how to change a bandage, and watches them do it.",
                "**In a choir that rehearses online:** everybody sings with the microphone off, and one person is heard.",
                "**At work:** a training for three countries has the same task in the chat in three languages."
              ]
            },
            {
              key:"Use live time for what needs other people. After each new thing, let everybody do something. Make it easy to take part with a voice, a word or a phone."
            },
            "The buttons and the etiquette of calls are in {{audio-video-calls}} and the lesson *Meetings and video calls*. A checklist for your next call: {{teach-live-online}}.",
            {h:"Key terms"},
            {terms:["teach-live-lesson", "teach-hold-send", "teach-breakout-room"]}
          ]
        }
      ],
      try:[
        {
          id:"c1u3-l5-x1",
          after:1,
          type:"sort",
          q:"You teach a language group online, with one live call of an hour a week. What belongs in the call?",
          buckets:["In the live call", "Before or after, alone"],
          items:[
            {
              t:"Two people practice a conversation with a doctor’s office",
              b:0,
              why:"You need another person who answers."
            },
            {t:"Reading a two-page text about health insurance", b:1, why:"People read at different speeds."},
            {
              t:"Questions about the letter that somebody got this week",
              b:0,
              why:"Nobody could have planned these questions, and other people will have the same ones."
            },
            {t:"Copying twenty new words into a notebook", b:1, why:"People can copy words without a partner."},
            {
              t:"Finding out why half the group made the same mistake",
              b:0,
              why:"In the call, you can ask, listen and try another explanation right away."
            },
            {t:"Watching the model dialogue for the third time", b:1, why:"If people have a recording, they can stop and repeat it alone."}
          ]
        },
        {
          id:"c1u3-l5-x2",
          after:4,
          type:"order",
          q:"Put these steps for a breakout room in order.",
          items:[
            {t:"Write the task in the chat", why:"People can still read the task when they no longer see your screen."},
            {
              t:"Ask one person to say the task in their own words",
              why:"You’ll hear what was unclear before the rooms open."
            },
            {t:"Open the rooms with two or three people each", why:"In a small room, everybody has to take part."},
            {t:"Announce the last minute", why:"People in the rooms have time to finish what they’re saying."},
            {t:"Use the results right away", why:"People see why the work in the rooms mattered."}
          ]
        },
        {
          id:"c1u3-l5-x3",
          after:3,
          type:"mcq",
          q:"In your online class, nine of twelve cameras are off, and you want to know whether people can follow. What’s the best first move?",
          options:[
            {
              t:"Say that people without a camera will be marked absent",
              why:"People may have good reasons, and a face doesn’t prove that they understand."
            },
            {
              t:"Let all type an answer and send it on your signal",
              ok:true,
              why:"You get twelve answers, with or without cameras."
            },
            {t:"Ask, “Is everybody still with me?”", why:"One person will write “yes”, and you’ll know as much as before."},
            {t:"Go on, and look at the results of the test next month", why:"That’s far too late to help anybody today."}
          ]
        },
        {
          id:"c1u3-l5-x4",
          after:5,
          type:"spot",
          q:"A teacher sends this message before a live online lesson. Tap the parts that help people with a **weak connection**.",
          ask:"helps with a weak connection",
          parts:[
            {
              t:"Our class starts at 18:00.",
              flag:false,
              why:"Everybody needs this information. Add the time zone if people live far apart."
            },
            " ",
            {
              t:"Here are the four pictures we’ll use. Save them today.",
              flag:true,
              why:"If people have the pictures, the call can go on with sound only."
            },
            " ",
            {t:"Please wear something comfortable.", flag:false, why:"That’s kind, but it doesn’t help the connection."},
            " ",
            {t:"You can also call this number and listen.", flag:true, why:"People don’t need fast internet for a phone call."},
            " ",
            {
              t:"If the call breaks, do task 3 and send me one line about it.",
              flag:true,
              why:"People know what to do even without you."
            },
            " ",
            {
              t:"We’ll watch a long film together.",
              flag:false,
              why:"A film uses a lot of data. It’s better to send the link and talk about the film live."
            }
          ]
        },
        {
          id:"c1u3-l5-x5",
          after:2,
          type:"match",
          q:"In a real room, you notice things just by looking and listening. Match each one to something that tells you the same on a call.",
          pairs:[
            [
              "You see that all pens have stopped",
              "“Write *done* in the chat when you’re finished”",
              "Now you know when to go on."
            ],
            [
              "You see different answers in people’s notebooks",
              "Type and hold: all send at the same moment",
              "You see all the answers, and nobody has time to copy."
            ],
            [
              "You hear pairs working",
              "Each breakout room writes in a shared page",
              "If a line is empty, you know which room needs help."
            ],
            [
              "Somebody looks puzzled",
              "A quick vote: 1 = clear, 2 = half, 3 = lost",
              "It’s easier to press a number than to say “I’m lost”."
            ]
          ]
        },
        {
          id:"c1u3-l5-x6",
          after:3,
          type:"mcq",
          q:"A manager writes, “A study of 103 employees proves that cameras must always be off in online meetings.” What’s the most accurate correction?",
          options:[
            {
              t:"It shows that cameras tired the people in this study",
              ok:true,
              why:"The finding is useful, but you still have to think about your group and your purpose."
            },
            {
              t:"It shows nothing, because a study with only 103 people can’t be used",
              why:"The researchers compared people with themselves over several weeks, so the study gives useful evidence."
            },
            {
              t:"It shows that people listen better with cameras on",
              why:"The study found more tiredness with cameras on, and tired people took part less."
            },
            {
              t:"It shows that only women should turn off their cameras",
              why:"The effect was stronger for women and new staff, but a rule for one group would be unfair."
            }
          ]
        },
        {
          id:"c1u3-l5-x7",
          after:4,
          type:"explain",
          q:"Write the message that you’d put in the chat before you send people into breakout rooms. Topic: anything you like. It should work for somebody who missed your explanation.",
          size:"3–5 short lines",
          model:"You’re in rooms of three. Look at the two photos of soup. Decide which one has been cooked too long, and write one reason in our shared page, on your room’s line. You have four minutes. If you need me, press “Ask for help”.",
          points:[
            "Says what to do in simple steps",
            "Names a small product and where to put it",
            "Gives the time",
            "Says how to get help"
          ]
        }
      ],
      apply:{
        intro:"Try this with one friend on a call. Or write the plan, and read it aloud with a timer.",
        tasks:[
          {
            t:"Ten live minutes",
            how:[
              "Choose one small thing to teach. Send one picture or a few lines beforehand.",
              "Plan two short parts. After each one, the other person does something.",
              "Teach for a minute with your own camera off. What must you now *say*?",
              "Ask your friend which moment was the clearest."
            ],
            write:"Topic: … Sent beforehand: … Part 1: … Then you… Part 2: … Then you… Without the camera, I had to say…"
          }
        ],
        proof:"A plan with two actions, and one thing that you had to put into words."
      },
      sources:[
        {
          t:"Gortazar, Hupkau and Roldán-Monés (2024), Online tutoring works: experimental evidence from a program with vulnerable children, Journal of Public Economics",
          url:"https://doi.org/10.1016/j.jpubeco.2024.105082"
        },
        {
          t:"Inter-American Development Bank (2023), Spain: a successful experience of remote tutoring",
          url:"https://doi.org/10.18235/0005077"
        },
        {
          t:"Martin, Sun, Turk and Ritzhaupt (2021), A meta-analysis on the effects of synchronous online learning on cognitive and affective educational outcomes, International Review of Research in Open and Distributed Learning",
          url:"https://doi.org/10.19173/irrodl.v22i3.5263"
        },
        {
          t:"Castelli and Sarvary (2021), Why students do not turn on their video cameras during online classes and an equitable and inclusive plan to encourage them to do so, Ecology and Evolution",
          url:"https://doi.org/10.1002/ece3.7123"
        },
        {
          t:"Shockley and others (2021), The fatiguing effects of camera use in virtual meetings: a within-person field experiment, Journal of Applied Psychology",
          url:"https://doi.org/10.1037/apl0000948"
        }
      ]
    },
    {
      id:"c1u3-l6",
      read: [{book:"carpteach", where:"Chapter 1, section 1.10 “Preparing to Teach”", note:"Read “Prepare to Use Formative Assessments” and “Prepare to Cut”. Don’t rely on its remark about an attention span of 10 to 15 minutes: the evidence for that is weak."}],
      title:"When the plan isn’t working",
      minutes:50,
      goals:[
        "Tell the difference between a tired group and a lost one",
        "Choose one of four moves in the middle of a lesson",
        "Keep three tasks ready that need no materials",
        "Learn from a bad lesson in five minutes, and then let it go"
      ],
      hook:{
        q:"In chemistry classes, students pressed a button when they noticed that their attention had slipped. How long were the lapses that they reported most often?",
        options:["A minute or less", "Five to ten minutes", "The rest of the lesson"],
        answer:0,
        reveal:"**A minute or less.** Attention came and went, and it changed faster and faster as a lecture went on. During demonstrations and questions that everybody answered, students reported fewer lapses. The effect lasted into the lecture that followed. This was what students noticed themselves, in three chemistry courses, in a study from 2010. So a wandering look isn’t a disaster. It’s normal, and you can do something about it."
      },
      learn:[
        {
          h:"The oven that stayed cold",
          body:[
            "It’s Saturday morning. Ten neighbors have shaped ten beautiful loaves, and the oven is cold. A fuse has blown. The baker’s plan says “Bake, 35 minutes”, and all the faces turn to the front.",
            "The baker takes a breath and says, “Well. The oven is on strike, so we’ll do the baking in our heads. In pairs: what would we see after five minutes? After twenty? How would we know that it’s ready?” Then everybody wraps a loaf in a cloth, takes it home and bakes it there. In the evening, somebody sends the group a photo of a very black loaf. It becomes the start of the next lesson.",
            "Not every rescue is so tidy. But look at what changed and what didn’t. The plan was gone. The **goal**, knowing when bread is ready, was still there. When a lesson falls apart, hold on to the goal and let go of the rest."
          ]
        },
        {
          h:"Lost, tired or somewhere else?",
          body:[
            "A group goes quiet. Your first thought may be, *I’m boring.* Your second may be, *They aren’t trying.* Both are guesses about people’s characters. Look for the cause first.",
            {
              table:[
                ["What you see", "It could be", "A quick check"],
                ["Nobody starts the task", "The instruction wasn’t clear", "“Tell your neighbor what to do first.”"],
                [
                  "Everybody makes the same mistake",
                  "Something is missing from before",
                  "Show it, and ask, “What happened here?”"
                ],
                ["Early finishers are chatting", "It’s too easy for them", "“Now make one that’s harder for the others.”"],
                [
                  "Yawns, slow pens",
                  "It’s late or hot, or people are hungry",
                  "Ask. Open a window. Stand up, or stretch where you are"
                ],
                [
                  "Phones under the table",
                  "A sick child, a new shift plan, or a dull half hour",
                  "Ask quietly, one person at a time"
                ]
              ]
            },
            "Attention comes and goes in everybody. You may have read that people can listen for only ten minutes. There’s little evidence for that number. When Neil Bradbury reviewed the studies in 2016, the largest differences were between one teacher and another."
          ]
        },
        {
          h:"Four moves",
          body:[
            "When something feels wrong, don’t decide from the front of the room. Give everybody one short task from today’s topic, and look at the results. Then choose.",
            {
              fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"c1u3-l6-ar\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><rect class=\"d-lup\" x=\"50\" y=\"8\" width=\"240\" height=\"50\" rx=\"10\" stroke-width=\"2\"/><text x=\"170\" y=\"29\" text-anchor=\"middle\">Something feels wrong.</text><text x=\"170\" y=\"47\" text-anchor=\"middle\">Give one quick task to all.</text><path class=\"d-ink\" fill=\"none\" d=\"M170 60 L170 80\" stroke-width=\"2\" marker-end=\"url(#c1u3-l6-ar)\"/><text class=\"s\" x=\"170\" y=\"98\" text-anchor=\"middle\">What do you see?</text><rect class=\"d-sage\" x=\"8\" y=\"110\" width=\"324\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"20\" y=\"129\" font-weight=\"700\">Nearly all can do it</text><text x=\"20\" y=\"147\">→ Go on, and skip a bit</text><rect class=\"d-gold\" x=\"8\" y=\"164\" width=\"324\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"20\" y=\"183\" font-weight=\"700\">About half can do it</text><text x=\"20\" y=\"201\">→ Pairs explain; new example</text><rect class=\"d-rose\" x=\"8\" y=\"218\" width=\"324\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"20\" y=\"237\" font-weight=\"700\">Few can do it</text><text x=\"20\" y=\"255\">→ Back to the last safe step</text><rect class=\"d-lup\" x=\"8\" y=\"272\" width=\"324\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"20\" y=\"291\" font-weight=\"700\">They can, but they’re tired</text><text x=\"20\" y=\"309\">→ Change the activity, or rest</text></svg>",
              alt:"A box at the top says: Something feels wrong. Give one quick task to all. An arrow leads to the question: What do you see? Four answers follow. Nearly all can do it: go on, and skip a bit. About half can do it: pairs explain, then a new example. Few can do it: back to the last safe step. They can, but they’re tired: change the activity, or rest.",
              cap:"One quick look, and then one of four moves."
            },
            "“Back to the last safe step” means the last thing that nearly all of them *could* do. Begin there, and take a smaller step this time. Saying the same words again, only louder, isn’t a move.",
            "And what about the end of the plan? It’s gone, and that’s all right. You did the hard thinking about this in *What to leave out*, in Unit 2. If you marked the parts that you could drop, you now only have to drop them."
          ]
        },
        {
          h:"Say it out loud",
          body:[
            "Many teachers hide a change of plan. The group notices anyway, and starts to wonder whose fault it is. One plain sentence is better:",
            {
              list:[
                "“That explanation didn’t help. Let me try it another way.”",
                "“I planned three parts. We’ll do two of them well.”",
                "“I’m not sure about that. Let’s look it up together in the break.”",
                "“I gave you the wrong number. Please change it to 15.”"
              ]
            },
            "None of these asks for pity, and none blames the group. They also show people something useful: a person who knows a subject can be wrong, fix it, and carry on.",
            "You’ve met experienced teachers who can leave their plan and find the way back, in *A lesson plan that survives real life*. That isn’t a gift from birth. It comes from knowing many examples, questions and usual mistakes. Those grow with every lesson that you teach.",
            "In 2018, Seth Parsons and seven colleagues reviewed the research on such changes from four decades. Researchers agree that good teachers adapt. But they use many names and methods for it, so it’s hard to add up what they found."
          ]
        },
        {
          h:"Three tasks in your pocket",
          body:[
            "A **[[teach-pocket-task|pocket task]]** needs no paper, no power and no preparation. It fits nearly any topic. Learn three by heart, and a dead projector becomes a small problem.",
            {
              table:[
                ["Pocket task", "What you say", "Why it’s useful"],
                [
                  "The absent friend",
                  "“Your neighbor missed today. Explain the main point in one minute.”",
                  "People find their own gaps"
                ],
                [
                  "Two true, one false",
                  "“Tell your partner two true things about today’s topic, and one false one.”",
                  "They must think about what’s exactly true"
                ],
                [
                  "The line",
                  "“Stand or point: left is *never*, right is *always*. Is it safe to…?”",
                  "You see all opinions at once"
                ],
                [
                  "Harder, please",
                  "“Write or say a question that would be difficult for this group.”",
                  "It works for those who are finished"
                ]
              ]
            },
            "Choose tasks that everybody in the room can do. If somebody can’t stand or cross the room, let the whole group point, and nobody is the exception."
          ]
        },
        {
          h:"When it’s about a person",
          body:[
            "Sometimes the plan is fine, and one person isn’t. Somebody talks through everything, makes fun of others or walks out. Start with the smallest thing: come a little closer, say the name kindly, and point to the task. If that isn’t enough, talk in private, about what you saw: “You’ve left three times today. Is something going on?”",
            "Protect the group, too. An insult needs a calm answer at once, in front of the people who heard it: “We don’t talk about each other like that here.” Then go on.",
            "Some things are bigger than a lesson: fear, violence, illness, a child who seems to be in danger. You aren’t alone with these, and you shouldn’t be. Know before your first lesson whom to tell, and follow the rules of your school or organization. If no one is in charge, find the local service in advance."
          ]
        },
        {
          h:"Your turn: three bad moments",
          body:[
            "What would you do in the next two minutes? Write one or two sentences for each.",
            {
              ol:[
                "The engineer has explained how the chain moves the wheel. Of nine people on the call, one can answer the first question.",
                "It’s 20:40. The language group can do the task, but two people are nearly asleep.",
                "The nurse’s film won’t start, and ten people are waiting."
              ]
            },
            {h:"Check Your turn"},
            {
              ol:[
                "Few can do it, so go back to the last safe step. “Let me try another way. Look only at the pedals. Which way does the chain move?”",
                "They can, but they’re tired. Change the activity: a spoken task in pairs, standing or sitting. Or finish early with one clear sentence.",
                "Use a pocket task: “You’ve all done this before. Tell your neighbor the step that people forget most.” Send the film later, or show the step with your hands."
              ]
            },
            "Did you check what the group could do before you chose? And did you keep the goal? Then your answer is a good one, even if it’s different."
          ]
        },
        {
          h:"Five minutes afterward",
          body:[
            "On the way home, a bad lesson gets bigger with every bus stop. Give it five minutes on paper, and then let it go:",
            {
              ex:"**What I saw:** Seven of nine drew the chain on the wrong side.\n**What I think happened:** My drawing showed the bicycle from the left. They looked at theirs from the right.\n**Next time, I’ll…** ask everybody to touch the chain first.",
              label:"Three lines"
            },
            "Write what you *saw*, not what you are. “I’m terrible at this” gives you nothing to change. If you can, ask a colleague to watch one lesson with one question from you. For example: “When did they stop writing?” One question makes it easier to watch, and easier to hear the answer.",
            {
              table:[
                ["Easy to think", "What helps instead"],
                ["“A good teacher follows the plan.”", "A good teacher follows the learners toward the goal."],
                ["“If they’re lost, I must explain more.”", "Often they need a smaller step, or a try."],
                ["“One bad evening means that I can’t teach.”", "It means one bad evening. Change one thing."]
              ]
            },
            {h:"Where you’ll see this"},
            {
              list:[
                "**In a clinic:** the patient looks blank, and the doctor reaches for a pen and draws.",
                "**At a birthday party:** the game is too hard for the little ones, so the big ones become their helpers.",
                "**At a market stall:** the card machine is down, and the seller takes out a notebook."
              ]
            },
            {
              key:"Keep the goal, and change the way. Look at what people can do, choose one move, say it plainly, and write three lines afterward."
            },
            "To prepare for trouble before it comes, go back to *A lesson plan that survives real life*, in Unit 2. For the questions that show you where a group is, see {{teach-questions-for-all}}.",
            {h:"Key terms"},
            {terms:["teach-change-course", "teach-pocket-task"]}
          ]
        }
      ],
      try:[
        {
          id:"c1u3-l6-x1",
          after:2,
          type:"match",
          q:"You teach a group of twelve and give one quick task. Match each result to your next move.",
          pairs:[
            ["Eleven of twelve have it right", "Go on, and shorten the practice", "Almost everybody can do it, so they don’t need more of the same."],
            [
              "Six have it right, six don’t",
              "Let neighbors explain, and then give a new example",
              "Half of the group knows how it works, so they can explain it to the others."
            ],
            [
              "Two have it right",
              "Return to the last thing that nearly all could do",
              "The last step was too big, so make it smaller."
            ],
            [
              "All have it right, and all are yawning",
              "Do something different, or take a break",
              "These people aren’t lost. They’re just tired."
            ]
          ]
        },
        {
          id:"c1u3-l6-x2",
          after:1,
          type:"sort",
          q:"After a lesson, you write down your thoughts. Is each one something you **saw**, or a **guess**?",
          buckets:["I saw it", "I’m guessing"],
          items:[
            {t:"Five people didn’t open the book", b:0, why:"Anybody in the room could have seen this."},
            {t:"They’re lazy", b:1, why:"This is a judgment. You don’t know the reason yet."},
            {t:"She looked at her phone four times", b:0, why:"You can count how often she looked."},
            {t:"He thinks that my lesson is bad", b:1, why:"You can’t see what someone thinks, but you could ask."},
            {t:"Nobody asked a question after the film", b:0, why:"You saw this happen, but you don’t know yet what it means."},
            {t:"This group doesn’t care about safety", b:1, why:"This is a big conclusion. Check it with one task first."}
          ]
        },
        {
          id:"c1u3-l6-x3",
          after:3,
          type:"mcq",
          q:"A baker who is teaching a class gave a wrong temperature, and notices it ten minutes later. What’s the best thing to say?",
          options:[
            {t:"Nothing. It would only make people nervous", why:"People’s bread would go wrong, and so would their notes."},
            {t:"“Who wrote down 320 °C? Please listen better.”", why:"The baker made the mistake, not the group."},
            {
              t:"“I’m so sorry, I’m hopeless with numbers, I always do this…”",
              why:"Now the group has to comfort the teacher."
            },
            {
              t:"“I gave you a wrong number. Please change it to 230 °C.”",
              ok:true,
              why:"The sentence is short and clear, and everybody can fix the number."
            }
          ]
        },
        {
          id:"c1u3-l6-x4",
          after:7,
          type:"order",
          q:"You’re teaching, and something feels wrong. Put these steps in order, up to the next lesson.",
          items:[
            {t:"Notice that something is wrong", why:"A feeling tells you that something is wrong, but it doesn’t explain it well."},
            {t:"Give everybody one quick task", why:"Now you can see where the group is."},
            {t:"Choose a move, and say it", why:"People can follow a change better when you tell them about it."},
            {t:"Write three lines after the lesson", why:"Write down what you saw, what you think and what you’ll change."},
            {t:"Change one thing next time", why:"If you only change one thing, you’ll see whether it helped."}
          ]
        },
        {
          id:"c1u3-l6-x5",
          after:7,
          type:"spot",
          q:"A teacher wrote this after a hard evening class. Tap the parts that are **useful for the next lesson**.",
          ask:"helps the next lesson",
          parts:[
            {
              t:"I’m just not a natural teacher.",
              flag:false,
              why:"This is a judgment about a person, and nobody can change that by Thursday."
            },
            " ",
            {t:"Four of ten mixed up the two forms.", flag:true, why:"The teacher saw this, and the number is exact."},
            " ",
            {
              t:"The two forms are the same color, so that may be the reason.",
              flag:true,
              why:"This is a guess about the cause, and the teacher can test it."
            },
            " ",
            {t:"This group is hopeless.", flag:false, why:"If you think this, you stop looking for a way to help the group."},
            " ",
            {t:"I’ll print one form in blue.", flag:true, why:"This is one change, and it’s small enough to do."}
          ]
        },
        {
          id:"c1u3-l6-x6",
          after:1,
          type:"mcq",
          q:"A colleague says, “People can’t listen for more than ten minutes, so I stop every ten.” What fits the evidence best?",
          options:[
            {
              t:"The breaks may be useful, but the number has weak support",
              ok:true,
              why:"People’s attention goes up and down all the time, and it can help to change the activity."
            },
            {t:"The number is right, and science has settled it", why:"A review from 2016 found that the studies don’t support it."},
            {
              t:"It’s wrong to change the activity, because people stop following",
              why:"In the chemistry study, students reported fewer lapses during and after a change."
            },
            {
              t:"The number is right for young people, who grew up with phones",
              why:"There’s no good evidence for a special limit of that kind."
            }
          ]
        },
        {
          id:"c1u3-l6-x7",
          after:3,
          type:"explain",
          q:"Halfway through, you see that only one of three parts will fit. Write what you’d say to the group, in two to four sentences.",
          size:"2–4 sentences",
          model:"I planned three parts for today, and the first one deserves more time. So let’s do it properly, and leave the other two. At the end, you’ll be able to fill in page one without help. I’ll send you the rest as a short text, and we’ll begin with it next week.",
          points:[
            "Says plainly that the plan changes",
            "Doesn’t blame the group",
            "Says what people will still be able to do today"
          ]
        }
      ],
      apply:{
        intro:"You don’t need a disaster for this. Prepare for one, or look back at one.",
        tasks:[
          {
            t:"A card for bad days",
            how:[
              "Choose a topic that you teach or could teach.",
              "Write the goal in one sentence. That’s what you’ll hold on to.",
              "Write three pocket tasks with words for this topic. Try one on a friend.",
              "Write one honest sentence that you could say when the plan changes."
            ],
            write:"My goal: … Pocket task 1: … 2: … 3: … When the plan changes, I’ll say: …"
          },
          {
            t:"Three lines about a real lesson",
            how:[
              "Think of a lesson, meeting or explanation that went badly. It can be your own, or one that you sat in.",
              "Write what you saw, what may have caused it, and one change. Leave out names."
            ],
            write:"What I saw: … What I think happened: … Next time, I’d…"
          }
        ],
        proof:"A card with a goal and three pocket tasks, and three lines without a judgment about anybody."
      },
      sources:[
        {
          t:"Bunce, Flens and Neiles (2010), How long can students pay attention in class? A study of student attention decline using clickers, Journal of Chemical Education",
          url:"https://doi.org/10.1021/ed100409p"
        },
        {
          t:"Bradbury (2016), Attention span during lectures: 8 seconds, 10 minutes, or more?, Advances in Physiology Education",
          url:"https://doi.org/10.1152/advan.00109.2016"
        },
        {
          t:"Parsons and others (2018), Teachers’ instructional adaptations: a research synthesis, Review of Educational Research",
          url:"https://doi.org/10.3102/0034654317743198"
        }
      ]
    }
  ],
  checkpoint:[
    "c1u3-q02",
    "c1u3-q05",
    "c1u3-q07",
    "c1u3-q11",
    "c1u3-q13",
    "c1u3-q17",
    "c1u3-q21",
    "c1u3-q24",
    "c1u3-q27",
    "c1u3-q30",
    "c1u3-q32",
    "c1u3-q34"
  ],
  codex:[
    {
      id:"teach-opening-a-lesson",
      title:"Opening a lesson",
      aka:["starter", "do-now", "warm-up", "first five minutes"],
      tags:["teaching", "lessons", "openings"],
      summary:"What the first five minutes are for, and how to fill them without a show.",
      levels:{
        starter:[
          "The first minutes of a lesson have four jobs: **welcome** people, let them **begin**, **bring back** what they know, and **point ahead**.",
          {
            ol:[
              "Write a short task where everybody can find it, before the first person arrives.",
              "Stand near the door. Greet people, by name if you can, and point to the task.",
              "Hear two or three answers.",
              "Say one sentence: “Today you’ll…”"
            ]
          },
          "A good starter task is quiet, short and clear. People can do it without you, and latecomers can join in. For a cooking class, it might be: “Smell these two spices. Which one did we use last week?”",
          "You don’t have to be funny. If you have a joke that belongs to the topic, enjoy it. If it leads away from the topic, keep it for the break.",
          "Keep important news for later. At the beginning, half of the people who need it are still looking for a chair."
        ],
        builder:[
          "**Three kinds of starter task.** Choose by what you need to know or do.",
          {
            table:[
              ["Kind", "Example", "Use it when"],
              ["Recall", "“Write two things from last week, without your notes”", "Today builds on last time"],
              [
                "Own experience",
                "“When did you last fill in a form that made you angry?”",
                "The topic is new, but life isn’t"
              ],
              ["Prequestion", "“Guess: how much of a loaf is water?”", "One point matters most today"]
            ]
          },
          "**Prequestions** ask about something that hasn’t been taught. Guessing first helps people learn the answer to *that* question. It helps little or not at all with the rest. Always give the answer in the lesson.",
          "**The test for a starter:** give it to somebody who knows nothing about your lesson. If they ask, “What am I supposed to do?”, write it again.",
          "**Large groups.** With seventy people and few materials, use the neighbor: “Tell each other one thing from yesterday.” Greet one row a day by name. Name cards help in any group where people don’t know each other, and you can read them, too.",
          "**Then point ahead.** Say what people will be able to do, and not what you’ll talk about. “You’ll be able to read your electricity bill” is better than “We’ll look at electricity bills.” One goal is enough for a tired evening."
        ],
        pro:[
          "**Greeting and a first task.** Cook and colleagues (2018) compared middle school teachers who had learned to greet students at the door with others who hadn’t. Chance decided who was in which group. Time on work rose, and disruption fell. The What Works Clearinghouse found in 2020 that the study missed its standards, because the groups weren’t shown to be alike at the start. Learning wasn’t reported.",
          "**Names.** Cooper and colleagues (2017) studied a large US biology class with name cards. 78% of the students thought that an instructor knew their name; the instructors knew 53%. Students most often said that the name cards were how the teachers learned their names.",
          "**Prequestions.** Pan and Carpenter (2023) reviewed the field: guessing often helps if people can study the right answer afterward. King-Shepard and colleagues (2025) combined the studies. The gain for what the question asked about was about two thirds of a standard deviation. For the rest of the lesson, it was close to zero. Giving the answers made the gain larger.",
          "**Fun that leads away.** Interesting but irrelevant extras can lower learning ([[seductive-details|seductive details]]). That’s a warning about the topic of a joke, and not a ban on jokes.",
          "**Lost time.** A World Bank book (Bruns and Luque, 2015) used visits to close to 15,000 classrooms in seven countries of Latin America and the Caribbean. The average teacher lost teaching time worth one day a week. Some of the causes, such as paperwork, aren’t in the hands of one teacher."
        ]
      },
      related:["teach-questions-for-all", "study-recall-practice"],
      sources:[
        {
          t:"Pan and Carpenter (2023), Educational Psychology Review",
          url:"https://doi.org/10.1007/s10648-023-09814-5"
        },
        {
          t:"Cook and others (2018), Journal of Positive Behavior Interventions",
          url:"https://doi.org/10.1177/1098300717753831"
        },
        {
          t:"King-Shepard and others (2025), Educational Psychology Review",
          url:"https://doi.org/10.1007/s10648-025-10075-7"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"teach-fading-support",
      title:"Showing, helping and stepping back",
      aka:["fading", "contingent support", "help ladder"],
      tags:["teaching", "practice", "support"],
      summary:"How to give the smallest help that works, and take it away in time.",
      levels:{
        starter:[
          "When somebody gets stuck, most of us do too much. We say the answer, or we take the tool. A better habit is a **help ladder**, from small to large:",
          {
            ol:[
              "Wait and watch.",
              "Ask, “What comes next?”",
              "Point to the right place.",
              "Say the next step.",
              "Do that step together."
            ]
          },
          "Start near the top of this list. If the person is still stuck, go one step down. As soon as something works, go one step up again. So help grows after a failure and shrinks after a success.",
          "Think of someone who’s learning to ride a bicycle. You hold the saddle, then you hold it lightly, and then you only run along beside it.",
          "One thing doesn’t shrink: what a person needs to take part at all, such as captions, large print or a chair."
        ],
        builder:[
          "**Showing a skill in four steps.** This version comes from medical training, and it’s known as Peyton’s approach.",
          {
            ol:[
              "Do it at real speed, in silence.",
              "Do it slowly, and explain each move.",
              "Do only what the learner tells you to do.",
              "The learner does it, and says each step."
            ]
          },
          "Step 3 lets the learner make mistakes with your hands. That’s safe, and everybody can see what was forgotten.",
          "**Planning the fade.** List the supports that you give: a model, a card with steps, weighed ingredients, a word list. Next to each, write when it’ll go. Take away first what helps with the part that people already do well.",
          {
            table:[
              ["Sign", "What to do"],
              ["They look at the card out of habit", "Turn it over, and leave it on the table"],
              ["They do it well while you stand there", "Walk away, and come back to look"],
              ["Most of them fail without the support", "Bring it back, and hide only a part"]
            ]
          },
          "**First show, or first try?** Let people try first if a mistake is safe, if they know enough to have an idea, and if a clear explanation follows ([[teach-try-first|trying first]]). Otherwise, show first. For knives, machines, chemicals and medicine, always show first, and stay close for the first tries."
        ],
        pro:[
          "**The origin.** Wood, Bruner and Ross (1976) described how one tutor helped thirty children between three and five to build a pyramid from 21 blocks. They named several things that a helper does, such as keeping the learner interested, making the task simpler, pointing out what matters and limiting frustration.",
          "**Contingent help.** Wood, Wood and Middleton (1978) compared four ways of helping 32 children of three and four with a hard building task. They had predicted that help that changes with success and failure would work best, and the results largely agreed. It was a small study with young children.",
          "**In classrooms.** Van de Pol and colleagues (2015) studied 30 teachers and 768 students aged 12 to 15. Closely fitted help did better when groups worked alone for long periods. When help was frequent and these periods were short, less fitted help did better. The authors conclude that scaffolding isn’t effective in every situation.",
          "**The four-step demonstration.** Giacomino and colleagues (2020) reviewed studies in health training. Right after the teaching, learners did better than with other ways of teaching, by nearly half a standard deviation. At later tests, the result was uncertain. The method worked better with few students for each teacher, and it was less clear with student tutors.",
          "**What experts leave out.** Sullivan and colleagues (2014) filmed three experts who taught one emergency procedure, and compared their words with a full list of steps. On average, 51% of the actions and 73% of the decisions were missing. It’s a tiny study at one university. *Cognitive task analysis*, a careful interview about each step, brought some of them back: the share of steps described rose from 44% to 66%.",
          "**Trying first.** Sinha and Kapur (2021) combined 53 studies. Solving a problem before the instruction helped more on average, by about a third of a standard deviation. In grades 2 to 5, instruction first did better. The gain was larger when the design followed the principles of *productive failure* closely."
        ]
      },
      related:["demonstrations-how-to", "study-solved-example", "teach-questions-for-all"],
      sources:[
        {
          t:"Wood, Bruner and Ross (1976), Journal of Child Psychology and Psychiatry",
          url:"https://doi.org/10.1111/j.1469-7610.1976.tb00381.x"
        },
        {t:"van de Pol and others (2015), Instructional Science", url:"https://doi.org/10.1007/s11251-015-9351-z"},
        {t:"Giacomino, Caliesch and Sattelmayer (2020), PeerJ", url:"https://doi.org/10.7717/peerj.10129"}
      ],
      checked:"2026-12"
    },
    {
      id:"teach-questions-for-all",
      title:"Questions for the whole room",
      aka:["cold call", "warm call", "response cards", "all-answer questions"],
      tags:["teaching", "questions", "participation"],
      summary:"How to ask so that everybody thinks, even if one person speaks.",
      levels:{
        starter:[
          "If you ask a question and take the first raised hand, one person thinks and many rest. Three habits change that.",
          {
            ol:[
              "**Question, pause, name.** Say the name last. Until then, anybody could be next.",
              "**Pause again** after the answer. The speaker, or somebody else, often adds the reason.",
              "**Let everybody answer** at once when you need to know what the room knows: fingers, a card, a word on paper."
            ]
          },
          "Give people time. For a question that needs thinking, three seconds is a beginning. You can say it aloud: “Take ten seconds. No hands yet.”",
          "When an answer is wrong, stay calm and exact: “That’s true for summer tires. What about winter?” Everybody should know at the end which answer holds.",
          "You don’t need many questions. Two or three good ones, prepared word for word, are enough for a lesson."
        ],
        builder:[
          "**Four ways to get an answer**",
          {
            table:[
              ["Way", "Strong point", "Weak point"],
              ["Volunteers", "People choose to speak", "It’s often the same people"],
              ["Cold call: someone who hasn’t volunteered", "Everybody stays ready", "It can frighten people"],
              ["Warm call: time and a warning first", "People have something to say", "It takes a minute longer"],
              ["All answer at once", "You see the whole room", "You don’t hear the reasons"]
            ]
          },
          "A good round combines them: all choose with their fingers, neighbors compare reasons, all choose again, and two people are asked for their reason.",
          "**Questions that need thinking** ask people to predict, compare, find a mistake, or choose and give a reason. Use one concrete thing: “Which of these two receipts is wrong?”",
          "**Useful follow-ups:** “Say a bit more.” “Who can add a reason?” “Does anybody see it differently?” “What made you choose that?” Use the last one after right answers, too.",
          "**Rules that make calls kinder.** Explain early why you invite people by name. Allow “Come back to me,” and do come back. Never use a question to catch somebody.",
          "**Access.** Read choices aloud for people who can’t see them. Agree on another sign with those who can’t lift a hand. For deaf learners, show the question in writing, and make sure that they can see who’s speaking."
        ],
        pro:[
          "**Wait time.** Rowe (1972) used five years of recorded science lessons in elementary schools. Teachers waited about one second after a question, and nine tenths of a second after an answer. With pauses of three to five seconds, answers became longer, and students whom teachers saw as slow answered more often. Tobin’s review (1987) covers several subjects and ages. It concludes that wait time seems to help with questions that need thinking. Ingram and Elliott (2016) warn that longer isn’t always better.",
          "**Cold calls.** Dallimore, Hertenstein and Platt (2013) compared classes with many and with few cold calls. Where cold calls were frequent, more students volunteered, and their number and comfort grew over time. Cooper, Downing and Brownell (2018) interviewed 52 students in large science classes. For them, cold calls only raised anxiety, mostly through the fear of being judged. The studies ask different questions, and both describe college students.",
          "**Everybody answers.** Randolph (2007) combined 18 studies of response cards. They went with better tests and quizzes, more participation and less off-task behavior than hand-raising. An update (Marsh and colleagues, 2023) added 15 studies and agreed.",
          "**Talk that builds.** Howe and colleagues (2019) filmed two lessons in each of 72 classes, with students aged ten and eleven. Building on others’ ideas and questioning them went with better results, but only where students took part a lot. It’s a correlation.",
          "**In short:** who thinks matters more than who speaks, and the way that mistakes are treated decides whether people dare."
        ]
      },
      related:["touch-time-silence", "checking-understanding", "teach-pairs-groups"],
      sources:[
        {t:"Tobin (1987), Review of Educational Research", url:"https://doi.org/10.3102/00346543057001069"},
        {
          t:"Dallimore, Hertenstein and Platt (2013), Journal of Management Education",
          url:"https://doi.org/10.1177/1052562912446067"
        },
        {
          t:"Cooper, Downing and Brownell (2018), International Journal of STEM Education",
          url:"https://doi.org/10.1186/s40594-018-0123-6"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"teach-pairs-groups",
      title:"Pairs and groups in a lesson",
      aka:["cooperative learning", "group work", "think-pair-share", "jigsaw"],
      tags:["teaching", "groups", "participation"],
      summary:"When to use two people or four, and how to give each of them a part.",
      levels:{
        starter:[
          "Working together helps when several heads can do what one can’t. For most things, two people are enough.",
          "**Think, pair, share** has three steps:",
          {
            ol:[
              "Everybody thinks or writes alone for a minute.",
              "Two people compare. They have a job, such as “Find one difference.”",
              "A few pairs tell the group what they found."
            ]
          },
          "Before you make bigger groups, ask, “What would the third person do?” If you don’t know, stay with pairs.",
          "A group task needs **a shared goal** and **a part for each person**. For example, three people choose a birthday present together. One has the prices, one knows the person’s hobbies, and one knows what can be delivered in time.",
          "Quiet people aren’t empty. Let them write first, speak in the pair, or take a part such as asking the questions."
        ],
        builder:[
          "**A checklist for a group task**",
          {
            list:[
              "What’s ready at the end? One list, one choice, one drawing.",
              "Who has what? Give each person a different sheet, tool or question.",
              "Does everybody get a minute alone first?",
              "How long, and where’s the task written?",
              "Who reports? Say that it could be anybody."
            ]
          },
          "**Size.** Three or four people is a good limit. In larger groups, two or three talk, and the others watch.",
          "**Who with whom?** Change the groups often. Fixed “strong” and “weak” groups become a label. For a delicate topic, let people choose their partner.",
          "**While they work,** walk around and listen. Help with a question, and move on. Collect one good idea from each group, so that you can call on people who wouldn’t offer it.",
          {
            table:[
              ["Trouble", "Repair"],
              ["One person does it all", "Give the pen or the last word to someone else"],
              ["They’re finished in a minute", "Ask for a second-best answer, and why it’s only second"],
              ["Nobody talks", "Go back to pairs, with a written first sentence"],
              ["It’s too loud", "One speaker at a time in each group; move two groups apart"]
            ]
          },
          "**Jigsaw** means that each person learns one part and teaches it to the group. Check the parts before anybody teaches them."
        ],
        pro:[
          "**Averages.** Kyndt and colleagues (2013) combined 65 studies of learning together face to face in real classrooms. They found a benefit for results and for attitudes. Its size differed by subject, age and culture.",
          "**Conditions.** Slavin (1996) reported on 99 school studies of at least four weeks. When groups were rewarded for what each member had learned, the typical gain was about a third of a standard deviation. With one group product, or no group reward, it was close to zero. In such groups, one or two people may do all the work. Other researchers disagree about rewards.",
          "**Peer discussion.** Smith and colleagues (2009) asked genetics students pairs of similar questions. After talking with neighbors, students did better on the second one, even when nobody in the group had known the first answer.",
          "**Jigsaw.** Stanczak and colleagues (2022) ran five randomized experiments with sixth graders. The average effect on learning was zero. A review of 69 studies by Cochon-Drouet and colleagues (2023) found results that varied very widely. The number of students studied, the mix of students and the topic may explain some of that.",
          "**Status.** Cohen and Lotan (1995) studied 13 elementary classrooms in which groups had children of many levels. Where teachers more often used methods to raise the standing of low-status children, those children took part more, and the others didn’t take part less.",
          "**Feelings.** In an experiment in college physics (Deslauriers and colleagues, 2019), students learned more in active lessons than in polished lectures, but felt that they’d learned less. Tell people why you’re doing it."
        ]
      },
      related:["teach-questions-for-all", "study-group", "study-fluency"],
      sources:[
        {t:"Kyndt and others (2013), Educational Research Review", url:"https://doi.org/10.1016/j.edurev.2013.02.002"},
        {t:"Smith and others (2009), Science", url:"https://doi.org/10.1126/science.1165919"},
        {
          t:"Slavin (1996), Contemporary Educational Psychology",
          url:"https://doi.org/10.1006/ceps.1996.0004"
        },
        {
          t:"Cohen and Lotan (1995), American Educational Research Journal",
          url:"https://doi.org/10.3102/00028312032001099"
        },
        {
          t:"Deslauriers and others (2019), Proceedings of the National Academy of Sciences",
          url:"https://doi.org/10.1073/pnas.1821936116"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"teach-live-online",
      title:"Teaching live online",
      aka:["synchronous teaching", "video lesson", "webinar"],
      tags:["teaching", "online", "video calls"],
      summary:"What to do live, what to send beforehand, and how to include people on phones.",
      levels:{
        starter:[
          "Use live time for things that need other people: trying, answering, asking, practicing a conversation. Send the rest beforehand, or afterward.",
          "The most useful rule is short: **never explain two new things in a row without an action between them.** The action can be small:",
          {
            list:[
              "everybody types an answer, and all send it together",
              "each person says one word",
              "people show what they’ve made",
              "rooms of two or three compare something"
            ]
          },
          "Don’t demand cameras. People have good reasons to keep them off, from tiredness to a crowded home. Ask for an answer, and you’ll know who’s with you.",
          "Many people join on a phone. Say aloud what’s on the screen, send pictures before the call, and tell everybody what to do if the line breaks."
        ],
        builder:[
          "**A checklist for a live hour**",
          {
            ol:[
              "**Two days before:** send the page, the pictures and one thing to bring.",
              "**First minute:** a task on the screen, so that people begin while others connect.",
              "**Each part:** one new thing, and then one action.",
              "**Rooms:** two or three people, the task in the chat, one small product, a clear time, and a way to call you.",
              "**Last five minutes:** what people will do next, in their own words."
            ]
          },
          "**Type and hold.** Everybody writes in the chat, but nobody sends until you say so. You get honest answers instead of copies of the first one.",
          "**Waiting.** Wait longer than in a room. The sound has a delay, and people have to find the button.",
          "**A helper** can watch the chat and let people in. Without one, plan pauses for the chat, and announce them.",
          {
            table:[
              ["Problem", "Prepared answer"],
              ["The teacher’s line breaks", "“Wait five minutes, and then do task 3”"],
              ["Somebody has no video", "The page beforehand, and a phone number"],
              ["Somebody lip-reads", "Whoever speaks turns the camera on if possible; captions on"],
              ["Nobody talks in the rooms", "Smaller rooms, and a first sentence to finish"]
            ]
          },
          "**With children,** follow the rules of the school and the parents. No private calls that no other adult knows about."
        ],
        pro:[
          "**Compared with other ways.** Martin and colleagues (2021) combined 19 studies of live online lessons. For learning, they came out somewhat better than online courses without live meetings. Compared with teaching in a room, there was no clear difference. The studies differed a lot.",
          "**A strong design.** Gortazar, Hupkau and Roldán-Monés (2024) tested free math tutoring in Spain. Qualified math teachers met two students at a time by video, three times a week for eight weeks. Chance decided who got a place. Test scores rose by about a quarter of a standard deviation, and math grades rose, too. The program had tiny groups and paid professionals, so the result can’t be carried over to large webinars.",
          "**Cameras.** Shockley and colleagues (2021) followed 103 employees for four weeks. With cameras on, people were more tired, and tiredness went with less speaking up and engagement. The effect was stronger for women and newer staff. Castelli and Sarvary (2021) asked 276 Cornell students for their reasons. Appearance came first (41%), then people in the background (26%) and a weak connection (22%). They recommend that teachers encourage cameras without requiring them, and get people to do something in class.",
          "**What this means for a plan.** The program and the group size matter more than the software. Before you add a tool, ask what people will do with it, and whether it works on an old phone."
        ]
      },
      related:["audio-video-calls", "teach-questions-for-all", "teach-pairs-groups"],
      sources:[
        {
          t:"Martin and others (2021), International Review of Research in Open and Distributed Learning",
          url:"https://doi.org/10.19173/irrodl.v22i3.5263"
        },
        {
          t:"Gortazar, Hupkau and Roldán-Monés (2024), Journal of Public Economics",
          url:"https://doi.org/10.1016/j.jpubeco.2024.105082"
        },
        {t:"Castelli and Sarvary (2021), Ecology and Evolution", url:"https://doi.org/10.1002/ece3.7123"}
      ],
      checked:"2026-12"
    }
  ],
  terms:[
    {
      id:"teach-starter-task",
      term:"Starter task",
      def:"A short task that people can begin alone as soon as they arrive. It connects to the lesson and needs no help.",
      codex:"teach-opening-a-lesson"
    },
    {
      id:"teach-prequestion",
      term:"Prequestion",
      def:"A question about something that hasn’t been taught yet. People guess first, and learn the answer later.",
      codex:"teach-opening-a-lesson"
    },
    {
      id:"teach-fitted-help",
      term:"Fitted help",
      def:"Help that follows the learner: a little more after a failure, a little less after a success. Researchers call it contingent support.",
      codex:"teach-fading-support"
    },
    {
      id:"teach-help-ladder",
      term:"Help ladder",
      def:"A list of helps, prepared before the lesson, from the smallest to the largest.",
      codex:"teach-fading-support"
    },
    {
      id:"teach-four-step-demo",
      term:"Four-step demonstration",
      def:"A way to show a skill: at real speed, slowly with words, with the learner giving the instructions, and then by the learner. It’s also called Peyton’s approach.",
      codex:"teach-fading-support"
    },
    {
      id:"teach-try-first",
      term:"Try first",
      def:"Letting people work on a problem before you explain it, and using their attempts in the explanation. Researchers call one form of it productive failure.",
      codex:"teach-fading-support"
    },
    {
      id:"teach-second-wait",
      term:"Second wait",
      def:"The pause after an answer. It gives the speaker and the group time to add something.",
      codex:"teach-questions-for-all"
    },
    {
      id:"teach-cold-call",
      term:"Cold call",
      def:"Asking a person who hasn’t volunteered to answer.",
      codex:"teach-questions-for-all"
    },
    {
      id:"teach-warm-call",
      term:"Warm call",
      def:"Asking a person by name after they’ve had a warning and time to prepare.",
      codex:"teach-questions-for-all"
    },
    {
      id:"teach-all-answer",
      term:"All-answer question",
      def:"A question that everybody answers at the same moment, for example with fingers, cards or the chat.",
      codex:"teach-questions-for-all"
    },
    {
      id:"teach-think-pair-share",
      term:"Think, pair, share",
      def:"A routine with three steps: think alone, compare with one person, and tell the whole group.",
      codex:"teach-pairs-groups"
    },
    {
      id:"teach-own-part",
      term:"Own part",
      def:"Something in a group task that one person must know or do, and that can be seen. Researchers call it individual accountability.",
      codex:"teach-pairs-groups"
    },
    {
      id:"teach-jigsaw",
      term:"Jigsaw",
      def:"A group method in which each person learns one part of a topic and teaches it to the others.",
      codex:"teach-pairs-groups"
    },
    {
      id:"teach-live-lesson",
      term:"Live lesson",
      def:"A lesson in which everybody takes part at the same time, for example on a call. The technical word is *synchronous*.",
      codex:"teach-live-online"
    },
    {
      id:"teach-hold-send",
      term:"Type and hold",
      def:"Everybody writes an answer in the chat, and all send it at the same moment.",
      codex:"teach-live-online"
    },
    {
      id:"teach-breakout-room",
      term:"Breakout room",
      def:"A small group in a call of its own, for a few minutes of a larger call.",
      codex:"teach-live-online"
    },
    {
      id:"teach-change-course",
      term:"Changing course",
      def:"Changing a lesson while it’s running, because of what the learners can or can’t do. The goal stays the same."
    },
    {id:"teach-pocket-task", term:"Pocket task", def:"A short task that fits many topics and needs no materials."}
  ],
  bank:[
    {
      id:"c1u3-q01",
      lesson:"c1u3-l1",
      level:1,
      q:"What makes a task a good *starter* task?",
      options:[
        {
          t:"It covers all the goals of the lesson",
          why:"A starter should connect to today’s work, but you can’t cover everything in a few minutes."
        },
        {
          t:"People can begin it alone as they come in",
          ok:true,
          why:"The task runs while you greet the others."
        },
        {t:"It’s harder than the rest of the lesson", why:"It should be easy to begin a starter task."},
        {t:"The teacher explains it once everybody has arrived", why:"The people who are on time would have to wait."}
      ]
    },
    {
      id:"c1u3-q02",
      lesson:"c1u3-l1",
      level:1,
      q:"What’s a prequestion?",
      options:[
        {t:"A question about whether people did their homework", why:"A question about homework checks something else."},
        {t:"The first question in a test that counts", why:"A prequestion is a guess, and it doesn’t count for a grade."},
        {
          t:"A question that learners send to the teacher by message",
          why:"This is a useful habit, but it has no special name here."
        },
        {
          t:"A question about something that hasn’t been taught yet",
          ok:true,
          why:"People guess first, and the answer comes later."
        }
      ]
    },
    {
      id:"c1u3-q03",
      lesson:"c1u3-l1",
      level:2,
      q:"A nurse is teaching a class and has one very important safety rule to announce. When is the best time?",
      options:[
        {
          t:"In the first minute, while people are still coming in",
          why:"The latecomers would miss the rule, and they need it as much as the others."
        },
        {
          t:"Once the starter task is over and everybody is there",
          ok:true,
          why:"Now everybody can hear the rule, and you can check that they understood it."
        },
        {t:"On the starter task sheet, in small print at the bottom", why:"Many people won’t read it."},
        {
          t:"At the door, to each person separately while they find a seat",
          why:"This takes a long time, and people are busy arriving."
        }
      ]
    },
    {
      id:"c1u3-q04",
      lesson:"c1u3-l1",
      level:2,
      q:"In a study, some teachers learned to greet students at the door. Their students then worked more and disturbed less. What did the study **not** show?",
      options:[
        {t:"That the students learned more", ok:true, why:"The researchers counted behavior. They didn’t test learning."},
        {t:"That the teachers could learn the routine", why:"The teachers did learn the routine, and they used it in class."},
        {t:"That time on work can change", why:"The time did change. Students spent more of it on their work."},
        {t:"That teachers can greet students at the door", why:"The teachers did this, and most found it easy enough."}
      ]
    },
    {
      id:"c1u3-q05",
      lesson:"c1u3-l1",
      level:3,
      q:"An engineer can open a lesson on bicycle chains with a very funny film of a bike race, or with a dirty and a clean chain: “Which bike would you rather ride, and why?” Which argument is strongest?",
      options:[
        {
          t:"The film, because people learn more when they laugh first",
          why:"It’s nice to laugh, but the film doesn’t teach anything about chains."
        },
        {
          t:"The film, because attention is lost in the first ten seconds",
          why:"There’s no such rule. And if people pay attention to the race, they aren’t thinking about the chain yet."
        },
        {
          t:"The two chains, because people start to think about the topic",
          ok:true,
          why:"The opening already asks the question that the lesson will answer."
        },
        {
          t:"The two chains, because jokes should never be used in a lesson",
          why:"A joke is welcome if it belongs to the topic."
        }
      ]
    },
    {
      id:"c1u3-q06",
      lesson:"c1u3-l1",
      level:3,
      q:"A starter task asks, “What do you remember about last week’s form?” Almost nobody can answer. What should the teacher do?",
      options:[
        {
          t:"Drop starter tasks, because they embarrass people",
          why:"The task was useful, because it showed something important in time."
        },
        {
          t:"Tell the group to study harder at home, and go on with the plan",
          why:"The gap is still there, and today’s part may depend on it."
        },
        {t:"Give the answer quickly and turn to the next page", why:"People would hear it again and forget it again."},
        {
          t:"Go through one form together, and then begin today’s part",
          ok:true,
          why:"The task showed where to start. If you repair the gap now, you save time later."
        }
      ]
    },
    {
      id:"c1u3-q07",
      lesson:"c1u3-l2",
      level:1,
      q:"What does *fitted help* mean?",
      options:[
        {t:"Everybody in the room gets the same amount of help", why:"Some people would get too much help and others too little."},
        {t:"The teacher helps as soon as the learner looks unsure", why:"If someone looks unsure, they may just be thinking."},
        {
          t:"More help after a failure, less after a success",
          ok:true,
          why:"The help follows what the learner can do at that moment."
        },
        {t:"The learner gets no help until the final test", why:"Learners would be left alone until the test."}
      ]
    },
    {
      id:"c1u3-q08",
      lesson:"c1u3-l2",
      level:1,
      q:"What’s special about step 3 of the four-step demonstration?",
      options:[
        {
          t:"The learner tells the teacher what to do",
          ok:true,
          why:"The learner has to know the order before using their own hands."
        },
        {t:"The teacher shows the skill at full speed, in silence", why:"The silent demonstration at full speed is step 1."},
        {
          t:"The learner works alone, and the teacher leaves the room",
          why:"In step 4 the learner works, but the teacher watches."
        },
        {t:"The group votes on the best result", why:"Nobody votes in this method."}
      ]
    },
    {
      id:"c1u3-q09",
      lesson:"c1u3-l2",
      level:2,
      q:"A learner is stuck at step 5 of 8. Which help is the smallest?",
      options:[
        {t:"“Step 5 is the one with the blue cable. Plug it in.”", why:"This tells the learner the whole step."},
        {t:"“Watch me, I’ll do steps 5 and 6 for you.”", why:"The teacher would take over two steps that the learner should do."},
        {
          t:"“Let’s read all the steps again from the beginning.”",
          why:"This is a lot of help with steps that already work."
        },
        {t:"“What did you do just before this?”", ok:true, why:"A question lets the learner find the way back alone."}
      ]
    },
    {
      id:"c1u3-q10",
      lesson:"c1u3-l2",
      level:2,
      q:"In week 3 of a course, an engineer takes away the picture guide, and most people fail. What’s the best next move?",
      options:[
        {t:"Keep it away, because fading must go on", why:"The plan is there to help the learners, so it can wait."},
        {
          t:"Bring it back, and hide only one part of it",
          ok:true,
          why:"If you take away only one part, people have a better chance to succeed."
        },
        {t:"Bring it back for good, because the group needs it", why:"If the picture stays for good, nobody will learn to work without it."},
        {
          t:"Give the group an easier goal for the whole course",
          why:"The goal can stay, even after one hard evening."
        }
      ]
    },
    {
      id:"c1u3-q11",
      lesson:"c1u3-l2",
      level:3,
      q:"When is it reasonable to let people try *before* you explain?",
      options:[
        {
          t:"When the topic is so new that nobody could have any idea",
          why:"If people have no idea at all, they can only guess, and they get frustrated."
        },
        {
          t:"When you have no time to talk about the attempts",
          why:"The attempt is only useful because of the explanation that comes afterward."
        },
        {
          t:"When mistakes are safe, and a clear explanation follows",
          ok:true,
          why:"The attempt prepares people for the explanation."
        },
        {
          t:"When you want to find out who the talented ones are",
          why:"You don’t do it for that reason, and one attempt can’t show talent."
        }
      ]
    },
    {
      id:"c1u3-q12",
      lesson:"c1u3-l2",
      level:3,
      q:"A course gives captions to a deaf learner. After a month, a teacher wants to “fade” them, like other support. What’s the best answer?",
      options:[
        {
          t:"Agree, but only after the learner has passed a test",
          why:"The learner still needs the captions after passing a test."
        },
        {
          t:"Keep them: they give access, and they aren’t a scaffold",
          ok:true,
          why:"You only need a scaffold until you’ve learned something. This learner will go on needing the captions."
        },
        {t:"Agree, if the captions are taken away slowly", why:"The learner would lose the content, even if it happens slowly."},
        {
          t:"Keep them for now, but tell the learner to practice without",
          why:"The learner didn’t create this barrier and shouldn’t have to deal with it."
        }
      ]
    },
    {
      id:"c1u3-q13",
      lesson:"c1u3-l3",
      level:1,
      q:"A teacher wants everybody to think, and then one person to answer. Which order works best?",
      options:[
        {t:"Name, question, pause", why:"The others stop thinking as soon as they hear the name."},
        {t:"Question, name, pause", why:"The pause comes after the name, so it only helps one person."},
        {t:"Question, pause, name", ok:true, why:"Everybody has time to think, and then one person speaks."},
        {t:"Pause, name, question", why:"In the pause, people don’t have a question to think about yet."}
      ]
    },
    {
      id:"c1u3-q14",
      lesson:"c1u3-l3",
      level:1,
      q:"What’s a *warm call*?",
      options:[
        {
          t:"Calling on somebody after they’ve had time to prepare",
          ok:true,
          why:"The person knows that it’s coming and has something to say."
        },
        {t:"Calling only on people who’ve raised a hand and look friendly", why:"People who’ve raised a hand are volunteers."},
        {t:"Phoning learners at home when they miss a lesson", why:"This may be kind, but it’s something else."},
        {
          t:"Praising every answer, whether it’s right or wrong",
          why:"A warm call is about how you invite people, not about praise."
        }
      ]
    },
    {
      id:"c1u3-q15",
      lesson:"c1u3-l3",
      level:2,
      q:"Which question gives people the most to think about?",
      options:[
        {t:"“What’s the English word for this fruit?”", why:"People only have to remember one word."},
        {t:"“Everybody understands the difference now, right?”", why:"Most people will nod, whatever they think."},
        {t:"“Who can read the definition on page 9 aloud?”", why:"The reader needs a voice, but doesn’t have to decide anything."},
        {
          t:"“Which two labels are in the wrong place?”",
          ok:true,
          why:"People have to check each label against what they know."
        }
      ]
    },
    {
      id:"c1u3-q16",
      lesson:"c1u3-l3",
      level:2,
      q:"A learner gives a correct answer. What’s the use of asking, “What made you choose that?”",
      options:[
        {
          t:"It shows the group that the answer is wrong",
          why:"If you also ask this after right answers, people know that it doesn’t mean “wrong”."
        },
        {
          t:"Others can learn from the reason",
          ok:true,
          why:"A right answer can have a weak reason, and the group hears how someone thinks."
        },
        {t:"It fills time until the lesson is over", why:"The question does cost time, but it’s worth it because you hear the reason."},
        {t:"It checks whether the learner was listening", why:"The answer has already shown that the learner was listening."}
      ]
    },
    {
      id:"c1u3-q17",
      lesson:"c1u3-l3",
      level:3,
      q:"What does research say about cold calls (calling on people who haven’t raised a hand)?",
      options:[
        {
          t:"Cold calls harm everyone, so good teachers use only volunteers",
          why:"In one study, more students volunteered over time in classes with many cold calls."
        },
        {
          t:"Cold calls help everyone, and fear is only an excuse",
          why:"In interviews, students described a real fear of being judged in public."
        },
        {
          t:"They can raise participation, and they can frighten people",
          ok:true,
          why:"That’s why it matters how you call on people and how you treat mistakes."
        },
        {
          t:"The studies cancel each other out, so nothing can be learned",
          why:"The studies looked at different things, and each one helps you decide."
        }
      ]
    },
    {
      id:"c1u3-q18",
      lesson:"c1u3-l3",
      level:3,
      q:"A trainer with fifty people has no cards, no paper and no internet. She wants to know whether the group can spot an unsafe ladder. What works best?",
      options:[
        {
          t:"Describe three ladders, and everybody shows 1, 2 or 3 fingers",
          ok:true,
          why:"She sees fifty answers at once, and nobody can copy in time."
        },
        {
          t:"Ask whether anyone thinks that they couldn’t spot an unsafe ladder",
          why:"Few people will admit that in front of fifty others."
        },
        {
          t:"Ask the most experienced person to describe an unsafe ladder",
          why:"The trainer would only find out what one person knows."
        },
        {
          t:"Wait until the end of the day and look at who seems confident",
          why:"Someone can look confident and still be wrong."
        }
      ]
    },
    {
      id:"c1u3-q19",
      lesson:"c1u3-l4",
      level:1,
      q:"What’s the first step of *think, pair, share*?",
      options:[
        {t:"Everybody thinks or writes alone", ok:true, why:"Then both people bring something to the pair."},
        {t:"Two people compare their ideas", why:"Comparing ideas is the second step."},
        {t:"A few pairs report to the whole group", why:"The report to the whole group is the last step."},
        {t:"The teacher gives the answer", why:"The answer can come at the end, if it’s needed."}
      ]
    },
    {
      id:"c1u3-q20",
      lesson:"c1u3-l4",
      level:1,
      q:"What does an *own part* mean in a group task?",
      options:[
        {t:"Everybody writes a complete report alone, without the others", why:"If everybody works alone, it isn’t group work anymore."},
        {t:"One person leads, and the others may help if they like", why:"Some people could just disappear in the group."},
        {t:"Each person sits at a separate table until the end", why:"It doesn’t matter where people sit."},
        {
          t:"Each person must know or do something that can be seen",
          ok:true,
          why:"Everybody has to take part, and nobody can do it all."
        }
      ]
    },
    {
      id:"c1u3-q21",
      lesson:"c1u3-l4",
      level:2,
      q:"Fourteen people should practice asking for directions. Which plan gives each person the most speaking time?",
      options:[
        {t:"Two groups of seven, with one conversation in each", why:"Five people in each group would mostly listen."},
        {t:"One conversation at the front, and the rest watch", why:"Two people speak, and twelve are the audience."},
        {t:"Seven pairs, all talking at the same time", ok:true, why:"In a pair, everybody speaks about half of the time."},
        {t:"Going around the room, one question each", why:"Each person would only speak for a few seconds."}
      ]
    },
    {
      id:"c1u3-q22",
      lesson:"c1u3-l4",
      level:2,
      q:"A teacher’s task says, “Talk about healthy food in groups of five.” What’s the best way to fix it?",
      options:[
        {
          t:"Give the groups more time, so that everybody will get a turn in the end",
          why:"The groups don’t have a real task, so more time doesn’t help."
        },
        {
          t:"Groups of three plan one lunch. Each person holds one fact sheet",
          ok:true,
          why:"The group has to produce something, and every person is needed for it."
        },
        {t:"Ask the groups to be quieter and more serious", why:"The noise wasn’t the problem. The groups need a better task."},
        {t:"Put the best speaker in each group in charge", why:"The best speaker would end up with all the work."}
      ]
    },
    {
      id:"c1u3-q23",
      lesson:"c1u3-l4",
      level:3,
      q:"A quiet person, whom others rarely listen to, has just solved a problem that stopped the whole group. What helps most to give this learner a fairer standing?",
      options:[
        {
          t:"Say nothing, because attention would embarrass a quiet person",
          why:"Some quiet people might be embarrassed. But if you say nothing, the group keeps its old picture of who’s able."
        },
        {
          t:"Tell everybody that this learner is now the smartest person here",
          why:"This isn’t exact or fair. It only changes who’s at the top of the ranking."
        },
        {
          t:"Make this learner the leader of every group from now on",
          why:"One good step doesn’t mean that a person wants to lead."
        },
        {
          t:"Name exactly what the learner did, and why the group needs it",
          ok:true,
          why:"The praise is true, exact and public, so the others have a reason to listen."
        }
      ]
    },
    {
      id:"c1u3-q24",
      lesson:"c1u3-l4",
      level:3,
      q:"Which conclusion fits the evidence on learning in groups?",
      options:[
        {
          t:"Groups help on average, but the design of the task matters",
          ok:true,
          why:"This fits research reviews: groups gained on average, but some designs worked much better than others."
        },
        {
          t:"Any group work is better than any work alone, in every subject",
          why:"The averages hide large differences."
        },
        {
          t:"Group work is a fashion, and it has no effect on results",
          why:"A review of 65 studies found a benefit on average."
        },
        {
          t:"Groups help only when the teacher puts a strong student in each",
          why:"Research points to two conditions, a shared goal and an own part for each person. A strong student isn’t one of them."
        }
      ]
    },
    {
      id:"c1u3-q25",
      lesson:"c1u3-l5",
      level:1,
      q:"What does *type and hold* mean?",
      options:[
        {t:"Holding a key down until the poll closes", why:"“Type and hold” is about writing in the chat, not about a poll."},
        {t:"Typing notes while the teacher holds a talk", why:"This is just taking notes."},
        {t:"Everybody writes, and all send at the same moment", ok:true, why:"Nobody can copy the first answer, because they all appear together."},
        {t:"Keeping your question until the last five minutes of the call", why:"At the end of the call, it may be too late for your question."}
      ]
    },
    {
      id:"c1u3-q26",
      lesson:"c1u3-l5",
      level:1,
      q:"Which size works best for most breakout rooms?",
      options:[
        {t:"Two or three people", ok:true, why:"In a small room, everybody is needed, and nobody can wait for the others."},
        {t:"Six to eight people", why:"Most of them will listen or wait."},
        {t:"One person", why:"If people are alone, it’s individual work."},
        {t:"Half of the group in each room", why:"This would be like a second big call, but without a teacher."}
      ]
    },
    {
      id:"c1u3-q27",
      lesson:"c1u3-l5",
      level:2,
      q:"A trainer explains a form for thirty minutes on a call, and at the end asks for questions. What’s the best change?",
      options:[
        {t:"Speak more slowly and use larger slides", why:"It may be easier to read, but people are still only listening."},
        {t:"Record the call, so that people can watch it again", why:"People would get the same half hour twice."},
        {
          t:"Ask everybody to turn on the camera to show attention",
          why:"Someone can look polite and be lost at the same time."
        },
        {
          t:"Explain one part, let all fill it in, and then go on",
          ok:true,
          why:"People do something after each new part, and you see where they get stuck."
        }
      ]
    },
    {
      id:"c1u3-q28",
      lesson:"c1u3-l5",
      level:2,
      q:"Breakout rooms open, and most people ask each other what to do. What should you change first next time?",
      options:[
        {t:"Make the rooms bigger, so that someone will know", why:"If you add more people who don’t know the task, that won’t help."},
        {
          t:"Put the task in the chat before the rooms open",
          ok:true,
          why:"People can read the task again when they no longer see your screen."
        },
        {t:"Give the rooms more time to find out", why:"Time isn’t the problem. People don’t know what to do."},
        {t:"Explain the task twice as fast, and send people off sooner", why:"People would understand the task even less."}
      ]
    },
    {
      id:"c1u3-q29",
      lesson:"c1u3-l5",
      level:3,
      q:"In Spain, students got extra math lessons by live video. What did a study of this program show about live online teaching?",
      options:[
        {
          t:"Any video call helps students as much as a school does",
          why:"The study didn’t compare the calls with school. They were extra lessons."
        },
        {t:"Children learn more on a screen than with a person", why:"There was a person on the screen: a trained teacher."},
        {
          t:"Trained teachers with pairs, several times a week, helped",
          ok:true,
          why:"The result is about this kind of program and not about video calls in general."
        },
        {
          t:"Online lessons only work for families with good computers",
          why:"The students came from very disadvantaged neighborhoods."
        }
      ]
    },
    {
      id:"c1u3-q30",
      lesson:"c1u3-l5",
      level:3,
      q:"One learner lip-reads, one shares a small room with three children, and one pays for data by the megabyte. Which rule about cameras is fairest?",
      options:[
        {t:"Cameras on for everybody during the whole lesson", why:"This rule is hard for two of the three."},
        {
          t:"Whoever speaks turns the camera on, if possible",
          ok:true,
          why:"The lip-reader can see the speaker, and nobody has to show their home all evening."
        },
        {t:"Cameras off for everybody, so that all are treated the same", why:"With all cameras off, the lip-reader can’t follow."},
        {t:"Everybody decides alone, and nobody talks about it", why:"If nobody talks about it, nobody knows what the lip-reader needs."}
      ]
    },
    {
      id:"c1u3-q31",
      lesson:"c1u3-l6",
      level:1,
      q:"When a lesson falls apart, what should you hold on to?",
      options:[
        {t:"The order of the activities", why:"You can change the order."},
        {t:"The goal", ok:true, why:"The goal tells you which changes make sense."},
        {t:"The slides that you prepared", why:"The slides are only a tool, and you can teach without them."},
        {t:"The time that you gave to each part", why:"You only guessed how long each part would take."}
      ]
    },
    {
      id:"c1u3-q32",
      lesson:"c1u3-l6",
      level:1,
      q:"What’s a *pocket task*?",
      options:[
        {t:"A task about money and prices", why:"The name has nothing to do with money."},
        {t:"Homework that fits on a small card", why:"People do a pocket task in the lesson, not at home."},
        {
          t:"A task that needs no materials and fits many topics",
          ok:true,
          why:"You can use it when the power goes, or when a part ends early."
        },
        {t:"A test that people can take on their phones at any time", why:"People don’t need a phone for a pocket task."}
      ]
    },
    {
      id:"c1u3-q33",
      lesson:"c1u3-l6",
      level:2,
      q:"A nurse who is teaching sees that all ten trainees make the same mistake. What’s the most likely explanation?",
      options:[
        {
          t:"All ten were careless today",
          why:"It’s possible, but ten people probably aren’t all careless in the same way."
        },
        {t:"The group is too weak for this job", why:"One mistake that they all make doesn’t show that the group is weak."},
        {
          t:"Ten people copied from the strongest one",
          why:"That could happen, but look first at what they all heard."
        },
        {
          t:"Something in the teaching was unclear",
          ok:true,
          why:"All ten heard the same explanation, so check that first."
        }
      ]
    },
    {
      id:"c1u3-q34",
      lesson:"c1u3-l6",
      level:2,
      q:"You give a quick task to check the group. Only three of twenty people can do it. What’s the best move?",
      options:[
        {
          t:"Return to what most can do, and take a smaller step",
          ok:true,
          why:"The group is missing something from before, so go back and help them from there."
        },
        {
          t:"Let the three explain it to the other seventeen",
          why:"This is a lot to ask of three people. It works better when half of the group knows."
        },
        {t:"Go on, and hope that the next part makes it clearer", why:"People probably need this part to understand the next one."},
        {t:"Say the same explanation again, a little more slowly", why:"This explanation didn’t work the first time."}
      ]
    },
    {
      id:"c1u3-q35",
      lesson:"c1u3-l6",
      level:3,
      q:"A teacher sees yawns and decides to explain the topic again from the beginning. What was skipped?",
      options:[
        {t:"A joke to wake people up", why:"A joke might be nice, but it wouldn’t show what the problem is."},
        {
          t:"A check: are people lost, or only tired?",
          ok:true,
          why:"If they’re tired, a second explanation makes it worse."
        },
        {t:"A warning that the test will be hard", why:"Pressure doesn’t help people who are tired or who have missed something."},
        {
          t:"Permission from the group to go back to the beginning",
          why:"It’s polite to tell the group, but first you need to know whether they need it."
        }
      ]
    },
    {
      id:"c1u3-q36",
      lesson:"c1u3-l6",
      level:3,
      q:"Which note after a difficult lesson will help most?",
      options:[
        {
          t:"“It was a disaster. I should have prepared everything much better.”",
          why:"This is only a feeling. What exactly would be better?"
        },
        {
          t:"“The group was in a bad mood, so nothing could be done.”",
          why:"This is a guess about people, and it doesn’t change anything."
        },
        {
          t:"“Half didn’t know where to write. Next time: show a filled-in line.”",
          ok:true,
          why:"The teacher wrote down something they saw, and one change."
        },
        {
          t:"“Next time: new topic, new room, new tasks, new groups.”",
          why:"If everything changes, you won’t know what helped."
        }
      ]
    }
  ],
  cpBank:[
    {
      id:"c1u3-cp01",
      lesson:"c1u3-l1",
      level:1,
      q:"Which sentence *points ahead* best at the start of a first-aid evening?",
      options:[
        {t:"“Tonight we’ll look at chapter four.”", why:"The sentence names a chapter, but not what people will be able to do afterward."},
        {
          t:"“First aid is a very important subject for everybody in this town.”",
          why:"That’s true, but it says nothing about tonight."
        },
        {
          t:"“By nine, you’ll be able to put someone in a safe position.”",
          ok:true,
          why:"People know what they’ll be able to do."
        },
        {
          t:"“I hope that you’ll all pay attention this time.”",
          why:"The speaker asks for attention but doesn’t say what it’s for."
        }
      ]
    },
    {
      id:"c1u3-cp02",
      lesson:"c1u3-l1",
      level:2,
      q:"It takes ten minutes for the whole class to arrive. Which starter fits best?",
      options:[
        {
          t:"A film that begins as soon as the first five people are in their seats",
          why:"Latecomers would miss the beginning of the film."
        },
        {
          t:"“Write the three steps from last time. Then compare.”",
          ok:true,
          why:"People can join at any moment and work alone."
        },
        {t:"A game that needs exactly twenty players", why:"Nobody can begin until all twenty are there."},
        {t:"The new rule for the fire exit, explained once", why:"The people who come late would miss something important."}
      ]
    },
    {
      id:"c1u3-cp03",
      lesson:"c1u3-l2",
      level:1,
      q:"What should happen to help after a learner succeeds?",
      options:[
        {t:"It stays the same until the end of the course", why:"If the help stays the same, nobody learns to work without it."},
        {t:"It gets bigger, as a reward", why:"You don’t give help as a prize."},
        {t:"It stops completely, for everybody at once", why:"This is too sudden, and people don’t all learn at the same speed."},
        {t:"It gets a little smaller", ok:true, why:"The learner can do a bit more alone each time."}
      ]
    },
    {
      id:"c1u3-cp04",
      lesson:"c1u3-l2",
      level:2,
      q:"In the four-step demonstration, a learner says, “Now close the lid,” and forgets the filter. What should the teacher do?",
      options:[
        {
          t:"Close the lid without the filter, if it’s safe",
          ok:true,
          why:"Now the learner can see that a step is missing and correct it."
        },
        {t:"Put in the filter quietly, and close the lid", why:"The learner won’t notice that something was missing."},
        {t:"Stop, and go back to the silent demonstration", why:"The learner forgot only one step, so you don’t need to start again."},
        {
          t:"Give the machine to somebody who knows it better",
          why:"The learner would lose the chance to find the mistake."
        }
      ]
    },
    {
      id:"c1u3-cp05",
      lesson:"c1u3-l3",
      level:1,
      q:"What’s the *second wait*?",
      options:[
        {t:"Waiting for the second person who raises a hand", why:"The second wait is about time, not about hands."},
        {t:"Asking the same question again a minute later", why:"If you ask again, you’re only repeating the question."},
        {t:"The pause after somebody has answered", ok:true, why:"In this pause, the speaker or others can add something."},
        {t:"The break between two lessons", why:"The second wait only takes a few seconds, in the middle of a talk."}
      ]
    },
    {
      id:"c1u3-cp06",
      lesson:"c1u3-l3",
      level:3,
      q:"A new group is shy, and the question is hard. Which plan reaches the most people with the least fear?",
      options:[
        {t:"Ask it, and take the first hand", why:"One person answers, and the others can hide."},
        {
          t:"Two minutes to write, a talk with a neighbor, then two names",
          ok:true,
          why:"People get time and a partner first, and they know that names will follow."
        },
        {
          t:"Point at someone and ask at once, so that nobody has time to get nervous",
          why:"This is fast, but it’s frightening for a shy group."
        },
        {t:"Leave the question out, because the group is shy", why:"If you leave the question out, nobody gets to think about it."}
      ]
    },
    {
      id:"c1u3-cp07",
      lesson:"c1u3-l4",
      level:2,
      q:"Which group task gives each of three people an own part?",
      options:[
        {t:"“Discuss what makes a good neighbor.”", why:"One person could talk while the other two listen."},
        {t:"“Make a poster about water. Be creative!”", why:"One person might do all of it."},
        {
          t:"“Read this page together, and then answer the five questions below it.”",
          why:"The fastest reader will answer them."
        },
        {
          t:"“Each of you has one bus schedule. Find the fastest trip.”",
          ok:true,
          why:"The group can only find the answer if they have all three schedules."
        }
      ]
    },
    {
      id:"c1u3-cp08",
      lesson:"c1u3-l4",
      level:3,
      q:"Why should a teacher be careful with the jigsaw method?",
      options:[
        {
          t:"Learners may pass on mistakes, and study results vary",
          ok:true,
          why:"Check first that people understand their parts, and don’t expect too much."
        },
        {
          t:"It was developed long ago, and old methods don’t work with adults",
          why:"A method can be old and still work."
        },
        {t:"Learners never enjoy talking to each other", why:"Many learners do enjoy it. The question is what they learn."},
        {t:"It needs expensive materials and special rooms", why:"You only need paper and a little space."}
      ]
    },
    {
      id:"c1u3-cp09",
      lesson:"c1u3-l5",
      level:1,
      q:"Which of these needs live time the most?",
      options:[
        {t:"Reading the rules of the course", why:"People can read the rules alone."},
        {t:"Watching a recorded demonstration again", why:"People can watch a recording alone, and stop and repeat it."},
        {t:"Practicing a phone call with a partner", ok:true, why:"Somebody has to answer the call."},
        {t:"Copying a list of addresses", why:"People can copy a list alone."}
      ]
    },
    {
      id:"c1u3-cp10",
      lesson:"c1u3-l5",
      level:2,
      q:"The teacher’s connection breaks in the middle of a live lesson. What helps the group most?",
      options:[
        {t:"A plan they know: wait five minutes, then do task 3", ok:true, why:"People can go on without the teacher."},
        {t:"A message the next day with a long apology from the teacher", why:"The message is polite, but the hour is already gone."},
        {t:"A better camera", why:"The camera wasn’t the problem. The connection was."},
        {t:"A rule that nobody may leave the call", why:"People would just sit there and wait."}
      ]
    },
    {
      id:"c1u3-cp11",
      lesson:"c1u3-l6",
      level:2,
      q:"Half of the group can do the quick task, and half can’t. What should the teacher do next?",
      options:[
        {t:"Go on, because the average is fine", why:"Half of the people would be left behind."},
        {t:"Repeat the whole lesson from the first minute", why:"Half of the people don’t need that."},
        {
          t:"Stop, and send the weaker half home with extra reading",
          why:"This hurts people, and it doesn’t solve the problem."
        },
        {
          t:"Pair people up to explain, and then give a new example",
          ok:true,
          why:"Half of the group can explain it to the others, and the new example shows whether that worked."
        }
      ]
    },
    {
      id:"c1u3-cp12",
      lesson:"c1u3-l6",
      level:3,
      q:"A teacher drops half of the plan and reaches the goal with most of the group. How should we judge the lesson?",
      options:[
        {t:"As a failure, because the plan wasn’t followed", why:"The plan was only a way to reach the goal."},
        {t:"As a success: the goal was kept, and the way was changed", ok:true, why:"A plan should help you reach the goal, and you can change it on the way."},
        {
          t:"As luck, because good lessons can’t be changed halfway",
          why:"Teachers change lessons all the time, for good reasons."
        },
        {t:"As a reason to stop planning in the future", why:"The teacher had a clear goal because of the planning."}
      ]
    }
  ]
});
