/* Technology and Society · Unit 1 · Thinking about technology */
ICA.addUnit({
  id:"t7u1",
  track:"t7",
  n:1,
  title:"Thinking about technology",
  icon:"🧭",
  blurb:"Do tools change us, or do we change them? Use real cases, from bicycles and printing to wells, fuel and brain headsets, to learn how technology and people shape each other. Then study any object, old or new, with five good questions.",
  goals:[
    "Explain how technology and people shape each other, with evidence for both sides",
    "Keep what makers intended apart from what a design does",
    "Use history to test big claims about new tools",
    "Notice who a design was made for, and who was left out",
    "Map effects before they happen, and tell a surprise from an ignored warning",
    "Ask five questions about any technology, and say what would change your mind"
  ],
  read:[
    {
      book:"dighum",
      where:"Chapter 11, “Are We in Control?” (Edward A. Lee)",
      note:"A short, clear chapter on people and technology developing together."
    },
    {book:"soc", where:"Section 8.1, “Technology Today”, and Section 8.4, “Theoretical Perspectives on Media and Technology”"}
  ],
  checkpoint:["t7u1-q02", "t7u1-q05", "t7u1-q09", "t7u1-q12", "t7u1-q15", "t7u1-q17", "t7u1-q21", "t7u1-q23", "t7u1-q27", "t7u1-q29", "t7u1-q33", "t7u1-q36"],
  cpBank:[
    {
      id:"t7u1-cp01",
      lesson:"t7u1-l1",
      level:1,
      q:"Which sentence shows **social shaping** at work?",
      options:[
        {t:"“Once lifts were invented, tall buildings were certain to follow.”", why:"In this sentence, the invention decides everything. That idea is called determinism."},
        {
          t:"“Residents, builders and shop owners argued for years about how high buildings should be.”",
          ok:true,
          why:"Several groups with different interests argue here, and together they decide what the technology becomes."
        },
        {
          t:"“Lifts are fast, safe and cheap to run in most of the modern buildings in our city.”",
          why:"This sentence describes the machine, but it doesn’t say who shaped it."
        },
        {t:"“No city can escape the tall building.”", why:"The speaker thinks that people have no choice, and that’s determinism."}
      ]
    },
    {
      id:"t7u1-cp02",
      lesson:"t7u1-l3",
      level:1,
      q:"Which one is an example of a **general-purpose technology**?",
      options:[
        {t:"A machine that puts the lids on jam jars in one factory", why:"This machine does one job in one kind of factory."},
        {t:"A song that is known in many countries", why:"A song can be popular everywhere, but you can’t use it as a tool for many kinds of work."},
        {t:"A key that opens one kind of door", why:"A key like this has only one purpose."},
        {t:"Electric power, used in homes, farms, hospitals and factories", ok:true, why:"Almost every kind of work can use electric power."}
      ]
    },
    {
      id:"t7u1-cp03",
      lesson:"t7u1-l6",
      level:1,
      q:"A student asks about a new school scanner: “If it reads a card wrongly, who can correct the mistake?” Which of the five questions is this?",
      options:[
        {t:"Repair", ok:true, why:"The student wants to know what happens when something goes wrong, and who can fix it."},
        {t:"Purpose", why:"A question about purpose would ask what problem the scanner solves."},
        {t:"Spread", why:"A question about spread would ask what happens if every school has a scanner."},
        {t:"Design", why:"A question about design would ask what the scanner makes easy or hard."}
      ]
    },
    {
      id:"t7u1-cp04",
      lesson:"t7u1-l2",
      level:2,
      q:"A museum’s audio guide has a volume button that is hard to press. Visitors with arthritis, a painful joint disease, give up. The museum says, “We never meant to exclude anyone.” What is the best comment?",
      options:[
        {t:"The museum is lying, because the effect proves the intention", why:"You can’t tell from an effect alone what anybody intended."},
        {t:"The complaint is false, because the museum meant well and paid for the guides", why:"The museum may have meant well, but the button is still hard to press."},
        {t:"Both can be true, and the button still needs to be changed", ok:true, why:"The museum can mean well and still have a button that shuts people out. Whatever it intended, it can fix the effect."},
        {t:"The visitors chose the wrong guide, so the design is fine", why:"The visitors used the guide correctly, but the button didn’t fit their hands."}
      ]
    },
    {
      id:"t7u1-cp05",
      lesson:"t7u1-l4",
      level:2,
      q:"A town asks teenagers to choose between two finished plans for a skate park. Which step of user power is this?",
      options:[
        {t:"Told, because the plans were on paper", why:"The town asked the teenagers something, so this is more than being told."},
        {
          t:"Asked, because others made the plans and set the choice",
          ok:true,
          why:"The teenagers can give an opinion on finished plans, but they didn’t help to make them."
        },
        {t:"Leading, because skaters are the main users", why:"The skaters are the main users, but that doesn’t mean that they started the project or own it."},
        {
          t:"Deciding together, because every teenager in the town can speak",
          why:"Every teenager can say something, but they don’t share the decision about the design."
        }
      ]
    },
    {
      id:"t7u1-cp06",
      lesson:"t7u1-l5",
      level:2,
      q:"A bakery gives a prize to the shop with the least food waste. One shop starts to bake very little and turns customers away. What kind of effect is this?",
      options:[
        {t:"Hidden harm, because less waste is bad for the environment", why:"Less food waste is good for the environment, so look at what the shop did to win."},
        {t:"A welcome surprise, because the shop won the prize", why:"The bakery planned the prize, and it isn’t welcome when customers go home without bread."},
        {t:"Foreseen and ignored, because one customer complained to the shop later", why:"The customer complained later. For this kind of effect, someone has to give a warning before."},
        {t:"People respond, because the shop changed what it did to win", ok:true, why:"The shop’s number got better, but customers left without bread. So the shop missed the real goal."}
      ]
    },
    {
      id:"t7u1-cp07",
      lesson:"t7u1-l3",
      level:2,
      q:"A hospital buys a new computer system and prints every page from it, because the doctors still sign on paper. What would the history of factory electricity suggest?",
      options:[
        {
          t:"The system is useless in a hospital, so it should be returned",
          why:"Electric motors were disappointing at first too, but they weren’t useless."
        },
        {
          t:"The gains may come when the signing process changes too",
          ok:true,
          why:"In the factories, the big gains came after people redesigned the work around the machine. The hospital may need to do the same."
        },
        {t:"The gains will come after exactly forty years", why:"History can show you patterns, but it can’t give you dates."},
        {t:"Paper is always better for hospitals", why:"The story of the factories doesn’t support a general rule like this."}
      ]
    },
    {
      id:"t7u1-cp08",
      lesson:"t7u1-l1",
      level:2,
      q:"Suppose the same homework app is used in two schools. In one, students help each other more. In the other, they work alone more. What does this support the most?",
      options:[
        {
          t:"The effect of a tool depends on how people around it use it",
          ok:true,
          why:"Both schools have the same tool, so the difference must come from the people and their rules."
        },
        {t:"The app decides how students behave", why:"If the app decided this, students in both schools would behave in a similar way."},
        {t:"The app has no effect in either school", why:"Students changed what they do in both schools, but in different directions."},
        {t:"One of the schools must have reported false results", why:"Two schools can get different results even when both reports are true."}
      ]
    },
    {
      id:"t7u1-cp09",
      lesson:"t7u1-l5",
      level:3,
      q:"Imagine that a paint sold since 2024 is found to make birds ill. The maker’s 2024 tests looked at people and fish only, and one tester had written “birds?” in the notes. Which conclusion is the most careful?",
      options:[
        {t:"The maker planned to hurt birds, since the notes mention them", why:"The question in the notes shows that someone had a doubt. It doesn’t show a plan."},
        {
          t:"Nobody could have known, since the tests on people and fish were done well and both were fine",
          why:"The word “birds?” in the notes shows that someone had already thought about them."
        },
        {
          t:"The harm was not planned, but there was a sign, and somebody should have followed it",
          ok:true,
          why:"This conclusion keeps two things apart, what the maker wanted and what it could have known. It also uses the evidence in the notes."
        },
        {t:"The maker has no duty, because birds don’t buy paint", why:"Harm to others still counts, even if they aren’t customers. This is the idea of an externality."}
      ]
    },
    {
      id:"t7u1-cp10",
      lesson:"t7u1-l6",
      level:3,
      q:"A city tests delivery robots on two streets for three months, with a phone number for complaints and a date to decide. Which two ideas from this unit does the plan join?",
      options:[
        {t:"Neutral tools, and the default user in the designer’s mind", why:"The plan doesn’t say anything about neutral tools or about the users that somebody imagined."},
        {t:"The control dilemma, and keeping a way back", ok:true, why:"The city learns while there are only a few robots and it’s still easy to change something."},
        {t:"Determinism, and the end of human choice", why:"The city has set a date to decide, so it still has a choice."},
        {t:"The curb-cut effect, and movable type", why:"You won’t find either of these ideas in the plan."}
      ]
    },
    {
      id:"t7u1-cp11",
      lesson:"t7u1-l4",
      level:3,
      q:"A bank’s app was tested only by its young staff. Older customers now make mistakes on the payment page. The bank says, “It’s a neutral tool. They should learn.” Which reply uses **two** lessons well?",
      options:[
        {t:"“Old people can’t learn apps, so close the app.”", why:"This reply is unfair to older people, and closing the app doesn’t help anybody."},
        {t:"“The bank wanted older customers to lose money.”", why:"This reply accuses the bank of a bad intention, but the story doesn’t mention one."},
        {t:"“All apps are the same, so try a different bank.”", why:"This reply doesn’t ask how the app could be designed better."},
        {
          t:"“You chose the testers, so the design fits them. Test it with older customers.”",
          ok:true,
          why:"This reply uses the idea of the default user, and also the idea that designs carry choices."
        }
      ]
    },
    {
      id:"t7u1-cp12",
      lesson:"t7u1-l3",
      level:3,
      q:"A speaker says, “Print spread ideas and changed Europe, so this new network will bring knowledge to everyone.” Which question tests the comparison the best?",
      options:[
        {
          t:"“What had to exist besides the press, and does it exist for this network?”",
          ok:true,
          why:"This question looks for the other conditions, such as readers, trust, prices and rules."
        },
        {
          t:"“Was Gutenberg a better engineer than the people who built this new network?”",
          why:"The comparison doesn’t depend on how good the engineers were."
        },
        {t:"“How many pages could a press print in one day?”", why:"The number of pages is a detail about the press. It doesn’t test what the speaker says about the network."},
        {t:"“Do you like reading books more than reading on a screen?”", why:"What someone likes to read isn’t evidence for or against the speaker’s claim."}
      ]
    }
  ],
  lessons:[
    {
      id:"t7u1-l1",
      title:"Does technology shape us, or do we shape it?",
      minutes:55,
      goals:[
        "Explain two opposite views of technology and society, each in its strongest form",
        "Use a real case to show how users can change a tool",
        "Say what kind of evidence would support or weaken each view",
        "Rewrite a sweeping sentence about technology so that it can be checked"
      ],
      hook:{
        q:"In the mid-2000s, a phone service was tested in Kenya. It was first planned to help people do one thing. Within a few years, millions used it for something else. What was it first planned for?",
        options:["Paying back small loans", "Sending money to family in other towns", "Paying for goods in supermarkets"],
        answer:0,
        reveal:"**Paying back small loans.** The service was M-Pesa. After testing it with customers, the company offered something different: sending money to other people. Who shaped this technology, the makers or the users? This lesson gives you better ways to ask."
      },
      learn:[
        {
          h:"A loan tool that became something else",
          body:[
            {lead:"“Send money home.” With these three words, the phone company Safaricom launched M-Pesa in Kenya in March 2007."},
            "The first plan was different. In the pilots, which began in 2004 and 2005, the idea was that borrowers would pay back small loans by phone. Fewer than 500 customers took part. Market testing then led the company to a new main purpose: sending money from person to person.",
            "Many Kenyan families had a member working in a city and relatives in a village. Before M-Pesa, money often traveled with a bus company or through the post office. By January 2010, M-Pesa had 9 million registered customers, about 40% of Kenyan adults, according to a 2010 paper by Ignacio Mas and Dan Radcliffe.",
            "Mobile money also had a simpler cousin. Reports from several African countries describe people who sent prepaid **airtime**, or calling credit, to each other. The receiver could use it, or sometimes sell it, so it worked a little like money. In Rwanda, three economists studied phone records from the time around a 2008 earthquake. They found that people sent airtime to phone users in the area that was hit. In the Philippines, the company Smart started its own service for passing on calling credit, Pasa-Load, in December 2003.",
            "So who made mobile money? Engineers wrote the software. Customers showed what it was good for. Kenya’s central bank allowed a phone company to run it. Each of them shaped the result."
          ]
        },
        {
          h:"Two big answers",
          body:[
            "People have argued about this question for a long time. There are two classic answers.",
            "**[[tas-technological-determinism|Technological determinism]]** says that technology follows its own path, and society has to follow. In 1967 the economist Robert Heilbroner asked the question in the title of a famous article: “Do Machines Make History?” His answer was a careful, limited yes.",
            "**[[tas-social-shaping|Social shaping]]** says that people decide what a technology becomes. Groups with different needs, money and power argue over it, and the winner’s version starts to look “natural” later.",
            {
              table:[
                ["", "Technology drives change", "People steer technology"],
                [
                  "Main claim",
                  "New tools open paths and close others, whatever we intended",
                  "Every tool could have been different, and people chose"
                ],
                [
                  "Strongest evidence",
                  "Similar changes follow the same tool in very different countries",
                  "The same tool is used differently in different places"
                ],
                [
                  "A serious defender would say",
                  "“Once a tool exists and rivals use it, refusing it has a high price.”",
                  "“A tool does nothing until somebody pays for it, sells it, allows it and uses it.”"
                ],
                ["What it helps you see", "Effects that nobody voted for", "Choices that are hidden in the final product"]
              ]
            }
          ]
        },
        {
          h:"The strongest case that technology drives change",
          body:[
            "Start with fish. In the late 1990s and early 2000s, mobile phone networks reached the coast of Kerala, in southern India, one area after another. Fishing crews could now call from the boat and ask which market had buyers.",
            "The economist Robert Jensen compared areas before and after phones arrived. In his 2007 study, prices in different markets became much more alike. Fewer fish were thrown away. Both fishers and buyers gained. No government campaign told people to do this. The tool made a new action easy, and many people took it.",
            "Defenders of this view add a second point: pressure. Once most shops take cards, a shop that doesn’t may lose customers. Once most employers want applications online, a person without internet access is shut out. You may be free to refuse, but refusing costs you more each year."
          ]
        },
        {
          h:"The strongest case that people steer it",
          body:[
            "Now look at the same coast again. Janaki Srinivasan and Jenna Burrell visited fishers in Kerala and published “Revisiting the fishers of Kerala” in 2013. They found that phones mattered, but that their effects depended on local conditions. Many crews sold through agents who had lent them money. A crew in debt couldn’t simply sell to the best price on the phone. In 2016 Jacques Steyn went further. He argued that the famous claims about Kerala’s phones leave out too much of the local situation.",
            "The bicycle gives a second example. The high-wheel bicycle of the 1870s was fast, but the rider was far above the ground. For sporty young men, danger was part of the fun. Many women, older people and careful riders saw an unsafe machine that wasn’t made for them.",
            "In 1984 the sociologists Trevor Pinch and Wiebe Bijker used this story in a well-known article. They argued that different groups saw *different* bicycles, and that the modern form won only after a struggle. In 1885 John Kemp Starley of England built a safety bicycle with two wheels of similar size. Air-filled tires followed in the late 1880s, and far more people could ride.",
            "Defenders of this view say: the “obvious” bicycle on your street was not obvious at all. People argued their way to it."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            {h:"Your turn 1"},
            "Imagine that you read these three sentences in one day. For each, decide which view it assumes: technology drives change, or people steer it. Then write one question that could test it.",
            {
              ol:[
                "“Phones have destroyed conversation.”",
                "“This app is popular only because the company spent a fortune on ads.”",
                "“Remote work was always going to happen once video calls were good enough.”"
              ]
            },
            "A model is at the start of the next part."
          ]
        },
        {
          h:"A middle path: what a tool makes easy",
          body:[
            "**Check Your turn 1.** Sentence 1 assumes that technology drives change. A test question: “Do families who use phones a lot talk less than they did before?” Sentence 2 assumes that people steer it: here, a company with money. A test: “Did other apps with large ad budgets fail?” Sentence 3 assumes that technology drives change. A test: “Did all companies with good video calls allow remote work?” Some didn’t, so good calls can’t be the whole reason.",
            "Many researchers now take a position between the two. They use the word [[affordance]]: what an object lets a person do. A phone *affords* sending a message in secret, or calling from a boat. It doesn’t force anyone to do it. A tool makes some acts easy, some hard and some impossible. People then choose, with the money, rules and habits they have.",
            "The computer scientist Edward A. Lee describes people and technology as changing together, each pushing the other. The diagram shows M-Pesa in this way.",
            {
              fig:"<svg viewBox=\"0 0 340 322\"><defs><marker id=\"t7u1a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-panel\" x=\"14\" y=\"8\" width=\"262\" height=\"50\" rx=\"9\" stroke-width=\"2\"/><text x=\"145\" y=\"29\" text-anchor=\"middle\">Makers build a tool</text><text class=\"s\" x=\"145\" y=\"47\" text-anchor=\"middle\">for paying back small loans</text><rect class=\"d-gold\" x=\"14\" y=\"86\" width=\"262\" height=\"50\" rx=\"9\" stroke-width=\"2\"/><text x=\"145\" y=\"107\" text-anchor=\"middle\">The tool makes some acts easy</text><text class=\"s\" x=\"145\" y=\"125\" text-anchor=\"middle\">moving money by text message</text><rect class=\"d-sage\" x=\"14\" y=\"164\" width=\"262\" height=\"50\" rx=\"9\" stroke-width=\"2\"/><text x=\"145\" y=\"185\" text-anchor=\"middle\">People find their own uses</text><text class=\"s\" x=\"145\" y=\"203\" text-anchor=\"middle\">sending money to family</text><rect class=\"d-lup\" x=\"14\" y=\"242\" width=\"262\" height=\"68\" rx=\"9\" stroke-width=\"2\"/><text x=\"145\" y=\"263\" text-anchor=\"middle\">Daily life changes</text><text class=\"s\" x=\"145\" y=\"281\" text-anchor=\"middle\">shops become cash points,</text><text class=\"s\" x=\"145\" y=\"298\" text-anchor=\"middle\">and new needs appear</text><path class=\"d-ink\" d=\"M145 58 V84\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t7u1a)\"/><path class=\"d-ink\" d=\"M145 136 V162\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t7u1a)\"/><path class=\"d-ink\" d=\"M145 214 V240\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t7u1a)\"/><path class=\"d-ink\" d=\"M276 276 H312 V33 H279\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t7u1a)\"/><text class=\"s\" x=\"0\" y=\"0\" text-anchor=\"middle\" transform=\"translate(328 155) rotate(90)\">makers change the tool</text></svg>",
              alt:"Four boxes from top to bottom. Makers build a tool for paying back small loans. The tool makes some acts easy, such as moving money by text message. People find their own uses, such as sending money to family. Daily life changes: shops become cash points, and new needs appear. An arrow goes from the last box back to the first and is labeled: makers change the tool.",
              cap:"The arrow on the right is easy to forget. It is where users become part of the design."
            },
            "So a better question than “Which side is right?” is “How much, in this case, and through which step?”"
          ]
        },
        {
          h:"What evidence could change your mind?",
          body:[
            "This debate isn’t only a matter of taste. In any one case, facts can move you toward one side.",
            {
              table:[
                ["If you find this…", "…it supports"],
                ["The same change follows the tool in places with different laws and cultures", "Technology drives change"],
                ["The tool arrives in two places and has opposite effects", "People steer it"],
                ["The change had started before the tool arrived", "Something else is part of the cause"],
                ["Makers planned one use, and users made another one normal", "People steer it, and users matter as well as makers"]
              ]
            },
            {h:"Your turn 2"},
            "Suppose somebody says, “Messaging apps ended the phone call.” Write a version that could be checked. Name a group, a place, a time and something to measure. A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn 2, and where you’ll see this",
          body:[
            {
              ex:"“Between 2010 and 2025, adults under 30 in my country made fewer voice calls each week, and sent more messages.”",
              label:"A model answer"
            },
            "This version may be true or false, but someone could look it up. It also leaves the *cause* open. Fewer calls and more messages could have a shared cause, such as cheaper data plans.",
            {h:"Where you’ll see this"},
            {
              list:[
                "**News headlines** with a machine as the subject: “AI is taking over offices.” Ask which people decided to buy it, and why.",
                "**Company launches:** “This changes everything.” Look for the users who haven’t agreed yet.",
                "**Family rules:** “That’s just how phones are.” Some of it is design, and some of it is a setting you can change (see {{attention-design}}).",
                "**Your own habits:** a photo of a parking sign, used as a note, is a use that you added."
              ]
            }
          ]
        },
        {
          h:"Common mistakes, and key terms",
          body:[
            {
              table:[
                ["Mistake", "Better"],
                ["“It was inevitable.”", "Ask what else was tried, and why it lost."],
                ["“Technology is just a tool, so it changes nothing.”", "A tool changes what is easy. That can change what most people do."],
                ["“After the tool, therefore because of the tool.”", "Check whether the change had already begun."],
                ["Talking about “society” as one person", "Name the groups: makers, users, shops, regulators, people without access."]
              ]
            },
            {terms:["tas-technological-determinism", "tas-social-shaping", "affordance"]}
          ]
        }
      ],
      try:[
        {
          id:"t7u1-l1-x1",
          after:0,
          type:"mcq",
          q:"What does the story of M-Pesa’s first years show most clearly?",
          options:[
            {
              t:"Phone companies can’t predict anything about their customers",
              why:"The company tested its idea and learned from the test, so it could predict better afterward."
            },
            {
              t:"A product’s main use can change after people try it",
              ok:true,
              why:"M-Pesa was first planned for loan payments. After the tests, people mainly used it to send money."
            },
            {
              t:"Mobile money works in the same way in every country",
              why:"The story is about one country, with its own families, shops and regulator."
            },
            {t:"Customers wrote the software for the service themselves", why:"Engineers wrote the software, and customers showed them what it was useful for."}
          ]
        },
        {
          id:"t7u1-l1-x2",
          after:1,
          type:"sort",
          q:"Which view does each sentence assume?",
          buckets:["Technology drives change", "People steer technology"],
          items:[
            {t:"“Television made families stop talking at dinner.”", b:0, why:"In this sentence, the television is the one that acts."},
            {t:"“We got wide roads because car owners organized and asked for them.”", b:1, why:"The cause here is a group of people with a goal."},
            {
              t:"“Once cheap cameras exist, private life is over.”",
              b:0,
              why:"The speaker says that the tool leads straight to the result and that people have no choice in between."
            },
            {
              t:"“The same tablet was a success in one school and a failure in the next, because of the teachers.”",
              b:1,
              why:"Both schools have the same tablet, so the people are the reason for the difference."
            },
            {
              t:"“Every company will have to use this software, whether it likes it or not.”",
              b:0,
              why:"This is the argument from pressure. A company that refuses would pay too high a price."
            },
            {
              t:"“Our bus app has large buttons because older riders asked for them.”",
              b:1,
              why:"A group of users needed something, and that’s the cause in this sentence."
            }
          ]
        },
        {
          id:"t7u1-l1-x3",
          after:3,
          type:"match",
          q:"Match each finding or event with what it is evidence for.",
          pairs:[
            [
              "Prices in different fish markets became more alike after phones arrived",
              "A tool can change what many people do, without a campaign",
              "Jensen found this in Kerala in 2007."
            ],
            [
              "Fishing crews in debt had to sell to the agent who lent them money",
              "Local conditions limit what a tool can change",
              "Srinivasan and Burrell reported this after their visit in 2013."
            ],
            [
              "Sporty riders liked the high-wheel bicycle, and others found it unsafe",
              "Different groups can see the same object differently",
              "Pinch and Bijker made this point in 1984."
            ],
            [
              "A central bank allowed a phone company to move money",
              "Rules shape a technology too",
              "Without the bank’s decision, M-Pesa couldn’t have grown in the same way."
            ]
          ]
        },
        {
          id:"t7u1-l1-x4",
          after:5,
          type:"mcq",
          q:"A bench in a park **affords** sitting. Which sentence uses the idea of an affordance correctly?",
          options:[
            {t:"The bench makes everybody in the park sit down", why:"An affordance is only a possibility, so nobody has to use it."},
            {
              t:"The bench has no effect, because people choose for themselves where to sit",
              why:"The bench does have an effect, because it’s now easy to sit in that place."
            },
            {
              t:"The bench was designed badly if anyone sleeps on it",
              why:"A bench may also afford sleeping, whether or not the designer planned it."
            },
            {
              t:"The bench makes sitting easy, and people decide whether to sit",
              ok:true,
              why:"This sentence says both what the bench allows and what people choose."
            }
          ]
        },
        {
          id:"t7u1-l1-x5",
          after:6,
          type:"mcq",
          q:"Someone says, “Video calls caused people to move out of our capital city.” Which finding would weaken this claim the most?",
          options:[
            {
              t:"People had been leaving the city for eight years before video calls became common",
              ok:true,
              why:"If people started leaving before the tool came, the tool can’t have started the change. It might still have made it faster."
            },
            {
              t:"Many of the people who left the city own a good laptop with a camera and a microphone",
              why:"This fits the claim, so it doesn’t weaken it."
            },
            {
              t:"Some people enjoy video calls and others find them tiring",
              why:"People can like or dislike video calls, but that doesn’t tell you why they moved."
            },
            {
              t:"Video calls are now cheaper than they were ten years ago",
              why:"Lower prices could even support the claim, because more people could use video calls."
            }
          ]
        },
        {
          id:"t7u1-l1-x6",
          type:"explain",
          q:"Choose one thing you use in a way its makers probably didn’t plan. Explain what the tool makes easy, what you added, and what this shows about the question in the title.",
          size:"4–6 sentences",
          model:"I use the timer on my oven to end my study sessions. The oven makes it easy to hear a loud signal from another room, and it has no messages to distract me. The makers planned it for food. I added a use because of a need I had, so people do steer their tools. But I could only do it because the oven had a loud timer in the first place. The tool gave me a possibility, and I chose what to do with it.",
          points:[
            "Names a real object and an unplanned use",
            "Says what the object makes easy",
            "Says what the user added or decided",
            "Links the example to both views, or to the idea of an affordance"
          ]
        }
      ],
      apply:{
        intro:"Collect three real sentences about technology and test them. A news site, an advertisement or a family conversation will do. Leave out names of private people.",
        tasks:[
          {
            t:"Find the hidden view, and make it checkable",
            how:[
              "Write down three sentences in which a technology does something to people, or people do something with a technology.",
              "Next to each one, write which view it assumes.",
              "Choose the most sweeping sentence. Rewrite it with a group, a place, a time and something to measure.",
              "Write one finding that would support your version, and one that would weaken it."
            ],
            write:"Sentence 1… View… Sentence 2… View… Sentence 3… View… My checkable version… It would be supported by… It would be weakened by…"
          }
        ],
        proof:"Three sentences with the view each one assumes, and one rewritten claim with evidence for and against."
      },
      read:[
        {book:"dighum", where:"Chapter 11, “Are We in Control?” (Edward A. Lee)", note:"Argues that people and technology develop together."},
        {book:"soc", where:"Section 8.1, “Technology Today”"}
      ],
      sources:[
        {
          t:"Mas, I. and Radcliffe, D. (2010), Mobile Payments go Viral: M-PESA in Kenya, World Bank",
          url:"https://documents1.worldbank.org/curated/en/638851468048259219/pdf/543380WP0M1PES1BOX0349405B01PUBLIC1.pdf"
        },
        {
          t:"Blumenstock, J. E., Eagle, N. and Fafchamps, M. (2016), Airtime Transfers and Mobile Communications: Evidence in the Aftermath of Natural Disasters, Journal of Development Economics (Rwanda; authors’ version)",
          url:"https://web.stanford.edu/~fafchamp/earthquakes.pdf"
        },
        {
          t:"Rea, S. C. and Nelms, T. C. (2017), Mobile Money: The First Decade, Institute for Money, Technology and Financial Inclusion, University of California, Irvine",
          url:"https://www.imtfi.uci.edu/files/docs/2017/Rea_Nelms_Mobile%20Money%20The%20First%20Decade%202017_3.pdf"
        },
        {
          t:"The Philippine Star (December 29, 2003), Smart launches Pasa-Load",
          url:"https://www.philstar.com/business/2003/12/29/233286/smart-launches-pasa-load"
        },
        {
          t:"Heilbroner, R. L. (1967), Do Machines Make History?, Technology and Culture",
          url:"https://www.cs.ucdavis.edu/~koehl/Teaching/ECS188/PDF_files/Heilbroner.pdf"
        },
        {
          t:"Pinch, T. J. and Bijker, W. E. (1984), The Social Construction of Facts and Artefacts, Social Studies of Science",
          url:"https://journals.sagepub.com/doi/10.1177/030631284014003004"
        },
        {
          t:"Jensen, R. (2007), The Digital Provide: Information (Technology), Market Performance, and Welfare in the South Indian Fisheries Sector, Quarterly Journal of Economics",
          url:"https://econpapers.repec.org/RePEc:oup:qjecon:v:122:y:2007:i:3:p:879-924."
        },
        {
          t:"Srinivasan, J. and Burrell, J. (2013), Revisiting the fishers of Kerala, India, ICTD 2013",
          url:"https://escholarship.org/uc/item/7bn7p7gp"
        },
        {
          t:"Steyn, J. (2016), A Critique of the Claims about Mobile Phones and Kerala Fisherman, Electronic Journal of Information Systems in Developing Countries",
          url:"https://dl.acm.org/doi/10.1002/j.1681-4835.2016.tb00537.x"
        },
        {
          t:"Lee, E. A. (2024), Are We in Control?, in Introduction to Digital Humanism, Springer",
          url:"https://link.springer.com/chapter/10.1007/978-3-031-45304-5_11"
        }
      ]
    },
    {
      id:"t7u1-l2",
      title:"Are tools neutral?",
      minutes:55,
      goals:[
        "Explain three positions on whether tools are neutral",
        "Separate what a maker intended from what a design does",
        "Judge a famous example by its evidence, including the scholars who dispute it",
        "Use a two-part swap test on a design you know"
      ],
      hook:{
        q:"A fingertip sensor in a hospital uses light to estimate the oxygen in a person’s blood. In a 2020 US study, it missed dangerously low oxygen about three times as often in Black patients as in white patients. What is the best first explanation to check?",
        options:[
          "Somebody wanted the device to fail for some patients",
          "The device measures light, and skin color changes how light passes",
          "The patients used the device in the wrong way"
        ],
        answer:1,
        reveal:"**The light.** Darker skin absorbs more of it, and this can shift the result. Nobody needs to intend harm for a design to work less well for some people. That is one reason why the question “Are tools neutral?” is harder than it looks."
      },
      learn:[
        {
          h:"The bridge story",
          body:[
            {
              lead:"In 1980 the political thinker Langdon Winner asked a strange question: “Do Artifacts Have Politics?” An artifact is any object that people make."
            },
            "His most famous example was a set of low bridges over the parkways of Long Island, near New York City. According to Winner, the powerful official Robert Moses had them built low so that buses could not pass. Poor people and many Black people depended on buses. Low bridges would keep them away from Moses’s favorite beach, Jones Beach.",
            "In this story, concrete does the work of a rule. No sign says “keep out,” and the bridge continues to say it for decades.",
            "The story spread through books and classrooms for years. Is it true?"
          ]
        },
        {
          h:"What the critics found",
          body:[
            "Winner’s source was Robert Caro’s 1974 biography of Moses, *The Power Broker*. Caro relied on the memory of a man who had worked with Moses. In 1999 the sociologist Bernward Joerges published a reply with a joke in the title: “Do Politics Have Artefacts?”",
            {
              table:[
                ["Question", "What supports the story", "What weakens it"],
                [
                  "Did Moses intend it?",
                  "A close coworker said so, and Caro reported Moses’s racist views in detail",
                  "It is one person’s memory, told many years later"
                ],
                [
                  "Did the bridges stop buses?",
                  "They were too low for many tall buses",
                  "Joerges argued that buses and trucks were banned from parkways in any case"
                ],
                [
                  "Were these bridges special?",
                  "The historian Thomas Campanella compared bridges and found these lower than on some similar roads",
                  "Low bridges were common on parkways, and a low bridge doesn’t prove a motive"
                ],
                ["Could people still reach the beach?", "The trip without a car was harder", "Critics point out that other roads could carry buses"]
              ]
            },
            "So historians still disagree about the motive. Notice what doesn’t depend on it. A bridge that a bus can’t pass has an effect on bus riders, whatever the builder was thinking. **Intention** and **effect** are two different questions, and each needs its own evidence."
          ]
        },
        {
          h:"Three positions",
          body:[
            "Philosophers have not settled the wider question either. These are the main positions, in the words a serious defender might use.",
            {
              table:[
                ["Position", "Its best argument", "Its hardest question"],
                [
                  "**Tools are neutral.** The philosopher Joseph Pitt defends this view",
                  "“Values belong to people. A knife cuts bread or skin. If we blame the knife, we let the person escape.”",
                  "Why do some tools make one use so much easier than another?"
                ],
                [
                  "**Designs carry choices.** Boaz Miller argues against neutrality",
                  "“Someone decided the size, the default and the price. Those choices favor some uses and some people.”",
                  "If a design carries values, whose are they, and how would we prove it?"
                ],
                [
                  "**Some tools demand a certain society.** Winner raises this for a few cases",
                  "“A nuclear power plant needs guards, experts and central control. A solar panel on a roof doesn’t.”",
                  "Do such systems really *require* that control, or do we only usually build them that way?"
                ]
              ]
            },
            "It is easy to slip between these positions: a tool we like is “just a tool,” and one we dislike is “dangerous.” Try to use the same test both times."
          ]
        },
        {
          h:"A design that works better for some bodies",
          body:[
            "The pulse oximeter is a good test case, because almost nobody thinks it was built with bad intentions. The Japanese engineer Takuo Aoyagi worked out its principle in the 1970s, and it has helped to protect patients all over the world.",
            {
              fig:"<svg viewBox=\"0 0 340 336\"><defs><marker id=\"t7u1b\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"60\" y=\"8\" width=\"220\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"27\" text-anchor=\"middle\">Two lights shine</text><text class=\"s\" x=\"170\" y=\"45\" text-anchor=\"middle\">red and infrared</text><rect class=\"d-rose\" x=\"20\" y=\"84\" width=\"300\" height=\"84\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"105\" text-anchor=\"middle\">Light passes through the finger</text><text class=\"s\" x=\"170\" y=\"124\" text-anchor=\"middle\">Blood absorbs some of it.</text><text class=\"s\" x=\"170\" y=\"141\" text-anchor=\"middle\">Skin pigment absorbs some too.</text><text class=\"s\" x=\"170\" y=\"158\" text-anchor=\"middle\">The device can’t tell them apart perfectly.</text><rect class=\"d-lup\" x=\"60\" y=\"198\" width=\"220\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"217\" text-anchor=\"middle\">A sensor measures the rest</text><text class=\"s\" x=\"170\" y=\"235\" text-anchor=\"middle\">and software makes a number</text><rect class=\"d-sage\" x=\"20\" y=\"274\" width=\"300\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"295\" text-anchor=\"middle\">The screen shows: 94%</text><text class=\"s\" x=\"170\" y=\"314\" text-anchor=\"middle\">The number looks equally sure for everyone.</text><path class=\"d-ink\" d=\"M170 54 V82\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t7u1b)\"/><path class=\"d-ink\" d=\"M170 168 V196\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t7u1b)\"/><path class=\"d-ink\" d=\"M170 244 V272\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t7u1b)\"/></svg>",
              alt:"Four boxes from top to bottom. Two lights shine, red and infrared. The light passes through the finger: blood absorbs some of it, skin pigment absorbs some too, and the device can’t tell them apart perfectly. A sensor measures the rest and software makes a number. The screen shows 94 percent, and the number looks equally sure for everyone.",
              cap:"The problem enters at the second step, but the screen at the end doesn’t show it."
            },
            "In December 2020, Michael Sjoding and his colleagues published a letter in the *New England Journal of Medicine*. They compared the device’s readings with laboratory blood tests. A reading could look safe while the true level was low, and this happened about three times as often in Black patients as in white patients.",
            "Science moved on, and the picture became less simple. In January 2026, a study paid for by the US Food and Drug Administration found that devices often showed values that were too *low*, a result its authors found hard to explain. In October 2026, researchers at Johns Hopkins looked at five years of hospital data. They found errors in both directions, and larger errors for patients of color.",
            "Rules are moving too. In January 2025 the FDA published a *draft* of new advice for makers, about testing on people with a wider range of skin tones. We found no final version as of December 2026.",
            "The lesson for this unit is modest. A number on a screen comes from a design, a design is tested on certain people, and it can fit some of them better. For the same problem in data and software, see [[algorithmic-bias]]."
          ]
        },
        {
          h:"Your turn 1: the swap test",
          body:[
            {h:"Your turn 1"},
            "Here is a test for any design. **Swap the users:** keep the tool the same, and imagine very different people using it. Does the result change a lot? **Swap the design:** keep the people the same, and change one feature. Does the result change a lot?",
            "Imagine a park bench with a metal armrest in the middle. Try both swaps. Then write what you can say about its *effect*, and what you still don’t know about its *intention*. A model is at the start of the next part."
          ]
        },
        {
          h:"Same machine, two uses, one law",
          body:[
            "**Check Your turn 1.** Swap the users: an older person finds the armrest useful for standing up. A person who needs to lie down can’t use the bench. Swap the design: without the armrest, lying down is possible, and standing up is harder for some. So the design matters, and its effect depends on who comes. The bench alone can’t tell you the intention. For that, you’d need the city’s plans, emails or meeting notes.",
            "Now a case where a government had to choose. Ultrasound machines let doctors see a baby before birth and find problems early. In India, some people also used them to learn the sex of the baby, and some families then ended pregnancies with girls. In 1994 India passed a law, often called the PCPNDT Act, that forbids using such tests to find out or tell the sex.",
            "The law did not ban the machine. Clinics that use one must register it and keep records. Someone who thinks tools are neutral can say: “Right, the law targets the *use*.” Someone who thinks that designs carry choices can answer: “But it also controls the machine, because the machine makes that use easy.” The same law makes sense from both positions."
          ]
        },
        {
          h:"Why the answer matters",
          body:[
            "The position you take changes what you do when something goes wrong.",
            {
              table:[
                ["If you think…", "…you look first at", "A typical action"],
                ["The tool is neutral", "The person who used it", "Training, punishment, better instructions"],
                ["The design carries choices", "The maker, and the people it was tested on", "A new design, wider tests, a warning"],
                ["The system demands a certain order", "The people who chose the whole system", "A different system, or public control"]
              ]
            },
            "Each one can be right, and each can be an excuse. A company may blame users to avoid fixing a product. A user may blame a product to avoid responsibility. Ask which explanation has evidence *in this case*. Often more than one does.",
            {h:"Your turn 2"},
            "Suppose a school’s new online form accepts only names with 2 to 20 letters and no spaces. Several families can’t enter their real names. Write one sentence for each row of the table: what would each position look at first? A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn 2, and where you’ll see this",
          body:[
            {
              ex:"Neutral: Did the office show families what to do if the form fails? Design: Who chose these limits, and did they test the form with names from different cultures? System: Why must everybody use one online form, with no person to ask?",
              label:"A model answer"
            },
            {h:"Where you’ll see this"},
            {
              list:[
                "**Default settings.** An app that shares your location unless you say no has made a choice for you.",
                "**Voice assistants** that understand some accents better than others.",
                "**Automatic taps and soap machines** that use light, as the oximeter does.",
                "**The sentence “It’s just a tool.”** It may be a fair point. It may also end a conversation too early."
              ]
            }
          ]
        },
        {
          h:"Common mistakes, and key terms",
          body:[
            {
              table:[
                ["Mistake", "Better"],
                ["“It harms some people, so someone meant to harm them.”", "Effect and intention need separate evidence."],
                ["“Nobody meant it, so there is no problem.”", "An unplanned effect is still an effect, and it can be fixed."],
                ["Repeating a famous example because it is famous", "Ask who checked it, and what they found."],
                ["“One study settled it.”", "Look for newer studies, especially ones that disagree."]
              ]
            },
            {terms:["tas-value-neutrality-tools", "tas-default-choice", "affordance", "algorithmic-bias"]}
          ]
        }
      ],
      try:[
        {
          id:"t7u1-l2-x1",
          after:1,
          type:"sort",
          q:"Story: a planner built a road’s bridges low so that buses couldn’t reach a beach. You’re checking it. Is each fact mainly about **intention** or about **effect**?",
          buckets:["Intention", "Effect"],
          items:[
            {t:"A letter in which the builder explains why he wants low bridges", b:0, why:"The letter would show what the builder had in mind."},
            {t:"A count of buses that had to turn around", b:1, why:"When you count buses, you find out what happened on the road."},
            {t:"A coworker’s memory of what the builder said", b:0, why:"The coworker’s memory is evidence about a motive. People can remember things wrongly, so it needs support."},
            {t:"A comparison of who visited the beach, and how they traveled", b:1, why:"This comparison shows what the bridges meant for visitors."},
            {t:"Notes from the meeting where the height was chosen", b:0, why:"The notes could show the reasons that people gave at the time."}
          ]
        },
        {
          id:"t7u1-l2-x2",
          after:2,
          type:"match",
          q:"Match each statement with the position it belongs to.",
          pairs:[
            ["“Don’t blame the camera. Blame the person who hid it in a changing room.”", "Tools are neutral", "The speaker sees the good or bad in what the person does, not in the camera."],
            [
              "“The phone is too big for my hand because they measured other hands.”",
              "Designs carry choices",
              "Somebody chose a size, and that choice suits some bodies better than others."
            ],
            [
              "“You can’t run a dam without a central authority that controls the water.”",
              "Some tools demand a certain society",
              "The speaker says that a dam needs a certain kind of control."
            ]
          ]
        },
        {
          id:"t7u1-l2-x3",
          after:3,
          type:"mcq",
          q:"What do the studies of pulse oximeters described in this lesson support?",
          options:[
            {
              t:"The device is useless, and hospitals should throw it away",
              why:"The device has helped many patients. The studies found errors, but they didn’t find that it’s useless."
            },
            {
              t:"The 2020 result was a mistake, since the later studies found something different from it",
              why:"The October 2026 study also found larger errors for patients of color. The pattern is less simple than it first seemed."
            },
            {t:"The inventor wanted the device to work badly for some people", why:"The studies are about effects. They don’t say anything about what the inventor wanted."},
            {
              t:"Errors exist, they aren’t equal for all patients, and the details are still studied",
              ok:true,
              why:"This fits all three studies, and it doesn’t claim more than they show."
            }
          ]
        },
        {
          id:"t7u1-l2-x4",
          after:4,
          type:"mcq",
          q:"Which question is a **swap the design** test?",
          options:[
            {
              t:"What if the ticket machine also had a voice and buttons with raised signs?",
              ok:true,
              why:"The passengers are the same, and only one feature of the machine changes."
            },
            {t:"What if tourists used the ticket machine instead of the people who live and work here?", why:"In this question, the users are swapped, not the design."},
            {t:"Who made the ticket machine, and how much did the city pay?", why:"It may be useful to know this, but nothing is swapped in the question."},
            {t:"Do most passengers say that they like the ticket machine?", why:"You could ask this in a survey, but nothing is swapped here."}
          ]
        },
        {
          id:"t7u1-l2-x5",
          after:5,
          type:"mcq",
          q:"How could someone who believes that **tools are neutral** defend India’s 1994 law?",
          options:[
            {t:"The machine has bad values, so the law had to punish it", why:"People with this view say that a machine has no values at all."},
            {
              t:"The law forbids a harmful use and leaves the useful machine in clinics",
              ok:true,
              why:"With this argument, people are responsible for what they do with the machine. You can understand it without agreeing with it."
            },
            {
              t:"Every machine that shows the inside of the body should be banned",
              why:"If only uses are good or bad, it makes no sense to ban the machine itself."
            },
            {t:"No law about machines can ever be useful", why:"Someone with this view could easily support a law about what people do with machines."}
          ]
        },
        {
          id:"t7u1-l2-x6",
          type:"explain",
          q:"A friend says, “Technology is neutral. It all depends on how you use it.” Say what is strong about this view. Then add one question that it doesn’t answer.",
          size:"4–5 sentences",
          model:"That view has a real strength: it keeps people responsible. The same drone can carry medicine or spy on a neighbor, and the pilot chooses. But it doesn’t explain why a design can work better for some people even when everyone uses it correctly. A fingertip sensor that reads light is one example. So I’d also ask: who was this tested on, and what does it make easy?",
          points:[
            "Gives the strongest reason for neutrality, fairly",
            "Uses an example",
            "Asks a question about design, testing or defaults",
            "Doesn’t insult the friend’s view"
          ]
        }
      ],
      apply:{
        intro:"Test one design around you with the two swaps. Choose something in a public place or at home: a door, a ticket machine, a chair, a website form.",
        tasks:[
          {
            t:"Run the swap test",
            how:[
              "Name the object and one thing it makes easy.",
              "Swap the users: write how it works for a child, a tourist and a person who can’t see well.",
              "Swap the design: change one feature and write what happens.",
              "Write one sentence about the effect. Write one sentence that begins “I don’t know whether they intended…”"
            ],
            write:"The object… It makes easy… Swap the users… Swap the design… The effect… I don’t know whether they intended…"
          }
        ],
        proof:"A short swap test that keeps effect and intention apart."
      },
      read:[
        {
          book:"datafem",
          where:"Chapter 1, “The Power Chapter”: “Data Science for Whom?”",
          note:"Examples of designs that fit some bodies better than others."
        },
        {book:"dighum", where:"Chapter 2, “Philosophical Foundations of Digital Humanism”"}
      ],
      sources:[
        {
          t:"Joerges, B. (1999), Do Politics have Artefacts?, Social Studies of Science (on Winner, L., 1980, Do Artifacts Have Politics?, Daedalus)",
          url:"https://www.ssoar.info/ssoar/bitstream/document/33570/1/ssoar-ssos-1999-3-joerges-Do_Politics_have_Artefacts.pdf"
        },
        {
          t:"The Washington Post (November 10, 2021), Robert Moses and the saga of the racist parkway bridges",
          url:"https://www.washingtonpost.com/politics/2021/11/10/robert-moses-saga-racist-parkway-bridges/"
        },
        {
          t:"Bloomberg CityLab (July 9, 2017), Robert Moses and His Racist Parkway, Explained (Thomas Campanella)",
          url:"https://www.bloomberg.com/news/articles/2017-07-09/robert-moses-and-his-racist-parkway-explained"
        },
        {
          t:"Miller, B. (2021), Is Technology Value-Neutral?, Science, Technology, & Human Values",
          url:"https://journals.sagepub.com/doi/abs/10.1177/0162243919900965"
        },
        {
          t:"Heyndels, S. (2023), Technology and Neutrality, Philosophy & Technology",
          url:"https://link.springer.com/article/10.1007/s13347-023-00672-1"
        },
        {
          t:"Sjoding, M. W. and others (2020), Racial Bias in Pulse Oximetry Measurement, New England Journal of Medicine",
          url:"https://www.nejm.org/doi/full/10.1056/NEJMc2029240"
        },
        {
          t:"STAT (October 6, 2026), report on the Johns Hopkins study of pulse oximeters, with the January 2026 study",
          url:"https://www.statnews.com/2026/10/06/pulse-oximeters-overestimate-and-underestimate-blood-oxygen-study/"
        },
        {
          t:"US Federal Register (January 7, 2025), notice of FDA draft guidance on pulse oximeters for medical purposes",
          url:"https://www.govinfo.gov/content/pkg/FR-2025-01-07/html/2024-31540.htm"
        },
        {
          t:"Government of India, The Pre-Conception and Pre-Natal Diagnostic Techniques (Prohibition of Sex Selection) Act, 1994",
          url:"https://www.indiacode.nic.in/bitstream/123456789/1937/1/199457.pdf"
        }
      ]
    },
    {
      id:"t7u1-l3",
      title:"What earlier inventions changed: print, electricity and the telephone",
      minutes:60,
      goals:[
        "Describe how print, electricity and the telephone spread, and who changed them",
        "Explain why large effects often came decades after an invention",
        "Compare studies that found different effects in different places",
        "Test a historical comparison before you trust it"
      ],
      hook:{
        q:"In the first years of the telephone, how did US phone companies often feel about friends calling each other just to chat?",
        options:["They built their advertising around it", "They saw it as a poor use of a serious machine", "They had never heard of it"],
        answer:1,
        reveal:"**They saw it as a poor use.** The historian Claude Fischer found that the industry first sold the telephone for business and practical errands. Many years passed before it advertised friendly talk. Customers, many of them women, had discovered the most popular use long before."
      },
      learn:[
        {
          h:"Print: an invention made more than once",
          body:[
            {
              lead:"In the 1040s in China, Bi Sheng made small blocks of clay, each with one character, and set them in an iron frame to print a page."
            },
            "In 1377, a temple in Korea printed the *Jikji*, the oldest surviving book made with movable metal type. In the middle of the 1400s, Johannes Gutenberg developed his own system of metal letters in Germany. (For the full story of these printers, see {{printing-and-the-poster}}.)",
            "If technology alone decided history, the results should have been similar. They weren’t. In China and Korea, printing from carved wooden blocks stayed common for centuries. This was a sensible choice. A printer needed thousands of different characters for movable type. A carved block could be kept, and used again when more copies were wanted.",
            "European alphabets need only a small set of letters. There, movable type spread fast. The economist Jeremiah Dittmar counted presses in 205 cities between 1450 and 1500.",
            "In Istanbul, İbrahim Müteferrika opened the first press for printing books in Ottoman Turkish in the 1720s. Why so late? Older books often give one simple reason, such as a religious ban. Many historians now find this too simple. They also point to a strong trade in handwritten books and to what readers wanted."
          ]
        },
        {
          h:"Did print change everything? The debate",
          body:[
            "Dittmar’s 2011 study asked whether cities with an early press grew faster. By one simple comparison, their population growth from 1500 to 1600 was 21 percentage points higher. Other methods in the same study gave 35 and 60 points. The direction is the same each time. The size depends on the method.",
            "Historians argue about the deeper question.",
            {
              table:[
                ["", "Print changed the world", "Readers and printers changed print"],
                [
                  "Known for this view",
                  "Elizabeth Eisenstein, *The Printing Press as an Agent of Change* (1979)",
                  "Adrian Johns, *The Nature of the Book* (1998)"
                ],
                [
                  "Best argument",
                  "Many identical copies let scholars far apart compare the same page, correct errors and build on each other’s work",
                  "Early printed books were full of errors and illegal copies. People had to build trust in them, through rules, reputations and trade habits"
                ],
                [
                  "What it warns us about",
                  "Forgetting how much changes when copying becomes cheap",
                  "Thinking that a machine brought trust by itself"
                ]
              ]
            },
            "The two met in a public debate in the *American Historical Review* in 2002. Neither of them denies that print mattered."
          ]
        },
        {
          h:"Electricity: why the big effects came late",
          body:[
            "Electric light and power stations arrived in the 1880s. Yet factories in the United States gained little from electricity for decades. The economic historian Paul David made this puzzle famous in 1990.",
            "The reason was the building. A steam factory had one large engine. It turned a long metal shaft, and belts carried the movement to every machine. Many owners first replaced the steam engine with one big electric motor, and kept everything else.",
            {
              fig:"<svg viewBox=\"0 0 340 330\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">1. Steam: one engine turns one long shaft</text><rect class=\"d-rose\" x=\"8\" y=\"30\" width=\"70\" height=\"32\" rx=\"9\" stroke-width=\"2\"/><text x=\"43\" y=\"51\" text-anchor=\"middle\">engine</text><path class=\"d-ink\" d=\"M78 46 H326\" stroke-width=\"5\" fill=\"none\"/><path class=\"d-ink\" d=\"M118 46 V82 M140 46 V82\" stroke-width=\"2\" fill=\"none\"/><rect class=\"d-panel\" x=\"96\" y=\"82\" width=\"66\" height=\"30\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"129\" y=\"102\" text-anchor=\"middle\">machine</text><path class=\"d-ink\" d=\"M200 46 V82 M222 46 V82\" stroke-width=\"2\" fill=\"none\"/><rect class=\"d-panel\" x=\"178\" y=\"82\" width=\"66\" height=\"30\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"211\" y=\"102\" text-anchor=\"middle\">machine</text><path class=\"d-ink\" d=\"M282 46 V82 M304 46 V82\" stroke-width=\"2\" fill=\"none\"/><rect class=\"d-panel\" x=\"260\" y=\"82\" width=\"66\" height=\"30\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"293\" y=\"102\" text-anchor=\"middle\">machine</text><text class=\"s\" x=\"170\" y=\"132\" text-anchor=\"middle\">If the shaft stops, everything stops.</text><path class=\"d-soft\" d=\"M10 146 H330\" stroke-width=\"1\" fill=\"none\"/><text x=\"170\" y=\"170\" text-anchor=\"middle\">2. Electric: a motor for each machine</text><rect class=\"d-panel\" x=\"14\" y=\"186\" width=\"66\" height=\"30\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"47\" y=\"206\" text-anchor=\"middle\">machine</text><circle class=\"d-gold\" cx=\"90\" cy=\"201\" r=\"9\" stroke-width=\"2\"/><rect class=\"d-panel\" x=\"128\" y=\"186\" width=\"66\" height=\"30\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"161\" y=\"206\" text-anchor=\"middle\">machine</text><circle class=\"d-gold\" cx=\"204\" cy=\"201\" r=\"9\" stroke-width=\"2\"/><rect class=\"d-panel\" x=\"242\" y=\"186\" width=\"66\" height=\"30\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"275\" y=\"206\" text-anchor=\"middle\">machine</text><circle class=\"d-gold\" cx=\"318\" cy=\"201\" r=\"9\" stroke-width=\"2\"/><rect class=\"d-panel\" x=\"70\" y=\"256\" width=\"66\" height=\"30\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"103\" y=\"276\" text-anchor=\"middle\">machine</text><circle class=\"d-gold\" cx=\"146\" cy=\"271\" r=\"9\" stroke-width=\"2\"/><rect class=\"d-panel\" x=\"190\" y=\"256\" width=\"66\" height=\"30\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"223\" y=\"276\" text-anchor=\"middle\">machine</text><circle class=\"d-gold\" cx=\"266\" cy=\"271\" r=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"240\" text-anchor=\"middle\">Machines go where the work needs them.</text><text class=\"s\" x=\"170\" y=\"308\" text-anchor=\"middle\">Each circle is a motor.</text><text class=\"s\" x=\"170\" y=\"323\" text-anchor=\"middle\">One can stop while the others run.</text></svg>",
              alt:"Two factory plans. In the first, one steam engine turns one long shaft, and belts connect the shaft to three machines in a row. If the shaft stops, everything stops. In the second, five machines are placed freely, and each has its own small motor, shown as a circle. Machines go where the work needs them, and one can stop while the others run.",
              cap:"The motor was only the start. The gain came when people redesigned the factory around it."
            },
            "The large gains came later, mainly in the 1920s, when each machine had its own motor. Then machines could follow the order of the work. Buildings could be lighter and brighter. Managers and workers had to learn new habits, and old factories had to wear out first.",
            "Economists call electricity a [[tas-general-purpose-technology|general-purpose technology]]: it is useful in almost every kind of work, and it needs many other changes before it pays off."
          ]
        },
        {
          h:"The same power line, two results",
          body:[
            "What happens when electricity comes to a village today? Two well-known studies give different answers.",
            {
              table:[
                ["", "South Africa", "Kenya"],
                ["Researchers", "Taryn Dinkelman (2011)", "Kenneth Lee, Edward Miguel and Catherine Wolfram (2020)"],
                [
                  "Method",
                  "Compared rural areas that got power after 1994 with similar areas that didn’t",
                  "Offered connections by lottery, then compared households"
                ],
                [
                  "Main finding",
                  "More women had paid work, probably because electric cooking and light saved time at home",
                  "Few clear changes in income, health or school results in the first years, and connections cost a lot"
                ]
              ]
            },
            "The studies don’t cancel each other. The places, years, prices and methods were different. In one, a whole area was connected. In the other, single homes were. The first result is also debated. In 2020 the economists Gunther Bensch, Gunnar Gotz and Jörg Peters published a comment on it. They doubted that its method could fully separate the effect of electricity from other differences between the areas. A home with a power line but no money for appliances gets a light bulb and little more. As in the factories, electricity needed other things too."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            {h:"Your turn 1"},
            "A town of 10,000 people had no press in 1500. Suppose its population grew by 30% in the next hundred years. Suppose a similar town *with* a press grew by 51%, which is 21 percentage points more. How many people does each town have in 1600? Then write one reason, other than printing, why a town with a press might grow faster.",
            "A model is at the start of the next part."
          ]
        },
        {
          h:"The telephone: users teach the makers",
          body:[
            "**Check Your turn 1.** Without a press: 10,000 × 1.30 = **13,000**. With a press: 10,000 × 1.51 = **15,100**. Another reason: printers may have chosen rich, busy trading towns, which were going to grow anyway. Dittmar worked on this problem by using each town’s distance from Mainz, Gutenberg’s city.",
            "Alexander Graham Bell patented the telephone in 1876. In the United States, as Fischer showed, companies sold it first to businesses and for practical tasks at home. In the countryside, many farmers built and shared their own lines. Rural women used the telephone to fight loneliness, share news and get help. Advertising for friendly conversation came much later.",
            "A century later, in 1997, a new kind of phone business began in rural Bangladesh. Women borrowed money from Grameen Bank, bought a mobile phone and sold calls to their neighbors. They became known as “village phone ladies.” For some years the work brought income and respect. Then phones became cheap, neighbors bought their own, and there was less and less to sell. A technology can create a good job and later remove it."
          ]
        },
        {
          h:"Three patterns, and how to use history",
          body:[
            "These stories share three patterns.",
            {
              ol:[
                "**Effects take time.** Buildings, skills, laws and habits have to change too.",
                "**Users finish the design.** Farm families, phone ladies and printers’ customers all found uses that makers hadn’t stressed.",
                "**Place matters.** The same tool met different scripts, prices, laws and needs."
              ]
            },
            "People often compare a new technology with an old one: “AI is the new electricity.” A comparison like this can help you think, but it proves nothing. Ask three questions about it. What is alike? What is different? What would have to be true for the comparison to work?",
            {h:"Your turn 2"},
            "Try the three questions on this sentence: “AI is the new electricity.” Write one thing that is alike and one that is different. A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn 2, and where you’ll see this",
          body:[
            {
              ex:"Alike: both can be used in many kinds of work, and both may need new habits before they help much. Different: electricity does the same thing every time, and AI answers can be wrong. AI also spread to users much faster, because they already had phones and computers. For the comparison to work, companies would have to redesign their work, as factories did.",
              label:"A model answer"
            },
            {h:"Where you’ll see this"},
            {
              list:[
                "**Business news:** “Why don’t we see the gains yet?” is the factory question again.",
                "**Work:** new software placed on top of an old process, like one big motor on an old shaft.",
                "**Speeches about the future** that use Gutenberg, steam or electricity to say that a result is certain.",
                "**Your phone:** a feature you love that the maker never advertised."
              ]
            }
          ]
        },
        {
          h:"Common mistakes, and key terms",
          body:[
            {
              table:[
                ["Mistake", "Better"],
                ["“X invented printing.”", "Say which kind, where and when. Useful ideas often appear more than once."],
                ["“It was invented in that year, so life changed in that year.”", "Ask when most people used it, and what else had to change."],
                ["“They were slow to adopt it, so they were backward.”", "Ask what they already had, and whether it worked well."],
                ["“History shows that this will succeed.”", "We remember the winners. Many inventions with similar promises failed."]
              ]
            },
            {terms:["tas-general-purpose-technology", "tas-historical-analogy", "tas-social-shaping"]}
          ]
        }
      ],
      try:[
        {
          id:"t7u1-l3-x1",
          after:0,
          type:"mcq",
          q:"Why did carved wooden blocks stay common in China long after Bi Sheng’s movable type?",
          options:[
            {t:"Printers didn’t know that anybody had invented movable type", why:"Printers knew about movable type, and some of them used it at times."},
            {
              t:"Blocks suited a script with thousands of characters",
              ok:true,
              why:"With thousands of characters, it was practical to carve a whole page. Printers could also store the block and use it again."
            },
            {t:"People in China had little interest in books", why:"China had a large book trade, and wooden blocks served it well."},
            {t:"Wooden blocks were invented after movable type", why:"Block printing is older than movable type. A Chinese book from 868 was printed that way."}
          ]
        },
        {
          id:"t7u1-l3-x2",
          after:2,
          type:"order",
          q:"A steam-powered factory changes to electricity. Put the steps in the order that this lesson describes.",
          items:[
            {t:"One steam engine turns a long shaft for all the machines", why:"This is how the factory works before the change."},
            {t:"One big electric motor replaces the steam engine", why:"At first, factories only changed the engine and kept the shaft and the belts."},
            {t:"Each machine gets its own small motor", why:"When every machine has a motor, nobody needs the long shaft anymore."},
            {t:"Machines are moved to follow the order of the work", why:"The machines could only move after each one had its own power."},
            {t:"The factory produces much more in each hour of work", why:"The large gain came at the end, after the factory had been redesigned."}
          ]
        },
        {
          id:"t7u1-l3-x3",
          after:3,
          type:"mcq",
          q:"What is the best explanation for the different results in South Africa and Kenya?",
          options:[
            {t:"One of the two research teams must have made a mistake", why:"Two good studies can get different results when the conditions are different."},
            {
              t:"Electricity works differently in different countries",
              why:"The physics is the same everywhere. But people can’t afford the same things or do the same things with electricity."
            },
            {
              t:"The places, prices and methods differed, so the results could too",
              ok:true,
              why:"One study looked at whole areas. The other looked at single homes that were chosen by lottery."
            },
            {
              t:"People in Kenya didn’t want electricity, and people in South Africa did",
              why:"The study doesn’t say this. The cost was a large part of the story."
            }
          ]
        },
        {
          id:"t7u1-l3-x4",
          after:4,
          type:"number",
          q:"Suppose a town had 8,000 people in 1500 and grew by 25% in the next hundred years. A similar town with a press grew by 60%. How many **more** people did the town with a press have in 1600?",
          answer:2800,
          tol:1,
          unit:"people",
          why:"Without a press, the town has 8,000 × 1.25 = 10,000 people. With a press, it’s 8,000 × 1.60 = 12,800. The difference is **2,800** people.",
          wrongs:[
            {v:12800, tol:1, why:"You found the size of the town with a press. The question asks for the difference between the two towns."},
            {v:35, tol:0.5, why:"You found the difference in percentage points. The question asks for people."},
            {
              v:3500,
              tol:1,
              why:"You took 35% of the smaller town’s final size (10,000). Take each percentage from the size in 1500, which was 8,000."
            }
          ],
          hint2:"Work out the size of each town in 1600 first. Then subtract."
        },
        {
          id:"t7u1-l3-x5",
          after:6,
          type:"sort",
          q:"Someone says, “Delivery drones are the new railways.” Is each point something **alike** or something **different**?",
          buckets:["Alike", "Different"],
          items:[
            {t:"Both can move goods between places", b:0, why:"Because of this similarity, people compare the two in the first place."},
            {t:"A train carries thousands of tons, and a small drone carries one parcel", b:1, why:"A train and a small drone do jobs of very different sizes."},
            {t:"Both need new rules about safety", b:0, why:"Railways needed signals and laws, and drones need rules for the airspace they share."},
            {
              t:"Railways needed land along the whole route, and drones need only places to land",
              b:1,
              why:"A new railway changed the places along the way, but a drone only flies over them."
            },
            {t:"Both worry some people who live near the route", b:0, why:"People who lived near railways also asked about noise and safety."}
          ]
        },
        {
          id:"t7u1-l3-x6",
          type:"explain",
          q:"A manager says, “We bought the new software six months ago, and nothing is better. It has failed.” Use the story of electric factories to give a fair answer.",
          size:"4–6 sentences",
          model:"It may have failed, but six months may be too early to tell. When factories first got electric motors, many kept the old layout, and the gains were small. Production rose much later, when they redesigned the whole building around the motors. So I’d ask what we have changed besides the software: the steps, the training, the old forms. If we change those and still see nothing after a set date, we should admit that it isn’t working.",
          points:[
            "Mentions that the first factories kept the old layout",
            "Says that gains came after redesign and learning",
            "Applies this to the software",
            "Accepts that the software may really have failed, and says how to tell"
          ]
        }
      ],
      apply:{
        intro:"Use the three patterns on one technology that arrived in your own lifetime, such as online maps, contactless payment or video calls.",
        tasks:[
          {
            t:"Write a short history of one technology",
            how:[
              "Write what people did before it.",
              "Write roughly when you first heard of it, and when most people around you used it. How many years are between the two?",
              "Name one other thing that had to change first, such as a price, a skill, a law or a building.",
              "Name one use that people found for themselves.",
              "Finish with one group for whom it changed little, and say why."
            ],
            write:"Before… I first heard of it in… Most people used it by… First, this had to change… People also use it for… It changed little for… because…"
          }
        ],
        proof:"A five-line history that shows time, users and place."
      },
      read:[
        {
          book:"owh2",
          where:"Section 10.1, “Inventions, Innovations, and Mechanization”",
          note:"How electricity changed factories, homes and cities."
        },
        {book:"oanth", where:"Section 15.1, “Putting the Mass into Media”", note:"Bi Sheng, Gutenberg and what came after."}
      ],
      sources:[
        {
          t:"OpenStax (2022), Introduction to Anthropology, Section 15.1 (Bi Sheng and Gutenberg)",
          url:"https://openstax.org/books/introduction-anthropology/pages/15-1-putting-the-mass-into-media"
        },
        {
          t:"Bibliothèque nationale de France, “Jikji,” a treasure of the world of printing",
          url:"https://www.bnf.fr/en/jikji-treasure-world-printing"
        },
        {
          t:"Dittmar, J. (2011), Information technology and economic change: The impact of the printing press, CEPR VoxEU (summary by the author)",
          url:"https://cepr.org/voxeu/columns/information-technology-and-economic-change-impact-printing-press"
        },
        {
          t:"Johns, A. (2002), How to Acknowledge a Revolution, American Historical Review",
          url:"https://www.researchgate.net/publication/240576207_How_to_Acknowledge_a_Revolution"
        },
        {
          t:"David, P. A. (1990), The Dynamo and the Computer, American Economic Review",
          url:"https://gwern.net/doc/economics/automation/1990-david.pdf"
        },
        {
          t:"Dinkelman, T. (2011), The Effects of Rural Electrification on Employment: New Evidence from South Africa, American Economic Review",
          url:"https://catalog.ihsn.org/citations/90649"
        },
        {
          t:"Bensch, G., Gotz, G. and Peters, J. (2020), Effects of Rural Electrification on Employment: A Comment on Dinkelman (2011), Ruhr Economic Papers (working paper)",
          url:"https://ideas.repec.org/p/zbw/rwirep/840.html"
        },
        {
          t:"Lee, K., Miguel, E. and Wolfram, C. (2020), Experimental Evidence on the Economics of Rural Electrification, Journal of Political Economy",
          url:"https://www.journals.uchicago.edu/doi/10.1086/705417"
        },
        {
          t:"Fischer, C. S. (1988), “Touch Someone”: The Telephone Industry Discovers Sociability, Technology and Culture",
          url:"https://www.semanticscholar.org/paper/%22Touch-Someone%22:-The-Telephone-Industry-Discovers-Fischer/2d3da178e1d68dabb3a2daa9b6ed5bd2203d841c"
        },
        {
          t:"Grameen Telecom’s Village Phone Programme in Rural Bangladesh: a multi-media case study (March 2000)",
          url:"https://www.findevgateway.org/sites/default/files/publications/files/mfg-en-case-study-grameen-telecoms-village-phone-programme-in-rural-bangladesh-a-multi-media-case-study-mar-2000.pdf"
        }
      ]
    },
    {
      id:"t7u1-l4",
      title:"Who gets to design things?",
      minutes:55,
      goals:[
        "Explain how the people in the room change what gets made",
        "Describe four levels of user power in a design project",
        "Read a safety statistic together with the reply to it",
        "Argue fairly for expert design and for user-led design"
      ],
      hook:{
        q:"Many train stations and sidewalks around the world have yellow paving with raised dots or lines, for people who can’t see well. Where was it first installed?",
        options:["Okayama, Japan, in 1967", "London, England, in 1908", "Berkeley, California, in 1990"],
        answer:0,
        reveal:"**Okayama, Japan, in 1967.** Seiichi Miyake developed the blocks in 1965, and the first were laid near a school for blind students. The blocks began with one question: what does a person who can’t see need to know at the edge of a street?"
      },
      learn:[
        {
          h:"Bumps in the pavement",
          body:[
            {
              lead:"In 1965 in Japan, Seiichi Miyake was thinking about a friend who was going blind. How could a person feel danger with their feet?"
            },
            "His answer was a block with raised dots. In March 1967, the first of these blocks were laid at a street crossing near a school for blind students in the city of Okayama. Later they spread through Japan’s railway stations and then to many other countries. In Japanese they are called *tenji* blocks.",
            "The same decades saw a fight over another small piece of street: the edge of the sidewalk. For a wheelchair user, a high curb is a wall. In Kalamazoo, a city in the US state of Michigan, disabled veterans and others won some early curb ramps in the 1940s. In Berkeley, California, disabled students and activists pushed the city to build a network of ramps from the early 1970s.",
            "Then other people started to use the ramps: parents with strollers, travelers with suitcases, workers with carts. This is often called the **[[tas-curb-cut-effect|curb-cut effect]]**: a design made for people who were left out turns out to help many more."
          ]
        },
        {
          h:"The default user",
          body:[
            "Every designer imagines somebody. When nobody says who, the person imagined is often similar to the designer. Researchers call this imagined person the [[tas-default-user|default user]].",
            "Cars show what is at stake. For many years, the main crash-test dummy had the size and shape of an average man. When smaller “female” dummies were used, they were mostly scaled-down male ones.",
            "In 2019, researchers at the University of Virginia studied real crashes in the United States. They looked at frontal crashes and at people who wore seat belts. For women, the odds of a serious injury were 73% higher than for men, even after the researchers took account of things such as age, height and the strength of the crash.",
            "That number is famous. Now read the reply. In 2021 the Insurance Institute for Highway Safety, a research group paid for by insurance companies, looked at the kinds of cars and crashes. Women drove smaller, lighter cars more often, and they were more often in the car that was hit. When the group compared similar crashes, much of the gap became smaller. For some injuries, such as those to the legs, women still had a higher risk.",
            "So two things can be true. Car choice explains part of the gap, and testing on more kinds of bodies can still save lives."
          ]
        },
        {
          h:"Changing who is measured",
          body:[
            "In Sweden, a team led by the researcher Astrid Linder built test dummies based on the *average* woman, not a small one. In the United States, the transportation department presented a new female dummy in November 2025. Officials said that it could later be used in government safety tests. Presenting a dummy and requiring it are separate steps. We found no final rule that requires this one as of December 2026, so check the newest rules before you say that the problem is solved.",
            "The change came from research, but also from people who kept asking. Scientists, crash survivors, journalists and politicians from different parties have all asked who the tests are made for."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            {h:"Your turn 1"},
            "Imagine a new ticket machine at a bus station. It has a touch screen at a height of 1.5 meters, it accepts only bank cards, it uses one language, and it goes back to the start after 20 seconds without a touch.",
            "Describe the default user. Then name three people who would have trouble, and the feature that causes each problem. A model is at the start of the next part."
          ]
        },
        {
          h:"From “told” to “leading”",
          body:[
            "**Check Your turn 1.** The default user is tall enough, sees well, has a bank card, reads the language and decides quickly. A wheelchair user or a child can’t reach the screen (height). A tourist may not understand it (language). A person with shaking hands or slow reading runs out of time (20 seconds). A teenager with cash can’t pay (cards only).",
            "How could the makers have found this out earlier? They could have given users more power.",
            {
              fig:"<svg viewBox=\"0 0 340 286\"><defs><marker id=\"t7u1d\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-sage\" x=\"8\" y=\"8\" width=\"290\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"153\" y=\"29\" text-anchor=\"middle\">They lead</text><text class=\"s\" x=\"153\" y=\"48\" text-anchor=\"middle\">Users start the project and own the result</text><rect class=\"d-lup\" x=\"8\" y=\"74\" width=\"290\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"153\" y=\"95\" text-anchor=\"middle\">They decide together</text><text class=\"s\" x=\"153\" y=\"114\" text-anchor=\"middle\">Users have a vote on the design</text><rect class=\"d-gold\" x=\"8\" y=\"140\" width=\"290\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"153\" y=\"161\" text-anchor=\"middle\">They are asked</text><text class=\"s\" x=\"153\" y=\"180\" text-anchor=\"middle\">Users give opinions, and designers decide</text><rect class=\"d-panel\" x=\"8\" y=\"206\" width=\"290\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"153\" y=\"227\" text-anchor=\"middle\">They are told</text><text class=\"s\" x=\"153\" y=\"246\" text-anchor=\"middle\">Users hear about it when it is finished</text><path class=\"d-ink\" d=\"M318 262 V14\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t7u1d)\"/><text class=\"s\" x=\"170\" y=\"280\" text-anchor=\"middle\">Going up: users have more power, earlier</text></svg>",
              alt:"Four steps like a ladder, from the bottom up. They are told: users hear about it when it is finished. They are asked: users give opinions, and designers decide. They decide together: users have a vote on the design. They lead: users start the project and own the result. An arrow points up and is labeled: going up, users have more power, earlier.",
              cap:"Many projects say “we worked with users.” Ask which step they mean."
            },
            "Scandinavia is well known for the third step. From the 1970s, researchers there worked with trade unions, so that workers could help design the computers that would change their jobs. This is called [[participatory-design]]; {{co-design-real-users}} explains how to do it.",
            "India has an example of craft knowledge in the lead. The Jaipur foot is an artificial foot from the late 1960s. The craftsman Ram Chandra Sharma worked on it with the surgeon P. K. Sethi. Many imported feet were made for people who wear shoes and sit on chairs. The new one was made for people who walk barefoot, squat, and sit on the floor.",
            "Sometimes a user only has to ask. Australians tell the story of a farmer’s wife who wrote to Ford in the early 1930s. She wanted one vehicle for church on Sunday and for taking pigs to market on Monday. Ford’s young designer Lew Bandt then drew a car with an open back, now called the *ute*."
          ]
        },
        {
          h:"Should users decide? The strongest case for each side",
          body:[
            {
              table:[
                ["Experts should lead", "Users should share the power"],
                [
                  "Some risks are invisible to users. You can’t vote on how strong a bridge has to be",
                  "Some needs are invisible to experts. Nobody in the office may ever have used a wheelchair"
                ],
                [
                  "The people who come to meetings aren’t typical. They often have more free time and confidence",
                  "That is a reason to pay people, choose them carefully and meet where they are. It isn’t a reason to leave them out"
                ],
                [
                  "Asking costs time and money, and it can delay something that people need now",
                  "Fixing a finished product costs more, and some mistakes hurt people first"
                ],
                ["If everybody decides, nobody is responsible", "When only experts decide, users carry the results without having had a voice"]
              ]
            },
            "Critics of participation have made one more point. In 2001 Bill Cooke and Uma Kothari edited a book called *Participation: The New Tyranny?* Some of its writers argued that meetings can be used to make people agree to a plan that others have already chosen.",
            "What evidence could move you? Look for the changes. If users were asked and *nothing* in the design changed, the meeting may have been for show. If user-led projects fail safety tests more often, that supports the experts."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            {h:"Your turn 2"},
            "Imagine that a hospital wants a new appointment app. It has money for one month of work with users. Suggest whom to include, which of the four steps to choose, and one decision that experts should keep. Give a reason for each. A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn 2, and where you’ll see this",
          body:[
            {
              ex:"I’d include older patients, someone who uses a screen reader, a parent who books for a child, and a person who works at the front desk. I’d choose “they decide together” for the steps and the words on the screen, because patients know where they get lost. Experts should keep the decisions about data security, because users can’t see those risks.",
              label:"A model answer"
            },
            {h:"Where you’ll see this"},
            {
              list:[
                "**Captions,** made for deaf viewers and used by many people on noisy trains.",
                "**“We value your feedback” forms** at the end of a project, when nothing can change any more.",
                "**Health apps** that ask only for the facts their designers thought of.",
                "**Your workplace:** a new system chosen by people who will never use it."
              ]
            }
          ]
        },
        {
          h:"Common mistakes, and key terms",
          body:[
            {
              table:[
                ["Mistake", "Better"],
                ["“It’s designed for everybody.”", "Ask who tested it, and who couldn’t."],
                ["Using one famous number alone", "Look for the reply, and say what each study compared."],
                ["Thinking that design for a small group helps only them", "Remember ramps and captions."],
                ["Inviting users when the design is finished", "Ask while the answer can still change something."]
              ]
            },
            {terms:["tas-default-user", "tas-curb-cut-effect", "participatory-design", "inclusive-design"]}
          ]
        }
      ],
      try:[
        {
          id:"t7u1-l4-x1",
          after:0,
          type:"mcq",
          q:"Which situation shows the curb-cut effect?",
          options:[
            {
              t:"A ramp is so steep that nobody can use it",
              why:"This is only a bad ramp. The curb-cut effect is about a design that helps more people than planned."
            },
            {
              t:"A phone company makes a cheaper phone, and many more people than before buy one",
              why:"People buy more phones because they’re cheaper. Nobody designed them for a group that had been left out."
            },
            {
              t:"A door handle for people with weak hands is popular with anyone carrying bags",
              ok:true,
              why:"The handle was made for one group, but it helps many other people too."
            },
            {t:"A city removes ramps because few wheelchair users come", why:"This is the opposite of the curb-cut effect. The city also forgets everybody else who uses ramps."}
          ]
        },
        {
          id:"t7u1-l4-x2",
          after:1,
          type:"mcq",
          q:"What is the fairest short summary of the two car-crash studies in this lesson?",
          options:[
            {
              t:"Women were hurt more often, and the type of car and crash explains part of the gap",
              ok:true,
              why:"This summary includes both the first finding and the reply to it."
            },
            {
              t:"The 2019 study was wrong, because the 2021 study explained everything",
              why:"The 2021 study still found higher risks for some injuries, such as leg injuries."
            },
            {
              t:"Women are worse drivers than men, and that is the reason why they are hurt more often",
              why:"Neither study says this. If someone else hits your car, that doesn’t make you a bad driver."
            },
            {
              t:"Cars are now equally safe for all bodies, so the question is closed",
              why:"In 2025 and 2026, people were still working on new dummies and rules."
            }
          ]
        },
        {
          id:"t7u1-l4-x3",
          after:4,
          type:"sort",
          q:"How much say do the users have in each case?",
          buckets:["Told", "Asked", "Decide together or lead"],
          items:[
            {t:"A school emails parents: “Our new app starts on Monday.”", b:0, why:"The school has already decided, and parents only get the news."},
            {
              t:"A bank asks 500 customers which color they like, and the manager then chooses",
              b:1,
              why:"The customers give an opinion, but the manager decides."
            },
            {t:"Half of the seats in a library’s planning group belong to readers, and the group votes", b:2, why:"The readers can really vote on the plans, so they share the decision."},
            {t:"A group of deaf gamers builds its own chat tool and runs it", b:2, why:"The gamers started the tool themselves, and they own it."},
            {t:"A poster on the wall explains how the new ticket gates work", b:0, why:"The poster only informs people. They can’t change anything."}
          ]
        },
        {
          id:"t7u1-l4-x4",
          after:4,
          type:"match",
          q:"Match each design with the knowledge that shaped it.",
          pairs:[
            ["Tenji blocks", "What feet can feel when eyes can’t see", "People can feel the raised dots through their shoes, and the dots warn them."],
            ["The Jaipur foot", "How people walk barefoot, squat and sit on the floor", "Many imported feet were made for people who wear shoes and sit on chairs."],
            ["The Australian ute", "A farm family’s week: church on Sunday, market on Monday", "The family needed one vehicle for two different jobs."],
            ["Curb ramps in Berkeley", "Wheelchair users’ experience of high curbs", "Disabled students and activists pushed for these ramps."]
          ]
        },
        {
          id:"t7u1-l4-x5",
          after:5,
          type:"mcq",
          q:"A city says, “We let experts choose the new playground surface, because parents can’t judge how well it protects a falling child.” Which reply takes this argument seriously **and** adds something?",
          options:[
            {t:"“Experts always choose what is cheapest, so ignore them.”", why:"This reply attacks the experts, but it doesn’t answer their point."},
            {
              t:"“Good point. Parents can still help decide where the shade and the benches go.”",
              ok:true,
              why:"This reply accepts the city’s reason for one decision. Then it names other decisions where parents know more."
            },
            {
              t:"“Parents should vote on everything, including the safety tests.”",
              why:"This reply ignores the city’s reason. Some risks are hard for users to see."
            },
            {t:"“Children fall anyway, so the surface doesn’t matter.”", why:"This reply doesn’t say who should decide."}
          ]
        },
        {
          id:"t7u1-l4-x6",
          type:"explain",
          q:"Your colleague says, “We don’t need to involve users. We’re all users ourselves.” Reply politely, with one example and one suggestion.",
          size:"3–5 sentences",
          model:"It’s true that we use products like this, and that helps. But we’re all quite similar: we have good eyesight, new phones and fast internet at work. For years, crash tests mainly used a dummy shaped like an average man, and nobody in the room may have noticed who was missing. Could we try the draft with three people who are different from us before we decide the layout?",
          points:[
            "Accepts what is true in the colleague’s point",
            "Explains the problem of a default user",
            "Gives an example from the lesson or from life",
            "Suggests a small, early step"
          ]
        }
      ],
      apply:{
        intro:"Find the default user of one thing you use every week: an app, a kitchen tool, a building entrance, a form.",
        tasks:[
          {
            t:"Describe who it was made for",
            how:[
              "Write five things the design expects of its user, for example height, hearing, language, money or time.",
              "Name two people who don’t match, and the exact feature that stops them.",
              "Suggest one change that would help them. Would it help anybody else too?",
              "Write one question you would ask those two people before you change anything."
            ],
            write:"It expects… It doesn’t fit… because… One change… It might also help… I would ask…"
          }
        ],
        proof:"A description of one default user, with one tested question for the people left out."
      },
      read:[
        {book:"datafem", where:"Chapter 1, “The Power Chapter”: “Data Science by Whom?” and “Data Science for Whom?”"},
        {book:"ics", where:"Section 1.3, “Computer Science and the Future of Society”: “Designing Technologies for Social Good”"}
      ],
      sources:[
        {
          t:"Web Japan, Japan’s “tenji blocks” pave the way for greater accessibility (Ministry of Foreign Affairs of Japan)",
          url:"https://japanupclose.web-japan.org/tech/t20211008_1.html"
        },
        {
          t:"National Museum of American History, Smashing barriers to access: Disability activism and curb cuts",
          url:"https://americanhistory.si.edu/explore/stories/smashing-barriers-access-disability-activism-and-curb-cuts"
        },
        {
          t:"Brown, S. E. (1999), The Curb Ramps of Kalamazoo: Discovering Our Unrecorded History, Independent Living Institute",
          url:"https://www.independentliving.org/docs3/brown99a.html"
        },
        {
          t:"Forman, J. and others (2019), Automobile Injury Trends in the Contemporary Fleet: Belted Occupants in Frontal Collisions, Traffic Injury Prevention",
          url:"https://www.tandfonline.com/doi/pdf/10.1080/15389588.2019.1630825"
        },
        {
          t:"University of Virginia (July 2019), Study: New Cars Are Safer, But Women Most Likely to Suffer Injury",
          url:"https://news.virginia.edu/content/study-new-cars-are-safer-women-most-likely-suffer-injury"
        },
        {
          t:"European Transport Safety Council (2021), US study says vehicle choice and crash differences help explain greater injury risks for women",
          url:"https://etsc.eu/us-study-says-vehicle-choice-and-crash-differences-help-explain-greater-injury-risks-for-women/"
        },
        {
          t:"CBS News (November 2025), US unveils new female crash test dummy, says it could be used for federal safety testing",
          url:"https://www.cbsnews.com/news/transportation-department-female-crash-test-dummy-thor/"
        },
        {
          t:"US National Highway Traffic Safety Administration (January 2026), Report to Congress: Progress with THOR-05F, WorldSID-05F, and Female Crash Safety Research",
          url:"https://www.nhtsa.gov/sites/nhtsa.gov/files/2026-01/report-congress-2026-thor-05f-worldsid-05F-female-crash-safety.pdf"
        },
        {t:"IEEE Pulse, The “Jaipur Foot”", url:"https://www.embs.org/pulse/articles/the-jaipur-foot/"},
        {
          t:"Powerhouse Museum, Australia Innovates: The Ute",
          url:"http://archive.maas.museum/australia_innovates/index710e.html?behaviour=view_article&Section_id=1080&article_id=10085"
        },
        {
          t:"Cooke, B. and Kothari, U. (eds., 2001), Participation: The New Tyranny?, Zed Books (library record)",
          url:"https://library.alnap.org/node/52152"
        }
      ]
    },
    {
      id:"t7u1-l5",
      title:"Unintended consequences",
      minutes:55,
      goals:[
        "Tell apart four kinds of unintended consequence",
        "Explain why good people miss bad effects",
        "Recognize when an effect was foreseen and ignored",
        "Map the possible effects of a plan before it starts"
      ],
      hook:{
        q:"From the 1970s, millions of wells were put into the ground in Bangladesh so that families wouldn’t drink dirty pond water. The wells were meant to save children’s lives. What did nobody check at first?",
        options:["Whether families would use the wells", "Whether the water contained arsenic", "Whether the pumps would rust"],
        answer:1,
        reveal:"**Arsenic.** The water was clear and had fewer germs, but in many places it carried a natural poison from the rocks below. The people behind the wells wanted to help. This lesson asks how such things happen, and what we can do earlier."
      },
      learn:[
        {
          h:"The clean water that wasn’t",
          body:[
            {
              lead:"In the 1970s, many people in Bangladesh drank from ponds and rivers. Germs in that water caused diarrhea, which killed large numbers of small children."
            },
            "The government, the UN children’s fund (UNICEF) and others supported a simple technology: the **tube well**, a narrow pipe with a hand pump. It brings up water from under the ground, where there are far fewer germs. Families liked it and bought millions more with their own money.",
            "In the 1990s, doctors and scientists understood that something was wrong. Some people had dark spots and hard skin on their hands and feet, signs of arsenic poisoning. Arsenic is found naturally in the ground there. It takes years to make people ill. The usual water tests of that time looked for germs, and nobody had tested these wells for arsenic.",
            {
              fig:"<svg viewBox=\"0 0 340 350\"><path class=\"d-sage\" d=\"M4 60 H336 V130 H4z\" stroke-width=\"2\"/><path class=\"d-rose\" d=\"M4 130 H336 V218 H4z\" stroke-width=\"2\"/><path class=\"d-lup\" d=\"M4 218 H336 V300 H4z\" stroke-width=\"2\"/><path class=\"d-gold\" d=\"M10 60 Q56 104 102 60z\" stroke-width=\"2\"/><text class=\"s\" x=\"56\" y=\"50\" text-anchor=\"middle\">pond</text><text class=\"s\" x=\"56\" y=\"118\" text-anchor=\"middle\">germs</text><path class=\"d-ink\" d=\"M150 34 V180\" stroke-width=\"6\" fill=\"none\"/><path class=\"d-ink\" d=\"M264 34 V268\" stroke-width=\"6\" fill=\"none\"/><text class=\"s\" x=\"150\" y=\"24\" text-anchor=\"middle\">shallow well</text><text class=\"s\" x=\"264\" y=\"24\" text-anchor=\"middle\">deep well</text><text class=\"s\" x=\"70\" y=\"166\" text-anchor=\"middle\">arsenic from</text><text class=\"s\" x=\"70\" y=\"183\" text-anchor=\"middle\">the rocks</text><text class=\"s\" x=\"206\" y=\"166\" text-anchor=\"middle\">water</text><text class=\"s\" x=\"206\" y=\"183\" text-anchor=\"middle\">looks clean</text><text class=\"s\" x=\"130\" y=\"252\" text-anchor=\"middle\">little arsenic</text><text class=\"s\" x=\"130\" y=\"269\" text-anchor=\"middle\">in most places</text><text class=\"s\" x=\"170\" y=\"322\" text-anchor=\"middle\">Clear water, no smell, no taste:</text><text class=\"s\" x=\"170\" y=\"339\" text-anchor=\"middle\">only a test shows the difference.</text></svg>",
              alt:"A drawing of the ground in layers. At the top is a pond with germs. A shallow well reaches a middle layer where arsenic comes from the rocks, and its water looks clean. A deep well reaches a lower layer with little arsenic in most places. Text at the bottom says: clear water, no smell, no taste, only a test shows the difference.",
              cap:"The well solved one problem and led to another that nobody could see."
            },
            "In 2000 a paper in the *Bulletin of the World Health Organization* called it a public health emergency. Testers later painted safe wells green and unsafe ones red, so that families could move to a safer well nearby. In 2016, Human Rights Watch reported that about 20 million people were still drinking water with too much arsenic."
          ]
        },
        {
          h:"Four kinds of unintended consequence",
          body:[
            "An **[[tas-unintended-consequence|unintended consequence]]** is an effect that the people who acted did not aim for. The word hides big differences, so sort the effects first.",
            {
              table:[
                ["Kind", "What happens", "Example"],
                ["Welcome surprise", "A benefit that nobody planned", "Calling credit became a way to send money (Lesson 1)"],
                ["Hidden harm", "The plan works, and does damage somewhere else", "Tube wells and arsenic"],
                ["People respond", "A rule or tool changes behavior, and the goal is missed", "The driving ban in Mexico City"],
                ["Foreseen and ignored", "Some people warned, and others went on", "Lead in gasoline"]
              ]
            },
            "The last kind is the important one for fairness. “Nobody could have known” is sometimes true. Sometimes it is only a comfortable thing to say."
          ]
        },
        {
          h:"When people respond: a day without a car",
          body:[
            "In 1989, Mexico City had very bad air. The city began a program called *Hoy No Circula*, “today it doesn’t drive.” Each car had to stay off the road one weekday a week, according to the last number on its plate.",
            "The economist Lucas Davis studied the air records. In a 2008 paper he found no evidence that the program had improved the air. People had found ways around it. Some households got a second car, often an old one, so they could drive every day. A 2017 study of the later extension to Saturdays also found no improvement.",
            "Supporters of such rules have an answer. They say that a ban should be judged as part of a larger plan, with cleaner fuel, checks on old engines and better buses. They also say that rules can be improved, for example by making them depend on how clean a car is. The lesson isn’t “rules never work.” It is: ask what people will do *next*."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            {h:"Your turn 1"},
            "Imagine that a company wants fewer long phone calls at its help desk. It pays a bonus to workers whose calls are short. Write one welcome effect, one hidden harm and one way that workers might respond to the bonus. A model is at the start of the next part."
          ]
        },
        {
          h:"When somebody did warn: lead in gasoline",
          body:[
            "**Check Your turn 1.** Welcome effect: simple questions are answered faster. Hidden harm: customers with difficult problems hang up without an answer. Response: workers end hard calls early, or pass them to a colleague, and the same people call again.",
            "In December 1921, Thomas Midgley, an engineer at a General Motors laboratory led by Charles Kettering, found that a lead compound stopped car engines from “knocking.” It was cheap and it worked. It was sold as “Ethyl,” a name that didn’t mention lead.",
            "Lead was already a known poison. In October 1924, workers died after they were exposed to the compound at a Standard Oil refinery in New Jersey. In May 1925, the US Surgeon General called a meeting. The doctors Yandell Henderson and Alice Hamilton warned about the danger to the public. Other ways to stop knocking, such as alcohol, were known.",
            "The companies answered that the fuel was important for progress, that factories could be made safe, and that nobody had proved harm to the public from car exhaust. In 1926 a committee chosen by the Surgeon General found no good reason for a ban, but asked for more study. Sales went on, and leaded gasoline spread around the world.",
            "Countries began to remove it from the 1970s. The last one to stop selling it for ordinary cars was Algeria, in July 2021. The UN Environment Programme says that ending its use prevents more than 1.2 million early deaths a year.",
            "The same engineer, Midgley, also worked on CFCs, the cooling gases that later damaged the ozone layer. That danger was a real surprise: scientists explained it only in 1974. The world’s answer is a success story, told in {{ozone-regime}}. One man, two products: one harm was foreseen, and the other was not."
          ]
        },
        {
          h:"Why good people miss bad effects",
          body:[
            "In 1936 the sociologist Robert K. Merton wrote a famous paper on this subject. Several of his reasons still help.",
            {
              table:[
                ["Reason", "In plain words", "A question that helps"],
                ["Not knowing", "The knowledge didn’t exist, or nobody asked for it", "What haven’t we tested?"],
                ["Error", "We expected this case to be like the last one", "What is different here?"],
                ["Wanting the result too much", "We need it now, so we don’t look further", "Who loses if this goes wrong?"]
              ]
            },
            "Economists add a fourth: the person who profits isn’t the person who pays. This is an [[externality]]. A driver enjoyed a smooth engine, and a child near the road breathed the lead."
          ]
        },
        {
          h:"Who is responsible for a surprise? Two serious views",
          body:[
            {
              table:[
                ["Judge makers by what they could have known", "Makers must answer for the results anyway"],
                [
                  "Nobody would build a well or a medicine if every surprise led to punishment",
                  "Those who earn from a product are in the best place to test it and to pay for repairs"
                ],
                ["Hindsight is unfair: after the event, every sign looks clear", "If “we didn’t know” is always enough, people gain by not looking"],
                ["Honest makers report problems sooner when they aren’t afraid", "The people who were harmed need help, whoever was at fault"]
              ]
            },
            "Laws in many countries mix the two. Facts can move your view in a real case: Was there a warning? Who received it, and when? What would a test have cost?",
            {h:"Your turn 2"},
            "Imagine that a city plans to make all its buses free. Draw a circle with “free buses” in the middle. Around it, write three first effects. From each of these, draw a line to a second effect. Mark one that you would measure from the first day. A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn 2, and where you’ll see this",
          body:[
            {
              table:[
                ["First effect", "Second effect"],
                ["More people take the bus", "Buses are full, and some older riders stop using them"],
                ["The city loses ticket money", "There is less money for new buses, unless a tax replaces it"],
                ["Some people walk and cycle less", "They get less exercise"]
              ]
            },
            "A good thing to measure from the first day is who was *walking* before. If most new riders used to walk, traffic will hardly change. If they used to drive, the plan is doing what the city hoped.",
            {h:"Where you’ll see this"},
            {
              list:[
                "**Targets at work:** people do what is counted.",
                "**App updates** that fix one thing and break another.",
                "**School rules about AI** that push students to hide their use of it.",
                "**News about a “miracle” solution.** Look for the second effects."
              ]
            }
          ]
        },
        {
          h:"Common mistakes, and key terms",
          body:[
            {
              table:[
                ["Mistake", "Better"],
                ["“It went wrong, so they had bad intentions.”", "Ask what they knew, and when."],
                ["“Everything has side effects, so do nothing.”", "Doing nothing has effects too. Children were dying from pond water."],
                ["“Nobody could have known.”", "Look for early warnings, and for who heard them."],
                ["Counting only the harms", "List the benefits, and who received them."]
              ]
            },
            {terms:["tas-unintended-consequence", "tas-second-order-effect", "externality", "precautionary-principle"]}
          ]
        }
      ],
      try:[
        {
          id:"t7u1-l5-x1",
          after:1,
          type:"match",
          q:"Match each short case with the kind of unintended consequence.",
          pairs:[
            ["A game made for children turns out to help patients exercise their hands", "Welcome surprise", "Nobody planned that the game would help patients."],
            [
              "A quiet electric scooter is good for the air, and blind walkers can’t hear it",
              "Hidden harm",
              "The scooter does what it should, but it puts other people in danger."
            ],
            [
              "A school counts library books borrowed, so students borrow books and don’t open them",
              "People respond",
              "The number of borrowed books goes up, but the students don’t read more."
            ],
            [
              "An engineer reports a weak part, and the company sells the product anyway",
              "Foreseen and ignored",
              "The engineer gave a warning, so the company knew about the problem."
            ]
          ]
        },
        {
          id:"t7u1-l5-x2",
          after:2,
          type:"mcq",
          q:"A Mexico City rule kept each car off the road one day a week. What did a 2008 study of this program find?",
          options:[
            {
              t:"No evidence of cleaner air, partly because people found ways around the rule",
              ok:true,
              why:"For example, some households got an extra car."
            },
            {
              t:"Proof that no rule about cars can ever improve the air anywhere",
              why:"The study looked at one program in one city. Supporters name other rules that could work better."
            },
            {t:"Cleaner air on weekdays, and much dirtier air every weekend", why:"The 2008 paper found no evidence that the air got better."},
            {
              t:"A large drop in the number of cars owned in the city",
              why:"The study points the other way. Because of the rule, some people had a reason to get another car."
            }
          ]
        },
        {
          id:"t7u1-l5-x3",
          after:4,
          type:"order",
          q:"Put the history of leaded gasoline in order.",
          items:[
            {t:"A General Motors laboratory finds that a lead compound stops engine knock", why:"The laboratory found this in December 1921."},
            {t:"Workers die after exposure at a refinery in New Jersey", why:"The workers died in October 1924."},
            {t:"Doctors and companies argue at the Surgeon General’s meeting", why:"The meeting took place in May 1925, after the deaths."},
            {t:"Countries begin to remove lead from gasoline", why:"Countries started to do this in the 1970s."},
            {t:"Algeria becomes the last country to stop selling it for cars", why:"Algeria stopped in July 2021, a century after the discovery."}
          ]
        },
        {
          id:"t7u1-l5-x4",
          after:4,
          type:"mcq",
          q:"Which fact shows most clearly that the danger of leaded gasoline was **foreseen**?",
          options:[
            {t:"It was sold for many decades in many countries", why:"The gasoline sold well for a long time, but this doesn’t tell you who knew what."},
            {t:"It made car engines run more smoothly", why:"The smooth engines were the benefit. They don’t show what people knew about the danger."},
            {
              t:"Medical experts warned about it in public in 1925",
              ok:true,
              why:"The experts warned people early, and the companies answered them. So the companies had heard the warning."
            },
            {t:"The United Nations celebrated its end in 2021", why:"The year 2021 is the end of the story. The question is about what people knew before."}
          ]
        },
        {
          id:"t7u1-l5-x5",
          after:6,
          type:"sort",
          q:"Which view of responsibility does each argument support?",
          buckets:["Judge by what makers could have known", "Makers must answer for the results"],
          items:[
            {t:"“The test for this poison didn’t exist when they built it.”", b:0, why:"This argument looks at what people knew at the time."},
            {t:"“They earned money from it, so they should pay to clean it up.”", b:1, why:"It doesn’t matter for this argument what the makers knew."},
            {t:"“If we punish every mistake, nobody will report one.”", b:0, why:"The speaker worries that people will be afraid of punishment and hide their mistakes."},
            {t:"“If not knowing is an excuse, companies will stop testing.”", b:1, why:"The speaker worries about what companies will do if this excuse works."},
            {t:"“Families need treatment today, whoever was at fault.”", b:1, why:"This argument starts with the results for the families, not with the question of fault."}
          ]
        },
        {
          id:"t7u1-l5-x6",
          type:"explain",
          q:"Someone says, “The wells in Bangladesh prove that aid projects do more harm than good.” Give a fair reply.",
          size:"4–6 sentences",
          model:"The arsenic was a terrible harm, and testing earlier would have made a big difference. But one case can’t prove something about all aid projects. The wells were also an answer to a real problem: germs in pond water were killing children. The people behind them didn’t know about the arsenic, because the usual tests looked for germs. A better lesson is to test for what you haven’t thought of, keep measuring, and act quickly when something looks wrong.",
          points:[
            "Takes the harm seriously",
            "Says that one case can’t prove a general claim",
            "Mentions the problem that the wells were meant to solve",
            "Draws a lesson that people can use"
          ]
        }
      ],
      apply:{
        intro:"Make an effects map for one real plan in your life: a new rule at home, a change at work, an app your family wants to use.",
        tasks:[
          {
            t:"Draw two circles of effects",
            how:[
              "Write the plan in the middle of a page.",
              "In the first circle, write three things that will happen soon.",
              "In the second circle, write what each of those could cause.",
              "Mark each effect with + or −, and write who feels it.",
              "Choose one warning sign. Write how and when you will check it."
            ],
            write:"The plan… First effects… Second effects… Who gains… Who loses… My warning sign… I will check it by…"
          }
        ],
        proof:"A map with two circles, and one warning sign with a date."
      },
      read:[
        {
          book:"ics",
          where:"Section 1.3, “Computer Science and the Future of Society”: “Evaluating Negative Consequences of Technology”",
          note:"The same questions for software and AI."
        }
      ],
      sources:[
        {
          t:"Smith, A. H., Lingas, E. O. and Rahman, M. (2000), Contamination of drinking-water by arsenic in Bangladesh: a public health emergency, Bulletin of the World Health Organization",
          url:"https://iris.who.int/server/api/core/bitstreams/db157677-fc42-4ed4-bac7-9eb0a026e668/content"
        },
        {
          t:"Human Rights Watch (April 6, 2016), Nepotism and Neglect: The Failing Response to Arsenic in the Drinking Water of Bangladesh’s Rural Poor",
          url:"https://www.hrw.org/report/2016/04/06/nepotism-and-neglect/failing-response-arsenic-drinking-water-bangladeshs-rural"
        },
        {
          t:"Davis, L. W. (2008), The Effect of Driving Restrictions on Air Quality in Mexico City, Journal of Political Economy",
          url:"https://www.journals.uchicago.edu/doi/abs/10.1086/529398"
        },
        {
          t:"Davis, L. W. (2017), Saturday Driving Restrictions Fail to Improve Air Quality in Mexico City, Scientific Reports",
          url:"https://www.nature.com/articles/srep41652"
        },
        {
          t:"European Environment Agency (2013), Late lessons from early warnings, volume 2, chapter 3 (lead in petrol)",
          url:"https://www.eea.europa.eu/en/analysis/publications/late-lessons-2/late-lessons-chapters/late-lessons-ii-chapter-3/@@download/file"
        },
        {
          t:"Rosner, D. and Markowitz, G. (1985), A “Gift of God”?: The Public Health Controversy over Leaded Gasoline during the 1920s, American Journal of Public Health",
          url:"https://ajph.aphapublications.org/doi/pdfplus/10.2105/AJPH.75.4.344"
        },
        {
          t:"UN Environment Programme (August 30, 2021), Era of leaded petrol over, eliminating a major threat to human and planetary health",
          url:"https://www.unep.org/en/news-and-stories/press-release/era-leaded-petrol-over-eliminating-major-threat-human-and-planetary"
        },
        {
          t:"Merton, R. K. (1936), The Unanticipated Consequences of Purposive Social Action, American Sociological Review",
          url:"https://www.d.umn.edu/cla/faculty/jhamlin/4111/Readings/MertonSocialAction.htm"
        }
      ]
    },
    {
      id:"t7u1-l6",
      title:"Asking good questions about any new technology",
      minutes:60,
      goals:[
        "Explain why new technology is hard to control both early and late",
        "Give the best case for caution and the best case for freedom to try",
        "Ask five questions about any technology, new or old",
        "Study one everyday object and write what you found"
      ],
      hook:{
        q:"In 2021, one country changed its constitution to protect brain activity and information from the brain, before most people had ever used a brain-reading device. Which country?",
        options:["Chile", "Switzerland", "South Korea"],
        answer:0,
        reveal:"**Chile.** Two years later its Supreme Court used these ideas in a real case about a headset. Supporters call the change wise preparation. Critics call it too early. In this lesson, you learn to argue both, and to ask questions that work for a headset, an app or an elevator."
      },
      learn:[
        {
          h:"A law for a technology that had hardly arrived",
          body:[
            {
              lead:"Guido Girardi, a former senator in Chile, bought a headset called Insight. It is made by the US company Emotiv, and it measures electrical signals from the brain."
            },
            "Girardi had been one of the politicians behind a 2021 change to Chile’s constitution. The new words say that scientific and technological development must serve people, and that the law must protect brain activity and the information that comes from it.",
            "Girardi went to court about the data that the headset had collected. According to accounts of the case, the company answered that users had agreed to its terms, and that the data it kept for research carried no names. In August 2023 the Supreme Court decided in Girardi’s favor and ordered the data to be deleted. Reports called it the first ruling of its kind in the world.",
            "Not everybody was pleased, and the critics weren’t only companies. Some legal scholars and brain scientists say that the devices sold today can’t read thoughts, that privacy law already covers the data, and that unclear new rights could slow down medical research. Supporters reply that rules come too late when they wait for harm. In November 2025, UNESCO’s member states adopted a global recommendation on the ethics of such technology.",
            "Who is right? Before you choose, look at the problem that both sides face."
          ]
        },
        {
          h:"The control dilemma",
          body:[
            "In 1980 the British scholar David Collingridge described a trap. When a technology is new, it is easy to change, but nobody knows its effects. When its effects are clear, it is everywhere, and change is slow and expensive. This is the **[[tas-control-dilemma|control dilemma]]**, also called the Collingridge dilemma. Rules between countries make it harder still, because each country moves at its own speed.",
            {
              fig:"<svg viewBox=\"0 0 340 300\"><defs><marker id=\"t7u1f\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><path class=\"d-ink\" d=\"M34 236 V18\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t7u1f)\"/><path class=\"d-ink\" d=\"M34 236 H326\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t7u1f)\"/><path class=\"d-ink\" d=\"M40 44 C130 50 200 190 318 214\" stroke-width=\"3\" fill=\"none\"/><path class=\"d-ink\" d=\"M40 220 C150 212 210 110 318 88\" stroke-width=\"3\" stroke-dasharray=\"7 5\" fill=\"none\"/><text class=\"s\" x=\"48\" y=\"30\" text-anchor=\"start\">how easy it is to change</text><text class=\"s\" x=\"330\" y=\"52\" text-anchor=\"end\">what we know</text><text class=\"s\" x=\"330\" y=\"69\" text-anchor=\"end\">about its effects</text><text class=\"s\" x=\"40\" y=\"256\" text-anchor=\"start\">just invented</text><text class=\"s\" x=\"328\" y=\"256\" text-anchor=\"end\">used everywhere</text><path class=\"d-gold\" d=\"M70 232 H160 V240 H70z\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"276\" text-anchor=\"middle\">Gold bar: a good time for small, reversible</text><text class=\"s\" x=\"170\" y=\"293\" text-anchor=\"middle\">trials, with a date for review</text></svg>",
              alt:"A graph over time, from just invented to used everywhere. A solid line, how easy it is to change, starts high and falls. A dashed line, what we know about its effects, starts low and rises. They cross near the middle. A mark on the early part of the line, before they cross, stands for a good time for small, reversible trials with a date for review.",
              cap:"No point on the graph has high knowledge and easy change together. The lines show an idea, not measured data."
            },
            "You have met this trap already. Arsenic was found when millions of wells were in use. Lead was in the fuel of whole countries before the damage was measured.",
            "The dilemma isn’t a reason to give up. It suggests a plan: begin small, measure early, and keep a way back."
          ]
        },
        {
          h:"Caution or freedom to try? The strongest case for each",
          body:[
            "People who design rules often begin from one of two starting points.",
            {
              table:[
                ["Caution first", "Freedom to try first"],
                [
                  "The [[precautionary-principle]]: if serious harm is possible, a lack of full proof is no reason to wait with protection",
                  "[[tas-permissionless-innovation|Permissionless innovation]]: people may try new things, unless there is good evidence of serious harm"
                ],
                [
                  "Some harms can’t be undone. Lead stayed in soil and in bodies for decades",
                  "Some benefits are lost without anybody noticing. Nobody counts the people whom a delayed invention would have helped"
                ],
                [
                  "The people who take the risk are often not the people who earn the money",
                  "Rules written too early protect big companies, because only they can pay for all the paperwork"
                ],
                ["Asking for tests pushes makers toward safer designs", "We learn by using things. No laboratory could have predicted mobile money"]
              ]
            },
            "Many real rules mix the two. A new medicine needs strong proof before it is sold. A new game doesn’t. The difference is how serious the harm could be, and whether it can be undone.",
            "What evidence could change a mind here? For a certain technology: How large is the possible harm? Can it be reversed? What did similar products do? What did waiting cost last time?"
          ]
        },
        {
          h:"Five questions for any technology",
          body:[
            "The five questions below bring the whole unit together. They work for a new app, and also for a thing so old that nobody looks at it any more.",
            {
              table:[
                ["Question", "Ask also…", "From"],
                [
                  "**1. Purpose.** What problem does it solve, and whose problem?",
                  "Who says that it’s a problem? What did people do before?",
                  "Lesson 1"
                ],
                ["**2. People.** Who gains, who pays, and who is left out?", "Who was it tested on?", "Lessons 2 and 4"],
                ["**3. Design.** What does it make easy, and what does it make hard?", "Who chose that? Could it be different?", "Lessons 2 and 4"],
                ["**4. Spread.** What happens if almost everybody uses it?", "What disappears? What do people do next?", "Lessons 3 and 5"],
                ["**5. Repair.** What if it goes wrong?", "Who will notice? Can we stop, change it or go back?", "Lesson 5"]
              ]
            },
            "They have no “correct” final answer. Two honest people can agree on every fact here and still decide differently, because one cares more about safety and the other more about cost or freedom. That is a disagreement about values. The questions help you to see where it begins.",
            {tip:"Short on time? Ask questions 2 and 5. Who is left out, and can we go back?"}
          ]
        },
        {
          h:"A community that asks first",
          body:[
            "The Amish are Christian communities in North America, known for simple clothes and horse-drawn carriages. Many people think that they refuse all technology. They don’t. Researchers such as Jameson Wetmore describe something more interesting: many groups discuss what a tool would do to family and community life, and then decide.",
            "The telephone is a well-known example. Some groups decided to keep it out of the house, in a small building that several families could share. They could call a doctor, but a ringing phone didn’t interrupt dinner. Rules differ from group to group, and they change.",
            "You may not want such rules, and people inside these communities don’t all agree with them either. For a person who wants to live differently, a group decision can feel heavy. But the method is worth studying: they ask question 4, about spread, *before* the tool is everywhere."
          ]
        },
        {
          h:"Example: a menu on a phone",
          body:[
            "Here are the five questions on an ordinary thing: a restaurant menu that you open by scanning a square code with your phone. **Imagine** a small restaurant that has replaced all its paper menus.",
            {
              ex:"1. Purpose: The owner saves on printing and can change prices in a minute. Before this, a paper menu worked without a battery. So it is mostly the owner’s problem that is solved.\n2. People: The owner gains. Guests who like large text can zoom in. Guests without a smartphone, with an empty battery or with poor eyesight may be left out.\n3. Design: It makes changing prices easy. It makes talking about the food a little harder. If the page counts visitors, it also collects data.\n4. Spread: If all restaurants do this, a phone becomes necessary for eating out. Waiters may answer fewer questions about food and more about the code.\n5. Repair: If the internet fails, nobody can order. This is easy to fix: keep a few paper menus.\nMy conclusion: useful, if paper stays available for anyone who asks. I’d change my mind if guests never asked for paper in a three-month trial.",
              label:"Example: five questions about a phone menu"
            },
            "Notice the last sentence. The writer says what would change the conclusion. That small habit makes an opinion worth discussing."
          ]
        },
        {
          h:"Your turn",
          body:[
            {h:"Your turn"},
            "Imagine that your building wants to replace its door keys with a phone app. Answer questions 2 and 5 only. Then write a conclusion with “if,” and say what would change your mind. A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn, and where you’ll see this",
          body:[
            {
              ex:"People: Residents who lose keys gain, and so does the manager, who can cancel a lost phone. Children, visitors and people without a smartphone may be left out. Repair: If the app or the power fails, people could be locked out at night. The manager would need a phone number that somebody answers, and a normal key as a backup. Conclusion: I’d accept the app if everyone can also have a key. I’d change my mind if the app had no failures in a six-month trial.",
              label:"A model answer"
            },
            {h:"Where you’ll see this"},
            {
              list:[
                "**At work:** “We’re moving to a new system.” Ask who tested it, and how to go back.",
                "**In town:** public meetings about cameras, scooters or solar farms.",
                "**At school:** new learning software for every child.",
                "**In the news:** each story about AI is a chance to practice question 1. Whose problem is it?"
              ]
            }
          ]
        },
        {
          h:"Common mistakes, and key terms",
          body:[
            {
              table:[
                ["Mistake", "Better"],
                ["Asking only “Is it good or bad?”", "Ask “For whom, for what, and compared with what?”"],
                ["Asking questions only about things you dislike", "Use the same five for a product you love."],
                ["Treating a value as a fact", "Say “I care more about privacy than about speed,” and people can answer you."],
                ["“It’s too late to change it.”", "It is harder, but lead was removed from gasoline all over the world."]
              ]
            },
            {terms:["tas-control-dilemma", "tas-permissionless-innovation", "precautionary-principle", "tas-reversibility"]}
          ]
        }
      ],
      try:[
        {
          id:"t7u1-l6-x1",
          after:1,
          type:"mcq",
          q:"Which sentence describes the control dilemma?",
          options:[
            {
              t:"New technology is always more dangerous than old technology",
              why:"The dilemma isn’t about danger. It’s about how knowledge and the chance to change things develop over time."
            },
            {t:"Governments and companies never agree about rules", why:"They sometimes do agree. And you’d still have the dilemma even if everybody agreed."},
            {t:"Early on we know too little, and later it’s hard to change", ok:true, why:"Collingridge described this trap in 1980."},
            {t:"Users want to control a technology, and its makers don’t let them", why:"This can happen, but it’s a different problem."}
          ]
        },
        {
          id:"t7u1-l6-x2",
          after:2,
          type:"sort",
          q:"Which starting point does each argument support? Judge the argument, not whether you agree.",
          buckets:["Caution first", "Freedom to try first"],
          items:[
            {
              t:"“This chemical would stay in rivers for a century. Test it before it is sold.”",
              b:0,
              why:"Nobody could undo this harm, so the speaker wants protection first."
            },
            {t:"“If every idea needed a permit, only rich companies would have ideas.”", b:1, why:"The speaker names something that we lose when rules come early."},
            {t:"“The patients who might be saved this year can’t wait ten years.”", b:1, why:"The speaker counts what it costs to wait."},
            {
              t:"“The company earns the money, and the neighbors take the risk.”",
              b:0,
              why:"The neighbors didn’t choose the risk, and the speaker wants to protect them."
            },
            {t:"“We’ll only learn how people use it when they use it.”", b:1, why:"The speaker thinks that we learn things from real use that we can’t learn from tests."}
          ]
        },
        {
          id:"t7u1-l6-x3",
          after:3,
          type:"match",
          q:"A town may buy sensors that turn street lights down when nobody is there. Match each remark with one of the five questions.",
          pairs:[
            ["“Is it about saving money, or about seeing the stars again?”", "Purpose", "This remark asks which problem the town wants to solve."],
            ["“Do people who walk home at night feel less safe?”", "People", "This remark asks who might have to pay a price for the new lights."],
            ["“Why can’t a resident turn a light up by hand?”", "Design", "The resident asks what the design makes hard, and whether it could be different."],
            ["“What if every town did this, and bats and insects came back?”", "Spread", "This remark imagines that many towns do the same, and asks what would follow."],
            ["“If the sensors fail, do the lights stay on or off?”", "Repair", "This remark asks what happens when something goes wrong."]
          ]
        },
        {
          id:"t7u1-l6-x4",
          after:3,
          type:"sort",
          q:"People discuss a robot that delivers food in a town. Is each statement a **fact to check** or a **value**?",
          buckets:["Fact to check", "Value"],
          items:[
            {t:"“The robot stopped working on 14 days last winter.”", b:0, why:"You can look at a record to see if this is right."},
            {t:"“A friendly face matters more than a fast delivery.”", b:1, why:"This sentence says what someone cares about, and no record can settle that."},
            {t:"“Sidewalks should belong to people first.”", b:1, why:"“Should” tells you that the speaker is giving a view about what is right."},
            {t:"“Deliveries became cheaper by a fifth after the robots came.”", b:0, why:"You can compare the prices before and after the robots came."},
            {
              t:"“Wheelchair users had to go around the robots twelve times in one week.”",
              b:0,
              why:"Someone could count this. But what the town should do about it is a question of values."
            }
          ]
        },
        {
          id:"t7u1-l6-x5",
          after:5,
          type:"spot",
          q:"A report recommends a phone app for library cards. Tap the parts that make its conclusion **weaker**.",
          ask:"makes the conclusion weaker",
          parts:[
            {
              t:"The app saves each reader about a minute at the desk, according to our two-week count.",
              flag:false,
              why:"The report names a benefit that was measured, and it says where the number comes from."
            },
            " ",
            {t:"Everybody loves it.", flag:true, why:"“Everybody” can’t be right, and the report doesn’t say who was asked."},
            " ",
            {t:"Readers without a phone can still use a plastic card.", flag:false, why:"The report thinks about readers who might be left out."},
            " ",
            {
              t:"We didn’t look at problems, because the app is new.",
              flag:true,
              why:"The best time to look for problems is when a tool is new, because it’s still easy to change."
            },
            " ",
            {t:"We will check the number of failed scans again in March.", flag:false, why:"A good plan includes a date when people check the results again."},
            " ",
            {t:"There is no way back now, so further questions are useless.", flag:true, why:"If something is hard to undo, you should ask more questions, not fewer."}
          ]
        },
        {
          id:"t7u1-l6-x6",
          type:"explain",
          q:"Was Chile right to change its constitution in 2021, before brain-reading devices were common? Give the best argument for each side in fair words. Then name one fact that could change a person’s mind.",
          size:"5–7 sentences",
          model:"Supporters would say that the best time to protect people is before a technology is everywhere, because later the companies and the habits are hard to change. They could add that brain data is unusually personal. Critics would say that today’s headsets can’t read thoughts, that privacy law already covers the data, and that unclear rights may slow down useful medical research. Both sides want to protect patients and users. One fact that could change a mind is whether courts needed the new words to decide cases, or whether older privacy law would have given the same result.",
          points:[
            "Gives a strong reason for acting early",
            "Gives a strong reason for waiting",
            "Uses fair words for both sides",
            "Names a fact that somebody could check"
          ]
        }
      ],
      apply:{
        intro:"Now study one everyday object with the five questions. Choose something ordinary, such as an elevator, a washing machine, a plastic bottle, a school bell, an alarm clock or a remote control. Ordinary things are good for practice because we have stopped noticing them.",
        tasks:[
          {
            t:"Study one object with five questions",
            how:[
              "Name the object. Write what people did before it.",
              "Purpose: whose problem does it solve?",
              "People: who gains, who pays, and who is left out?",
              "Design: what does it make easy, and what does it make hard?",
              "Spread: what changed when almost everybody had one?",
              "Repair: what happens when it breaks, or when we want to stop using it?",
              "Finish with a conclusion that uses “if,” and one fact that would change your mind."
            ],
            write:"My object… Before it… 1. Purpose… 2. People… 3. Design… 4. Spread… 5. Repair… My conclusion… I’d change my mind if…"
          },
          {
            t:"Compare with somebody",
            how:[
              "Ask a friend or relative to answer questions 2 and 4 for the same object.",
              "Mark one place where you disagree. Is it about a fact or about a value?"
            ]
          }
        ],
        proof:"A half-page study of one object, with a conclusion that could change."
      },
      read:[
        {
          book:"ics",
          where:"Section 1.3, “Computer Science and the Future of Society”",
          note:"How people who build technology can ask these questions early."
        },
        {book:"soc", where:"Section 8.4, “Theoretical Perspectives on Media and Technology”"}
      ],
      sources:[
        {
          t:"Programa de Derecho, Ciencia y Tecnología, UC Chile, Girardi/Emotiv Inc., Rol 105065-2023, Supreme Court of Chile (in Spanish)",
          url:"https://derechocienciaytecnologia.uc.cl/sentencia/girardi-emotiv-inc-rol-105065-2023-corte-suprema/"
        },
        {
          t:"Chilean Supreme Court ruling on the protection of brain activity: neurorights, personal data protection, and neurodata, Frontiers in Psychology (2024)",
          url:"https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2024.1330439/full"
        },
        {
          t:"Chilean neurorights legislation and its relevance for mental health: Criticisms and outlook (journal article, 2023)",
          url:"https://www.redalyc.org/journal/582/58275673008/html/"
        },
        {
          t:"A Critical Perspective on NeuroRights: Comments Regarding Ethics and Law (2021)",
          url:"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8573066/"
        },
        {
          t:"UNESCO (November 2025), Recommendation on the Ethics of Neurotechnology",
          url:"https://www.unesco.org/en/legal-affairs/recommendation-ethics-neurotechnology"
        },
        {
          t:"Collingridge, D. (1980), The Social Control of Technology; discussed in The Collingridge Dilemma and Its Implications for Regulating Financial and Economic Crime, Laws",
          url:"https://doi.org/10.3390/laws15010005"
        },
        {
          t:"Thierer, A., Permissionless Innovation: The Continuing Case for Comprehensive Technological Freedom, Mercatus Center",
          url:"https://www.semanticscholar.org/paper/Permissionless-Innovation:-The-Continuing-Case-for-Thierer/1744da518f1fbde038c22e04b42840019fc23bb8"
        },
        {
          t:"Wetmore, J. M. (2007), Amish Technology: Reinforcing Values and Building Community, IEEE Technology and Society Magazine",
          url:"https://cspo.org/library/amish-technology-reinforcing-values-and-building-community"
        }
      ]
    }
  ],
  codex:[
    {
      id:"tas-tools-and-people",
      title:"Do tools shape people, or do people shape tools?",
      aka:["technological determinism", "social shaping", "social construction of technology", "SCOT", "affordances"],
      tags:["technology", "society", "history"],
      summary:"Two classic answers to one old question, the best evidence for each, and the middle position that many researchers take.",
      levels:{
        starter:[
          "People often talk about technology as if it acted alone: “Phones changed the family.” Others say that people are always in charge: “It’s only a tool.” Both ideas have names.",
          {
            list:[
              "**[[tas-technological-determinism|Technological determinism]]:** tools come first, and society follows.",
              "**[[tas-social-shaping|Social shaping]]:** groups of people decide what a tool becomes."
            ]
          },
          "Think of a path through a park. Where the ground is flat, people walk more easily. But people also make new paths, and the city later puts stones on them. The ground matters, and so do the walkers.",
          "Mobile money in Kenya shows both. It was first planned for paying back small loans. Tests with customers led the company to launch it for sending money home, and then it changed daily life for millions.",
          {key:"Ask how much, in this case, and through which step."}
        ],
        builder:[
          "Use evidence and not taste. If the same change follows a tool into very different countries, that supports the first view. If the same tool has opposite effects in two places, that supports the second. If the change had started before the tool arrived, look for another cause.",
          "Fishing in Kerala, India, has been studied from both sides. Robert Jensen (2007) found that prices in different markets became more alike after mobile phones arrived. Janaki Srinivasan and Jenna Burrell (2013) found that debt and local relationships limited what fishers could do with a phone. The findings fit together: the tool opened a possibility, and conditions decided who could use it.",
          "The word [[affordance]] is helpful here. It means what an object lets a person do. A phone makes a secret message easy. It doesn’t write one.",
          {
            table:[
              ["Sweeping claim", "A version that can be checked"],
              ["“Phones killed reading.”", "“In my country, adults under 30 read fewer books a year in 2025 than in 2010.”"],
              ["“People control their tools.”", "“In our office, half of the staff switched off the default alerts.”"]
            ]
          },
          "A good claim names a group, a place, a time and something to measure. It also leaves the cause open until there is evidence for it."
        ],
        pro:[
          "Robert Heilbroner’s article “Do Machines Make History?” (1967) is a classic defense of a *limited* determinism. Few scholars today defend the strong version, in which technology alone decides the form of a society. The softer version remains common: technology is a strong cause among others, and it works through prices, competition and habits.",
          "Trevor Pinch and Wiebe Bijker (1984) set out the social construction of technology, often shortened to SCOT. They used the history of the bicycle. Different *relevant social groups* saw different problems in the same machine. This is *interpretative flexibility*. Later the argument ends and one form becomes normal, a step they called *closure*. Critics reply that this approach says more about the birth of a technology than about its effects, and that it can miss people who had no voice in the argument.",
          "The historian Thomas Hughes suggested the idea of *technological momentum*. A young system is easier for people to shape. An old and large one, such as a power network, pushes back, because of its buildings, jobs and laws. This idea joins the two views by adding time.",
          "Ian Hutchby (2001) brought affordances into sociology as a way between the extremes. In your own work, name the mechanism: price, speed, pressure from rivals, a law, a habit. A sentence with a mechanism can be tested, and a sentence about “impact” usually can’t."
        ]
      },
      related:["tas-are-tools-neutral", "tas-five-questions", "attention-design"],
      read:[{book:"dighum", where:"Chapter 11, “Are We in Control?”"}],
      sources:[
        {
          t:"Pinch and Bijker (1984), The Social Construction of Facts and Artefacts",
          url:"https://journals.sagepub.com/doi/10.1177/030631284014003004"
        },
        {
          t:"Hutchby (2001), Technologies, Texts and Affordances, Sociology",
          url:"https://www.cambridge.org/core/journals/sociology/article/abs/technologies-texts-and-affordances/457E4AAEB29CFF941E9D18B51F967591"
        },
        {
          t:"Does Technology Drive History? The Dilemma of Technological Determinism, MIT Press (1994)",
          url:"https://sts-program.mit.edu/book/technology-drive-history-dilemma-technological-determinism"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"tas-are-tools-neutral",
      title:"Are tools neutral?",
      aka:["neutrality of technology", "value-neutrality", "do artifacts have politics", "Winner", "Moses bridges"],
      tags:["technology", "ethics", "design"],
      summary:"Three positions on whether objects carry values, why intention and effect need separate evidence, and a two-part swap test.",
      levels:{
        starter:[
          "“It’s just a tool” is one of the most common sentences about technology. Sometimes it is a fair point, and sometimes it hides a choice.",
          {
            list:[
              "**Neutral:** good and bad come from the person who uses the tool.",
              "**Designs carry choices:** size, price and settings help some uses and some people more than others.",
              "**Some systems need a certain order:** a few technologies seem to require strong central control."
            ]
          },
          "Keep two questions apart. What did the maker *intend*? What does the design *do*? A step at a shop door may have no bad intention behind it, and a wheelchair user still can’t get in.",
          {key:"Effect and intention are two questions, and each needs its own evidence."}
        ],
        builder:[
          "Try the swap test. **Swap the users:** keep the tool and imagine different people. **Swap the design:** keep the people and change one feature. If either swap changes the result a lot, the design matters.",
          "The best-known example is Langdon Winner’s story of low bridges on Long Island, New York (1980). In his account, the official Robert Moses kept them low so that buses, and the poor and Black people who used them, couldn’t reach the beach. Bernward Joerges (1999) and others dispute the motive and some of the facts. Use the story as a debate, not as a proof.",
          "A stronger modern example is the pulse oximeter, which estimates blood oxygen with light. A 2020 study in the *New England Journal of Medicine* found that it missed low oxygen about three times as often in Black patients as in white patients. Newer studies in 2026 found errors in both directions, so the details are still studied. Nobody needs to intend such an error for it to matter.",
          "In a discussion, ask which position is behind each proposal. People who see a neutral tool suggest training and punishment. People who see choices in the design suggest a new design. Often both are needed."
        ],
        pro:[
          "Joseph Pitt is a leading defender of value-neutrality, the view that values belong to people and their decisions. Boaz Miller’s article “Is Technology Value-Neutral?” (2021) argues against it. The defenders’ strongest point is about responsibility. If objects carry blame, people may escape it. The critics’ strongest point is about patterns. A design can favor a group again and again, although no single user intends that.",
          "Winner made two separate claims. The first is that an arrangement can settle an issue in a community, as a low bridge would. The second is that some technologies are *inherently* political, because they need a particular kind of organization. The second claim is harder to prove. A nuclear plant needs expert control, but how much of this is physics, and how much is a choice about ownership and safety?",
          "Law often avoids the philosophical question. India’s 1994 law on prenatal tests forbids a use, telling parents the sex of a baby, and it also requires the clinics that hold the machines to register. This works in both views.",
          "For systems that make decisions with data, the discussion continues under the name [[algorithmic-bias]]. The careful habit is the same: report the effect for each group, and then look for evidence about the cause."
        ]
      },
      related:["tas-tools-and-people", "tas-who-designs", "tas-five-questions"],
      read:[{book:"datafem", where:"Chapter 1, “The Power Chapter”"}],
      sources:[
        {t:"Miller (2021), Is Technology Value-Neutral?", url:"https://journals.sagepub.com/doi/abs/10.1177/0162243919900965"},
        {
          t:"Joerges (1999), Do Politics have Artefacts?",
          url:"https://www.ssoar.info/ssoar/bitstream/document/33570/1/ssoar-ssos-1999-3-joerges-Do_Politics_have_Artefacts.pdf"
        },
        {t:"Sjoding and others (2020), Racial Bias in Pulse Oximetry Measurement", url:"https://www.nejm.org/doi/full/10.1056/NEJMc2029240"}
      ],
      checked:"2026-12"
    },
    {
      id:"tas-who-designs",
      title:"Who gets to design things?",
      aka:["default user", "curb-cut effect", "user involvement", "levels of participation"],
      tags:["technology", "design", "inclusion"],
      summary:"How the imagined user shapes a product, four levels of user power, and the best case for experts and for users.",
      levels:{
        starter:[
          "Every designer imagines a person who will use the thing. This is the [[tas-default-user|default user]]. If nobody says who it is, the default user is often similar to the designer.",
          "A ticket machine may expect a tall person who sees well, has a bank card and reads the local language. Everybody else has to work harder.",
          "Design for people who were left out can help many others. Ramps cut into the edge of the sidewalk were made for wheelchair users. They also help people with strollers, suitcases and carts. This is the [[tas-curb-cut-effect|curb-cut effect]].",
          {key:"Ask who tested it, and who couldn’t."}
        ],
        builder:[
          "“We involved users” can mean very different things. Four steps make it clear.",
          {
            table:[
              ["Step", "What users can do"],
              ["Told", "Hear about the finished design"],
              ["Asked", "Give an opinion, and others decide"],
              ["Decide together", "Vote on the design while it can still change"],
              ["Lead", "Start the project and own the result"]
            ]
          },
          "Each step can be right for some decision. Users often know best where a process hurts. Experts often know best about risks that can’t be seen, such as the strength of a bridge or the security of data.",
          "To find out whether users had real influence, look for one thing that changed because of them. If nothing changed, the meeting may have been for show.",
          "Cars show how a default user can stay hidden. Crash tests mainly used a dummy shaped like an average man. A 2019 study from the University of Virginia found a much higher risk of serious injury for women in frontal crashes. A 2021 study from an insurance-funded institute found that car type and crash type explain part of that gap. Good reports give both."
        ],
        pro:[
          "The Scandinavian tradition of [[participatory-design]] began with trade unions in the 1970s. Its aim was political as well as practical: workers should have power over the tools that change their work. Many company projects today use the same methods, such as workshops and paper models, without that sharing of power. {{co-design-real-users}} explains the methods.",
          "Critics speak about the limits. In *Participation: The New Tyranny?* (2001), edited by Bill Cooke and Uma Kothari, several writers argue that participation can hide power. Loud voices win, poor people give their time for free, and a plan made elsewhere gets a stamp of approval. Defenders reply with better practice: payment, small groups, an independent leader, and a public record of what changed.",
          "Craft knowledge is easily overlooked in official histories. The Jaipur foot, an artificial foot developed in India in the late 1960s, came from work between the craftsman Ram Chandra Sharma and the surgeon P. K. Sethi. It was made for people who walk barefoot, squat and sit on the floor.",
          "When you read a statistic about an unfair design, check three things: what was compared, what was held constant, and what the reply says. A difference between groups can come from the design, from the situations people are in, or from both."
        ]
      },
      related:["co-design-real-users", "tas-are-tools-neutral", "tas-five-questions"],
      read:[{book:"datafem", where:"Chapter 1, “The Power Chapter”: “Data Science by Whom?”"}],
      sources:[
        {
          t:"National Museum of American History, Smashing barriers to access",
          url:"https://americanhistory.si.edu/explore/stories/smashing-barriers-access-disability-activism-and-curb-cuts"
        },
        {
          t:"University of Virginia (2019), Study: New Cars Are Safer, But Women Most Likely to Suffer Injury",
          url:"https://news.virginia.edu/content/study-new-cars-are-safer-women-most-likely-suffer-injury"
        },
        {
          t:"ETSC (2021), on the reply from the US Insurance Institute for Highway Safety",
          url:"https://etsc.eu/us-study-says-vehicle-choice-and-crash-differences-help-explain-greater-injury-risks-for-women/"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"tas-unintended-consequences",
      title:"Unintended consequences of technology",
      aka:["side effects", "second-order effects", "unanticipated consequences", "leaded gasoline", "Hoy No Circula"],
      tags:["technology", "history", "policy"],
      summary:"Four kinds of effect that nobody aimed for, why people miss them, and how to map them before a plan starts.",
      levels:{
        starter:[
          "A plan can work and still do something that nobody wanted. An [[tas-unintended-consequence|unintended consequence]] is an effect that the people who acted did not aim for.",
          {
            list:[
              "**Welcome surprise:** a benefit that nobody planned.",
              "**Hidden harm:** the plan works and does damage somewhere else.",
              "**People respond:** a rule changes behavior, and the goal is missed.",
              "**Foreseen and ignored:** somebody warned, and others went on."
            ]
          },
          "In Bangladesh, wells protected families from germs in pond water. In many places, the well water contained natural arsenic, and nobody had tested for it. The people behind the wells wanted to save lives.",
          {key:"Ask what happens next, and then ask it again."}
        ],
        builder:[
          "Make an effects map before a plan starts. Put the plan in the middle. Write three first effects around it. From each one, draw a line to a second effect. Mark who feels each one. Choose one warning sign and a date to check it.",
          "Pay special attention to people’s responses. In Mexico City, a program from 1989 kept each car off the road one weekday a week. A 2008 study found no evidence of cleaner air. One reason was that some households got another car. Supporters say that such rules need cleaner fuel, checks on old engines and good buses beside them.",
          "Before you accept “nobody could have known,” look for early warnings. Experts warned in 1925 about lead in gasoline. The last country stopped selling it for ordinary cars in 2021.",
          "Doing nothing has effects as well. Compare a plan with what would happen without it, and not with a perfect world. For harm that falls on people outside a deal, see [[externality]] and {{fixing-externalities}}."
        ],
        pro:[
          "Robert K. Merton’s paper “The Unanticipated Consequences of Purposive Social Action” (1936) gave the subject its classic form. His reasons include ignorance, error, and what he called the imperious immediacy of interest: we want the result so much that we don’t look further. He also described predictions that change behavior and so make themselves false.",
          "Two warnings about the idea itself. First, it can become an argument against any reform. A general belief that plans always fail isn’t evidence about *this* plan. Second, “unintended” can be used as an excuse. The better questions are: What was known, by whom, and when? What would a test have cost?",
          "Leaded gasoline and CFCs make a useful pair, because the engineer Thomas Midgley worked on both. Lead was a known poison, and doctors objected in public within a few years. The danger of CFCs to the ozone layer was first explained in 1974, decades after they went on sale. The world acted on it in 1987 (see {{ozone-regime}}).",
          "For evaluation, measure the outcome and also the likely side effects, choose them before the start, and compare with a place or group without the plan. The idea of a [[counterfactual]] is the center of every fair judgment here."
        ]
      },
      related:["ozone-regime", "fixing-externalities", "tas-five-questions"],
      read:[{book:"ics", where:"Section 1.3, “Computer Science and the Future of Society”"}],
      sources:[
        {
          t:"UNEP (2021), Era of leaded petrol over",
          url:"https://www.unep.org/en/news-and-stories/press-release/era-leaded-petrol-over-eliminating-major-threat-human-and-planetary"
        },
        {
          t:"Davis (2008), The Effect of Driving Restrictions on Air Quality in Mexico City",
          url:"https://www.journals.uchicago.edu/doi/abs/10.1086/529398"
        },
        {
          t:"Smith, Lingas and Rahman (2000), Contamination of drinking-water by arsenic in Bangladesh",
          url:"https://iris.who.int/server/api/core/bitstreams/db157677-fc42-4ed4-bac7-9eb0a026e668/content"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"tas-five-questions",
      title:"Five questions about any technology",
      aka:["technology assessment", "Collingridge dilemma", "control dilemma", "questions about new technology"],
      tags:["technology", "decisions", "critical thinking"],
      summary:"Purpose, people, design, spread and repair: a short set of questions for any tool, and why the timing of questions matters.",
      levels:{
        starter:[
          "You don’t need to be an engineer to ask a good question about a new tool. These five work for an app, a machine or a public plan.",
          {
            ol:[
              "**Purpose:** what problem does it solve, and whose problem?",
              "**People:** who gains, who pays, and who is left out?",
              "**Design:** what does it make easy, and what does it make hard?",
              "**Spread:** what happens if almost everybody uses it?",
              "**Repair:** what if it goes wrong, and can we go back?"
            ]
          },
          "Finish with a conclusion that has an “if” in it, and say what would change your mind. Practice on ordinary things, such as an elevator or a school bell.",
          {key:"No time? Ask who is left out, and whether we can go back."}
        ],
        builder:[
          "Ask early. In 1980 David Collingridge described the [[tas-control-dilemma|control dilemma]]. When a technology is new, it is easy to change, but its effects are unknown. When the effects are known, change is hard. So a good plan is small at first, is measured from the first day, has a date for review, and keeps the old way ready for a while.",
          "Keep facts and values apart. “The scanner fails twice a day” can be checked. “Speed matters more than privacy” is a value. Two people may agree on every fact and still choose differently. Say which kind of disagreement you have. It saves a lot of time.",
          {
            table:[
              ["In a meeting, you could say", "It belongs to"],
              ["“Which problem are we solving, and who told us about it?”", "Purpose"],
              ["“Who tried it, and who couldn’t?”", "People"],
              ["“What is switched on by default?”", "Design"],
              ["“What will people stop doing?”", "Spread"],
              ["“Who can stop it, and how fast?”", "Repair"]
            ]
          },
          "Use the same questions for tools you like."
        ],
        pro:[
          "Public bodies have formal versions of this work, often called *technology assessment* or *impact assessment*. They range from expert reports for a parliament to panels of ordinary citizens. The value of any version depends on timing, on who takes part, and on whether the answer can change the decision.",
          "Two starting points compete in policy. The [[precautionary-principle]] says that a lack of full proof is no reason to delay protection when serious harm is possible. [[tas-permissionless-innovation|Permissionless innovation]], a phrase that Adam Thierer has defended in a book, says that trying new things should be allowed unless there is good evidence of serious harm. Each side has a real cost to point to: harm that can’t be undone, or benefits that never arrive.",
          "A useful way between them is to sort by [[tas-reversibility|reversibility]] and by size of harm. Small and reversible: try it, and watch. Large and permanent: ask for strong evidence first. The hard cases are in the middle, where effects build up slowly or fall on people who have no voice.",
          "Chile is a real test of early action. It changed its constitution in 2021 to protect brain activity and the information from it. In 2023 its Supreme Court ordered a company to delete one user’s brain data. Critics say that existing privacy law would have been enough, and that the science is described too strongly. Supporters say that waiting is also a decision."
        ]
      },
      related:["tas-tools-and-people", "tas-unintended-consequences", "tas-who-designs"],
      read:[{book:"ics", where:"Section 1.3, “Computer Science and the Future of Society”"}],
      sources:[
        {
          t:"The Collingridge Dilemma and Its Implications for Regulating Financial and Economic Crime, Laws",
          url:"https://doi.org/10.3390/laws15010005"
        },
        {
          t:"UC Chile, Girardi/Emotiv Inc., Supreme Court of Chile (in Spanish)",
          url:"https://derechocienciaytecnologia.uc.cl/sentencia/girardi-emotiv-inc-rol-105065-2023-corte-suprema/"
        },
        {
          t:"Thierer, Permissionless Innovation, Mercatus Center",
          url:"https://www.semanticscholar.org/paper/Permissionless-Innovation:-The-Continuing-Case-for-Thierer/1744da518f1fbde038c22e04b42840019fc23bb8"
        }
      ],
      checked:"2026-12"
    }
  ],
  terms:[
    {
      id:"tas-technological-determinism",
      term:"Technological determinism",
      def:"The view that technology follows its own path and is the main cause of social change, so society has to follow.",
      codex:"tas-tools-and-people"
    },
    {
      id:"tas-social-shaping",
      term:"Social shaping (of technology)",
      def:"The view that groups of people, with their needs, money and power, decide what a technology becomes.",
      codex:"tas-tools-and-people"
    },
    {
      id:"tas-value-neutrality-tools",
      term:"Neutrality of tools",
      def:"The view that a tool is neither good nor bad, and that values belong only to the people who use it.",
      codex:"tas-are-tools-neutral"
    },
    {
      id:"tas-default-choice",
      term:"Default setting",
      def:"What a product does if you change nothing. Somebody chose it, and most of its power comes from people leaving it as it is.",
      codex:"tas-are-tools-neutral"
    },
    {
      id:"tas-general-purpose-technology",
      term:"General-purpose technology",
      def:"A technology that is useful in almost every kind of work, such as electricity. Its large effects often come late, after other things have changed too."
    },
    {
      id:"tas-historical-analogy",
      term:"Historical analogy",
      def:"A comparison of something new with something from the past. It can suggest questions, but it can’t prove what will happen."
    },
    {
      id:"tas-default-user",
      term:"Default user",
      def:"The person a designer imagines while making something, often without saying so.",
      codex:"tas-who-designs"
    },
    {
      id:"tas-curb-cut-effect",
      term:"Curb-cut effect",
      def:"When a design made for people who were left out also helps many others, as sidewalk ramps do.",
      codex:"tas-who-designs"
    },
    {
      id:"tas-unintended-consequence",
      term:"Unintended consequence",
      def:"An effect that the people who acted did not aim for. It can be good or bad, and somebody may have warned about it.",
      codex:"tas-unintended-consequences"
    },
    {
      id:"tas-second-order-effect",
      term:"Second-order effect",
      def:"An effect of an effect: what happens next, because of the first result.",
      codex:"tas-unintended-consequences"
    },
    {
      id:"tas-control-dilemma",
      term:"Control dilemma (Collingridge dilemma)",
      def:"Early on, a technology is easy to change but its effects are unknown. Later its effects are known, but it is hard to change.",
      codex:"tas-five-questions"
    },
    {
      id:"tas-permissionless-innovation",
      term:"Permissionless innovation",
      def:"The principle that people may try new things without asking first, unless there is good evidence of serious harm.",
      codex:"tas-five-questions"
    },
    {
      id:"tas-reversibility",
      term:"Reversibility",
      def:"How easily a decision or a technology can be stopped, changed or undone.",
      codex:"tas-five-questions"
    }
  ],
  bank:[
    {
      id:"t7u1-q01",
      lesson:"t7u1-l1",
      level:1,
      q:"What does **technological determinism** say?",
      options:[
        {t:"People choose freely how each new tool will be used", why:"This is close to the opposite view, which is called social shaping."},
        {t:"Technology follows its own path, and society has to follow", ok:true, why:"People with this view see tools as the main cause of social change."},
        {t:"Governments should decide which tools people may own", why:"This sentence proposes a rule, but determinism is a claim about causes."},
        {t:"Old tools are usually better made than new ones", why:"Determinism doesn’t say anything about how well tools are made."}
      ]
    },
    {
      id:"t7u1-q02",
      lesson:"t7u1-l1",
      level:1,
      q:"What is an **affordance**?",
      options:[
        {
          t:"The price that most customers are able to pay for a tool",
          why:"The word looks like “afford” in the money sense, but here it means something else."
        },
        {t:"The purpose that the makers wrote in the instructions", why:"People often use a tool for things that the instructions never mention."},
        {t:"Something an object lets a person do", ok:true, why:"A handle affords pulling, for example, and a phone affords calling from a boat."},
        {t:"A rule about who may use an object", why:"People make rules. An affordance comes from the object and the person together."}
      ]
    },
    {
      id:"t7u1-q03",
      lesson:"t7u1-l1",
      level:2,
      q:"A company sells a small speaker for music. Parents start using it to listen for a baby in the next room, and the company later adds a “baby mode.” Which description fits best?",
      options:[
        {t:"The speaker forced parents to change how they care for babies", why:"Nobody forced the parents. They found a use that they wanted."},
        {t:"The company had planned the baby use from the first day", why:"The question tells you that the company added the mode later, after parents had started."},
        {t:"Users found a new use, and the makers then changed the tool", ok:true, why:"M-Pesa’s story is similar: what users did with it led the makers to change the product."},
        {t:"Neither side had any influence on what the speaker became", why:"Both sides had an influence. Parents found the new use, and the company built it in."}
      ]
    },
    {
      id:"t7u1-q04",
      lesson:"t7u1-l1",
      level:2,
      q:"Which sentence is the easiest to check with evidence?",
      options:[
        {t:"“Smartphones have changed absolutely everything about modern life.”", why:"Nobody can measure “everything”."},
        {
          t:"“In our town, fewer people under 20 joined a sports club in 2025 than in 2015.”",
          ok:true,
          why:"This sentence names a group, a place, two dates and something that you can count."
        },
        {
          t:"“Young people today are the victims of their screens, and nobody in our town is doing anything.”",
          why:"“Victims” is a judgment, and the sentence gives no clear group or date to check."
        },
        {t:"“Technology always wins in the end.”", why:"You can’t test this sentence, because nothing could show that it’s false."}
      ]
    },
    {
      id:"t7u1-q05",
      lesson:"t7u1-l1",
      level:3,
      q:"One study finds that phones helped fishers get better prices. A later study finds that fishers in debt had to sell to one agent. What is the most careful conclusion?",
      options:[
        {
          t:"The first study must be wrong, because the second is newer",
          why:"A newer study isn’t automatically better, and both of these can be right."
        },
        {t:"Phones have no effect on markets", why:"The first study found an effect, and the second one doesn’t deny it."},
        {
          t:"Debt is the only thing that decides prices, in this market and in any other market",
          why:"The second study found one limit in one place. You can’t make a rule for every market from that."
        },
        {
          t:"Phones helped, and how much they helped depended on local conditions",
          ok:true,
          why:"This conclusion keeps both findings and says when each one matters."
        }
      ]
    },
    {
      id:"t7u1-q06",
      lesson:"t7u1-l1",
      level:3,
      q:"A defender of “technology drives change” hears that nobody is forced to own a smartphone. What is the **strongest** reply?",
      options:[
        {
          t:"“When banks, schools and jobs expect one, refusing costs more each year.”",
          ok:true,
          why:"This is the argument from pressure. The defender accepts that people can choose, but shows that it costs them something to refuse."
        },
        {t:"“Phones have minds of their own, so they decide for us.”", why:"No serious defender says this. It would just be easy to attack."},
        {t:"“Everybody who refuses a smartphone is afraid of progress.”", why:"This reply attacks people and doesn’t give a reason."},
        {
          t:"“Smartphones are good for people, so it doesn’t matter whether they choose them or not.”",
          why:"Whether smartphones are good for people is one question. What causes change is another."
        }
      ]
    },
    {
      id:"t7u1-q07",
      lesson:"t7u1-l2",
      level:1,
      q:"In debates about technology, what does “tools are neutral” mean?",
      options:[
        {t:"Good and bad come from the people who use a tool, not from the tool", ok:true, why:"Joseph Pitt defends this position."},
        {
          t:"Every tool is equally useful to everybody, whatever body or skills they have",
          why:"Even a defender of neutrality can agree that some tools are better made than others."
        },
        {t:"Tools should never be sold to governments", why:"This is about who may buy a tool. The debate is about where good and bad come from."},
        {t:"Tools have no effect on anything", why:"A neutral tool can still have large effects through the people who use it."}
      ]
    },
    {
      id:"t7u1-q08",
      lesson:"t7u1-l2",
      level:1,
      q:"Langdon Winner wrote that bridges on Long Island were built low to keep buses away from a beach. Why do scholars still disagree about this?",
      options:[
        {t:"Nobody knows where the bridges are", why:"The bridges are well known. People argue about the reason for their height."},
        {t:"The bridges were all taken down before anyone could measure them", why:"Researchers have compared how high the bridges are."},
        {
          t:"Evidence of the motive is thin, and buses were restricted anyway",
          ok:true,
          why:"The motive depends mainly on what one person remembered. Critics also point out that the parkway rules restricted buses anyway."
        },
        {
          t:"Winner said that his story was only a joke",
          why:"Winner used the story as a serious example. The joke is in the title of the reply by Joerges."
        }
      ]
    },
    {
      id:"t7u1-q09",
      lesson:"t7u1-l2",
      level:2,
      q:"An airport puts all charging sockets at floor level. Travelers in wheelchairs and with bad backs can’t reach them. Which statement is about **effect** only?",
      options:[
        {t:"The airport doesn’t care about disabled travelers", why:"This is a claim about what the airport cares about, and the sockets alone don’t show that."},
        {t:"The designers wanted people to move on quickly", why:"This is a guess about what the designers intended."},
        {t:"The architect forgot to think about wheelchairs", why:"This is a guess about what the architect was thinking."},
        {t:"Some travelers can’t charge a phone without help", ok:true, why:"You can see this at the airport, whatever anybody intended."}
      ]
    },
    {
      id:"t7u1-q10",
      lesson:"t7u1-l2",
      level:2,
      q:"A city’s bike-share app needs a credit card. People without one can’t rent a bicycle. A planner asks, “What if riders could pay with cash at a shop?” Which test is this?",
      options:[
        {t:"Swap the users, because riders without cards are different people", why:"The planner is thinking of the same riders but wants to change how they pay."},
        {t:"Swap the design, because one feature changes for the same people", ok:true, why:"Only the way to pay changes. The riders stay the same."},
        {t:"A test of intention, because it shows why cards were chosen", why:"The question doesn’t tell you why the city chose cards at first."},
        {t:"A test of neutrality, because cash is a neutral way to pay", why:"Cash isn’t neutral either, because it suits some riders better than others."}
      ]
    },
    {
      id:"t7u1-q11",
      lesson:"t7u1-l2",
      level:3,
      q:"A company answers complaints about its app with “It’s only a tool. Users decide.” When is this answer the **weakest**?",
      options:[
        {
          t:"When the harm comes from a setting that the company switched on for everyone",
          ok:true,
          why:"The company chose this setting before any user could decide anything."
        },
        {
          t:"When one user broke the law on purpose with an ordinary feature",
          why:"In this case, the user’s choice explains a lot, so the company’s answer is stronger."
        },
        {
          t:"When the app has a clear warning and many settings that users can change",
          why:"With a warning and settings like these, users really have control. This helps the company’s argument."
        },
        {t:"When users of the app live in several countries", why:"The number of countries doesn’t tell you who caused the harm."}
      ]
    },
    {
      id:"t7u1-q12",
      lesson:"t7u1-l2",
      level:3,
      q:"Study A finds that a medical device reads too high for one group. Study B, six years later, finds that a newer set of devices reads too low. What should a careful reader do?",
      options:[
        {t:"Trust Study A, since it was the first to look at the question", why:"A study isn’t right just because it was the first."},
        {
          t:"Decide that the two studies cancel each other, so there is no error",
          why:"If one device reads too high and another too low, the patient still doesn’t get a correct reading."
        },
        {
          t:"Compare the devices, patients and methods, and expect the picture to change",
          ok:true,
          why:"The two studies weren’t done in the same way, and this may explain the different results."
        },
        {
          t:"Stop reading about it, because experts can’t agree",
          why:"When experts disagree, it’s worth looking closer. Both studies found errors that matter."
        }
      ]
    },
    {
      id:"t7u1-q13",
      lesson:"t7u1-l3",
      level:1,
      q:"What is a **general-purpose technology**?",
      options:[
        {
          t:"A machine that is sold in every country and has the same price everywhere",
          why:"It doesn’t matter where the machine is sold. Ask how many kinds of work use it."
        },
        {t:"A technology that anybody can use without training", why:"People in factories had to learn a lot before they could use electricity well."},
        {
          t:"A technology useful in almost every kind of work, once other things change too",
          ok:true,
          why:"Electricity is the classic example."
        },
        {t:"A product that a government gives to all its citizens", why:"This sentence tells you who pays, not what the technology can do."}
      ]
    },
    {
      id:"t7u1-q14",
      lesson:"t7u1-l3",
      level:1,
      q:"What did Claude Fischer find about early telephone companies in the United States?",
      options:[
        {
          t:"They first sold the phone for business and practical tasks",
          ok:true,
          why:"The companies only started to advertise friendly chat many years later."
        },
        {t:"They refused to serve anybody in the countryside", why:"Rural people did get telephones, and many farmers built their own lines."},
        {t:"They designed the phone mainly for women", why:"Many women used the phone for friendly talk, but the companies had other customers in mind."},
        {t:"They sold phones only to people who already had electricity", why:"That isn’t what Fischer found."}
      ]
    },
    {
      id:"t7u1-q15",
      lesson:"t7u1-l3",
      level:2,
      q:"A clinic moves its paper forms to tablets. Nurses fill in the same twelve pages, in the same order, on a screen. Which story from the history of technology does this look like?",
      options:[
        {t:"The *Jikji*, printed with metal type", why:"The story of the *Jikji* is about who printed first, not about people who keep an old process."},
        {
          t:"The village phone ladies in Bangladesh, who sold calls to neighbors",
          why:"This story is about work that a technology created and later took away again."
        },
        {t:"The first press in Istanbul", why:"This story is about why a tool arrived when it did."},
        {t:"One big electric motor on the old factory shaft", ok:true, why:"The factory got new power but kept its old way of working. The clinic is doing the same with its forms."}
      ]
    },
    {
      id:"t7u1-q16",
      lesson:"t7u1-l3",
      level:2,
      q:"Dittmar studied whether cities with early printing presses grew faster. Why did he use each city’s distance from Mainz, where Gutenberg worked?",
      options:[
        {
          t:"To show that Mainz was the richest city in Europe",
          why:"It didn’t matter for Dittmar whether Mainz was rich. He needed a reason for early presses that wasn’t growth itself."
        },
        {
          t:"To deal with the problem that printers may have chosen cities that would grow anyway",
          ok:true,
          why:"Cities near Mainz got presses earlier because they were near, not because they were growing. So the distance helps to separate cause from choice."
        },
        {t:"To work out how long it took to carry a printed book", why:"The study is about how cities grew, not about travel times."},
        {
          t:"To prove that Gutenberg was the first printer in the world",
          why:"The study doesn’t say this, and movable type was older in East Asia."
        }
      ]
    },
    {
      id:"t7u1-q17",
      lesson:"t7u1-l3",
      level:3,
      q:"“The telephone took decades to change daily life, so this new gadget will change daily life in a few decades too.” What is the main weakness?",
      options:[
        {t:"The telephone changed daily life immediately", why:"The telephone was slow to change daily life, so that part of the sentence is right."},
        {t:"History can never teach us anything about new tools", why:"History can suggest good questions, but it can’t promise you anything."},
        {
          t:"It picks one winner and forgets gadgets that never spread",
          ok:true,
          why:"A slow start doesn’t mean that success will come later. Many slow gadgets simply failed."
        },
        {
          t:"A gadget must be compared with electricity, not with the telephone",
          why:"You have to test every comparison. If you choose another famous winner, you get the same problem."
        }
      ]
    },
    {
      id:"t7u1-q18",
      lesson:"t7u1-l3",
      level:3,
      q:"A reporter reads a study of new home electricity connections in rural Kenya and writes, “Electricity does nothing for the poor.” Which correction is the fairest?",
      options:[
        {
          t:"“Electricity always raises incomes, and the study is wrong.”",
          why:"This correction throws away good evidence, and its own claim is too strong in the other direction."
        },
        {
          t:"“In this trial, connections alone changed little in the first years.”",
          ok:true,
          why:"This correction keeps the finding, and it says where and for how long the study looked."
        },
        {
          t:"“Researchers disagree, so nobody can say anything about electricity.”",
          why:"Studies can still say something useful about the conditions that they looked at."
        },
        {
          t:"“The study shows that people in Kenya prefer other kinds of power.”",
          why:"The study measured effects and cost. It didn’t show what people prefer."
        }
      ]
    },
    {
      id:"t7u1-q19",
      lesson:"t7u1-l4",
      level:1,
      q:"What is a **default user**?",
      options:[
        {t:"A customer who never changes the settings", why:"“Default” can be about a setting, but here it’s about a person in the designer’s mind."},
        {
          t:"The first person who buys a new product and tells others about it",
          why:"This person is an early customer. Designers imagine the default user before anyone buys."
        },
        {t:"The person a designer imagines, often without saying so", ok:true, why:"Designers often imagine a person who is similar to themselves."},
        {t:"A user who has broken the rules of a service", why:"“Default” has a legal meaning like this for debts, but not here."}
      ]
    },
    {
      id:"t7u1-q20",
      lesson:"t7u1-l4",
      level:1,
      q:"What does the **curb-cut effect** describe?",
      options:[
        {
          t:"A design for people who were left out that helps many others too",
          ok:true,
          why:"Ramps in sidewalks help wheelchair users, and also people with strollers or suitcases."
        },
        {t:"The money that a city saves when it builds cheaper sidewalks", why:"The effect is about the people who benefit, not about the cost."},
        {t:"The danger that a new design brings to people who see well", why:"This would be a side effect of the design."},
        {t:"The way that old streets become narrower each time they are repaired", why:"The width of the streets has nothing to do with this idea."}
      ]
    },
    {
      id:"t7u1-q21",
      lesson:"t7u1-l4",
      level:2,
      q:"A company tests a voice assistant with its own staff, who are all between 22 and 35. Children’s voices are then badly understood at home. What went wrong first?",
      options:[
        {t:"The families bought the assistant for the wrong room", why:"The assistant would have the same problem in any room, because it depends on the kind of voice."},
        {
          t:"The test group matched the makers and not the people who would use it",
          ok:true,
          why:"The company tested the assistant only with young adults who work there, so its default user was someone like them."
        },
        {t:"Voice assistants can’t be made to understand children", why:"You can’t know that from the question, because the company never tested children’s voices."},
        {t:"The company asked too many people for their opinion", why:"The company didn’t ask too many people. The group was too narrow."}
      ]
    },
    {
      id:"t7u1-q22",
      lesson:"t7u1-l4",
      level:2,
      q:"A mayor says, “Residents helped design the new square.” Which fact would support this the best?",
      options:[
        {t:"The plan was on a poster in the town hall for a month", why:"A poster only informs the residents. They are told, but not asked."},
        {t:"Many residents came to the opening party", why:"When the party takes place, all the decisions have already been made."},
        {
          t:"The mayor has lived in the town since childhood and knows the square well",
          why:"The mayor is one resident with power. That doesn’t mean that the other residents took part."
        },
        {t:"The first plan had no trees, and residents voted to add them", ok:true, why:"The residents had a vote, and the design changed because of it."}
      ]
    },
    {
      id:"t7u1-q23",
      lesson:"t7u1-l4",
      level:3,
      q:"A study found, “For women with seat belts, the odds of a serious injury in a frontal crash are 73% higher than for men.” A colleague cites it as proof that crash dummies are the only cause. What is your advice?",
      options:[
        {
          t:"Remove the number, because a later study by a different group has made it completely worthless",
          why:"The 73% is a real result, and the later study helps to explain it."
        },
        {t:"Keep it as it is, because a large number convinces readers", why:"A number can convince readers and still not support the claim."},
        {
          t:"Keep the number, name the study, and add that car type and crash type explain part of the gap",
          ok:true,
          why:"Readers then learn what the study found, and also that there are other causes."
        },
        {t:"Change it to “much more likely,” so that nobody can check it", why:"This wording hides the evidence from the readers."}
      ]
    },
    {
      id:"t7u1-q24",
      lesson:"t7u1-l4",
      level:3,
      q:"Which finding would give the most support to people who want experts, not users, to lead a project?",
      options:[
        {t:"Most users in a survey said that they like good design", why:"Everyone likes good design. This finding doesn’t compare the two ways of working."},
        {
          t:"In similar projects, the user-led designs failed safety tests more often",
          ok:true,
          why:"This finding compares the two ways of working, and safety matters to both sides."
        },
        {t:"An expert in one project was well known", why:"An expert can be famous, but that doesn’t tell you how good the results were."},
        {
          t:"Users in one project disagreed with each other in the first meeting",
          why:"It’s normal that people disagree at the beginning. This tells you little about the final design."
        }
      ]
    },
    {
      id:"t7u1-q25",
      lesson:"t7u1-l5",
      level:1,
      q:"What makes a consequence **unintended**?",
      options:[
        {t:"It is harmful to most people", why:"Some unintended effects are welcome."},
        {t:"The people who acted did not aim for it", ok:true, why:"An unintended effect can be good or bad. It can be a surprise, or others may have warned about it."},
        {t:"It happens many years later", why:"An unintended effect can already appear on the first day."},
        {t:"Nobody could possibly have predicted it", why:"In some cases, people predicted the effect and others ignored them."}
      ]
    },
    {
      id:"t7u1-q26",
      lesson:"t7u1-l5",
      level:1,
      q:"Why wasn’t the arsenic in Bangladesh’s wells found at the start?",
      options:[
        {t:"Families hid the problem from the doctors", why:"People only became ill after years, and few of them knew why."},
        {t:"The water had a strange color that people were used to", why:"The water was clear, and it had no smell or taste."},
        {t:"Factories added the arsenic much later", why:"The arsenic is natural and comes from the ground."},
        {t:"The usual tests looked for germs, not for arsenic", ok:true, why:"The testers weren’t looking for arsenic, and clear water seemed safe."}
      ]
    },
    {
      id:"t7u1-q27",
      lesson:"t7u1-l5",
      level:2,
      q:"A city pays people for each kilogram of plastic they collect. Some people start buying clean plastic bags to hand in. Which kind of effect is this?",
      options:[
        {t:"People respond to the rule, and the goal is missed", ok:true, why:"The city pays for weight, not for clean streets, so people find the easiest way to get the money."},
        {t:"A welcome surprise, because more plastic is collected", why:"The city collects more plastic, but the streets don’t get cleaner."},
        {
          t:"A hidden harm, because plastic is poisonous to touch",
          why:"The question doesn’t say this. The problem is how people react to the payment."
        },
        {t:"Foreseen and ignored, because an expert warned the city", why:"The question doesn’t mention any warning."}
      ]
    },
    {
      id:"t7u1-q28",
      lesson:"t7u1-l5",
      level:2,
      q:"Which question is most useful for finding a **second-order** effect of a new free parking lot?",
      options:[
        {t:"“How many cars fit in the parking lot?”", why:"This question is about the size of the lot. It doesn’t ask about any effect."},
        {t:"“Will drivers be pleased on the first day?”", why:"Whether drivers are pleased is a first effect."},
        {t:"“If more people drive here, what happens to the bus line?”", ok:true, why:"More drivers are the first effect, and this question asks what they will cause."},
        {t:"“Which company will paint the white lines?”", why:"The lines are a practical detail of the plan."}
      ]
    },
    {
      id:"t7u1-q29",
      lesson:"t7u1-l5",
      level:3,
      q:"A company says about a harmful product, “Nobody could have known.” What would be the strongest evidence **against** this?",
      options:[
        {t:"The product hurt a very large number of people in several countries", why:"You can see how large the harm was, but not what the company knew."},
        {t:"The company’s own files contain a warning from before the sale", ok:true, why:"The warning shows that somebody in the company knew, and when."},
        {t:"A scientist explained the danger clearly ten years after the sale", why:"The scientist explained this after the sale, so it fits what the company says."},
        {t:"Other products from the same company were also unpopular", why:"A product can be unpopular without anyone knowing that it’s harmful."}
      ]
    },
    {
      id:"t7u1-q30",
      lesson:"t7u1-l5",
      level:3,
      q:"“New technology has side effects, so we should wait until it is proved completely safe.” What does this argument leave out?",
      options:[
        {t:"Side effects are always small and disappear quickly", why:"Side effects can be large and last for decades, as they did with lead."},
        {
          t:"Technology is made by companies, and companies are always careful about safety",
          why:"Companies aren’t always careful. The history of leaded gasoline shows that."
        },
        {t:"Only governments can cause side effects", why:"Anyone who does something can cause side effects."},
        {
          t:"Waiting has effects too, and nothing is ever proved completely safe",
          ok:true,
          why:"While people wait, the old problem goes on, as when families keep drinking dirty water."
        }
      ]
    },
    {
      id:"t7u1-q31",
      lesson:"t7u1-l6",
      level:1,
      q:"What does **permissionless innovation** mean?",
      options:[
        {
          t:"Companies may copy each other’s inventions freely",
          why:"This is about who owns an idea. The term is about whether you need approval to try something."
        },
        {
          t:"Trying new things is allowed, unless there is good evidence of serious harm",
          ok:true,
          why:"With this rule, the person who wants to stop a new thing has to give the evidence."
        },
        {
          t:"New tools need no rules at any time, whatever they do and whoever is harmed by them",
          why:"Serious defenders of the idea accept rules when there’s evidence of harm."
        },
        {t:"Users must agree before a product can collect their data", why:"When users have to agree first, it’s called consent. That’s a different idea."}
      ]
    },
    {
      id:"t7u1-q32",
      lesson:"t7u1-l6",
      level:1,
      q:"Which of the five questions asks, “What happens if almost everybody uses it?”",
      options:[
        {t:"Purpose", why:"The question about purpose asks which problem the tool solves, and for whom."},
        {t:"Design", why:"The question about design asks what the tool makes easy or hard."},
        {t:"Repair", why:"The question about repair asks what happens when the tool goes wrong."},
        {t:"Spread", ok:true, why:"This question looks past the first users and asks about the whole group."}
      ]
    },
    {
      id:"t7u1-q33",
      lesson:"t7u1-l6",
      level:2,
      q:"A school wants to try an app that marks homework. Which plan fits the control dilemma the best?",
      options:[
        {
          t:"Two classes try it for one term, with a review in May and the old way kept ready",
          ok:true,
          why:"The trial is small, the school checks the results, and it can still go back to the old way."
        },
        {t:"All classes start on Monday, so that nobody falls behind", why:"Nobody knows the effects yet, and once everyone uses the app, it’s hard to change anything."},
        {t:"The school waits until every other school has finished testing", why:"If every school waited for the others, nobody would learn anything."},
        {t:"The school signs for ten years, because this lowers the price", why:"With a ten-year contract, the school can’t easily go back."}
      ]
    },
    {
      id:"t7u1-q34",
      lesson:"t7u1-l6",
      level:2,
      q:"Two neighbors agree that a new camera would cut bicycle theft and film people’s visitors. One is for it and one is against. What are they disagreeing about?",
      options:[
        {t:"A fact, because one of them must have the wrong numbers", why:"The question says that they agree on both effects."},
        {t:"A definition, because they don’t know what a camera is", why:"The question doesn’t suggest that they misunderstand the word."},
        {
          t:"A value: how much safety is worth compared with privacy",
          ok:true,
          why:"Both neighbors know the same facts but weigh them differently. More facts might help, but they may still disagree."
        },
        {t:"Nothing, because people who agree on facts can’t disagree", why:"People can agree on the facts and still disagree, and it happens every day."}
      ]
    },
    {
      id:"t7u1-q35",
      lesson:"t7u1-l6",
      level:3,
      q:"A supporter of early rules hears, “Today’s headsets can’t read thoughts, so there is nothing to protect.” Which reply uses the control dilemma?",
      options:[
        {
          t:"“Headsets can already read every thought that we have, whatever the scientists say.”",
          why:"This goes against what the critics report about today’s devices, and it doesn’t use the dilemma."
        },
        {t:"“If we wait until they can, they may be everywhere and hard to change.”", ok:true, why:"The speaker accepts the fact about today’s headsets but says that waiting could be a mistake."},
        {t:"“People who say this are paid by the industry.”", why:"This reply attacks people and doesn’t answer their point."},
        {t:"“All new products should be banned for a hundred years.”", why:"This demand is extreme, and most supporters of caution wouldn’t make it."}
      ]
    },
    {
      id:"t7u1-q36",
      lesson:"t7u1-l6",
      level:3,
      q:"Which conclusion about a new tool is the most useful for a discussion?",
      options:[
        {t:"“It’s the future, and people will get used to it.”", why:"This conclusion gives no reason, and there’s nothing that you could check."},
        {t:"“I’d never use it, and nothing could change my mind.”", why:"After a sentence like this, there’s nothing left to discuss."},
        {
          t:"“It has good sides and bad sides, like everything else in life, so each person has to decide alone.”",
          why:"You could say this about anything, so it doesn’t help the discussion."
        },
        {
          t:"“I’d support it if a paper form stays. A trial with no complaints would change my mind.”",
          ok:true,
          why:"The speaker names a condition and also says which evidence would change their mind."
        }
      ]
    }
  ]
});
