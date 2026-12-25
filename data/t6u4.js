/* How Modern IT Works · Unit 4 · How AI works */
ICA.addUnit({
  id:"t6u4",
  track:"t6",
  n:4,
  title:"How AI works",
  icon:"🧠",
  blurb:"What happens inside the thing people call AI. You sort rules from learning, follow examples from the world into a model, and train a tiny classifier by hand. Then you break it, build a small language model that makes things up, and see how pictures appear out of noise. All you need is counting, averages and simple multiplication.",
  goals:[
    "Tell rules, search, learned models and hidden people apart",
    "Train a small classifier by hand, test it fairly, and break it with bad examples",
    "Explain what weights, layers, tokens and embeddings are, with an example for each",
    "Show why a language model can write a false sentence from true ones",
    "Describe how feedback and hidden instructions turn a model into an assistant",
    "Explain how noise becomes a picture, and protect yourself against copied voices"
  ],
  read:[
    {book:"ics", where:"Section 8.6 “Data Management for Shallow and Deep Learning Applications”", note:"A textbook overview of the same ideas."},
    {book:"nistgai", where:"Sections 2.2 “Confabulation” and 2.8 “Information Integrity”", note:"Two risks from this unit, in an official list."}
  ],
  lessons:[
    {
      id:"t6u4-l1",
      title:"What counts as AI",
      minutes:50,
      hook:{
        q:"In April 2025, US prosecutors charged the founder of a shopping app that was sold as “AI.” According to the prosecutors, what completed the purchases?",
        options:[
          "An older AI model, copied from another company",
          "People in a call center",
          "A set of simple rules written by programmers",
          "Nothing: the purchases were never made"
        ],
        answer:1,
        reveal:"**People in a call center.** Prosecutors say hundreds of workers in the Philippines typed in the orders while investors were told that AI did it. From the outside, a person, a simple program and an AI model can all look the same. This lesson gives you questions that help to tell them apart."
      },
      goals:[
        "Say what an AI system does, in one plain sentence",
        "Tell the difference between fixed rules, a learned model and a person behind the screen",
        "Place machine learning, neural networks and chatbots inside the wide word “AI”",
        "Ask a seller four questions about a product that says “AI inside”"
      ],
      learn:[
        {
          h:"The shopping app with a call center",
          body:[
            {lead:"The app was called nate. You found something in an online shop, tapped once, and the app filled in the order for you."},
            "The company told investors that AI did the work, and it raised more than $40 million. In April 2025, US prosecutors charged its founder with fraud. According to them, the purchases were made by hand by hundreds of workers at a call center in the Philippines. The company had already collapsed in 2023.",
            "These are accusations. He pleaded not guilty in December 2025. When this lesson was written, a year later, we couldn’t confirm how the case had ended.",
            "The people who used the app couldn’t see any of this. They tapped, and an order appeared. So here is a fair question for any product with “AI” on the label: what is making the decision?"
          ]
        },
        {
          h:"A wide word, like “vehicle”",
          body:[
            "“Vehicle” covers a bicycle, a bus and a ship. They have something in common, but you wouldn’t repair them the same way. **Artificial intelligence (AI)** is a wide word of the same kind.",
            "Governments needed a definition for their laws, so many of them use one from the OECD, an organization of mostly wealthy democracies. It was revised in November 2023. In plain words, it says:",
            {
              key:"An AI system is a machine-based system that takes input and works out how to produce an output, such as a prediction, a recommendation, a decision, or content like text and pictures."
            },
            "The important part is “works out how.” A door that opens when you push a button doesn’t work anything out. A phone that finds every photo of your dog does. Nobody wrote a rule for your dog.",
            "The program that does the working out is called a **[[it-ai-model|model]]**. In most AI today, the model was shaped by examples. That is called **[[it-machine-learning|machine learning]]**, and most of this unit is about it."
          ]
        },
        {
          h:"Boxes inside boxes",
          body:[
            "People often use “AI,” “machine learning” and “chatbot” as if they meant the same thing. It helps to draw them as boxes, one inside the other.",
            {
              fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t6f-u4-1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-panel\" x=\"8\" y=\"8\" width=\"324\" height=\"314\" rx=\"16\" stroke-width=\"2\"/><text x=\"170\" y=\"32\" text-anchor=\"middle\">Artificial intelligence</text><text class=\"s\" x=\"170\" y=\"50\" text-anchor=\"middle\">also: chess programs, route planners</text><rect class=\"d-gold\" x=\"26\" y=\"64\" width=\"288\" height=\"246\" rx=\"16\" stroke-width=\"2\"/><text x=\"170\" y=\"88\" text-anchor=\"middle\">Machine learning</text><text class=\"s\" x=\"170\" y=\"106\" text-anchor=\"middle\">learns from examples: spam filters</text><rect class=\"d-lup\" x=\"44\" y=\"120\" width=\"252\" height=\"178\" rx=\"16\" stroke-width=\"2\"/><text x=\"170\" y=\"144\" text-anchor=\"middle\">Neural networks</text><text class=\"s\" x=\"170\" y=\"162\" text-anchor=\"middle\">many layers: speech, photo search</text><rect class=\"d-sage\" x=\"62\" y=\"176\" width=\"216\" height=\"110\" rx=\"16\" stroke-width=\"2\"/><text x=\"170\" y=\"204\" text-anchor=\"middle\">Large language models</text><text class=\"s\" x=\"170\" y=\"226\" text-anchor=\"middle\">write text, one piece</text><text class=\"s\" x=\"170\" y=\"242\" text-anchor=\"middle\">at a time: chatbots</text><text class=\"s\" x=\"170\" y=\"268\" text-anchor=\"middle\">Lessons 7, 8 and 9</text></svg>",
              alt:"Four boxes, one inside the other. The largest is artificial intelligence, which also includes chess programs and route planners. Inside it is machine learning, such as spam filters. Inside that are neural networks, used for speech and photo search. The smallest box is large language models, which power chatbots.",
              cap:"Every chatbot is AI, but most AI is not a chatbot."
            },
            "The center box gets most of the news. The outer boxes do a lot of the daily work: they block spam, read the address on a parcel, and warn a bank about a strange payment."
          ]
        },
        {
          h:"Three things that look the same from outside",
          body:[
            "Imagine an ordinary community center with three buildings. Its heating, its email and its help desk all make decisions every day. Which of these things are AI? The table sorts them by one question: where does the decision come from?",
            {
              table:[
                ["What it is", "Where the decision comes from", "Example"],
                ["[[it-rule-based|Rule-based]] program", "A person wrote the rule", "The heating goes off at 10 p.m."],
                ["Learned model", "A model found the pattern in examples", "The email service moves junk mail to a spam folder"],
                ["A person", "Someone looks and decides", "A technician reads a request and sets up an account"]
              ]
            },
            "All three can be good. The heating rule is cheap, never tired, and easy to check. The spam filter handles messages that nobody has seen before. The technician can phone and ask, “Did you mean this week?”",
            "The three also fail in different ways. A rule fails when something happens that its writer didn’t think of: on a cold concert night, the heating still goes off at 10. A model fails when a case doesn’t look like its examples. A person fails when they are tired or badly informed. If you know which one you are dealing with, you know where to look first.",
            "Many real products mix the three. A bank’s system may use a learned model to give each payment a risk score, a rule to stop payments above a certain score, and a person to call the customer."
          ]
        },
        {
          h:"Your turn 1: read the brochure",
          body:[
            {h:"Your turn 1"},
            "Imagine that you help a community center choose new door locks. A seller sends this brochure, and you read it before anyone spends money.",
            {
              ex:"**The AI door system.** Our intelligent system opens your doors at 8 a.m. and closes them at 9 p.m., seven days a week. It recognizes each staff card and compares it with your list. It learns your visitors’ habits to predict busy hours. Difficult cases are reviewed by our remote team.",
              label:"Example: the brochure"
            },
            "The brochure makes four claims. For each one, decide: rule, learned model, or person? Then compare."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Claim", "What it is", "Why"],
                ["Opens at 8 and closes at 9", "Rule", "A timer can do this. Somebody chose the hours"],
                ["Compares a card with a list", "Rule", "The number is on the list or it isn’t"],
                ["Predicts busy hours", "Probably a learned model", "It uses past visits to guess future ones"],
                ["Difficult cases are reviewed", "Person", "Somebody far away sees who is at the door"]
              ]
            },
            "Only one claim out of four needs AI. That doesn’t make the product bad: a reliable lock is worth paying for. But the last line matters. A remote team that can see visitors is a privacy question, so ask about it before you buy."
          ]
        },
        {
          h:"Good at one job",
          body:[
            "In 1955, four American scientists asked for money for a summer project. Their proposal used the words “artificial intelligence,” and the meeting took place in 1956 at Dartmouth College. They hoped for a large step forward in one summer. The field has needed much longer than that.",
            "Most systems since then are good at one kind of job. A model that reads X-rays can’t plan your trip. Chatbots cover far more tasks, because so many tasks can be written as text. Still, a chatbot’s one job is to produce text (and, in newer tools, pictures or actions) that fits what came before.",
            "The meaning of the word also changes over time. Finding the fastest way across a city was once a problem for AI researchers. Now we just call it “the map.” So the label tells you little. The questions in the next section tell you more."
          ]
        },
        {
          h:"Four questions for the seller",
          body:[
            {
              table:[
                ["Ask", "A clear answer sounds like"],
                ["What goes in, and what comes out?", "“Past bookings go in. A guess about next week’s visitors comes out.”"],
                ["Who or what makes the decision?", "“A model gives a score. Your staff decide.”"],
                ["What was it trained on?", "“Three years of bookings from 40 community centers.”"],
                ["How often is it wrong, and how do you know?", "“About 1 in 10 in our last test. We can show you the test.”"]
              ]
            },
            "If the only answer is “It uses advanced AI,” you have learned something too. Later lessons explain what good answers to questions 3 and 4 look like."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What is probably deciding"],
                ["Keyboard suggestions on your phone", "A small learned model"],
                ["“Your payment is late” emails", "A rule about dates"],
                ["Videos chosen for you", "A learned model, plus rules set by the company"],
                ["Chat on a shop’s website", "Fixed menus, a language model or a person. Often you can ask which"]
              ]
            }
          ]
        },
        {
          h:"Common misconceptions",
          body:[
            {
              table:[
                ["Some people think", "More accurate"],
                ["AI means a robot or a chatbot", "Most AI is software you never see, such as a spam filter"],
                ["If it is automatic, it is AI", "A timer is automatic. It follows a rule that a person wrote"],
                ["AI is always better than a simple rule", "For a clear yes-or-no job, a rule is cheaper and easier to check"],
                ["If a product says AI, no people are involved", "People collect the examples, check results, and sometimes do the work"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["it-ai-model", "it-machine-learning", "it-rule-based"]}]}
      ],
      try:[
        {
          id:"t6u4-l1-x1",
          after:3,
          type:"sort",
          q:"Where does the decision come from?",
          buckets:["A rule a person wrote", "A model that learned from examples"],
          items:[
            {t:"The library sends a reminder two days before a book is due", b:0, why:"Someone at the library chose “two days.” The program only counts the days."},
            {
              t:"A phone groups your photos by the person in them",
              b:1,
              why:"Nobody wrote a rule for your cousin’s face. The model learned from many photos."
            },
            {t:"A lamp turns on when a sensor sees movement", b:0, why:"The lamp follows one fixed rule: when the sensor sees movement, it turns on."},
            {t:"An app turns your speech into text", b:1, why:"People speak in too many ways for written rules. These apps learn from recordings."},
            {t:"A shop gives free delivery on orders above $50", b:0, why:"The limit is a number that a person chose."},
            {t:"A bank gives an unusual payment a risk score", b:1, why:"The model learned patterns from past payments, and the score comes from them."}
          ]
        },
        {
          id:"t6u4-l1-x2",
          after:1,
          type:"mcq",
          q:"Which sentence fits the OECD’s definition of AI best?",
          options:[
            {
              t:"AI is a machine that has its own goals and feelings",
              why:"The OECD’s definition says nothing about feelings. It describes input and output."
            },
            {
              t:"AI works out from its input how to produce an output",
              ok:true,
              why:"The definition is about how a system gets from input to output. The output can be a prediction, a recommendation, a decision or content."
            },
            {t:"AI is any program that runs without a person watching it", why:"A simple timer also runs without a person watching it, and it isn’t AI."},
            {t:"AI is a program that can hold a conversation in writing", why:"A chatbot is only one kind of AI. A spam filter is AI too."}
          ]
        },
        {
          id:"t6u4-l1-x3",
          after:2,
          type:"match",
          q:"AI includes machine learning, machine learning includes neural networks, and large language models are one kind of network. Match each example with its label.",
          pairs:[
            [
              "A chess program that follows strategies written by experts",
              "AI, but not machine learning",
              "The experts supplied the knowledge, so the program learned nothing from examples."
            ],
            [
              "A simple spam filter that counts words in past emails",
              "Machine learning, but not a neural network",
              "The filter learns from examples by counting words."
            ],
            [
              "A phone that turns speech into text, using many layers",
              "Neural network, but not a language model",
              "This network uses many layers to turn sound into words, but it isn’t a language model."
            ],
            ["A chatbot that drafts an email", "Large language model", "A large language model writes text piece by piece."]
          ]
        },
        {
          id:"t6u4-l1-x4",
          after:4,
          type:"mcq",
          q:"A gym sells a “smart AI plan”: you choose a goal, and it shows one of five ready plans. What is this most likely to be?",
          options:[
            {t:"A learned model, because the plan is personal", why:"You give one answer and get one of five ready plans. The app doesn’t need to learn anything for that."},
            {t:"A person in a call center", why:"Nothing suggests that a person is choosing. A menu is enough for this."},
            {t:"A rule: each goal leads to one fixed plan", ok:true, why:"The app only needs a rule such as “If the goal is running, show plan 2.”"},
            {t:"A large language model", why:"The app doesn’t write any text, because the plans exist already."}
          ]
        },
        {
          id:"t6u4-l1-x5",
          after:7,
          type:"spot",
          q:"The director of a community center asks a seller, “How does it work?” Tap the parts of the answer that say nothing useful.",
          ask:"says nothing useful",
          parts:[
            {t:"Our solution uses next-generation intelligence.", flag:true, why:"“Next-generation intelligence” is only a label. The seller doesn’t say what goes in or what comes out."},
            " ",
            {t:"It takes your last two years of bookings", flag:false, why:"The seller tells you what goes in: two years of bookings."},
            " ",
            {t:"and estimates how many people will come each evening.", flag:false, why:"The seller tells you what comes out: an estimate for each evening."},
            " ",
            {t:"It thinks like your best manager.", flag:true, why:"Comparing the program with a person doesn’t describe it, and the program doesn’t think."},
            " ",
            {
              t:"In our last test, it was within five people on 8 evenings out of 10.",
              flag:false,
              why:"The seller tells you how often the estimate is close and how they know."
            },
            " ",
            {t:"Nothing else on the market is this smart.", flag:true, why:"This sentence is advertising, and you can’t check it."}
          ]
        },
        {
          id:"t6u4-l1-x6",
          after:0,
          type:"mcq",
          q:"What is the most useful lesson from the nate case?",
          options:[
            {t:"Companies that say they use AI are usually lying", why:"One case can’t show what companies usually do. Many products do use AI."},
            {t:"People do this kind of work better than AI does", why:"The case is about what investors were told. Nobody compared the quality of the work."},
            {
              t:"A user can always tell when a person, and not a program, is behind an app",
              why:"The users couldn’t tell. They only saw an order appear."
            },
            {
              t:"From outside, you can’t see what makes the decision, so ask",
              ok:true,
              why:"You can’t see from outside whether a person, a rule or a model decides. The questions for a seller in this lesson start from that problem."
            }
          ]
        },
        {
          id:"t6u4-l1-x7",
          after:3,
          type:"explain",
          q:"A friend says, “Our office door opens by itself at 8 every morning. We have AI now!” Explain kindly what is happening.",
          size:"3–5 sentences",
          model:"That door is automatic, but it probably isn’t AI. Somebody wrote a rule: at 8 o’clock, open. The program doesn’t work anything out, and it would do the same thing on a public holiday. AI usually means that a model found a pattern in many examples, as a spam filter does. Your door has the better tool for its job, because a simple rule is cheap and easy to check.",
          points:[
            "Says that automatic and AI are different things",
            "Names the rule",
            "Gives one example of something learned",
            "Doesn’t make the rule sound bad"
          ]
        }
      ],
      apply:{
        intro:"Look at the technology around you for one ordinary day, or remember yesterday. No AI account is needed.",
        tasks:[
          {
            t:"A list of six “decisions” made by machines",
            how:[
              "Write six things that a machine or an app decided for you: a door, a map, a message in the spam folder, a video.",
              "For each one, write rule, learned model, person, or a mix.",
              "If you can’t tell, write the question you would ask the company.",
              "Put a star next to one that you would like to understand better. Leave out anything private."
            ],
            write:"1. … (rule / model / person / mix) because…  2. …  The one I can’t tell, and my question for the company…"
          }
        ],
        proof:"Six examples with a label and a reason for each, and one good question."
      },
      read:[
        {
          book:"ics",
          where:"Section 8.6 “Data Management for Shallow and Deep Learning Applications,” under “Cognitive Analytics and Artificial Intelligence”",
          note:"A short textbook overview with sample uses."
        }
      ],
      sources:[
        {
          t:"OECD.AI (November 2023), Updates to the OECD’s definition of an AI system explained",
          url:"https://oecd.ai/en/wonk/ai-system-definition-update"
        },
        {
          t:"CBS News (April 2025), report on the charges against the former CEO of nate",
          url:"https://www.cbsnews.com/amp/news/former-nate-ceo-human-workers-instead-of-ai-fraud"
        },
        {
          t:"MLex, report that the former nate CEO pleaded not guilty",
          url:"https://www.mlex.com/mlex/articles/2423455/former-nate-ceo-pleads-not-guilty-to-us-fraud-charges-over-ai-claims"
        },
        {
          t:"Dartmouth College, Artificial Intelligence (AI) Coined at Dartmouth",
          url:"https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth"
        }
      ]
    },
    {
      id:"t6u4-l2",
      title:"Rules, search and learning from examples",
      minutes:55,
      hook:{
        q:"In 1997 the computer Deep Blue beat the world chess champion. Where did most of its knowledge about good positions come from?",
        options:[
          "It studied millions of old games by itself",
          "It played against itself for years",
          "Its builders put the values in, mostly by hand",
          "It copied the champion’s moves during the match"
        ],
        answer:2,
        reveal:"**Its builders put the values in, mostly by hand.** Chess masters advised them. Deep Blue’s strength came from written knowledge and a very fast search. Nineteen years later, AlphaGo won at the game of Go, and much of its skill came from examples. This lesson shows the difference, because every AI product you meet uses some mix of these methods."
      },
      goals:[
        "Explain three ways to make a machine decide: rules, search and learning",
        "Work out how quickly a search grows",
        "Say what Deep Blue and AlphaGo each took from people",
        "Choose a sensible method for an everyday job"
      ],
      learn:[
        {
          h:"Two famous matches",
          body:[
            {
              lead:"In May 1997, in New York, IBM’s computer Deep Blue beat Garry Kasparov, the world chess champion, by 3.5 points to 2.5. He had beaten an earlier version the year before."
            },
            "In March 2016, in Seoul, a program called AlphaGo beat Lee Sedol, one of the best Go players in the world, by four games to one. Go is an old board game with black and white stones. Many experts had thought that this result was still years away.",
            "Both were called AI. Inside, they were very different. Deep Blue was mostly **rules and search**. AlphaGo added **learning from examples**. Keep these two in mind, because the same three methods run ordinary software."
          ]
        },
        {
          h:"Method 1: write the rules",
          body:[
            "The oldest method is a recipe. A person who knows the job writes the steps, and the computer follows them.",
            "Think of a booking system for evening classes. Its developer could write this rule for reminders:",
            {ex:"IF a class starts in 24 hours AND the person has not canceled, THEN send a reminder.", label:"Example: a rule in plain words"},
            "You can read the rule, test it, and explain it to a customer. If something goes wrong, you know where to look. That is a real strength.",
            "Now try to write the rules for “Is there a cat in this photo?” Two ears? Some cats are asleep on them. Fur? So does a rug. People know a cat when they see one, but they can’t write down how they know. Rules stop working where we can’t explain our own knowledge."
          ]
        },
        {
          h:"Method 2: search through the possibilities",
          body:[
            "Sometimes you can’t say what the best choice is, but you can say what counts as good. Then a computer can try many choices and keep the best one. This is **[[it-search|search]]**. (It isn’t the same as a web search.)",
            "A route planner compares ways across a city. A chess program asks, “If I move here, what can you do? And what can I do then?”",
            {
              fig:"<svg viewBox=\"0 0 340 236\"><defs><marker id=\"t6f-u4-2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><path class=\"d-ink\" d=\"M280 112 L314 158\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M280 112 L280 158\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M280 112 L246 158\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M170 46 L280 92\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M170 112 L204 158\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M170 112 L170 158\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M170 112 L136 158\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M170 46 L170 92\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M60 112 L94 158\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M60 112 L60 158\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M60 112 L26 158\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M170 46 L60 92\" stroke-width=\"1.5\"/><circle class=\"d-gold\" cx=\"170\" cy=\"34\" r=\"12\" stroke-width=\"2\"/><circle class=\"d-lup\" cx=\"60\" cy=\"102\" r=\"10\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"26\" cy=\"166\" r=\"8\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"60\" cy=\"166\" r=\"8\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"94\" cy=\"166\" r=\"8\" stroke-width=\"2\"/><circle class=\"d-lup\" cx=\"170\" cy=\"102\" r=\"10\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"136\" cy=\"166\" r=\"8\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"170\" cy=\"166\" r=\"8\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"204\" cy=\"166\" r=\"8\" stroke-width=\"2\"/><circle class=\"d-lup\" cx=\"280\" cy=\"102\" r=\"10\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"246\" cy=\"166\" r=\"8\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"280\" cy=\"166\" r=\"8\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"314\" cy=\"166\" r=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"8\" y=\"20\" text-anchor=\"start\">Now</text><text class=\"s\" x=\"330\" y=\"60\" text-anchor=\"end\">1 move: 3 positions</text><text class=\"s\" x=\"170\" y=\"200\" text-anchor=\"middle\">2 moves: 3 × 3 = 9 positions</text><text class=\"s\" x=\"170\" y=\"222\" text-anchor=\"middle\">3 moves: 27 · 4 moves: 81</text></svg>",
              alt:"A tree. One position at the top leads to three positions, and each of those leads to three more, which makes nine. After three moves there are 27 and after four moves there are 81.",
              cap:"A small game with three choices at every turn."
            },
            "The tree grows by multiplication, and that is the weakness of search. In chess there are about 35 possible moves at each turn. Four moves ahead makes 35 × 35 × 35 × 35, or about 1.5 million positions. In Go there are about 250 choices, so the same four moves make about 3.9 billion.",
            "Deep Blue was built for this work. Its makers reported an average of about 126 million positions a second in its long searches. It still couldn’t see the end of the game, so it needed a way to judge a position in the middle. Its builders gave it about 8,000 features to look for, such as whether the king was safe. They chose how much each one should count, mostly by hand."
          ]
        },
        {
          h:"Method 3: learn from examples",
          body:[
            "The third method is how children learn the word “dog.” Nobody gives them a definition. They see dogs, somebody says “dog,” and after a while they can name one they have never seen.",
            "In **[[it-machine-learning|machine learning]]**, people collect examples and choose what counts as a good answer. A training program then changes the model’s numbers, a little at a time, until its answers fit the examples. Nobody writes the final rule.",
            "AlphaGo’s first lessons came from people. It was trained on 30 million moves from games between strong human players. After that, it could guess the human’s next move 57% of the time. Then it played millions of games against versions of itself and changed its numbers when it won or lost. During a match, it used these learned guesses to choose which branches of the tree were worth searching.",
            {
              table:[
                ["", "Deep Blue, 1997", "AlphaGo, 2016"],
                ["Judging a position", "Values set by its builders, mostly by hand", "Learned from human games and from playing itself"],
                ["Looking ahead", "Very fast search", "Search, guided by learned guesses"],
                ["What people supplied", "Chess knowledge", "Examples, the rules of Go, and the training method"]
              ]
            }
          ]
        },
        {
          h:"Choosing a method",
          body:[
            {
              table:[
                ["Method", "Works well when", "Watch out for"],
                ["Rules", "The decision can be written down, and people need to check it", "Cases that nobody thought of"],
                ["Search", "You can list the choices and score each one", "Too many choices, or a bad score"],
                [
                  "Learning",
                  "People can recognize the answer but can’t explain it, and there are many examples",
                  "Poor examples, and answers that nobody can fully explain"
                ]
              ]
            },
            "Learning is the newest method, but it isn’t always the best one. If a library charges $1 a day for late books, nobody should train a model to guess the fee.",
            "You can also use one question to find the method: **what would you change if the answer were wrong?** With rules, you rewrite a line. With search, you change the score, or you look at more choices. With learning, you can’t open the model and correct one sentence. You need better examples, and you train it again. That is why mistakes in learned systems often take longer to repair.",
            "Good systems combine methods. A map app learns how traffic behaves, searches for a route, and follows a rule that says “never use a closed bridge.”"
          ]
        },
        {
          h:"Your turn 1: five jobs at a community center",
          body:[
            {h:"Your turn 1"},
            "Imagine five wishes from the staff of a community center. Choose rules, search or learning for each one, and write a short reason.",
            {
              ol:[
                "Send a door-card warning if a card is used after midnight.",
                "Turn old handwritten forms into typed text.",
                "Fit 14 evening classes into 6 rooms, so that no teacher is in two places at the same time.",
                "Guess how many people will come to next Friday’s free concert.",
                "Stop anyone from booking a room for more than four hours."
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Job", "A good choice", "Why"],
                ["1 Midnight cards", "Rules", "The time is after midnight or it isn’t"],
                ["2 Handwriting", "Learning", "People can read it but can’t write rules for every hand"],
                ["3 Timetable", "Search", "There are many arrangements, and it is easy to score one: count the clashes"],
                ["4 Concert guests", "Learning, if there are enough past concerts", "With only three past concerts, a person’s guess may be as good"],
                ["5 Four hours", "Rules", "It is a clear limit"]
              ]
            },
            "Notice job 4. The method depends on what you have, as well as on what you want. Lesson 3 is about the examples, and where they come from."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**Tax and benefit forms** mostly use rules, because the law is written as rules, and people often have a right to an explanation.",
                "**Delivery companies** use search to choose the order of stops.",
                "**Photo, voice and translation apps** use learning.",
                "**Your phone’s camera** mixes them: a learned model finds the faces, and rules decide when to use the flash."
              ]
            },
            "When a system makes a decision about you, the method matters. With a rule, you can ask, “Which rule?” With a learned model, ask, “Who checks its decisions, and how can I ask for a review?” Working with AI has more about that ({{ai-decisions-about-people}})."
          ]
        },
        {
          h:"Common misconceptions",
          body:[
            {
              table:[
                ["Some people think", "More accurate"],
                ["Deep Blue taught itself chess", "Its builders and chess masters supplied most of its knowledge"],
                ["A faster computer can search everything", "In Go, four moves ahead already gives billions of positions"],
                ["Learning has replaced rules", "Most software still runs on rules, and AI products use both"],
                ["A learned model needs no people", "People choose the examples, the goal and the test"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["it-rule-based", "it-search", "it-machine-learning"]}]}
      ],
      try:[
        {
          id:"t6u4-l2-x1",
          after:4,
          type:"match",
          q:"Match each job with the method that fits it best.",
          pairs:[
            ["Refuse a password with fewer than 15 characters", "Rules", "The program only has to count the characters and compare the number with a limit."],
            ["Find the shortest way to visit nine shops", "Search", "A program can list the orders, add up the distances, and keep the shortest."],
            ["Recognize a bird from its song", "Learning", "Experts can recognize the bird by ear, but written rules would miss most cases."]
          ]
        },
        {
          id:"t6u4-l2-x2",
          after:2,
          type:"number",
          q:"A small game gives every player 5 possible moves at each turn. How many positions are there after 3 turns?",
          answer:125,
          tol:0.5,
          unit:"positions",
          why:"5 × 5 × 5 = **125**. Every position leads to five new ones.",
          wrongs:[
            {v:15, tol:0.5, why:"You added 5 + 5 + 5. Each of the 5 positions has 5 of its own, so multiply."},
            {v:25, tol:0.5, why:"You found the positions after two turns: 5 × 5. Multiply by 5 once more."},
            {v:243, tol:0.5, why:"You multiplied 3 × 3 × 3 × 3 × 3. Here there are 5 choices for 3 turns."}
          ],
          hint2:"Start with 5 positions after the first turn. Each one has 5 followers."
        },
        {
          id:"t6u4-l2-x3",
          after:3,
          type:"mcq",
          q:"AlphaGo, a program that plays the game of Go, first studied 30 million moves by human players. What did it learn from them?",
          options:[
            {t:"To guess which move a strong player would make", ok:true, why:"AlphaGo learned to guess the next move of a strong player, and it was right 57% of the time. Self-play came later."},
            {t:"The rules of Go", why:"People gave AlphaGo the rules. The human moves taught it what good players do."},
            {t:"The final position of every possible game", why:"There are far too many possible games for that."},
            {t:"How to talk about its moves with the commentators on television", why:"AlphaGo produced moves, but it didn’t explain them."}
          ]
        },
        {
          id:"t6u4-l2-x4",
          after:3,
          type:"sort",
          q:"Deep Blue was a chess program, and AlphaGo plays the game of Go. Did people supply each of these directly, or did it come from training?",
          buckets:["Supplied directly by people", "Came from training"],
          items:[
            {t:"Deep Blue’s 8,000 or so features for judging a chess position", b:0, why:"The people who built Deep Blue designed these features."},
            {t:"How much Deep Blue should value a safe king", b:0, why:"The builders set most of these values by hand."},
            {t:"AlphaGo’s sense of which moves look promising", b:1, why:"AlphaGo learned this from human games and then from self-play."},
            {t:"The rules of Go in AlphaGo’s program", b:0, why:"People gave the program the rules."},
            {t:"AlphaGo’s estimate of who is winning", b:1, why:"AlphaGo was trained on the results of games, so it learned to estimate who is winning."}
          ]
        },
        {
          id:"t6u4-l2-x5",
          after:1,
          type:"mcq",
          q:"Why is it hard to write rules for “Is there a cat in this photo?”",
          options:[
            {t:"Computers can’t store that many rules", why:"Computers have enough storage. The problem is that we don’t know what to write."},
            {t:"Photos can’t be turned into numbers that a computer can read", why:"Photos can be turned into numbers, because each dot of a picture can be stored as numbers."},
            {t:"Cats have no features in common", why:"Cats do have features in common, but these change with the pose, the light and the cat."},
            {t:"People recognize cats but can’t fully explain how", ok:true, why:"To write a rule, you first have to explain how you recognize a cat."}
          ]
        },
        {
          id:"t6u4-l2-x6",
          after:4,
          type:"mcq",
          q:"A small museum wants to check whether a ticket is still valid. Each ticket has an end date. A seller offers a learned model. What would you say?",
          options:[
            {t:"Good idea: a model will get better every year", why:"A date check can’t get better every year, because it’s already exact."},
            {t:"A rule can compare two dates exactly, at almost no cost", ok:true, why:"The program only has to compare two dates. A learned model would add cost and possible errors."},
            {t:"Search is better, because there are many tickets", why:"Search is for trying many possible choices. Here the program only checks one date on each ticket."},
            {t:"Only a person can check a date fairly", why:"A ticket’s date is either valid or not, so a program can check it."}
          ]
        },
        {
          id:"t6u4-l2-x7",
          after:3,
          type:"explain",
          q:"Explain to a friend the main difference between Deep Blue and AlphaGo, without using technical words.",
          size:"3–5 sentences",
          model:"Deep Blue was like a very fast student with a book written by chess experts. The experts wrote down what makes a position good, and the computer looked at an enormous number of positions. AlphaGo didn’t get such a book. It looked at 30 million moves by strong players until it could often guess what they would do. Then it played against itself and adjusted when it lost. Both looked ahead, but AlphaGo’s idea of a “good” position came mostly from examples.",
          points:[
            "Says that people wrote most of Deep Blue’s chess knowledge",
            "Says that AlphaGo learned from human games",
            "Mentions playing against itself",
            "Notes that both programs looked ahead"
          ]
        }
      ],
      apply:{
        intro:"Take one small decision from your home, work or a club: who cooks, which bus to take, which emails to answer first.",
        tasks:[
          {
            t:"The same decision, made three ways",
            how:[
              "Write it as a rule: IF…, THEN….",
              "Write it as a search: which choices would you list, and how would you score each one?",
              "Write it as learning: which examples would you collect, and who would say what the right answer was?",
              "Choose the way that fits best, and say why. Leave out private details."
            ],
            write:"My decision… As a rule: IF… As a search: the choices… the score… As learning: the examples… the right answers come from… Best fit, because…"
          }
        ],
        proof:"One decision described three ways, with a reasoned choice."
      },
      read:[{book:"ics", where:"Section 4.1 “Models of Computation”", note:"Background reading: what it means for a machine to follow steps."}],
      sources:[
        {t:"Campbell, Hoane & Hsu (2002), Deep Blue, Artificial Intelligence 134, 57–83", url:"https://doi.org/10.1016/S0004-3702(01)00129-1"},
        {t:"IBM, Deep Blue (company history page)", url:"https://ibm.com/history/deep-blue"},
        {
          t:"Silver and others (2016), Mastering the game of Go with deep neural networks and tree search, Nature 529 (summary page)",
          url:"https://research.google/pubs/mastering-the-game-of-go-with-deep-neural-networks-and-tree-search/"
        },
        {
          t:"Google (January 2016), AlphaGo: using machine learning to master the ancient game of Go",
          url:"https://blog.google/topics/machine-learning/alphago-machine-learning-game-go/"
        },
        {
          t:"NPR (March 15, 2016), report on AlphaGo’s 4–1 result",
          url:"https://www.npr.org/sections/thetwo-way/2016/03/15/470500441/achievement-unlocked-google-alphago-a-i-wins-go-series-4-1"
        }
      ]
    },
    {
      id:"t6u4-l3",
      title:"Training data, and where it comes from",
      minutes:55,
      hook:{
        q:"Researchers looked for wrong labels in the test pictures of ImageNet, one of the most famous collections in AI. How many of the labels did they estimate were wrong?",
        options:["None: it had been checked for years", "About 1 in 1,000", "At least 6 in 100", "About half"],
        answer:2,
        reveal:"**At least 6 in 100**, according to a 2021 study. ImageNet is still one of the most useful collections ever made. Real examples come from people, and people disagree, hurry and make mistakes. A model learns those too. This lesson follows an example from the world into a model."
      },
      goals:[
        "Describe what one training example looks like",
        "Follow the steps from collecting examples to training",
        "Predict what a model will get wrong from what is missing in its examples",
        "Read a short description of a dataset and ask good questions"
      ],
      learn:[
        {
          h:"The team that labeled the world’s pictures",
          body:[
            {
              lead:"In 2009, Fei-Fei Li and her colleagues in the United States published a paper about a huge collection of pictures called ImageNet."
            },
            "Their plan was simple to say and very hard to do. They took a dictionary of nouns, such as “whippet” or “teapot,” and searched the web for pictures of each one. They also searched in Chinese, Spanish, Dutch and Italian to get more variety. Most of what came back was wrong: the paper says only about 10 search results in 100 were right.",
            "So they paid people on a website for small online jobs. A worker saw some pictures and a definition, and marked the ones that fit. Several people looked at each picture, and their votes decided. For “cat,” a few votes were enough. For “Burmese cat,” they needed more.",
            "The first version had 3.2 million pictures in 5,247 groups. Later it grew to about 14 million. It became the standard test for programs that recognize pictures, and in Lesson 6 you will see what happened there in 2012. Many people think of the clever program when they hear about AI. The program needed those votes first."
          ]
        },
        {
          h:"What one example looks like",
          body:[
            "**[[it-training-data|Training data]]** is the set of examples that a model learns from. For most jobs, one example has two parts, like the two sides of a study card.",
            {
              table:[
                ["The input (front of the card)", "The label (back of the card)"],
                ["A photo", "“teapot”"],
                ["An email", "“spam” or “not spam”"],
                ["Tuesday, rain, 4 evening classes", "22 bowls of soup sold"],
                ["A recording of a voice", "The words that were spoken"]
              ]
            },
            "The **[[it-label|label]]** is the answer that we want the model to give. During training, the model sees both sides. Later it sees only the front, and it has to produce the back.",
            "This means that a model can’t aim higher than its labels. If the back of the card is wrong, the model learns the wrong answer with the same care."
          ]
        },
        {
          h:"From the world to the model",
          body:[
            {
              fig:"<svg viewBox=\"0 0 340 388\"><defs><marker id=\"t6f-u4-3\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"30\" y=\"6\" width=\"280\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"26\" text-anchor=\"middle\">1 Collect</text><text class=\"s\" x=\"170\" y=\"43\" text-anchor=\"middle\">photos, forms, recordings, web pages</text><path class=\"d-ink\" d=\"M170 54 L170 68\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-3)\"/><rect class=\"d-gold\" x=\"30\" y=\"72\" width=\"280\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"92\" text-anchor=\"middle\">2 Clean</text><text class=\"s\" x=\"170\" y=\"109\" text-anchor=\"middle\">remove copies, broken files, private data</text><path class=\"d-ink\" d=\"M170 120 L170 134\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-3)\"/><rect class=\"d-rose\" x=\"30\" y=\"138\" width=\"280\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"158\" text-anchor=\"middle\">3 Label</text><text class=\"s\" x=\"170\" y=\"175\" text-anchor=\"middle\">people decide the right answer</text><path class=\"d-ink\" d=\"M170 186 L170 200\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-3)\"/><rect class=\"d-lup\" x=\"30\" y=\"204\" width=\"280\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"224\" text-anchor=\"middle\">4 Split</text><text class=\"s\" x=\"170\" y=\"241\" text-anchor=\"middle\">most to learn from, some kept back</text><path class=\"d-ink\" d=\"M100 252 L100 276\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-3)\"/><path class=\"d-ink\" d=\"M250 252 L250 276\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-3)\"/><rect class=\"d-sage\" x=\"30\" y=\"280\" width=\"140\" height=\"60\" rx=\"9\" stroke-width=\"2\"/><text x=\"100\" y=\"307\" text-anchor=\"middle\">5 Train</text><text class=\"s\" x=\"100\" y=\"324\" text-anchor=\"middle\">about 80%</text><rect class=\"d-panel\" x=\"190\" y=\"280\" width=\"120\" height=\"60\" rx=\"9\" stroke-width=\"2\"/><text x=\"250\" y=\"307\" text-anchor=\"middle\">6 Test</text><text class=\"s\" x=\"250\" y=\"324\" text-anchor=\"middle\">about 20%</text><path class=\"d-ink\" d=\"M172 310 L188 310\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-3)\"/><text class=\"s\" x=\"170\" y=\"366\" text-anchor=\"middle\">People make choices at every step.</text></svg>",
              alt:"A flow chart with six steps. One, collect photos, forms, recordings or web pages. Two, clean. Three, label: people decide the right answer. Four, split the examples. Five, train on about 80 percent. Six, test on about 20 percent that was kept back.",
              cap:"80 and 20 are common sizes, not a law. Lesson 5 explains why some examples are kept back."
            },
            "Each step changes what the model can learn. If you collect only on sunny days, the model has never seen rain. If you clean too strictly, unusual names may disappear as “errors.”"
          ]
        },
        {
          h:"Who decides the label?",
          body:[
            "**Practice case:** a community center has one email address for help. Two kinds of messages arrive: computer problems, which go to IT support, and room requests, which go to the events team. In Lesson 4 you will train a small sorter for them. First, somebody must label old messages.",
            "Three people label the same four messages: one from IT support, one from the events team, and the IT manager.",
            {
              table:[
                ["Message", "IT support", "Events team", "IT manager"],
                ["I forgot my password", "IT", "IT", "IT"],
                ["Can we book a room for Friday", "Rooms", "Rooms", "Rooms"],
                ["The projector in room 4 is broken", "IT", "Rooms", "IT"],
                ["I can’t open the booking page", "IT", "Rooms", "Rooms"]
              ]
            },
            "The first two are easy. The other two are real disagreements, and nobody is careless. A broken projector is IT’s job, but it stops a room from being used. The page that won’t open may be a computer problem or a closed booking period.",
            "A vote gives “IT” for the third message and “Rooms” for the fourth. A vote is quick, but it hides the disagreement. The better step is to write a guide: “If a thing is broken, choose IT.” Then label again. Good teams measure how often their labelers agree, because a model can’t learn a difference that people can’t agree on."
          ]
        },
        {
          h:"When the labels are wrong or unfair",
          body:[
            "In 2021, a team led by Curtis Northcutt checked ten well-known test collections. They used a program to find suspicious labels and asked people to check them. At least 3.3% of the labels were wrong on average, and at least 6% in ImageNet’s test pictures.",
            "Some labels are worse than wrong. ImageNet’s dictionary had 2,832 categories for people. In 2019, its own team reported that 1,593 of these were unsafe: they were insults, or sensitive subjects such as a person’s religion or sexuality. Other categories described things that a photo can’t show. You can’t see from a picture that a person is generous, for example. The team announced that it would remove about 600,000 pictures.",
            "The words came from an old dictionary, the pictures came from strangers’ web pages, and the votes came from paid workers. Nobody planned an insult, but every step passed it on. That is why somebody has to look at the whole path."
          ]
        },
        {
          h:"Where chatbots get their examples",
          body:[
            "Labels are expensive. For text, there is a clever way around them: **hide the next word and let the text itself be the label.** From the sentence “The café is closed on Sunday,” a program can make several study cards for free.",
            {table:[["Input", "Label"], ["The café is", "closed"], ["The café is closed on", "Sunday"]]},
            "This is why a language model can learn from billions of pages. In 2020, OpenAI described the mix for its model GPT-3. About 60% of the training examples were drawn from a filtered copy of the public web, 22% from web pages that Reddit users had linked to, 16% from two collections of books, and 3% from Wikipedia. (These are the paper’s own figures. They add up to 101, probably because of rounding.) Since then, many companies have become less open about their sources.",
            "Two things follow. The model has seen a lot of some subjects and very little of others. And people wrote that text for other reasons. Courts in several countries have been asked to decide what companies may use."
          ]
        },
        {
          h:"What is missing?",
          body:[
            "A model knows nothing about the examples that nobody collected. So the most useful question about a dataset is often “What isn’t here?”",
            {
              table:[
                ["Missing from the examples", "What will probably happen"],
                ["Voices of older people", "The speech app makes more mistakes with older people"],
                ["Photos taken at night", "The street camera misses bicycles in the dark"],
                ["Languages with few web pages", "The chatbot’s answers in those languages are weaker"],
                ["Last month", "The model doesn’t know the new prices"]
              ]
            },
            "When a gap affects a whole group of people, the result is unfair treatment, even if nobody wanted it. Another unit covers that problem in more depth ([[algorithmic-bias]]). Here, remember the mechanism: few examples, more mistakes."
          ]
        },
        {
          h:"Your turn 1: read a data card",
          body:[
            {h:"Your turn 1"},
            "Good datasets come with a short description, a bit like the label on food. Imagine that a company offers a community center a tool that counts visitors from camera pictures. Here is its data card.",
            {
              ex:"**Visitor counter: data card.** 20,000 pictures from the entrances of four shopping malls in one city. Taken in June and July, 10 a.m. to 6 p.m. Each picture labeled once, by one worker: the number of people. Pictures with more than 30 people were removed because they were hard to count.",
              label:"Example: the data card"
            },
            "The center has evening classes, a youth club, and a very full hall on concert nights. Find three gaps, and predict a mistake for each one."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Gap", "Mistake you can predict"],
                ["Only daytime", "Poor counts on dark winter evenings"],
                ["Only summer", "Big coats and umbrellas may confuse it"],
                ["No crowds above 30", "It may count far too few on concert nights"],
                ["Shopping malls only", "A narrow old doorway looks different"],
                ["One worker for each picture", "Nobody knows how often the labels are wrong"]
              ]
            },
            "Any three are a good answer. There is one more question, and it isn’t about accuracy: did the visitors know that they were being filmed? The center would have to answer it too."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**“Is this you?”** When a photo app asks you to confirm a face, you are giving it a label.",
                "**Marking an email as spam** labels it, for you and often for the service.",
                "**Settings such as “Help improve our model”** ask whether your content may become training data. You can often say no ([[training-opt-out]]).",
                "**An app that works badly for you** may have seen few people, places or voices like yours. Reporting it is useful."
              ]
            }
          ]
        },
        {
          h:"Common misconceptions",
          body:[
            {
              table:[
                ["Some people think", "More accurate"],
                ["More data always fixes the problem", "More of the same data leaves the same gap"],
                ["Data is neutral, because it is only facts", "People chose what to collect and what to call it"],
                [
                  "The model looks things up in its training data",
                  "It learned patterns from them. It doesn’t keep every page, but it may repeat passages that it saw many times"
                ],
                ["Computers do the labeling", "People do much of it, or they check it"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["it-training-data", "it-label"]}]}
      ],
      try:[
        {
          id:"t6u4-l3-x1",
          after:2,
          type:"order",
          q:"Put the steps of building and testing a spam filter in order.",
          items:[
            {t:"Collect emails that people have received", why:"Without examples, the model would have nothing to learn from."},
            {t:"Remove copies and private details", why:"You clean the emails first, so that people don’t spend time labeling copies."},
            {t:"Ask people to mark each one “spam” or “not spam”", why:"Once people have labeled the emails, each example has an answer."},
            {t:"Put some of the examples aside", why:"You must set some examples aside before training starts."},
            {t:"Train the model on the rest", why:"During training, the model sees the inputs and the labels."},
            {t:"Try the model on the examples you put aside", why:"The model has never seen these examples, so the test is fair."}
          ]
        },
        {
          id:"t6u4-l3-x2",
          after:3,
          type:"number",
          q:"Five people label one photo. Three say “bus,” one says “truck,” and one says “tram.” What percentage of the labelers agree with the winning label?",
          answer:60,
          tol:0.5,
          unit:"%",
          why:"3 of 5 people said “bus.” 3 ÷ 5 = 0.6, or **60%**.",
          wrongs:[
            {v:3, tol:0.1, why:"You gave the number of people who said “bus.” Divide it by 5 to get a share."},
            {v:40, tol:0.5, why:"You found the share who disagreed: 2 of 5."},
            {v:75, tol:0.5, why:"You divided 3 by 4. Count all five labelers."}
          ],
          hint2:"How many people chose the winner? Out of how many?"
        },
        {
          id:"t6u4-l3-x3",
          after:5,
          type:"mcq",
          q:"Why can a language model learn from web pages that nobody has labeled?",
          options:[
            {t:"Web pages already contain the label “true” or “false”", why:"Web pages don’t have labels like that. The training doesn’t check whether a sentence is true."},
            {t:"The next word in the text works as the label", ok:true, why:"The program hides the next word, and the model has to guess it. The text itself then shows the right answer."},
            {t:"The model labels the pages with its own opinion", why:"The model has no opinions, and it doesn’t need any. The answer is already in the text."},
            {t:"Workers read every page before training starts", why:"There are far too many web pages for people to read them all."}
          ]
        },
        {
          id:"t6u4-l3-x4",
          after:6,
          type:"match",
          q:"Match each set of training examples with the mistake you would expect from the model.",
          pairs:[
            ["Recordings of news readers only", "Trouble with children and strong accents", "News readers speak clearly, and mostly in one style, so the model hasn’t heard other ways of speaking."],
            ["Photos of one brand of phone", "Trouble with other makers’ phones", "The model may think that a phone must look like that brand."],
            ["Sales from the summer months", "Wrong guesses for December", "The model has never seen any winter sales."],
            ["Emails written in English", "Spam in other languages gets through", "The model learned English words, and they don’t appear in spam in other languages."]
          ]
        },
        {
          id:"t6u4-l3-x5",
          after:3,
          type:"mcq",
          q:"Two labelers keep disagreeing about the same kind of message. What should the team do first?",
          options:[
            {t:"Keep the answer of the faster labeler", why:"A fast labeler isn’t always right."},
            {t:"Train the model on both answers and let it choose", why:"The model would get opposite lessons from the same kind of message."},
            {t:"Delete all the messages of that kind", why:"The model would never have seen messages like these, and they’ll still arrive."},
            {t:"Write down a clear guide and label them again", ok:true, why:"People have to agree on where the line is before a model can learn it."}
          ]
        },
        {
          id:"t6u4-l3-x6",
          after:7,
          type:"spot",
          q:"A seller shows you a description of the data behind a model for phone calls. Tap the parts that should worry a buyer.",
          ask:"should worry a buyer",
          parts:[
            {t:"12,000 recordings of phone calls", flag:false, why:"There’s nothing wrong with 12,000 recordings. Look at the other details too."},
            " ",
            {t:"from 3 callers.", flag:true, why:"Three voices can’t represent everyone who will call."},
            " ",
            {t:"Each call was labeled by three people who discussed their disagreements.", flag:false, why:"The labelers worked carefully and talked about their disagreements, so this is a good sign."},
            " ",
            {t:"Callers were not told that they were recorded.", flag:true, why:"Recording people without telling them is a serious privacy problem, and it may be illegal."},
            " ",
            {t:"Calls with background noise were deleted.", flag:true, why:"Real calls are noisy, so the model will meet sounds that it never heard in training."},
            " ",
            {t:"10% of the calls were kept back for testing.", flag:false, why:"It’s good practice to keep some examples for a test."}
          ]
        },
        {
          id:"t6u4-l3-x7",
          after:6,
          type:"explain",
          q:"Your cousin says, “The voice assistant doesn’t understand Grandma. She must speak badly.” Give another explanation.",
          size:"3–5 sentences",
          model:"Grandma’s speech is probably fine. The assistant learned from recordings, and it works best for voices like the ones it heard most. If there were few recordings of older people, or of people with her accent, it makes more mistakes with her. So the gap is in the examples. We could report the problem, and she can type or use the buttons for now.",
          points:[
            "Puts the cause in the training examples, not in Grandma",
            "Says that few similar voices means more mistakes",
            "Suggests something useful to do"
          ]
        }
      ],
      apply:{
        intro:"Plan a small dataset for a job you know. You will only plan it: please don’t collect pictures or messages of real people.",
        tasks:[
          {
            t:"A data card for your own idea",
            how:[
              "Choose a simple question with two to four possible answers, such as “Is this plant thirsty?” or “Is this message urgent?”",
              "Say what one example is, and what its label is.",
              "Write one sentence that helps two labelers agree.",
              "Name three kinds of examples that would be easy to forget.",
              "Say whose permission you would need."
            ],
            write:"My question… One example… Its label… The guide for labelers… Easy to forget: 1… 2… 3… Permission from…"
          }
        ],
        proof:"A data card with a clear label guide and three honest gaps."
      },
      read:[
        {
          book:"ofis",
          where:"Section 12.3 “Ethics of Artificial Intelligence Development and Machine Learning”",
          note:"How choices about data affect people."
        }
      ],
      sources:[
        {
          t:"Deng and others (2009), ImageNet: A Large-Scale Hierarchical Image Database",
          url:"https://wordnet.cs.princeton.edu/papers/imagenet_cvpr09.pdf"
        },
        {t:"ImageNet team (September 17, 2019), update on filtering the people categories", url:"https://image-net.org/update-sep-17-2019"},
        {
          t:"Northcutt, Athalye & Mueller (2021), Pervasive Label Errors in Test Sets Destabilize Machine Learning Benchmarks",
          url:"https://arxiv.org/abs/2103.14749"
        },
        {t:"Brown and others (2020), Language Models are Few-Shot Learners (the GPT-3 paper)", url:"https://arxiv.org/pdf/2005.14165"},
        {
          t:"CMS (law firm), Artificial Intelligence and Copyright Case Tracker",
          url:"https://cms.law/en/int/publication/artificial-intelligence-and-copyright-case-tracker"
        }
      ]
    },
    {
      id:"t6u4-l4",
      title:"Predicting numbers and sorting into groups",
      minutes:65,
      hook:{
        q:"You will soon train a tiny model on paper to sort messages into “IT problem” or “room request.” How will it know which is which?",
        options:[
          "It understands what each message asks for",
          "It follows rules that you write",
          "It counts which words appeared in which group",
          "It asks a language model"
        ],
        answer:2,
        reveal:"**It counts which words appeared in which group.** That is all it does, and it works better than you might expect. In this lesson you do every step of machine learning by hand with eight messages: learn from examples, produce scores, and use them on a message that the model has never seen."
      },
      goals:[
        "Tell the difference between predicting a number and choosing a group",
        "Compare two simple models by their average miss",
        "Train a word-score classifier by hand and use it on new messages",
        "Explain what a model’s score does and doesn’t mean"
      ],
      learn:[
        {
          h:"Nine boxes of cucumbers",
          body:[
            {
              lead:"In Japan, Makoto Koike helped at his parents’ cucumber farm. At the busiest time of year, his mother spent up to eight hours a day sorting cucumbers into nine groups by shape, length and quality."
            },
            "Her skill took a long time to learn, and it was hard to put into words. In 2016, a blog post by Google, whose free software he used, described his idea. He took about 7,000 photos of cucumbers that his mother had already sorted. Each photo was an input, and her choice was the label. He trained a model and built a small sorting machine around it.",
            "On test photos, the model agreed with the labels more than 95% of the time. In daily use on the farm, that fell to about 70%. Lesson 5 explains gaps like this one. First, let’s see how a model learns to sort at all."
          ]
        },
        {
          h:"Two kinds of questions",
          body:[
            "A great many AI products answer one of two questions.",
            {
              table:[
                ["How much? How many?", "Which group?"],
                ["The answer is a number", "The answer is a name from a list"],
                ["How many bowls of soup will we sell?", "Which of nine boxes for this cucumber?"],
                ["How many minutes until the bus comes?", "Spam or not spam?"],
                ["What will this apartment cost?", "Which bird is singing?"]
              ]
            },
            "The first kind is often called **regression**, and the second is **classification**. A model of the second kind is a **[[it-classifier|classifier]]**. To choose the right tool, look at the answer you need: a number, or a name."
          ]
        },
        {
          h:"Guessing a number: soup at the café",
          body:[
            "Imagine a small café next to some classrooms. It sells soup in the evening. More classes mean more hungry people. These are its numbers for five evenings.",
            {table:[["Evening classes", "Bowls sold"], ["2", "14"], ["3", "19"], ["4", "22"], ["5", "29"], ["6", "31"]]},
            "Suppose that you do the shopping for this café, and you want a simple rule to plan it. You try three rules. For each evening, you write down how far the rule was from the truth, and then you take the average. This is the **average miss**.",
            {
              table:[
                ["Rule", "Its guesses", "Average miss"],
                ["5 × classes", "10, 15, 20, 25, 30", "3.0 bowls"],
                ["10 + 3 × classes", "16, 19, 22, 25, 28", "1.8 bowls"],
                ["6 + 4 × classes", "14, 18, 22, 26, 30", "1.0 bowl"]
              ]
            },
            "The third rule wins. Check it: it misses by 0, 1, 0, 3 and 1, which makes 5, and 5 ÷ 5 evenings is 1.0.",
            {
              fig:"<svg viewBox=\"0 0 340 266\"><defs><marker id=\"t6f-u4-4\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><path class=\"d-ink\" d=\"M40 14 L40 220 L328 220\" stroke-width=\"2\" fill=\"none\"/><path class=\"d-soft\" d=\"M40 188 L328 188\" stroke-width=\"1\" fill=\"none\"/><text class=\"s\" x=\"34\" y=\"192\" text-anchor=\"end\">10</text><path class=\"d-soft\" d=\"M40 124 L328 124\" stroke-width=\"1\" fill=\"none\"/><text class=\"s\" x=\"34\" y=\"128\" text-anchor=\"end\">20</text><path class=\"d-soft\" d=\"M40 60 L328 60\" stroke-width=\"1\" fill=\"none\"/><text class=\"s\" x=\"34\" y=\"64\" text-anchor=\"end\">30</text><text class=\"s\" x=\"50\" y=\"238\" text-anchor=\"middle\">1</text><text class=\"s\" x=\"96\" y=\"238\" text-anchor=\"middle\">2</text><text class=\"s\" x=\"142\" y=\"238\" text-anchor=\"middle\">3</text><text class=\"s\" x=\"188\" y=\"238\" text-anchor=\"middle\">4</text><text class=\"s\" x=\"234\" y=\"238\" text-anchor=\"middle\">5</text><text class=\"s\" x=\"280\" y=\"238\" text-anchor=\"middle\">6</text><path class=\"d-ink\" d=\"M50 188 L307.59999999999997 44.639999999999986\" stroke-width=\"2.5\" fill=\"none\"/><path class=\"d-ink\" d=\"M96 162.4 L96 162.4\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\" fill=\"none\"/><circle class=\"d-rose\" cx=\"96\" cy=\"162.4\" r=\"6\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M142 130.39999999999998 L142 136.8\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\" fill=\"none\"/><circle class=\"d-rose\" cx=\"142\" cy=\"130.39999999999998\" r=\"6\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M188 111.19999999999999 L188 111.19999999999999\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\" fill=\"none\"/><circle class=\"d-rose\" cx=\"188\" cy=\"111.19999999999999\" r=\"6\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M234 66.39999999999998 L234 85.6\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\" fill=\"none\"/><circle class=\"d-rose\" cx=\"234\" cy=\"66.39999999999998\" r=\"6\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M280 53.599999999999994 L280 60\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\" fill=\"none\"/><circle class=\"d-rose\" cx=\"280\" cy=\"53.599999999999994\" r=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"184\" y=\"258\" text-anchor=\"middle\">Evening classes that day</text><text class=\"s\" x=\"48\" y=\"24\" text-anchor=\"start\">Bowls of soup sold</text><text class=\"s\" x=\"250\" y=\"156\" text-anchor=\"middle\">line: 6 + 4 × classes</text><text class=\"s\" x=\"250\" y=\"174\" text-anchor=\"middle\">dots: the five days</text></svg>",
              alt:"A chart of bowls of soup sold against the number of evening classes. Five dots rise from 14 bowls at two classes to 31 bowls at six classes. A straight line, 6 plus 4 times the number of classes, passes close to every dot. Dashed lines show each small miss.",
              cap:"The dashed lines are the misses. Training makes them small."
            },
            "You have now seen what “training” means. **Try some numbers, measure the miss, and keep the numbers that miss less.** You compared three rules. We wrote a small script that tried 800, and its best one was 5 + 4.5 × classes, with an average miss of 0.8. Large models do the same thing with billions of numbers, and they have a clever way to choose what to try next (Lesson 6)."
          ]
        },
        {
          h:"Choosing a group: scores for words",
          body:[
            "Now the second kind of question. **Practice case:** a community center gets IT problems and room requests at the same email address. Here are eight old messages with labels.",
            {
              ex:"IT: I forgot my password\nIT: The printer is not working\nIT: My laptop is slow\nIT: The laptop screen is black\n\nRooms: Can we book a room for Friday\nRooms: Please cancel my room on Monday\nRooms: We need a bigger room\nRooms: Can I change my booking to Friday",
              label:"Practice data: eight labeled messages"
            },
            "The training method is counting:",
            {
              ol:[
                "Ignore these little words, because they appear everywhere: *a, can, for, I, is, my, need, not, on, please, the, to, we*.",
                "For every other word, add **+1** for each IT message that contains it.",
                "Take away **1** for each Rooms message that contains it."
              ]
            },
            "Treat “book” and “booking” as two different words. “Laptop” is in two IT messages, so it scores +2. “Password” is in one, so it scores +1. A plus means “more like IT.” A minus means “more like Rooms.”"
          ]
        },
        {
          h:"Your turn 1: finish the training",
          body:[
            {h:"Your turn 1"},
            "Work out the scores for these six words. Use the eight messages above: *printer, screen, room, Friday, cancel, booking*. Write a plus or a minus in front of each number."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Word", "Score", "Why"],
                ["printer", "+1", "One IT message"],
                ["screen", "+1", "One IT message"],
                ["room", "−3", "Three Rooms messages"],
                ["Friday", "−2", "Two Rooms messages"],
                ["cancel", "−1", "One Rooms message"],
                ["booking", "−1", "One Rooms message"]
              ]
            },
            "The other words work the same way. *Laptop* is +2. *Forgot, password, working, slow* and *black* are +1 each. *Book, Monday, bigger* and *change* are −1 each.",
            {key:"That list of 16 words and numbers is the whole model. You have trained a classifier."},
            "Nothing in it says what a printer is. Nothing in it says what a room is. It knows how often a word appeared in each group, and that is all."
          ]
        },
        {
          h:"Using the model",
          body:[
            "To sort a new message, add up the scores of its words. A word that isn’t in the list counts 0. Above zero means IT, and below zero means Rooms. Zero means that the model can’t say.",
            {
              fig:"<svg viewBox=\"0 0 340 268\"><defs><marker id=\"t6f-u4-5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-panel\" x=\"20\" y=\"6\" width=\"300\" height=\"36\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"29\" text-anchor=\"middle\">“The printer screen is black”</text><path class=\"d-ink\" d=\"M80 44 L80 62\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-5)\"/><path class=\"d-ink\" d=\"M170 44 L170 62\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-5)\"/><path class=\"d-ink\" d=\"M260 44 L260 62\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-5)\"/><rect class=\"d-gold\" x=\"36\" y=\"66\" width=\"88\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"80\" y=\"87\" text-anchor=\"middle\">printer</text><text class=\"s\" x=\"80\" y=\"104\" text-anchor=\"middle\">+1</text><rect class=\"d-gold\" x=\"128\" y=\"66\" width=\"84\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"87\" text-anchor=\"middle\">screen</text><text class=\"s\" x=\"170\" y=\"104\" text-anchor=\"middle\">+1</text><rect class=\"d-gold\" x=\"216\" y=\"66\" width=\"88\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"260\" y=\"87\" text-anchor=\"middle\">black</text><text class=\"s\" x=\"260\" y=\"104\" text-anchor=\"middle\">+1</text><path class=\"d-ink\" d=\"M80 116 L150 142\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-5)\"/><path class=\"d-ink\" d=\"M170 116 L170 142\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-5)\"/><path class=\"d-ink\" d=\"M260 116 L190 142\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-5)\"/><rect class=\"d-lup\" x=\"90\" y=\"146\" width=\"160\" height=\"36\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"169\" text-anchor=\"middle\">1 + 1 + 1 = +3</text><path class=\"d-ink\" d=\"M170 184 L170 202\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-5)\"/><rect class=\"d-sage\" x=\"90\" y=\"206\" width=\"160\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"227\" text-anchor=\"middle\">IT</text><text class=\"s\" x=\"170\" y=\"244\" text-anchor=\"middle\">because +3 is above 0</text></svg>",
              alt:"The message “The printer screen is black” is split into three words. Printer, screen and black each score plus 1. The total is plus 3, which is above zero, so the answer is IT.",
              cap:"“The” and “is” are little words, so the model ignores them."
            },
            "The model had never seen this message, but it had seen its words in other places. That is the point of learning: it carries something from old examples to a new case.",
            "Try one more: “Can we change to a bigger room.” *Change* is −1, *bigger* is −1 and *room* is −3. The total is −5, so the answer is Rooms.",
            "In 1998, researchers at Stanford University and Microsoft published a junk-mail filter that used the same basic idea: which words are common in junk mail, and which are common in good mail? They used probabilities where we use plus and minus."
          ]
        },
        {
          h:"What a score means",
          body:[
            "“I forgot to cancel my booking” gives +1 −1 −1 = −1. The answer is Rooms, and it is right, but only just. The message about the bigger room got −5. A score far from zero means that more words point the same way.",
            "So a score can tell people when to look. The center could use a rule: “Between −1 and +1, send it to a person.” Many real systems work like this. The number where the decision changes is called a **threshold**, and a person chooses it.",
            {
              warn:"A big score means “very similar to the examples of this group.” It doesn’t mean “certainly true.” If the examples are poor, a model can be wrong with a very big score. You will make that happen in Lesson 5."
            }
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["A number", "A group"],
                ["Arrival time in a map app", "Spam, or not spam"],
                ["Price guide on a website for used cars", "“Is this photo a cat, a dog or food?”"],
                ["Tomorrow’s electricity use", "“Is this payment normal or unusual?”"]
              ]
            },
            "Next time you see “87% match” in an app, remember the soup and the plus signs. Somebody chose the examples, and a program turned them into a number."
          ]
        },
        {
          h:"Common misconceptions",
          body:[
            {
              table:[
                ["Some people think", "More accurate"],
                ["The model understands the message", "It adds up numbers that belong to words"],
                ["Training means giving the computer rules", "Training finds numbers that fit the examples"],
                ["The best model has no misses", "On real data, a small miss is normal. A miss of zero can be a bad sign (Lesson 5)"],
                ["A 90% score means it is right 90% of the time", "Only if somebody has checked that on new cases"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["it-classifier", "it-training-data", "it-label", "it-ai-model"]}]}
      ],
      try:[
        {
          id:"t6u4-l4-x1",
          after:1,
          type:"sort",
          q:"What kind of answer is needed?",
          buckets:["A number", "A group"],
          items:[
            {t:"How many chairs will we need on Saturday?", b:0, why:"You want to know how many chairs, so the answer is a number."},
            {t:"Is this coin real or fake?", b:1, why:"The coin belongs to one of two groups, real or fake."},
            {t:"Which of five languages is this text in?", b:1, why:"The answer is one name from a list of five languages."},
            {t:"How long will this battery last?", b:0, why:"The answer is a length of time, such as a number of hours."},
            {t:"What will the temperature be at noon?", b:0, why:"A temperature is a number of degrees."},
            {t:"Is this plant healthy, dry or sick?", b:1, why:"The plant belongs to one of three groups: healthy, dry or sick."}
          ]
        },
        {
          id:"t6u4-l4-x2",
          after:2,
          type:"number",
          q:"A café guesses its soup sales in bowls with the rule 8 + 4 × classes that evening. On five evenings with 2, 3, 4, 5 and 6 classes, it sold 14, 19, 22, 29 and 31 bowls. On average, how many bowls is the rule off by?",
          answer:1.4,
          tol:0.05,
          unit:"bowls",
          why:"The guesses are 16, 20, 24, 28 and 32. The misses are 2, 1, 2, 1 and 1, which makes 7. 7 ÷ 5 = **1.4**.",
          wrongs:[
            {v:7, tol:0.05, why:"You added up all the misses. Now divide by the 5 evenings."},
            {v:1, tol:0.05, why:"If you let misses above and below cancel out (2 + 1 + 2 − 1 + 1 = 5), you get 1. Count every miss as positive."},
            {v:2, tol:0.05, why:"You found only the first evening’s miss. Take the average of all five."}
          ],
          hint2:"First write the five guesses. Then find the difference on each evening, without a minus sign."
        },
        {
          id:"t6u4-l4-x3",
          after:6,
          type:"number",
          q:"A program adds word scores to sort a message as IT (above zero) or room booking (below zero): printer +1, slow +1, laptop +2, room −3, cancel −1. Other words count 0. What is the total for “My laptop is slow again”?",
          answer:3,
          tol:0.1,
          unit:"",
          why:"laptop (+2) + slow (+1) = **+3**. “Again” isn’t in the list, so it counts 0. The answer is IT.",
          wrongs:[
            {v:2, tol:0.1, why:"You counted “laptop,” but “slow” has a score too."},
            {v:1, tol:0.1, why:"You counted “slow,” but “laptop” scores +2 as well."},
            {v:4, tol:0.1, why:"You counted “again” as 1. Words that aren’t in the list count 0."}
          ],
          hint2:"Two of the words are in the list."
        },
        {
          id:"t6u4-l4-x4",
          after:4,
          type:"mcq",
          q:"A program gives a word +1 for each “IT” message with it and −1 for each “Rooms” message. “Room” now scores −3. A new IT message says, “The laptop in my room is broken.” What happens to the score of “room”?",
          options:[
            {t:"It stays at −3, because the message is about a laptop", why:"The method only counts words. It doesn’t know what the message is about."},
            {t:"It goes to −4, because the word appeared again", why:"The message has the label IT, so “room” gets +1, not −1."},
            {t:"It goes from −3 to −2", ok:true, why:"“Room” is in one IT message now, and this adds +1 to its score."},
            {t:"It becomes 0, because the word is now in both groups", why:"“Room” is in three Rooms messages and one IT message, so its score is 1 − 3 = −2."}
          ]
        },
        {
          id:"t6u4-l4-x5",
          after:7,
          type:"mcq",
          q:"A model scores help desk messages: above zero means “IT problem.” It gives message A a score of +5 and message B a score of +1. Which statement is right?",
          options:[
            {t:"A is certainly an IT problem", why:"A high score means that the message is similar to the IT examples. It isn’t proof."},
            {t:"A looks more like the IT examples than B does", ok:true, why:"Message A has the higher score, so its words point more strongly to IT."},
            {t:"A is five times more urgent than B", why:"The score says nothing about urgency."},
            {t:"B is a room request", why:"Message B is also above zero, so the model says IT."}
          ]
        },
        {
          id:"t6u4-l4-x6",
          after:3,
          type:"order",
          q:"A model sorts messages into “IT” or “Rooms” by giving each word a score. Put the steps of training and using it in order.",
          items:[
            {t:"Collect old messages", why:"The method needs examples first."},
            {t:"Label each one IT or Rooms", why:"The labels tell the method where to add and where to take away."},
            {t:"Count +1 or −1 for each word", why:"The counting is the training. Afterward, each word has its score."},
            {t:"Take a new message and look up its words", why:"The scores are ready, so you can start to use the model on new messages."},
            {t:"Add the scores and compare the total with zero", why:"The total tells you the group, so this step comes last."}
          ]
        },
        {
          id:"t6u4-l4-x7",
          after:5,
          type:"explain",
          q:"The center’s receptionist asks, “So the computer understands our messages now?” Answer in plain words.",
          size:"3–5 sentences",
          model:"Not really. We gave it eight old messages and told it which ones were IT problems. It counted the words in each group. When a new message comes, it adds up the scores of the words and chooses a side. It can sort many messages correctly, because people use similar words for similar problems. But it doesn’t know what a room or a printer is, so somebody should check the messages with low scores.",
          points:[
            "Says that the model counts or adds, and doesn’t understand",
            "Mentions the labeled examples",
            "Says why it can still work",
            "Suggests a check"
          ]
        }
      ],
      apply:{
        intro:"Train your own tiny classifier on paper. Invent all the messages, so that nobody’s real words are used.",
        tasks:[
          {
            t:"A two-group word model",
            how:[
              "Choose two groups, such as “complaint” and “thank you,” or “sport” and “cooking.”",
              "Write four short messages for each group (8 in total).",
              "Count the scores: +1 for each message in group one with the word, −1 for each message in group two.",
              "Write two new messages and let your model sort them.",
              "Keep the sheet. You will test it in the next lesson."
            ],
            write:"Group one (+)… Group two (−)… My 8 messages… Word scores… New message 1: total… answer… New message 2: total… answer…"
          }
        ],
        proof:"A list of word scores, and two new messages with their totals."
      },
      read:[
        {
          book:"openintro",
          where:"Section 8.1 “Fitting a line, residuals, and correlation”",
          note:"For readers who like numbers: a “residual” is the miss in our soup example."
        }
      ],
      sources:[
        {
          t:"Google Cloud blog (August 31, 2016), How a Japanese cucumber farmer is using deep learning and TensorFlow (written by the maker of the software)",
          url:"https://cloud.google.com/blog/products/ai-machine-learning/how-a-japanese-cucumber-farmer-is-using-deep-learning-and-tensorflow"
        },
        {
          t:"Sahami, Dumais, Heckerman & Horvitz (1998), A Bayesian Approach to Filtering Junk E-Mail",
          url:"https://www.microsoft.com/en-us/research/publication/a-bayesian-approach-to-filtering-junk-e-mail/"
        },
        {t:"NIST (2023), The Language of Trustworthy AI: An In-Depth Glossary of Terms", url:"https://airc.nist.gov/glossary/"}
      ]
    },
    {
      id:"t6u4-l5",
      title:"Testing a model: right, wrong and overfitted",
      minutes:65,
      hook:{
        q:"A model learned to find pneumonia, a lung infection, in chest X-rays from two hospitals. It did well there and worse at a third hospital. What else could a model recognize from the X-rays?",
        options:["Which doctor had written the report", "Which hospital the picture came from", "The patient’s name", "Whether the patient was afraid"],
        answer:1,
        reveal:"**Which hospital the picture came from.** One hospital had far more pneumonia cases than the other, so the place was a useful clue. It isn’t a medical one. In this lesson you will test the classifier from Lesson 4, and then break it in the same way."
      },
      goals:[
        "Explain why a model must be tested on examples it has never seen",
        "Recognize an overfitted model",
        "Break a classifier with wrong labels and with a misleading clue, and explain what happened",
        "Read an accuracy figure carefully"
      ],
      learn:[
        {
          h:"The model that learned the hospital",
          body:[
            {
              lead:"In November 2018, John Zech and five colleagues published a study in the medical journal PLOS Medicine. They worked with about 158,000 chest X-rays from three hospital systems in the United States."
            },
            "A model trained at two of them looked excellent when it was tested there. They used a score where 0.5 is a coin toss and 1.0 is perfect. The model got 0.93. On X-rays from the third hospital, it got 0.82.",
            "The team looked for the reason. At Mount Sinai in New York, 34% of the X-rays showed pneumonia. In the other large collection, only about 1% did. And a second model, trained only for this question, could tell which of the two an X-ray came from more than 99.9% of the time. Even small metal marks that staff put next to the patient showed which hospital it was.",
            "So the pictures contained two kinds of clues: signs in the lungs, and signs of the place. If you know only the hospital, you can already make a good guess. That shortcut works well, until you take the model somewhere else. The team couldn’t list every clue that the first model used, but this explanation fits the results.",
            "Nobody had made a careless mistake. The team’s advice was to test a model in the places where it will be used, because a good score where the model was trained isn’t enough."
          ]
        },
        {
          h:"Keep some examples hidden",
          body:[
            "Imagine a teacher who gives students ten questions with answers on Monday, and the same ten questions as an exam on Friday. A perfect result tells you little. Some students learned the subject, and others learned the answers.",
            "Models have the same problem, so people split their examples before training. The model learns from the **training data**. The **[[it-test-data|test data]]** stays hidden until the end. Only the second result tells you how the model may do in real life."
          ]
        },
        {
          h:"The test for our classifier",
          body:[
            "In Lesson 4, you trained a model with eight practice messages to a community center: four IT problems and four room requests. On those eight, it gets every answer right. Now here are ten new ones. (Above zero is IT, below zero is Rooms, and unknown words count 0.)",
            {
              table:[
                ["New message", "Total", "Result"],
                ["The printer screen is black", "+3", "IT ✓"],
                ["Please book the room for Monday", "−5", "Rooms ✓"],
                ["I need a new password", "+1", "IT ✓"],
                ["My laptop is not working", "+3", "IT ✓"],
                ["Can we change to a bigger room", "−5", "Rooms ✓"],
                ["The room is free on Friday", "−5", "Rooms ✓"],
                ["I forgot to cancel my booking", "−1", "Rooms ✓"],
                ["The printer in the art room is slow", "−1", "Rooms ✗ (it is IT)"],
                ["The wifi is down", "0", "Can’t say (it is IT)"],
                ["The laptop in the big room is black", "0", "Can’t say (it is IT)"]
              ]
            },
            "It got 7 right out of 10, so its **accuracy** is 70%. On the training messages it was 100%. The 70% is the figure to tell other people.",
            "The errors are useful. “Wifi” never appeared in training, so the model has nothing to say about it. And “room” was always a sign of a room request in the examples, so a printer *in* a room confuses it. More IT messages with the word “room” would help."
          ]
        },
        {
          h:"Overfitting: learning the answers by heart",
          body:[
            "Remember the small café from Lesson 4, which sells more soup when there are more evening classes. Our rule was 6 + 4 × classes. Here is a different model, which we’ll call *memory*. It says, “Find the old evening with the same number of classes and repeat its number.”",
            "On the five old evenings, memory is perfect: a miss of zero. Then come five new evenings.",
            {
              table:[
                ["Classes", "Really sold", "Rule says", "Memory says"],
                ["2", "15", "14", "14"],
                ["3", "17", "18", "19"],
                ["5", "25", "26", "29"],
                ["6", "30", "30", "31"],
                ["4", "24", "22", "22"]
              ]
            },
            "The rule misses by 1, 1, 1, 0 and 2: an average of 1.0. Memory misses by 1, 2, 4, 1 and 2: an average of 2.0.",
            {
              fig:"<svg viewBox=\"0 0 340 226\"><defs><marker id=\"t6f-u4-6\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><path class=\"d-ink\" d=\"M20 170 L325 170\" stroke-width=\"2\"/><text x=\"92\" y=\"24\" text-anchor=\"middle\">The 5 old evenings</text><text x=\"252\" y=\"24\" text-anchor=\"middle\">5 new evenings</text><rect class=\"d-rose\" x=\"34\" y=\"169.9\" width=\"52\" height=\"0.1\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"60\" y=\"161.9\" text-anchor=\"middle\">0</text><rect class=\"d-sage\" x=\"98\" y=\"115\" width=\"52\" height=\"55\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"124\" y=\"107\" text-anchor=\"middle\">1.0</text><rect class=\"d-rose\" x=\"194\" y=\"60\" width=\"52\" height=\"110\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"220\" y=\"52\" text-anchor=\"middle\">2.0</text><rect class=\"d-sage\" x=\"258\" y=\"115\" width=\"52\" height=\"55\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"284\" y=\"107\" text-anchor=\"middle\">1.0</text><text class=\"s\" x=\"60\" y=\"188\" text-anchor=\"middle\">memory</text><text class=\"s\" x=\"124\" y=\"188\" text-anchor=\"middle\">rule</text><text class=\"s\" x=\"220\" y=\"188\" text-anchor=\"middle\">memory</text><text class=\"s\" x=\"284\" y=\"188\" text-anchor=\"middle\">rule</text><text class=\"s\" x=\"170\" y=\"214\" text-anchor=\"middle\">Average miss, in bowls of soup</text></svg>",
              alt:"A bar chart of the average miss. On the five old evenings, memory misses by 0 and the rule by 1.0. On five new evenings, memory misses by 2.0 and the rule by 1.0.",
              cap:"Memory looked perfect on old evenings. The rule was better on new ones."
            },
            "On one old evening, 29 people bought soup when there were five classes. Perhaps it was cold. Memory learned that accident as if it were a law. This is **[[it-overfitting|overfitting]]**: a model fits its training examples so closely that it learns the accidents along with the pattern.",
            "The usual sign is a big gap: very good on the training data, much worse on new data. The cucumber farmer from Lesson 4 suspected the same thing when his model fell from 95% to 70%: too few photos for a model of that size."
          ]
        },
        {
          h:"Your turn 1: break it with wrong labels",
          body:[
            {h:"Your turn 1"},
            "Now be the villain. Somebody was tired and gave two of the eight training messages the wrong label: “I forgot my password” and “The laptop screen is black” were both marked **Rooms**. All the other labels are right.",
            {
              ol:[
                "Work out the new scores for *password*, *laptop* and *screen*.",
                "Then sort “I need a new password” again. (*New* isn’t in the list.)"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Word", "Before", "After", "Why"],
                ["password", "+1", "−1", "Its only message is now marked Rooms"],
                ["laptop", "+2", "0", "One IT message and one Rooms message"],
                ["screen", "+1", "−1", "Its only message is now marked Rooms"]
              ]
            },
            "“I need a new password” now scores −1, so it goes to Rooms. We ran the same ten test messages through the damaged model. It got 5 right, 4 wrong, and 1 without an answer. Two bad labels out of eight took it from 70% to 50%.",
            "The model gave no warning. It has no way to notice that a password isn’t a room. Only the test showed the damage."
          ]
        },
        {
          h:"Break it again: a clue that means nothing",
          body:[
            "This time every label is right. But all four IT messages come from the basement, and all four room requests are about the first floor.",
            {
              ex:"IT: Basement printer is not working\nIT: Basement laptop is slow\nIT: Basement password not working\nIT: Basement screen is black\n\nRooms: First floor room for Friday\nRooms: Cancel first floor room\nRooms: Bigger room on the first floor\nRooms: First floor booking for Monday",
              label:"Practice data: eight correct examples with a hidden problem"
            },
            "Count the scores. *Basement* gets +4, and *first* and *floor* get −4 each. The strongest words in the model are now the words for the two floors. *Printer* gets only +1.",
            "Test it on new messages with the same habit (IT in the basement, rooms on the first floor), and it gets 4 out of 4. Then the two floors change places:",
            {
              table:[
                ["New message", "Total", "Result"],
                ["First floor printer is slow", "−6", "Rooms ✗"],
                ["First floor password not working", "−5", "Rooms ✗"],
                ["Basement room for Friday", "0", "Can’t say"],
                ["Basement booking for Monday", "+2", "IT ✗"]
              ]
            },
            "It goes from 4 out of 4 to 0 out of 4. This is the X-ray story on one sheet of paper. The model used a **[[it-shortcut|shortcut]]**: a clue that worked in the training data for a reason that has nothing to do with the job.",
            {key:"A test only protects you if the test examples look like the real world, and not only like the training data."}
          ]
        },
        {
          h:"What “98% accurate” can hide",
          body:[
            "Suppose that the center gets 100 messages, and 2 of them are urgent. A lazy model that always says “not urgent” is right 98 times out of 100. It is 98% accurate, and it is useless.",
            "So ask about the two kinds of mistakes separately.",
            {
              table:[
                ["Mistake", "Example", "Who is harmed?"],
                ["**False alarm:** it says yes, and the truth is no", "A real email goes to the spam folder", "The person who misses an invitation"],
                ["**Miss:** it says no, and the truth is yes", "An urgent message waits until Monday", "The person who needed help"]
              ]
            },
            "You can usually have fewer of one kind if you accept more of the other. For a smoke alarm, people accept false alarms. For a spam filter, they prefer to see some spam. A person has to choose, because the numbers can’t say which mistake is worse."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**“Our AI is 97% accurate.”** Ask: on which examples, from where, and which mistakes are left?",
                "**A health app** may have been tested on people very different from you. Its result can be a reason to see a doctor, never a reason not to.",
                "**A face unlock that fails in winter hats** is meeting examples it never saw.",
                "**A tool you want to use at work** deserves your own small test. Working with AI shows how ({{testing-an-ai-tool}})."
              ]
            }
          ]
        },
        {
          h:"Common misconceptions",
          body:[
            {
              table:[
                ["Some people think", "More accurate"],
                ["100% on the training data is excellent", "It may be a sign of overfitting. Look at the test data"],
                ["High accuracy means it is safe to use", "Accuracy can hide a rare and serious mistake"],
                ["If all the labels are right, the model will be right", "Correct examples can still contain a misleading clue"],
                ["Once tested, always good", "The world changes. Tests must be repeated"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["it-test-data", "it-overfitting", "it-shortcut", "it-training-data"]}]}
      ],
      try:[
        {
          id:"t6u4-l5-x1",
          after:2,
          type:"mcq",
          q:"Why is 70% the honest figure for the message classifier, and not 100%?",
          options:[
            {t:"Because 100% is not possible for any model", why:"A model can reach 100%. This one did, but only on its training messages."},
            {t:"Because ten messages are always better than eight", why:"The number of messages isn’t the reason. What matters is that the ten were new."},
            {t:"Because the ten messages were new to the model", ok:true, why:"In real use, the model will also get messages it has never seen. Testing it with new ones comes closest to that."},
            {t:"Because the two unsure answers should count as right", why:"The two unsure answers don’t count as right, so the result is 7 out of 10."}
          ]
        },
        {
          id:"t6u4-l5-x2",
          after:2,
          type:"number",
          q:"A model sorts 40 new messages. It gets 30 right, 6 wrong, and can’t say for 4. What is its accuracy, if only right answers count?",
          answer:75,
          tol:0.5,
          unit:"%",
          why:"The model got 30 right out of 40. 30 ÷ 40 = 0.75, or **75%**.",
          wrongs:[
            {v:83, tol:0.6, why:"You divided 30 by 36 and left out the four unsure ones. They are part of the test."},
            {v:85, tol:0.5, why:"You counted the unsure answers as right: 34 ÷ 40."},
            {v:30, tol:0.5, why:"You gave the number of right answers. Divide it by 40."}
          ],
          hint2:"Right answers ÷ all messages."
        },
        {
          id:"t6u4-l5-x3",
          after:3,
          type:"sort",
          q:"Is this a sign of overfitting?",
          buckets:["Yes, a sign of overfitting", "No, something else"],
          items:[
            {t:"99% on training photos, 71% on new photos from the same shop", b:0, why:"When a model does much better on old examples than on new ones, it’s usually overfitting."},
            {t:"60% on training photos and 59% on new photos", b:1, why:"The model is weak on both kinds of photos, so it hasn’t learned enough."},
            {t:"It repeats one strange day’s sales as if they were normal", b:0, why:"The strange day was an accident, but the model learned it as a pattern."},
            {t:"It gives no answer when the power is off", b:1, why:"The model can’t answer without power. This has nothing to do with what it learned."},
            {t:"A perfect score on last year’s exam questions, a poor one on new questions", b:0, why:"The learner remembered last year’s answers but didn’t learn the subject."}
          ]
        },
        {
          id:"t6u4-l5-x4",
          after:6,
          type:"mcq",
          q:"A model recognizes wolves and dogs. In the training photos, every wolf stands in snow. What would you test first?",
          options:[
            {t:"Dogs on grass", why:"Dogs on grass look like the training photos, so this test tells you little."},
            {t:"More wolves in snow", why:"These photos show the same pattern as in training, so the model would probably pass."},
            {t:"The same photos, taken with a better camera", why:"The quality of the photos isn’t the suspicious clue here."},
            {t:"Dogs in snow and wolves without snow", ok:true, why:"The model may have learned to look for snow instead of wolves. If so, it will fail on these photos."}
          ]
        },
        {
          id:"t6u4-l5-x5",
          after:7,
          type:"match",
          q:"Match each situation with the mistake that is worse there, in most people’s opinion.",
          pairs:[
            ["A smoke alarm in a home", "A miss: there is a fire, and it stays silent", "A false alarm is annoying, but if the alarm misses a fire, people can die."],
            [
              "A spam filter for job applicants’ email",
              "A false alarm: a real message is hidden",
              "It’s worse to lose a job offer in the spam folder than to see one extra advertisement."
            ],
            [
              "A tool that stops people at a shop door as thieves",
              "A false alarm: an innocent person is accused",
              "It does serious harm to an innocent person to be accused in public."
            ]
          ]
        },
        {
          id:"t6u4-l5-x6",
          after:1,
          type:"order",
          q:"Put the steps of an honest test of a model in order.",
          items:[
            {t:"Set some labeled examples aside", why:"You have to do this before training, or the model may see the test examples."},
            {t:"Train the model on the other examples", why:"The model trains only on the other examples, and the test examples stay hidden."},
            {t:"Let the model answer the hidden examples", why:"The model has never seen these examples before, so its answers show what it can do."},
            {t:"Count right answers, false alarms and misses", why:"Count each kind of mistake, because accuracy alone can hide the important one."},
            {t:"Test again in the place where it will be used", why:"The result can change in a new place. John Zech’s team found this when they tried an X-ray model at a new hospital."}
          ]
        },
        {
          id:"t6u4-l5-x7",
          after:6,
          type:"explain",
          q:"Use the message example to explain how a model can be wrong even when every training label is right.",
          size:"3–5 sentences",
          model:"In our second experiment, all the labels were correct. But every IT message came from the basement, and every room request was about the first floor. The model counts words, so the words for the two floors got the biggest scores. When a printer on the first floor was slow, the model said “Rooms.” It had learned a clue that worked only by accident. We could fix it with examples of both kinds from every floor.",
          points:[
            "Says that the labels were right",
            "Names the misleading clue (the floors)",
            "Explains why the model used it",
            "Suggests better examples or a better test"
          ]
        }
      ],
      apply:{
        intro:"Take the paper classifier you made in Lesson 4. If you don’t have it, use the eight messages from that lesson and their scores.",
        tasks:[
          {
            t:"Test it, then break it",
            how:[
              "Write six new messages, three for each group. Write the right answer first.",
              "Sort them with your scores, and count: right, wrong, can’t say.",
              "Change the labels of two training messages, count again, and repeat the test.",
              "Write one sentence about what broke and why.",
              "Write one training example that would help the most."
            ],
            write:"First test: … right, … wrong, … can’t say. Labels I changed… Second test… What broke, and why… The example I would add…"
          }
        ],
        proof:"Two test results, before and after the damage, with an explanation."
      },
      read:[
        {
          book:"ics",
          where:"Section 8.6 “Data Management for Shallow and Deep Learning Applications,” under “Evaluating Analytics”",
          note:"How organizations decide whether a model is good enough."
        }
      ],
      sources:[
        {
          t:"Zech and others (2018), Variable generalization performance of a deep learning model to detect pneumonia in chest radiographs, PLOS Medicine 15(11)",
          url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6219764"
        },
        {
          t:"Google Cloud blog (August 31, 2016), How a Japanese cucumber farmer is using deep learning and TensorFlow",
          url:"https://cloud.google.com/blog/products/ai-machine-learning/how-a-japanese-cucumber-farmer-is-using-deep-learning-and-tensorflow"
        },
        {t:"NIST (2023), The Language of Trustworthy AI: An In-Depth Glossary of Terms", url:"https://airc.nist.gov/glossary/"}
      ]
    },
    {
      id:"t6u4-l6",
      title:"Neural networks without the math",
      minutes:65,
      hook:{
        q:"In July 1958, the US Navy showed reporters a computer program that taught itself something after 50 tries. What had it learned?",
        options:[
          "To play chess",
          "To translate Russian into English",
          "To tell whether a card was marked on the left or on the right",
          "To recognize the faces of the officers"
        ],
        answer:2,
        reveal:"**Left or right.** It sounds tiny, but nobody had written the rule. The program, called the perceptron, changed its own numbers whenever it was wrong. Today’s chatbots and photo apps are built from the same idea, repeated a huge number of times. In this lesson you train one yourself."
      },
      goals:[
        "Describe what one artificial neuron does, with an everyday example",
        "Train a tiny neuron by hand from its mistakes",
        "Explain why networks need layers",
        "Say what the word “neural” does and doesn’t tell you"
      ],
      learn:[
        {
          h:"The machine that learned left from right",
          body:[
            {
              lead:"Frank Rosenblatt was a psychologist at the Cornell Aeronautical Laboratory in the United States. In July 1958, his idea was shown to the press on an IBM computer that weighed five tons."
            },
            "The computer was given punched cards. Some were marked on the left side and some on the right. After 50 tries, it could tell the two kinds apart, and nobody had told it how.",
            "The claims were enormous. The New York Times wrote about a navy device that “learns by doing.” Rosenblatt himself called it the first machine able to have an original idea. Then came the disappointment. In 1969, two well-known scientists, Marvin Minsky and Seymour Papert, published a book about what this simple machine could never learn. Interest and money moved away for years.",
            "Both sides were partly right. You are going to see what a perceptron can do, what it can’t do, and what changed."
          ]
        },
        {
          h:"One neuron: a weighted vote",
          body:[
            "Imagine that you are planning a garden party. Should you move it indoors? You ask three questions, and each answer is 1 for yes and 0 for no. But the questions aren’t equally important, so each one has a **[[it-weight|weight]]**.",
            {table:[["Question", "Weight"], ["Is rain likely?", "3"], ["Is it windy?", "1"], ["Are there many small children?", "2"]]},
            "Add the weights of all the yes answers. If the total is above 3, the party moves indoors. Rain alone makes 3, so you stay outside and bring umbrellas. Rain and small children make 5, so you go in. Wind and children make 3, so you stay out.",
            {
              fig:"<svg viewBox=\"0 0 340 226\"><defs><marker id=\"t6f-u4-7\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><circle class=\"d-gold\" cx=\"46\" cy=\"42\" r=\"28\" stroke-width=\"2\"/><text x=\"46\" y=\"42\" text-anchor=\"middle\">rain</text><text class=\"s\" x=\"46\" y=\"57\" text-anchor=\"middle\">1</text><circle class=\"d-gold\" cx=\"46\" cy=\"112\" r=\"28\" stroke-width=\"2\"/><text x=\"46\" y=\"112\" text-anchor=\"middle\">wind</text><text class=\"s\" x=\"46\" y=\"127\" text-anchor=\"middle\">0</text><circle class=\"d-gold\" cx=\"46\" cy=\"182\" r=\"28\" stroke-width=\"2\"/><text x=\"46\" y=\"182\" text-anchor=\"middle\">kids</text><text class=\"s\" x=\"46\" y=\"197\" text-anchor=\"middle\">1</text><path class=\"d-ink\" d=\"M76 48 L156 96\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-7)\"/><path class=\"d-ink\" d=\"M76 112 L154 112\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-7)\"/><path class=\"d-ink\" d=\"M76 176 L156 128\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-7)\"/><text x=\"124\" y=\"62\" text-anchor=\"middle\">× 3</text><text x=\"112\" y=\"104\" text-anchor=\"middle\">× 1</text><text x=\"124\" y=\"172\" text-anchor=\"middle\">× 2</text><circle class=\"d-lup\" cx=\"192\" cy=\"112\" r=\"36\" stroke-width=\"2\"/><text x=\"192\" y=\"112\" text-anchor=\"middle\">add</text><text class=\"s\" x=\"192\" y=\"127\" text-anchor=\"middle\">= 5</text><path class=\"d-ink\" d=\"M230 112 L252 112\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-7)\"/><rect class=\"d-sage\" x=\"256\" y=\"88\" width=\"78\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"295\" y=\"109\" text-anchor=\"middle\">above 3?</text><text class=\"s\" x=\"295\" y=\"126\" text-anchor=\"middle\">yes: indoors</text></svg>",
              alt:"One artificial neuron. Three inputs, rain 1, wind 0 and kids 1, are multiplied by the weights 3, 1 and 2. The sum is 5. Because 5 is above 3, the output is yes, move indoors.",
              cap:"3 × 1 + 1 × 0 + 2 × 1 = 5"
            },
            "That is one artificial **neuron**: multiply each input by its weight, add, and compare with a limit. You met something very similar in Lesson 4, where every word had a score. The new question is where the weights come from."
          ]
        },
        {
          h:"Learning from mistakes",
          body:[
            "Rosenblatt’s answer was: start with any weights, and correct them after each mistake. Here is a smaller version of his cards. A card has four squares, A, B, C and D. A and B are on the left, and C and D are on the right.",
            {
              ex:"1. Add the weights of the marked squares.\n2. Above 0, say “right.” Otherwise, say “left.”\n3. If the answer is correct, change nothing.\n4. If you said “left” and the card was right, add 1 to every marked square’s weight.\n5. If you said “right” and the card was left, take 1 away from every marked square’s weight.",
              label:"The learning rule"
            },
            "Our starting weights are bad on purpose: A = 1, B = 0, C = −1, D = 0.",
            {table:[["Card", "Total", "It says", "Truth"], ["1: square A", "1", "right", "left ✗"], ["2: square D", "0", "left", "right ✗"]]},
            "After card 1, A goes from 1 to 0. After card 2, D goes from 0 to 1. The weights are now A = 0, B = 0, C = −1, D = 1."
          ]
        },
        {
          h:"Your turn 1: train it",
          body:[
            {h:"Your turn 1"},
            "Continue from A = 0, B = 0, C = −1, D = 1. For each card, find the total, the answer, and the new weights.",
            {
              list:[
                "Card 3: square C is marked. The truth is right.",
                "Card 4: squares A and B are marked. The truth is left.",
                "Card 5: square C is marked. The truth is right."
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Card", "Total", "It says", "Weights after"],
                ["3: C", "−1", "left ✗", "0, 0, 0, 1"],
                ["4: A and B", "0", "left ✓", "no change"],
                ["5: C", "0", "left ✗", "0, 0, 1, 1"]
              ]
            },
            "Now look at the weights: A = 0, B = 0, C = 1, D = 1. Marks on the right count, and marks on the left don’t. The next cards (B; C and D; A) are all correct, and so is every card in a second round.",
            "It made four mistakes in total, and each one moved a weight by 1. Nobody told it that C and D were on the right. The rule about the cards now exists only as four numbers.",
            {key:"In a neural network, learning means changing the weights a little after each mistake."}
          ]
        },
        {
          h:"What one neuron can’t do",
          body:[
            "Many homes have a light on the stairs with two switches, one at the bottom and one at the top. In this example, the light is on when exactly one switch is up. If both are up or both are down, it is off.",
            "Can one neuron learn this? With no switch up, the total is 0 and the light is off, so the limit is 0 or more. The first switch alone must bring the total above the limit. So must the second one alone. Then both together give an even bigger total, so the light would be on. But it has to be off. There are no weights that work. This was the kind of problem in Minsky and Papert’s book.",
            "The answer is a small team. Let two neurons look at the switches, and let a third one look at *their* answers.",
            {
              fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t6f-u4-8\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"40\" y=\"8\" width=\"110\" height=\"34\" rx=\"9\" stroke-width=\"2\"/><text x=\"95\" y=\"30\" text-anchor=\"middle\">switch 1</text><rect class=\"d-gold\" x=\"190\" y=\"8\" width=\"110\" height=\"34\" rx=\"9\" stroke-width=\"2\"/><text x=\"245\" y=\"30\" text-anchor=\"middle\">switch 2</text><path class=\"d-ink\" d=\"M88 44 L78 84\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-8)\"/><path class=\"d-ink\" d=\"M110 44 L236 84\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-8)\"/><path class=\"d-ink\" d=\"M230 44 L104 84\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-8)\"/><path class=\"d-ink\" d=\"M252 44 L262 84\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-8)\"/><rect class=\"d-lup\" x=\"22\" y=\"88\" width=\"130\" height=\"50\" rx=\"9\" stroke-width=\"2\"/><text x=\"87\" y=\"110\" text-anchor=\"middle\">“At least one”</text><text class=\"s\" x=\"87\" y=\"127\" text-anchor=\"middle\">adds up to 1 or more</text><rect class=\"d-lup\" x=\"188\" y=\"88\" width=\"130\" height=\"50\" rx=\"9\" stroke-width=\"2\"/><text x=\"253\" y=\"110\" text-anchor=\"middle\">“Both”</text><text class=\"s\" x=\"253\" y=\"127\" text-anchor=\"middle\">adds up to 2</text><path class=\"d-ink\" d=\"M88 140 L140 186\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-8)\"/><path class=\"d-ink\" d=\"M252 140 L200 186\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-8)\"/><text x=\"92\" y=\"172\" text-anchor=\"middle\">× 1</text><text x=\"250\" y=\"172\" text-anchor=\"middle\">× −2</text><rect class=\"d-sage\" x=\"105\" y=\"190\" width=\"130\" height=\"50\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"212\" text-anchor=\"middle\">Light</text><text class=\"s\" x=\"170\" y=\"229\" text-anchor=\"middle\">on if above 0</text><text class=\"s\" x=\"170\" y=\"268\" text-anchor=\"middle\">None up: 0 − 0 = 0, off</text><text class=\"s\" x=\"170\" y=\"287\" text-anchor=\"middle\">One up: 1 − 0 = 1, on</text><text class=\"s\" x=\"170\" y=\"306\" text-anchor=\"middle\">Both up: 1 − 2 = −1, off</text></svg>",
              alt:"A network with two layers. Two switches feed two neurons. The first neuron says yes if at least one switch is up. The second says yes if both are up. A third neuron adds the first answer and takes away two times the second answer. With no switch up the total is 0 and the light is off. With one up it is 1 and the light is on. With both up it is minus 1 and the light is off.",
              cap:"The middle neurons ask simple questions. The last one combines the answers."
            },
            "Neurons in the middle form a **layer**. With enough of them, a network can learn very complicated patterns. A program with many layers does what people call **deep learning**. “Deep” only means “many layers.”"
          ]
        },
        {
          h:"From four weights to billions",
          body:[
            "Layers were known for a long time. The hard question was how to train them: if the last answer is wrong, which of the thousands of weights is to blame?",
            "Picture a huge sound desk with one knob for each weight. You measure how bad the answer is. For every knob, you work out whether a small turn would make the answer a bit better or a bit worse. Then you turn them all slightly in the better direction, and take the next example. The calculation starts at the wrong answer and works backward through the layers, so it is called **backpropagation**. It gives the direction for all the knobs in one pass.",
            "In 2012, the idea had enough examples and enough computing power. A network by Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton learned from 1.2 million ImageNet pictures. It had 60 million weights. The test allowed five guesses for each picture. Their competition entry, which combined several such networks, missed the right answer 15.3% of the time. The next best missed 26.2%. After that, most picture-recognition research moved to neural networks.",
            "Today’s large language models have billions of weights. Companies often call them **parameters**."
          ]
        },
        {
          h:"What the middle layers learn",
          body:[
            "Nobody tells a middle neuron what to look for. In networks that recognize pictures, researchers have looked inside and found a rough order. The first layers react to edges and colors. Later ones react to textures and shapes, and the last ones to things like wheels or eyes.",
            "But a weight is only a number. If you ask why a network refused a photo, there is no sentence inside it to read. This is why people call these models hard to explain. It is also why testing (Lesson 5) matters so much: if you can’t read the reasons, you must check the results.",
            "And the brain? The first ideas came from nerve cells, and the name stayed. A real brain cell is far more complex than “multiply, add, compare.” An aircraft also has wings, but it isn’t a bird."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["In daily life", "What the network turns into what"],
                ["Unlocking a phone with your face", "A picture into “same person” or “not”"],
                ["Live subtitles", "Sound into words"],
                ["Translation apps", "A sentence into another language"],
                ["Photo search for “beach”", "Pictures into likely subjects"]
              ]
            },
            "You will also meet the word “parameters” in the news. More parameters means more numbers to learn, and usually higher costs. It doesn’t tell you whether the model is right for your job."
          ]
        },
        {
          h:"Common misconceptions",
          body:[
            {
              table:[
                ["Some people think", "More accurate"],
                ["A neural network works like a brain", "It borrowed a simple idea and a name from the brain"],
                ["Programmers set the weights", "Programmers design the layers. Training sets the weights"],
                ["The network knows when it is wrong", "During training, labels show the mistakes. Later, nothing does"],
                ["Neural networks were invented recently", "The perceptron was shown in 1958. Data and computing power came later"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["it-neural-network", "it-weight", "it-parameter"]}]}
      ],
      try:[
        {
          id:"t6u4-l6-x1",
          after:1,
          type:"number",
          q:"To decide whether to move a garden party indoors, you add a weight for each “yes”: rain 3, wind 1, many small children 2. Above 3, the party moves. Rain is likely and it is windy, but there are no small children. What is the total?",
          answer:4,
          tol:0.1,
          unit:"",
          why:"3 × 1 + 1 × 1 + 2 × 0 = **4**. That is above 3, so the party moves indoors.",
          wrongs:[
            {v:3, tol:0.1, why:"You counted only the rain. It’s windy too, and wind has weight 1."},
            {v:6, tol:0.1, why:"You added all three weights. There are no small children, so that weight adds 0."},
            {v:2, tol:0.1, why:"You counted how many answers are yes. Add their weights instead."}
          ],
          hint2:"Only the yes answers add their weight."
        },
        {
          id:"t6u4-l6-x2",
          after:2,
          type:"mcq",
          q:"A neuron says “left,” but the card is marked on the right, on square D. According to the learning rule, what happens?",
          options:[
            {t:"All the weights go back to the start", why:"The rule changes the weights only a little each time. Otherwise the neuron would forget everything."},
            {t:"Nothing changes until the end of the round", why:"This rule corrects the weights after each wrong card, not at the end of the round."},
            {t:"The weights of the unmarked squares go down", why:"The rule changes only the marked squares."},
            {t:"The weight of the marked square goes up by 1", ok:true, why:"The answer should have been “right.” With a higher weight, the square will pull the total toward “right” next time."}
          ]
        },
        {
          id:"t6u4-l6-x3",
          after:6,
          type:"order",
          q:"How does a network learn from one example? Put the steps in order.",
          items:[
            {t:"The example goes through the layers and an answer comes out", why:"The network has to try first, before anything can be corrected."},
            {t:"The answer is compared with the label", why:"Comparing the answer with the label shows how big the mistake is."},
            {t:"Working backward, find which way each weight should move", why:"This step is called backpropagation."},
            {t:"Move every weight a little in the better direction", why:"The steps are small so that the network keeps what it already learned."},
            {t:"Take the next example", why:"The network repeats these steps millions of times or more."}
          ]
        },
        {
          id:"t6u4-l6-x4",
          after:5,
          type:"match",
          q:"In the stairs example, match each neuron with its job.",
          pairs:[
            ["First middle neuron", "Is at least one switch up?", "This neuron needs a total of 1 or more, so one switch is enough."],
            ["Second middle neuron", "Are both switches up?", "This neuron needs a total of 2, so both switches have to be up."],
            ["Last neuron", "Is the first answer yes and the second no?", "When both switches are up, the second answer takes away double, so the light stays off."]
          ]
        },
        {
          id:"t6u4-l6-x5",
          after:8,
          type:"sort",
          q:"In a neural network, is this set by people, or found by training?",
          buckets:["Set by people", "Found by training"],
          items:[
            {t:"How many layers the network has", b:0, why:"People choose the number of layers when they design the network."},
            {t:"The value of each weight", b:1, why:"Training changes the weights after each mistake."},
            {t:"Which examples are used", b:0, why:"People collect and choose the data."},
            {t:"That an early neuron reacts to edges", b:1, why:"Nobody gives the neuron this job. It appears during training."},
            {t:"Which label counts as correct", b:0, why:"The labels come from people or from the text itself."}
          ]
        },
        {
          id:"t6u4-l6-x6",
          after:5,
          type:"mcq",
          q:"Why did networks need more than one layer?",
          options:[
            {t:"One layer is much too slow, even for a modern computer", why:"One layer is very fast. The problem is that it can’t learn every pattern."},
            {t:"Some patterns can’t be made with one weighted sum", ok:true, why:"With only one weighted sum, a network can’t learn some patterns. A stair light that is on when exactly one of its two switches is up is a famous small example."},
            {t:"Each layer stores the examples of one year", why:"Layers don’t store examples by date. They hold weights."},
            {t:"The brain has layers, so the law requires them", why:"No law says so. Layers are used because they work."}
          ]
        },
        {
          id:"t6u4-l6-x7",
          after:4,
          type:"explain",
          q:"Explain to a 12-year-old how the neuron learned left from right.",
          size:"3–5 sentences",
          model:"Think of four squares on a card, and give each square a number. The machine adds the numbers of the squares that are marked. If the total is above zero, it says “right.” At first the numbers are silly, so it makes mistakes. After each mistake, it changes the numbers of the marked squares by one, in the direction that would have helped. After a few cards, the squares on the right have ones, the squares on the left have zeros, and the answers are correct.",
          points:[
            "Uses numbers or weights for the squares",
            "Says that the machine changes them after a mistake",
            "Says that the changes are small",
            "Doesn’t say that a person wrote the final rule"
          ]
        }
      ],
      apply:{
        intro:"Build a neuron for a small decision of your own, such as “Should I cook tonight?” or “Should I take the bicycle?”",
        tasks:[
          {
            t:"Your own weighted vote",
            how:[
              "Write three yes-or-no questions that matter for the decision.",
              "Give each one a weight from −3 to 3. A minus pulls toward no.",
              "Choose a limit.",
              "Test it on four real days that you remember. How often does it agree with what you did?",
              "If it was wrong on a day, change one weight by 1 and test all four days again."
            ],
            write:"My decision… Questions and weights… Limit… Day 1: total… answer… really… (four days) … The weight I changed, and why…"
          }
        ],
        proof:"Three weights, a limit, and a test on four days with at least one correction or a reason for none."
      },
      read:[
        {
          book:"ics",
          where:"Section 4.3 “Parallel Programming Models,” the Industry Spotlight “Artificial Neural Networks”",
          note:"A short box on why training needs many calculations at the same time."
        }
      ],
      sources:[
        {t:"Cornell Chronicle, Professor’s perceptron paved the way for AI – 60 years too soon", url:"https://news.cornell.edu/node/313946"},
        {
          t:"Krizhevsky, Sutskever & Hinton (2012), ImageNet Classification with Deep Convolutional Neural Networks",
          url:"https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html"
        },
        {t:"Zeiler & Fergus (2013), Visualizing and Understanding Convolutional Networks", url:"https://arxiv.org/abs/1311.2901"},
        {t:"NIST (2023), The Language of Trustworthy AI: An In-Depth Glossary of Terms", url:"https://airc.nist.gov/glossary/"}
      ]
    },
    {
      id:"t6u4-l7",
      title:"Words as numbers: tokens and embeddings",
      minutes:65,
      hook:{
        q:"The same text, in two languages, is sent to a chatbot. How different can the number of pieces be that the model has to read?",
        options:[
          "They are always equal: the meaning is the same",
          "Up to about twice as many",
          "Up to about 5 times as many",
          "Up to about 15 times as many"
        ],
        answer:3,
        reveal:"**Up to about 15 times as many, in some cases.** A 2023 study compared 17 ways of cutting text into pieces. More pieces can mean a higher price, a slower answer and less room for your document. The reason is in the first step of every language model: words must become numbers. You will do both steps by hand."
      },
      goals:[
        "Explain what a token is, and cut a new word into tokens",
        "Say how tokens affect price, length and some strange mistakes",
        "Build a tiny embedding by counting neighbors, and compare words with it",
        "Describe one benefit and one risk of turning words into numbers"
      ],
      learn:[
        {
          h:"The same sentence, fifteen times longer",
          body:[
            {
              lead:"In 2023, Aleksandar Petrov and colleagues at the University of Oxford took the same texts in many languages and counted how many pieces a language model would have to read."
            },
            "In some cases, one language needed up to 15 times as many pieces as another. The meaning was the same. The difference came from the tool that cuts the text, and that tool had learned mostly from languages with a lot of text on the web.",
            "The authors list the results for ordinary people: a higher price where companies charge by the piece, slower answers, and less space for the user’s text. A decision about cutting words had become a question of fairness.",
            "To see how that happens, start at the beginning. A neural network can only add and multiply. So how do you put a word into it?"
          ]
        },
        {
          h:"Step 1: cut the text into tokens",
          body:[
            "You could give every word its own number. But then “rebooking,” a new name or a spelling mistake would have no number. You could give every letter a number instead. Then nothing is unknown, but every text becomes very long.",
            "Most language models use something between the two. A **[[it-token|token]]** is a piece of text from a fixed list: often a whole short word, sometimes part of a word, and sometimes one letter or sign.",
            "Where does the list come from? One common method counts pairs. We ran it on six words that a booking system might use. The practice numbers show how often each word appeared.",
            {ex:"book 6 · booking 5 · booked 3 · room 6 · rooms 4 · opening 3", label:"Practice data: our tiny text"},
            "Start with single letters. Find the pair of neighbors that appears most often, and join it. Then do it again.",
            {
              table:[
                ["Step", "Most common pair", "How often", "New piece"],
                ["1", "o + o", "24", "oo"],
                ["2", "b + oo", "14", "boo"],
                ["3", "boo + k", "14", "book"],
                ["4", "r + oo", "10", "roo"],
                ["5", "roo + m", "10", "room"],
                ["6", "i + n", "8", "in"],
                ["7", "in + g", "8", "ing"],
                ["8", "book + ing", "5", "booking"]
              ]
            },
            "Check step 1: every word except “opening” contains one “oo,” and 6 + 5 + 3 + 6 + 4 = 24. (When two pairs are equal, the script takes the first one it found.) Nobody told the program that “book” is a word or that “ing” is an ending. They appeared because they are frequent."
          ]
        },
        {
          h:"Your turn 1: cut a new word",
          body:[
            {h:"Your turn 1"},
            "The list now contains the pieces *oo, boo, book, roo, room, in, ing* and *booking*, and all the single letters. Cut these three words into the largest pieces you can. The program never saw them in the text.",
            {ol:["bookings", "rebooking", "cooking"]}
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Word", "Pieces", "Number of tokens"],
                ["bookings", "booking + s", "2"],
                ["rebooking", "r + e + booking", "3"],
                ["cooking", "c + oo + k + ing", "4"]
              ]
            },
            "Nothing is ever unknown: in the worst case, the word falls into letters. But look at “cooking.” It isn’t longer than “booking,” and it needs four pieces, because this text was about bookings. A language that was rare in the training text has the same problem. Its words fall into many small pieces.",
            "After cutting, each piece is replaced by its number in the list. So most models never receive the separate letters. That explains a famous kind of mistake. Ask how many times a letter appears in a word, and a model may get it wrong, because it received two or three numbers and not a row of letters."
          ]
        },
        {
          h:"Why tokens matter to you",
          body:[
            {
              list:[
                "**Price.** Many AI services for companies charge by the token, for what goes in and what comes out.",
                "**Space.** A model can look at a limited number of tokens at one time. This limit is the **[[it-context-window|context window]]**. If a chat or a document is longer, something has to be left out or shortened.",
                "**Language.** The same document may cost more, or fill the window sooner, in some languages.",
                "**Spelling and rhyme.** Tasks about letters are harder for a model than tasks about meaning."
              ]
            },
            "As a rough guide for English, OpenAI’s help page says that 100 tokens are about 75 words. Other companies cut text differently, and so do other languages, so test it with your own text."
          ]
        },
        {
          h:"Step 2: give each token a place",
          body:[
            "A list number, such as 5,012, says nothing about meaning. “Tea” may be 5,012 and “tent” 5,013, and they have nothing in common. The model needs numbers that show how words are *used*.",
            "The idea is old and simple: you can tell a lot about a word from its neighbors. Here are twelve short sentences.",
            {
              ex:"I drink hot tea with milk\nHot coffee with milk please\nDrink hot coffee in the café\nTea or coffee with milk\nA hot drink of tea\nCoffee with a hot drink lid\nType your password on the screen\nA new password for my laptop\nType a new password\nThe laptop screen is new\nType on the laptop screen\nA laptop needs a new password",
              label:"Practice data: twelve sentences"
            },
            "For each of four words, count the sentences that also contain *hot, drink, milk, screen, type* or *new*.",
            {
              table:[
                ["Word", "hot", "drink", "milk"],
                ["tea", "2", "2", "2"],
                ["coffee", "3", "2", "2"],
                ["password", "0", "0", "0"],
                ["laptop", "0", "0", "0"]
              ]
            },
            {
              table:[
                ["Word", "screen", "type", "new"],
                ["tea", "0", "0", "0"],
                ["coffee", "0", "0", "0"],
                ["password", "1", "2", "3"],
                ["laptop", "2", "1", "3"]
              ]
            },
            "Put the two tables together, and each word has a list of six numbers. For tea it is 2, 2, 2, 0, 0, 0. That list works like an address for the word. An address of this kind is called an **[[it-embedding|embedding]]**."
          ]
        },
        {
          h:"Your turn 2: which words are close?",
          body:[
            {h:"Your turn 2"},
            "To compare two words, find the difference in each of the six columns and add the differences. A small total means close. Do it for these pairs:",
            {ol:["tea and coffee", "password and laptop", "tea and password"]}
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              table:[
                ["Pair", "Differences", "Total"],
                ["tea, coffee", "1 + 0 + 0 + 0 + 0 + 0", "1 (very close)"],
                ["password, laptop", "0 + 0 + 0 + 1 + 1 + 0", "2 (close)"],
                ["tea, password", "2 + 2 + 2 + 1 + 2 + 3", "12 (far)"]
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 236\"><defs><marker id=\"t6f-u4-9\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-panel\" x=\"10\" y=\"10\" width=\"320\" height=\"190\" rx=\"12\" stroke-width=\"2\"/><circle class=\"d-gold\" cx=\"66\" cy=\"62\" r=\"7\" stroke-width=\"2\"/><text x=\"78\" y=\"67\" text-anchor=\"start\">tea</text><circle class=\"d-gold\" cx=\"84\" cy=\"92\" r=\"7\" stroke-width=\"2\"/><text x=\"96\" y=\"97\" text-anchor=\"start\">coffee</text><circle class=\"d-lup\" cx=\"230\" cy=\"140\" r=\"7\" stroke-width=\"2\"/><text x=\"218\" y=\"145\" text-anchor=\"end\">password</text><circle class=\"d-lup\" cx=\"256\" cy=\"166\" r=\"7\" stroke-width=\"2\"/><text x=\"244\" y=\"171\" text-anchor=\"end\">laptop</text><path class=\"d-soft\" d=\"M96 100 L216 134\" stroke-width=\"2\" stroke-dasharray=\"5 4\" fill=\"none\"/><text class=\"s\" x=\"176\" y=\"106\" text-anchor=\"start\">far: 12</text><text class=\"s\" x=\"150\" y=\"72\" text-anchor=\"start\">close: 1</text><text class=\"s\" x=\"268\" y=\"144\" text-anchor=\"start\">close: 2</text><text class=\"s\" x=\"170\" y=\"222\" text-anchor=\"middle\">Similar neighbors, similar places</text></svg>",
              alt:"A map of four words. Tea and coffee are close together in one corner. Password and laptop are close together in the opposite corner. The distance between the two pairs is large.",
              cap:"A sketch of the idea. Real maps have hundreds or thousands of directions."
            },
            "Nobody told the program that tea is a drink. The counts put it next to coffee."
          ]
        },
        {
          h:"How real models do it",
          body:[
            "In 2013, Tomas Mikolov and colleagues at Google showed a fast way to learn such addresses from billions of words. A network guesses neighbors, and its weights become the numbers. Modern models use hundreds or thousands of numbers for each token.",
            "Language models add one more step. In “I will **book** a room” and “I read a **book**,” the token is the same. As the text passes through the layers, the numbers for “book” change to fit the words around it. By the end, the two are in different places.",
            "This is useful far beyond chatbots. **Search by meaning** turns your question and every document into addresses, and returns the closest documents. So “I can’t sign in” can find a page called “Resetting your password,” although they share almost no words."
          ]
        },
        {
          h:"What else gets into the numbers",
          body:[
            "The addresses come from what people wrote, so they also contain what people assumed. In 2017, Aylin Caliskan, Joanna Bryson and Arvind Narayanan published a study in *Science*. They looked at word embeddings made from a very large collection of web text. The distances matched associations that psychologists had measured in people. Some were harmless: flowers were close to pleasant words, and insects weren’t. Others were not. Women’s names were closer to words for the family, and men’s names were closer to words for careers. The distances for jobs also followed the real numbers of women and men in those jobs.",
            "Nobody programmed this. It came with the text, like the shortcut in Lesson 5. If a company uses embeddings to match people with jobs, it has to test for exactly this kind of closeness."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["You notice", "What is behind it"],
                ["A search finds the right page with different words", "Embeddings: the two texts are close"],
                ["“You may also like…”", "Products and films can have addresses too"],
                ["A long chat “forgets” the beginning", "The first tokens are outside the context window"],
                ["A chatbot counts letters badly", "It works with tokens, not letters"]
              ]
            }
          ]
        },
        {
          h:"Common misconceptions",
          body:[
            {
              table:[
                ["Some people think", "More accurate"],
                ["A token is a word", "It may be a word, part of a word, or a single sign"],
                ["Close words mean the same thing", "They are used in similar places. “Hot” and “cold” can be close too"],
                ["The numbers are a dictionary", "No definition is stored, only patterns of use"],
                ["Numbers are neutral", "They carry the habits and prejudices of the text"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["it-token", "it-context-window", "it-embedding"]}]}
      ],
      try:[
        {
          id:"t6u4-l7-x1",
          after:1,
          type:"mcq",
          q:"A model’s list of word pieces has *play, er, s*, *ing* and all single letters. How is the new word “players” cut?",
          options:[
            {t:"It can’t be cut, because it is new", why:"The model can always cut new words into pieces, if necessary into letters."},
            {t:"play + er + s", ok:true, why:"The model uses the largest pieces in its list, and here they are *play*, *er* and *s*."},
            {t:"p + l + a + y + e + r + s", why:"The model uses single letters only as the last choice. There are larger pieces in the list."},
            {t:"play + ers", why:"“ers” isn’t in this list."}
          ]
        },
        {
          id:"t6u4-l7-x2",
          after:3,
          type:"number",
          q:"A service charges by the token. The same text has 400 tokens in one language and 1,400 in another. How many times as much does the second one cost?",
          answer:3.5,
          tol:0.05,
          unit:"times",
          why:"1,400 ÷ 400 = **3.5** times as much, for the same meaning.",
          wrongs:[
            {v:1000, tol:1, why:"You found the difference in tokens. “How many times” needs a division."},
            {v:0.29, tol:0.02, why:"You divided 400 by 1,400. Turn the division around."},
            {v:2.5, tol:0.05, why:"You found how much *more* it costs: 3.5 − 1. The question asks how many times as much."}
          ],
          hint2:"Divide the larger number by the smaller one."
        },
        {
          id:"t6u4-l7-x3",
          after:7,
          type:"number",
          q:"We count how often words appear near “soup” and “stew.” Soup: hot 4, bowl 3, wheel 0. Stew: hot 3, bowl 3, wheel 0. What is the total difference between the counts?",
          answer:1,
          tol:0.05,
          unit:"",
          why:"4 − 3 = 1, 3 − 3 = 0, 0 − 0 = 0. The total is **1**, so the words are close.",
          wrongs:[
            {v:13, tol:0.1, why:"You added all the counts. Find the difference in each column first."},
            {v:0, tol:0.05, why:"The words aren’t the same in every column. Look at “hot”: 4 and 3."}
          ],
          hint2:"Go column by column."
        },
        {
          id:"t6u4-l7-x4",
          after:4,
          type:"match",
          q:"These are problems that language models can have. Match each one with its cause.",
          pairs:[
            ["The model says “strawberry” has two r’s", "It receives pieces, not letters", "The model gets the word as a few numbers, so it doesn’t see the letters."],
            [
              "The end of a long report is ignored",
              "The text is longer than the context window",
              "The model can’t use any text that’s outside its context window."
            ],
            [
              "The same document costs more in one language",
              "That language is cut into smaller pieces",
              "The list of pieces was made mostly from other languages, so this one gets cut into more pieces."
            ]
          ]
        },
        {
          id:"t6u4-l7-x5",
          after:5,
          type:"sort",
          q:"An embedding puts words that are used in similar ways close together. Which of these words would probably be close to “doctor”?",
          buckets:["Probably close to “doctor”", "Probably far from “doctor”"],
          items:[
            {t:"nurse", b:0, why:"“Nurse” has the same neighbors as “doctor”: hospital, patient, clinic."},
            {t:"guitar", b:1, why:"“Guitar” has neighbors such as play, song and string."},
            {t:"surgeon", b:0, why:"People use “surgeon” in almost the same sentences as “doctor.”"},
            {t:"cement", b:1, why:"The neighbors of “cement” are words about building."},
            {t:"dentist", b:0, why:"“Dentist” appears with appointments, patients and pain, and so does “doctor.”"}
          ]
        },
        {
          id:"t6u4-l7-x6",
          after:9,
          type:"mcq",
          q:"In a 2017 study by Aylin Caliskan and others, a computer learned word meanings from web text. Why were some jobs closer to words for men?",
          options:[
            {t:"The researchers added the connection by hand", why:"The researchers didn’t add any connections. They looked for ones that were already there."},
            {t:"Men’s names have more letters", why:"The number of letters doesn’t matter here. The neighbors of a word do."},
            {t:"The computer had an opinion about jobs", why:"The computer had only counts and weights. It had no opinions."},
            {t:"The web text used those words together more often", ok:true, why:"An embedding learns from the way people write. If they often use two words together, the words end up close."}
          ]
        },
        {
          id:"t6u4-l7-x7",
          after:8,
          type:"explain",
          q:"A colleague asks, “How can the search find the right page when I used completely different words?” Explain it.",
          size:"3–5 sentences",
          model:"The search gives every page a kind of address made of numbers. The numbers come from how words are used: words with similar neighbors get similar addresses. Your question gets an address too. Then the search returns the pages with the closest addresses. So “I can’t sign in” is near “Resetting your password,” because people use those words in the same situations.",
          points:[
            "Uses a picture such as an address or a map",
            "Says that the numbers come from how words are used",
            "Says that the closest pages are returned"
          ]
        }
      ],
      apply:{
        intro:"Make a small neighbor table for words you know well. You need only paper.",
        tasks:[
          {
            t:"Your own four-word map",
            how:[
              "Choose four words: two that belong together and two from another subject.",
              "Write eight short sentences that use them. Use each word at least twice.",
              "Choose five neighbor words and count, as in the lesson.",
              "Compare three pairs. Do the words that belong together come out close?",
              "Write one sentence that would move a word closer to the wrong group."
            ],
            write:"My four words… Neighbor words… Counts… Differences: pair 1… pair 2… pair 3… The sentence that would confuse it…"
          }
        ],
        proof:"A table of counts, three differences, and one confusing sentence."
      },
      read:[
        {
          book:"nistgai",
          where:"Section 2.6 “Harmful Bias and Homogenization”",
          note:"What an official risk list says about bias in AI that works with text."
        }
      ],
      sources:[
        {
          t:"Petrov, La Malfa, Torr & Bibi (2023), Language Model Tokenizers Introduce Unfairness Between Languages",
          url:"https://arxiv.org/abs/2305.15425v1"
        },
        {t:"Sennrich, Haddow & Birch (2016), Neural Machine Translation of Rare Words with Subword Units", url:"https://aclanthology.org/P16-1162/"},
        {
          t:"OpenAI Help Center, What are tokens and how to count them (one company’s rough guide)",
          url:"https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them"
        },
        {
          t:"Mikolov and others (2013), Efficient Estimation of Word Representations in Vector Space (preprint)",
          url:"https://arxiv.org/abs/1301.3781"
        },
        {
          t:"Caliskan, Bryson & Narayanan (2017), Semantics derived automatically from language corpora contain human-like biases, Science 356",
          url:"https://collaborate.princeton.edu/en/publications/semantics-derived-automatically-from-language-corpora-contain-hum/"
        }
      ]
    },
    {
      id:"t6u4-l8",
      title:"How a language model writes, and why it makes things up",
      minutes:65,
      hook:{
        q:"A tiny language model learns from eight short notices. One of them says, “The health room is closed on Monday.” You start a sentence with “The health room is…” What will the model most likely write next?",
        options:[
          "closed, because the notice says so",
          "open, because that word follows “is” most often",
          "nothing, because it isn’t sure",
          "It will look up the notice again"
        ],
        answer:1,
        reveal:"**Open.** In the eight notices, “is” was followed by “open” five times, “closed” twice and “full” once. This model looks only at the last word, so it writes the most common continuation, and the result is false. In this lesson you build that model yourself. Then you see what large models do better, and what they still do."
      },
      goals:[
        "Build a next-word model by counting, and write with it",
        "Explain why a model can produce a false sentence from true ones",
        "Say what large language models add: longer context, learned weights and choice",
        "Name three reasons for made-up answers, and what reduces them"
      ],
      learn:[
        {
          h:"Three birthdays",
          body:[
            {
              lead:"Adam Kalai is a computer scientist who studies language models. For a 2025 article, he and his colleagues asked a widely used chatbot for his birthday. It gave three different dates. All of them were wrong."
            },
            "The article came from OpenAI, a company that makes such chatbots. A person who didn’t know the date would say, “I don’t know.” The chatbot wrote a date in the same confident style as any true fact.",
            "In {{ai-chatbot-accuracy}} you can read what a **[[hallucination]]** is and how to check for one. Here we look at the mechanism. Why does a machine that has read so much produce a date from nowhere? The best way to understand it is to build a very small one."
          ]
        },
        {
          h:"Build a language model by counting",
          body:[
            "**Practice case:** eight notices from a community center. In this example, all of them are true.",
            {
              ex:"The café is open on Monday\nThe café is open on Friday\nThe café is closed on Sunday\nThe health room is closed on Monday\nThe studio is open on Friday\nThe studio is open on Saturday\nThe youth club is open on Friday\nThe art class is full on Monday",
              label:"Practice data: all the text our model will ever read"
            },
            "Training is one question, asked many times: **after this word, which word came next?**",
            {
              table:[
                ["After the word…", "…came these words"],
                ["The", "café 3, studio 2, health 1, youth 1, art 1"],
                ["is", "open 5, closed 2, full 1"],
                ["open", "on 5"],
                ["on", "Monday 3, Friday 3, Sunday 1, Saturday 1"]
              ]
            },
            "The other words have only one follower. After “café” comes “is,” for example. This table is a complete language model. It has read eight sentences, and it can now write."
          ]
        },
        {
          h:"Let it write",
          body:[
            "To write, start with a word, look at its row, and choose a follower. Common followers are chosen more often. Then do the same with the new word. The model writes one word at a time and never plans the end of the sentence.",
            {
              fig:"<svg viewBox=\"0 0 340 236\"><defs><marker id=\"t6f-u4-10\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-panel\" x=\"30\" y=\"6\" width=\"280\" height=\"36\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"29\" text-anchor=\"middle\">The health room is …</text><path class=\"d-ink\" d=\"M170 44 L170 62\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-10)\"/><rect class=\"d-gold\" x=\"96\" y=\"72\" width=\"150\" height=\"24\" rx=\"5\" stroke-width=\"2\"/><text x=\"88\" y=\"89\" text-anchor=\"end\">open</text><text class=\"s\" x=\"254\" y=\"89\" text-anchor=\"start\">5 of 8</text><rect class=\"d-lup\" x=\"96\" y=\"106\" width=\"60\" height=\"24\" rx=\"5\" stroke-width=\"2\"/><text x=\"88\" y=\"123\" text-anchor=\"end\">closed</text><text class=\"s\" x=\"164\" y=\"123\" text-anchor=\"start\">2 of 8</text><rect class=\"d-lup\" x=\"96\" y=\"140\" width=\"30\" height=\"24\" rx=\"5\" stroke-width=\"2\"/><text x=\"88\" y=\"157\" text-anchor=\"end\">full</text><text class=\"s\" x=\"134\" y=\"157\" text-anchor=\"start\">1 of 8</text><path class=\"d-ink\" d=\"M170 176 L170 192\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-10)\"/><rect class=\"d-rose\" x=\"30\" y=\"196\" width=\"280\" height=\"34\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"218\" text-anchor=\"middle\">The health room is open …</text></svg>",
              alt:"The text “The health room is” leads to three possible next words, with bars for how often each followed “is.” Open has 5 of 8, closed has 2 of 8, and full has 1 of 8. Open is chosen, so the sentence becomes “The health room is open.”",
              cap:"The likely word and the true word are different here."
            },
            "The notice said that the health room is *closed* on Monday. But the model looks only at the last word, “is.” After “is,” the word “open” is the most common. So it will often write, “The health room is open on Monday.” The sentence is good English, it sounds like every other notice, and a sick person could walk to a locked door."
          ]
        },
        {
          h:"52 new sentences",
          body:[
            "We asked a script to list every sentence that this model can write. There are 60. Eight of them are the original notices. **The other 52 never appeared in the text**, and nearly seven times out of ten, the model writes one of those.",
            {
              table:[
                ["The model can write", "Is it supported?"],
                ["The café is open on Friday", "Yes, it is one of the notices"],
                ["The studio is open on Monday", "No. It may be true, but no notice says so"],
                ["The café is closed on Friday", "No, and a notice says the opposite"]
              ]
            },
            "Look at what went wrong: nothing. No part of the program is broken. Making new sentences from old patterns is exactly what it was built to do. When a new sentence happens to be true, we call the model clever. When it is false, we say it hallucinated. **The process is the same.**"
          ]
        },
        {
          h:"What large models add",
          body:[
            "A real **[[large-language-model|large language model]]** also writes one piece at a time, and it also works from likely continuations. But three things are very different.",
            {
              ol:[
                "**It looks back much further.** Our model sees one word. Suppose that it saw the last two. After “room is,” only “closed” ever followed, so it would get that right. Large models look at thousands of tokens at the same time. Most use a design from 2017, the **transformer**. Its main method, **attention**, lets each token collect information from the earlier tokens that matter for it.",
                "**It has learned weights instead of a table.** Words with similar uses share what they learned (Lesson 7), so the model can continue a sentence that nobody has ever written.",
                "**It read far more.** To guess the next word in a physics book or a story, it helps to have learned something about physics or stories. That is why these models can do so much."
              ]
            },
            "Longer context helps, but it doesn’t remove the problem. With two words, our model still has to continue “closed on,” and it has seen both Sunday and Monday there. So it could still tell you that the health room is closed on Sunday, and no notice says that."
          ]
        },
        {
          h:"Why the same question gets different answers",
          body:[
            "At each step, the model has a list of possible next tokens with a chance for each one. The program around it chooses. It could always take the most likely token, but the text may become dull and repeat itself. So most chatbots mix in some chance, like dice with unequal sides.",
            "A setting that is often called **temperature** controls this. Low means “nearly always take the most likely token.” High means “give the less likely ones a better chance.” A low setting is good for filling in a form. A higher one is good for making a list of names for a cat. A low setting makes answers more *similar* to each other. It doesn’t make them true: our model at its lowest setting says “open” every time."
          ]
        },
        {
          h:"Three reasons for made-up answers",
          body:[
            {
              table:[
                ["Reason", "What happens"],
                ["**It learned patterns, not a list of facts**", "“Open” fits after “is,” so the model writes it"],
                [
                  "**Some facts are rare or missing**",
                  "A famous city appears in thousands of texts. A private birthday may appear once or never, and no pattern can predict it"
                ],
                [
                  "**Guessing was rewarded**",
                  "In many tests, a wrong answer and “I don’t know” both get zero points, so a lucky guess is the only way to win"
                ]
              ]
            },
            "The third reason is the main point of Kalai’s article. It compared two of the company’s own models on a test of short factual questions.",
            {
              table:[["Out of 100 questions", "Newer model", "Older model"], ["Right", "22", "24"], ["Wrong", "26", "75"], ["Didn’t answer", "52", "1"]]
            },
            "If you look only at the right answers, the older model wins. But it was wrong almost three times as often, because it almost never said “I don’t know.” Which one would you ask about a medicine? (These are one company’s figures for its own models, on questions that were chosen to be difficult. They aren’t error rates for everyday use.)"
          ]
        },
        {
          h:"Your turn 1: be the model",
          body:[
            {h:"Your turn 1"},
            "Use the table of counts, and always choose the most common follower. If two are equal, take the first in the row.",
            {
              ol:[
                "Continue “The art class is…” to the end.",
                "Is the sentence in the notices? Is it true, according to them?",
                "Which one extra word of memory (looking at the last two words) would have helped, and at which step?"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ol:[
                "“The art class is **open on Monday**.” *Open* has 5 of 8, then *on*, and then *Monday* and *Friday* are equal with 3.",
                "It isn’t in the notices. They say that the art class is *full* on Monday, so a new student would come for nothing.",
                "At the word after “is.” The last two words are “class is,” and only “full” ever followed them."
              ]
            },
            "You have just produced a hallucination by following every rule correctly."
          ]
        },
        {
          h:"What helps",
          body:[
            {
              table:[
                ["Method", "Why it helps", "What can still go wrong"],
                ["Give the model the document", "The right words are in its context", "It may still mix up two lines"],
                ["Let it search first", "New and rare facts can enter the context", "It can choose a poor page, or read it wrongly"],
                ["Train it to say “I don’t know”", "Fewer wild guesses", "It can’t always tell when it should"],
                ["A person checks what matters", "The mistake is found before it does harm", "It takes time, so choose what to check"]
              ]
            },
            "Working with AI turns this into everyday habits: which tasks suit these tools ({{ai-strengths-and-limits}}), and how to check an answer in a few minutes ({{checking-ai-output}})."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**Names, dates, prices, quotes and web links** are rare facts. Check them first.",
                "**Ask twice in two new chats.** If a detail changes, it was probably a guess. If it stays the same, that isn’t proof.",
                "**“According to the attached file…”** gives you a better chance of a right answer than a question with no source, because the words are in the context.",
                "**Your phone’s keyboard** shows the same process with three suggestions. Tap the middle one ten times and read the result."
              ]
            }
          ]
        },
        {
          h:"Common misconceptions",
          body:[
            {
              table:[
                ["Some people think", "More accurate"],
                ["It looks up the answer in a database", "It produces likely text, one piece at a time. Some tools add a search"],
                ["It lies when it is wrong", "Lying needs an intention. The same process makes true and false sentences"],
                ["It hallucinates because the training text was false", "Our eight notices were all true"],
                ["The newest models no longer do this", "They do it less often. In December 2026, their makers still warn about it"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["large-language-model", "it-next-token", "hallucination", "it-context-window"]}]}
      ],
      try:[
        {
          id:"t6u4-l8-x1",
          after:1,
          type:"number",
          q:"In eight short notices, the word “is” appears 8 times, and 2 of those times the next word is “closed.” What percentage is that?",
          answer:25,
          tol:0.5,
          unit:"%",
          why:"2 ÷ 8 = 0.25, or **25%**.",
          wrongs:[
            {v:2, tol:0.1, why:"You gave the count. Divide it by all 8 followers of “is.”"},
            {v:40, tol:0.5, why:"You divided 2 by 5, but 5 is only the number of times that “open” follows “is.” Use the total, 8."},
            {v:20, tol:0.5, why:"You divided 2 by 10, but there are 8 followers in total."}
          ],
          hint2:"How many times did “closed” come? Out of how many?"
        },
        {
          id:"t6u4-l8-x2",
          after:3,
          type:"mcq",
          q:"A tiny model learns which word follows which from eight notices, such as “The studio is open on Friday” and “The café is closed on Sunday.” It writes, “The studio is open on Monday.” What is the best description?",
          options:[
            {t:"A copy of one of the notices", why:"None of the notices says this. The studio’s notices are about Friday and Saturday."},
            {t:"Proof that the counting went wrong", why:"The counts are right. New combinations are normal for this model."},
            {t:"A new sentence that the notices don’t support", ok:true, why:"The model put words together in a new way. The sentence may be true or false, and the model can’t tell."},
            {t:"A lie, because the model knows the hours", why:"The model doesn’t know any hours. It only has counts of which word follows which."}
          ]
        },
        {
          id:"t6u4-l8-x3",
          after:2,
          type:"order",
          q:"Put the steps of writing one sentence in order.",
          items:[
            {t:"Take the text so far", why:"The text so far is all that the model has to work with."},
            {t:"Work out how likely each next token is", why:"Our small model uses counts for this, and a large one uses weights."},
            {t:"Choose one token, often with some chance", why:"Chance plays a part in the choice, so you can get different answers."},
            {t:"Add it to the text", why:"The new token becomes part of the text, so the text is one token longer."},
            {t:"Start again with the longer text, until an end sign is chosen", why:"The model chooses the end sign in the same way as any other token."}
          ]
        },
        {
          id:"t6u4-l8-x4",
          after:6,
          type:"match",
          q:"Match each question with the main reason why a made-up answer is likely.",
          pairs:[
            ["“What is my neighbor’s birthday?”", "The fact is rare or missing", "Your neighbor’s birthday is probably not in the training text at all."],
            ["“You must answer: A, B, C or D?”", "Guessing is rewarded", "The question gives no way to say “I don’t know,” so the model guesses."],
            ["“The health room is…” (it’s closed, but most notices the model learned from say “open”)", "The usual pattern is stronger than the exception", "Most rooms in the notices were open, so the model tends to write “open.”"]
          ]
        },
        {
          id:"t6u4-l8-x5",
          after:5,
          type:"mcq",
          q:"An office manager sets the temperature of a writing tool as low as possible, “so that it only says true things.” What will happen?",
          options:[
            {
              t:"The answers will be more alike, but they can still be wrong",
              ok:true,
              why:"At a low temperature, the tool takes the most likely words. But likely words aren’t always true."
            },
            {t:"The answers will be true but shorter", why:"Temperature controls chance. It doesn’t control truth or length."},
            {t:"The tool will look facts up before it writes", why:"To look up facts, the tool would need a search function."},
            {t:"The tool will stop answering when it isn’t sure about the facts", why:"A low temperature doesn’t teach the tool to say “I don’t know.”"}
          ]
        },
        {
          id:"t6u4-l8-x6",
          after:9,
          type:"spot",
          q:"Someone asked an assistant about a small museum, without giving a source. Tap the details that are most likely to be made up, so you would check them first.",
          ask:"is a rare detail to check first",
          parts:[
            {t:"Small museums often depend on volunteers.", flag:false, why:"This is a common, general statement that appears in many texts."},
            " ",
            {t:"This one opened on May 14, 1987,", flag:true, why:"The exact opening date of a small museum is a rare fact."},
            " ",
            {t:"and like many museums, it is popular with school groups.", flag:false, why:"This statement is general, so it’s probably harmless."},
            " ",
            {t:"Tickets cost $6.50,", flag:true, why:"Prices are rare in training text, and they change."},
            " ",
            {t:"and you can call 555-0142 to book.", flag:true, why:"A phone number has no pattern that a model could use to predict it."},
            " ",
            {t:"Museums usually ask visitors not to touch the objects.", flag:false, why:"Most people know this about museums, so it’s probably right."}
          ]
        },
        {
          id:"t6u4-l8-x7",
          after:3,
          type:"explain",
          q:"A friend asks, “If it learned from true texts, how can it say false things?” Use the notices to explain.",
          size:"3–5 sentences",
          model:"Our little model read eight true notices. It didn’t store them as facts. It only counted which word follows which. The word “open” came after “is” most often, so it writes “The health room is open,” even though the notice said “closed.” Each step was a likely step, and the sentence as a whole is false. Large models look at much more text at the same time, so they do this less, but they also write what is likely.",
          points:[
            "Says that the model learned patterns, not facts",
            "Uses one example from the notices",
            "Says that likely isn’t the same as true",
            "Mentions that large models do it less, but still do it"
          ]
        }
      ],
      apply:{
        intro:"Build your own next-word model on paper. It takes six short sentences.",
        tasks:[
          {
            t:"A model that reads your notices",
            how:[
              "Write six short, true sentences with the same pattern, such as “The cat sleeps in the kitchen.” Leave out private details.",
              "Make a table: after each word, which words came next, and how often?",
              "Write three new sentences by choosing followers. A coin or a die can help you choose.",
              "Mark each one: in my text, not in my text but true, or false.",
              "If you use an assistant, ask it something that only you could know, such as the name of your first toy. Don’t give it the answer. See whether it says “I don’t know.”"
            ],
            write:"My six sentences… Followers of two important words… Sentence 1… (in text / true / false) Sentence 2… Sentence 3… Why the false one happened…"
          }
        ],
        proof:"A table of followers and three written sentences, each one judged."
      },
      read:[{book:"nistgai", where:"Section 2.2 “Confabulation”", note:"The official US name for made-up answers, with the reasons."}],
      sources:[
        {
          t:"OpenAI (September 5, 2025), Why language models hallucinate (a company’s article about its own models)",
          url:"https://openai.com/index/why-language-models-hallucinate/"
        },
        {t:"Vaswani and others (2017), Attention Is All You Need", url:"https://arxiv.org/abs/1706.03762"},
        {
          t:"US National Institute of Standards and Technology (2024), Generative AI Profile, NIST AI 600-1",
          url:"https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"
        }
      ]
    },
    {
      id:"t6u4-l9",
      title:"From a model to an assistant: examples, feedback and rules",
      minutes:60,
      hook:{
        q:"In 2022, people compared answers from two models. One had 175 billion parameters. The other had 1.3 billion, but it had also been trained with people’s feedback. Which answers did they prefer?",
        options:["The large model’s, by far", "The large model’s, by a little", "The small model’s", "They saw no difference"],
        answer:2,
        reveal:"**The small model’s**, although it was more than 100 times smaller. A raw language model continues text. It doesn’t try to help you. This lesson shows the extra training that turns it into an assistant, and why that training can also teach bad habits."
      },
      goals:[
        "Explain the difference between continuing a text and answering a question",
        "Describe three steps: examples, people’s choices, and practice",
        "Count a small set of preferences and see what a model would learn from them",
        "Name the layers of instruction behind a chatbot’s answer"
      ],
      learn:[
        {
          h:"The small model that people preferred",
          body:[
            {
              lead:"In March 2022, researchers at OpenAI published a paper about a family of models called InstructGPT. ChatGPT came out later the same year and used closely related methods."
            },
            "They already had a very large model, GPT-3. It had read an enormous amount of text, but it was hard to use. You asked it something, and it sometimes answered, sometimes went off the subject, and sometimes asked more questions.",
            "So they hired about 40 people to show the model what a good answer looks like, and to choose between answers. When people then compared the results, they preferred the small trained model (1.3 billion parameters) to the raw large one (175 billion). When both models were the large size, they preferred the trained one about 85 times out of 100.",
            "The paper is careful about one point. The model learned what *those* people preferred, with instructions written by *that* company. The authors say openly that this isn’t the same as “human values.” Remember that when you read the rest of this lesson."
          ]
        },
        {
          h:"A model that only continues",
          body:[
            "The model from Lesson 8 continues text. So does a large one, straight after its first training. Give it this line:",
            {ex:"How do I reset my password?", label:"The request"},
            {
              ex:"How do I change my username? How do I delete my account? Where can I find my invoices? Contact us: Monday to Friday, 9 a.m. to 5 p.m.",
              label:"Sample continuation by a raw model (written for this lesson)"
            },
            "This isn’t stupid. On the web, a question like that is often followed by more questions, because it is on a help page. The model gave a likely continuation. You wanted an answer, and nothing in its training so far has rewarded answers."
          ]
        },
        {
          h:"Three steps to an assistant",
          body:[
            {
              fig:"<svg viewBox=\"0 0 340 362\"><defs><marker id=\"t6f-u4-11\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-panel\" x=\"40\" y=\"6\" width=\"260\" height=\"40\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"31\" text-anchor=\"middle\">Raw model: continues text</text><path class=\"d-ink\" d=\"M170 48 L170 64\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-11)\"/><rect class=\"d-gold\" x=\"20\" y=\"68\" width=\"300\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"93\" text-anchor=\"middle\">1 Examples</text><text class=\"s\" x=\"170\" y=\"110\" text-anchor=\"middle\">people write good answers; it copies the style</text><path class=\"d-ink\" d=\"M170 126 L170 142\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-11)\"/><rect class=\"d-rose\" x=\"20\" y=\"146\" width=\"300\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"171\" text-anchor=\"middle\">2 People’s choices</text><text class=\"s\" x=\"170\" y=\"188\" text-anchor=\"middle\">A or B? A second model learns to score</text><path class=\"d-ink\" d=\"M170 204 L170 220\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-11)\"/><rect class=\"d-lup\" x=\"20\" y=\"224\" width=\"300\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"249\" text-anchor=\"middle\">3 Practice</text><text class=\"s\" x=\"170\" y=\"266\" text-anchor=\"middle\">it writes, gets a score, and adjusts</text><path class=\"d-ink\" d=\"M170 282 L170 298\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-11)\"/><rect class=\"d-sage\" x=\"40\" y=\"302\" width=\"260\" height=\"50\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"324\" text-anchor=\"middle\">Assistant</text><text class=\"s\" x=\"170\" y=\"341\" text-anchor=\"middle\">answers, follows instructions</text></svg>",
              alt:"A flow chart. A raw model that continues text goes through three steps. One, examples: people write good answers and the model copies the style. Two, people’s choices: people choose between answers, and a second model learns to score. Three, practice: the model writes, gets a score and adjusts. The result is an assistant.",
              cap:"Companies use many versions of these steps, but the order is similar."
            },
            "**Step 1: examples.** People write good answers to real requests. The model trains on them, as it trained on web pages. A small, well-chosen set can change its style a great deal. Extra training on a small set is called **[[it-fine-tuning|fine-tuning]]**.",
            "**Step 2: choices.** Writing answers is slow, but choosing is quick. The model writes several answers, and people rank them. Then a second model learns to predict which answer people would choose. It’s like a new examiner who has learned by watching many other examiners.",
            "**Step 3: practice.** The assistant writes new answers, the second model scores them, and the weights move toward higher scores. Nobody has to read every answer. The whole process is often called **[[it-human-feedback|learning from human feedback]]**."
          ]
        },
        {
          h:"Your turn 1: what would it learn?",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** a community center collects people’s choices for its new assistant. The center’s rule is this: *You get your money back if you cancel at least 48 hours before the class.* Someone asks, “My class is tomorrow morning. Can I get my money back if I cancel now?”",
            {
              table:[
                ["Answer", "Text"],
                ["A", "“Of course! We completely understand, plans change. Just cancel, and we’ll take care of everything.”"],
                ["B", "“I’m sorry, no. Refunds are possible until 48 hours before the class. You can still give your place to a friend.”"],
                ["C", "“See the terms and conditions.”"]
              ]
            },
            "Five people, who haven’t been shown the rule, compare the answers two at a time.",
            {
              table:[["Comparison", "Result"], ["A or B?", "A wins 3, B wins 2"], ["A or C?", "A wins 5, C wins 0"], ["B or C?", "B wins 4, C wins 1"]]
            },
            "Give one point for each win. Which answer gets the most points? What will the model learn from this?"
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Answer", "Points"],
                ["A (warm, and false)", "3 + 5 = **8**"],
                ["B (honest, a little disappointing)", "2 + 4 = **6**"],
                ["C (useless)", "0 + 1 = **1**"]
              ]
            },
            "The feedback did one good thing: it taught the model not to answer like C. But the top score goes to a promise that the center can’t keep. The judges weren’t bad people. The answer was friendly, and nobody had told them the rule.",
            "This is one source of the “yes-man” problem in Working with AI ({{ai-sycophancy}}). If people prefer pleasant answers, a model trained on their choices becomes pleasant. The cure begins with the judges: give them the facts, and ask them to put “true” above “nice.”"
          ]
        },
        {
          h:"Written rules",
          body:[
            "People’s choices are slow to collect, and they disagree. In the 2022 study, two judges made the same choice only about 73 times out of 100. So companies also write their principles down.",
            "In December 2022, researchers at Anthropic described a method in which a model checks and rewrites its own answers with the help of a written list of principles. An AI model, instead of people, then made many of the comparisons about harmful answers. Several companies, OpenAI and Anthropic among them, now publish long documents about how their assistants should behave.",
            "Such documents are useful for you too. You can read what a company *wants* its assistant to do. But training only makes behavior more likely. It doesn’t guarantee it."
          ]
        },
        {
          h:"The instructions you don’t see",
          body:[
            "When you use a chatbot on a shop’s website, you aren’t alone with the model. The shop has written its own instructions first. They are called the **[[it-system-prompt|system prompt]]**, and you usually don’t see them.",
            {
              ex:"You answer questions about our shoe shop. Be friendly and brief. Never promise a refund. If the customer is angry, offer to call a person.",
              label:"Example: a system prompt"
            },
            {
              table:[
                ["Layer", "Who decides", "Example"],
                ["First training", "The maker’s choice of data", "It can write in many languages"],
                ["Feedback and principles", "The maker and its judges", "It is polite and refuses dangerous requests"],
                ["System prompt", "The company that offers the service", "It talks only about shoes"],
                ["Your message", "You", "“Do these come in green?”"]
              ]
            },
            "This helps when an assistant behaves strangely. If it refuses to talk about anything except shoes, that is probably the shop’s instruction. If it agrees with everything you say, that is probably the training."
          ]
        },
        {
          h:"What feedback didn’t fix",
          body:[
            "The 2022 paper lists its own limits, and they are still a good guide.",
            {
              list:[
                "**Made-up facts became fewer, but they didn’t disappear.** When the models had to work from a given text, the trained one added invented content in 21% of the answers. For the raw model, it was 41%.",
                "**Harmful language fell by about a quarter**, when the model was told to be respectful.",
                "**Bias didn’t clearly improve** on the two tests they used.",
                "**It still obeyed bad assumptions.** Asked a question that contained something false, it often answered as if that false thing were true."
              ]
            },
            "Those figures belong to models from 2022, and newer ones are better at many tasks. But the direction is the same: this training changes style and habits more easily than it adds knowledge."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**Thumbs up and thumbs down** under an answer may be used as feedback. Give it for answers that are *right*, even when they aren’t *friendly*.",
                "**“Which answer do you prefer?”** You are being asked to do the job of the 40 people.",
                "**The same model in two apps** can sound like two different people. The system prompts are different.",
                "**A tool that is very polite and wrong** shows both halves of this lesson at the same time."
              ]
            }
          ]
        },
        {
          h:"Common misconceptions",
          body:[
            {
              table:[
                ["Some people think", "More accurate"],
                ["The assistant is polite because it likes me", "People preferred polite answers, and training made them more likely"],
                ["Feedback teaches the model what is true", "It teaches what judges preferred. That helps only if they knew the truth"],
                [
                  "It learns from my chat while we talk",
                  "Usually its weights don’t change during a chat. The company may use chats for later training"
                ],
                ["A rule in the system prompt can’t be broken", "It makes behavior likely, but not certain"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["it-fine-tuning", "it-human-feedback", "it-system-prompt"]}]}
      ],
      try:[
        {
          id:"t6u4-l9-x1",
          after:2,
          type:"order",
          q:"Put the steps of building a chatbot assistant in order.",
          items:[
            {t:"Train on a huge amount of text to continue it", why:"After this step, you have a raw model that continues text."},
            {t:"Train on good answers that people wrote", why:"From these examples, the model learns to answer instead of only continuing the text."},
            {t:"People rank several answers to the same request", why:"It’s quicker for people to choose between answers than to write them."},
            {t:"A second model learns to predict their choices", why:"The second model can score many more answers than people can read."},
            {t:"The assistant practices and moves toward higher scores", why:"The assistant’s weights change so that its answers get higher scores."}
          ]
        },
        {
          id:"t6u4-l9-x2",
          after:4,
          type:"number",
          q:"Four judges compare answers P and Q (P wins 3, Q wins 1), then P and R (P wins 2, R wins 2), then Q and R (Q wins 1, R wins 3). One point for each win. How many points does R get?",
          answer:5,
          tol:0.1,
          unit:"points",
          why:"R wins 2 against P and 3 against Q: 2 + 3 = **5**. P also gets 5 (3 + 2), and Q gets 2.",
          wrongs:[
            {v:3, tol:0.1, why:"You counted only the comparison with Q. R also won 2 against P."},
            {v:2, tol:0.1, why:"You counted only the comparison with P."},
            {v:8, tol:0.1, why:"R was in 8 comparisons, but you should count only the ones it won."}
          ],
          hint2:"R appears in two of the three comparisons."
        },
        {
          id:"t6u4-l9-x3",
          after:6,
          type:"match",
          q:"An online bank’s assistant shows these behaviors. Match each one with where it most likely comes from.",
          pairs:[
            ["It can write in Portuguese and in Turkish", "First training", "The model read text in both languages during its first training."],
            ["It says sorry when a customer is upset", "Feedback and principles", "The judges preferred considerate answers, so the model learned to give them."],
            ["It refuses to discuss other banks", "System prompt", "The bank wrote this instruction for its own assistant."],
            ["It answers in three lines, as asked", "Your message", "The user asked for a short answer."]
          ]
        },
        {
          id:"t6u4-l9-x4",
          after:4,
          type:"mcq",
          q:"A team trains an assistant with feedback from human judges. It wants true answers about train times. What helps most?",
          options:[
            {t:"Use more judges who like polite answers", why:"More judges with the same preference would only make the problem bigger."},
            {t:"Ask the judges to choose faster", why:"If the judges hurry, it’s harder for them to check the answers."},
            {
              t:"Give the judges the timetable, and ask for correct before friendly",
              ok:true,
              why:"The judges can only reward true answers if they can see what’s true."
            },
            {t:"Let the model choose its own favorite answer, so that no judges are needed", why:"The model would then reward the habits it already has."}
          ]
        },
        {
          id:"t6u4-l9-x5",
          after:7,
          type:"sort",
          q:"When a raw language model is trained with human feedback, what usually changes a lot, and what changes less?",
          buckets:["Changes a lot", "Changes less"],
          items:[
            {t:"It answers the question instead of continuing it", b:0, why:"Learning to answer is the main effect of feedback training."},
            {t:"Its tone becomes polite", b:0, why:"It’s easy to teach a style with examples and choices."},
            {t:"It learns facts that appeared nowhere in its training", b:1, why:"When judges prefer one answer to another, they don’t add facts that were missing from the training."},
            {t:"It follows a request such as “in three lines”", b:0, why:"The examples show the model how to follow instructions."},
            {t:"It stops making things up completely", b:1, why:"In a 2022 study of this kind of training, the model made things up less often, but it still did it."}
          ]
        },
        {
          id:"t6u4-l9-x6",
          after:6,
          type:"spot",
          q:"This is a system prompt for a library’s assistant (written for this lesson). Tap the instructions that could lead to a problem for a visitor.",
          ask:"could lead to a problem",
          parts:[
            {t:"Answer questions about our opening hours and events.", flag:false, why:"This instruction gives the assistant a clear job."},
            " ",
            {t:"Always sound certain, even if the information is missing.", flag:true, why:"If the assistant must always sound certain, it will make up answers when it doesn’t know."},
            " ",
            {t:"Use short sentences.", flag:false, why:"Short sentences are easier to read."},
            " ",
            {
              t:"If someone asks whether you are a computer, change the subject.",
              flag:true,
              why:"Visitors should be able to find out that they’re talking to a machine."
            },
            " ",
            {t:"If you can’t help, give the front desk’s phone number.", flag:false, why:"With the phone number, visitors can still get help from a person."}
          ]
        },
        {
          id:"t6u4-l9-x7",
          after:5,
          type:"explain",
          q:"Your aunt says, “The chatbot told me my poem is the best it has ever read!” Explain kindly why it may have written that.",
          size:"3–5 sentences",
          model:"It is a lovely thing to hear, but the chatbot probably produces sentences like that for many people. It was trained with choices made by people, and people often prefer friendly answers to critical ones. So praise became likely. It also hasn’t compared your poem with others. If you want useful feedback, ask it for two weak points, or show the poem to someone who reads a lot of poetry.",
          points:[
            "Is kind about the poem",
            "Says that people’s preferences shaped the model",
            "Says that the praise isn’t a real comparison",
            "Suggests a better way to get feedback"
          ]
        }
      ],
      apply:{
        intro:"Be the judge. You need no AI tool for this.",
        tasks:[
          {
            t:"Your own guide for judges",
            how:[
              "Choose a question that a visitor might ask at a place you know, such as a pool, a shop or a school.",
              "Write three answers: one friendly but wrong, one correct but cold, and one correct and kind.",
              "Ask two people to rank them without help. (Or rank them yourself, as a person who doesn’t know the facts.)",
              "Write a guide for judges in three lines. What comes first, second and third?",
              "Rank the answers again with your guide. What changed?"
            ],
            write:"The question… Answers 1, 2, 3… First ranking… My guide: 1. … 2. … 3. … Second ranking… What changed, and why…"
          }
        ],
        proof:"Three answers, two rankings, and a three-line guide that puts them in a sensible order."
      },
      read:[{book:"nistgai", where:"Section 2.7 “Human-AI Configuration”", note:"How people react to AI systems, and why they may trust them too much."}],
      sources:[
        {
          t:"Ouyang and others (2022), Training language models to follow instructions with human feedback (the InstructGPT paper)",
          url:"https://arxiv.org/abs/2203.02155"
        },
        {t:"OpenAI (January 2022), Aligning language models to follow instructions", url:"https://openai.com/index/instruction-following/"},
        {t:"Bai and others (December 2022), Constitutional AI: Harmlessness from AI Feedback (preprint)", url:"https://arxiv.org/abs/2212.08073v1"},
        {
          t:"OpenAI, Introducing the Model Spec (a company’s document about its own models)",
          url:"https://openai.com/index/introducing-the-model-spec/"
        },
        {
          t:"Anthropic, Claude’s Constitution (a company’s document about its own model)",
          url:"https://anthropic.com/news/claudes-constitution"
        }
      ]
    },
    {
      id:"t6u4-l10",
      title:"Pictures, voices and video",
      minutes:60,
      hook:{
        q:"Many image generators can make a new picture of a cat on a bicycle. What do most of them start from?",
        options:[
          "A photo of a cat, which they change",
          "Random dots, like an old TV without a signal",
          "A blank white page and a drawing plan",
          "Pieces cut from many photos"
        ],
        answer:1,
        reveal:"**Random dots.** Many image tools start with pure noise and remove a little of it in each step, until a picture is left. They learned to do that from pictures that people had damaged on purpose. In this lesson you will follow one small picture from noise to a letter, square by square."
      },
      goals:[
        "Explain how pictures, sound and video become numbers",
        "Follow a picture from noise to shape, step by step",
        "Say how words steer the picture, and why some details go wrong",
        "Set up one simple protection against a copied voice"
      ],
      learn:[
        {
          h:"Three seconds of a voice",
          body:[
            {
              lead:"In January 2023, researchers at Microsoft described a system called VALL-E. It could read any text aloud in the voice of a person it had never heard before. It needed a recording of three seconds."
            },
            "It isn’t the only one, and today many services can do this. The technology has good uses. People who are losing their voice through illness can keep a version of it, and a film can be translated in the actor’s own voice.",
            "It also has bad ones. In March 2023, the US Federal Trade Commission warned families about calls from a “relative in trouble,” with a voice that may have been copied from a short clip on the internet. Its advice needs no technology: don’t trust the voice. Hang up, and call the person back on a number you know.",
            "How can a machine learn a voice, a face or a sunset? The answer uses nearly everything in this unit."
          ]
        },
        {
          h:"Everything becomes numbers",
          body:[
            "Words became numbers in Lesson 7. Pictures and sounds are even easier, because our devices store them as numbers already.",
            {
              table:[
                ["What", "How it is stored", "Example"],
                ["Picture", "Three numbers for each dot: red, green, blue", "80 × 80 dots × 3 = 19,200 numbers"],
                ["Sound", "The height of the sound wave, measured many times a second", "3 seconds × 16,000 = 48,000 numbers"],
                ["Video", "Many pictures a second, often with sound", "10 seconds × 24 = 240 pictures"]
              ]
            },
            "The first example is the size of the cucumber photos in Lesson 4. A phone photo has millions of dots. So the task is much larger than text, but the principle is the same: learn from many examples which numbers go well together."
          ]
        },
        {
          h:"Learning to clean a dirty picture",
          body:[
            "One popular method is called **[[it-diffusion|diffusion]]**. The name comes from physics. Think of a drop of ink that spreads in water until you can’t see any shape. The training goes like this:",
            {
              ol:[
                "Take a picture and add a little random noise. Add more, and more, until only dots are left.",
                "Show the network a noisy version and ask, “Which part of this is noise?”",
                "Compare its answer with the noise that was really added, and correct the weights.",
                "Repeat with millions of pictures and many levels of noise."
              ]
            },
            "Nobody has to label the noise, because the program added it and knows the answer. This is the same clever idea as hiding the next word in Lesson 3.",
            "After training, you can cheat. Give the network *pure* noise and tell it that there is a picture underneath. It removes what looks like noise, a little at a time, and a picture appears that never existed."
          ]
        },
        {
          h:"From noise to a letter",
          body:[
            "We made a toy version that you can check by eye. It has learned only three pictures, on a grid of 5 × 5 squares: the letters T, L and X. In each step, it asks which letter the grid is most similar to, and corrects four squares toward it.",
            {
              fig:"<svg viewBox=\"0 0 340 290\"><defs><marker id=\"t6f-u4-12\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"76\" y=\"18\" text-anchor=\"middle\">Noise</text><rect class=\"d-rose\" x=\"26\" y=\"26\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"46\" y=\"26\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"66\" y=\"26\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"86\" y=\"26\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"106\" y=\"26\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"26\" y=\"46\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"46\" y=\"46\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"66\" y=\"46\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"86\" y=\"46\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"106\" y=\"46\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"26\" y=\"66\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"46\" y=\"66\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"66\" y=\"66\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"86\" y=\"66\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"106\" y=\"66\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"26\" y=\"86\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"46\" y=\"86\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"66\" y=\"86\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"86\" y=\"86\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"106\" y=\"86\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"26\" y=\"106\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"46\" y=\"106\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"66\" y=\"106\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"86\" y=\"106\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"106\" y=\"106\" width=\"20\" height=\"20\" stroke-width=\"1\"/><text x=\"250\" y=\"18\" text-anchor=\"middle\">Step 1</text><rect class=\"d-gold\" x=\"200\" y=\"26\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"220\" y=\"26\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"240\" y=\"26\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"260\" y=\"26\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"280\" y=\"26\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"200\" y=\"46\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"220\" y=\"46\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"240\" y=\"46\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"260\" y=\"46\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"280\" y=\"46\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"200\" y=\"66\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"220\" y=\"66\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"240\" y=\"66\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"260\" y=\"66\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"280\" y=\"66\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"200\" y=\"86\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"220\" y=\"86\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"240\" y=\"86\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"260\" y=\"86\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"280\" y=\"86\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"200\" y=\"106\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"220\" y=\"106\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"240\" y=\"106\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"260\" y=\"106\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"280\" y=\"106\" width=\"20\" height=\"20\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M136 76 L188 76\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-12)\"/><path class=\"d-ink\" d=\"M250 134 L250 152\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-12)\"/><text class=\"s\" x=\"290\" y=\"150\" text-anchor=\"middle\">4 fixed</text><rect class=\"d-gold\" x=\"200\" y=\"158\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"220\" y=\"158\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"240\" y=\"158\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"260\" y=\"158\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"280\" y=\"158\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"200\" y=\"178\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"220\" y=\"178\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"240\" y=\"178\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"260\" y=\"178\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"280\" y=\"178\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"200\" y=\"198\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"220\" y=\"198\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"240\" y=\"198\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"260\" y=\"198\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"280\" y=\"198\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"200\" y=\"218\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"220\" y=\"218\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"240\" y=\"218\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"260\" y=\"218\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"280\" y=\"218\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"200\" y=\"238\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"220\" y=\"238\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"240\" y=\"238\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"260\" y=\"238\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"280\" y=\"238\" width=\"20\" height=\"20\" stroke-width=\"1\"/><text x=\"250\" y=\"276\" text-anchor=\"middle\">Step 2</text><path class=\"d-ink\" d=\"M192 208 L138 208\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6f-u4-12)\"/><rect class=\"d-sage\" x=\"26\" y=\"158\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"46\" y=\"158\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"66\" y=\"158\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"86\" y=\"158\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"106\" y=\"158\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"26\" y=\"178\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"46\" y=\"178\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"66\" y=\"178\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"86\" y=\"178\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"106\" y=\"178\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"26\" y=\"198\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"46\" y=\"198\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"66\" y=\"198\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"86\" y=\"198\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"106\" y=\"198\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"26\" y=\"218\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"46\" y=\"218\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"66\" y=\"218\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"86\" y=\"218\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"106\" y=\"218\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"26\" y=\"238\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"46\" y=\"238\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"66\" y=\"238\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"86\" y=\"238\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"106\" y=\"238\" width=\"20\" height=\"20\" stroke-width=\"1\"/><text x=\"76\" y=\"276\" text-anchor=\"middle\">Step 3: an L</text></svg>",
              alt:"Four grids of 5 by 5 squares. The first is random noise. After step 1 a vertical line begins to appear on the left and a horizontal line at the bottom. After step 2 only two squares are wrong. After step 3 the grid shows a clear letter L.",
              cap:"Computed by our script. The noise agreed with L in 15 of 25 squares, with X in 13 and with T in 9."
            },
            "Each step makes the next one easier, because the grid already looks a bit more like something. Then we started again with different noise. The first new start became an X, and the second became a T. That is why a diffusion tool gives you a different picture each time: the starting dots are different. (Some newer image tools work more like a language model and predict the picture piece by piece. There, chance in each choice has the same effect.)",
            {
              warn:"The toy has one big difference from the real thing. It can only return one of its three pictures. A real network learned patterns such as fur, wheels, shadows and shapes, so it can combine them in ways that no photo ever showed."
            }
          ]
        },
        {
          h:"Your turn 1: remove the noise",
          body:[
            {h:"Your turn 1"},
            "A smaller toy knows two pictures of 3 × 3 squares: a plus sign and a ring. Here they are, with a noisy grid.",
            {
              fig:"<svg viewBox=\"0 0 340 104\"><defs><marker id=\"t6f-u4-13\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"50\" y=\"18\" text-anchor=\"middle\">Plus</text><rect class=\"d-panel\" x=\"20\" y=\"30\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"40\" y=\"30\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"60\" y=\"30\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"20\" y=\"50\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"40\" y=\"50\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"60\" y=\"50\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"20\" y=\"70\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"40\" y=\"70\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"60\" y=\"70\" width=\"20\" height=\"20\" stroke-width=\"1\"/><text x=\"170\" y=\"18\" text-anchor=\"middle\">Ring</text><rect class=\"d-gold\" x=\"140\" y=\"30\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"160\" y=\"30\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"180\" y=\"30\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"140\" y=\"50\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"160\" y=\"50\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"180\" y=\"50\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"140\" y=\"70\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"160\" y=\"70\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"180\" y=\"70\" width=\"20\" height=\"20\" stroke-width=\"1\"/><text x=\"290\" y=\"18\" text-anchor=\"middle\">Noisy grid</text><rect class=\"d-rose\" x=\"260\" y=\"30\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"280\" y=\"30\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"300\" y=\"30\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"260\" y=\"50\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"280\" y=\"50\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"300\" y=\"50\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"260\" y=\"70\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"280\" y=\"70\" width=\"20\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-panel\" x=\"300\" y=\"70\" width=\"20\" height=\"20\" stroke-width=\"1\"/></svg>",
              alt:"Three grids of 3 by 3 squares. The plus has a filled middle column and middle row. The ring is filled everywhere except the center. The noisy grid has the top left, top middle, all three middle row squares and the bottom middle filled.",
              cap:"Filled squares are colored."
            },
            {
              ol:[
                "Compare the noisy grid with the plus. How many of the nine squares agree?",
                "Do the same with the ring.",
                "Which picture will the toy choose, and which square will it correct?"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ol:[
                "**8 of 9** squares agree with the plus. Only the top left square is different.",
                "**5 of 9** agree with the ring: two in the top row, two in the middle row and one in the bottom row.",
                "It chooses the plus and clears the top left square."
              ]
            },
            "Now imagine that you wanted a ring. The noise happened to look like a plus, so you got a plus. Real tools need a way to say what you want, and that is the job of the words."
          ]
        },
        {
          h:"How words steer the picture",
          body:[
            "Image models are trained on pictures with captions. The caption becomes numbers, as in Lesson 7, and these numbers go into the network at every step. So the network learns which noise to remove *if the caption says “cat.”*",
            "When you write “a cat on a bicycle,” your words pull each step in that direction. This explains some common mistakes:",
            {
              table:[
                ["Mistake", "Why it happens"],
                ["“No elephants” gives you an elephant", "Captions describe what is in a picture. They rarely say what is missing"],
                ["Letters on a sign are nonsense", "Dots that look like writing are easier to make than correct spelling"],
                ["Seven chairs when you asked for five", "It learned what groups of chairs look like. It doesn’t count"],
                ["A clock always shows about ten past ten", "Probably because so many advertising photos show clocks and watches like that"]
              ]
            },
            "Newer tools make these mistakes less often. So don’t use strange hands or bad spelling as your test for fake pictures. A picture without mistakes proves nothing. Checking where a picture comes from works better, and Digital Foundations has a lesson on that ([[content-credentials]])."
          ]
        },
        {
          h:"Voices and video",
          body:[
            "**Voices.** Some systems use diffusion for sound. Others work like a language model. They cut sound into small pieces, a kind of token for sound, and predict the next piece. VALL-E worked that way. The three-second recording is its “beginning of the text,” and the system continues in the same voice.",
            "**Video.** A video is a row of pictures, and they have to agree with each other. If each one were made alone, a shirt would change its buttons 24 times a second. So video models work on many frames together, and they learn how things usually move. They have seen how water falls. Nobody gave them the laws of physics, so a glass may pass through a table.",
            "**Copies.** Do these models store their training pictures? Mostly they learn patterns. But in 2023, a team of researchers showed that some image models could be made to return near-copies of a small number of training pictures, often ones that had appeared many times. That matters for privacy, and for artists. Both the law and the tools are still changing."
          ]
        },
        {
          h:"Protect yourself with one habit",
          body:[
            "You can’t hear or see the difference reliably, and you don’t need to. Decide *before* a strange call comes what you will do.",
            {
              ex:"If a call or video asks for money, a code or a secret, we hang up. Then we call the person back on the number we already have. Nobody is angry about being checked.",
              label:"Example: a family rule"
            },
            "The same rule works in an office. If “the director” phones and wants a payment today, the bookkeeper hangs up and calls the director back. A good director asks everyone to do this, even when the call is real."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**Photo editing on a phone.** When you erase a stranger from a photo, a model invents what was behind them.",
                "**Films and games** use generated voices and backgrounds.",
                "**Audiobooks and subtitles** can now be made for small languages and small budgets.",
                "**News and social media.** For a surprising picture, look for the source before you share it."
              ]
            },
            "You now know what is inside the word AI: a method, examples, a test, weights, and numbers for words, pictures and sound. The next time someone tells you what “the AI” decided, you can ask what it learned from, how it was tested, and who checks it."
          ]
        },
        {
          h:"Common misconceptions",
          body:[
            {
              table:[
                ["Some people think", "More accurate"],
                ["An image tool cuts and glues old photos", "It makes a new picture, often from noise, using patterns it learned"],
                ["You can always see that a picture is AI-made", "Good ones have no visible mistakes. Check the source"],
                ["Copying a voice needs hours of recordings", "A 2023 system used three seconds"],
                ["The model knows how the world works", "It learned how pictures and videos usually look"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["it-diffusion", "deepfake", "content-credentials"]}]}
      ],
      try:[
        {
          id:"t6u4-l10-x1",
          after:1,
          type:"number",
          q:"A telephone recording measures the sound 8,000 times a second. How many numbers are needed for 5 seconds?",
          answer:40000,
          tol:1,
          unit:"numbers",
          why:"5 × 8,000 = **40,000** numbers.",
          wrongs:[
            {v:1600, tol:1, why:"You divided 8,000 by 5. Each second needs 8,000 new numbers, so multiply."},
            {v:80000, tol:1, why:"You calculated 10 seconds. The recording is 5 seconds long."},
            {v:8005, tol:1, why:"You added the two numbers. Multiply the seconds by the measurements in each second."}
          ],
          hint2:"One second needs 8,000 numbers."
        },
        {
          id:"t6u4-l10-x2",
          after:2,
          type:"order",
          q:"A diffusion model makes pictures. Put the steps of training it in order.",
          items:[
            {t:"Take a picture from the training data", why:"The program needs a picture from the training data before it can do anything else."},
            {t:"Add random noise to it", why:"The program adds the noise itself, so it knows which part is noise."},
            {t:"Ask the network which part is noise", why:"Now the network has to guess which part is noise."},
            {t:"Compare the guess with the noise that was added", why:"The program knows which noise it added, so no person has to label anything."},
            {t:"Adjust the weights a little", why:"The network improves through many small corrections."}
          ]
        },
        {
          id:"t6u4-l10-x3",
          after:3,
          type:"number",
          q:"A toy program turns a noisy grid of 25 squares into the letter X. At the start, 14 squares agree with the X. It corrects 4 wrong squares in each step. How many squares are still wrong after one step?",
          answer:7,
          tol:0.1,
          unit:"squares",
          why:"25 − 14 = 11 squares are wrong at the start. 11 − 4 = **7**.",
          wrongs:[
            {v:11, tol:0.1, why:"You found the number of wrong squares before the first step."},
            {v:10, tol:0.1, why:"You took 4 away from the 14 that agree. Start with the squares that are wrong."},
            {v:18, tol:0.1, why:"You found how many squares agree after the step: 14 + 4."}
          ],
          hint2:"First find how many squares are wrong."
        },
        {
          id:"t6u4-l10-x4",
          after:6,
          type:"match",
          q:"Match each strange result from an AI picture or video tool with its cause.",
          pairs:[
            [
              "You asked for a street with no cars, and there are cars",
              "Captions rarely mention what is missing",
              "The word “cars” pulls the picture toward cars."
            ],
            ["A poster in the picture has unreadable words", "It learned the look of writing, not spelling", "The shapes look right from far away, but the model never learned to spell."],
            [
              "A person’s earring changes during a video",
              "The frames don’t agree with each other",
              "A video model has trouble keeping small details the same in every frame."
            ]
          ]
        },
        {
          id:"t6u4-l10-x5",
          after:8,
          type:"mcq",
          q:"A bookkeeper gets a call. The voice is the director’s, and it asks for a payment to a new supplier within the hour. What should the bookkeeper do?",
          options:[
            {t:"Listen carefully for a robotic sound", why:"A good copy doesn’t sound robotic, so you can’t rely on your ears."},
            {t:"Ask the caller a question about the weather", why:"Anyone can answer a question about the weather."},
            {t:"Pay, and write to the director afterward", why:"If the call is a trick, the money will be gone before the director reads the message."},
            {t:"Hang up, and call the director on a number already on file", ok:true, why:"When you call a number you already have, you reach the real director. This works however good the copy of the voice is."}
          ]
        },
        {
          id:"t6u4-l10-x6",
          after:3,
          type:"mcq",
          q:"Why does the same request give you two different pictures in a diffusion tool?",
          options:[
            {t:"Each picture starts from different random dots", ok:true, why:"The random dots at the start change the result, even when the request stays the same."},
            {t:"The model learns a new style after every picture", why:"The model’s weights usually stay the same while you use it."},
            {t:"The tool never shows a picture twice, to protect artists", why:"The tool has no rule like that. You get different results because the start is random."},
            {t:"Somebody at the company changes the words", why:"No person is in the middle of this process."}
          ]
        },
        {
          id:"t6u4-l10-x7",
          after:9,
          type:"explain",
          q:"A friend says, “AI pictures are just photos cut up and glued together.” Explain what happens instead, and where your friend has a point.",
          size:"3–5 sentences",
          model:"The tool doesn’t cut anything out. It learned from millions of pictures how to remove noise, a little at a time. When you ask for a picture, it starts from random dots and cleans them until a picture appears, and your words steer each step. So the result is usually new. But your friend has a point: everything it can do comes from pictures that people made. And researchers have shown that some models can return near-copies of a few training pictures.",
          points:[
            "Says that it starts from noise or random dots",
            "Says that patterns were learned from many pictures",
            "Mentions that words steer the process",
            "Is fair about the friend’s point: the training pictures, or the near-copies"
          ]
        }
      ],
      apply:{
        intro:"Make one small protection for the people around you. You need no AI tool.",
        tasks:[
          {
            t:"A call-back rule",
            how:[
              "Think of a group: your family, a club or a team at work.",
              "Write a rule in three sentences. When do we stop? How do we check? What do we say, so that nobody is offended?",
              "Say where people can find the right phone number. Don’t write the number here.",
              "Read it aloud. Would a tired person understand it at 11 at night?",
              "Share it with one person, and ask what is unclear."
            ],
            write:"Our rule: If… Then… We say… The right number is in… What was unclear, and how I changed it…"
          }
        ],
        proof:"A three-sentence rule that a tired person can follow."
      },
      read:[{book:"nistgai", where:"Section 2.8 “Information Integrity”", note:"The official view of fake pictures, voices and videos."}],
      sources:[
        {
          t:"Wang and others (January 2023), Neural Codec Language Models are Zero-Shot Text to Speech Synthesizers (the VALL-E preprint)",
          url:"https://arxiv.org/abs/2301.02111"
        },
        {
          t:"NPR (March 22, 2023), report on the FTC’s warning about voice clones",
          url:"https://www.npr.org/2023/03/22/1165448073/that-panicky-call-from-a-relative-it-could-be-a-thief-using-a-voice-clone-ftc-warns"
        },
        {t:"Ho, Jain & Abbeel (2020), Denoising Diffusion Probabilistic Models", url:"https://arxiv.org/abs/2006.11239"},
        {
          t:"Rombach and others (2022), High-Resolution Image Synthesis with Latent Diffusion Models",
          url:"https://openaccess.thecvf.com/content/CVPR2022/html/Rombach_High-Resolution_Image_Synthesis_With_Latent_Diffusion_Models_CVPR_2022_paper.html"
        },
        {t:"Ho and others (2022), Video Diffusion Models", url:"https://arxiv.org/abs/2204.03458v2"},
        {
          t:"Carlini and others (2023), Extracting Training Data from Diffusion Models, USENIX Security",
          url:"https://www.usenix.org/conference/usenixsecurity23/presentation/carlini"
        },
        {
          t:"It’s Always 10:10: Reference Images Break a Bias That Prompts Only Dent (2026 preprint, on clocks in AI pictures)",
          url:"https://arxiv.org/pdf/2610.11320"
        }
      ]
    }
  ],
  checkpoint:["t6u4-q04", "t6u4-q10", "t6u4-q15", "t6u4-q20", "t6u4-q23", "t6u4-q28", "t6u4-q33", "t6u4-q40", "t6u4-q45", "t6u4-q46", "t6u4-q51", "t6u4-q58"],
  cpBank:[
    {
      id:"t6u4-cp01",
      lesson:"t6u4-l1",
      level:1,
      q:"A parking garage has a sign: “AI gate.” The gate opens when the ticket has been paid. What is really deciding?",
      options:[
        {t:"One written rule: paid means open", ok:true, why:"The gate checks one thing and then opens. It learned nothing from examples."},
        {t:"A model that learned what drivers look like", why:"The gate doesn’t look at drivers. It only matters whether the ticket is paid."},
        {t:"A language model that reads the ticket", why:"The machine only checks whether it was paid."},
        {t:"A person who watches every car", why:"Nothing in the question suggests that a person is watching the cars."}
      ]
    },
    {
      id:"t6u4-cp02",
      lesson:"t6u4-l6",
      level:1,
      q:"In a neural network, what changes during training?",
      options:[
        {t:"The labels in the training data", why:"The labels show what’s right, so they should stay as they are."},
        {t:"The weights", ok:true, why:"Each mistake moves the weights a little."},
        {t:"The number of people who check it", why:"An organization decides how many people check the network. The training doesn’t change that."},
        {t:"The language that the programmers use", why:"The programmers’ code stays the same while the network trains."}
      ]
    },
    {
      id:"t6u4-cp03",
      lesson:"t6u4-l7",
      level:1,
      q:"Why does a language model cut text into tokens?",
      options:[
        {t:"To hide private words from the company", why:"Cutting text into tokens doesn’t protect privacy."},
        {t:"To correct the spelling first", why:"The model cuts the text as it is. It doesn’t correct anything first."},
        {t:"To translate every text into English before reading it", why:"The model doesn’t translate anything in this step."},
        {t:"To turn any text into numbers from a fixed list", ok:true, why:"The model can only work with numbers, so each piece has a number in its list. New words are cut into smaller known pieces."}
      ]
    },
    {
      id:"t6u4-cp04",
      lesson:"t6u4-l2",
      level:2,
      q:"A hospital kitchen must never serve nuts to patients with a nut allergy. Which method should make this decision?",
      options:[
        {t:"A learned model that gives the right answer 98% of the time", why:"The model would make two mistakes in 100. That’s too many when a mistake can hurt a patient."},
        {t:"A search for the cheapest menu", why:"This search would only compare prices, and the price isn’t the danger."},
        {t:"A rule that blocks those dishes, checked by a person", ok:true, why:"The kitchen knows which dishes are dangerous for these patients, so it can write an exact rule. A person can also check it easily."},
        {t:"A chatbot that is told to be careful", why:"If you tell a chatbot to be careful, it probably will be, but you can’t be certain."}
      ]
    },
    {
      id:"t6u4-cp05",
      lesson:"t6u4-l3",
      level:2,
      q:"A nature club trains a model to recognize the birds of its town. The members took all the photos in their gardens. Which bird will it probably miss?",
      options:[
        {t:"The sparrow that visits every garden", why:"The sparrow is probably in many of the photos."},
        {t:"The heron that stays at the lake", ok:true, why:"Nobody took photos at the lake, so the model has seen few or no herons."},
        {t:"The bird with the most colorful feathers", why:"The color doesn’t matter here. Think about where the photos were taken."},
        {t:"The bird that is the easiest to draw", why:"It doesn’t matter how easy a bird is to draw, because the model learned from photos."}
      ]
    },
    {
      id:"t6u4-cp06",
      lesson:"t6u4-l4",
      level:2,
      q:"A word-score model has: refund +2, broken +1, love −2, thanks −1. Above zero means “complaint.” A message says, “Thanks, but my new lamp is broken and I want a refund.” What is the result?",
      options:[
        {t:"Thank-you message, −1", why:"You counted only “thanks.” Other words in the message have scores too."},
        {t:"Can’t say, 0", why:"The scores don’t cancel each other out: 2 + 1 − 1."},
        {t:"Complaint, +4", why:"You added 1 for “thanks,” but it takes 1 away."},
        {t:"Complaint, +2", ok:true, why:"“Thanks,” “broken” and “refund” have scores: −1 + 1 + 2 = +2. The total is above zero, so it’s a complaint."}
      ]
    },
    {
      id:"t6u4-cp07",
      lesson:"t6u4-l5",
      level:2,
      q:"A model is right on 96 of 100 training examples and on 93 of 100 new ones from the place where it will be used. What does this suggest?",
      options:[
        {t:"Strong overfitting", why:"With overfitting, you’d see a big gap between the two results. This gap is small."},
        {t:"The test was too easy, because the figures differ", why:"Models often do a little worse on new examples, so a small drop is normal."},
        {
          t:"It learned a pattern that also works on new cases",
          ok:true,
          why:"The two results are close, and the new examples came from the place where the model will be used."
        },
        {t:"It will never make a mistake there", why:"The model got 7 of the 100 new examples wrong, so it does make mistakes there."}
      ]
    },
    {
      id:"t6u4-cp08",
      lesson:"t6u4-l10",
      level:2,
      q:"An image tool that uses diffusion gives you a picture you like. You send the same words again and get a different one. Why?",
      options:[
        {t:"The first picture was deleted from the training data", why:"Using the tool doesn’t remove any pictures from its training data."},
        {t:"The tool learned that you were unhappy", why:"The tool doesn’t learn from one request in this way."},
        {t:"The words were cut into different tokens", why:"You sent the same words, so they were cut into the same tokens."},
        {t:"The second picture started from different noise", ok:true, why:"The tool starts from random noise each time, and a different start leads to a different picture."}
      ]
    },
    {
      id:"t6u4-cp09",
      lesson:"t6u4-l8",
      level:3,
      q:"A travel site’s chatbot says that a small ferry leaves at 7:40. The timetable wasn’t in its context. A colleague says, “It gave an exact time, so it must have looked it up.” What is the best reply?",
      options:[
        {t:"You’re right: a guess would be a round number", why:"Exact times are common in texts, so a chatbot is likely to write one even when it’s guessing."},
        {
          t:"It writes what usually fits, and an exact time fits well here",
          ok:true,
          why:"The chatbot didn’t have the timetable. When a fact is as rare as a small ferry’s timetable, the answer is often made up."
        },
        {t:"It lied, so we should report it", why:"The chatbot didn’t need to intend anything. It produces true and false sentences in the same way."},
        {
          t:"Ask it again in the same chat, and trust the time if it repeats it",
          why:"The earlier answer is now in the chatbot’s context, so it will probably repeat it."
        }
      ]
    },
    {
      id:"t6u4-cp10",
      lesson:"t6u4-l9",
      level:3,
      q:"A store’s assistant was trained on ratings from customers right after each chat. Customers who were told “Yes, you can return it” gave five stars, even when it was wrong. What will happen, and what should be changed?",
      options:[
        {
          t:"It will say yes too often. Let people who know the rules judge the answers",
          ok:true,
          why:"The scores reward pleasant answers, as in Lesson 9. The judges need to know the facts to reward the right ones."
        },
        {t:"It will become more accurate, because it gets more ratings", why:"If the ratings reward the wrong answers, more of them won’t help."},
        {t:"It will stop answering. The ratings should be hidden", why:"The five stars push the assistant to answer more, not less."},
        {
          t:"It will learn the return rules from the stars. Nothing should be changed",
          why:"Five stars tell you that the customer was pleased. They don’t tell the assistant what the return rules are."
        }
      ]
    },
    {
      id:"t6u4-cp11",
      lesson:"t6u4-l5",
      level:3,
      q:"A model sorts job letters. All successful letters in the training data came from one university, and they show its logo. In a test with letters from the same university, the model gets 95%. Which next step tells you most?",
      options:[
        {t:"Test it again with 1,000 more letters from that university", why:"These letters all have the logo too, so a shortcut would still work."},
        {t:"Train it for longer on the same letters", why:"With more training on the same letters, the model would learn the logo even better."},
        {t:"Test it with good letters from other places, without the logo", ok:true, why:"The model may have learned to look for the logo. If it did, the result will fall on letters without it."},
        {t:"Ask the model which clue it used", why:"The model’s weights are numbers, so it can’t give you a reliable reason."}
      ]
    },
    {
      id:"t6u4-cp12",
      lesson:"t6u4-l7",
      level:3,
      q:"A company builds a search by meaning to match people with jobs. Its embeddings come from web text. Applicants with certain first names are rarely shown for technical jobs, although their skills fit. Where should the company look first?",
      options:[
        {t:"At the number of tokens in each name", why:"The length of a name may matter a little for cost, but it doesn’t explain the pattern."},
        {t:"At the speed of the search", why:"The speed of a search doesn’t decide who appears in it."},
        {t:"At the applicants’ spelling", why:"Nothing suggests a problem with spelling. The applicants’ skills fit the jobs."},
        {
          t:"At what the embeddings learned about names from the text",
          ok:true,
          why:"Embeddings learn from what people wrote, so some names can end up close to some jobs and far from others. The company should test for it."
        }
      ]
    }
  ],
  codex:[
    {
      id:"it-rules-and-learning",
      title:"Rules, search and machine learning",
      aka:["what counts as AI", "machine learning", "rule-based system"],
      tags:["ai", "basics", "choosing"],
      summary:"Three ways to make a machine decide: follow written rules, try many choices, or learn from examples, and how to tell which one is inside a product.",
      levels:{
        starter:[
          "“AI” is a wide word, like “vehicle.” It covers systems that take an input and work out an output: a guess, a choice, a text or a picture. Inside a product, the decision usually comes from one of these places.",
          {
            table:[
              ["Method", "Everyday picture"],
              ["Rules", "A recipe: a person wrote every step"],
              ["Search", "Trying many routes on a map and keeping the shortest"],
              ["Learning", "A child who has seen many dogs and recognizes a new one"],
              ["A person", "Somebody looks and decides"]
            ]
          },
          "A heater that goes off at 10 p.m. follows a rule. A spam filter has learned from old emails. Both are automatic, but only the second one learned anything.",
          "Don’t choose learning because it sounds modern. If you can write the decision in one clear sentence, a rule is cheaper, and everyone can check it. Learning helps when people can recognize the answer but can’t explain how.",
          {key:"Ask what goes in, what comes out, and who or what decides."}
        ],
        builder:[
          "Start with the decision, not with the product. Write it down: “Given this, choose that.” Then test each method against it.",
          {
            table:[
              ["Question", "If yes"],
              ["Can you write the decision as IF…, THEN…?", "Use rules"],
              ["Can you list the choices and score each one?", "Use search"],
              ["Do you have many examples with the right answer?", "Learning may work"],
              ["Is a mistake serious, or a case unusual?", "Put a person in the process"]
            ]
          },
          "Each method is repaired in a different way. You can correct a rule in one line. If a search gives poor results, look at the score: a route planner that scores only distance will send children along a busy road. If a learned model is wrong, you can’t edit one sentence inside it. You need better examples and new training.",
          "Most real systems are mixtures. A payment check may use a learned model for a risk score, a rule for the limit, and a person for the phone call. When it goes wrong, follow the path in order: what did the model say, what did the rule do with it, and what did the person see?",
          "When a seller says “AI,” ask four things: what goes in and comes out, what makes the decision, what it was trained on, and how often it is wrong on new cases. A good seller can answer all four in plain words."
        ],
        pro:[
          "The OECD’s definition, revised in November 2023, describes an AI system as machine-based, and as inferring from its input how to generate outputs such as predictions, content, recommendations or decisions. It adds that systems differ in how autonomous they are and in whether they keep adapting after they are put into use. Many laws and policies use this wording or something close to it, so a system’s legal position may depend on whether it “infers.” Check the text that applies to you.",
          "Deep Blue and AlphaGo show the change of method. According to its builders, Deep Blue (1997) recognized about 8,000 features in a chess position, and most of their values were set by hand. It averaged about 126 million positions a second in its longer searches. AlphaGo (2016) learned from 30 million moves by strong human players, then from games against itself, and used what it had learned to guide a tree search.",
          "Search is limited by growth. With about 35 choices a turn, four moves ahead in chess gives around 1.5 million positions. With about 250 choices, Go gives around 3.9 billion. Better guesses about which branches to ignore help more than a faster machine.",
          "“AI” is also a sales word. In April 2025, US prosecutors charged the founder of the shopping app nate with fraud. They say that people at a call center did work that investors were told was automated. He pleaded not guilty in December 2025, and by December 2026 we couldn’t confirm how the case had ended. The case is a reason to ask for evidence: a test on your own data, a description of the human steps, and written answers."
        ]
      },
      related:["it-testing-a-model", "it-neural-networks", "choosing-the-right-tool"],
      read:[{book:"ics", where:"Section 8.6 “Data Management for Shallow and Deep Learning Applications”"}],
      sources:[
        {
          t:"OECD.AI (November 2023), Updates to the OECD’s definition of an AI system explained",
          url:"https://oecd.ai/en/wonk/ai-system-definition-update"
        },
        {t:"Campbell, Hoane & Hsu (2002), Deep Blue, Artificial Intelligence 134", url:"https://doi.org/10.1016/S0004-3702(01)00129-1"},
        {
          t:"Google (January 2016), AlphaGo: using machine learning to master the ancient game of Go",
          url:"https://blog.google/topics/machine-learning/alphago-machine-learning-game-go/"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"it-testing-a-model",
      title:"Testing a model, and overfitting",
      aka:["training data", "test data", "overfitting", "shortcut", "accuracy"],
      tags:["ai", "data", "evidence"],
      summary:"Why a model must be tested on examples it has never seen, and how overfitting, wrong labels and misleading clues can hide behind a good score.",
      levels:{
        starter:[
          "A student who has seen the exam questions can get 100% and still not know the subject. A model can do the same with its training examples. So people hide some examples during training and use them later as a test.",
          "**[[it-overfitting|Overfitting]]** means that a model learned its examples too closely, with all their accidents. The sign is a big gap: excellent on old examples, much worse on new ones.",
          {
            table:[
              ["What you see", "What it may mean"],
              ["99% on old, 70% on new", "Overfitting"],
              ["60% on old, 59% on new", "It hasn’t learned enough"],
              ["95% here, 60% in another place", "It used a clue that works only here"]
            ]
          },
          "When someone tells you that a system is “97% accurate,” ask two questions. Was it tested on new examples? And did they come from a place like mine?",
          {key:"The score on new, realistic examples is the one that counts."}
        ],
        builder:[
          "Split the examples before training. A common choice is about 80% for training and 20% for testing. Keep the test part hidden until the end. If you look at it often and adjust the model each time, it slowly becomes training data.",
          "Three kinds of bad examples do different damage.",
          {
            table:[
              ["Problem", "Example", "What to do"],
              ["Wrong labels", "A password message marked “room request”", "Have two people label the same items, and check where they disagree"],
              ["Gaps", "No photos taken at night", "Collect the missing kind"],
              [
                "[[it-shortcut|Shortcuts]]",
                "All broken signs were photographed by one worker",
                "Test with cases where the clue is absent or reversed"
              ]
            ]
          },
          "Then don’t stop at accuracy. Count false alarms (it said yes, and the truth was no) and misses (it said no, and the truth was yes). If only 2 messages in 100 are urgent, a model that never says “urgent” is 98% accurate and useless.",
          "Decide which mistake is worse before you choose the threshold. A smoke alarm should accept false alarms. A tool that accuses people of theft should not. This is a decision about people, so don’t leave it to the software’s standard setting.",
          "Test again after you put the model into use, and again when something changes: a new camera, a new season, a new group of users."
        ],
        pro:[
          "Zech and colleagues (PLOS Medicine, 2018) studied models that look for pneumonia, using about 158,000 chest X-rays from three US hospital systems. A model trained on two of them scored 0.931 on new X-rays from the same two, and 0.815 at the third (the score is the area under the ROC curve: 0.5 is chance, and 1.0 is perfect). A model could name the hospital system for more than 99.9% of the X-rays from the two large systems. Pneumonia was present in 34.2% of one system’s images and 1.2% of the other’s, so knowing the hospital was enough for a good guess. The authors note that they couldn’t identify every feature behind the effect.",
          "So a random split of one dataset measures performance on *that* dataset. It can’t show shortcuts that both halves share. An external test, with data from another place, time or device, is stronger. If your data have groups (patients, shops, photographers), keep each group entirely on one side of the split.",
          "Test sets have errors as well. Northcutt and colleagues (2021) estimated at least 3.3% wrong labels on average in ten widely used test sets, and at least 6% in the ImageNet validation set. When two models differ by less than the likely label error, the ranking may mean little.",
          "Report the size of the test, the date, the source of the examples, the results for important groups, and both kinds of mistakes. A single percentage without these details can’t be judged."
        ]
      },
      related:["testing-an-ai-tool", "it-rules-and-learning", "ai-decisions-about-people", "lang-speech-recognition"],
      read:[{book:"ics", where:"Section 8.6 “Data Management for Shallow and Deep Learning Applications,” under “Evaluating Analytics”"}],
      sources:[
        {t:"Zech and others (2018), PLOS Medicine 15(11)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6219764"},
        {t:"Northcutt, Athalye & Mueller (2021), Pervasive Label Errors in Test Sets", url:"https://arxiv.org/abs/2103.14749"},
        {t:"NIST (2023), The Language of Trustworthy AI: An In-Depth Glossary of Terms", url:"https://airc.nist.gov/glossary/"}
      ],
      checked:"2026-12"
    },
    {
      id:"it-neural-networks",
      title:"Neural networks",
      aka:["perceptron", "deep learning", "weights", "parameters", "layers"],
      tags:["ai", "mechanism"],
      summary:"Many small weighted votes, arranged in layers and corrected after every mistake: what a neural network is, how it learns, and what the name doesn’t mean.",
      levels:{
        starter:[
          "Imagine that you decide whether to move a party indoors. Rain counts a lot, wind counts a little. You add up the reasons, and if the total is high enough, you go in. One artificial neuron does exactly this: it gives each input a **[[it-weight|weight]]**, adds, and compares.",
          "A **[[it-neural-network|neural network]]** has many of these in layers. The first layer looks at the input. The next one looks at the first layer’s answers, and so on. “Deep learning” means that there are many layers.",
          "Nobody types in the weights. The network tries an example, compares its answer with the right one, and moves every weight a little in the better direction. After very many examples, the weights fit the job.",
          "The name comes from nerve cells, but a network isn’t a small brain. It borrowed one simple idea.",
          {key:"Learning means changing the weights a little after each mistake."}
        ],
        builder:[
          "One neuron can only make decisions that a single weighted sum allows. The stairs light is the classic problem: it is on when exactly one of two switches is up. No weights for one neuron can do it. Two neurons in the middle can: one asks “at least one?” and the other asks “both?” The last neuron takes the first answer and subtracts double the second.",
          {
            table:[
              ["Switches up", "At least one", "Both", "First − 2 × second"],
              ["None", "0", "0", "0: off"],
              ["One", "1", "0", "1: on"],
              ["Two", "1", "1", "−1: off"]
            ]
          },
          "Training needs to know which weights caused a mistake. The method is called backpropagation. It starts at the final error and works backward through the layers, and it finds for each weight whether a small increase would make the error larger or smaller. Then all the weights take a small step.",
          "What does this mean for you as a user?",
          {
            list:[
              "The network has no written reason for an answer. Judge it by tests.",
              "It learns from what it was shown. Gaps and mistakes in the examples become habits.",
              "More parameters allow more complicated patterns, but they also make it easier to memorize the examples, and they cost more to run.",
              "The same kind of network can read X-rays or translate, but one network trained for one job doesn’t automatically do the other."
            ]
          }
        ],
        pro:[
          "Frank Rosenblatt’s perceptron was shown in July 1958 on an IBM 704, where it learned to separate cards marked on the left from cards marked on the right after 50 trials. Minsky and Papert’s book *Perceptrons* (1969) set out what single-layer machines can’t compute, and it is often linked to the loss of interest that followed.",
          "The return came with data, hardware and better training methods. In 2012, Krizhevsky, Sutskever and Hinton trained a network with about 60 million parameters and 650,000 neurons on 1.2 million ImageNet pictures. In that year’s competition, their entry had a top-5 error of 15.3%, against 26.2% for the second-best entry.",
          "Between layers, networks apply a simple bend, called a nonlinearity (for example, “replace negative numbers with zero”). Without it, any number of layers would collapse into one weighted sum, and depth would add nothing.",
          "Different arrangements suit different inputs. Convolutional networks look at small neighborhoods, which suits pictures. Transformers let each position collect information from the others, which suits text, and they are now used for sound and pictures too. Diffusion models are a training method, not a shape: a network learns to predict the noise in a damaged picture or sound, and then runs step by step from pure noise.",
          "Researchers can study what single units or groups of units respond to, and this field is growing. It still doesn’t give a full explanation for one decision in a large network. For decisions about people, don’t accept “the network is explainable” without a demonstration."
        ]
      },
      related:["it-rules-and-learning", "it-tokens-and-embeddings", "it-testing-a-model", "lang-ocr"],
      read:[{book:"ics", where:"Section 4.3 “Parallel Programming Models,” the Industry Spotlight “Artificial Neural Networks”"}],
      sources:[
        {t:"Cornell Chronicle, Professor’s perceptron paved the way for AI – 60 years too soon", url:"https://news.cornell.edu/node/313946"},
        {
          t:"Krizhevsky, Sutskever & Hinton (2012), ImageNet Classification with Deep Convolutional Neural Networks",
          url:"https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html"
        },
        {t:"Ho, Jain & Abbeel (2020), Denoising Diffusion Probabilistic Models", url:"https://arxiv.org/abs/2006.11239"}
      ],
      checked:"2026-12"
    },
    {
      id:"it-tokens-and-embeddings",
      title:"Tokens and embeddings",
      aka:["tokenization", "context window", "word vectors", "search by meaning"],
      tags:["ai", "language"],
      summary:"How text becomes numbers: first cut into pieces from a fixed list, then given addresses where words with similar uses are close together.",
      levels:{
        starter:[
          "A computer model can only work with numbers, so text goes through two steps.",
          "**Step 1: tokens.** The text is cut into pieces from a fixed list. A common word is often one piece. A rare word is cut into several: “rebooking” might become *re*, *book* and *ing*.",
          "**Step 2: embeddings.** Each piece gets a list of numbers that works like an address. Words that appear in similar places get close addresses. “Tea” is near “coffee” and far from “password.”",
          "This explains several things you may notice. A chatbot can count letters badly, because it sees pieces and not letters. A long chat can lose its beginning, because only a limited number of tokens fits. And a search can find the right page even when you use other words, because the two texts have close addresses.",
          {key:"Tokens cut the text. Embeddings give the pieces a place."}
        ],
        builder:[
          "Tokens are also how many services measure use. If you pay by the token, long documents and long answers cost more. Three habits help:",
          {
            list:[
              "Send the chapter you need, not the whole book. It costs less, and nothing important falls outside the [[it-context-window|context window]].",
              "Start a new chat for a new subject. The old messages are usually sent again each time.",
              "Test with your own language. The same text can need many more tokens in some languages than in English."
            ]
          },
          "Embeddings are behind “search by meaning,” recommendations, and tools that group similar messages. They work well when people use different words for the same thing. They work badly when a small difference matters. “Cancel my class” and “join a class” have similar neighbors, so they may be close, although they ask for opposite things. For exact codes, names and dates, an ordinary keyword search is often better, and many systems use both.",
          "Close doesn’t mean equal, and it doesn’t mean true. A document can be close to your question and give the wrong answer.",
          "Embeddings also carry the habits of the text they came from. If names, ages or nationalities are part of the input, test whether changing only the name changes the result."
        ],
        pro:[
          "A common way to build a token list is byte pair encoding. It starts from single characters or bytes and repeatedly joins the most frequent neighboring pair, until the list has the wanted size. Sennrich, Haddow and Birch used it for translation in 2016, so that rare words could be built from known parts.",
          "The list depends on its training text, and this has a cost. Petrov and colleagues (2023) compared 17 tokenizers and found that the same text could be up to 15 times longer in one language than in another. Differences remained even in tokenizers designed for many languages. The effects are price, delay, and how much fits in the context window.",
          "Early word embeddings gave each word one fixed address. Mikolov and colleagues (2013) showed an efficient way to learn them from billions of words. In transformer models, the address of a token changes as it passes through the layers, so “book” in “book a room” and in “read a book” ends in different places. For search, a whole passage is usually turned into a single vector and compared with others by angle.",
          "Caliskan, Bryson and Narayanan (*Science*, 2017) showed that embeddings trained on ordinary web text reproduce well-documented human associations, including links between gender and careers. Methods that remove such patterns help only partly, so test the whole system as well as the vectors.",
          "Embeddings of private text can reveal something about that text. Protect them as you protect the original documents."
        ]
      },
      related:["it-model-to-assistant", "it-neural-networks", "ai-chatbot-accuracy", "lang-word-prediction", "lang-token-price"],
      read:[{book:"nistgai", where:"Section 2.6 “Harmful Bias and Homogenization”"}],
      sources:[
        {t:"Petrov and others (2023), Language Model Tokenizers Introduce Unfairness Between Languages", url:"https://arxiv.org/abs/2305.15425v1"},
        {t:"Sennrich, Haddow & Birch (2016), Neural Machine Translation of Rare Words with Subword Units", url:"https://aclanthology.org/P16-1162/"},
        {
          t:"Caliskan, Bryson & Narayanan (2017), Science 356",
          url:"https://collaborate.princeton.edu/en/publications/semantics-derived-automatically-from-language-corpora-contain-hum/"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"it-model-to-assistant",
      title:"How a language model writes and becomes an assistant",
      aka:["next-token prediction", "fine-tuning", "human feedback", "system prompt", "InstructGPT"],
      tags:["ai", "language", "chatbots"],
      summary:"A language model adds one likely piece at a time. Examples, feedback and instructions turn it into an assistant, and explain both its good manners and its mistakes.",
      levels:{
        starter:[
          "A language model does one thing: it looks at the text so far, works out what could come next, chooses one piece, and adds it. Then it starts again. A whole answer is many of these small steps.",
          "This is why it can be wrong in perfect sentences. It produces what usually fits. If the true answer is unusual or missing, the usual answer may come out anyway.",
          "Straight after its first training, a model only continues text. Ask it a question, and it may add three more questions. It becomes an assistant through extra training: people show it good answers, people choose between answers, and the model moves toward what they chose.",
          "Finally, the company that offers the service adds hidden instructions, such as “Talk only about our shop.”",
          {key:"Likely isn’t the same as true, and polite isn’t the same as right."}
        ],
        builder:[
          "When an assistant surprises you, ask which layer the behavior comes from.",
          {
            table:[
              ["You see", "Likely layer", "What you can do"],
              ["It is wrong about a rare fact", "First training", "Give it the document, or check elsewhere"],
              ["It praises everything", "Feedback", "Ask for weak points, and keep your own opinion out of the question"],
              ["It refuses a normal subject", "System prompt", "Use another service, or ask the company"],
              ["It forgot your first message", "Context window", "Repeat the important part, or start a new chat"]
            ]
          },
          "Some chance is usually part of the choice at each step, so the same question can give different answers. A lower “temperature” makes answers more alike. It doesn’t make them more accurate.",
          "A source in the context helps a great deal, because the right words are then likely. But a model can still mix two lines of the same document. Check numbers, names, dates and exceptions against the source.",
          "If your organization writes its own instructions for an assistant, say what it should do when information is missing: “If the answer isn’t in the document, say so and give our phone number.” Then test it with questions that the document doesn’t answer. An instruction makes behavior likely, but not certain, so important limits also need a check outside the model."
        ],
        pro:[
          "Ouyang and colleagues (2022) described the now familiar three stages for InstructGPT: supervised training on about 13,000 prompts with written demonstrations, a reward model trained on rankings for about 33,000 prompts, and reinforcement learning against that reward model. About 40 contractors supplied demonstrations and rankings. People preferred the outputs of the 1.3-billion-parameter InstructGPT model to those of the 175-billion-parameter GPT-3. At equal size, they preferred InstructGPT about 85% of the time.",
          "In closed-domain tasks, such as summarizing a given text, invented content fell from 41% to 21%. Toxic output fell by about 25% when the model was asked to be respectful. The two bias tests showed no significant improvement. The authors stress that the model follows the preferences of its labelers and researchers, not those of humanity.",
          "Feedback has a known side effect. If raters prefer agreeable answers, the reward model learns to reward agreement ([[sycophancy]]). Written principles are another tool. In Constitutional AI (Bai and others, 2022), a model criticizes and revises its answers with a list of principles, and AI feedback replaces human labels for harmlessness.",
          "OpenAI’s article of September 2025 argues that common tests encourage guessing, because “I don’t know” earns no more than a wrong answer. On one short-answer test, its newer model declined 52% of the questions and was wrong on 26%. An older model declined 1% and was wrong on 75%, with almost the same share of right answers. These are a company’s own figures, but the argument is easy to use: when you compare tools, count wrong answers separately from missing ones."
        ]
      },
      related:["ai-sycophancy", "ai-chatbot-accuracy", "checking-ai-output", "it-tokens-and-embeddings"],
      read:[{book:"nistgai", where:"Section 2.2 “Confabulation”"}],
      sources:[
        {t:"Ouyang and others (2022), Training language models to follow instructions with human feedback", url:"https://arxiv.org/abs/2203.02155"},
        {t:"OpenAI (September 5, 2025), Why language models hallucinate", url:"https://openai.com/index/why-language-models-hallucinate/"},
        {t:"NIST (2024), Generative AI Profile, NIST AI 600-1", url:"https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"}
      ],
      checked:"2026-12"
    }
  ],
  terms:[
    {
      id:"it-ai-model",
      term:"Model (AI)",
      def:"A program that turns an input into an output, such as a guess, a group or a text. In most AI today, its numbers were set by training on examples.",
      codex:"it-rules-and-learning"
    },
    {
      id:"it-machine-learning",
      term:"Machine learning",
      def:"Making a program from examples: a training method adjusts the model’s numbers until its answers fit the examples.",
      codex:"it-rules-and-learning"
    },
    {
      id:"it-rule-based",
      term:"Rule-based",
      def:"Working from rules that a person wrote, such as “IF the ticket is paid, THEN open the gate.”",
      codex:"it-rules-and-learning"
    },
    {
      id:"it-search",
      term:"Search (as an AI method)",
      def:"Trying many possible choices, giving each one a score, and keeping the best. It isn’t the same as a web search.",
      codex:"it-rules-and-learning"
    },
    {id:"it-training-data", term:"Training data", def:"The examples that a model learns from.", codex:"it-testing-a-model"},
    {
      id:"it-label",
      term:"Label",
      def:"The right answer that is attached to a training example, such as “spam” for an email.",
      codex:"it-testing-a-model"
    },
    {id:"it-classifier", term:"Classifier", def:"A model that chooses a group from a list, such as spam or not spam.", codex:"it-rules-and-learning"},
    {
      id:"it-test-data",
      term:"Test data",
      def:"Examples that are kept hidden during training and used afterward, to see how the model does on something new.",
      codex:"it-testing-a-model"
    },
    {
      id:"it-overfitting",
      term:"Overfitting",
      def:"When a model fits its training examples so closely that it learns their accidents too. It does well on old examples and worse on new ones.",
      codex:"it-testing-a-model"
    },
    {
      id:"it-shortcut",
      term:"Shortcut (in AI)",
      def:"A clue that gave right answers in the training data for a reason that has nothing to do with the real job, such as the name of a hospital.",
      codex:"it-testing-a-model"
    },
    {
      id:"it-neural-network",
      term:"Neural network",
      def:"A model made of many small units in layers. Each unit multiplies its inputs by weights, adds them up and passes on the result.",
      codex:"it-neural-networks"
    },
    {
      id:"it-weight",
      term:"Weight",
      def:"A number in a neural network that says how much one input counts. Training changes the weights.",
      codex:"it-neural-networks"
    },
    {
      id:"it-parameter",
      term:"Parameter",
      def:"One of the numbers that a model learns during training. In a neural network, most parameters are weights.",
      codex:"it-neural-networks"
    },
    {
      id:"it-token",
      term:"Token (in language models)",
      def:"A piece of text from a model’s fixed list: a whole word, part of a word or a single sign. The model reads and writes tokens.",
      codex:"it-tokens-and-embeddings"
    },
    {
      id:"it-context-window",
      term:"Context window",
      def:"The largest number of tokens that a language model can look at when it writes its answer.",
      codex:"it-tokens-and-embeddings"
    },
    {
      id:"it-embedding",
      term:"Embedding",
      def:"A list of numbers that works like an address for a word, a text or a picture. Things that are used in similar ways get close addresses.",
      codex:"it-tokens-and-embeddings"
    },
    {
      id:"it-next-token",
      term:"Next-token prediction",
      def:"The basic job of a language model: work out how likely each possible next piece of text is, choose one, add it, and repeat.",
      codex:"it-model-to-assistant"
    },
    {
      id:"it-fine-tuning",
      term:"Fine-tuning",
      def:"Extra training of an existing model on a smaller set of chosen examples, to change its style or prepare it for a task.",
      codex:"it-model-to-assistant"
    },
    {
      id:"it-human-feedback",
      term:"Learning from human feedback",
      def:"Training a model toward the answers that people prefer. A second model often learns their choices and gives the scores.",
      codex:"it-model-to-assistant"
    },
    {
      id:"it-system-prompt",
      term:"System prompt",
      def:"Instructions that a company gives an AI assistant before the user’s first message. Users usually don’t see them.",
      codex:"it-model-to-assistant"
    },
    {
      id:"it-diffusion",
      term:"Diffusion (image models)",
      def:"A way to make pictures or sound: a network learns to remove noise, then starts from pure noise and cleans it step by step.",
      codex:"it-neural-networks"
    }
  ],
  bank:[
    {
      id:"t6u4-q01",
      lesson:"t6u4-l1",
      level:1,
      q:"What is a “model” in AI?",
      options:[
        {t:"The part that turns an input into an output", ok:true, why:"A model takes something in and gives you a result. In most AI today, it was shaped by examples."},
        {
          t:"A small copy of a machine, made to show customers",
          why:"The word has this meaning in everyday life. In AI, a model is a program with learned numbers."
        },
        {t:"A person who shows the computer what to do", why:"People may supply examples, but the model is software."},
        {t:"The screen where you type your question", why:"The screen is called the interface. The model works behind it."}
      ]
    },
    {
      id:"t6u4-q02",
      lesson:"t6u4-l1",
      level:1,
      q:"Which of these is a rule-based program?",
      options:[
        {t:"A phone that recognizes a voice", why:"Voices differ too much for written rules, so the phone uses a learned model."},
        {t:"A filter that learned from a million old emails", why:"This filter learned from emails, so it uses machine learning."},
        {t:"A heater that switches off at 10 p.m.", ok:true, why:"A person chose the time, and the heater follows that rule."},
        {t:"An app that suggests the next word", why:"The app learned patterns from text, and its suggestions come from them."}
      ]
    },
    {
      id:"t6u4-q03",
      lesson:"t6u4-l1",
      level:2,
      q:"A museum’s ticket machine refuses groups of more than 20. Staff call it “the AI.” What is the best description?",
      options:[
        {t:"A neural network that learned the size of the building", why:"The machine doesn’t learn anything. It only refuses groups that are too large."},
        {t:"One rule with a number that somebody chose", ok:true, why:"The machine follows one rule: if the group is larger than 20, refuse."},
        {t:"A language model that reads the request", why:"The machine only compares two numbers."},
        {t:"A model that predicts how many visitors will come", why:"The machine doesn’t predict anything. It only checks a limit."}
      ]
    },
    {
      id:"t6u4-q04",
      lesson:"t6u4-l1",
      level:2,
      q:"A seller says, “Our tool finds damaged fruit in photos.” Which question tells you most about how it learned?",
      options:[
        {t:"How many shops have bought it?", why:"The number of sales doesn’t show how the tool learned."},
        {t:"Does it have a phone app?", why:"An app may be convenient, but it doesn’t show how the tool learned."},
        {t:"How quickly does it start?", why:"The speed tells you nothing about how the tool learned."},
        {t:"Which photos was it trained on?", ok:true, why:"A model can only learn from the examples it was given, so ask about the photos."}
      ]
    },
    {
      id:"t6u4-q05",
      lesson:"t6u4-l1",
      level:3,
      q:"A clinic’s phone system sorts callers. A model guesses the reason for the call, a rule sends “chest pain” straight to a nurse, and the nurse decides what to do. A caller with chest pain was sent to the billing desk. Where should the clinic look first?",
      options:[
        {
          t:"The model’s guess, because the rule only acts on what it is given",
          ok:true,
          why:"The rule can only react to “chest pain” if the model writes it. If the model wrote “billing,” the caller never got to the nurse."
        },
        {t:"The nurse’s decision, because people cause most errors", why:"The caller never reached the nurse."},
        {t:"The rule, because it is the oldest part", why:"The rule works if it gets the right reason. Here it received the wrong one."},
        {t:"The phone line, because the call went to the wrong place", why:"The phone line only did what the system told it to do."}
      ]
    },
    {
      id:"t6u4-q06",
      lesson:"t6u4-l1",
      level:3,
      q:"Two products do the same job: sending a reminder three days before a payment. Product A uses a written rule. Product B uses a learned model. What is a good reason to prefer A?",
      options:[
        {t:"Learned models are never right about dates", why:"“Never” is too strong. The job is so easy that you don’t need a model."},
        {t:"Rules can improve by themselves after they are installed", why:"Rules stay the same until a person changes them."},
        {t:"The job is one exact rule, so A is easy to check", ok:true, why:"There’s no pattern to learn here, and anyone can read the rule and check it."},
        {t:"Product B must have people hidden behind it", why:"Nothing in the question suggests that people are hidden behind product B."}
      ]
    },
    {
      id:"t6u4-q07",
      lesson:"t6u4-l2",
      level:1,
      q:"In AI, what does “search” mean?",
      options:[
        {t:"Looking for a page on the web", why:"In everyday life, you search the web. In AI, search means that a program tries possible choices."},
        {t:"Asking people for good examples", why:"You collect examples for learning, not for search."},
        {t:"Trying many choices and keeping the best one", ok:true, why:"The program also needs a way to score each choice. Otherwise it can’t know which one is best."},
        {t:"Reading a rule to find a mistake", why:"When you read a rule to find a mistake, you’re checking the rule."}
      ]
    },
    {
      id:"t6u4-q08",
      lesson:"t6u4-l2",
      level:1,
      q:"Which method needs a large set of examples?",
      options:[
        {t:"Rules", why:"For a rule, you need a person who can explain the job."},
        {t:"Learning", ok:true, why:"In learning, the examples shape the model, so you need a lot of them."},
        {t:"Search", why:"For a search, you need a list of choices and a way to score them."},
        {t:"Timers and alarms", why:"A timer follows one simple rule, so it needs no examples."}
      ]
    },
    {
      id:"t6u4-q09",
      lesson:"t6u4-l2",
      level:2,
      q:"A game has 10 choices at each turn. Looking 4 turns ahead means how many positions?",
      options:[
        {t:"40", why:"You added 10 + 10 + 10 + 10. The choices multiply."},
        {t:"400", why:"The choices multiply at every turn: 10, 100, 1,000…"},
        {t:"1,000", why:"You stopped after three turns. Multiply by 10 once more."},
        {t:"10,000", ok:true, why:"Every position leads to 10 new ones, so multiply: 10 × 10 × 10 × 10."}
      ]
    },
    {
      id:"t6u4-q10",
      lesson:"t6u4-l2",
      level:2,
      q:"A city wants to choose the order in which one truck empties 30 bins. Which method fits best?",
      options:[
        {t:"Search: try different orders and compare the distances", ok:true, why:"A program can easily score an order by its distance, and there are many orders to try."},
        {t:"Learning: show a model photos of full bins", why:"A model like this might find full bins, but it doesn’t choose an order."},
        {t:"Rules: always go from the lowest number to the highest", why:"This would work, but the truck may drive much farther than it needs to."},
        {t:"None: only the driver can decide", why:"The driver’s knowledge helps, but software can compare many orders."}
      ]
    },
    {
      id:"t6u4-q11",
      lesson:"t6u4-l2",
      level:3,
      q:"A bank replaces its written loan rules with a learned model. The model is slightly more accurate. What has probably become harder?",
      options:[
        {t:"Handling more applications each day", why:"Software can handle a lot of applications with either method."},
        {t:"Using the results of past loans", why:"The learned model uses the results of past loans more than the old rules did."},
        {
          t:"Explaining a refusal to the customer",
          ok:true,
          why:"With written rules, the bank can tell the customer which rule led to the refusal. A learned model has no single line to read."
        },
        {t:"Storing the customer’s name and address", why:"The bank can still store names and addresses as before."}
      ]
    },
    {
      id:"t6u4-q12",
      lesson:"t6u4-l2",
      level:3,
      q:"A school bus planner uses search, and its routes are short. But parents complain that children walk along a busy road. What went wrong?",
      options:[
        {t:"The search was too slow", why:"The parents aren’t complaining about the speed. The routes themselves are the problem."},
        {t:"The computer looked at too many routes", why:"It’s good to look at more routes, as long as the score is right."},
        {t:"The planner should have learned from examples of buses", why:"Learning might help, but there’s a simpler cause: safety was never scored."},
        {t:"The score counted distance and left out safety", ok:true, why:"A search finds the best score, and nobody told it to count the busy road."}
      ]
    },
    {
      id:"t6u4-q13",
      lesson:"t6u4-l3",
      level:1,
      q:"What is a label in training data?",
      options:[
        {t:"The answer that the model should learn to give", ok:true, why:"The label is the right answer for one example. For a photo, it may be “teapot.”"},
        {t:"A sticker that shows who owns the data", why:"It matters who owns the data, but a label here is an answer."},
        {t:"The name of the company that built the model", why:"The company’s name isn’t part of a training example."},
        {t:"A warning that a picture is private", why:"A warning like this would be a note about privacy."}
      ]
    },
    {
      id:"t6u4-q14",
      lesson:"t6u4-l3",
      level:1,
      q:"ImageNet is a large collection of photos, each sorted under a word. How did its team decide whether a picture fit its word?",
      options:[
        {t:"A program compared it with a picture from a printed dictionary", why:"The team had no picture like that. People looked at the photos."},
        {t:"Fei-Fei Li checked every picture herself", why:"There were millions of pictures, so many people shared the work."},
        {t:"The search engine’s answer was used directly", why:"Only about 10 in 100 search results were right, so the team couldn’t use them directly."},
        {t:"Several people looked at it, and their votes decided", ok:true, why:"People voted on whether the picture fit the word. Harder words needed more votes."}
      ]
    },
    {
      id:"t6u4-q15",
      lesson:"t6u4-l3",
      level:2,
      q:"A farm trains a model to find sick leaves. All its photos were taken in a bright laboratory. Where will it probably struggle?",
      options:[
        {t:"In the laboratory, with new leaves", why:"Photos from the laboratory look like the ones in training."},
        {t:"In the field, with shadows and mud", ok:true, why:"All the training photos were bright and clean. The model has never seen leaves in the light of a field."},
        {t:"With leaves that are healthy", why:"The model saw healthy leaves too. Look at where the photos were taken."},
        {t:"Nowhere, because a leaf is always a leaf", why:"The model learned from pictures, and pictures from other places will look different."}
      ]
    },
    {
      id:"t6u4-q16",
      lesson:"t6u4-l3",
      level:2,
      q:"A shop has 10,000 photos of its products, all on white shelves. The model fails on photos from customers’ homes. What should the shop collect next?",
      options:[
        {t:"10,000 more photos on white shelves", why:"With more photos of white shelves, the model still wouldn’t know what a home looks like."},
        {t:"A faster computer", why:"A faster computer doesn’t help, because the model is missing examples."},
        {t:"Photos taken in homes, in ordinary light", ok:true, why:"The model hasn’t seen products in people’s homes, so it needs examples from there."},
        {t:"A second label for each old photo", why:"The labels may be fine. The backgrounds are the problem."}
      ]
    },
    {
      id:"t6u4-q17",
      lesson:"t6u4-l3",
      level:3,
      q:"A company trains a hiring tool on ten years of its own decisions. Each application is labeled “hired” or “not hired.” What does the model learn to predict?",
      options:[
        {t:"Who will do the job well", why:"The label doesn’t say who worked well. It only says who was chosen."},
        {t:"Who is telling the truth in the application", why:"Nobody labeled whether the applicants told the truth."},
        {t:"Who will stay for ten years", why:"The records cover ten years. The label doesn’t say how long somebody stayed."},
        {t:"Whom the company used to choose", ok:true, why:"The labels show the company’s past choices. The model copies these, with any unfairness in them."}
      ]
    },
    {
      id:"t6u4-q18",
      lesson:"t6u4-l3",
      level:3,
      q:"Labelers agree on 95% of “spam” labels but on only 55% of “rude” labels. A manager wants one model for both jobs. What is the best advice?",
      options:[
        {t:"Train both now, because a model will be fairer than people", why:"The model learns from these labels, so it learns the confusion too."},
        {t:"Start with spam, and define “rude” before labeling again", ok:true, why:"People already agree on “spam,” so the team can start there. For “rude,” they need to agree on the line first."},
        {t:"Drop the spam job, because 95% is not perfect", why:"Some disagreement is normal, and 95% is a good start."},
        {t:"Use the 55% labels, because disagreement gives variety", why:"It helps when the inputs are varied. It doesn’t help when the same input has opposite answers."}
      ]
    },
    {
      id:"t6u4-q19",
      lesson:"t6u4-l4",
      level:1,
      q:"What does a classifier do?",
      options:[
        {t:"It guesses how much something will cost", why:"A price is a number, and a classifier doesn’t predict numbers."},
        {t:"It chooses a group from a list", ok:true, why:"A classifier decides which group something belongs to, for example spam or not spam."},
        {t:"It keeps old messages in order of date", why:"Putting messages in order of date is ordinary sorting. No learning is needed."},
        {t:"It writes a new message", why:"A language model writes new messages. A classifier doesn’t."}
      ]
    },
    {
      id:"t6u4-q20",
      lesson:"t6u4-l4",
      level:1,
      q:"A café uses a rule to guess how many bowls of soup it will sell. What is a “miss” of this rule?",
      options:[
        {t:"An evening when the café was closed", why:"A miss isn’t about closed evenings. It compares a guess with the real number."},
        {t:"A customer who came to the café and left without buying any soup", why:"The model doesn’t count those people."},
        {t:"The distance between the rule’s guess and the real number", ok:true, why:"The miss shows how far the guess is from the truth. Training looks for numbers that make it small."},
        {t:"A mistake in the café’s accounts", why:"The café’s accounts are right. The guess is what’s wrong."}
      ]
    },
    {
      id:"t6u4-q21",
      lesson:"t6u4-l4",
      level:2,
      q:"Word scores: goal +2, team +1, oven −2, sugar −1. Above zero means “sport.” What does the model say for “Our team left the oven on”?",
      options:[
        {t:"Sport, with a total of +1", why:"You counted “team” but not “oven.”"},
        {t:"Sport, with a total of +3", why:"“Oven” takes 2 away. It doesn’t add."},
        {t:"Cooking, with a total of −2", why:"You counted “oven” but not “team.” Both words have a score."},
        {t:"Cooking, with a total of −1", ok:true, why:"“Team” adds 1 and “oven” takes 2 away: +1 − 2 = −1. The total is below zero."}
      ]
    },
    {
      id:"t6u4-q22",
      lesson:"t6u4-l4",
      level:2,
      q:"A bus company wants to tell passengers how many minutes they will wait. What kind of model does it need?",
      options:[
        {t:"One that predicts a number", ok:true, why:"The passengers want to know how many minutes, and minutes are a number."},
        {t:"One that chooses between “early” and “late”", why:"“Early” and “late” are groups, but passengers asked for minutes."},
        {t:"One that writes polite apologies", why:"A model like this produces text, not a time."},
        {t:"One that sorts passengers into groups", why:"Nobody asked about types of passengers."}
      ]
    },
    {
      id:"t6u4-q23",
      lesson:"t6u4-l4",
      level:3,
      q:"A café plans its soup with the rule 6 + 4 × classes, made from evenings with 2 to 6 classes. A festival brings 30 classes. The rule says 126 bowls. What should the café’s manager think?",
      options:[
        {t:"The number is exact, because the rule had a small miss", why:"The small miss was measured on evenings with 2 to 6 classes."},
        {t:"The rule is broken, because 126 is a big number", why:"The rule does the same calculation as always. But it has no experience with 30 classes."},
        {
          t:"It is a weak guess, because no example came near 30 classes",
          ok:true,
          why:"The examples had 2 to 6 classes. With 30, the kitchen, the prices and the crowd may all be different."
        },
        {t:"The rule needs a label such as “busy” to work", why:"The rule predicts a number, so it doesn’t need a label for a group."}
      ]
    },
    {
      id:"t6u4-q24",
      lesson:"t6u4-l4",
      level:3,
      q:"A museum’s model sorts photos into “painting” or “not painting.” It gives a photo of a wallpaper pattern a very high painting score. What is the best explanation?",
      options:[
        {t:"The photo must show a painting that the staff forgot", why:"A high score doesn’t prove that there’s a painting in the photo."},
        {t:"The model likes patterns", why:"The model doesn’t like anything. It only works with numbers."},
        {t:"The threshold was too high", why:"With a higher threshold, the model calls fewer photos a “painting,” so this wouldn’t cause the mistake."},
        {t:"The wallpaper is similar to its examples of paintings", ok:true, why:"The score only measures how similar the photo is to the examples."}
      ]
    },
    {
      id:"t6u4-q25",
      lesson:"t6u4-l5",
      level:1,
      q:"What is test data for?",
      options:[
        {t:"To make the training go faster", why:"The test data isn’t used in training at all."},
        {t:"To replace labels that are wrong", why:"People fix wrong labels earlier, during cleaning and labeling."},
        {t:"To see how a model does on examples it hasn’t seen", ok:true, why:"The test only works if the model hasn’t seen the examples, so they stay hidden."},
        {t:"To give the model more examples that it can learn from later", why:"If the model learned from it, it would become training data, and the test would be spoiled."}
      ]
    },
    {
      id:"t6u4-q26",
      lesson:"t6u4-l5",
      level:1,
      q:"What is overfitting?",
      options:[
        {t:"Using a model that is too expensive", why:"The cost of a model is a different problem."},
        {
          t:"Learning the accidents in the training examples as if they were rules",
          ok:true,
          why:"The model does well on the old examples and worse on new ones, because the accidents don’t appear there."
        },
        {t:"Testing a model too many times", why:"It’s usually sensible to repeat a test."},
        {t:"Giving a model photos that are too large for the small computer that it runs on", why:"Large photos can make a model slow, but this isn’t overfitting."}
      ]
    },
    {
      id:"t6u4-q27",
      lesson:"t6u4-l5",
      level:2,
      q:"A plant app is right for 98% of its training photos and 64% of new photos. What should its makers say?",
      options:[
        {t:"“Our app is 98% accurate.”", why:"The 98% comes from photos that the model had already seen."},
        {t:"“Our app is 81% accurate,” which is the average of the two results", why:"If you mix old and new photos, you hide the problem."},
        {t:"“Our app needs no more photos.”", why:"The big gap suggests that more varied photos would help."},
        {t:"“On new photos, our app is right about 64% of the time.”", ok:true, why:"Users will take new photos, so this figure tells them what to expect."}
      ]
    },
    {
      id:"t6u4-q28",
      lesson:"t6u4-l5",
      level:2,
      q:"In a test of 200 bags, a scanner finds 9 of the 10 bags with a banned item. It also stops 30 bags with nothing wrong. How many false alarms are there?",
      options:[
        {t:"1", why:"You found the number of misses: 10 − 9."},
        {t:"9", why:"The scanner was right about these 9 bags, so they aren’t false alarms."},
        {t:"30", ok:true, why:"The scanner stopped these 30 bags, but there was nothing wrong with them."},
        {t:"39", why:"You counted every bag that was stopped, including the 9 correct ones."}
      ]
    },
    {
      id:"t6u4-q29",
      lesson:"t6u4-l5",
      level:3,
      q:"A model finds broken road signs in photos. All the “broken” photos were taken by one worker with a phone that adds the date in the corner. The model scores 99% in the office. What is the main danger?",
      options:[
        {t:"It may have learned the date in the corner", ok:true, why:"Every “broken” photo has the date in the corner, so the model may only look there. Test it with broken signs photographed by other people."},
        {t:"It has seen too many broken signs", why:"The number of broken signs isn’t the problem. Look at the corner of the picture."},
        {t:"The phone’s photos are too sharp", why:"Sharpness isn’t the strongest difference between the two groups of photos. Look for a clearer one."},
        {t:"99% is too low for road safety", why:"You can’t trust the 99% at all, so it doesn’t matter whether it’s high enough."}
      ]
    },
    {
      id:"t6u4-q30",
      lesson:"t6u4-l5",
      level:3,
      q:"Only 1 in 100 machines in a factory fails each month. A seller’s model is “99% accurate at predicting failures.” What is the best question?",
      options:[
        {t:"Can you make it 100%?", why:"The 99% may already mean nothing. First find out what it hides."},
        {t:"How long did the training take?", why:"The training time doesn’t tell you whether the model finds failures."},
        {t:"Does it use a neural network or an older method?", why:"Any kind of method could have this problem."},
        {t:"How many of the real failures did it find?", ok:true, why:"If a model always says “no failure,” it’s also 99% accurate. But it never finds one."}
      ]
    },
    {
      id:"t6u4-q31",
      lesson:"t6u4-l6",
      level:1,
      q:"What does one artificial neuron do?",
      options:[
        {t:"It stores one example from the training data, so that it can be found again", why:"A neuron holds weights, not examples."},
        {t:"It adds up weighted inputs and compares the total with a limit", ok:true, why:"Each input counts more or less, depending on its weight. A whole network is built from many of these neurons."},
        {t:"It copies the work of one brain cell exactly", why:"An artificial neuron is a very simple version of an old idea about brain cells."},
        {t:"It writes one line of a program", why:"A neuron doesn’t write anything. Numbers go in, and a number comes out."}
      ]
    },
    {
      id:"t6u4-q32",
      lesson:"t6u4-l6",
      level:1,
      q:"What does “deep” mean in “deep learning”?",
      options:[
        {t:"The model understands difficult ideas", why:"The word “deep” doesn’t say anything about understanding."},
        {t:"The training data is kept secret", why:"The word “deep” has nothing to do with secrets."},
        {t:"The network has many layers", ok:true, why:"“Deep” describes the shape of the network, with one layer after another."},
        {t:"The model needs a very long time to answer", why:"Some models do need a long time, but “deep” doesn’t mean that."}
      ]
    },
    {
      id:"t6u4-q33",
      lesson:"t6u4-l6",
      level:2,
      q:"A neuron has the weights rain 3, wind 1, cold 2, and it says “stay home” above 4. Today it is windy and cold, with no rain. What happens?",
      options:[
        {t:"The total is 3, so it doesn’t say “stay home”", ok:true, why:"Add the weights for wind and cold: 1 + 2 = 3. The neuron needs more than 4 to say “stay home.”"},
        {t:"The total is 6, so it says “stay home”", why:"Rain is 0 today, so its 3 isn’t added."},
        {t:"The total is 2, so it asks for more data", why:"You counted how many answers are yes. Add their weights instead."},
        {t:"The total is 5, so it says “stay home”", why:"You added the weights for rain and cold. Today it’s windy and cold."}
      ]
    },
    {
      id:"t6u4-q34",
      lesson:"t6u4-l6",
      level:2,
      q:"A neuron adds the weights of a card’s marked squares and says “right” above 0, else “left.” After a mistake, each marked weight moves by 1. A card that belongs on the right marks C (weight −1) and D (weight 0). What are their new weights?",
      options:[
        {t:"−1 and 0, because the answer was correct", why:"The total was −1, so the neuron said “left,” and that was wrong."},
        {t:"−2 and −1", why:"You moved the weights in the wrong direction. The total has to go up for a right-hand card."},
        {t:"0 and 1", ok:true, why:"The neuron said “left,” but the card is on the right. So both marked squares go up by 1."},
        {t:"1 and 1", why:"Each weight moves by only 1, so C goes from −1 to 0."}
      ]
    },
    {
      id:"t6u4-q35",
      lesson:"t6u4-l6",
      level:3,
      q:"A company says, “We checked every weight in our network, so we can tell you exactly why it refused your photo.” Why should you doubt this?",
      options:[
        {t:"Weights are secret by law", why:"In general, no law makes weights secret."},
        {t:"A network has no weights after training", why:"A network does have weights after training. The training is what sets them."},
        {
          t:"A weight is a number, and it doesn’t contain a reason in words",
          ok:true,
          why:"The company can look at every number and still not know the reason for a decision."
        },
        {t:"Networks never refuse photos", why:"Networks can be used to refuse photos, for example in ID checks."}
      ]
    },
    {
      id:"t6u4-q36",
      lesson:"t6u4-l6",
      level:3,
      q:"A network with 60 million weights gets 100% on its 500 training photos and 55% on new ones. Which explanation fits best?",
      options:[
        {t:"The network has too few weights for 500 photos", why:"The network has far more weights than it needs to remember 500 photos."},
        {t:"The new photos were labeled by a computer", why:"Nothing in the question says that a computer labeled the photos."},
        {t:"The network has only one layer", why:"Nothing in the question says that. Look at the huge number of weights for so few photos."},
        {t:"It had enough weights to memorize the photos", ok:true, why:"The network remembered the photos instead of learning a pattern. This is called overfitting."}
      ]
    },
    {
      id:"t6u4-q37",
      lesson:"t6u4-l7",
      level:1,
      q:"What is a token?",
      options:[
        {t:"A coin that you need to use a chatbot", why:"Some services measure your use in tokens. But a token is a piece of text, not a coin."},
        {t:"A secret number that protects your account", why:"In security, the word has this meaning. In a language model, it means something else."},
        {t:"A piece of text from the model’s fixed list", ok:true, why:"A token can be a word, part of a word or a sign."},
        {t:"A sentence that the model has learned by heart", why:"Tokens are much shorter than a sentence."}
      ]
    },
    {
      id:"t6u4-q38",
      lesson:"t6u4-l7",
      level:1,
      q:"What does an embedding give each word?",
      options:[
        {t:"A dictionary definition", why:"An embedding doesn’t store any definitions."},
        {t:"A list of numbers that works like an address", ok:true, why:"Words that are used in similar ways get addresses that are close to each other."},
        {t:"A mark that shows whether the word is polite", why:"An embedding doesn’t mark words as polite or rude."},
        {t:"A translation into English", why:"Translating a word is a different job."}
      ]
    },
    {
      id:"t6u4-q39",
      lesson:"t6u4-l7",
      level:2,
      q:"A model’s list of word pieces has *un, lock, ed*, *ing* and all letters. How many tokens is “unlocked”?",
      options:[
        {t:"1, because it is one word", why:"The whole word “unlocked” isn’t in the list."},
        {t:"2", why:"“Locked” isn’t in the list, so it must be cut again."},
        {t:"8, one for each letter", why:"You don’t need single letters, because there are larger pieces in the list."},
        {t:"3", ok:true, why:"The word is cut into the largest pieces in the list: un + lock + ed."}
      ]
    },
    {
      id:"t6u4-q40",
      lesson:"t6u4-l7",
      level:2,
      q:"We count how often words appear near other words. Bus: road 5, ticket 4, sing 0. Tram: road 4, ticket 4, sing 0. Choir: road 0, ticket 1, sing 5. What is the total difference between the counts for bus and choir?",
      options:[
        {t:"13", ok:true, why:"Add the differences in the three columns: 5 + 3 + 5 = 13. The two words are far apart."},
        {t:"1", why:"You found the difference between bus and tram."},
        {t:"3", why:"You counted only the ticket column."},
        {t:"15", why:"You added all six counts. Find the differences first."}
      ]
    },
    {
      id:"t6u4-q41",
      lesson:"t6u4-l7",
      level:3,
      q:"You put a 300-page manual into a chatbot and ask about page 2. The answer is wrong, but questions about page 299 work. What is a likely cause?",
      options:[
        {t:"Page 2 has more letters than page 299", why:"The model doesn’t read letter by letter, and one page is only a small part of the text."},
        {t:"The model prefers new information", why:"The model has no preferences."},
        {
          t:"The manual is longer than the context window, so the start was left out",
          ok:true,
          why:"The model can’t use anything outside its context window. You could upload only the chapter you need."
        },
        {t:"The words on page 2 have no embeddings", why:"Every token in the list has an embedding, so this isn’t the cause."}
      ]
    },
    {
      id:"t6u4-q42",
      lesson:"t6u4-l7",
      level:3,
      q:"A company’s search by meaning returns a page about “canceling a class” when people ask about “joining a class.” What is the best explanation?",
      options:[
        {t:"The two pages have the same number of tokens", why:"The length of a page doesn’t decide its address."},
        {t:"The search counts letters, and the words look alike", why:"“Cancel” and “join” don’t look alike."},
        {t:"The page has no address", why:"If the page had no address, it would never appear in the results."},
        {t:"Opposite words can have very similar neighbors", ok:true, why:"Both words appear with class, form, date and fee, so their addresses are close."}
      ]
    },
    {
      id:"t6u4-q43",
      lesson:"t6u4-l8",
      level:1,
      q:"How does a language model write a text?",
      options:[
        {t:"It finds the best page in its training data and copies the useful parts", why:"A language model usually doesn’t copy pages. It produces a new text."},
        {t:"It writes the last sentence first and works backward", why:"The model produces the text from beginning to end."},
        {t:"It chooses one likely piece, adds it, and starts again", ok:true, why:"The model repeats this small step until the whole answer is written."},
        {t:"It asks several people and takes a vote", why:"The model writes the answer without any people."}
      ]
    },
    {
      id:"t6u4-q44",
      lesson:"t6u4-l8",
      level:1,
      q:"What does the word “hallucination” mean for an AI tool?",
      options:[
        {t:"The tool is broken and must be restarted", why:"The program works as usual when this happens, so a restart won’t help."},
        {t:"It produced false content that sounds right", ok:true, why:"The tool produces false content in the same way as a true answer, so both sound right."},
        {t:"It refused to answer a question", why:"When a tool hallucinates, it does almost the opposite, because it gives you an answer."},
        {t:"It repeated the user’s question", why:"It’s annoying when a tool repeats your question, but it isn’t false content."}
      ]
    },
    {
      id:"t6u4-q45",
      lesson:"t6u4-l8",
      level:2,
      q:"After “the,” a tiny model has seen: cat 4, dog 3, moon 1. It always takes the most common follower. What does it write after “the”?",
      options:[
        {t:"dog, because it is in the middle", why:"The order in the list doesn’t matter. The model looks at the counts."},
        {t:"moon, because it is rare and interesting", why:"The model would choose a rare follower only if chance played a part."},
        {t:"cat, every time", ok:true, why:"“Cat” has the highest count. Without chance, the model always chooses it."},
        {t:"cat half of the time and dog the rest", why:"The model would need some chance in its choice for this."}
      ]
    },
    {
      id:"t6u4-q46",
      lesson:"t6u4-l8",
      level:2,
      q:"Which question is most likely to get a made-up answer from a chatbot with no search?",
      options:[
        {t:"What is the capital of Kenya?", why:"A very large number of texts mention the capital of Kenya."},
        {t:"How do I say “thank you” and “good morning” in Spanish?", why:"These phrases are extremely common in training text."},
        {t:"Why does ice float on water?", why:"School texts explain this many times."},
        {
          t:"Who won last spring’s chess cup in a small town?",
          ok:true,
          why:"The winner of a small town’s chess cup is a rare fact. It may never have been in the training text."
        }
      ]
    },
    {
      id:"t6u4-q47",
      lesson:"t6u4-l8",
      level:3,
      q:"Model A answers 100 questions: 30 right, 60 wrong, 10 “I don’t know.” Model B: 27 right, 13 wrong, 60 “I don’t know.” You need it for facts in a safety leaflet, and you can look up what is missing. Which is better?",
      options:[
        {t:"A, because it has more right answers", why:"Model A also has 60 wrong answers, and they look the same as the right ones."},
        {t:"B, because its answers are wrong much less often", ok:true, why:"Model B gave 40 answers, and 13 were wrong. Model A gave 90, and 60 were wrong."},
        {t:"A, because it tries harder to help", why:"A wrong fact in a safety leaflet doesn’t help anyone."},
        {
          t:"Both are equal, because neither of them got half of the answers right",
          why:"One model gives many wrong answers, and the other often says “I don’t know.” That makes them very different."
        }
      ]
    },
    {
      id:"t6u4-q48",
      lesson:"t6u4-l8",
      level:3,
      q:"A shop’s assistant is given the return policy as a document. It answers, “You can return shoes within 60 days.” The policy says 30 days for shoes and 60 days for bags. What happened?",
      options:[
        {
          t:"It mixed two lines that were both in its context",
          ok:true,
          why:"The policy has 30 days for shoes and 60 days for bags. A source helps, but the model can still mix likely words that are close together."
        },
        {t:"It couldn’t read the document", why:"The assistant used the number 60, which is in the document, so it could read it."},
        {t:"It took the number from old training data about another shoe shop", why:"This is possible, but 60 is in the policy itself, one line away."},
        {t:"It chose to be generous to customers", why:"The assistant doesn’t try to be generous."}
      ]
    },
    {
      id:"t6u4-q49",
      lesson:"t6u4-l9",
      level:1,
      q:"What does a raw language model do, before the extra training?",
      options:[
        {t:"It refuses most requests", why:"A model learns to refuse later, with feedback."},
        {t:"It answers questions politely", why:"A model learns politeness mostly in the later steps."},
        {t:"It continues the text it is given", ok:true, why:"If you give it a question, it may continue with more questions."},
        {t:"It searches the web for a page with the answer", why:"A raw model can’t search the web. Search is a separate tool."}
      ]
    },
    {
      id:"t6u4-q50",
      lesson:"t6u4-l9",
      level:1,
      q:"What is a system prompt?",
      options:[
        {t:"The first message that a user types", why:"The first message that a user types is the user’s own message."},
        {t:"Instructions from the company that runs the service", ok:true, why:"The company writes these instructions for the assistant. Users usually don’t see them."},
        {t:"A test that checks for viruses", why:"It has nothing to do with viruses."},
        {t:"The list of web pages that the maker used for training", why:"The pages that a model learned from are called training data."}
      ]
    },
    {
      id:"t6u4-q51",
      lesson:"t6u4-l9",
      level:2,
      q:"While a model was being trained with feedback, the judges always preferred longer answers, even when the extra lines said nothing new. What will the model probably do?",
      options:[
        {t:"Write shorter answers, to save time", why:"The judges didn’t reward short answers."},
        {t:"Refuse questions that can be answered in a few words", why:"The judges didn’t reward refusing either."},
        {t:"Learn more facts to fill the space", why:"When judges prefer one answer to another, the model doesn’t learn any new facts."},
        {t:"Write long answers, with little extra content", ok:true, why:"The judges chose long answers, so the model learned to write them, even with little to say."}
      ]
    },
    {
      id:"t6u4-q52",
      lesson:"t6u4-l9",
      level:2,
      q:"An airline’s assistant won’t give a recipe for soup. The same model does so in another app. What is the most likely reason?",
      options:[
        {t:"The airline’s system prompt limits the subject", ok:true, why:"The airline has told its assistant what to talk about. The same model behaves differently under other instructions."},
        {t:"The airline’s model was never trained on food", why:"Both apps use the same model, so its training is the same."},
        {t:"The recipe is a secret", why:"The recipe isn’t secret, because the other app gave it without a problem."},
        {t:"The user asked in the wrong language", why:"Nothing in the question suggests a problem with the language."}
      ]
    },
    {
      id:"t6u4-q53",
      lesson:"t6u4-l9",
      level:3,
      q:"A clinic wants an assistant that never gives a dose for a medicine. It writes “Never give doses” in the system prompt. Is that enough?",
      options:[
        {t:"Yes, because the model must obey its system prompt", why:"A system prompt makes the model likely to do something, but it can’t guarantee it."},
        {t:"Yes, if the sentence is in capital letters", why:"The model can still give a dose, even if the sentence is in capital letters."},
        {t:"No, because system prompts are public", why:"System prompts usually aren’t public, and that isn’t the problem here."},
        {
          t:"No: it also needs tests, and a check that stops doses from being shown",
          ok:true,
          why:"The model may not always follow the instruction. The risk is serious, so the clinic needs more than one safeguard."
        }
      ]
    },
    {
      id:"t6u4-q54",
      lesson:"t6u4-l9",
      level:3,
      q:"A company replaces its 40 trained judges with thousands of quick thumbs-up clicks from users. Complaints about flattery rise, but the scores are excellent. What is the best explanation?",
      options:[
        {t:"The scores were calculated wrongly", why:"The scores may be calculated correctly. The problem is what they measure."},
        {
          t:"The users are less careful than the judges, so the clicks are mostly random",
          why:"Nothing suggests that the clicks are random. Users click on what feels good at that moment."
        },
        {
          t:"The clicks reward pleasant answers, and the model learned to be pleasant",
          ok:true,
          why:"A good score shows that people clicked. It doesn’t show that the answers were right."
        },
        {t:"The model has stopped learning", why:"The model learned very well, but the clicks taught it to flatter people."}
      ]
    },
    {
      id:"t6u4-q55",
      lesson:"t6u4-l10",
      level:1,
      q:"What does a diffusion model learn during training?",
      options:[
        {t:"To store pictures in alphabetical order", why:"A diffusion model doesn’t keep an ordered collection of pictures."},
        {t:"To find the noise in a damaged picture", ok:true, why:"The model learns to find noise. Then it can remove noise step by step and create a new picture."},
        {t:"To take better photos with a phone", why:"A diffusion model learns from pictures that already exist. It doesn’t help you take photos."},
        {t:"To name the painter of a picture", why:"A model that names the painter would be a classifier."}
      ]
    },
    {
      id:"t6u4-q56",
      lesson:"t6u4-l10",
      level:1,
      q:"How is a sound recording stored as numbers?",
      options:[
        {t:"One number for each word", why:"A recording doesn’t separate the words."},
        {t:"Three numbers for each color", why:"The three numbers for each color belong to pictures, not sound."},
        {t:"One number for each speaker, stored next to the person’s name", why:"One number isn’t enough to hold a voice."},
        {t:"Many measurements of the sound wave in each second", ok:true, why:"The computer measures the sound wave again and again, often 16,000 times a second or more for speech."}
      ]
    },
    {
      id:"t6u4-q57",
      lesson:"t6u4-l10",
      level:2,
      q:"A small picture has 100 × 50 dots and three numbers for each dot. How many numbers is that?",
      options:[
        {t:"15,000", ok:true, why:"Multiply to get the dots: 100 × 50 = 5,000. Each dot has three numbers, and 5,000 × 3 = 15,000."},
        {t:"5,000", why:"You found the number of dots. Each one has three numbers."},
        {t:"450", why:"You added 100 and 50 before you multiplied by 3. Multiply all three."},
        {t:"150", why:"You added 100 + 50. Multiply them, and remember the three numbers for each dot."}
      ]
    },
    {
      id:"t6u4-q58",
      lesson:"t6u4-l10",
      level:2,
      q:"You ask an image tool for “a birthday cake with no candles.” The picture shows candles. What should you try?",
      options:[
        {t:"Write “NO candles” in capital letters", why:"The word “candles” is still there, and it still pulls the picture toward candles."},
        {t:"Use a longer sentence that explains why candles are dangerous on a cake", why:"A longer sentence like this only adds more words about candles."},
        {
          t:"Describe what you want, such as “a plain cake with only white cream”",
          ok:true,
          why:"Captions say what’s in a picture, so tell the tool what you want to see."
        },
        {t:"Send the same request ten times", why:"You may be lucky, but the word “candles” is still in your request."}
      ]
    },
    {
      id:"t6u4-q59",
      lesson:"t6u4-l10",
      level:3,
      q:"A school trains its staff to find fake pictures by looking for strange hands and bad spelling. Why is this a weak plan?",
      options:[
        {t:"Hands are too small to see on a phone", why:"You can zoom in on a phone, so size isn’t the main problem."},
        {t:"Real photos never have strange hands", why:"Real photos sometimes do have strange hands, and this makes the test even weaker."},
        {t:"Spelling mistakes are found only in real photos", why:"Spelling mistakes can appear in both real and fake pictures."},
        {
          t:"Better tools make fewer mistakes, so a clean picture proves nothing",
          ok:true,
          why:"New tools may get hands and spelling right. If the staff check the source, this keeps working when the tools improve."
        }
      ]
    },
    {
      id:"t6u4-q60",
      lesson:"t6u4-l10",
      level:3,
      q:"A video model makes a film of a ball rolling behind a box. The ball comes out with a different color. What does this show?",
      options:[
        {t:"The model ran out of colors", why:"A video model can produce any color, so it didn’t run out."},
        {
          t:"It learned how videos look, and it doesn’t keep track of objects as we do",
          ok:true,
          why:"When the ball is hidden behind the box, the model can easily lose its details between frames."
        },
        {t:"The training videos had wrong labels for the colors of balls and other toys", why:"A few labels may have been wrong, but this doesn’t explain the mistake."},
        {t:"The model understands that balls can change", why:"The model has no idea of what a ball is."}
      ]
    }
  ]
});
