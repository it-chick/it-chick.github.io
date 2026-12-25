/* Technology and Society · Unit 6 · Fair and accountable AI */
ICA.addUnit({
  id:"t7u6",
  track:"t7",
  n:6,
  title:"Fair and accountable AI",
  icon:"🏛️",
  blurb:"When AI helps to decide about people, who makes sure it is fair, who explains, and who answers for harm? You calculate fairness measures, read real court cases, compare laws from several regions, and hear the best case on each side of hard questions about policing, war and copyright. At the end, you audit a scholarship system and write the rules for its use.",
  goals:[
    "Calculate and compare fairness measures, and explain why they can disagree",
    "Say what a person affected by an automated decision can ask for, using real court cases",
    "Map who is responsible for a harm, and report rulings without making them bigger than they are",
    "Present the strongest arguments on AI in policing, war, copyright and regulation",
    "Audit a selection system and write an AI policy that people can check"
  ],
  read:[
    {
      book:"ospol",
      where:"Chapter 11, section 11.5 “Due Process and Judicial Fairness”",
      note:"The older idea behind this unit: fair procedures, reasons, and a chance to be heard."
    },
    {
      book:"alstonhr",
      where:"Chapter 13, section A.2 “Towards Regulation”",
      note:"How states move from voluntary codes to binding rules for companies."
    }
  ],
  lessons:[
    {
      id:"t7u6-l1",
      title:"Fair to whom? Bias, and meanings that clash",
      minutes:65,
      hook:{
        q:"The city of Amsterdam set out to build a fair computer model to help check welfare applications. It tested for bias and corrected what it found. What happened in the trial with real applications?",
        options:[
          "The model was fair, and the city uses it today",
          "Bias came back in a new direction, and the city stopped",
          "A court closed the project before it started",
          "The model worked, but it was too expensive to run"
        ],
        answer:1,
        reveal:"**Bias came back in a new direction, and the city stopped.** An early version wrongly flagged people with a migration background more often. The team corrected it. In the trial, the mistakes fell more on Dutch nationals and on women. So there is no single switch for “fair.” This lesson shows what people mean by the word, how to measure it, and why the meanings can clash."
      },
      goals:[
        "Name four meanings of fair, and say who would defend each one",
        "Calculate three fairness measures from a small table",
        "Explain why two reasonable measures can ask for different results",
        "Write a short audit with numbers, a likely cause and an open question"
      ],
      learn:[
        {
          h:"A city that tried hard",
          body:[
            {
              lead:"In Amsterdam, some people who apply for welfare are chosen for an extra check. The city hoped that a computer model could choose better, and more fairly, than its staff."
            },
            "The project was called Smart Check. The city did many things that critics ask for. None of the model’s 15 details named a person’s gender or origin. The city tested the model for bias and asked a council of welfare clients for its opinion. According to MIT Technology Review, that council was against the plan.",
            "The first tests found a problem. The model wrongly flagged people who weren’t Dutch, and people from outside Western countries, more often than others. The team changed the weight of the training examples. On paper, most of that gap closed.",
            "From June to August 2023, the city tried the model on real applications. The bias had turned around: now Dutch applicants were wrongly flagged more often than others, and women 22% more often than men. The model also flagged more people, but it hardly got better at finding real problems. In November 2023, the city stopped. Lighthouse Reports, a group of investigative journalists, published the numbers with MIT Technology Review in June 2025.",
            "People read this story in opposite ways. Some say it shows that such models shouldn’t judge people in need. Others say it shows a good process: the city tested, found a problem and stopped."
          ]
        },
        {
          h:"Four meanings of fair",
          body:[
            "Ask four people in a waiting room what fair means, and you may get four answers. All of them are reasonable.",
            {
              table:[
                ["Meaning", "In plain words", "A defender might say"],
                [
                  "**Same rules**",
                  "The same application gets the same answer, whoever sent it",
                  "“Look at the person, not at the group”"
                ],
                [
                  "**Same share**",
                  "Each group gets places in proportion to its applicants",
                  "“If one group is always missing, something is wrong with the system”"
                ],
                [
                  "**Same chance if you qualify**",
                  "Strong candidates have an equal chance in every group",
                  "“Don’t lose good people because of where they come from”"
                ],
                [
                  "**More for those with less**",
                  "Extra help goes to people who started with less",
                  "“Equal treatment of unequal lives keeps them unequal”"
                ]
              ]
            },
            "Countries choose differently, too. India’s constitution allows reserved places in education for groups that have faced discrimination. Brazil has reserved places at its federal universities by law since 2012. In 2023, the US Supreme Court ruled against the use of race in admissions at two universities. Each choice has serious defenders and serious critics.",
            "No computer can choose among these meanings for us. Somebody decides, and that person should be able to say why."
          ]
        },
        {
          h:"Which groups should we check?",
          body:[
            "A test for bias finds only what it looks for. In 2021, Nithya Sambasivan and other researchers, then at Google, published a study of AI fairness in India. They argued that tests designed in the West can’t simply be copied. In India, caste, religion, region and gender all matter. A family name or a neighborhood can hint at caste, even if nobody writes caste on the form.",
            "Such a hint is called a [[proxy-variable|proxy]]. Removing a sensitive word from the data doesn’t remove its proxies. {{algorithms-society}} explains how bias enters a system.",
            "So the first question of any check is local: **who could be treated worse here, and who would know?** Often the best people to ask are the ones who fill in the forms."
          ]
        },
        {
          h:"Three numbers you can calculate",
          body:[
            "**Imagine** a scholarship fund. 200 students applied for 48 scholarships, and a computer system chose the winners. Later, teachers read all 200 applications by hand, without seeing the system’s choice. They marked the strong ones.",
            {
              table:[
                ["", "Town schools", "Village schools"],
                ["Applied", "120", "80"],
                ["Chosen by the system", "36", "12"],
                ["Strong, according to the teachers", "50", "40"],
                ["Chosen **and** strong", "30", "10"]
              ]
            },
            "Three measures answer three different questions.",
            {
              list:[
                "**[[tas-selection-rate|Selection rate]]:** what share of the applicants was chosen? Chosen ÷ applied.",
                "**[[tas-equal-opportunity|Chance for strong candidates]]:** what share of the strong ones was chosen? Chosen and strong ÷ strong.",
                "**[[tas-group-hit-rate|Hit rate]]:** what share of the chosen ones is strong? Chosen and strong ÷ chosen."
              ]
            },
            {
              fig:"<svg viewBox='0 0 340 292'><defs><marker id='t7u6l1a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-panel' x='70' y='8' width='200' height='34' rx='8' stroke-width='2'/><text x='170' y='29.5' text-anchor='middle'>All applicants: 120</text><rect class='d-gold' x='12' y='78' width='150' height='40' rx='8' stroke-width='2'/><text x='87' y='102.5' text-anchor='middle'>Strong: 50</text><rect class='d-lup' x='178' y='78' width='150' height='40' rx='8' stroke-width='2'/><text x='253' y='102.5' text-anchor='middle'>Chosen: 36</text><rect class='d-sage' x='85' y='170' width='170' height='44' rx='8' stroke-width='2'/><text x='170' y='196.5' text-anchor='middle'>Chosen and strong: 30</text><path class='d-ink' d='M120 43L95 74' fill='none' stroke-width='2' marker-end='url(#t7u6l1a)'/><path class='d-ink' d='M220 43L245 74' fill='none' stroke-width='2' marker-end='url(#t7u6l1a)'/><path class='d-ink' d='M95 119L135 166' fill='none' stroke-width='2' marker-end='url(#t7u6l1a)'/><path class='d-ink' d='M245 119L205 166' fill='none' stroke-width='2' marker-end='url(#t7u6l1a)'/><text class='s' x='170' y='240' text-anchor='middle'>Selection rate: 36 ÷ 120 = 30%</text><text class='s' x='170' y='260' text-anchor='middle'>Chance for strong candidates: 30 ÷ 50 = 60%</text><text class='s' x='170' y='280' text-anchor='middle'>Hit rate: 30 ÷ 36 = 83%</text></svg>",
              alt:"The town schools as a diagram. 120 applied. 50 are strong, and 36 were chosen. 30 are both chosen and strong. The selection rate is 36 of 120, or 30 percent. The chance for strong candidates is 30 of 50, or 60 percent. The hit rate is 30 of 36, or 83 percent.",
              cap:"The town schools: three questions about the same students."
            }
          ]
        },
        {
          h:"Your turn 1: the village schools",
          body:[
            {h:"Your turn 1"},
            "Calculate the same three numbers for the **village** schools, and put them next to the town’s numbers: 30%, 60% and 83%. Then answer two questions:",
            {
              ol:[
                "The company that made the system says, “Our system is equally accurate for both groups.” Which number supports the company?",
                "A village teacher says, “Our best students are overlooked.” Which number supports the teacher?"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Measure", "Town", "Village"],
                ["Selection rate", "36 ÷ 120 = 30%", "12 ÷ 80 = **15%**"],
                ["Chance for strong candidates", "30 ÷ 50 = 60%", "10 ÷ 40 = **25%**"],
                ["Hit rate", "30 ÷ 36 = 83%", "10 ÷ 12 = **83%**"]
              ]
            },
            "Both speakers have a true number. The company’s number is the hit rate: a chosen student is equally likely to be strong in both groups. The teacher’s number is the chance for strong candidates: 30 of the 40 strong village students weren’t chosen.",
            "Nobody is lying. The company looked at the students who were chosen, and the teacher looked at those who weren’t. When someone says that a system is fair, ask: **fair by which measure, and for whom?**",
            "Now look for a cause. Suppose the system gives points for after-school clubs. The villages have few clubs, because the last bus leaves at 3 p.m. Then the system was really measuring bus times, not how motivated students are."
          ]
        },
        {
          h:"When two fair answers disagree",
          body:[
            "Now repair the system. There are still 48 scholarships.",
            {
              table:[
                ["Goal", "Town", "Village"],
                ["Same share: 24% of each group", "29", "19"],
                ["Same chance: 53% of the strong students in each group", "27", "21"]
              ]
            },
            "Both plans give the villages more than before, but they aren’t the same plan. In the villages, a larger part of the applicants is strong: 40 of 80, compared with 50 of 120. When groups differ like this, equal shares and equal chances ask for different numbers.",
            "Researchers have proved a stronger version of this for risk scores in courts. {{algorithms-society}} tells that story. Fairness isn’t hopeless. A person has to choose a goal, write it down and explain it.",
            {key:"“Is it fair?” has no answer until you say by which measure, for which groups, and who chose."}
          ]
        },
        {
          h:"Your turn 2: write the audit",
          body:[
            {h:"Your turn 2"},
            "An [[ai-audit|audit]] is an organized check by someone who may ask uncomfortable questions. Write one for the scholarship fund in five or six sentences: what you checked, the three pairs of numbers, a likely cause, what you still don’t know, and one step that you suggest."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"We checked 200 applications. Town students were chosen twice as often as village students (30% and 15%). Among strong candidates, the gap was larger: 60% and 25%. The hit rate was the same, 83%, so the company’s claim is correct but incomplete. A likely cause is the points for after-school clubs, which many villages don’t have. We don’t know yet how the system treats students with disabilities, because nobody recorded this. We suggest removing the points for clubs, choosing again, and asking three village schools to read the new rules before they are used.",
              label:"Model audit"
            },
            "The model gives the good number as well as the bad ones, and it says “likely.” The table shows a gap. It can’t prove the cause."
          ]
        },
        {
          h:"Where you’ll see this, and common misconceptions",
          body:[
            {
              list:[
                "**In the news:** “The system is 90% accurate.” Accurate for whom, and what happens to the other 10%?",
                "**At school or work:** who gets extra classes, interviews or good shifts? You can calculate a selection rate for each group with a pencil.",
                "**In a company’s report:** look for results by group. One average can hide a gap."
              ]
            },
            {
              table:[
                ["Misconception", "Closer to the truth"],
                [
                  "“We removed gender, so the system can’t be biased.”",
                  "Other details can point to the same thing. Amsterdam’s model didn’t use gender, and it still produced a gap"
                ],
                [
                  "“Equal treatment is always fair.”",
                  "It is one serious meaning of fair. The same rule can also hit groups differently"
                ],
                [
                  "“People are biased, so the computer is better.”",
                  "Sometimes, and sometimes not. Compare both on the same cases"
                ]
              ]
            },
            {terms:["tas-selection-rate", "tas-equal-opportunity", "tas-group-hit-rate", "proxy-variable"]}
          ]
        }
      ],
      try:[
        {
          id:"t7u6-l1-x1",
          after:0,
          type:"mcq",
          q:"Amsterdam removed most of a bias from its welfare-check model on old data. In a trial with real applications, the bias turned around. What does this show?",
          options:[
            {
              t:"Leaving out nationality and gender is enough to prevent bias",
              why:"None of the details that the model used named nationality or gender, and there were still gaps between groups."
            },
            {
              t:"A correction on old data may not hold with new cases",
              ok:true,
              why:"On paper, most of the first gap closed. Then a new gap appeared in the trial with real cases."
            },
            {
              t:"City staff make fairer choices than any computer model can",
              why:"The trial tested only one model, so you can’t draw conclusions about every other model."
            },
            {t:"The city kept using the model after it had found the problem", why:"The city stopped the project in November 2023."}
          ]
        },
        {
          id:"t7u6-l1-x2",
          after:1,
          type:"match",
          q:"Match each sentence with the meaning of fair behind it.",
          pairs:[
            [
              "“If two forms are the same, the answers must be the same.”",
              "Same rules",
              "This sentence compares two single applications and doesn’t look at groups."
            ],
            [
              "“40% of the applicants are women, so about 40% of the places should go to women.”",
              "Same share",
              "This sentence compares each group’s part of the places with its part of the applicants."
            ],
            [
              "“A strong student from any school should be equally likely to get in.”",
              "Same chance if you qualify",
              "This sentence looks only at the strong candidates and asks for the same chance in every group."
            ],
            [
              "“Children without a computer at home should get the first laptops.”",
              "More for those with less",
              "This sentence starts from what the children already have at home."
            ]
          ]
        },
        {
          id:"t7u6-l1-x3",
          after:3,
          type:"number",
          q:"A system picks students for scholarships. 150 students from coast schools applied, and 60 were strong. It chose 45, and 36 of these were strong. What share of the strong students did it choose?",
          answer:60,
          tol:0.5,
          unit:"%",
          why:"Divide the strong students who were chosen by all the strong students: 36 ÷ 60 = 0.60, or **60%**. The system missed the other 24.",
          wrongs:[
            {v:80, tol:0.5, why:"You divided 36 by 45, and that’s the hit rate. It tells you only about the students who were chosen."},
            {v:30, tol:0.5, why:"You divided 45 by 150, and that’s the selection rate. It includes students who weren’t strong."},
            {v:24, tol:0.5, why:"You divided 36 by 150. Divide by the number of strong students, not by all the applicants."}
          ],
          hint2:"The question is about the strong students, so you divide by their number."
        },
        {
          id:"t7u6-l1-x4",
          after:3,
          type:"sort",
          q:"Which measure answers each question?",
          buckets:["Selection rate", "Chance for strong candidates", "Hit rate"],
          items:[
            {
              t:"What part of all women who applied got an interview?",
              b:0,
              why:"To answer this, you compare the women who were chosen with all the women who applied."
            },
            {
              t:"Of the people who really qualified, how many did we choose?",
              b:1,
              why:"You start with the people who qualify and ask how many of them were chosen."
            },
            {t:"When the system says yes, how often is that right?", b:2, why:"You start with the people the system said yes to and check how many of them were really strong."},
            {
              t:"How many good applicants from the islands did we miss?",
              b:1,
              why:"If you know how many good applicants were chosen, you also know how many were missed. It’s the same measure."
            },
            {t:"Did 10% of each age group receive a place?", b:0, why:"The question is about a share of all the applicants in each age group."},
            {
              t:"Were the chosen candidates from both cities equally often strong?",
              b:2,
              why:"The question looks only at people who were chosen."
            }
          ]
        },
        {
          id:"t7u6-l1-x5",
          after:6,
          type:"mcq",
          q:"Two people look at the same table. One wants equal shares, and the other wants equal chances for strong candidates. Their plans give different results. What follows?",
          options:[
            {
              t:"One of them has made a mistake in the calculation",
              why:"Both calculations can be right. The groups are different, so the two goals ask for different numbers."
            },
            {t:"The table must contain wrong or missing data", why:"This can happen even when all the data is correct."},
            {
              t:"A better computer model would reach both goals exactly",
              why:"A better model can’t solve this. When one group has more strong candidates than the other, the two goals ask for different numbers."
            },
            {
              t:"Someone has to choose a goal and give reasons",
              ok:true,
              why:"The numbers show what each plan would do, but people have to decide which goal matters more."
            }
          ]
        },
        {
          id:"t7u6-l1-x6",
          after:7,
          type:"spot",
          q:"Suppose a colleague drafts these notes about the scholarship system. Tap the claims that the table can’t support.",
          ask:"goes further than the table",
          parts:[
            {
              t:"Town applicants were chosen twice as often as village applicants.",
              flag:false,
              why:"The rates in the table are 30% and 15%, and 30% is twice as much."
            },
            " ",
            {
              t:"The makers of the system dislike village students.",
              flag:true,
              why:"The table shows results. You can’t read anyone’s feelings or intentions from it."
            },
            " ",
            {t:"Of the 40 strong village students, 30 weren’t chosen.", flag:false, why:"The table says that 10 of the 40 strong village students were chosen, and 40 − 10 = 30."},
            " ",
            {
              t:"The points for clubs are certainly the only cause.",
              flag:true,
              why:"Clubs are a likely cause, but the table doesn’t show any causes, so “certainly” goes too far."
            },
            " ",
            {t:"The hit rate was about the same for both groups.", flag:false, why:"The hit rate was 83% for both groups."},
            " ",
            {t:"Next year’s results will be the same.", flag:true, why:"The table covers only one year, so it can’t tell you what will happen next year."}
          ]
        },
        {
          id:"t7u6-l1-x7",
          type:"explain",
          q:"A friend says, “An algorithm treats everyone by the same rules, so it’s fair by definition.” Explain what is right about this and what is missing. Use one example.",
          size:"4–6 sentences",
          model:"You have a point: using the same rules for everyone is one real meaning of fair, and it protects people from favors. But the same rule can hit groups differently. Imagine a scholarship system that gives points for after-school clubs. Village students get fewer points because they have no clubs, even if they work just as hard. Then strong village students have a smaller chance than strong town students. So I would ask which meaning of fair was chosen, and look at the results for each group.",
          points:[
            "Says that “same rules” is a real meaning of fair",
            "Shows with an example how the same rule can affect groups differently",
            "Mentions another measure or another meaning",
            "Doesn’t claim that one meaning is the only correct one"
          ]
        }
      ],
      apply:{
        intro:"Look at one selection that happens near you. You need no computer system: a club, a team, a course or a waiting list is enough. Don’t write any real names.",
        tasks:[
          {
            t:"A one-page fairness check",
            how:[
              "Choose a selection, for example who gets a place in a popular class or who speaks at meetings.",
              "Name two groups that might be treated differently.",
              "Write which of the four meanings of fair the rules seem to follow.",
              "If you can count, calculate the selection rate for each group. If you can’t, write which numbers you would need and who has them.",
              "Write one question for the person who makes the rules."
            ],
            write:"The selection… The two groups… The meaning of fair behind the rules… The numbers, or the numbers I need… My question…"
          }
        ],
        proof:"A page with two groups, one named meaning of fair, one number (or a missing number) and one polite question."
      },
      read:[
        {book:"dighum", where:"Chapter “Bias and the Web”", note:"Where bias comes from: in data, in systems and in us."},
        {
          book:"datafem",
          where:"Chapter 2, “Collect, Analyze, Imagine, Teach”: “Analyze and Expose Oppression” and “The Pitfalls of Proof”",
          note:"What an audit can show, and what it can’t. The authors write from a clear point of view."
        },
        {book:"camai", where:"Chapter 4, “Fairness and Artificial Intelligence”", note:"Advanced. How lawyers and philosophers think about fairness measures."}
      ],
      sources:[
        {
          t:"Lighthouse Reports (2025), How we investigated Amsterdam’s attempt to build a “fair” fraud detection model (methods and numbers)",
          url:"https://www.lighthousereports.com/methodology/amsterdam-fairness/"
        },
        {
          t:"MIT Technology Review (June 11, 2025), Inside Amsterdam’s high-stakes experiment to create fair welfare AI",
          url:"https://www.technologyreview.com/2025/06/11/1118233/amsterdam-fair-welfare-ai-discriminatory-algorithms-failure/"
        },
        {
          t:"Sambasivan, N. and others (2021), Re-imagining Algorithmic Fairness in India and Beyond, ACM FAccT 2021",
          url:"https://arxiv.org/abs/2101.09995v1"
        },
        {
          t:"MIT Technology Review (June 17, 2025), What does it mean for an algorithm to be “fair”?",
          url:"https://www.technologyreview.com/2025/06/17/1118918/what-does-it-mean-for-an-algorithm-to-be-fair/"
        }
      ]
    },
    {
      id:"t7u6-l2",
      title:"Explaining a decision to the person it affects",
      minutes:60,
      hook:{
        q:"A phone company in Austria refused a customer a contract. A computer had judged her credit, and she asked how. The case went up to the European Union’s highest court. How much would the contract have cost her each month?",
        options:["€10", "€100", "€1,000", "€10,000"],
        answer:0,
        reveal:"**€10.** A small refusal led to a big ruling. In February 2025, the Court of Justice of the European Union said that she had a right to an explanation she could understand. A page of mathematics would not be enough. This lesson is about what a good explanation contains, and how to write one."
      },
      goals:[
        "Tell a real explanation from an empty one or an unreadable one",
        "Say what the EU’s court decided in two credit cases",
        "Present both sides of the debate about systems that nobody can fully explain",
        "Write an explanation that a refused person can understand and use"
      ],
      learn:[
        {
          h:"Ten euros a month",
          body:[
            {
              lead:"A mobile phone company in Austria said no to a customer. Her finances, it said, weren’t good enough for a contract of €10 a month."
            },
            "No person at the company had studied her situation. The answer came from an automatic credit check by another firm, Dun & Bradstreet Austria. She asked how the result had been reached. An Austrian court found that the firm hadn’t given her meaningful information. The next question went to Luxembourg: what exactly must a firm explain?",
            "On February 27, 2025, the Court of Justice of the European Union answered in case C-203/22.",
            {
              list:[
                "The firm must describe the steps and principles that it **really used**, so that the person can see which of her data were used, and how.",
                "Handing over the algorithm isn’t enough. Few people could understand it.",
                "It can help to show how a change in the data would have changed the result.",
                "“That’s a trade secret” doesn’t end the conversation. The firm must show the secret to a court or an authority, and that body decides what the person may see."
              ]
            },
            "The case was about money for a phone. The rule covers much more, because many other decisions start with a score."
          ]
        },
        {
          h:"When a score is already a decision",
          body:[
            "Who made the decision: the firm that calculated the score, or the shop that said no? Each can blame the other. In December 2023, the same court had closed this gap in a case about SCHUFA, a large German credit agency. If a bank or a shop relies heavily on the score, then producing the score **is** an automated decision under European data law.",
            "Other countries have rules of their own. This table is a short guide, not legal advice.",
            {
              table:[
                ["Place", "What the law offers"],
                [
                  "European Union",
                  "Limits on decisions made only by machines, and a right to meaningful information (GDPR, Articles 15 and 22)"
                ],
                [
                  "China",
                  "A person can ask for an explanation of an automated decision with a big effect, and can refuse a decision made only that way (Personal Information Protection Law, Article 24)"
                ],
                [
                  "Brazil",
                  "A person can ask for a review of a decision made only by automated processing (data protection law, Article 20)"
                ],
                [
                  "Canada",
                  "Federal offices must explain automated decisions about people. The rule covers the government, not private firms"
                ]
              ]
            },
            "As of December 2026, the EU is discussing changes to its data law, including the part on automated decisions. No change has been adopted yet. A rule like these creates a [[tas-right-to-explanation|right to an explanation]]. {{ai-decisions-about-people}} covers the wider process, such as review by a person."
          ]
        },
        {
          h:"Three questions behind “Why?”",
          body:[
            "“Why was I refused?” can mean three different things. A useful explanation answers all three.",
            {
              fig:"<svg viewBox='0 0 340 268'><defs><marker id='t7u6l2a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-gold' x='20' y='8' width='300' height='58' rx='8' stroke-width='2'/><text x='170' y='33' text-anchor='middle'>1 How does it work?</text><text class='s' x='170' y='50' text-anchor='middle'>what it looks at, for everyone</text><rect class='d-lup' x='20' y='90' width='300' height='58' rx='8' stroke-width='2'/><text x='170' y='115' text-anchor='middle'>2 Why this answer for me?</text><text class='s' x='170' y='132' text-anchor='middle'>the main reasons in this case</text><rect class='d-sage' x='20' y='172' width='300' height='58' rx='8' stroke-width='2'/><text x='170' y='197' text-anchor='middle'>3 What can I do now?</text><text class='s' x='170' y='214' text-anchor='middle'>correct, change, or ask a person</text><path class='d-ink' d='M170 67V86' fill='none' stroke-width='2' marker-end='url(#t7u6l2a)'/><path class='d-ink' d='M170 149V168' fill='none' stroke-width='2' marker-end='url(#t7u6l2a)'/><text class='s' x='170' y='254' text-anchor='middle'>Many letters answer only the first question.</text></svg>",
              alt:"Three questions in order. One, how does it work: what it looks at, for everyone. Two, why this answer for me: the main reasons in this case. Three, what can I do now: correct, change, or ask a person. Many letters answer only the first question.",
              cap:"From the system, to the person, to the next step."
            },
            "The third question has a helpful tool: a **[[tas-counterfactual-explanation|“what if” explanation]]**. It names the smallest change that would have led to another answer. “With one more year at your address, the result would have been yes.” Three researchers in the United Kingdom described this idea in 2018. It opens no secrets, and it tells the person something useful.",
            "It has a limit. A true “what if” can still be unfair or useless: “If you were ten years younger, the answer would be yes.” Then the explanation has done another job. It has shown a rule that someone should question."
          ]
        },
        {
          h:"Silence makes people suspicious",
          body:[
            "In November 2019, a software developer in the United States complained in public. The Apple Card had offered him a credit limit 20 times higher than his wife’s, he said, although they shared their finances. Others told similar stories. Customer service couldn’t explain the difference.",
            "New York’s financial regulator studied the bank’s lending data. In March 2021, it reported that it had found **no** unlawful discrimination against women by the bank behind the card, Goldman Sachs. But it criticized the poor communication. People had been left to guess.",
            "So a missing explanation can hurt the company, too. And an explanation isn’t the same as fairness: a fair system can be badly explained, and an unfair one can have a polished letter."
          ]
        },
        {
          h:"Your turn 1: which letter explains?",
          body:[
            {h:"Your turn 1"},
            "Imagine three replies to a person who was refused a loan. Which of the three questions does each one answer?",
            {
              ol:[
                "“Your application did not meet our internal criteria. This decision is final.”",
                "“Our model is a gradient-boosted ensemble with 412 features, calibrated on 2.1 million records.”",
                "“We look at income, regular payments and current debts. Your debts were the main reason: they are 45% of your income, and our limit is 40%. Is this figure wrong? Send us a statement by June 30, and a member of staff will look again.”"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Reply", "What it does"],
                ["1", "Answers none of them. “Criteria” is a word without content"],
                ["2", "Tries to answer the first question in a language that the reader doesn’t speak. It hides behind detail"],
                ["3", "Answers all three: what they look at, the main reason with numbers, and the next step"]
              ]
            },
            "The second reply is longer and more precise than the first, and the customer knows no more. More information isn’t always more explanation. The third reply has fewer technical details, and it is the only one that a person can check."
          ]
        },
        {
          h:"Must we be able to explain everything?",
          body:[
            "Some modern systems are so complex that even their makers can’t trace one answer step by step. Should such systems decide about people? Serious experts disagree.",
            {
              table:[
                ["“Use only systems we can explain”", "“Judge systems by their results”"],
                [
                  "For decisions about freedom, money or health, a person must be able to check the reasons",
                  "If a complex system finds more cancers, refusing it costs lives"
                ],
                [
                  "Simple models are often just as accurate. The computer scientist Cynthia Rudin argued this in 2019",
                  "Medicine has long used treatments that worked before anyone knew why. The philosopher Alex John London argued this in 2019"
                ],
                [
                  "An explanation added later can be wrong about what the model really did",
                  "Careful tests, by group and over time, can protect people better than a story about reasons"
                ]
              ]
            },
            "Evidence can move this debate. Compare a simple and a complex model on the same task. If they are equally good, the first side gains. If the complex one saves many more people, the second side gains.",
            "One finding warns both sides. In experiments published in 2021, people worked with an AI adviser. When the AI explained its advice, people followed it more often, **whether it was right or wrong**. An explanation can help you check, and it can also make you less careful.",
            {key:"A good explanation gives a person something to check, something to correct and someone to ask."}
          ]
        },
        {
          h:"Your turn 2: write the letter",
          body:[
            {h:"Your turn 2"},
            "Go back to the scholarship fund from Lesson 1. A student from a village school wasn’t chosen. The facts: the fund looks at grades, a short essay and after-school activities, up to 100 points. The student got 71, and the limit was 75. The points were 38 of 40 for grades, 30 of 35 for the essay and 3 of 25 for activities. Students can ask for a review until May 20. Write the letter.",
            {
              lab:"write",
              tool:"draft",
              task:"t7u6-l2-letter",
              words:[90, 180],
              t:"A letter that explains a refusal",
              textLabel:"The facts",
              prompt:"Write a letter to a student who wasn’t chosen for a scholarship. Answer three questions: how does it work, why this answer for me, and what can I do now?",
              text:"**Practice text: the facts**\n\n- The fund looks at grades (40 points), a short essay (35) and after-school activities (25).\n- This student: grades 38, essay 30, activities 3. Total 71. The limit was 75.\n- A computer adds the points. Two people read each essay.\n- Many village schools have few activities after school.\n- A review is possible until May 20. A person reads the whole application again. Helping at home or working can count as an activity.",
              rubric:[
                "I said how the points work, in plain words",
                "I gave this student’s numbers and named the main reason",
                "I said what would have changed the result",
                "I gave a next step, a date and a person or office",
                "I said which part was done by a computer",
                "I was kind, and I made no promise that isn’t certain"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"Dear student,\n\nThank you for your application. I’m sorry to tell you that you weren’t chosen this time.\n\nWe give up to 100 points: 40 for grades, 35 for the essay and 25 for activities. Two people read your essay, and a computer added the points. You received 71, and the limit was 75. Your grades (38) and your essay (30) were strong. The main reason was activities, with 3 points.\n\nMany schools have few clubs. Regular work or helping at home can count, too. Did we miss something like this? Four more points would have been enough. Write to the scholarship office by May 20, and a person will read your whole application again.\n\nWith best wishes,\n[name], scholarship office",
              label:"Model letter"
            },
            "The model says no in the first lines, because hiding bad news isn’t kind. It gives numbers that the student can check. It also shows the fund its own weak rule: if many village students get 3 points for activities, the letters will say so again and again."
          ]
        },
        {
          h:"Where you’ll see this, and common mistakes",
          body:[
            {
              list:[
                "**On a refused loan, rental or job application:** ask for the main reason, and for the data that were used.",
                "**In an app that lowered your reach or closed your account:** look for the reason and the button for an appeal.",
                "**When you decide about others:** a teacher’s grade or a manager’s “no” deserves the same three answers."
              ]
            },
            {
              table:[
                ["Mistake", "Better"],
                ["“The computer decided”", "Name the people who chose the rule, and say what the computer did"],
                ["Listing everything the system looks at", "Give the one or two reasons that mattered most"],
                ["“Try again next year,” and nothing else", "Say what could change the result"]
              ]
            },
            {terms:["tas-right-to-explanation", "tas-counterfactual-explanation", "automated-decision", "contestability"]}
          ]
        }
      ],
      try:[
        {
          id:"t7u6-l2-x1",
          after:0,
          type:"mcq",
          q:"A woman in Austria asked how an automatic credit check had judged her. What did the EU’s court say about the firm’s trade secrets?",
          options:[
            {t:"A firm can refuse to answer any question whenever it says it has a trade secret", why:"The court said that a firm can’t refuse automatically like this."},
            {t:"A firm must publish its secrets for everyone", why:"The court didn’t ask firms to publish their secrets."},
            {
              t:"A court or an authority looks at them and decides what the person may see",
              ok:true,
              why:"The court or authority weighs the firm’s secret against the person’s right to an explanation."
            },
            {
              t:"Credit firms aren’t allowed to have any trade secrets",
              why:"Credit firms may have trade secrets. The question is how far a secret can limit an explanation."
            }
          ]
        },
        {
          id:"t7u6-l2-x2",
          after:2,
          type:"sort",
          q:"Which question does each sentence answer?",
          buckets:["How does it work?", "Why this answer for me?", "What can I do now?"],
          items:[
            {
              t:"“For every tenant, we look at income, past rent payments and length of contract.”",
              b:0,
              why:"The company looks at these things for every tenant, so the sentence doesn’t explain one person’s result."
            },
            {
              t:"“Two rent payments were more than a month late, and this was the main reason.”",
              b:1,
              why:"The sentence gives the main reason for one person’s result."
            },
            {t:"“If these payments were recorded by mistake, send us your bank statement.”", b:2, why:"The tenant learns what to do next if there’s a mistake."},
            {
              t:"“A computer sorts the forms, and a person reads the ones near the limit.”",
              b:0,
              why:"The sentence describes how all the forms are handled."
            },
            {t:"“You were two points below the limit.”", b:1, why:"The sentence is about one person’s own result."},
            {
              t:"“A member of staff will look again if you write by Friday.”",
              b:2,
              why:"The person learns how to ask for a second look, and until when."
            }
          ]
        },
        {
          id:"t7u6-l2-x3",
          after:2,
          type:"mcq",
          q:"Which sentence is a “what if” explanation?",
          options:[
            {
              t:"“We used 14 details about your finances.”",
              why:"You learn what information went into the system, but not what would change the result."
            },
            {
              t:"“With a deposit of 500 instead of 200, we would have said yes.”",
              ok:true,
              why:"The sentence names a change, a higher deposit, that would have led to another answer."
            },
            {
              t:"“The system was tested by independent experts last year.”",
              why:"A test like this may help you to trust the system, but it doesn’t explain this decision."
            },
            {
              t:"“Most people in your situation receive the same answer from us.”",
              why:"The sentence compares you with other people, but it gives no reason and names no change."
            }
          ]
        },
        {
          id:"t7u6-l2-x4",
          after:3,
          type:"mcq",
          q:"People complained that the Apple Card gave women lower credit limits than men. What did New York’s regulator conclude about it in 2021?",
          options:[
            {t:"The bank had broken the law by discriminating against women", why:"The regulator found no unlawful discrimination."},
            {t:"The complaints were made up by a competitor", why:"The report doesn’t say anything about a competitor."},
            {t:"The card must stop using computer models", why:"The regulator didn’t order the bank to stop using its models."},
            {
              t:"No unlawful discrimination was found, but communication was poor",
              ok:true,
              why:"The regulator made two separate findings, and both of them matter."
            }
          ]
        },
        {
          id:"t7u6-l2-x5",
          after:5,
          type:"spot",
          q:"A gym refuses to give someone a monthly contract. Tap the parts of its message that explain nothing.",
          ask:"explains nothing",
          parts:[
            {t:"Our system returned a negative outcome.", flag:true, why:"The gym only repeats its refusal in other words."},
            " ",
            {t:"We check whether earlier bills were paid.", flag:false, why:"The customer learns what the gym looks at."},
            " ",
            {
              t:"In your case, a bill of 60 from March is still open.",
              flag:false,
              why:"The customer learns the reason and can check whether the bill is really still open."
            },
            " ",
            {
              t:"This is in line with our standards.",
              flag:true,
              why:"The sentence sounds official, but it doesn’t say which standards the gym means."
            },
            " ",
            {t:"If you have paid it, send us the receipt.", flag:false, why:"The customer learns what to do next."},
            " ",
            {
              t:"We use advanced technology for quality reasons.",
              flag:true,
              why:"The gym praises its technology but explains nothing about the decision."
            }
          ]
        },
        {
          id:"t7u6-l2-x6",
          after:6,
          type:"match",
          q:"Match each piece of evidence with the argument it supports.",
          pairs:[
            [
              "In a test, a simple points table predicts missed payments as well as a complex model.",
              "“Use only systems we can explain”",
              "If the simple table works just as well, you lose nothing by choosing the system you can explain."
            ],
            [
              "A complex model finds clearly more early tumors than any simple model.",
              "“Judge systems by their results”",
              "If doctors refused this model, they’d miss some patients with tumors."
            ],
            [
              "People follow explained advice more often, even when it is wrong.",
              "A warning for both sides",
              "People may not check advice carefully, even when they get an explanation."
            ]
          ]
        },
        {
          id:"t7u6-l2-x7",
          type:"explain",
          q:"A manager says, “We can’t explain our system to customers. It’s too technical, and they wouldn’t understand.” Give a polite answer with an example of what a customer needs.",
          size:"4–6 sentences",
          model:"Customers don’t need the mathematics. They need three things: what you look at, the main reason in their case, and what they can do next. For example: “We look at income and debts. Your debts were too high for this loan. If our figure is wrong, send us a statement by June 30.” Anyone can understand that. It also helps you, because customers can point out wrong data. If nobody on the team can name the main reason, that is a problem worth solving first.",
          points:[
            "Separates a technical description from a useful explanation",
            "Names the main reason and the next step as things a customer needs",
            "Gives one short example in plain words",
            "Stays polite"
          ]
        }
      ],
      apply:{
        intro:"Practice asking for an explanation, or giving one. Choose one of the two tasks. Leave out private details.",
        tasks:[
          {
            t:"Ask for an explanation",
            how:[
              "Think of an automatic “no” that people often get: a blocked payment, a refused account, a removed post.",
              "Write a request of 60 to 100 words.",
              "Ask the three questions: what do you look at, what was the main reason, and what can I do now?"
            ],
            write:"I am writing about… Could you please tell me… I would also like…"
          },
          {
            t:"Improve a refusal",
            how:[
              "Find a refusal message on a public website, or use this one: “Your request cannot be processed.”",
              "Rewrite it so that it answers all three questions. Imagine sensible details."
            ],
            write:"We look at… In your case… You can…"
          }
        ],
        proof:"One request or one rewritten message that covers all three questions."
      },
      read:[
        {
          book:"ospol",
          where:"Chapter 11, section 11.5 “Due Process and Judicial Fairness”",
          note:"The older idea behind this lesson: fair procedures, notice and a chance to be heard."
        },
        {
          book:"ofis",
          where:"Section 12.3 “Ethics of Artificial Intelligence Development and Machine Learning”",
          note:"A short part on transparency and explanations."
        }
      ],
      sources:[
        {
          t:"Court of Justice of the European Union (February 27, 2025), press release No 22/25 on case C-203/22, Dun & Bradstreet Austria",
          url:"https://curia.europa.eu/jcms/upload/docs/application/pdf/2025-02/cp250022en.pdf"
        },
        {
          t:"IAPP, Key takeaways from the CJEU’s recent automated decision-making rulings (SCHUFA, December 2023)",
          url:"https://iapp.org/news/a/key-takeaways-from-the-cjeus-recent-automated-decision-making-rulings"
        },
        {
          t:"New York State Department of Financial Services (March 2021), Report on Apple Card Investigation",
          url:"https://s3.documentcloud.org/documents/20521283/rpt_202103_apple_card_investigation.pdf"
        },
        {
          t:"Wachter, S., Mittelstadt, B. and Russell, C. (2018), Counterfactual Explanations Without Opening the Black Box, Harvard Journal of Law & Technology (free version)",
          url:"https://arxiv.org/abs/1711.00399v2"
        },
        {
          t:"Bansal, G. and others (2021), Does the Whole Exceed its Parts? The Effect of AI Explanations on Complementary Team Performance, ACM CHI 2021",
          url:"https://arxiv.org/abs/2006.14779"
        },
        {
          t:"EDRi (March 2026), Assessment of the first draft: Council compromise on the Digital Omnibus (GDPR), an advocacy group’s analysis of the proposed changes",
          url:"https://edri.org/wp-content/uploads/2026/03/EDRi-Data-Omnibus-Analysis-Council-Compromise-text.pdf"
        }
      ]
    },
    {
      id:"t7u6-l3",
      title:"Who is responsible when AI causes harm?",
      minutes:60,
      hook:{
        q:"In 2018, a self-driving test car hit and killed a woman who was walking her bicycle across a road in Arizona. Who was convicted of a crime?",
        options:["The company that ran the test", "The engineer who wrote the software", "The person in the driver’s seat", "Nobody"],
        answer:2,
        reveal:"**The person in the driver’s seat.** The test operator pleaded guilty to endangerment in 2023 and got three years of supervised probation. Prosecutors had decided in 2019 not to charge the company, Uber. Yet the official safety investigation listed failures in several places. This lesson shows how to look for all of them, and why “Who is to blame?” and “How do we prevent it?” need separate answers."
      },
      goals:[
        "Map the people and organizations that could have prevented a harm",
        "Tell apart cause, blame, liability and prevention",
        "Read a verdict that divides responsibility, and calculate the shares",
        "Compare two ways to decide who pays, with the best argument for each"
      ],
      learn:[
        {
          h:"A road in Tempe",
          body:[
            {
              lead:"On the night of March 18, 2018, Elaine Herzberg walked her bicycle across a wide road in Tempe, Arizona. She was 49."
            },
            "A test car from Uber was coming. It was driving itself, with one person in the driver’s seat to watch the road. According to the US safety board, the NTSB, the car’s sensors noticed her 5.6 seconds before the crash. But the software couldn’t decide what she was. It changed its mind several times: a vehicle, something else, a bicycle. It wasn’t designed to expect people crossing away from a crosswalk.",
            "The car didn’t warn the operator in time. The operator, according to the investigation, had been looking at a phone. Uber had also switched off the car maker’s own emergency braking while its system was driving.",
            "In its report of November 2019, the NTSB named the operator’s failure to watch the road as the probable cause. It then listed what had contributed: Uber’s weak safety procedures and poor supervision of its operators, the victim’s choice to cross there, and the state’s weak oversight of testing."
          ]
        },
        {
          h:"Four words that people mix up",
          body:[
            {
              table:[
                ["Word", "The question it answers", "In Tempe"],
                ["**Cause**", "What led to it?", "A missed person, a late warning, a distracted operator, and more"],
                ["**Blame**", "Who acted wrongly?", "People disagree, and courts aren’t the only ones who decide"],
                [
                  "**[[tas-liability|Liability]]**",
                  "Who must pay or be punished by law?",
                  "The operator was convicted. Uber reached a settlement with family members within days"
                ],
                ["**Prevention**", "What must change?", "The NTSB’s advice went to Uber, the state and the national regulator"]
              ]
            },
            "A court looks backward at one case and one accused person. A safety investigation looks forward and asks about the whole chain. Both are needed. If we stop after the word “guilty,” the other gaps stay open.",
            "The researcher Madeleine Clare Elish has a name for one danger: the **[[tas-moral-crumple-zone|moral crumple zone]]**. The front of a car is built to absorb a crash. In the same way, the person closest to a machine can absorb the blame for a system that they hardly controlled."
          ]
        },
        {
          h:"The chain behind a decision",
          body:[
            "Harm from software rarely has one author. Follow the chain, and at each step ask two things: **What did they know? What could they have done?**",
            {
              fig:"<svg viewBox='0 0 340 372'><defs><marker id='t7u6l3a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-gold' x='20' y='8' width='300' height='50' rx='8' stroke-width='2'/><text x='170' y='29' text-anchor='middle'>The maker</text><text class='s' x='170' y='46' text-anchor='middle'>design, tests, honest warnings</text><rect class='d-gold' x='20' y='80' width='300' height='50' rx='8' stroke-width='2'/><text x='170' y='101' text-anchor='middle'>The organization that uses it</text><text class='s' x='170' y='118' text-anchor='middle'>chooses, trains staff, watches results</text><rect class='d-lup' x='20' y='152' width='300' height='50' rx='8' stroke-width='2'/><text x='170' y='173' text-anchor='middle'>The person at the controls</text><text class='s' x='170' y='190' text-anchor='middle'>checks, and can stop it</text><rect class='d-sage' x='20' y='224' width='300' height='50' rx='8' stroke-width='2'/><text x='170' y='245' text-anchor='middle'>Regulators and owners of roads or data</text><text class='s' x='170' y='262' text-anchor='middle'>rules, permits, inspections</text><rect class='d-rose' x='20' y='306' width='300' height='50' rx='8' stroke-width='2'/><text x='170' y='327' text-anchor='middle'>The person who is harmed</text><text class='s' x='170' y='344' text-anchor='middle'>had the least control and information</text><path class='d-ink' d='M170 59V76' fill='none' stroke-width='2' marker-end='url(#t7u6l3a)'/><path class='d-ink' d='M170 131V148' fill='none' stroke-width='2' marker-end='url(#t7u6l3a)'/><path class='d-ink' d='M170 203V220' fill='none' stroke-width='2' marker-end='url(#t7u6l3a)'/><path class='d-ink' d='M170 275V302' fill='none' stroke-width='2' marker-end='url(#t7u6l3a)'/></svg>",
              alt:"A chain of responsibility. The maker: design, tests, honest warnings. The organization that uses it: chooses, trains staff, watches results. The person at the controls: checks, and can stop it. Regulators and owners of roads or data: rules, permits, inspections. At the end is the person who is harmed, who had the least control and information.",
              cap:"Ask at every step: what did they know, and what could they have done?"
            },
            "With learning systems, a new problem can appear: nobody planned the wrong answer, and nobody could have predicted it. Philosophers call this a [[tas-responsibility-gap|responsibility gap]]. Some think it is real and growing. Others reply that people always decided to use the system, and that they can agree in advance to answer for the results."
          ]
        },
        {
          h:"A verdict in percentages",
          body:[
            "In April 2019, a Tesla with its Autopilot driver assistance switched on went through the end of a road in Key Largo, Florida. It hit a parked car and killed Naibel Benavides Leon, 22. Her boyfriend was badly injured. The driver said he had dropped his phone and was looking for it.",
            "On August 1, 2025, a jury in Miami gave the driver 67% of the responsibility and Tesla 33%. The jury set the damages for the losses at $129 million. Tesla’s part of that was about $43 million. The jury added $200 million to punish the company, so its total was about $243 million.",
            "Tesla says the verdict is wrong. In its view, the driver caused the crash: he was pressing the accelerator and had accepted that he must watch the road. The families’ lawyers argued that Tesla had promised more than the system could do, and had let drivers use it on roads it wasn’t made for. The trial judge kept the verdict, and Tesla appealed. As of December 2026, we found no decision on the appeal.",
            "Notice the form of the answer. The jury didn’t have to choose between human and machine. It divided the responsibility."
          ]
        },
        {
          h:"Your turn 1: map the chain",
          body:[
            {h:"Your turn 1"},
            "**Imagine** this case. A school uses software to plan its bus routes. One icy morning, the bus follows the new route to a bridge that has been closed for two days. It turns back, and a child waits alone for 90 minutes and has to be treated for the cold.",
            {
              list:[
                "The software company updates its maps once a week, and the contract says so on page 14.",
                "The town closed the bridge and put up a sign, but it didn’t tell the school.",
                "The school had switched off the “late bus” alerts because there were too many.",
                "The driver saw the sign and called the office, but nobody answered."
              ]
            },
            "Make a table with four rows: company, town, school, driver. What did each one know, and what could each have done? Then name the change that would help most next time."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Who", "Knew", "Could have done"],
                ["Company", "Its maps can be a week old", "Put the warning on the screen, not on page 14"],
                ["Town", "The bridge is closed", "Send a message to schools and bus services"],
                ["School", "Alerts were off, and the phone wasn’t answered", "Repair the alerts, and have someone at the phone"],
                ["Driver", "The route was blocked", "Little more: the driver called"]
              ]
            },
            "The driver was the last person in the chain and did the right thing. It would still be easy to write “the driver was late.” That is the crumple zone at work.",
            "Several changes are good answers. An alert that works and a phone that is answered would catch **any** problem, including a closed bridge. Did you choose another one? Check that your reason fits the facts."
          ]
        },
        {
          h:"Who should pay? Two ways",
          body:[
            "Laws must choose how an injured person gets help. Two ideas compete.",
            {
              table:[
                ["“Pay if you were careless”", "“Pay if your product was defective”"],
                [
                  "The injured person must show that someone didn’t take proper care",
                  "The injured person must show a defect and the harm, but not carelessness"
                ],
                [
                  "Defenders: careful companies shouldn’t be punished for bad luck. Fear of lawsuits can keep safer tools off the market",
                  "Defenders: the maker earns the money and knows the product. A patient or a passenger can’t look inside the software"
                ],
                [
                  "Critics: carelessness inside a complex system is nearly impossible to prove",
                  "Critics: costs go up, and small makers may give up"
                ]
              ]
            },
            "What evidence could help? Compare similar countries before and after a change: how many injured people were paid, how many useful products disappeared, and whether accidents fell.",
            "The European Union has moved toward the second idea. Its new Product Liability Directive treats software, including AI, as a product. It covers products placed on the market after December 9, 2026, and most member countries hadn’t finished their national laws by then. The United Kingdom chose a special rule for cars. Under its Automated Vehicles Act 2024, a company answers for the way an approved self-driving car drives itself, and the person in the seat doesn’t. As of December 2026, that system is still being prepared."
          ]
        },
        {
          h:"Your turn 2: three questions before you say yes",
          body:[
            {h:"Your turn 2"},
            "The best time to talk about responsibility is before anything happens. Suppose your school or company wants to buy an AI tool that answers questions from the public. Write three questions for the seller, so that later nobody can say, “That wasn’t our job.”",
            {tip:"Think of the chain: who warns, who watches, who stops it, who repairs the harm?"}
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"1. What can’t this tool do, and where will our staff see that warning?\n2. If it gives a wrong answer that costs someone money, who pays, and how do we report it?\n3. Who can switch it off on a Sunday, and how long does it take?",
              label:"Model questions"
            },
            "Good questions ask for a name, a place or a time. “Is it safe?” is too easy to answer with yes. A Canadian tribunal showed in 2024 why this matters: an airline had to pay a customer who was misled by the chatbot on its website. It had argued that the chatbot was responsible for its own words."
          ]
        },
        {
          h:"Where you’ll see this, and common misconceptions",
          body:[
            {
              list:[
                "**In a car with driver assistance:** in most cars sold today, you are still the driver. Read what the maker says you must do.",
                "**In news about accidents:** look for the official investigation. It often comes a year later and tells a longer story.",
                "**At work:** “Who watches the results?” needs a name, not “the team.”"
              ]
            },
            {
              table:[
                ["Misconception", "Closer to the truth"],
                ["“The AI did it.”", "A tool has no bank account and no duties. People and organizations do"],
                [
                  "“If one person is guilty, the others aren’t responsible.”",
                  "Responsibility can be shared, as in the Florida verdict"
                ],
                [
                  "“The user clicked Accept, so the maker is safe.”",
                  "A warning counts, but courts can still look at the design and the advertising"
                ]
              ]
            },
            {key:"Ask who could have prevented it at each step, before you ask who was the last to touch it."},
            {terms:["tas-liability", "tas-moral-crumple-zone", "tas-responsibility-gap"]}
          ]
        }
      ],
      try:[
        {
          id:"t7u6-l3-x1",
          after:0,
          type:"order",
          q:"Put the events of the Tempe case in order.",
          items:[
            {t:"A test car drives itself with an operator in the seat", why:"The test on public roads was already under way before anything went wrong."},
            {t:"Sensors notice a person, and the software can’t classify her", why:"The sensors noticed her 5.6 seconds before the crash."},
            {t:"The crash kills Elaine Herzberg", why:"Elaine Herzberg died on March 18, 2018."},
            {t:"The safety board publishes a cause and several contributing factors", why:"The safety board published its findings in November 2019, after the investigation."},
            {t:"The operator pleads guilty to endangerment", why:"The operator pleaded guilty in July 2023, more than five years after the crash."}
          ]
        },
        {
          id:"t7u6-l3-x2",
          after:1,
          type:"match",
          q:"Match each question with the right word.",
          pairs:[
            ["“What must we change so that this never happens again?”", "Prevention", "The question looks forward and asks what should be different next time."],
            ["“Who has to pay for the hospital?”", "Liability", "The question asks who has a legal duty to pay."],
            ["“Which events led to the fire?”", "Cause", "The question asks what happened, and it doesn’t judge anyone."],
            ["“Who should have behaved better?”", "Blame", "The question judges how people acted."]
          ]
        },
        {
          id:"t7u6-l3-x3",
          after:3,
          type:"number",
          q:"After a deadly Tesla Autopilot crash, a Florida jury set damages for the losses at $129 million and gave Tesla 33% of the responsibility. How many million dollars is Tesla’s share? Round to a whole number.",
          answer:43,
          tol:1,
          unit:"million dollars",
          why:"33% of 129 is 129 × 0.33 = 42.57, so about **$43 million**. Tesla also had to pay the $200 million that was meant to punish the company.",
          wrongs:[
            {v:86, tol:1, why:"$86 million is the driver’s part, 67%."},
            {v:96, tol:1, why:"You subtracted 33 from 129. You need 33 percent **of** 129."},
            {v:243, tol:1, why:"You’ve included the $200 million that was added as punishment. The question asks only about the damages for the losses."}
          ],
          hint2:"33% of a number is the number times 0.33."
        },
        {
          id:"t7u6-l3-x4",
          after:2,
          type:"sort",
          q:"Imagine that a hospital’s software suggests a wrong dose, and a nurse notices too late. Who could have taken each step?",
          buckets:["The maker", "The hospital", "The person at the controls"],
          items:[
            {
              t:"Test the software with children’s doses before selling it",
              b:0,
              why:"The maker has to test the software before selling it."
            },
            {t:"Give staff training and enough time to check", b:1, why:"The hospital plans the work and the training."},
            {t:"Compare a surprising dose with the patient’s record", b:2, why:"Only the person who is using the software at that moment can compare the dose with the record."},
            {
              t:"Write clearly in the program that it wasn’t tested for babies",
              b:0,
              why:"The maker knows the limits of the software and must tell people about them."
            },
            {
              t:"Read the monthly list of corrected doses and look for a pattern",
              b:1,
              why:"One nurse sees only a few of the cases. The hospital can look at all of them together."
            },
            {t:"Report the wrong suggestion on the same day", b:2, why:"The person who saw the wrong suggestion can report it."}
          ]
        },
        {
          id:"t7u6-l3-x5",
          after:1,
          type:"mcq",
          q:"Imagine a report on a train accident that ends with, “The cause was the signal worker, who pressed the wrong button.” What should a careful reader ask first?",
          options:[
            {
              t:"Which punishment did the signal worker receive?",
              why:"The punishment concerns one person. It doesn’t tell you whether the accident could happen again."
            },
            {
              t:"Why was it possible to press the wrong button without a warning?",
              ok:true,
              why:"This question looks at the system around the worker, and so it can help to prevent the next accident."
            },
            {t:"Is the signal worker sorry about the accident?", why:"The worker’s feelings matter, but they don’t explain what caused the accident."},
            {t:"Can the signal worker be replaced by software?", why:"People make software and people use it, and they can make mistakes too."}
          ]
        },
        {
          id:"t7u6-l3-x6",
          after:6,
          type:"mcq",
          q:"Which statement would a serious defender of “pay if you were careless” make?",
          options:[
            {
              t:"Injured people should never receive money from companies",
              why:"People on this side do accept that a company pays when it was careless."
            },
            {t:"Every maker should pay for every accident with its product", why:"Not even the other side of the debate would go this far."},
            {
              t:"A company that did everything right shouldn’t pay for bad luck",
              ok:true,
              why:"On this side, a company pays only if it behaved carelessly."
            },
            {
              t:"Software isn’t a product, so no law can cover it",
              why:"Whether software counts as a product is a question about definitions. This argument is about carelessness."
            }
          ]
        },
        {
          id:"t7u6-l3-x7",
          type:"explain",
          q:"Imagine this headline: “Killer algorithm causes accident.” Explain in your own words why it is a problem, and write a better one.",
          size:"4–6 sentences",
          model:"The headline makes the algorithm sound like a person with a plan. An algorithm can’t be asked, punished or trained to be careful, so the story ends there. People chose the design, bought the system, set the rules and watched the results. The reader should learn who they were and what each of them knew. A better headline is: “Investigators look at the maker, the operator and city rules after accident with self-driving bus.” It is less exciting, but it leaves the question open until the facts are known.",
          points:[
            "Says that software can’t carry responsibility",
            "Names at least two people or organizations in the chain",
            "Gives a headline that doesn’t decide the blame too early",
            "Doesn’t excuse everyone: someone still has to answer"
          ]
        }
      ],
      apply:{
        intro:"Use the chain on something ordinary: a wrong bill, a lost parcel, a broken elevator. Describe roles, not real people.",
        tasks:[
          {
            t:"A responsibility map",
            how:[
              "Choose a small problem with a system that you have seen or read about.",
              "List three or four people or organizations in the chain.",
              "For each one, write what they knew and what they could have done.",
              "Mark the step where a small change would have helped most.",
              "Check whether the last person in the chain is carrying blame that belongs elsewhere."
            ],
            write:"The problem… The chain… What each one knew… What each one could have done… The change that would help most…"
          }
        ],
        proof:"A table with at least three rows and one change that you can defend."
      },
      read:[
        {
          book:"ics",
          where:"Section 1.3 “Computer Science and the Future of Society”: “Evaluating Negative Consequences of Technology”",
          note:"How to think about harm before and after a technology is used."
        },
        {
          book:"dighum",
          where:"Chapter “Governance for Digital Humanism: The Role of Regulation, Standardization, and Certification”",
          note:"Rules, standards and certificates as ways to share responsibility."
        },
        {book:"camai", where:"Chapter 8, “Tort Liability and Artificial Intelligence: Some Challenges and (Regulatory) Responses”", note:"Advanced. How liability law is adapting to AI, with a focus on Europe."}
      ],
      sources:[
        {
          t:"US National Transportation Safety Board (2019), Collision Between Vehicle Controlled by Developmental Automated Driving System and Pedestrian, Tempe, Arizona, March 18, 2018, HAR-19/03",
          url:"https://www.ntsb.gov/investigations/accidentreports/reports/har1903.pdf"
        },
        {
          t:"NPR (July 28, 2023), Backup driver of an autonomous Uber pleads guilty to endangerment in pedestrian death",
          url:"https://www.npr.org/2023/07/28/1190866476/autonomous-uber-backup-driver-pleads-guilty-death"
        },
        {
          t:"Yahoo Finance (2026), Tesla challenges $243 million Florida crash verdict, says driver ignored Autopilot warnings",
          url:"https://finance.yahoo.com/technology/ai/articles/tesla-challenges-243-million-florida-121351394.html"
        },
        {
          t:"Directive (EU) 2024/2853 on liability for defective products",
          url:"https://eur-lex.europa.eu/eli/dir/2024/2853/oj/eng"
        },
        {
          t:"Faegre Drinker (December 2026), Transposing the EU’s new Product Liability Directive: member state progress report",
          url:"https://www.faegredrinker.com/en/insights/publications/2026/12/transposing-the-eu-new-product-liability-directive-a-member-state-progress-report-december-2026-update"
        },
        {t:"UK Automated Vehicles Act 2024", url:"https://www.legislation.gov.uk/ukpga/2024/10"}
      ]
    },
    {
      id:"t7u6-l4",
      title:"Creators, copyright and training data",
      minutes:60,
      hook:{
        q:"In November 2025, a court in Munich and a court in London looked at a similar question: does an AI model contain copies of the works it was trained on? What did they say?",
        options:["Both said yes", "Both said no", "Munich said yes, London said no", "Both refused to answer"],
        answer:2,
        reveal:"**Munich said yes, London said no.** The German case was about song texts, the English one about photos. The facts and the laws were different, and so were the answers. Judges in many countries are now working on questions that lawmakers never imagined. This lesson gives you a map: three moments, several kinds of law, and the best arguments on each side."
      },
      goals:[
        "Separate three moments: collecting, training and producing",
        "Report what a court decided without making it bigger than it is",
        "Compare four ways that countries handle training data",
        "Present the strongest case for creators and for developers"
      ],
      learn:[
        {
          h:"Two courts, two answers",
          body:[
            {
              lead:"GEMA collects money for songwriters in Germany. It sued OpenAI, the maker of ChatGPT, over the texts of nine well-known German songs."
            },
            "With simple requests, the chatbot had produced large parts of these texts. On November 11, 2025, a regional court in Munich decided for GEMA. The texts had been [[tas-memorization|memorized]]: they were fixed in the model, and in the court’s view that was a copy. OpenAI disagreed with the ruling.",
            "One week earlier, the High Court in London had decided a case between Getty Images, a photo agency, and Stability AI, the maker of an image generator. The judge found that this model didn’t store the photos, so it wasn’t an “infringing copy.” Getty appealed and lost on December 10, 2026. The Court of Appeal said that the word “article” in the law means a physical object, and a downloaded model isn’t one.",
            "Look at what London did **not** decide. Getty had dropped its claim about the training itself, because it couldn’t show that the training took place in the United Kingdom. So the headline “Training is legal in Britain” would be wrong."
          ]
        },
        {
          h:"Three moments, three questions",
          body:[
            "People often misunderstand each other because they mean different moments. Keep them apart.",
            {
              fig:"<svg viewBox='0 0 340 286'><defs><marker id='t7u6l4a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-gold' x='20' y='8' width='300' height='66' rx='8' stroke-width='2'/><text x='170' y='28.5' text-anchor='middle'>1 Collecting</text><text class='s' x='170' y='45.5' text-anchor='middle'>copies of books, photos and songs are made</text><text class='s' x='170' y='62.5' text-anchor='middle'>Was the source legal?</text><rect class='d-lup' x='20' y='104' width='300' height='66' rx='8' stroke-width='2'/><text x='170' y='124.5' text-anchor='middle'>2 Training</text><text class='s' x='170' y='141.5' text-anchor='middle'>the model’s numbers are adjusted</text><text class='s' x='170' y='158.5' text-anchor='middle'>Is this use allowed without asking?</text><rect class='d-rose' x='20' y='200' width='300' height='66' rx='8' stroke-width='2'/><text x='170' y='220.5' text-anchor='middle'>3 Producing</text><text class='s' x='170' y='237.5' text-anchor='middle'>a user gets a text, a picture or a song</text><text class='s' x='170' y='254.5' text-anchor='middle'>Is it too close to someone’s work?</text><path class='d-ink' d='M170 75V100' fill='none' stroke-width='2' marker-end='url(#t7u6l4a)'/><path class='d-ink' d='M170 171V196' fill='none' stroke-width='2' marker-end='url(#t7u6l4a)'/></svg>",
              alt:"Three moments. One, collecting: copies of books, photos and songs are made. Was the source legal? Two, training: the model’s numbers are adjusted. Is this use allowed without asking? Three, producing: a user gets a text, a picture or a song. Is it too close to someone’s work?",
              cap:"A court can say yes to one moment and no to another."
            },
            "A case in California shows why this helps. Three authors sued Anthropic, the maker of Claude. In June 2025, the judge said that training on books the company had bought was fair use under US law. But he also said that keeping millions of books from pirate websites was not covered. The company then agreed to pay $1.5 billion, about $3,000 for each book on the list. A court gave its final approval in July 2026.",
            "So the same company won on moment 2 and faced a bill for moment 1."
          ]
        },
        {
          h:"Four ways to write the rule",
          body:[
            "Copyright protects creators, but every law has exceptions: for quotations, for teaching, for research. The dispute is about whether training belongs among them. The basics are in {{copyright-basics}}.",
            {
              table:[
                ["Approach", "Where", "How it works"],
                [
                  "**Free for analysis**",
                  "Japan, Singapore",
                  "Works may be used for data analysis without permission. In Japan (Article 30-4), this doesn’t cover enjoying the work itself, or cases that harm the owner unreasonably"
                ],
                [
                  "**Free unless the owner objects**",
                  "European Union",
                  "Anyone may do [[tas-text-data-mining|text and data mining]] on works they can legally open, unless the owner has reserved the right"
                ],
                [
                  "**A judge decides case by case**",
                  "United States",
                  "Courts weigh the purpose, the amount and the effect on the market. This is called fair use"
                ],
                [
                  "**Allowed, but paid**",
                  "A proposal in India",
                  "A government working paper of December 2025 suggested a license for everyone, with payments to creators"
                ]
              ]
            },
            "Each approach shares out work and money differently. In the second one, for example, the creator has to act first, and someone who has never heard of the rule is not protected by it."
          ]
        },
        {
          h:"The state of the cases",
          body:[
            "Here are some rulings, as of December 2026. The last column matters most: it says what is still open.",
            {
              table:[
                ["Case", "What happened", "Still open"],
                [
                  "*Thomson Reuters v. Ross*, United States",
                  "In September 2026, an appeals court agreed that using a legal publisher’s summaries to build a rival search tool was not fair use",
                  "That tool didn’t write new texts, so later cases may differ"
                ],
                [
                  "*Kadrey v. Meta*, United States",
                  "In June 2025, a judge decided for Meta, because the authors hadn’t shown harm to the market",
                  "He said other authors with better evidence could win"
                ],
                [
                  "*ANI v. OpenAI*, India",
                  "In July 2026, the Delhi High Court refused to stop OpenAI for now. In an early view, it saw training as fair dealing",
                  "The trial, including the question of answers that repeat articles"
                ],
                [
                  "*Like Company v. Google*, European Union",
                  "In November 2026, an adviser to the top court said that chatbot answers may violate the rights of news publishers",
                  "The court itself hasn’t ruled. It often follows its adviser, but not always"
                ],
                [
                  "Newspapers against Perplexity, Japan",
                  "Three large publishers sued an AI search company in August 2025",
                  "We found no judgment"
                ]
              ]
            },
            {key:"Before you repeat a ruling, ask: which court, which moment, which country, and is it final?"}
          ]
        },
        {
          h:"Your turn 1: repair the headlines",
          body:[
            {h:"Your turn 1"},
            "Imagine these four headlines. Each one goes too far. Use the sections above to write a more careful sentence.",
            {
              ol:[
                "“Court rules: AI training is legal everywhere”",
                "“Anthropic’s victory: judge approves its book collection”",
                "“Europe bans chatbots from using the news”",
                "“India’s highest court ends the debate on AI training”"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Headline", "A more careful sentence"],
                ["1", "“A court in one country has decided one case about AI training.” Copyright law is national"],
                ["2", "“A US judge accepted training on bought books, but not the pirated library.” Two moments, two answers"],
                [
                  "3",
                  "“An adviser to the EU’s top court says that some chatbot answers can violate publishers’ rights.” The judgment is still to come"
                ],
                [
                  "4",
                  "“The Delhi High Court has refused to stop OpenAI while the case continues.” It isn’t the highest court, and the trial is open"
                ]
              ]
            },
            "Your sentences may be different. Check that each one names a place and a stage. Good reporting often sounds less exciting than the headline, and it stays true longer."
          ]
        },
        {
          h:"The best case for each side",
          body:[
            "Leave the courts for a moment. What would be **fair**? Here are arguments that serious defenders of each side use.",
            {
              table:[
                ["Many creators say…", "Many developers and researchers say…"],
                [
                  "“My work made your product valuable. If you earn money with it, I should be asked and paid”",
                  "“A model learns patterns from many works, as a student does. Nobody pays an author for having learned from a library book”"
                ],
                [
                  "“Your product competes with me. A cheap imitation of my style takes the jobs that paid my rent”",
                  "“Copyright never protected a style or a fact. If it did, most new art would be illegal”"
                ],
                [
                  "“You could have asked. Music services pay for millions of songs, so licenses are possible at a large scale”",
                  "“Asking billions of owners is impossible. Only the richest companies could pay, and small makers and universities would be shut out”"
                ],
                [
                  "“If nobody can live from writing, there will be nothing new to learn from”",
                  "“Strict rules in one country move the work to another, and small languages may be left out of the tools”"
                ]
              ]
            },
            "Creators don’t all agree. Some license their work, some refuse, and some use AI every day. What could change a mind? Look for measurements: do sales of human work fall when similar AI products appear? How often does a model repeat a work? What did countries with paid licenses really pay to small creators?"
          ]
        },
        {
          h:"Your turn 2: a fair paragraph",
          body:[
            {h:"Your turn 2"},
            "A friend asks, “Should AI companies pay for training data?” Write a paragraph of 80 to 120 words. Give one strong reason for paying and one strong reason against a duty to pay. Add one fact from this lesson and one question that evidence could answer. Don’t say which side you’re on."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"People who want payment say that writers and artists created the value, and that their income is at risk. Without income, there will be fewer new works. People who are against a general duty say that models learn patterns, not copies, and that only rich companies could pay billions of owners. The law differs: Japan allows data analysis without permission in many cases, while a working paper in India suggested payments for all. A useful question is whether the income of human creators falls after similar AI products appear, and by how much.",
              label:"Model paragraph"
            },
            "Read yours again. Would each side say, “Yes, that’s my argument”? If one side sounds foolish, make it stronger."
          ]
        },
        {
          h:"Where you’ll see this, and common misconceptions",
          body:[
            {
              list:[
                "**In the terms of a website or app:** look for “train” and “improve our models,” and for a way to say no.",
                "**On your own website:** some systems let you mark your work as reserved. Not every collector respects the mark.",
                "**In news about new lawsuits:** a lawsuit is a claim. A settlement is a deal, not a ruling."
              ]
            },
            {
              table:[
                ["Misconception", "Closer to the truth"],
                ["“It’s on the internet, so it’s free to use.”", "Free to read and free to copy are different things"],
                [
                  "“The company paid, so the court said training is illegal.”",
                  "In the $1.5 billion case, the judge had accepted the training on bought books. The deal was about pirated copies"
                ],
                [
                  "“A model is just a big folder of copies.”",
                  "Most works can’t be taken out of it word for word. Some can, and that is what courts argue about"
                ]
              ]
            },
            "Who owns what an AI tool **produces** is another question. See {{ai-privacy-disclosure}} for everyday use.",
            {terms:["tas-text-data-mining", "tas-memorization", "fair-use", "copyright"]}
          ]
        }
      ],
      try:[
        {
          id:"t7u6-l4-x1",
          after:1,
          type:"sort",
          q:"These are complaints about an AI model. Which moment is each one about?",
          buckets:["Collecting", "Training", "Producing"],
          items:[
            {
              t:"“They downloaded my novels from a pirate website.”",
              b:0,
              why:"The author complains about where the company got its copies."
            },
            {
              t:"“They may own a copy, but they never asked me before the model learned from it.”",
              b:1,
              why:"The copy may be legal. The author’s problem is that the model learned from it without permission."
            },
            {t:"“When I ask for a poem about rain, I get my own poem back.”", b:2, why:"The author complains about what comes out of the model."},
            {t:"“The answer repeats three paragraphs of our article.”", b:2, why:"The user gets a text that’s too close to the article."},
            {t:"“They broke the lock on our photo archive.”", b:0, why:"The complaint is about how the company got the photos."},
            {t:"“My illustrations helped to set the model’s numbers.”", b:1, why:"A model’s numbers are set during training."}
          ]
        },
        {
          id:"t7u6-l4-x2",
          after:2,
          type:"match",
          q:"Match each approach to AI training on other people’s works with an example.",
          pairs:[
            [
              "Free for analysis",
              "A lab uses millions of texts to study language and needs no permission",
              "The rule allows data analysis in general, so the lab doesn’t need to ask."
            ],
            [
              "Free unless the owner objects",
              "A photographer puts a machine-readable “no” on the website",
              "The photographer has to do something to keep the right."
            ],
            [
              "A judge decides case by case",
              "A court weighs the purpose and the effect on the market",
              "Nobody knows for certain what’s allowed before the judge has ruled."
            ],
            [
              "Allowed, but paid",
              "Every developer pays into a fund, and creators get a share",
              "Developers may use the works, and the people who made them get money."
            ]
          ]
        },
        {
          id:"t7u6-l4-x3",
          after:1,
          type:"number",
          q:"An AI company agreed to pay $1.5 billion to authors, about $3,000 for each book on a list. About how many books does that mean?",
          answer:500000,
          tol:20000,
          unit:"books",
          why:"Divide the total by the amount per book: 1,500,000,000 ÷ 3,000 = **500,000**. The real list was a little shorter, so each book received slightly more than $3,000.",
          wrongs:[
            {v:5000, tol:100, why:"Check your zeros. 5,000 books × $3,000 is only $15 million."},
            {v:50000, tol:1000, why:"Check your zeros. 50,000 × $3,000 is $150 million."},
            {v:5000000, tol:100000, why:"Check your zeros. So many books would cost $15 billion."}
          ],
          hint2:"Divide the total by the amount for each book."
        },
        {
          id:"t7u6-l4-x4",
          after:0,
          type:"mcq",
          q:"In December 2026, the Court of Appeal in London ruled on Getty Images against Stability AI. What did it decide?",
          options:[
            {
              t:"That training an AI model on photos is always legal in the United Kingdom",
              why:"Getty had dropped its claim about training, so the court didn’t decide this question."
            },
            {
              t:"That a downloaded model isn’t an “article” in the sense of the law",
              ok:true,
              why:"In this law, the word “article” means a physical object, so Getty’s appeal failed."
            },
            {t:"That Getty Images doesn’t own its photos", why:"The court didn’t decide who owns the photos."},
            {t:"That Stability AI must pay Getty for each photo used", why:"Getty lost the appeal, so the court didn’t order any payment like this."}
          ]
        },
        {
          id:"t7u6-l4-x5",
          after:3,
          type:"spot",
          q:"A school newsletter sums up court cases about AI and copyright. Tap the parts that claim more than the cases show.",
          ask:"says more than the ruling",
          parts:[
            {t:"In June 2025, a US judge decided for Meta in a case about books.", flag:false, why:"The date, the country and the result are all correct."},
            " ",
            {
              t:"So authors can never win such a case.",
              flag:true,
              why:"The judge said that better evidence could lead to another result, so “never” goes too far."
            },
            " ",
            {
              t:"In India, a court refused to stop OpenAI for now.",
              flag:false,
              why:"The words “for now” are important here, because this order isn’t the final judgment."
            },
            " ",
            {
              t:"The European Court has therefore forbidden chatbots to use news.",
              flag:true,
              why:"The European Court hasn’t decided yet. Only an adviser has spoken, and only about some answers."
            },
            " ",
            {t:"In Japan, publishers have sued an AI search company.", flag:false, why:"The publishers filed a lawsuit in August 2025."},
            " ",
            {t:"This proves that the company broke the law.", flag:true, why:"In a lawsuit, one side makes a claim. Nothing has been proven yet."}
          ]
        },
        {
          id:"t7u6-l4-x6",
          after:6,
          type:"mcq",
          q:"Creators say that AI trained on their work harms their market. Which finding would most strengthen this argument?",
          options:[
            {t:"Many people enjoy using AI image tools in their free time", why:"People may enjoy the tools, but you don’t learn how the tools affect creators."},
            {t:"AI companies employ more people than they did five years ago", why:"The number of employees tells you how big the companies are, not what happens to creators."},
            {
              t:"Orders for illustrators fall sharply where similar AI pictures are sold",
              ok:true,
              why:"This finding measures the harm that creators describe."
            },
            {t:"Some illustrators say that they dislike computers", why:"Some illustrators may dislike computers, but that doesn’t show that they’ve lost any work."}
          ]
        },
        {
          id:"t7u6-l4-x7",
          type:"explain",
          q:"Someone says, “The AI company paid $1.5 billion, so the court proved that AI training is theft.” Correct this politely.",
          size:"4–6 sentences",
          model:"The amount is real, but the reason is different. The case had two parts. The judge accepted training on books that the company had bought. He didn’t accept a library of books from pirate websites. The payment was a settlement, which is an agreement between the two sides, and it was about those pirated copies. So the case says a lot about where data come from, and less about training in general. Other courts and other countries may decide differently.",
          points:[
            "Separates collecting from training",
            "Says that a settlement is an agreement, not a ruling",
            "Reports what the judge accepted and what he didn’t",
            "Avoids saying that the question is closed"
          ]
        }
      ],
      apply:{
        intro:"Find out how one service you use treats your work, or prepare a rule for your own work. General information only: for something valuable, ask a professional in your country.",
        tasks:[
          {
            t:"Read one set of terms",
            how:[
              "Choose a website or app where people post texts, photos or music.",
              "Search its terms or help pages for “train,” “AI,” “license” and “improve.”",
              "Write down which of the three moments the text covers.",
              "Note whether you can say no, and where.",
              "If the text is unclear, write the question that you would send to the company."
            ],
            write:"The service… What it says about my work… Which moment… Can I say no?… My question…"
          }
        ],
        proof:"Four lines about one service, with the date on which you read the page."
      },
      read:[
        {
          book:"camai",
          where:"Chapter 11, “Artificial Intelligence and Intellectual Property Law”",
          note:"A detailed legal chapter with a focus on Europe. Read the parts on training data."
        },
        {
          book:"nistgai",
          where:"Section 2.10 “Intellectual Property”",
          note:"One page: the risk as a US standards institute describes it."
        }
      ],
      sources:[
        {
          t:"CMS (November 2025), GEMA vs. OpenAI: Munich Regional Court I issues landmark copyright decision",
          url:"https://cms.law/en/deu/legal-updates/gema-vs.-openai-munich-regional-court-i-issues-landmark-copyright-decision"
        },
        {
          t:"Linklaters (December 2026), UK: Getty v Stability AI in the Court of Appeal: an “article” must be a tangible object",
          url:"https://www.linklaters.com/insights/blogs/digilinks/2026/december/uk-getty-v-stability-ai"
        },
        {
          t:"JURIST (July 2026), Judge approves record $1.5 billion AI copyright settlement involving Anthropic",
          url:"https://www.jurist.org/news/2026/07/judge-approves-record-1-5-billion-settlement-involving-anthropic/"
        },
        {
          t:"Ballard Spahr (October 2026), Third Circuit addresses fair use in AI training, but leaves generative AI questions unresolved",
          url:"https://www.ballardspahr.com/insights/alerts-and-articles/2026/10/third-circuit-addresses-fair-use-in-ai-training-but-leaves-generative-ai-questions-unresolved"
        },
        {
          t:"SCC Online (July 27, 2026), Delhi HC’s threefold test for AI training: why ANI failed to stop OpenAI’s use of its news content",
          url:"https://www.scconline.com/blog/post/2026/07/27/openai-chatgpt-training-on-ani-content-protected-under-fair-dealing-dhc/"
        },
        {
          t:"Court of Justice of the European Union (November 2026), Opinion of the Advocate General in case C-250/25, Like Company",
          url:"https://curia.europa.eu/site/jcms/p1_1000088866/en/opinion-case-c-250-25-like-company"
        },
        {
          t:"TechCrunch (December 9, 2025), India proposes charging OpenAI, Google for training AI on copyrighted content",
          url:"https://techcrunch.com/2025/12/09/india-proposes-charging-openai-google-for-training-ai-on-copyrighted-content"
        }
      ]
    },
    {
      id:"t7u6-l5",
      title:"AI in policing and war",
      minutes:65,
      hook:{
        q:"In 2020, police in Detroit, in the United States, arrested a man for a theft from a shop. A face recognition search had pointed to him, and he was innocent. In 2024, the city settled his lawsuit. How much did it agree to pay?",
        options:["$3,000", "$30,000", "$300,000", "$3 million"],
        answer:2,
        reveal:"**$300,000.** The city also agreed to change how its police use face recognition. The man’s lawyers called the new rules the strongest of any US police department. This lesson is about AI in two places where the state can use force: on the street and in war. It looks at laws, court cases and published results, and at the best arguments of police, armies, civil-liberties groups and humanitarian groups."
      },
      goals:[
        "Explain why a face recognition match is a lead and not proof, using a real case",
        "Say what three studies of crime prediction measured, and what they found",
        "Describe where the UN talks on autonomous weapons stand as of December 2026",
        "Present the strongest case on each side of the debate about weapons that choose targets"
      ],
      learn:[
        {
          h:"A match isn’t a person",
          body:[
            {
              lead:"Someone stole watches from a shop in Detroit, and a security camera recorded the thief."
            },
            "Police ran a picture from the camera through a face recognition search, and the search suggested Robert Williams. In 2020, officers arrested him at his home, in front of his wife and two children. He had not taken the watches, and the case against him was dropped. With the help of the American Civil Liberties Union (ACLU), he sued the city.",
            "In June 2024, Detroit settled. It agreed to pay him $300,000 and to change its rules. According to the ACLU, a face recognition result alone can no longer be the reason for an arrest in Detroit. Officers need other evidence that connects the person to the crime.",
            "This is the central idea of the case. A face search returns a [[tas-investigative-lead|lead]]: a possible name that someone must check. It isn’t evidence that the person did anything. Unit 5, Lesson 3, explains how such searches work and why they make mistakes.",
            "Both sides of the debate accept the Detroit facts. They draw different lessons from them.",
            {
              table:[
                ["Many police leaders say…", "Many civil-liberties groups say…"],
                [
                  "“A search can turn a picture into a name in minutes. Without it, many cases stay open and victims get no answer”",
                  "“A possible match can steer the whole investigation. Officers then look for proof that fits the name”"
                ],
                [
                  "“The Detroit rules show the answer: use the tool, and require other evidence before an arrest”",
                  "“Rules on paper aren’t enough. Every search should be recorded and checked by someone outside the police”"
                ]
              ]
            }
          ]
        },
        {
          h:"From a picture to an arrest",
          body:[
            "Where should the checks be? Follow the steps that the Detroit settlement deals with.",
            {
              fig:"<svg viewBox='0 0 340 356'><defs><marker id='t7u6l5a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-panel' x='20' y='8' width='300' height='50' rx='8' stroke-width='2'/><text x='170' y='29' text-anchor='middle'>1 A picture from a crime</text><text class='s' x='170' y='46' text-anchor='middle'>often dark, small or taken from the side</text><rect class='d-gold' x='20' y='80' width='300' height='50' rx='8' stroke-width='2'/><text x='170' y='101' text-anchor='middle'>2 A search returns possible names</text><text class='s' x='170' y='118' text-anchor='middle'>a list of candidates, not an answer</text><rect class='d-lup' x='20' y='152' width='300' height='50' rx='8' stroke-width='2'/><text x='170' y='173' text-anchor='middle'>3 A trained person compares</text><text class='s' x='170' y='190' text-anchor='middle'>and writes down how sure they are</text><rect class='d-sage' x='20' y='224' width='300' height='50' rx='8' stroke-width='2'/><text x='170' y='245' text-anchor='middle'>4 Other evidence is found</text><text class='s' x='170' y='262' text-anchor='middle'>a witness, a phone record, a receipt</text><rect class='d-rose' x='20' y='296' width='300' height='50' rx='8' stroke-width='2'/><text x='170' y='317' text-anchor='middle'>5 Only then: an arrest</text><text class='s' x='170' y='334' text-anchor='middle'>the search alone is never the reason</text><path class='d-ink' d='M170 59V76' fill='none' stroke-width='2' marker-end='url(#t7u6l5a)'/><path class='d-ink' d='M170 131V148' fill='none' stroke-width='2' marker-end='url(#t7u6l5a)'/><path class='d-ink' d='M170 203V220' fill='none' stroke-width='2' marker-end='url(#t7u6l5a)'/><path class='d-ink' d='M170 275V292' fill='none' stroke-width='2' marker-end='url(#t7u6l5a)'/></svg>",
              alt:"Five steps. One, a picture from a crime, often dark, small or taken from the side. Two, a search returns possible names: a list of candidates, not an answer. Three, a trained person compares and writes down how sure they are. Four, other evidence is found, such as a witness, a phone record or a receipt. Five, only then an arrest. The search alone is never the reason.",
              cap:"A lead becomes evidence only when something else supports it."
            },
            "Each step is a place where a rule can protect people. Step 4 is the one that the Detroit rules made firm."
          ]
        },
        {
          h:"Predicting crime: what the studies found",
          body:[
            "Some police forces use software to predict crime. There are two kinds. [[predictive-policing|Predictive policing]] by **place** marks small areas where crime is likely soon, so patrols can go there. [[tas-person-based-prediction|Prediction by **person**]] puts people on a list because of their records and contacts.",
            "Here are three published results. Read the middle column first: each study measured something different.",
            {
              table:[
                ["Study", "What it measured", "What it found"],
                [
                  "Mohler and others, *Journal of the American Statistical Association* (2015): field trials in Los Angeles and in Kent, England",
                  "Places. Patrols on some days followed the computer’s map, and on other days a crime analyst’s map",
                  "The computer’s map predicted more crime, and patrols guided by it were linked to somewhat less crime. Some authors had founded a company that sold the software"
                ],
                [
                  "Saunders, Hunt and Hollywood, RAND (2016): Chicago’s list of people at risk of gun violence",
                  "People. Did those on the list become victims less often?",
                  "No difference in becoming a victim. People on the list were more likely to be arrested for a shooting"
                ],
                [
                  "The Markup, a newsroom (2023): about 23,600 predictions from one company’s software for Plainfield, New Jersey, in 2018",
                  "Places. How many predictions matched a crime later reported there?",
                  "Fewer than 1 in 200. The town’s police said they had hardly used the software, and they later stopped"
                ]
              ]
            },
            "A wider review helps. In 2018, a committee of the US National Academies of Sciences studied many kinds of proactive policing. It found that sending police to small “hot spots” can reduce crime there in the short term. It also found too little evidence to say whether such methods are applied with racial bias. {{algorithms-society}} explains a related risk: police find more crime where they look more, and that record shapes the next prediction.",
            "Laws have started to answer. Since February 2025, the EU’s AI Act has banned systems that predict whether a person will commit a crime based **only** on profiling or personality traits. Systems that predict places aren’t covered by that ban."
          ]
        },
        {
          h:"Your turn 1: read a claim about prediction",
          body:[
            {h:"Your turn 1"},
            "Imagine this headline, which is made up for practice: “Crime software cuts burglaries by 20%.” Write four questions you would ask before you believe it. Use the table above for ideas."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              list:[
                "**Compared with what?** The Los Angeles and Kent trials compared the computer with analysts on similar days. A fall “since last year” could have other causes.",
                "**Place or person?** The evidence for one doesn’t carry over to the other.",
                "**Who did the study?** An independent team, or the company that sells the tool?",
                "**What else changed?** More arrests, more complaints, or burglaries in the next street?"
              ]
            },
            "Questions like these don’t assume the claim is false. They ask what the number can really show."
          ]
        },
        {
          h:"Weapons that choose",
          body:[
            "The second half of this lesson moves from police to armies. The questions are about law and responsibility, not about how weapons work.",
            "A [[lethal-autonomous-weapons|lethal autonomous weapon]] is usually described as a weapon that, once a person switches it on, can select and attack a target without a person deciding each time. Governments disagree about the exact definition, and that disagreement is part of the dispute.",
            "States have discussed these weapons at the UN in Geneva since 2014, under the Convention on Certain Conventional Weapons (CCW). Decisions there need every member to agree. A group of government experts has met since 2017.",
            {
              table:[
                ["When", "What happened"],
                ["February 2023", "33 states of Latin America and the Caribbean called for a legally binding agreement (the Belén Communiqué)"],
                ["2023", "The UN Secretary-General and the International Committee of the Red Cross (ICRC) called for a treaty by 2026"],
                ["2023 onward", "The UN General Assembly began passing yearly resolutions on these weapons, each supported by a large majority of states"],
                ["2023 onward", "A US-led political declaration on responsible military use of AI. Nearly 60 states had endorsed it by late 2024. It isn’t a treaty"],
                ["April 2024", "West African states (ECOWAS) called for a legally binding agreement (the Freetown Communiqué)"],
                ["November 2026", "The CCW’s Review Conference gave the experts two more years to prepare an agreement by 2028. It didn’t decide whether that agreement will be binding"]
              ]
            },
            "According to reports from the conference, the United States and Russia opposed starting talks on a binding treaty. Many other states, the ICRC and campaign groups wanted one. As of December 2026, there is no treaty, and the talks are open. {{autonomous-weapons-governance}} follows the talks in more detail."
          ]
        },
        {
          h:"The best case on each side",
          body:[
            "Every side in these talks accepts that the laws of war apply. They disagree about whether those laws are enough.",
            {
              table:[
                ["For a new, binding treaty", "For existing law and national rules"],
                [
                  "“A decision to kill must stay with a human being. Handing it to a machine offends human dignity.” The ICRC and many states argue this",
                  "“The laws of war already apply to every weapon, and new weapons must be reviewed before use. The problem is misuse, and the law already covers it”"
                ],
                [
                  "“The law asks for judgment: who is a civilian, and is the harm too great for the gain? That depends on context that a system can misread”",
                  "“Careful autonomy can make attacks more precise than tired or frightened people. That could protect civilians.” The US government has argued this in papers for the talks"
                ],
                [
                  "“If nobody can be held responsible for a wrong attack, the law loses its force. Clear limits are easier to agree before these weapons spread”",
                  "“A ban written now would use unclear definitions and couldn’t be checked. Careful states would obey it, and others would ignore it”"
                ]
              ]
            },
            "Both sides use the word “control.” One wants a firm rule about human control in the treaty. The other wants each state to decide what control is appropriate for each weapon and situation.",
            "What could change a mind? Independent records of how such systems behaved in real conflicts and tests. Cases where someone was, or wasn’t, held responsible for a wrong attack. And whether states that sign such agreements keep them.",
            {key:"Ask the same three questions on the street and in war: who decides, who checks, and who answers when it goes wrong?"}
          ]
        },
        {
          h:"Your turn 2: say it as they would",
          body:[
            {h:"Your turn 2"},
            "Write one sentence that a humanitarian organization would accept as its best argument for a treaty. Then write one sentence that a defense ministry would accept as its best argument against a new treaty. Don’t use words that make either side sound foolish."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"Humanitarian organization: “Choices about who lives and who dies need human judgment, and a treaty would set clear limits before these weapons spread.”\n\nDefense ministry: “The laws of war already bind every weapon we use, and a new treaty with unclear words would bind careful states and not the others.”",
              label:"Model sentences"
            },
            "Test yours. Would each side read its sentence and say, “Yes, that’s our point”? Words like “killer robots” or “naive” make that unlikely. Notice, too, that neither model sentence says who is right."
          ]
        },
        {
          h:"Where you’ll see this, and common misconceptions",
          body:[
            {
              list:[
                "**In news about an arrest:** was face recognition used, and what other evidence was there?",
                "**In a city council:** police may ask to buy software. Ask for the studies, who did them, and what will be published.",
                "**In news from the UN:** a resolution, a declaration and a treaty are different things. Only a treaty binds the states that join it."
              ]
            },
            {
              table:[
                ["Misconception", "Closer to the truth"],
                ["“The software identified the suspect.”", "It suggested a possible name. People decided what to do with it"],
                ["“Predictive policing works,” or “It never works.”", "Results differ by method and place. Studies of places and of people found different things"],
                ["“The UN banned killer robots in 2026.”", "As of December 2026, there is no treaty. The talks continue until 2028"]
              ]
            },
            {terms:["tas-investigative-lead", "tas-person-based-prediction", "predictive-policing", "lethal-autonomous-weapons", "meaningful-human-control"]}
          ]
        }
      ],
      try:[
        {
          id:"t7u6-l5-x1",
          after:0,
          type:"mcq",
          q:"Detroit police arrested an innocent man after a face recognition search. What did the city’s settlement then require before an arrest?",
          options:[
            {t:"A face search with a better camera", why:"A better picture helps, but the rule asks for other evidence."},
            {t:"Permission from the person in the photo", why:"Police don’t need a suspect’s permission. The rule is about evidence."},
            {t:"A judge’s order to stop using face recognition", why:"The city may still use face recognition, but under new rules."},
            {
              t:"Evidence besides the face recognition result",
              ok:true,
              why:"According to the ACLU, police can’t arrest someone only because of the search result."
            }
          ]
        },
        {
          id:"t7u6-l5-x2",
          after:2,
          type:"sort",
          q:"Is each tool about places or about people?",
          buckets:["Places", "People"],
          items:[
            {t:"A map that marks streets where car theft is likely tonight", b:0, why:"The map predicts where a theft may happen, not who may do it."},
            {t:"A list of young people “at risk” of being in a shooting", b:1, why:"The list names certain people."},
            {t:"Extra patrols in three small areas chosen by software", b:0, why:"The software chose three areas for the patrols."},
            {t:"A score for each person released from prison", b:1, why:"Every score belongs to one person."},
            {t:"A ranking of parking lots by the risk of break-ins", b:0, why:"The tool ranks parking lots, and those are places."},
            {t:"A warning letter sent to people whose friends were arrested", b:1, why:"These people get a letter because of who their friends are."}
          ]
        },
        {
          id:"t7u6-l5-x3",
          after:2,
          type:"match",
          q:"Match each study with what it found.",
          pairs:[
            [
              "Field trials in Los Angeles and Kent (2015)",
              "Patrols guided by the computer’s map were linked to somewhat less crime",
              "The trials compared the computer’s choices with those of crime analysts."
            ],
            [
              "RAND’s study of Chicago’s list (2016)",
              "No difference in becoming a victim, more arrests for people on the list",
              "RAND’s study followed people on a list, not places on a map."
            ],
            [
              "The Markup’s check in Plainfield (2023)",
              "Fewer than 1 in 200 predictions matched a crime reported later",
              "The Markup counted how often the predictions came true."
            ],
            [
              "The National Academies’ review (2018)",
              "Patrols in small hot spots can reduce crime in the short term",
              "The review looked at many studies of proactive policing."
            ]
          ]
        },
        {
          id:"t7u6-l5-x4",
          after:2,
          type:"number",
          q:"Suppose a tool makes 4,000 predictions in one year, and 20 of them match a crime that is later reported in that place and time. What percent of the predictions matched?",
          answer:0.5,
          tol:0.05,
          unit:"%",
          why:"Divide the matches by all the predictions: 20 ÷ 4,000 = 0.005, or **0.5%**. In other words, 1 in 200 predictions matched.",
          wrongs:[
            {v:5, tol:0.1, why:"Check the decimal point. 20 ÷ 4,000 is 0.005, and that’s 0.5%."},
            {v:20, tol:0.1, why:"20 is the number of matches. Divide it by all the predictions."},
            {v:200, tol:1, why:"There are 200 predictions for each match, but the question asks for a percent."}
          ],
          hint2:"Divide the matches by all predictions, then multiply by 100."
        },
        {
          id:"t7u6-l5-x5",
          after:5,
          type:"order",
          q:"Put these steps in the UN talks on autonomous weapons in order.",
          items:[
            {t:"States begin to discuss these weapons under the CCW in Geneva", why:"The talks in Geneva began in 2014."},
            {t:"A group of government experts starts to meet", why:"The group of experts first met in 2017."},
            {t:"33 Latin American and Caribbean states call for a binding agreement", why:"The states made this call in February 2023, in Belén, Costa Rica."},
            {t:"West African states adopt the Freetown Communiqué", why:"West African states adopted the Freetown Communiqué in April 2024."},
            {t:"The Review Conference gives the experts until 2028", why:"The Review Conference made this decision in November 2026."}
          ]
        },
        {
          id:"t7u6-l5-x6",
          after:5,
          type:"spot",
          q:"Practice text: a student’s news summary from December 2026. Tap the parts that are wrong or go too far.",
          ask:"wrong or goes too far",
          parts:[
            {
              t:"States have discussed autonomous weapons at the UN since 2014.",
              flag:false,
              why:"The talks began under the CCW in 2014, so this sentence is fine."
            },
            " ",
            {
              t:"In November 2026, they finally agreed on a treaty that bans them.",
              flag:true,
              why:"There’s no treaty. The experts got two more years, and the legal status is still open."
            },
            " ",
            {
              t:"Groups of states in Latin America and West Africa have asked for a binding agreement.",
              flag:false,
              why:"The Belén and Freetown communiqués both ask for a binding agreement."
            },
            " ",
            {
              t:"Only small countries care about this question.",
              flag:true,
              why:"States of every size take part in the talks, and they disagree about the answer."
            },
            " ",
            {
              t:"Countries against a treaty say that the laws of war don’t apply to new weapons.",
              flag:true,
              why:"These countries say the opposite. They think that the existing laws already apply to every weapon."
            }
          ]
        },
        {
          id:"t7u6-l5-x7",
          type:"explain",
          q:"A classmate says, “Anyone against a treaty on autonomous weapons wants machines to kill without limits.” Explain why this isn’t a fair description, and give that side’s real argument.",
          size:"4–6 sentences",
          model:"That isn’t what that side says. States against a new treaty agree that the laws of war apply to these weapons, and that every new weapon must be reviewed before it is used. Their argument is that the existing law is enough, and that a ban with unclear definitions couldn’t be checked. Some also argue that careful autonomy could make attacks more precise and protect civilians. You can disagree with them, but you should answer their real argument.",
          points:[
            "Says that this side accepts the laws of war",
            "Gives at least one real argument, such as existing law or unclear definitions",
            "Doesn’t claim that one side is right",
            "Stays polite to the classmate"
          ]
        }
      ],
      apply:{
        intro:"Prepare a short brief for a member of a council or a parliament. Use public information only, and describe roles, not private people.",
        tasks:[
          {
            t:"A one-page brief on one police tool",
            how:[
              "Choose face recognition or crime prediction, in your country or in a place you can read about.",
              "Find one public fact: a law, a court case, a police policy or a published study. Note its date and source.",
              "Write the best argument of the police and of a civil-liberties group, two sentences each.",
              "Write two questions that a council member could ask, for example about records, checks or published results.",
              "End with one thing that evidence could show and that would change your view."
            ],
            write:"The tool… One public fact, with date and source… The police argument… The civil-liberties argument… My two questions… Evidence that would change my view…"
          }
        ],
        proof:"A page with one dated fact, two fair arguments and two questions."
      },
      read:[
        {
          book:"alstonhr",
          where:"Chapter 5, section B.2 “International Humanitarian Law and its Relationship to Human Rights”",
          note:"The two bodies of law that the talks on autonomous weapons rely on."
        },
        {
          book:"camai",
          where:"Chapter 20, “Artificial Intelligence and Armed Conflicts”",
          note:"An advanced legal chapter on AI in war, including autonomous weapons."
        },
        {book:"soc", where:"Chapter 7, Section 7.3 “Crime and the Law”", note:"How crime is recorded and measured, which matters for any prediction."},
        {book:"camai", where:"Chapter 18, “Legal, Ethical, and Social Issues of AI and Law Enforcement in Europe: The Case of Predictive Policing”", note:"Advanced. Predictive policing and European law."}
      ],
      sources:[
        {
          t:"ACLU (June 2024), Civil Rights Advocates Achieve the Nation’s Strongest Police Department Policy on Facial Recognition Technology",
          url:"https://www.aclu.org/press-releases/civil-rights-advocates-achieve-the-nations-strongest-police-department-policy-on-facial-recognition-technology"
        },
        {
          t:"Associated Press (June 28, 2024), Detroit paying $300,000 to man wrongly accused of theft, making changes in use of facial technology",
          url:"https://www.news4jax.com/tech/2024/06/28/detroit-paying-300000-to-man-wrongly-accused-of-theft-making-changes-in-use-of-facial-technology/"
        },
        {
          t:"Mohler, G. and others (2015), Randomized Controlled Field Trials of Predictive Policing, Journal of the American Statistical Association 110(512)",
          url:"https://ideas.repec.org/a/taf/jnlasa/v110y2015i512p1399-1411.html"
        },
        {
          t:"Saunders, J., Hunt, P. and Hollywood, J. (2016), Predictions put into practice: a quasi-experimental evaluation of Chicago’s predictive policing pilot, Journal of Experimental Criminology",
          url:"https://www.rand.org/pubs/external_publications/EP67204.html"
        },
        {
          t:"The Markup (October 2, 2023), Predictive Policing Software Terrible at Predicting Crimes",
          url:"https://themarkup.org/prediction-bias/2023/10/02/predictive-policing-software-terrible-at-predicting-crimes"
        },
        {
          t:"National Academies of Sciences, Engineering, and Medicine (2018), Proactive Policing: Effects on Crime and Communities",
          url:"https://www.nationalacademies.org/news/2017/11/a-number-of-proactive-policing-practices-are-successful-at-reducing-crime-insufficient-evidence-on-role-of-racial-bias"
        },
        {
          t:"ICRC (2021), ICRC position on autonomous weapon systems",
          url:"https://www.icrc.org/en/document/icrc-position-autonomous-weapon-systems"
        },
        {
          t:"United States (2018), Humanitarian benefits of emerging technologies in the area of lethal autonomous weapon systems, working paper for the CCW group of government experts (CCW/GGE.1/2018/WP.4)",
          url:"https://documents.un.org/doc/undoc/gen/g18/082/06/pdf/g1808206.pdf"
        },
        {
          t:"JURIST (November 2026), UN arms conference falls short of treaty mandate on autonomous weapons",
          url:"https://www.jurist.org/news/2026/11/un-arms-conference-falls-short-of-treaty-mandate-on-autonomous-weapons-due-to-us-and-russia-opposition/"
        },
        {
          t:"Stop Killer Robots (2023), 33 Latin American and Caribbean states deliver communiqué on autonomous weapons systems",
          url:"https://stopkillerrobots.org/news/significant-act-of-political-leadership-as-33-latin-american-and-caribbean-states-deliver-communique-on-autonomous-weapons-systems"
        }
      ]
    },
    {
      id:"t7u6-l6",
      title:"How different governments regulate AI",
      minutes:65,
      hook:{
        q:"In December 2025, Australia’s government published its National AI Plan. Earlier, it had discussed strict rules for high-risk AI. What did the plan choose?",
        options:[
          "A strict AI law, much like the EU’s",
          "A ban on AI chatbots for children",
          "No new AI law: existing laws and voluntary guidance",
          "A rule that lets each state write its own AI law"
        ],
        answer:2,
        reveal:"**No new AI law.** The plan relies on laws that already exist, such as consumer and privacy law, plus voluntary guidance. It set aside the earlier idea of mandatory rules for high-risk AI. Some experts welcomed the flexibility, and others warned about gaps. Other governments chose very differently. This lesson compares them, as of December 2026, and gives you five questions for reading any AI law."
      },
      goals:[
        "Name the main tools that governments use to govern AI",
        "Read a dated table of approaches from several regions",
        "Ask five questions of any AI law or bill",
        "Present the best case for strict rules now and for waiting"
      ],
      learn:[
        {
          h:"One plan, two readings",
          body:[
            {
              lead:"Australia’s National AI Plan of December 2025 doesn’t create an AI law. It promises investment, skills and guidance, and it trusts existing laws to deal with harm."
            },
            "Supporters read this as good sense. AI is used in so many ways that one law may fit none of them well. A bank that refuses a loan unfairly can already break discrimination law, whether or not a computer helped.",
            "Critics read it as a gap. Existing laws were written before these tools, and people may not even know that AI was used. Then they can’t complain.",
            "Both readings are serious, and they come back in every country. This lesson won’t tell you which one is right. It will help you read what each government has done, so you can judge for yourself."
          ]
        },
        {
          h:"The tools in the box",
          body:[
            "Governments have a small set of tools. Most AI laws mix several of them.",
            {
              table:[
                ["Tool", "What it does", "Example from this unit"],
                ["**A ban**", "Forbids a use completely", "The EU bans predicting a person’s crimes from profiling alone (Lesson 5)"],
                ["**Duties by risk**", "The riskier the use, the more the maker or user must do: test, record, inform", "Strict duties for AI that decides about jobs or loans"],
                ["**Labels and openness**", "People must be told that AI was used, or that content was made by AI", "Labels on AI-made pictures"],
                ["**Rights for people**", "An explanation, a human review, a way to complain", "The EU court cases in Lesson 2"],
                ["**Liability**", "Who pays when harm happens", "The EU’s new product liability rules (Lesson 3)"],
                ["**Promotion and guidance**", "Money, skills and advice, with few or no penalties", "Australia’s plan"]
              ]
            },
            "The second tool is called [[risk-based-regulation|risk-based regulation]]. The last one is often called [[soft-law|soft law]]: guidance that people are expected to follow, with no fine if they don’t."
          ]
        },
        {
          h:"A world table, as of December 2026",
          body:[
            "Laws change often. Check the date of any table like this one before you rely on it.",
            {
              table:[
                ["Place", "Main rules", "State, as of December 2026"],
                [
                  "European Union",
                  "AI Act (2024): bans, duties by risk, rules for general-purpose models",
                  "Bans since February 2025. An amending law of 2026 moved most high-risk duties to December 2027 or August 2028"
                ],
                [
                  "South Korea",
                  "AI Basic Act: promotes the industry, with duties for [[tas-high-impact-ai|high-impact AI]]",
                  "In force since January 2026. Startups warned about the cost of complying"
                ],
                ["Japan", "AI Promotion Act (May 2025)", "Promotes research and use. It has no penalties"],
                [
                  "China",
                  "Binding rules for specific services, such as chatbots and recommendation feeds",
                  "Labels on AI-made content required since September 2025. A first clause on AI was added to the Cybersecurity Law in October 2025"
                ],
                [
                  "United States",
                  "No general federal AI law. Many state laws",
                  "A December 2025 executive order challenges state laws that the federal government sees as a burden. In 2026, Colorado replaced its 2024 AI law with a narrower one"
                ],
                ["Brazil", "An AI bill based on risk, like the EU’s", "Passed by the Senate in December 2024. Still before the Chamber of Deputies, which put off a vote until 2027"],
                ["Kenya", "National AI Strategy 2025–2030 and an AI Bill (2026)", "The bill was put before the Senate in 2026. It isn’t law yet"],
                ["Kazakhstan", "Law on Artificial Intelligence", "Signed in November 2025, the first AI law in Central Asia"],
                ["Australia", "National AI Plan (December 2025)", "No AI act. Existing laws and voluntary guidance"]
              ]
            },
            "In the United States, the federal government argues that one national rule is better than 50 state rules. A federal rule that overrides state laws is called [[tas-preemption|preemption]]. Several states and critics argue that the states should be free to protect their residents while Congress hasn’t acted. As of December 2026, Congress hasn’t passed a law that overrides the states.",
            "Talks between countries, at the UN and elsewhere, are another level. {{ai-governance}} covers them, with one well-known way to sort national approaches."
          ]
        },
        {
          h:"Five questions for any AI law",
          body:[
            "News reports often say only “Country X regulates AI.” That tells you almost nothing. Ask five questions.",
            {
              fig:"<svg viewBox='0 0 340 330'><rect class='d-gold' x='20' y='8' width='300' height='54' rx='8' stroke-width='2'/><text x='170' y='30' text-anchor='middle'>1 Who must act?</text><text class='s' x='170' y='48' text-anchor='middle'>makers, users, government offices?</text><rect class='d-lup' x='20' y='72' width='300' height='54' rx='8' stroke-width='2'/><text x='170' y='94' text-anchor='middle'>2 Which uses are covered?</text><text class='s' x='170' y='112' text-anchor='middle'>all AI, or only some uses?</text><rect class='d-sage' x='20' y='136' width='300' height='54' rx='8' stroke-width='2'/><text x='170' y='158' text-anchor='middle'>3 What exactly must they do?</text><text class='s' x='170' y='176' text-anchor='middle'>test, label, record, explain, stop?</text><rect class='d-rose' x='20' y='200' width='300' height='54' rx='8' stroke-width='2'/><text x='170' y='222' text-anchor='middle'>4 Who checks, and what happens?</text><text class='s' x='170' y='240' text-anchor='middle'>an office, a fine, a court?</text><rect class='d-panel' x='20' y='264' width='300' height='54' rx='8' stroke-width='2'/><text x='170' y='286' text-anchor='middle'>5 From when?</text><text class='s' x='170' y='304' text-anchor='middle'>passed, in force, or still a bill?</text></svg>",
              alt:"Five questions in a column. One, who must act: makers, users, government offices? Two, which uses are covered: all AI, or only some uses? Three, what exactly must they do: test, label, record, explain, stop? Four, who checks, and what happens: an office, a fine, a court? Five, from when: passed, in force, or still a bill?",
              cap:"A law without answers to 4 and 5 may change little in practice."
            },
            "Question 5 catches many mistakes. A bill isn’t a law. A law that has passed may not apply for years. And a strategy, such as Kenya’s, sets goals but usually creates no duties."
          ]
        },
        {
          h:"Your turn 1: read an extract",
          body:[
            {h:"Your turn 1"},
            "Here is a short extract from a law. It is made up for practice. Answer the five questions.",
            {
              ex:"**Article 4.** A company that uses an AI system to decide about loans, jobs or school places must: (a) test the system for unequal results between groups before first use and every year after that; (b) tell each person that AI was used in the decision; (c) keep the test results for five years.\n\n**Article 9.** The Digital Office may fine a company up to 2% of its yearly sales for breaking Article 4.\n\n**Article 12.** This law applies from January 1 of the second year after it is published.",
              label:"Practice text: a law extract"
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Question", "Answer from the extract"],
                ["1 Who?", "Companies that **use** such a system. Makers aren’t named"],
                ["2 Which uses?", "Decisions about loans, jobs and school places only"],
                ["3 What?", "Test for unequal results every year, tell people, keep results for five years"],
                ["4 Who checks?", "The Digital Office, with fines up to 2% of yearly sales"],
                ["5 When?", "Not at once: from January 1 of the second year after publication"]
              ]
            },
            "Now notice what is missing. The extract gives no right to an explanation or a human review. It doesn’t say which measure of “unequal results” counts, and Lesson 1 showed that the choice matters. A good reader finds the gaps as well as the rules."
          ]
        },
        {
          h:"Strict rules now, or wait and see?",
          body:[
            "Behind the table is a real disagreement. Here is the best case for each side, as its serious defenders put it.",
            {
              table:[
                ["“Clear, binding rules now”", "“Use existing laws, and add rules only for proven gaps”"],
                [
                  "“People are harmed today: wrong arrests, unfair refusals, fake images. Without rules, many have no remedy”",
                  "“Laws against discrimination, fraud and unsafe products already apply to AI. Use them first”"
                ],
                [
                  "“Clear rules give companies certainty, and trust helps people accept useful tools”",
                  "“The technology changes faster than laws. Detailed rules can lock in today’s tools and block better ones”"
                ],
                [
                  "“If a few large firms set the habits first, it is much harder to change them later”",
                  "“The cost of complying falls hardest on small firms and poorer countries, and helps the largest companies”"
                ]
              ]
            },
            "Both sides can point to Colorado. In 2026, before the main duties of its 2024 AI law began, the state replaced it with a narrower law. One side reads this as proof that detailed rules are hard to write well in advance. The other reads it as a retreat that leaves people with fewer protections and less remedy when they are harmed.",
            "What evidence could settle parts of this? The EU and South Korea now have AI laws, and Australia doesn’t. In a few years, researchers can compare them: how many new AI firms started, what complying cost, which harms were reported, and how fast they were fixed.",
            {key:"Before you praise or blame a country’s AI rules, ask what they really require, from whom, and from when."}
          ]
        },
        {
          h:"Your turn 2: a fair comparison",
          body:[
            {h:"Your turn 2"},
            "Choose two places from the table. Write four or five sentences that compare them, using at least two of the five questions. End with one piece of evidence that would show which approach works better. Don’t say which one you prefer."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"Japan and South Korea are neighbors with different laws. Japan’s AI Promotion Act of May 2025 encourages research and use, and it has no penalties. South Korea’s AI Basic Act also promotes the industry, but it adds duties for high-impact AI, and it has applied since January 2026. So the main difference is in question 3: what companies must do. A useful comparison in a few years would be the number of reported harms in each country, and how many AI startups were founded.",
              label:"Model comparison"
            },
            "The model uses dates, names the question where the two differ, and ends with something that could be counted. It doesn’t call either law weak or strong."
          ]
        },
        {
          h:"Where you’ll see this, and common misconceptions",
          body:[
            {
              list:[
                "**In the news:** “New AI law passed.” Is it in force, and from when?",
                "**At work:** a company that sells in several countries may follow the strictest rule everywhere, because one process is cheaper.",
                "**On a website or app:** a label such as “made with AI” may be there because a law requires it."
              ]
            },
            {
              table:[
                ["Misconception", "Closer to the truth"],
                ["“No AI law means no rules.”", "Laws on data, discrimination, consumers and products still apply"],
                ["“The EU AI Act applies in full since 2024.”", "It entered into force in 2024, and its parts apply step by step until 2028"],
                ["“A national AI strategy is a law.”", "A strategy sets goals. It usually creates no duties or fines"]
              ]
            },
            {terms:["risk-based-regulation", "soft-law", "tas-high-impact-ai", "tas-preemption"]}
          ]
        }
      ],
      try:[
        {
          id:"t7u6-l6-x1",
          after:0,
          type:"mcq",
          q:"What does Australia’s National AI Plan (December 2025) rely on to deal with harm from AI?",
          options:[
            {t:"A new AI act with fines for high-risk uses", why:"The plan set the idea of a new AI act aside."},
            {t:"Existing laws, plus voluntary guidance", ok:true, why:"Consumer, privacy and other laws already apply to AI, and the plan adds voluntary guidance."},
            {t:"A license that every AI company must buy each year", why:"The plan doesn’t create a license like this."},
            {t:"Rules written separately by each Australian state", why:"The plan is national and doesn’t leave AI rules to the states."}
          ]
        },
        {
          id:"t7u6-l6-x2",
          after:2,
          type:"match",
          q:"Match each place with its approach, as of December 2026.",
          pairs:[
            ["European Union", "Bans some uses and sets duties by risk, step by step until 2028", "The EU has the AI Act and an amendment to it from 2026."],
            ["Japan", "A law that promotes research and use, with no penalties", "Japan passed its AI Promotion Act in May 2025."],
            ["China", "Binding rules for specific services, and labels on AI content", "China has required labels on AI content since September 2025."],
            ["Australia", "No AI act: existing laws and voluntary guidance", "Australia set out this approach in its National AI Plan of December 2025."]
          ]
        },
        {
          id:"t7u6-l6-x3",
          after:1,
          type:"sort",
          q:"What kind of policy tool does each rule use?",
          buckets:["A ban", "Duties by risk", "Labels and openness", "Promotion and guidance"],
          items:[
            {t:"“No school may use AI to read students’ emotions.”", b:0, why:"The rule forbids this use completely."},
            {t:"“Systems used in hiring must be tested every year.”", b:1, why:"Hiring is a risky use of AI, so it gets an extra duty."},
            {t:"“Pictures made by AI must carry a visible mark.”", b:2, why:"With a visible mark, people know that AI made the picture."},
            {t:"“The ministry will fund AI courses for teachers.”", b:3, why:"The ministry supports the use of AI here, and nobody has a duty or gets a penalty."},
            {t:"“A chatbot must say that it isn’t a person.”", b:2, why:"With this rule, people learn that they’re talking to a machine."},
            {t:"“Medical AI needs a safety review before sale.”", b:1, why:"Medicine is a high-risk area, so the duty is stricter there."}
          ]
        },
        {
          id:"t7u6-l6-x4",
          after:2,
          type:"order",
          q:"Put these steps of the EU AI Act in order.",
          items:[
            {t:"The AI Act enters into force", why:"The AI Act entered into force in August 2024."},
            {t:"Its bans on some uses start to apply", why:"The bans came first and have applied since February 2025."},
            {t:"Duties for makers of general-purpose models start", why:"These duties started in August 2025."},
            {t:"Most duties for high-risk uses, such as hiring, apply", why:"Since the 2026 amendment, the date for these duties is December 2027."},
            {t:"Duties for high-risk AI inside products apply", why:"The duties for AI inside products come last, in August 2028."}
          ]
        },
        {
          id:"t7u6-l6-x5",
          after:3,
          type:"spot",
          q:"This is from a company newsletter in December 2026. Tap the sentences that are wrong or too vague to be useful.",
          ask:"wrong or too vague",
          parts:[
            {t:"South Korea’s AI Basic Act has applied since January 2026.", flag:false, why:"The act has applied since January 2026, and the sentence says so clearly."},
            " ",
            {t:"The United States passed a federal AI law in 2025.", flag:true, why:"There’s no general federal AI law. In 2025 there was an executive order, but Congress didn’t pass it as a law."},
            " ",
            {t:"Kenya has an AI strategy for 2025 to 2030.", flag:false, why:"Kenya’s strategy does cover 2025 to 2030. A strategy sets goals."},
            " ",
            {t:"Brazil regulates AI now.", flag:true, why:"The sentence is too vague, and it’s wrong for now. The bill is still before the Chamber of Deputies."},
            " ",
            {t:"Europe’s rules are fully in force.", flag:true, why:"Most of the high-risk duties apply only from December 2027 or August 2028."}
          ]
        },
        {
          id:"t7u6-l6-x6",
          after:6,
          type:"mcq",
          q:"Which finding would most support the side that says “use existing laws first”?",
          options:[
            {
              t:"Most AI harms in one country were settled under existing laws",
              ok:true,
              why:"This finding suggests that existing laws can deal with the harms."
            },
            {t:"Many people say in a national survey that they are worried about AI and want more rules", why:"The survey tells you what people think, but not which laws work."},
            {t:"A new AI law was passed with a large majority", why:"The vote shows that many politicians supported the law, not that it works."},
            {t:"Large AI companies wrote long reports about their own safety", why:"When a company reports on itself, that isn’t independent evidence."}
          ]
        },
        {
          id:"t7u6-l6-x7",
          type:"explain",
          q:"A friend says, “Australia has no AI law, so AI there is completely unregulated.” Explain what is wrong with this, and what you would check.",
          size:"4–6 sentences",
          model:"It’s true that Australia has no AI act as of December 2026. But laws on privacy, consumers, discrimination and safety still apply when AI is used. A bank that refuses loans unfairly can break those laws with or without AI. Whether those laws are enough is a real debate, and people disagree. I would check which existing laws have been used in AI cases there, and what the government’s guidance asks companies to do.",
          points:[
            "Accepts that there is no AI act",
            "Names at least one kind of existing law that still applies",
            "Says that whether it is enough is debated",
            "Suggests something specific to check"
          ]
        }
      ],
      apply:{
        intro:"Look at the rules where you live, or in a country you care about. Use official pages or reliable news, and write the date you read them.",
        tasks:[
          {
            t:"Your country in one row",
            how:[
              "Search for the country’s name with “AI law”, “AI bill” and “AI strategy”.",
              "Find the main document and its date. Is it a law in force, a law that applies later, a bill, or a strategy?",
              "Answer the five questions as well as you can. Write “not found” where you can’t.",
              "Add one row for your country to the world table in this lesson.",
              "Write one question you would ask a lawmaker about it."
            ],
            write:"Country… Main document and date… In force, later, bill or strategy?… The five answers… My question…"
          }
        ],
        proof:"One table row with a dated document, five answers or “not found”, and one question."
      },
      read:[
        {
          book:"ospol",
          where:"Chapter 1, Section 1.2 “Public Policy, Public Interest, and Power”",
          note:"How governments choose policies, and whose interests shape them."
        },
        {
          book:"govai",
          where:"Executive summary and the seven recommendations",
          note:"A UN advisory body’s view of what governments should do together."
        },
        {
          book:"alstonhr",
          where:"Chapter 13, section A.2 “Towards Regulation”",
          note:"How states move from voluntary codes to binding rules for companies, in human rights generally."
        }
      ],
      sources:[
        {
          t:"MinterEllison (December 2025), Australia introduces a National AI Plan: four things leaders need to know",
          url:"https://www.minterellison.com/insights/2025/12/australia-introduces-a-national-ai-plan-four-things-leaders-need-to-know"
        },
        {
          t:"Scimex (December 2025), Expert reaction: National AI plan shifts away from mandatory guardrails",
          url:"https://www.scimex.org/newsfeed/expert-reaction-national-ai-plan-shifts-away-from-mandatory-guardrails"
        },
        {t:"Regulation (EU) 2026/1744 (Digital Omnibus on AI)", url:"https://eur-lex.europa.eu/eli/reg/2026/1744/oj"},
        {
          t:"Cooley (January 27, 2026), South Korea’s AI Basic Act: overview and key takeaways",
          url:"https://www.cooley.com/news/insight/2026/2026-01-27-south-koreas-ai-basic-act-overview-and-key-takeaways"
        },
        {
          t:"Caixin (October 29, 2025), China amends Cybersecurity Law to add first-ever AI clause",
          url:"https://www.caixinglobal.com/2025-10-29/china-amends-cybersecurity-law-to-add-first-ever-ai-clause-102376988.html"
        },
        {
          t:"The Astana Times (November 2025), Kazakhstan adopts Central Asia’s first AI law",
          url:"https://astanatimes.com/2025/11/kazakhstan-adopts-central-asias-first-ai-law/"
        },
        {
          t:"EY (June 17, 2026), Kenya publishes Artificial Intelligence Bill, 2026",
          url:"https://www.ey.com/en_gl/technical/tax-alerts/kenya-publishes-artificial-intelligence-bill-2026-proposing-a-formal-framework-for-ai-governance"
        },
        {
          t:"Brasil de Fato (December 21, 2026, in Portuguese), Câmara adia votação de marco regulatório da inteligência artificial para 2027",
          url:"https://www.brasildefato.com.br/2026/12/21/sob-pressao-de-setores-empresariais-camara-adia-votacao-de-marco-regulatorio-da-inteligencia-artificial-para-2027/"
        },
        {
          t:"Parliament of Kenya, The Senate (2026), Bill Digest: The Artificial Intelligence Bill (Senate Bills No. 4 of 2026)",
          url:"https://www.parliament.go.ke/sites/default/files/2026-04/Bill%20Digest%20-%20The%20Artificial%20Intelligence%20Bill,%20No.4%20of%202026.pdf"
        },
        {
          t:"Tech Times (July 1, 2026), Colorado AI law reset: discrimination duty dropped, disclosure takes its place",
          url:"https://www.techtimes.com/articles/319420/20260701/colorado-ai-law-reset-discrimination-duty-dropped-disclosure-takes-its-place.htm"
        }
      ]
    },
    {
      id:"t7u6-l7",
      title:"Writing an AI policy for a school or workplace",
      minutes:70,
      hook:{
        q:"In January 2023, New York City’s public schools blocked ChatGPT on school devices and networks. What had happened by May 2023?",
        options:[
          "The ban was extended to students’ own phones",
          "The schools lifted the ban",
          "A court ordered the schools to lift it",
          "The state banned AI in all its schools"
        ],
        answer:1,
        reveal:"**The schools lifted the ban.** Their chancellor wrote that the first fear had “overlooked the potential” of AI. A rule made in a hurry was replaced four months later. In 2025, South Korea made a change in the opposite direction. This lesson shows how to write an AI policy that people can understand, check and change calmly. At the end, you’ll audit a scholarship system and write its rules: the project of this unit."
      },
      goals:[
        "Decide who should help write an AI policy, and why",
        "Write rules with a clear verb, a limit and a reason",
        "Build fairness checks, explanations and complaints into a policy",
        "Audit a selection system with numbers, and turn the findings into rules"
      ],
      learn:[
        {
          h:"Two quick changes",
          body:[
            {
              lead:"In January 2023, New York City’s public schools blocked ChatGPT on their devices and networks. In May 2023, they lifted the ban."
            },
            "South Korea took the opposite first step. In 2025, it brought AI-based digital textbooks into many school classes. In August 2025, after a long political dispute, the National Assembly passed a bill that turned them into optional “educational materials.” Reports said that this left schools and the companies that made the books without funding for them.",
            "Each decision had serious supporters. In New York, they wanted to protect learning and honest work. In South Korea, they wanted to prepare students for a world with AI and to give each student lessons at the right level. Critics in both places said that the decision came too fast.",
            "You don’t have to decide who was right. Notice what both stories teach a policy writer: a rule about AI will meet surprises. A good policy says how it will be tried, checked and changed."
          ]
        },
        {
          h:"From reader to writer",
          body:[
            "{{reading-an-ai-policy}} gives six questions for **reading** an [[ai-policy|AI policy]]: tools, information, tasks, checks, records, and who to ask. A writer must answer them, and this unit adds more. Here are ten parts of a policy, with the lesson where you met each idea.",
            {
              table:[
                ["Part", "The question it answers", "From"],
                ["1 Purpose", "Why do we have this policy?", "This lesson"],
                ["2 Tools", "Which tools are approved, and who approves new ones?", "Reading a policy"],
                ["3 Uses", "What is allowed, limited, or never allowed?", "Lessons 5, 6"],
                ["4 Information", "What must never go into a tool?", "Reading a policy"],
                ["5 Human check", "Who checks results before they matter?", "Lesson 3"],
                ["6 Fairness", "Which measure, for which groups, how often?", "Lesson 1"],
                ["7 Explanation and complaint", "What does an affected person learn, and how can they ask for a review?", "Lesson 2"],
                ["8 Creators’ work", "Whose work may we feed into tools, and how do we credit it?", "Lesson 4"],
                ["9 Responsibility", "Who answers when something goes wrong?", "Lesson 3"],
                ["10 Review", "When will we look again, and with whom?", "This lesson"]
              ]
            },
            "A use that a policy forbids completely is a [[tas-red-line|red line]]. Most policies have a few, for example: “No AI tool may decide alone about a grade, a hiring or a punishment.”",
            "For bigger decisions, many organizations add an [[tas-impact-assessment|impact assessment]] before a tool is used: a written check of who could be harmed, how, and what will prevent it."
          ]
        },
        {
          h:"Who should help write it?",
          body:[
            "A policy written by one office for everyone else may miss what the people affected know. Two real cases show other ways.",
            "In 2023, film and TV writers in the United States went on strike, partly over AI. Their union, the Writers Guild of America, reached an agreement with the studios in September 2023. According to the union’s summary, AI-made material doesn’t count as a writer’s work, a writer may choose to use AI if the company agrees, and a company can’t require a writer to use it. The company must also tell writers when material it gives them was made by AI.",
            "In September 2023, UNESCO published the first global guidance on generative AI in education. It asked governments to set rules, and it recommended 13 as the minimum age for using such tools in class.",
            "So who should take part? At least the people who will use the tool, the people it decides about, someone who handles complaints, and someone who knows the data law where you are. In a school, that means students and parents, too. Unit 1, Lesson 4, showed why the people who use a design should help to make it."
          ]
        },
        {
          h:"Writing a rule that works",
          body:[
            "A rule that nobody can check is a wish. A working rule has four things: **who** must act, **what** they do, a **limit**, and a short **reason**. Use the small verbs exactly: **must** is a rule, **should** is strong advice, and **may** gives permission.",
            {
              table:[
                ["Weak", "Better"],
                [
                  "“Use AI responsibly.”",
                  "“Staff may use approved tools to draft public texts. A person must check each text before it is sent, because tools can produce errors.”"
                ],
                [
                  "“Be careful with sensitive data.”",
                  "“Students’ names, grades and health details must never be entered into a tool that the school hasn’t approved.”"
                ],
                [
                  "“AI won’t make important decisions.”",
                  "“No AI tool may decide alone about grades, hiring or discipline. A named person decides, and the person affected may ask for a review within 30 days.”"
                ],
                [
                  "“This policy will be reviewed regularly.”",
                  "“The principal will review this policy with staff and student representatives by June 30 each year.”"
                ]
              ]
            },
            "The better rules are longer, and they are easier to follow. Each one tells a tired reader exactly what to do."
          ]
        },
        {
          h:"Your turn 1: repair three rules",
          body:[
            {h:"Your turn 1"},
            "Here are three rules from a workplace policy. They are made up for practice. Rewrite each one so that it has who, what, a limit and a reason.",
            {
              ol:[
                "“AI should be used carefully.”",
                "“Managers can use AI to check job applications if they want.”",
                "“Complaints will be handled appropriately.”"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ex:"1. “Staff may use the approved assistant for drafts and summaries. Each result must be checked by the person who sends it, because the assistant can be wrong.”\n2. “Managers may use the approved tool to sort applications by the job’s written requirements only. A person must read every application that the tool places last. The tool must be checked for different results by group every six months.”\n3. “Anyone affected by a decision made with AI may complain to the HR office. The office will answer in writing within 15 working days, and a person who wasn’t involved will look at the case again.”",
              label:"Model rules"
            },
            "Your versions can be different. Check that each one has a verb you could obey, a number or a name, and a reason. Rule 2 shows how Lesson 1 becomes a policy: it names a check and how often."
          ]
        },
        {
          h:"The unit project: audit, then write the rules",
          body:[
            "**Imagine** a foundation that gives 60 scholarships a year. This year, an AI tool ranked 300 applicants, and the top 60 were chosen. Later, a panel read every application without seeing the ranking, and marked the strong ones.",
            {
              table:[
                ["", "Other applicants", "First in their family to go to university"],
                ["Applied", "200", "100"],
                ["Chosen by the tool", "50", "10"],
                ["Strong, according to the panel", "80", "40"],
                ["Chosen **and** strong", "40", "8"]
              ]
            },
            "You also know four more things.",
            {
              list:[
                "The tool gives points for unpaid internships.",
                "Every refused student received the same letter: “You did not meet our criteria.”",
                "The company that sells the tool says, “Our tool is equally accurate for every group.”",
                "The contract says that the company isn’t responsible for the foundation’s decisions."
              ]
            },
            "Do the audit in five steps. First, calculate the selection rate, the chance for strong candidates and the hit rate for each group. Second, say which numbers worry you, and name a likely cause. Third, judge the letter. Fourth, map who is responsible. Fifth, write five rules for the foundation’s AI policy.",
            {
              lab:"write",
              tool:"draft",
              task:"t7u6-l7-project",
              words:[220, 450],
              textLabel:"The case",
              t:"Unit project: audit a scholarship system and write its rules",
              prompt:"Write a short audit of the scholarship tool (numbers, a likely cause, the letter, responsibility) and then five rules for the foundation’s AI policy.",
              text:"**Practice case: the scholarship foundation**\n\n- 60 scholarships, 300 applicants, ranked by an AI tool.\n- Other applicants: 200 applied, 50 chosen, 80 strong, 40 chosen and strong.\n- First in their family: 100 applied, 10 chosen, 40 strong, 8 chosen and strong.\n- The tool gives points for unpaid internships.\n- Refusal letter: “You did not meet our criteria.”\n- The company: “Our tool is equally accurate for every group.”\n- The contract: the company isn’t responsible for decisions.\n\n**Your audit:** the three numbers for each group, what worries you, a likely cause, the letter, who is responsible.\n\n**Your five rules:** who, what, a limit and a reason in each.",
              rubric:[
                "I calculated all six numbers correctly",
                "I said which claim the company’s number supports, and what it leaves out",
                "I named a likely cause, and I didn’t claim that it is proven",
                "I said what the refusal letter is missing",
                "I said who is responsible, and didn’t leave it all to the company or to the staff",
                "Each rule has who, what, a limit and a reason",
                "At least one rule sets a fairness check with a measure and a date",
                "At least one rule gives refused students an explanation and a review",
                "A tired reader could follow every rule"
              ]
            }
          ]
        },
        {
          h:"Check the project",
          body:[
            {
              table:[
                ["Measure", "Other applicants", "First in family"],
                ["Selection rate", "50 ÷ 200 = 25%", "10 ÷ 100 = **10%**"],
                ["Chance for strong candidates", "40 ÷ 80 = 50%", "8 ÷ 40 = **20%**"],
                ["Hit rate", "40 ÷ 50 = 80%", "8 ÷ 10 = **80%**"]
              ]
            },
            "The company’s claim matches the hit rate, and it is true. It leaves out that only 8 of 40 strong first-in-family students were chosen.",
            "There is a difference from Lesson 1. Here, both groups have the same share of strong applicants: 40%. So equal shares and equal chances ask for the same plan: 40 places and 20 places. When groups differ, as in Lesson 1, the two goals ask for different numbers.",
            {
              ex:"**Audit.** The tool chose 25% of other applicants and 10% of first-in-family applicants. Among strong applicants, it chose 50% and 20%. Its hit rate was 80% for both, so the company’s claim is true but incomplete. A likely cause is the points for unpaid internships, which many families can’t afford. We haven’t proved this yet. The refusal letter gives no reason and no next step. The contract leaves responsibility with the foundation, and the foundation chose the tool and its rules.\n\n**Rules.**\n1. The tool may rank applications. The final choice must be made by two named people on the panel.\n2. Points for unpaid internships must be removed before next year’s round, because they measure money as much as effort.\n3. Each year by March 1, the panel must compare the chance for strong candidates in each group and publish the result.\n4. Every refused student must receive the main reason, their points, and a way to ask for a review by a person within 30 days.\n5. The board will review this policy with two former scholarship students by June 30 each year.",
              label:"Model project"
            }
          ]
        },
        {
          h:"Where you’ll see this, and common misconceptions",
          body:[
            {
              list:[
                "**At work or school:** ask whether there is an AI policy, when it was last reviewed, and who wrote it.",
                "**In a union or staff meeting:** AI rules can be part of an agreement, as the film and TV writers showed.",
                "**When you choose a school or a job:** a clear policy tells you how decisions about you will be made."
              ]
            },
            {
              table:[
                ["Misconception", "Closer to the truth"],
                ["“A ban is the safest policy.”", "A ban is a choice with costs, too. New York lifted its ban after four months"],
                ["“A good policy covers everything.”", "It covers the main risks, and it says who to ask about the rest"],
                ["“Once it’s written, the work is done.”", "A review date, with the people affected, keeps it useful"]
              ]
            },
            {key:"A good AI policy says who decides, who checks, what a person can ask for, and when everyone will look again."},
            {terms:["ai-policy", "tas-red-line", "tas-impact-assessment"]}
          ]
        }
      ],
      try:[
        {
          id:"t7u6-l7-x1",
          after:0,
          type:"mcq",
          q:"What do the stories from New York (2023) and South Korea (2025) have in common?",
          options:[
            {t:"Both governments banned AI in all their schools", why:"South Korea had brought in AI textbooks, so it didn’t ban AI."},
            {t:"Courts forced both school systems to change their plans", why:"No court was involved. The changes came from the school system in New York and from the National Assembly in South Korea."},
            {t:"Teachers in both places refused to use any computers", why:"Neither story says that teachers refused to use computers."},
            {t:"A first decision about AI in schools was soon reversed", ok:true, why:"New York changed its ban, and South Korea changed its plan for AI textbooks."}
          ]
        },
        {
          id:"t7u6-l7-x2",
          after:1,
          type:"sort",
          q:"Which part of an AI policy is each sentence?",
          buckets:["Uses", "Human check", "Fairness", "Review"],
          items:[
            {t:"“AI may not be used to read employees’ private messages.”", b:0, why:"The sentence names a use that’s never allowed, so it’s a red line."},
            {t:"“A teacher must read every essay that a tool marks as copied.”", b:1, why:"A person checks the essay before the tool’s result has any effect on the student."},
            {t:"“Each term, we compare how often each group is flagged.”", b:2, why:"The sentence says what the school measures for each group, and how often."},
            {t:"“The policy will be reviewed with students by June 30.”", b:3, why:"The sentence sets a date and says who takes part."},
            {t:"“Tools may draft replies to routine questions.”", b:0, why:"The sentence names something that tools are allowed to do."},
            {t:"“We publish the share of applicants chosen from each region.”", b:2, why:"The share of applicants chosen from each region is a selection rate by group."}
          ]
        },
        {
          id:"t7u6-l7-x3",
          after:6,
          type:"number",
          q:"In the scholarship project, what was the selection rate of first-in-family applicants?",
          answer:10,
          tol:0.5,
          unit:"%",
          why:"Divide the students who were chosen by those who applied: 10 ÷ 100 = **10%**.",
          wrongs:[
            {v:20, tol:0.5, why:"You divided 8 by 40, and that’s the chance for strong candidates."},
            {v:80, tol:0.5, why:"You divided 8 by 10, and that’s the hit rate."},
            {v:25, tol:0.5, why:"25% is the rate for the other applicants."}
          ],
          hint2:"Use the chosen and the applied rows."
        },
        {
          id:"t7u6-l7-x4",
          after:7,
          type:"mcq",
          q:"Why do equal shares and equal chances ask for the same plan in the scholarship project, but not in Lesson 1?",
          options:[
            {t:"Because this project has more scholarships", why:"You could have more or fewer places, and it wouldn’t explain the difference between the two lessons."},
            {t:"Because this panel was stricter than the teachers", why:"A stricter panel changes both groups. Look at the shares instead."},
            {t:"Because both groups here have 40% strong applicants", ok:true, why:"When both groups have the same share of strong applicants, the two goals ask for the same plan."},
            {t:"Because a hit rate of 80% in both groups removes every problem", why:"The hit rate was equal, but there was still a large gap in the chances."}
          ]
        },
        {
          id:"t7u6-l7-x5",
          after:3,
          type:"spot",
          q:"This is part of a school’s draft AI policy. Tap the sentences that a reader couldn’t check or follow.",
          ask:"can’t be checked or followed",
          parts:[
            {t:"Students may use the approved assistant to plan essays.", flag:false, why:"The sentence says clearly who may use which tool, and for which task."},
            " ",
            {t:"AI must be used in an appropriate way.", flag:true, why:"Nobody says what “appropriate” means here, so a reader can’t check it."},
            " ",
            {t:"Teachers must tell the class which tasks allow AI, in writing, before each task.", flag:false, why:"The sentence says clearly who has to do what, and when."},
            " ",
            {t:"The school takes fairness very seriously.", flag:true, why:"The school names a value, but there’s no measure, no group and no date to check."},
            " ",
            {t:"Concerns can be raised with the relevant people.", flag:true, why:"The reader doesn’t learn who these people are, how to contact them or by when."},
            " ",
            {t:"This policy will be reviewed with student representatives by June 30.", flag:false, why:"The sentence gives a date and says who takes part in the review."}
          ]
        },
        {
          id:"t7u6-l7-x6",
          after:2,
          type:"match",
          q:"Who would most likely add each point to a school’s AI policy?",
          pairs:[
            ["Students", "“Tell us before each task whether AI is allowed.”", "Students have to follow the rule, so they need to know it before they start."],
            ["The data protection officer", "“No names or health details in tools we haven’t approved.”", "The data protection officer knows the data law."],
            ["Parents of younger children", "“Follow an age limit for using AI tools in class.”", "Parents of younger children think about age, and UNESCO suggested 13 as a minimum."],
            ["The person who handles complaints", "“Give every student a way to ask for a review.”", "This person sees what happens when a decision is wrong."]
          ]
        },
        {
          id:"t7u6-l7-x7",
          type:"explain",
          q:"At a meeting, a colleague says, “Let’s just ban AI here. Then we don’t need a policy.” Answer politely. You may be for or against a ban.",
          size:"4–6 sentences",
          model:"A ban can be a reasonable choice, and some places have chosen it for a time. But a ban is a policy too, so it still needs answers. Which tools does it cover? What happens to someone who breaks it? Who checks, and when will we look at it again? New York City’s schools banned one AI tool in January 2023 and lifted the ban in May, so a review date would help us whatever we decide.",
          points:[
            "Treats a ban as a serious option",
            "Says that a ban still needs scope, checks and a review",
            "Uses one fact or example",
            "Stays polite and doesn’t mock the colleague"
          ]
        }
      ],
      apply:{
        intro:"Finish the unit project, and then use the same skills where you study or work.",
        tasks:[
          {
            t:"Finish the scholarship project",
            how:[
              "Use the Writing Lab above, or paper.",
              "Read your rules as a refused student, and then as the foundation’s busy director.",
              "Change one thing for each of them, if you can do it without losing your main point.",
              "Check it against the list in the lab."
            ],
            write:"What I changed for the student… What I changed for the director… The part I’m still unsure about…"
          },
          {
            t:"Five rules for a place you know",
            how:[
              "Choose a school, a club or a workplace. Use roles, not names.",
              "Write five rules, using at least four of the ten parts of a policy.",
              "Give each rule a who, a what, a limit and a reason.",
              "Add a review date and say who will take part."
            ],
            write:"The place… Rule 1… Rule 2… Rule 3… Rule 4… Rule 5… Review…"
          }
        ],
        proof:"An audit with six correct numbers, and five rules that a tired reader could follow."
      },
      read:[
        {
          book:"camai",
          where:"Chapter 13, “Artificial Intelligence and Education”",
          note:"The legal and ethical questions behind AI rules in schools."
        },
        {
          book:"soc",
          where:"Chapter 6, Section 6.3 “Formal Organizations”",
          note:"How organizations make rules, and why rules can drift from their purpose."
        },
        {
          book:"ofis",
          where:"Section 12.3 “Ethics of Artificial Intelligence Development and Machine Learning”",
          note:"A short part on responsible use in organizations."
        }
      ],
      sources:[
        {
          t:"NBC News (May 2023), New York City public schools remove ChatGPT ban",
          url:"https://www.nbcnews.com/tech/chatgpt-ban-dropped-new-york-city-public-schools-rcna85089"
        },
        {
          t:"Education Week (May 2023), New York City does about-face on ChatGPT in schools",
          url:"https://www.edweek.org/technology/new-york-city-does-about-face-on-chatgpt-in-schools/2023/05"
        },
        {
          t:"The Korea Times (August 4, 2025), National Assembly passes bill to switch AI-driven textbooks into education materials",
          url:"https://www.koreatimes.co.kr/southkorea/society/20250804/national-assembly-passes-bill-to-switch-ai-driven-textbooks-into-education-materials"
        },
        {
          t:"The Star / Asia News Network (August 4, 2025), South Korea pulls plug on AI textbooks, leaving schools, companies without funding for them",
          url:"https://www.thestar.com.my/aseanplus/aseanplus-news/2025/08/04/south-korea-pulls-plug-on-ai-textbooks-leaving-schools-companies-without-funding-for-them"
        },
        {
          t:"Writers Guild of America (2023), Summary of the 2023 WGA MBA, and “Know Your Rights: Artificial Intelligence”",
          url:"https://www.wga.org/contracts/know-your-rights/artificial-intelligence"
        },
        {
          t:"UN News (September 2023), UNESCO calls for regulations on AI use in schools",
          url:"https://news.un.org/en/story/2023/09/1140477"
        }
      ]
    }
  ],
  checkpoint:["t7u6-q02", "t7u6-q05", "t7u6-q09", "t7u6-q11", "t7u6-q15", "t7u6-q17", "t7u6-q22", "t7u6-q24", "t7u6-q26", "t7u6-q30", "t7u6-q34", "t7u6-q41"],
  cpBank:[
    {
      id:"t7u6-cp01",
      lesson:"t7u6-l1",
      level:1,
      q:"A library lends 30 laptops for a term. 120 adults and 80 students asked for one. 18 adults and 12 students got one. What are the selection rates?",
      options:[
        {t:"Adults 18%, students 12%", why:"18 and 12 are the numbers of laptops. Divide each one by the number of people who asked."},
        {t:"Adults 15%, students 15%", ok:true, why:"18 ÷ 120 and 12 ÷ 80 are both 15%."},
        {t:"Adults 60%, students 40%", why:"You worked out each group’s share of the laptops. Compare the laptops with the applicants in that group."},
        {t:"Adults 15%, students 12%", why:"12 is the number of students who got a laptop, not a rate. 12 ÷ 80 is 15%."}
      ]
    },
    {
      id:"t7u6-cp02",
      lesson:"t7u6-l3",
      level:1,
      q:"A hotel’s booking chatbot promises a guest a free night by mistake. The question is now who must pay for it by law. Which word describes this question?",
      options:[
        {t:"Cause", why:"If you ask about the cause, you want to know what led to the mistake."},
        {t:"Prevention", why:"If you ask about prevention, you want to know what must change next time."},
        {t:"Blame", why:"If you ask about blame, you want to know who acted wrongly. The law may give a different answer."},
        {t:"Liability", ok:true, why:"Liability is a legal duty to pay for harm or to answer for it."}
      ]
    },
    {
      id:"t7u6-cp03",
      lesson:"t7u6-l6",
      level:1,
      q:"A minister announces, “Next year, parliament will vote on our AI proposal.” What is the proposal now?",
      options:[
        {t:"A law in force", why:"Parliament hasn’t voted on the proposal yet."},
        {t:"A court ruling", why:"Courts don’t write proposals for parliament."},
        {t:"A bill", ok:true, why:"A bill becomes a law only after parliament has passed it."},
        {t:"A treaty", why:"A treaty is an agreement between states."}
      ]
    },
    {
      id:"t7u6-cp04",
      lesson:"t7u6-l2",
      level:2,
      q:"An apartment rental agency writes to a refused tenant, “Our model weighed 37 factors. Your result: declined.” Which added sentence would be a useful “what if” explanation?",
      options:[
        {t:"“With a guarantor, the answer would have been yes.”", ok:true, why:"The tenant learns which change would have led to another answer."},
        {t:"“Our model is reviewed by outside experts each year.”", why:"The experts’ review may help you to trust the model, but it doesn’t explain this decision."},
        {t:"“Many applicants receive the same result from us.”", why:"The tenant is compared with other people but doesn’t learn the reason or what to change."},
        {t:"“The 37 factors are protected as a trade secret.”", why:"The agency still has a duty to explain, even if it has a trade secret."}
      ]
    },
    {
      id:"t7u6-cp05",
      lesson:"t7u6-l4",
      level:2,
      q:"A photographer asks an image tool for a picture “in the style of” her name. The tool produces a picture almost identical to one of her photos. Which moment is this, and what is the word for it?",
      options:[
        {t:"Collecting; text and data mining", why:"Collecting is about how the company gets its copies. The photographer’s problem is the picture that came out."},
        {t:"Training; fair use", why:"Fair use is a legal test in the US, and the problem here is the picture that came out."},
        {t:"Producing; memorization", ok:true, why:"A near-copy of her photo came out, so the model has probably memorized it."},
        {t:"Producing; preemption", why:"Preemption is about which level of government makes the rules."}
      ]
    },
    {
      id:"t7u6-cp06",
      lesson:"t7u6-l5",
      level:2,
      q:"A police force says that its new software “identified” a burglar. A reporter wants to describe this carefully. Which sentence is best?",
      options:[
        {t:"“The software proved who did the burglary.”", why:"The software only gave a search result, and that isn’t proof."},
        {t:"“A search suggested a name for police to check.”", ok:true, why:"The sentence treats the result as a lead that police still have to check."},
        {t:"“The suspect was arrested by a computer.”", why:"People decide on arrests, not computers."},
        {t:"“The burglar was found without any people taking part.”", why:"People ran the search and decided what to do with the result."}
      ]
    },
    {
      id:"t7u6-cp07",
      lesson:"t7u6-l7",
      level:2,
      q:"A school’s AI policy says, “Each term, we check that the tool flags the same share of students in every class.” Which meaning of fair does this check follow?",
      options:[
        {t:"Same chance if you qualify", why:"For this meaning, the school would look only at the students who really copied."},
        {t:"More for those with less", why:"For this meaning, the school would give extra help to some groups."},
        {t:"Same rules", why:"For this meaning, the school would compare single cases, not shares of groups."},
        {t:"Same share", ok:true, why:"The school compares the share of flagged students in each class."}
      ]
    },
    {
      id:"t7u6-cp08",
      lesson:"t7u6-l6",
      level:2,
      q:"A draft law says that companies must “tell each person that AI was used” in a decision about them. A citizens’ group says this isn’t enough. What would it most likely ask to add?",
      options:[
        {t:"The main reason, and a way to ask for a review", ok:true, why:"If you know only that AI was used, you still don’t know why you got this answer or what to do next."},
        {t:"A visible label on every picture that AI has made", why:"Labels on pictures are useful, but they don’t help a person who was refused something."},
        {t:"A ban on all scoring of people by any organization", why:"The group wants a better explanation, not a total ban."},
        {t:"A rule that only very large companies must follow", why:"If only very large companies had to follow the rule, it would protect fewer people."}
      ]
    },
    {
      id:"t7u6-cp09",
      lesson:"t7u6-l3",
      level:3,
      q:"A clinic buys an AI tool that suggests doses. The contract says the seller “is not responsible for any clinical decision.” Nurses rarely have time to check the suggestions. What should the clinic’s policy do first?",
      options:[
        {t:"Nothing, because the seller has taken no responsibility", why:"The clinic still chose the tool, and it plans the nurses’ work."},
        {t:"Let the tool decide alone, to save the nurses’ time", why:"The nurses’ check is the only one there is, and this would remove it."},
        {t:"Give staff time to check, and name who answers for errors", ok:true, why:"Without enough time and a clear rule, the nurse would become the crumple zone and take the blame."},
        {t:"Ask patients to sign that they accept all risks", why:"Patients know the least about the tool and have the least control over it."}
      ]
    },
    {
      id:"t7u6-cp10",
      lesson:"t7u6-l5",
      level:3,
      q:"Two cities buy the same crime-mapping tool. City A publishes its results each year and lets researchers compare them with other areas. City B publishes nothing. Five years later, people argue about whether the tool worked. Where can the argument be settled better?",
      options:[
        {t:"City B, because fewer numbers lead to fewer disagreements", why:"With fewer numbers, people still can’t find out whether the tool worked."},
        {t:"Both equally, because they use exactly the same tool", why:"The same tool can work differently in two different places."},
        {t:"Neither, because no tool of this kind can ever be studied", why:"Researchers have studied tools like this, and the results were mixed."},
        {t:"City A, because there is evidence that others can check", ok:true, why:"City A publishes results that others can compare, so both sides can test what they claim."}
      ]
    },
    {
      id:"t7u6-cp11",
      lesson:"t7u6-l4",
      level:3,
      q:"Country P allows text and data mining unless the owner has reserved the right. In Country Q, judges decide case by case. A small company wants to know before training whether it may use a set of public web pages. Where is the answer more certain?",
      options:[
        {t:"In P, if the company respects owners’ machine-readable reservations", ok:true, why:"In P, the rule is clear before the company starts. In Q, it gets an answer only after a court case."},
        {t:"In Q, because judges in such cases usually decide in favor of developers", why:"When judges decide case by case, nobody can know the result in advance."},
        {t:"In both, because both countries allow all training", why:"P allows training with exceptions, and Q hasn’t decided."},
        {t:"In neither, because training is banned in both countries", why:"Neither country has a rule that bans training."}
      ]
    },
    {
      id:"t7u6-cp12",
      lesson:"t7u6-l7",
      level:3,
      q:"A company’s AI policy has 40 rules on 15 pages. Staff say they have never read it. What is the best first change?",
      options:[
        {t:"Add ten more rules, so that every possible case is covered", why:"If the policy gets even longer, even fewer people will read it."},
        {t:"Put the main rules on one page, each with who, what and a limit", ok:true, why:"People can follow rules if they can find them and check them."},
        {t:"Remove the review date, so that the rules never change", why:"The policy needs a review date to stay useful."},
        {t:"Rewrite every rule in formal legal language for the lawyers", why:"The staff have to follow the policy, and most of them aren’t lawyers."}
      ]
    }
  ],
  codex:[
    {
      id:"tas-fairness-measures",
      title:"Fairness measures",
      aka:["selection rate", "equal opportunity", "hit rate", "demographic parity", "predictive parity", "impossibility result"],
      tags:["fairness", "ai", "statistics"],
      summary:"Three numbers that answer three different questions about a selection, and why they can’t always agree.",
      levels:{
        starter:[
          "When a system chooses people, you can check it by group with three simple numbers. Each one answers a different question.",
          {
            table:[
              ["Measure", "Question", "Calculation"],
              ["Selection rate", "What share of the applicants was chosen?", "chosen ÷ applied"],
              ["Chance for strong candidates", "What share of the strong ones was chosen?", "chosen and strong ÷ strong"],
              ["Hit rate", "What share of the chosen ones is strong?", "chosen and strong ÷ chosen"]
            ]
          },
          {
            ex:"A group has 100 applicants. 40 are strong. The system chooses 20, and 16 of them are strong. Selection rate: 20%. Chance for strong candidates: 16 ÷ 40 = 40%. Hit rate: 16 ÷ 20 = 80%.",
            label:"Example"
          },
          {key:"When someone says a system is fair, ask: by which measure, and for which groups?"}
        ],
        builder:[
          "Each measure matches a meaning of fair. **Same share** looks at selection rates. **Same chance if you qualify** looks at the chance for strong candidates. **Same hit rate** looks at whether a “yes” means the same in every group.",
          "When groups differ in how many of their members are strong, these goals ask for different numbers. A company can then truthfully say “equally accurate” (same hit rate) while a teacher truthfully says “our best students are overlooked” (different chances).",
          "Removing a sensitive detail such as gender doesn’t remove its effect. A [[proxy-variable|proxy]], such as a neighborhood or a club, can carry the same information.",
          "So an audit should name its groups, give all three numbers, say what is unknown, and say who chose the goal."
        ],
        pro:[
          "Researchers proved the clash in general. Kleinberg, Mullainathan and Raghavan (2016) and Chouldechova (2017) showed that, when groups differ in their base rates, a risk score can’t be equally well calibrated for every group and also make equal errors for every group, except in special cases such as perfect prediction.",
          "In the technical literature, the three goals are often called **demographic parity** (same selection rate), **equal opportunity** (same chance for the qualified) and **predictive parity** (same hit rate). The names differ between papers, so always check the formula.",
          "Practical warnings: small groups give unstable numbers; people belong to several groups at once, and a gap can hide where two groups overlap; and a correction that works on old data may not hold on new cases.",
          "Choosing a measure is a value choice. Write it down, with a reason, before you look at the results."
        ]
      },
      related:["algorithms-society", "tas-explaining-decisions"],
      read:[{book:"dighum", where:"Chapter “Bias and the Web”"}],
      sources:[
        {t:"Kleinberg, Mullainathan & Raghavan (2016), Inherent Trade-Offs in the Fair Determination of Risk Scores", url:"https://arxiv.org/abs/1609.05807"},
        {t:"Chouldechova (2017), Fair prediction with disparate impact", url:"https://arxiv.org/abs/1610.07524"},
        {t:"Lighthouse Reports (2025), How we investigated Amsterdam’s attempt to build a “fair” fraud detection model", url:"https://www.lighthousereports.com/methodology/amsterdam-fairness/"}
      ],
      checked:"2026-12"
    },
    {
      id:"tas-explaining-decisions",
      title:"Explaining automated decisions",
      aka:["right to explanation", "meaningful information", "counterfactual explanation", "what-if explanation", "explainability"],
      tags:["law", "ai", "rights"],
      summary:"What a person refused by an automated system needs to know, what some laws require, and the limits of explanations.",
      levels:{
        starter:[
          "“Why was I refused?” hides three questions. A useful explanation answers all of them.",
          {
            ol:[
              "**How does it work?** What it looks at, for everyone.",
              "**Why this answer for me?** The main reasons in this case.",
              "**What can I do now?** Correct the data, change something, or ask a person."
            ]
          },
          "More technical detail isn’t more explanation. A page of mathematics can leave a person knowing nothing they can check.",
          {key:"A good explanation gives a person something to check, something to correct and someone to ask."}
        ],
        builder:[
          "Several laws give people rights here. Summaries only, not legal advice:",
          {
            table:[
              ["Place", "Right"],
              ["European Union", "Limits on decisions made only by machines, and a right to meaningful information about the logic (GDPR, Articles 15 and 22)"],
              ["China", "A right to ask for an explanation of an automated decision with a big effect (Personal Information Protection Law, Article 24)"],
              ["Brazil", "A right to ask for a review of a decision made only by automated processing (data protection law, Article 20)"]
            ]
          },
          "The EU’s top court has made two important rulings. In the SCHUFA case (December 2023), it said that a credit score can itself be an automated decision when a lender relies heavily on it. In the Dun & Bradstreet Austria case (February 2025), it said that a firm must explain the steps and principles it really used, and that a trade secret goes to a court or authority, which decides what the person may see."
        ],
        pro:[
          "A **counterfactual** or “what if” explanation names the smallest change that would have changed the result. Wachter, Mittelstadt and Russell (2018) proposed it as a way to help people without opening a system’s secrets.",
          "Limits: an explanation added after the fact may not match what the model really did; a true “what if” can reveal an unfair rule; and, in experiments published in 2021, people followed AI advice more often when it came with an explanation, whether the advice was right or wrong.",
          "There is a wider debate. Some argue that high-stakes decisions should use only models that people can follow, which are often about as accurate. Others argue that a clearly better model shouldn’t be refused because it is hard to explain, if it is tested carefully by group and over time."
        ]
      },
      related:["ai-decisions-about-people", "tas-fairness-measures"],
      read:[{book:"ospol", where:"Chapter 11, section 11.5 “Due Process and Judicial Fairness”"}],
      sources:[
        {t:"Court of Justice of the EU (February 27, 2025), press release No 22/25, case C-203/22", url:"https://curia.europa.eu/jcms/upload/docs/application/pdf/2025-02/cp250022en.pdf"},
        {t:"Wachter, Mittelstadt & Russell (2018), Counterfactual Explanations Without Opening the Black Box", url:"https://arxiv.org/abs/1711.00399v2"},
        {t:"Bansal and others (2021), Does the Whole Exceed its Parts?", url:"https://arxiv.org/abs/2006.14779"}
      ],
      checked:"2026-12"
    },
    {
      id:"tas-ai-liability",
      title:"Responsibility and liability for AI harm",
      aka:["liability", "moral crumple zone", "responsibility gap", "product liability", "negligence"],
      tags:["law", "ai", "safety"],
      summary:"How to trace the chain behind a harm, the difference between cause, blame, liability and prevention, and two ways laws decide who pays.",
      levels:{
        starter:[
          "Four words are often mixed up.",
          {
            table:[
              ["Word", "Question"],
              ["Cause", "What led to it?"],
              ["Blame", "Who acted wrongly?"],
              ["Liability", "Who must pay or be punished by law?"],
              ["Prevention", "What must change?"]
            ]
          },
          "A tool has no duties and no bank account. People and organizations do: the maker, the organization that uses it, the person at the controls, and those who set the rules.",
          {key:"Ask who could have prevented it at each step, before you ask who touched it last."}
        ],
        builder:[
          "Safety investigations look at the whole chain. After a self-driving test car killed a pedestrian in Tempe, Arizona, in 2018, the US safety board named the operator’s failure to watch the road as the probable cause, and also listed the company’s weak safety procedures and the state’s weak oversight.",
          "The person closest to a machine can absorb blame for a system they hardly controlled. The researcher Madeleine Clare Elish called this a **moral crumple zone**.",
          "Courts can divide responsibility. In August 2025, a jury in Miami gave a driver 67% and the car maker 33% of the responsibility for a fatal crash with driver assistance switched on. The maker appealed."
        ],
        pro:[
          "Two ideas compete. Under **negligence**, the injured person must show that someone didn’t take proper care. Under **product liability**, they must show a defect and the harm, but not carelessness. Complex software makes carelessness hard to prove, which is one reason the EU’s new Product Liability Directive (2024) treats software, including AI, as a product, for products placed on the market after December 9, 2026.",
          "Some places write special rules. The UK’s Automated Vehicles Act 2024 makes an authorized company answer for how an approved self-driving car drives itself.",
          "Philosophers debate a **responsibility gap**: harm from a learning system that nobody planned or could predict. Others reply that people chose to use the system and can accept responsibility in advance, for example by contract or insurance."
        ]
      },
      related:["ai-decisions-about-people", "tas-explaining-decisions"],
      read:[{book:"ics", where:"Section 1.3 “Computer Science and the Future of Society”"}],
      sources:[
        {t:"US National Transportation Safety Board (2019), HAR-19/03", url:"https://www.ntsb.gov/investigations/accidentreports/reports/har1903.pdf"},
        {t:"Directive (EU) 2024/2853 on liability for defective products", url:"https://eur-lex.europa.eu/eli/dir/2024/2853/oj/eng"},
        {t:"UK Automated Vehicles Act 2024", url:"https://www.legislation.gov.uk/ukpga/2024/10"}
      ],
      checked:"2026-12"
    },
    {
      id:"tas-training-data-rules",
      title:"Training data, copyright and memorization",
      aka:["text and data mining", "TDM", "memorization", "opt-out", "fair use", "training data"],
      tags:["copyright", "ai", "law"],
      summary:"Three moments where copyright questions arise, four ways countries write the rule, and why memorization matters in court.",
      levels:{
        starter:[
          "Keep three moments apart: **collecting** copies of works, **training** a model on them, and **producing** an answer for a user. A court can say yes to one and no to another.",
          "**Text and data mining** is the automatic analysis of large amounts of text, pictures or other data. Many laws have exceptions for it, with different limits.",
          "A model has **memorized** a work when it can produce that work, or a large part of it, almost word for word.",
          {key:"Before you repeat a ruling, ask: which court, which moment, which country, and is it final?"}
        ],
        builder:[
          {
            table:[
              ["Approach", "Where", "In short"],
              ["Free for analysis", "Japan (Article 30-4), Singapore", "Analysis allowed without permission, with limits"],
              ["Free unless the owner objects", "European Union", "Mining allowed on lawfully accessible works unless rights are reserved"],
              ["Case by case", "United States", "Courts weigh fair use"],
              ["Allowed, but paid", "A 2025 proposal in India", "A license for everyone, with payments to creators"]
            ]
          },
          "A settlement is an agreement between the parties. It isn’t a ruling, and it binds only them. A lawsuit is a claim, and it proves nothing yet."
        ],
        pro:[
          "Memorization is measurable. Carlini and others (2021) showed that text from a model’s training data, including personal details, could be extracted from a language model of that time. Later work found that memorization tends to rise with model size and with how often a text is repeated in the data.",
          "This matters for the law. If a work can be extracted, some courts may see a copy **in** the model. The Munich court took this view about song texts in November 2025, while the High Court in London found that the image model in the Getty case didn’t store the photos.",
          "As of December 2026, many cases are open. Check the newest stage of any case before you rely on it."
        ]
      },
      related:["copyright-basics", "tas-ai-rules-compared"],
      read:[{book:"camai", where:"Chapter 11, “Artificial Intelligence and Intellectual Property Law”"}],
      sources:[
        {t:"Carlini and others (2021), Extracting Training Data from Large Language Models, USENIX Security", url:"https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting"},
        {t:"CMS (November 2025), GEMA vs. OpenAI: Munich Regional Court I", url:"https://cms.law/en/deu/legal-updates/gema-vs.-openai-munich-regional-court-i-issues-landmark-copyright-decision"},
        {t:"TechCrunch (December 9, 2025), India proposes charging for training on copyrighted content", url:"https://techcrunch.com/2025/12/09/india-proposes-charging-openai-google-for-training-ai-on-copyrighted-content"}
      ],
      checked:"2026-12"
    },
    {
      id:"tas-ai-rules-compared",
      title:"AI rules compared (as of December 2026)",
      aka:["AI regulation", "AI Act", "AI Basic Act", "AI law", "preemption", "high-impact AI"],
      tags:["law", "ai", "policy"],
      summary:"The tools governments use, a dated comparison of several places, and five questions for reading any AI law.",
      levels:{
        starter:[
          "Governments mix a few tools: **bans** on some uses, **duties by risk**, **labels** and openness, **rights** for people, **liability**, and **promotion and guidance**.",
          "Ask five questions of any AI law: Who must act? Which uses are covered? What exactly must they do? Who checks, and what happens? From when?",
          "A bill isn’t a law. A strategy sets goals and usually creates no duties.",
          {key:"“Country X regulates AI” tells you almost nothing until you know who, what and when."}
        ],
        builder:[
          {
            table:[
              ["Place", "As of December 2026"],
              ["European Union", "AI Act (2024). Bans since February 2025. Most high-risk duties from December 2027 or August 2028, after a 2026 amendment"],
              ["South Korea", "AI Basic Act in force since January 2026, with duties for high-impact AI"],
              ["Japan", "AI Promotion Act (May 2025), with no penalties"],
              ["China", "Rules for specific services; labels on AI content since September 2025"],
              ["United States", "No general federal AI law; state laws; a December 2025 executive order challenges some of them"],
              ["Kazakhstan", "AI law signed in November 2025"],
              ["Australia", "National AI Plan (December 2025): existing laws and voluntary guidance"]
            ]
          },
          {warn:"Laws in this area change often. Check the date of every source."}
        ],
        pro:[
          "**Preemption** is the US debate about whether a federal rule should override state AI laws. Supporters say 50 different rules burden companies. Opponents say states should protect their residents while Congress hasn’t acted.",
          "The wider disagreement is about timing. One side wants clear, binding rules now, because harms are happening and early habits are hard to change. The other wants to use existing laws first, because detailed rules may lock in today’s tools and cost small firms most.",
          "Natural experiments are under way: some places now have broad AI laws, and others don’t. Useful evidence to watch: new firms, the cost of complying, reported harms, and how fast they were fixed."
        ]
      },
      related:["ai-governance", "soft-law", "autonomous-weapons-governance"],
      read:[{book:"govai", where:"Executive summary and the seven recommendations"}],
      sources:[
        {t:"Regulation (EU) 2026/1744 (Digital Omnibus on AI)", url:"https://eur-lex.europa.eu/eli/reg/2026/1744/oj"},
        {t:"Cooley (January 27, 2026), South Korea’s AI Basic Act", url:"https://www.cooley.com/news/insight/2026/2026-01-27-south-koreas-ai-basic-act-overview-and-key-takeaways"},
        {t:"MinterEllison (December 2025), Australia introduces a National AI Plan", url:"https://www.minterellison.com/insights/2025/12/australia-introduces-a-national-ai-plan-four-things-leaders-need-to-know"}
      ],
      checked:"2026-12"
    }
  ],
  terms:[
    {id:"tas-selection-rate", term:"Selection rate", def:"The share of a group’s applicants who were chosen: chosen ÷ applied.", codex:"tas-fairness-measures"},
    {id:"tas-equal-opportunity", term:"Chance for strong candidates (equal opportunity)", def:"The share of the strong or qualified members of a group who were chosen. Equal opportunity asks for the same share in every group.", codex:"tas-fairness-measures"},
    {id:"tas-group-hit-rate", term:"Hit rate", def:"The share of the people chosen by a system who really qualify: chosen and strong ÷ chosen.", codex:"tas-fairness-measures"},
    {id:"tas-right-to-explanation", term:"Right to an explanation", def:"A legal right to understandable information about how an automated decision about you was made.", codex:"tas-explaining-decisions"},
    {id:"tas-counterfactual-explanation", term:"“What if” explanation", def:"An explanation that names the smallest change that would have led to a different result. Also called a counterfactual explanation.", codex:"tas-explaining-decisions"},
    {id:"tas-liability", term:"Liability", def:"A legal duty to pay for harm, or to be punished for it. A law or a court decides it.", codex:"tas-ai-liability"},
    {id:"tas-moral-crumple-zone", term:"Moral crumple zone", def:"When the person closest to a machine takes the blame for a system that they hardly controlled.", codex:"tas-ai-liability"},
    {id:"tas-responsibility-gap", term:"Responsibility gap", def:"A harm from a learning system that nobody planned or could predict, so it is unclear who should answer for it.", codex:"tas-ai-liability"},
    {id:"tas-text-data-mining", term:"Text and data mining", def:"The automatic analysis of large amounts of text, pictures or other data to find patterns. Many copyright laws have exceptions for it.", codex:"tas-training-data-rules"},
    {id:"tas-memorization", term:"Memorization", def:"When an AI model can produce a work from its training data, or a large part of it, almost word for word.", codex:"tas-training-data-rules"},
    {id:"tas-investigative-lead", term:"Lead (in an investigation)", def:"A possible name or fact that investigators must check. It isn’t evidence on its own."},
    {id:"tas-person-based-prediction", term:"Prediction by person", def:"Software that puts people on a list or gives them a score because of their records or contacts, to predict crime. Prediction by place marks areas instead."},
    {id:"tas-high-impact-ai", term:"High-impact AI", def:"The term in South Korea’s AI Basic Act for AI used in areas with a big effect on people’s lives or rights, which carries extra duties.", codex:"tas-ai-rules-compared"},
    {id:"tas-preemption", term:"Preemption", def:"When a law at a higher level, such as a federal law, overrides laws at a lower level, such as state laws.", codex:"tas-ai-rules-compared"},
    {id:"tas-red-line", term:"Red line", def:"A use that a policy or law forbids completely, whatever the reason."},
    {id:"tas-impact-assessment", term:"Impact assessment", def:"A written check, before a tool is used, of who could be harmed, how, and what will prevent it."}
  ],
  bank:[
    {
      id:"t7u6-q01",
      lesson:"t7u6-l1",
      level:1,
      q:"What does the **selection rate** of a group tell you?",
      options:[
        {t:"What share of its applicants was chosen", ok:true, why:"You divide the number of people chosen by the number who applied."},
        {
          t:"What share of its strong applicants was chosen",
          why:"If you look only at the strong applicants, you get their chance of being chosen. That’s a different measure."
        },
        {t:"How many of the chosen people did good work later", why:"The selection rate doesn’t include anything about people’s later work."},
        {t:"How quickly the group’s applications were read", why:"The selection rate doesn’t tell you anything about speed."}
      ]
    },
    {
      id:"t7u6-q02",
      lesson:"t7u6-l1",
      level:1,
      q:"A rule says, “Identical applications must get identical answers.” Which meaning of fair is this?",
      options:[
        {t:"Same share", why:"For “same share,” you compare groups. The rule in the question compares single applications."},
        {t:"Same rules", ok:true, why:"The rule treats every form in the same way and ignores the group."},
        {t:"More for those with less", why:"The rule doesn’t look at what people had when they started."},
        {t:"Same chance if you qualify", why:"For this meaning, you’d look at the strong candidates in each group."}
      ]
    },
    {
      id:"t7u6-q03",
      lesson:"t7u6-l1",
      level:2,
      q:"A job site’s system chose 20 of 100 older applicants and 45 of 150 younger ones. What are the selection rates?",
      options:[
        {t:"Older 20%, younger 45%", why:"45 is a number of people. Divide it by 150."},
        {t:"Older 30%, younger 20%", why:"You’ve swapped the two groups."},
        {t:"Older 20%, younger 30%", ok:true, why:"For the older applicants, 20 ÷ 100 is 20%. For the younger ones, 45 ÷ 150 is 30%."},
        {t:"Older 31%, younger 69%", why:"You divided by all the people who were chosen. Divide by the applicants in each group."}
      ]
    },
    {
      id:"t7u6-q04",
      lesson:"t7u6-l1",
      level:2,
      q:"Imagine a bank whose form doesn’t ask about religion. The system uses the neighborhood, and in this city most neighborhoods belong mainly to one religion. What should an auditor say?",
      options:[
        {
          t:"The system can’t treat religions differently, because it doesn’t know them",
          why:"The system may still treat religions differently, because the neighborhood often shows which one it is."
        },
        {
          t:"The neighborhood may work as a proxy for religion",
          ok:true,
          why:"In this city, the neighborhood often tells you the religion. So the auditor needs to check the results by group."
        },
        {t:"The bank has broken the law in every country", why:"Laws are different in each country, and the auditor hasn’t looked at any results yet."},
        {t:"The form is safe, since nobody at the bank planned to use religion", why:"Even if nobody planned it, a proxy can still lead to unfair results."}
      ]
    },
    {
      id:"t7u6-q05",
      lesson:"t7u6-l1",
      level:3,
      q:"A company says, “When our system says yes, it is right 90% of the time for men and for women.” A union replies, “It misses half of the qualified women and a tenth of the qualified men.” Can both be true?",
      options:[
        {
          t:"No, because both sentences describe accuracy",
          why:"The company talks about the people who were chosen, and the union talks about the people who qualified."
        },
        {t:"No, because 90% and 50% can’t come from one system", why:"Both numbers can come from one system, because you divide by a different group each time."},
        {t:"Yes, but only if one of them used old data", why:"You can get both numbers from the same data."},
        {
          t:"Yes, because they measure different groups",
          ok:true,
          why:"The company looks at the people who were chosen, and the union looks at those who qualify."
        }
      ]
    },
    {
      id:"t7u6-q06",
      lesson:"t7u6-l1",
      level:3,
      q:"An audit finds a gap between two groups in one year of data. Which conclusion is the most careful?",
      options:[
        {t:"The designers planned the gap from the beginning", why:"One year of results can’t show what the designers planned."},
        {
          t:"There is a gap by this measure, and its cause is still open",
          ok:true,
          why:"This conclusion says what was measured and also what nobody knows yet."
        },
        {
          t:"The gap is a coincidence, since one year is too short to count",
          why:"One year of data isn’t much, but that doesn’t prove that the gap is a coincidence."
        },
        {
          t:"The system should be replaced by staff, because people don’t have such gaps",
          why:"People can have gaps like this too. Check the staff and the system on the same cases."
        }
      ]
    },
    {
      id:"t7u6-q07",
      lesson:"t7u6-l2",
      level:1,
      q:"What are the three questions behind “Why?” in this lesson?",
      options:[
        {t:"Who built it, what did it cost, and how old is it?", why:"These questions are about the product. They don’t help you to understand the decision."},
        {
          t:"How does it work, why this answer for me, and what can I do now?",
          ok:true,
          why:"The first question is about the system, the second about the person and the third about the next step."
        },
        {t:"Is it legal, is it popular, and is it fast?", why:"A person who was refused needs to know other things."},
        {
          t:"Which data center, which language and which software version did it use?",
          why:"These technical details don’t explain why someone was refused."
        }
      ]
    },
    {
      id:"t7u6-q08",
      lesson:"t7u6-l2",
      level:1,
      q:"What is a “what if” explanation?",
      options:[
        {
          t:"It names a change that would have led to another answer",
          ok:true,
          why:"With a “what if” explanation, the person has something to check or to do."
        },
        {
          t:"It lists all the people who received the same answer",
          why:"A list like this would share other people’s data and explain very little."
        },
        {t:"It guesses what the person will do in the next year", why:"A guess about the next year is a prediction."},
        {t:"It describes what happens if the computer breaks down", why:"What to do when the computer breaks down belongs in an emergency plan."}
      ]
    },
    {
      id:"t7u6-q09",
      lesson:"t7u6-l2",
      level:2,
      q:"A letter says, “Your score was 540.” What is missing most?",
      options:[
        {t:"The brand of the computer that calculated the score", why:"The brand of the computer doesn’t help the person."},
        {t:"A more exact score, for example 540.3", why:"540.3 is more exact, but it doesn’t explain any more than 540."},
        {t:"The main reason for the score, and a next step", ok:true, why:"If you get only a number, you have nothing to check and don’t know what to do."},
        {
          t:"The scores of other customers with the same family name",
          why:"Other customers’ scores are private, and they don’t explain this result."
        }
      ]
    },
    {
      id:"t7u6-q10",
      lesson:"t7u6-l2",
      level:2,
      q:"A shop refuses customers when an outside firm’s score is low. The firm says, “We only calculate. The shop decides.” What did the EU’s court say about such a case in 2023?",
      options:[
        {
          t:"Only the shop’s staff can be responsible under data law",
          why:"The court looked at how much the shop relies on the score."
        },
        {
          t:"Relying heavily on a score can make the score an automated decision",
          ok:true,
          why:"The court said this in its SCHUFA ruling."
        },
        {t:"Scores are only private opinions, so European data law doesn’t cover them at all", why:"The court did apply data law to scores."},
        {t:"Credit scores are forbidden in the European Union", why:"Credit scores are allowed in the EU, but there are rules for using them."}
      ]
    },
    {
      id:"t7u6-q11",
      lesson:"t7u6-l2",
      level:3,
      q:"A hospital can choose between two tools. The simple one finds 88 of 100 cases, and anyone can follow its reasons. The complex one finds 89. Which argument fits this evidence best?",
      options:[
        {
          t:"The complex one must be used, because every case matters more than any other question",
          why:"Every case does matter. But the gain is small here, and if nobody can follow the reasons, errors can stay hidden."
        },
        {
          t:"The two tools can’t be compared, because only one can be explained",
          why:"You can test both tools on the same patients and compare the results."
        },
        {
          t:"Little accuracy is lost with the simple tool, so its clear reasons weigh more here",
          ok:true,
          why:"The two results are so close that there’s a strong case for the tool people can follow."
        },
        {t:"The simple tool should be made more complex until nobody can follow it", why:"The simple tool’s advantage is that people can follow it, and you’d be giving that up."}
      ]
    },
    {
      id:"t7u6-q12",
      lesson:"t7u6-l2",
      level:3,
      q:"A company adds a friendly explanation to each piece of AI advice. Staff now follow the advice more often. What should the company check?",
      options:[
        {
          t:"Whether staff also follow the advice more often when it is wrong",
          ok:true,
          why:"In a 2021 study, people accepted advice more often when it came with an explanation, whether the advice was right or wrong."
        },
        {
          t:"Whether the explanations can be made longer and more technical",
          why:"The length isn’t important here. The company needs to know whether staff make good decisions."
        },
        {t:"Nothing, because more trust in the tool was the goal", why:"More trust in the tool helps only when its advice is right."},
        {t:"Whether staff enjoy reading the explanations", why:"It’s nice if staff enjoy the explanations, but you can’t see from this whether they decide better."}
      ]
    },
    {
      id:"t7u6-q13",
      lesson:"t7u6-l3",
      level:1,
      q:"What does **liability** mean?",
      options:[
        {
          t:"The feeling of being sorry after an accident",
          why:"You can be sorry without having a legal duty, and you can be liable without being sorry."
        },
        {t:"The full list of all the events that led to an accident", why:"A list of the events that led to an accident describes its cause."},
        {t:"A plan to stop the same accident next time", why:"A plan to stop the next accident is called prevention."},
        {t:"A legal duty to pay for harm or be punished for it", ok:true, why:"A law or a court decides who has this duty."}
      ]
    },
    {
      id:"t7u6-q14",
      lesson:"t7u6-l3",
      level:1,
      q:"What is a “moral crumple zone”?",
      options:[
        {
          t:"A person near the machine takes blame for a system they hardly controlled",
          ok:true,
          why:"The person takes in the blame, just as the front of a car takes in the force of a crash."
        },
        {t:"A part of a car that protects the people inside", why:"Cars do have a crumple zone like this. The term “moral crumple zone” borrows the picture."},
        {t:"A rule that forbids companies to sell unsafe cars", why:"The term isn’t the name of a rule. It describes how blame moves from one place to another."},
        {t:"A place where accidents happen more often than elsewhere", why:"A place with many accidents would be something like a dangerous road."}
      ]
    },
    {
      id:"t7u6-q15",
      lesson:"t7u6-l3",
      level:2,
      q:"A town’s chatbot tells a resident a wrong deadline, and the resident pays a fee. The town says, “The chatbot said it, not us.” What is the best reply?",
      options:[
        {
          t:"Then the chatbot’s maker must always pay the fee",
          why:"The maker may share the responsibility, but the town chose the tool and offered it to residents."
        },
        {t:"The resident should have asked a second chatbot", why:"The town has the duty here, and this reply passes it on to the resident."},
        {
          t:"The town put the chatbot on its website, so it has to answer for it",
          ok:true,
          why:"A chatbot can’t have duties, but the organization that offers it does."
        },
        {t:"Nobody is responsible when a computer program makes a mistake on its own", why:"People chose the program, installed it and supervised it."}
      ]
    },
    {
      id:"t7u6-q16",
      lesson:"t7u6-l3",
      level:2,
      q:"After an accident with a delivery robot, a court fines the worker who was watching it. What can the fine not show by itself?",
      options:[
        {t:"That the worker broke a rule", why:"A court usually fines someone because they broke a rule, so the fine does suggest this."},
        {
          t:"Whether the robot’s design made the accident likely",
          ok:true,
          why:"The court looked at one person, not at everyone who was involved with the robot."
        },
        {t:"That a court has decided the case", why:"There’s a fine because a court has decided the case."},
        {t:"How much money the worker has to pay, and by which date", why:"The fine states how much the worker has to pay."}
      ]
    },
    {
      id:"t7u6-q17",
      lesson:"t7u6-l3",
      level:3,
      q:"A country changes its law: makers of software now pay for defects, even if they were careful. Which result would support the critics of the change?",
      options:[
        {t:"More injured people receive money within a year", why:"People who defend the change hope for this result."},
        {t:"Makers test their products longer before selling them", why:"Defenders of the change would call this a success."},
        {
          t:"Several useful small products disappear, and accidents don’t fall",
          ok:true,
          why:"If the law costs a lot and doesn’t make people safer, the critics have a point."
        },
        {
          t:"Newspapers write more articles about the new law",
          why:"More articles show that people are interested in the law, not that it works."
        }
      ]
    },
    {
      id:"t7u6-q18",
      lesson:"t7u6-l3",
      level:3,
      q:"A jury gives a driver 60% and a car maker 40% of the responsibility for losses of $50 million. The jury adds $10 million to punish the maker. How much does the maker have to pay in total?",
      options:[
        {t:"$20 million", why:"$20 million is 40% of $50 million. Now add the punishment."},
        {t:"$24 million", why:"You took 40% of $60 million, but the driver and the maker don’t share the punishment."},
        {t:"$30 million", ok:true, why:"40% of $50 million is $20 million. Add the $10 million that punishes the maker."},
        {t:"$60 million", why:"$60 million is the whole amount. The maker doesn’t have to pay the driver’s share."}
      ]
    },
    {
      id:"t7u6-q19",
      lesson:"t7u6-l4",
      level:1,
      q:"Which three moments does this lesson separate?",
      options:[
        {t:"Buying, selling and returning the product", why:"You’d buy, sell or return a product in a shop. The lesson is about how AI uses people’s works."},
        {t:"Collecting, training and producing", ok:true, why:"Each of the three moments raises its own question."},
        {t:"Writing, printing and reading", why:"These are steps in the life of a book, not of an AI model."},
        {t:"Complaint, trial and appeal", why:"These are stages of a court case."}
      ]
    },
    {
      id:"t7u6-q20",
      lesson:"t7u6-l4",
      level:1,
      q:"What does it mean when a model has **memorized** a work?",
      options:[
        {t:"The model likes this work more than others", why:"A model can’t like one work more than another."},
        {
          t:"The work was in the training data, together with millions of others",
          why:"A model can’t always repeat a work just because it was in the training data."
        },
        {
          t:"The work, or a large part of it, can come out nearly word for word",
          ok:true,
          why:"In the Munich case, this happened with song texts."
        },
        {
          t:"The owner has allowed the company to store it",
          why:"“Memorized” describes a technical fact. You can’t tell from it whether the owner gave permission."
        }
      ]
    },
    {
      id:"t7u6-q21",
      lesson:"t7u6-l4",
      level:2,
      q:"Under the EU’s rule on text and data mining, a photographer doesn’t want her photos used by a company. What must she do?",
      options:[
        {t:"Nothing, because the company has to ask first", why:"Under this rule, the company doesn’t have to ask. The owner has to act."},
        {
          t:"Reserve her rights in a way that machines can read",
          ok:true,
          why:"If she doesn’t do this, companies may mine works that are legally accessible."
        },
        {t:"Move her website to a country outside the European Union", why:"The rule doesn’t ask her to move her website."},
        {t:"Pay a yearly fee for protection", why:"Copyright protects her photos without a fee."}
      ]
    },
    {
      id:"t7u6-q22",
      lesson:"t7u6-l4",
      level:2,
      q:"Imagine a news headline: “Company settles with songwriters.” What do you know for certain?",
      options:[
        {
          t:"The two sides reached an agreement",
          ok:true,
          why:"A settlement is a deal between the two sides, and often neither of them admits a mistake."
        },
        {t:"A court decided that the company had broken the law", why:"When two sides settle, the case usually ends before a court makes a decision like this."},
        {t:"The songwriters’ complaint was false", why:"The two sides made a deal, but you can’t tell from it whether the complaint was true."},
        {t:"Similar companies must now pay, too", why:"A settlement applies only to the two sides that agreed to it."}
      ]
    },
    {
      id:"t7u6-q23",
      lesson:"t7u6-l4",
      level:3,
      q:"A court says that a model contains copies of poems. Another court, in another country, says that a different model contains no copies of photos. What is the best explanation?",
      options:[
        {t:"One of the courts must have made a mistake", why:"Both courts can be right about their own case."},
        {t:"Poems are protected by copyright, and photos aren’t", why:"Copyright can protect both poems and photos."},
        {
          t:"Different models, evidence and laws can lead to different answers",
          ok:true,
          why:"Each court looked at the facts of its own case and used the law of its own country."
        },
        {t:"Courts can’t decide technical questions", why:"Courts often decide technical questions, and experts help them."}
      ]
    },
    {
      id:"t7u6-q24",
      lesson:"t7u6-l4",
      level:3,
      q:"A politician says, “If training needs permission, only giant companies will build AI.” Which evidence would test this claim best?",
      options:[
        {
          t:"A list of the biggest AI companies in the world today",
          why:"The list tells you who’s big today, but not what a permission rule would change."
        },
        {
          t:"The number of small developers before and after a permission rule",
          ok:true,
          why:"You’d compare the same number with and without the rule, so you could see its effect."
        },
        {t:"A survey of how many people like the politician", why:"People may like a politician whose claim is wrong."},
        {t:"The price of the most popular AI subscription", why:"The price of one subscription tells you little about small developers."}
      ]
    },
    {
      id:"t7u6-q25",
      lesson:"t7u6-l5",
      level:1,
      q:"What is a face recognition match?",
      options:[
        {t:"Proof that this person committed the crime", why:"A match can be wrong. In Detroit, police arrested an innocent man after a wrong match."},
        {t:"An order from a judge that allows the police to arrest", why:"An order from a judge is a separate legal step."},
        {t:"A photo that the suspect agreed to share", why:"In most searches, nobody asks the person in the photo."},
        {t:"A lead that must be checked with other evidence", ok:true, why:"The search only suggests a name, and then people must check it."}
      ]
    },
    {
      id:"t7u6-q26",
      lesson:"t7u6-l5",
      level:1,
      q:"What did RAND’s study of Chicago’s list of people at risk of gun violence find?",
      options:[
        {t:"People on the list became victims far less often", why:"The study found no difference in how often people became victims."},
        {t:"The list predicted places, not people", why:"The list named people, not places."},
        {t:"No difference in becoming a victim, and more arrests for those on it", ok:true, why:"The list didn’t protect the people on it, and it was linked to more arrests."},
        {t:"The city closed the list after one month because it cost too much money", why:"The study reports what the list achieved. It doesn’t say that the city closed it because of the cost."}
      ]
    },
    {
      id:"t7u6-q27",
      lesson:"t7u6-l5",
      level:2,
      q:"A police chief says, “Our crime map is 90% accurate.” Which question should you ask first?",
      options:[
        {t:"Accurate at what, compared with what, and who measured it?", ok:true, why:"“90%” means little until you know what was measured."},
        {t:"Which company designed the map, and in which country is it based?", why:"It’s more important to know what the number means than who made the map."},
        {t:"How often is the map updated during a normal working day?", why:"You still wouldn’t know what “90% accurate” means."},
        {t:"How many officers say in a survey that they like using it?", why:"Officers can like a tool that doesn’t work."}
      ]
    },
    {
      id:"t7u6-q28",
      lesson:"t7u6-l5",
      level:2,
      q:"Which use has the EU’s AI Act banned since February 2025?",
      options:[
        {t:"Maps that show where car theft is likely tonight", why:"This ban doesn’t cover predictions about places."},
        {t:"Predicting a person’s crimes from profiling alone", ok:true, why:"The ban covers predictions about a person that are based only on profiling or personality traits."},
        {t:"Any use of cameras by police in public places", why:"Police may still use cameras. There are limits on some uses of face recognition."},
        {t:"Recording calls made to emergency numbers", why:"The ban is about predicting crimes, not about recording calls."}
      ]
    },
    {
      id:"t7u6-q29",
      lesson:"t7u6-l5",
      level:3,
      q:"In UN talks on autonomous weapons, a state says, “The laws of war already apply to every weapon, so a new treaty isn’t needed.” Which evidence would most weaken this argument?",
      options:[
        {t:"A survey showing that many people dislike the idea of machines in war", why:"Many people may dislike the idea, but that doesn’t show that the existing law fails."},
        {t:"Reports that weapons with autonomy are cheaper than older weapons", why:"The price of a weapon doesn’t tell you whether the law is good enough."},
        {t:"The fact that talks in Geneva have continued since 2014 without a treaty", why:"The talks are slow, but that doesn’t show that the existing law fails."},
        {t:"Records of wrong attacks for which nobody could be held responsible", ok:true, why:"Records like these would show that there’s a gap in the existing law."}
      ]
    },
    {
      id:"t7u6-q30",
      lesson:"t7u6-l5",
      level:3,
      q:"Imagine a website that writes, “In November 2026, the UN agreed to ban autonomous weapons.” What is the most accurate correction?",
      options:[
        {t:"The UN agreed on a ban, but only for its smaller member states", why:"The UN didn’t agree on a ban for any state, large or small."},
        {t:"No talks on these weapons have ever taken place at the UN", why:"States have talked about these weapons under the CCW since 2014."},
        {t:"No ban yet: experts have until 2028 to draft an agreement", ok:true, why:"The Review Conference didn’t decide whether the agreement will bind states."},
        {t:"The ban was agreed in 2014 and renewed in November 2026", why:"The talks began in 2014, but there has never been a ban."}
      ]
    },
    {
      id:"t7u6-q31",
      lesson:"t7u6-l6",
      level:1,
      q:"What is **preemption**?",
      options:[
        {t:"A federal rule that overrides state laws", ok:true, why:"Preemption is at the center of the US debate about state AI laws."},
        {t:"A ban on a use before anyone has tried it", why:"A ban is still called a ban when it comes early."},
        {t:"A trial period before a new law applies", why:"Preemption is about which level of government decides, not about when a law starts."},
        {t:"A rule that only large companies must follow", why:"If a rule covers only large companies, that’s called its scope."}
      ]
    },
    {
      id:"t7u6-q32",
      lesson:"t7u6-l6",
      level:1,
      q:"Which tool does a rule like “Pictures made by AI must carry a visible mark” use?",
      options:[
        {t:"A ban", why:"People may still make and use these pictures, so they aren’t banned."},
        {t:"Duties by risk", why:"The rule is the same for every picture, however risky its use is."},
        {t:"Labels and openness", ok:true, why:"The mark tells people that AI made the picture."},
        {t:"Promotion and guidance", why:"The rule says “must,” so it’s more than guidance."}
      ]
    },
    {
      id:"t7u6-q33",
      lesson:"t7u6-l6",
      level:2,
      q:"A government publishes a national AI strategy. What does a strategy usually do?",
      options:[
        {t:"Creates fines for companies that break its rules", why:"A government needs a law for fines, and a strategy rarely creates them."},
        {t:"Sets goals and plans, usually with no duties", ok:true, why:"A strategy shows where a country wants to go. If people should have duties, the country needs a law."},
        {t:"Replaces all existing laws on data and consumers", why:"The existing laws still apply when there’s a strategy."},
        {t:"Bans the use of AI by all government offices", why:"Most strategies want people to use AI, with some conditions."}
      ]
    },
    {
      id:"t7u6-q34",
      lesson:"t7u6-l6",
      level:2,
      q:"As of December 2026, which statement about the EU AI Act is correct?",
      options:[
        {t:"It was withdrawn in 2026 and replaced by a new, shorter law on AI", why:"The act was amended in 2026, but it wasn’t withdrawn."},
        {t:"It applies only to AI made by companies based in the EU", why:"The act applies to AI that’s offered in the EU, wherever the maker is based."},
        {t:"All its parts have applied in full since it entered into force in 2024", why:"The parts of the act start to apply step by step until 2028."},
        {t:"Its bans apply, and most high-risk duties start in 2027 or 2028", ok:true, why:"The 2026 amendment moved the dates for the high-risk duties."}
      ]
    },
    {
      id:"t7u6-q35",
      lesson:"t7u6-l6",
      level:3,
      q:"Which finding would most support the side that wants “clear, binding rules now”?",
      options:[
        {t:"Many AI harms went without a remedy because no law clearly covered them", ok:true, why:"This finding shows the gap in the law that this side warns about."},
        {t:"New AI firms grew faster in countries with fewer rules than elsewhere", why:"The other side would use this finding as an argument for fewer rules."},
        {t:"Old consumer and discrimination laws settled most AI complaints quickly", why:"This finding supports using existing laws first."},
        {t:"Many companies reported that complying with new rules was very expensive", why:"This finding supports people who worry about the costs of new rules."}
      ]
    },
    {
      id:"t7u6-q36",
      lesson:"t7u6-l6",
      level:3,
      q:"Law A lists many duties, but names no office to check them and no start date. Law B has fewer duties, a regulator, fines and a start date. What is the most careful conclusion?",
      options:[
        {t:"Law A is stricter, because it lists more duties", why:"If nobody checks the duties, they may not change much."},
        {t:"Law B may change more in practice, because it can be enforced", ok:true, why:"A regulator checks Law B, and it has a start date. Things like these decide whether a law works in practice."},
        {t:"Both laws will have the same effect, since both regulate AI", why:"Both laws regulate AI, but they do it very differently, and those differences matter."},
        {t:"Neither law matters until the UN agrees on a treaty", why:"A country’s own laws apply even if there’s no treaty."}
      ]
    },
    {
      id:"t7u6-q37",
      lesson:"t7u6-l7",
      level:1,
      q:"What is a **red line** in an AI policy?",
      options:[
        {t:"A rule that applies only to managers", why:"A red line is about a use of AI, not about a group of staff."},
        {t:"The date when the policy will be reviewed", why:"The date for looking at the policy again is called the review date."},
        {t:"A use that the policy forbids completely", ok:true, why:"One example is a rule that no tool may decide alone about a punishment."},
        {t:"A warning printed in red on a screen", why:"The red line is only a picture for a rule. You won’t see it on a screen."}
      ]
    },
    {
      id:"t7u6-q38",
      lesson:"t7u6-l7",
      level:1,
      q:"What does an **impact assessment** do?",
      options:[
        {t:"Measures how fast a tool answers a question", why:"An impact assessment doesn’t look at speed."},
        {t:"Checks before use who could be harmed, and how to prevent it", ok:true, why:"The assessment is written before anyone uses the tool."},
        {t:"Calculates how much money the tool will save the organization in a year", why:"Savings may matter to the organization, but this check is about harm."},
        {t:"Records how many people used a tool last month", why:"The number of people who used a tool is a usage count."}
      ]
    },
    {
      id:"t7u6-q39",
      lesson:"t7u6-l7",
      level:2,
      q:"Which rule could a reader best check and follow?",
      options:[
        {t:"AI should be used responsibly by everyone at all times", why:"The rule sets no limit and gives you nothing to check."},
        {t:"We value fairness and take it very seriously in our work", why:"The sentence names a value, but there’s no measure and no date."},
        {t:"Concerns will be dealt with by the relevant people as appropriate", why:"You don’t learn who these people are, what they’ll do or by when."},
        {t:"Staff must not enter students’ health details into unapproved tools", ok:true, why:"The rule says who it’s for and what they must not do, so the limit is clear."}
      ]
    },
    {
      id:"t7u6-q40",
      lesson:"t7u6-l7",
      level:2,
      q:"A company says its scholarship tool is equally accurate for town and village students. Which numbers support this?",
      options:[
        {t:"The selection rates: 25% and 10%", why:"The selection rates show a large gap between the groups."},
        {t:"The chances for strong candidates: 50% and 20%", why:"The chances for strong candidates show the largest gap of all."},
        {t:"The hit rates: 80% and 80%", ok:true, why:"In both groups, a student who was chosen is equally likely to be strong."},
        {t:"The number of scholarships: 60", why:"The number of scholarships doesn’t tell you anything about accuracy."}
      ]
    },
    {
      id:"t7u6-q41",
      lesson:"t7u6-l7",
      level:3,
      q:"A school policy says, “A teacher must read every essay that the tool flags as copied.” What important part is still missing?",
      options:[
        {t:"What a flagged student can do to explain or ask for a review", ok:true, why:"The student is affected by the decision and needs a way to answer."},
        {t:"The name of the company that made the tool and where it is based", why:"The company’s name is useful to know, but it doesn’t protect the student."},
        {t:"The colors and the font that the tool uses on its screen", why:"The colors and the font don’t affect the decision."},
        {t:"How many essays the tool is able to read in one hour", why:"A fast tool can still make unfair decisions."}
      ]
    },
    {
      id:"t7u6-q42",
      lesson:"t7u6-l7",
      level:3,
      q:"A workplace is choosing who will write its AI policy. Which group would most likely notice problems that managers miss?",
      options:[
        {t:"A company that sells AI tools to the workplace", why:"The seller has its own interest in what the rules say."},
        {t:"Managers from another branch of the same firm", why:"Managers from another branch may miss the same things."},
        {t:"The outside auditors who check the firm’s accounts", why:"The auditors know the firm’s finances, but not its daily work."},
        {t:"The staff whose work the tool will check", ok:true, why:"The staff know how the work is really done."}
      ]
    }
  ]
});
