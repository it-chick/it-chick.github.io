/* Technology and Society · Unit 4 · AI, work and the economy */
ICA.addUnit({
  id:"t7u4",
  track:"t7",
  n:4,
  title:"AI, work and the economy",
  icon:"🧰",
  blurb:"What AI changes at work, for whom, and who decides. You read claims about jobs with care, break a job into tasks, find the hidden workers behind AI, look at gig work and software managers, and compare what countries do to help people through change.",
  goals:[
    "Explain why a job that is exposed to AI may change, shrink, grow or stay the same",
    "Break one job into tasks and judge each one, with reasons",
    "Trace who gains and who loses from a new tool, within and between countries",
    "Describe the people behind AI and platform work, and what courts have and haven’t decided",
    "Compare policy choices fairly, and keep facts apart from values"
  ],
  read:[
    {book:"soc", where:"Section 18.3 “Work in the United States”", note:"A short introduction to automation and changing jobs."},
    {book:"wdr2020", where:"Chapter 6 “Technological change”, section “Automation anxiety”", note:"What machines may mean for developing countries."}
  ],
  lessons:[
    {
      id:"t7u4-l1",
      title:"Exposed isn’t the same as replaced",
      minutes:55,
      hook:{
        q:"In 2016, a leading AI scientist said that people should stop training radiologists, the doctors who read X-rays and scans. What was reported about US demand for radiologists ten years later?",
        options:["It had fallen by about half", "It had grown, and pay had risen", "It had stayed about the same", "Most of the work had moved to other countries"],
        answer:1,
        reveal:"**It had grown, and pay had risen.** In 2026, US news reports described a shortage of radiologists and climbing salaries. AI tools for reading scans did improve. The prediction was about one task, and a job is a bundle of tasks. This lesson gives you a careful way to read claims about AI and jobs."
      },
      goals:[
        "Explain what “exposed to AI” means, and what it doesn’t mean",
        "Read a global figure on AI and jobs, and say what it counts",
        "Ask four questions that connect exposure to what happens to a job",
        "Present the case for and against using exposure figures"
      ],
      learn:[
        {
          h:"A prediction with a date on it",
          body:[
            {lead:"In 2016, the computer scientist Geoffrey Hinton spoke at a conference in Toronto, Canada."},
            "Hinton’s research had helped to make modern AI possible. On stage, he gave some advice: “People should stop training radiologists now.” He said it was obvious that software would do better than people within five years, or ten at most.",
            "Ten years have passed. Software did get much better at finding certain problems in images. But in 2026, news reports in the United States described rising demand for radiologists and higher pay. In 2025, Hinton told the *New York Times* that he had meant only the analysis of images. He now expects radiologists to work together with AI.",
            "So why didn’t the job disappear? Radiologists do more than look at pictures. They help to choose the right scan, talk with other doctors, carry out some procedures and take responsibility for the report. Populations are also getting older, so hospitals need more scans.",
            "Be fair to both sides of this story. One job in one country doesn’t prove that AI never replaces people. It does show that “AI can do this task” and “this job will end” are two different claims."
          ]
        },
        {
          h:"What “exposed” means",
          body:[
            "Reports about AI and work often use the word **exposed**. In this field, [[tas-exposure|exposure]] is a measure of how many of a job’s tasks AI could do or help with. A [[tas-task|task]] is one piece of work, such as answering an email or checking an invoice.",
            {
              ol:[
                "Researchers list the tasks in each occupation.",
                "They score each task: how well could today’s AI do it? The scores come from experts, workers, software or a mix.",
                "They combine the scores into one result for the occupation.",
                "They count the people who do that job in each country."
              ]
            },
            "Look at what is missing. No step asks whether an employer will buy the tool, whether the law allows it, or whether customers want it. Exposure says where change is **possible**. It doesn’t say when the change will come, or if it will be good or bad for the worker."
          ]
        },
        {
          h:"From exposure to a result",
          body:[
            "Four questions stand between an exposed task and a changed job.",
            {
              fig:"<svg viewBox=\"0 0 340 372\"><defs><marker id=\"t7f-u4l1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"60\" y=\"8\" width=\"220\" height=\"34\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"30\" text-anchor=\"middle\">AI could do this task</text><path class=\"d-ink\" d=\"M170 44 L170 60\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l1)\"/><rect class=\"d-panel\" x=\"20\" y=\"64\" width=\"300\" height=\"152\" rx=\"9\" stroke-width=\"2\"/><text x=\"34\" y=\"88\">1 Quality: is it good enough here?</text><text x=\"34\" y=\"122\">2 Cost: does it save money overall?</text><text x=\"34\" y=\"156\">3 Rules and trust: is it allowed?</text><text x=\"34\" y=\"190\">4 Demand: will people want more?</text><path class=\"d-ink\" d=\"M75 218 L75 246\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l1)\"/><path class=\"d-ink\" d=\"M170 218 L170 246\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l1)\"/><path class=\"d-ink\" d=\"M265 218 L265 246\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l1)\"/><rect class=\"d-sage\" x=\"24\" y=\"250\" width=\"92\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"70\" y=\"278\" text-anchor=\"middle\">Same job,</text><text x=\"70\" y=\"297\" text-anchor=\"middle\">new tool</text><rect class=\"d-rose\" x=\"124\" y=\"250\" width=\"92\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"278\" text-anchor=\"middle\">Fewer</text><text x=\"170\" y=\"297\" text-anchor=\"middle\">people</text><rect class=\"d-lup\" x=\"224\" y=\"250\" width=\"92\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"270\" y=\"278\" text-anchor=\"middle\">More or</text><text x=\"270\" y=\"297\" text-anchor=\"middle\">new work</text><text class=\"s\" x=\"170\" y=\"342\" text-anchor=\"middle\">One job can show all three results,</text><text class=\"s\" x=\"170\" y=\"360\" text-anchor=\"middle\">in different places or years.</text></svg>",
              alt:"A flow chart. At the top: AI could do this task. An arrow leads to four questions: quality, cost, rules and trust, and demand. Three arrows lead to three possible results: same job with a new tool, fewer people, or more or new work.",
              cap:"Exposure is only the first box."
            },
            "The fourth question surprises many people. When something becomes cheaper or faster, customers may ask for more of it. If each scan takes less time to read, a hospital may offer more scans. If nobody wants more, the same work needs fewer people."
          ]
        },
        {
          h:"The best-known global figures",
          body:[
            "In May 2025, the International Labour Organization (ILO), the United Nations agency for work, published a new index with NASK, a Polish research institute. The International Monetary Fund (IMF) had published its own estimate in January 2024.",
            {
              table:[
                ["Source", "What it found", "What it counts"],
                ["ILO and NASK (2025)", "About one worker in four, worldwide", "Workers in jobs with **some** exposure to generative AI"],
                ["The same index", "3.3% of workers, worldwide", "Workers in the **highest** exposure group. Office support jobs score highest"],
                ["The same index", "34% in high-income countries, 11% in low-income countries", "Some exposure, by country income"],
                ["IMF (2024)", "Almost 40% of jobs worldwide, about 60% in advanced economies", "Exposure to AI more widely, with a different method"]
              ]
            },
            "Why are 25% and 40% so different? The two teams used different definitions, different scores and different kinds of AI. Neither is “wrong.” Always give the name of the source with the number.",
            "The ILO’s own message was careful. It said that changed jobs were the most likely result, because most jobs include tasks that need a person."
          ]
        },
        {
          h:"Your turn 1: repair a headline",
          body:[
            {h:"Your turn 1"},
            "Imagine this headline in a news feed:",
            {ex:"UN: AI WILL DESTROY ONE JOB IN FOUR", label:"Practice text"},
            "Find two mistakes. Then write a true headline of 15 words or fewer. Use the table above."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              list:[
                "**“Destroy.”** The index measures exposure. It says that AI could do or help with some of the tasks.",
                "**“Will.”** The index isn’t a forecast. It has no date and no prediction about employers’ decisions."
              ]
            },
            {ex:"One worker in four has a job that generative AI could change, UN agency estimates", label:"Model headline"},
            "Your version may use other words. Check that it says “could,” names a source and doesn’t promise a result."
          ]
        },
        {
          h:"Are exposure figures useful? Two serious answers",
          body:[
            "Experts disagree about how much weight these figures deserve. Here is the strongest case for each side.",
            {
              table:[
                ["“They are an early warning”", "“They tell us too little”"],
                ["Training takes years. A government can’t wait until jobs are gone before it plans", "A figure with no date and no direction can’t tell a government what to plan for"],
                ["The figures show who needs attention first. In the ILO’s index, office support jobs stand out, and women hold many of them", "Different methods rank jobs differently. Some low scores hide real change, and some high scores lead to nothing"],
                ["Earlier waves of technology hurt certain groups badly, and help often came late", "Frightening numbers can push young people away from good careers, as the radiology advice might have done"]
              ]
            },
            "**What could change a mind?** Compare old exposure scores with what happened to those jobs several years later. If the scores match real changes in hiring and pay, the first side is stronger. If they don’t, the second side is."
          ]
        },
        {
          h:"Your turn 2: use the four questions",
          body:[
            {h:"Your turn 2"},
            "**Practice case:** imagine a small city museum. A guide leads tours in two languages. An app can now give the same facts in 30 languages, and it costs little. Use the four questions. What might happen to the guide’s job? Write three or four sentences, and give two possible results.",
            {
              ex:"The app’s facts may be good enough for visitors who walk alone, but it can’t notice a bored child or answer an unusual question. It is cheap, so the museum may stop offering the simplest tours. No law prevents this, and little trust is needed for basic facts. If the app brings in more foreign visitors, demand for special tours could grow. So the job might shrink, or it might move toward school groups and longer visits.",
              label:"Model answer"
            },
            "A good answer gives reasons for more than one result. It doesn’t need to choose."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to ask"],
                ["A website that gives “your job’s risk of AI” as a percentage", "Percent of what: tasks, workers or a chance of losing the job?"],
                ["A news story about job cuts “because of AI”", "Did the company give evidence, or could there be other reasons, such as falling sales?"],
                ["Advice to a young person about careers", "Which tasks will change, and which parts of the job will still need a person?"]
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
                ["“Exposed” means “in danger”", "Exposed means that AI could do or help with some tasks. The effect may be good, bad or mixed"],
                ["Quoting a figure without its source", "Say who counted, what they counted and when"],
                ["“They were wrong about radiologists, so my job is safe”", "One case can’t settle the question for other jobs"],
                ["“AI passed the exam, so it can do the job”", "An exam tests some tasks. A job also includes people, places and responsibility"]
              ]
            },
            {key:"Exposure tells you where to look. It doesn’t tell you what will happen."}
          ]
        },
        {h:"Key terms", body:[{terms:["tas-exposure", "tas-task", "automation"]}]}
      ],
      try:[
        {
          id:"t7u4-l1-x1",
          after:1,
          type:"mcq",
          q:"A report says that bookkeeping has “high exposure” to AI. What does this tell you?",
          options:[
            {t:"Most bookkeepers will lose their jobs within ten years", why:"Exposure doesn’t come with a date, and it doesn’t predict that people will lose their jobs."},
            {t:"AI could do or help with many bookkeeping tasks", ok:true, why:"Exposure tells you which tasks AI could do or help with. It’s about what’s possible."},
            {t:"Bookkeepers already use AI more than other workers do", why:"Exposure measures what AI could do. How many people already use it is a separate question."},
            {t:"Bookkeeping will become a better-paid job", why:"Exposure doesn’t tell you anything about pay, which could go up or down."}
          ]
        },
        {
          id:"t7u4-l1-x2",
          after:2,
          type:"match",
          q:"Whether AI changes a job depends on several things. Match each fact with the one it’s about.",
          pairs:[
            ["The tool makes serious errors with handwritten forms", "Quality", "If the tool makes serious errors, it may not be good enough for this work."],
            ["The license and the checking are more expensive than the old method", "Cost", "The time that people spend on checking is part of the price of the tool."],
            ["The law says a pharmacist must sign each prescription", "Rules and trust", "Because of a legal duty, a person can stay in the job even if software does part of the work."],
            ["Now that subtitles are cheaper, small film makers order them too", "Demand", "Small film makers are new customers who came because of the lower price, so there’s more work in total."]
          ]
        },
        {
          id:"t7u4-l1-x3",
          after:3,
          type:"number",
          q:"A country has 2,000,000 workers. About 25% have some exposure to generative AI, and 3.3% are in the highest exposure group. How many workers are in the **highest** group?",
          answer:66000,
          tol:100,
          unit:"workers",
          why:"2,000,000 × 0.033 = **66,000** workers. The “one in four” group would be 500,000, so the figure you choose changes the story a lot.",
          wrongs:[
            {v:500000, tol:100, why:"500,000 is 25% of the workers, the group with some exposure. The question asks for the highest group."},
            {v:660000, tol:1000, why:"Check the decimal point. 3.3% is 0.033, not 0.33."},
            {v:16500, tol:100, why:"You took 3.3% of the 500,000 exposed workers, but both shares are of all 2,000,000 workers."}
          ],
          hint2:"Write 3.3% as a decimal, then multiply it by all the workers."
        },
        {
          id:"t7u4-l1-x4",
          after:3,
          type:"mcq",
          q:"One source says 25% of workers are exposed to AI. Another says almost 40% of jobs are. What is the best first step?",
          options:[
            {t:"Take the average of the two figures", why:"The figures measure different things, so their average has no clear meaning."},
            {t:"Trust the higher figure, to be safe", why:"A higher figure isn’t a safer one. Look at how each source got its number first."},
            {t:"Check what each source counts, and how", ok:true, why:"The two sources may use different definitions and look at different kinds of AI. That explains much of the gap."},
            {t:"Ignore both, because experts who disagree can’t know anything", why:"Two different methods can both be useful, as long as you know what each one measures."}
          ]
        },
        {
          id:"t7u4-l1-x5",
          after:5,
          type:"spot",
          q:"Read this practice text about an exposure study. Tap the parts that go further than such a study can.",
          ask:"claims more than an exposure study can show",
          parts:[
            {t:"The researchers scored the tasks in 400 occupations.", flag:false, why:"Exposure studies do score the tasks in different occupations, so this sentence is fine."},
            " ",
            {t:"Office support jobs had the highest scores.", flag:false, why:"A study of exposure can tell you which jobs scored highest, so this doesn’t go too far."},
            " ",
            {t:"These workers will be out of work by 2030.", flag:true, why:"The score of a task has no date, and it doesn’t predict what employers will do."},
            " ",
            {t:"Jobs with low scores are completely safe.", flag:true, why:"A low score is only about AI. A job can still end for other reasons, such as lower demand."},
            " ",
            {t:"The scores could change as the tools improve.", flag:false, why:"Tools do improve, so it’s fair to say that the scores could change."}
          ]
        },
        {
          id:"t7u4-l1-x6",
          after:6,
          type:"sort",
          q:"People disagree about how useful AI exposure figures are. Which side would use each argument?",
          buckets:["Exposure figures are an early warning", "Exposure figures tell us too little"],
          items:[
            {t:"Training programs need years to prepare, so we must look ahead", b:0, why:"Someone who says this wants to use the figures to plan early."},
            {t:"Two respected methods rank the same job very differently", b:1, why:"If two good methods disagree about a job, it’s harder to act on either ranking."},
            {t:"The figures show which groups to help first", b:0, why:"People on this side value the figures because they can show who may need help."},
            {t:"The figures don’t say whether change means better work or no work", b:1, why:"People on this side complain most that the figures don’t show which way a job will change."},
            {t:"Scary numbers may turn students away from jobs that are still needed", b:1, why:"People on this side worry about the harm when someone reads the figures as a forecast."}
          ]
        },
        {
          id:"t7u4-l1-x7",
          type:"explain",
          q:"A friend has read that “AI can already do 60% of an accountant’s tasks” and wants to drop an accounting course. Explain what the figure does and doesn’t say.",
          size:"3–5 sentences",
          model:"The figure is about tasks. It says AI could do or help with many things that accountants do, such as sorting records or drafting reports. It doesn’t say that 60% of accountants will lose their jobs, or when anything will change. That depends on quality, cost, the law and how much work clients want. Before you decide, find out who made the estimate, and ask an accountant which tasks have changed so far.",
          points:[
            "Says that the figure counts tasks, not workers or lost jobs",
            "Says that it isn’t a forecast with a date",
            "Names at least one of the four questions (quality, cost, rules and trust, demand)",
            "Suggests a next step, such as checking the source, without telling the friend what to choose"
          ]
        }
      ],
      apply:{
        intro:"Find one claim about AI and jobs, and read it like a careful editor.",
        tasks:[
          {
            t:"One claim, checked",
            how:[
              "Choose a headline, post or advertisement about AI and jobs. If you can’t find one, use “AI can do 60% of an accountant’s tasks.”",
              "Write down who made the claim and what it counts: tasks, workers or lost jobs.",
              "Mark any word that turns “could” into “will.”",
              "Rewrite the claim in one careful sentence.",
              "Add one question you would ask the author."
            ],
            write:"The claim… Who says so… What it counts… My careful version… My question…"
          }
        ],
        proof:"One claim, a careful version of it, and one good question for the author."
      },
      read:[{book:"wdr2020", where:"Chapter 6 “Technological change”, section “Automation anxiety”", note:"An earlier worry, about robots and developing countries, with evidence on both sides."}],
      sources:[
        {t:"ILO Working Paper 140 (2025), Generative AI and Jobs: A Refined Global Index of Occupational Exposure", url:"https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure"},
        {t:"ILO (May 2025), One in four jobs at risk of being transformed by GenAI, new ILO–NASK Global Index shows", url:"https://www.ilo.org/resource/news/one-four-jobs-risk-being-transformed-genai-new-ilo%E2%80%93nask-global-index-shows"},
        {t:"France 24 (January 14, 2024), AI to impact 60% of advanced economy jobs, says IMF chief", url:"https://www.france24.com/en/americas/20240114-ai-to-impact-60-of-advanced-economy-jobs-says-imf-s-chief"},
        {t:"Fortune (May 4, 2026), report on Geoffrey Hinton’s 2016 prediction and demand for radiologists", url:"https://fortune.com/2026/05/04/godfather-of-ai-geoffrey-hinton-radiologists-future-of-work-tech-ai-job-anxiety/"},
        {t:"American College of Radiology (2026), workforce update on the radiologist shortage", url:"https://www.acr.org/Clinical-Resources/Publications-and-Research/ACR-Bulletin/2026/radiologist-shortage-work-force-update"}
      ]
    },
    {
      id:"t7u4-l2",
      title:"Which tasks change first",
      minutes:60,
      hook:{
        q:"Since AI chatbots appeared, one group in the United States has fallen behind in jobs that are highly exposed to AI. Which group is it?",
        options:["Workers close to retirement", "Workers aged 22 to 25", "Senior managers", "Part-time workers of all ages"],
        answer:1,
        reveal:"**Workers aged 22 to 25.** A study of US payroll records found that their employment in highly exposed jobs was about 19% lower by June 2026 than if it had kept pace with less exposed jobs. The authors saw no such gap for experienced workers. They also say they can’t yet prove that AI is the cause, and a Danish study gives a reason to doubt it. This lesson shows how to compare such studies, and how to look inside a job, task by task."
      },
      goals:[
        "Break a job into tasks and judge each one",
        "Explain why some tasks change earlier than others",
        "Compare two studies that seem to disagree, and say what each one can show",
        "Describe what happened to different groups of workers when an earlier job was automated"
      ],
      learn:[
        {
          h:"Two studies, two stories",
          body:[
            {lead:"Two research teams have followed workers since chatbots arrived, and their results are often quoted against each other."},
            "In Denmark, the economists Anders Humlum and Emilie Vestergaard linked surveys to official records. In late 2024, about 25,000 workers from 7,000 workplaces answered. They worked in 11 occupations, such as teaching, accounting and customer support.",
            "In the United States, Erik Brynjolfsson, Bharat Chandar and Ruyu Chen used the records of a large payroll company. They compared age groups in jobs with high and low exposure.",
            {
              table:[
                ["", "Denmark", "United States"],
                ["Period", "To December 2024", "To June 2026"],
                ["Pay and hours", "No clear effect. Changes larger than 2% can be ruled out", "Little change in base pay"],
                ["Young workers", "Fewer in several exposed jobs, but the drop was the same in workplaces that encouraged AI and those that didn’t", "About 19% behind in highly exposed jobs, mainly because companies hired fewer of them"],
                ["The authors’ warning", "This is early evidence", "The patterns don’t prove that AI is the cause"]
              ]
            },
            "So the studies agree on more than people think. Both see little change in pay. Both see fewer young workers in some exposed jobs. They differ on the hardest question: is AI the reason?"
          ]
        },
        {
          h:"Is AI closing the door for beginners?",
          body:[
            "Researchers are still arguing about this. Here is each side at its strongest.",
            {
              table:[
                ["“AI is already part of the cause”", "“Other forces explain it better”"],
                ["The US gap appears in exposed jobs, and experienced workers show no such gap", "In Denmark, young workers’ jobs fell just as much where employers didn’t encourage AI"],
                ["The gap remains when technology companies are left out and interest rates are taken into account", "The US gap gets smaller when workers’ education is taken into account"],
                ["It kept growing from 2025 to 2026, while AI tools spread", "Some of these trends, and other studies’ results, began before chatbots were common"]
              ]
            },
            "**What could change a mind?** If the companies that use AI most cut beginner jobs more than similar companies do, the first side becomes stronger. If the gap closes when the wider economy improves, the second side does.",
            "One more finding belongs here. A study of 5,172 customer support workers found that an AI assistant helped beginners most ({{ai-strengths-and-limits}} has the details). This doesn’t clash with the payroll study. The first asked who improves, among people who **have** the job. The second asked how many people **get** the job. A tool can make beginners better and still lead a company to hire fewer of them."
          ]
        },
        {
          h:"A job is a bundle of tasks",
          body:[
            "Technology usually changes tasks first, and jobs later. So economists look inside the job. Imagine a front desk worker at a small hotel, with a 40-hour week.",
            {
              fig:"<svg viewBox=\"0 0 340 306\"><text x=\"14\" y=\"22\">One job, 40 hours a week</text><rect class=\"d-rose\" x=\"14\" y=\"36\" width=\"96\" height=\"34\" rx=\"5\" stroke-width=\"2\"/><text class=\"s\" x=\"120\" y=\"51\">12 h: routine messages,</text><text class=\"s\" x=\"120\" y=\"67\">booking changes</text><rect class=\"d-rose\" x=\"14\" y=\"84\" width=\"48\" height=\"34\" rx=\"5\" stroke-width=\"2\"/><text class=\"s\" x=\"120\" y=\"105\">6 h: bills and records</text><rect class=\"d-gold\" x=\"14\" y=\"132\" width=\"64\" height=\"34\" rx=\"5\" stroke-width=\"2\"/><text class=\"s\" x=\"120\" y=\"147\">8 h: advice on the area,</text><text class=\"s\" x=\"120\" y=\"163\">in several languages</text><rect class=\"d-sage\" x=\"14\" y=\"180\" width=\"72\" height=\"34\" rx=\"5\" stroke-width=\"2\"/><text class=\"s\" x=\"120\" y=\"195\">9 h: welcoming guests,</text><text class=\"s\" x=\"120\" y=\"211\">calming angry ones</text><rect class=\"d-sage\" x=\"14\" y=\"228\" width=\"40\" height=\"34\" rx=\"5\" stroke-width=\"2\"/><text class=\"s\" x=\"120\" y=\"243\">5 h: keys, bags, leaks</text><text class=\"s\" x=\"120\" y=\"259\">and emergencies</text><text class=\"s\" x=\"14\" y=\"284\">Top two bars: software can do most of it.</text><text class=\"s\" x=\"14\" y=\"301\">Third: it can help. Last two: a person.</text></svg>",
              alt:"A bar chart of one hotel front desk job of 40 hours. Routine messages and booking changes take 12 hours, and bills and records take 6. Software can do most of both. Advice in several languages takes 8 hours, and software can help. Welcoming guests takes 9 hours, and keys, bags, leaks and emergencies take 5. A person does both.",
              cap:"An example with made-up hours. It shows a first judgment, and people may disagree about it."
            },
            "In this example, software could do most of 18 of the 40 hours. That is 45% of the time. It doesn’t follow that the hotel needs 45% fewer people. Somebody still has to be at the desk at 2 a.m. The hotel might use the time for better service, shorter shifts or fewer staff. That is a decision, and people make it.",
            "When a tool does a task alone, economists call it automation. When a tool helps a person to do it, they call it [[tas-augmentation|augmentation]]. The same tool can do both in one job."
          ]
        },
        {
          h:"Which tasks change early?",
          body:[
            "Older computers were best at **routine** tasks: work with clear rules, such as adding up wages. Economists David Autor, Frank Levy and Richard Murnane described this pattern in a well-known paper in 2003. Generative AI is different. It learns patterns from huge amounts of text and images ({{it-neural-networks}} explains how), so it also reaches tasks that nobody could write rules for.",
            {
              table:[
                ["Kind of task", "Example", "How early it tends to change"],
                ["Clear rules, clean data", "Adding up a bill", "Early. Ordinary software did much of this decades ago"],
                ["Text or images, and mistakes are easy to fix", "A first draft of a routine email", "Early, with generative AI"],
                ["Text or images, and mistakes are serious", "A medical report, a legal contract", "Slower. A person checks and signs"],
                ["Unpredictable physical work", "Repairing a pipe in an old house", "Later. Machines still struggle with messy places"],
                ["Trust, care and responsibility", "Telling a family bad news", "Tools may help to prepare. Many people want a person"]
              ]
            },
            "These are patterns, and they can change. Ask three things about any task. Is there enough good data? How serious is a mistake? Does it matter that a person does it?"
          ]
        },
        {
          h:"What happened to the telephone operators?",
          body:[
            "History can’t predict the future, but it shows what to look for. In the early 20th century, connecting phone calls by hand was one of the most common jobs for young women in the United States. Then phone companies brought in automatic dialing, city by city.",
            "The economists James Feigenbaum and Daniel Gross studied what happened, in a paper published in the *Quarterly Journal of Economics* in 2024.",
            {
              list:[
                "**The next generation of young women** found other work. Growing jobs, such as office and restaurant work, took the place of the lost ones.",
                "**Women who were already operators** did worse. Ten years later, they were less likely to have a job, and those with jobs were more often in lower-paid ones."
              ]
            },
            "So “the economy adjusted” and “people were hurt” were both true. When you hear that new jobs replace old ones, ask: for the same people, in the same place?"
          ]
        },
        {
          h:"Your turn 1: read two studies fairly",
          body:[
            {h:"Your turn 1"},
            "Imagine that a coworker says, “The Danish study proves that AI has no effect on jobs, so the American one must be wrong.” Write two or three sentences in reply. Use the first table.",
            {
              ex:"The Danish study found no clear effect on pay or hours up to the end of 2024, in 11 occupations. The American one covers more time and looks at how many young people are employed. Both found fewer young workers in some exposed jobs, and the American authors say themselves that they can’t prove AI is the cause. So neither study is wrong, and neither settles what will happen next.",
              label:"Model answer"
            }
          ]
        },
        {
          h:"Your turn 2: break a job into tasks",
          body:[
            {h:"Your turn 2"},
            "**Practice case:** imagine a clerk in a town’s building office, with a 40-hour week: answering common questions by email (10 hours), checking that applications are complete (12), explaining refusals to upset people (6), visiting sites with an inspector (4) and preparing a monthly report (8).",
            "For each task, choose *software can do most of it*, *software can help* or *a person should do it*. Give a reason. Then say what could go wrong if the office cut the clerk’s job by half."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              table:[
                ["Task", "One reasonable judgment", "Why"],
                ["Common questions, 10 h", "Software can do most of it", "The questions repeat, and a wrong answer can be corrected quickly"],
                ["Checking applications, 12 h", "Software can help", "It can find empty fields. Unusual cases need a person"],
                ["Explaining refusals, 6 h", "A person should do it", "People want to be heard, and the decision affects their lives"],
                ["Site visits, 4 h", "A person should do it", "The work is physical, and every place is different"],
                ["Monthly report, 8 h", "Software can help", "A draft is easy, but a person must check the figures"]
              ]
            },
            "Software could do most of 10 hours and help with 20 more. But if the job is cut by half, only 20 hours are left. The refusals and visits already need 10 of them. Checking, corrections and unusual cases could easily need more than the other 10. You may judge some tasks differently. What matters is that each judgment has a reason."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to look for"],
                ["A job advertisement", "Which tasks does it list? Have any been added, such as “checks AI drafts”?"],
                ["A bank, store or airline website", "Which questions does the chatbot answer, and when do you reach a person?"],
                ["Your own week", "Which task would you give away first? Which would you keep, even if software could do it?"]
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
                ["“45% of the hours” means “45% of the jobs”", "Saved time can become better service, shorter hours, more work or fewer staff"],
                ["“Creative and educated work is safe”", "Generative AI reaches writing, images and analysis. Look at the task, not at the prestige"],
                ["“Two things happened together, so one caused the other”", "Look for a fair comparison, such as similar companies with and without the tool"],
                ["“New jobs always appear, so nobody loses”", "New jobs may go to other people, in other places"]
              ]
            },
            {key:"Look inside the job. Then ask what happens to the people who do the tasks that change."}
          ]
        },
        {h:"Key terms", body:[{terms:["tas-task", "tas-augmentation", "structural-unemployment"]}]}
      ],
      try:[
        {
          id:"t7u4-l2-x1",
          after:0,
          type:"mcq",
          q:"In Denmark, fewer young people worked in some jobs exposed to AI. Why did a study there find a reason to doubt that AI was the cause?",
          options:[
            {t:"Danish companies weren’t allowed to use chatbots at work", why:"Many Danish workers used chatbots, and many employers encouraged it."},
            {t:"The drop was the same with and without employers’ support for AI", ok:true, why:"If AI were the main cause, you’d expect a larger drop where employers encouraged people to use it."},
            {t:"The study didn’t include any young workers", why:"The study did include young workers. The researchers found the drop by looking at them."},
            {t:"Young people said in the survey that they liked AI", why:"People can like a tool, and it still doesn’t tell you how the tool affects hiring."}
          ]
        },
        {
          id:"t7u4-l2-x2",
          after:1,
          type:"sort",
          q:"Which question does each finding answer?",
          buckets:["Who improves, among people in the job?", "How many people get or have the job?"],
          items:[
            {t:"New support workers solved more problems per hour with the tool", b:0, why:"These support workers already had the job, and the finding shows how they improved."},
            {t:"Companies employed fewer 22- to 25-year-olds in exposed jobs", b:1, why:"The finding counts how many young people have these jobs, not how well they work."},
            {t:"The most skilled support workers gained little from the tool", b:0, why:"The finding compares more and less skilled people who already have the job."},
            {t:"A firm advertised fewer openings for junior programmers", b:1, why:"Openings show how many people can get in. They don’t tell you how well anyone works."}
          ]
        },
        {
          id:"t7u4-l2-x3",
          after:2,
          type:"number",
          q:"Imagine a shop assistant with a 35-hour week. Software could do most of the stock records (5 hours) and the online orders (9 hours). What percentage of the week is that?",
          answer:40,
          tol:0.5,
          unit:"%",
          why:"5 + 9 = 14 hours, and 14 ÷ 35 = 0.4, so it’s **40%** of the week. The shop still has to decide what to do with those hours.",
          wrongs:[
            {v:14, tol:0.1, why:"14 is the number of hours. Divide it by 35 to get the share of the week."},
            {v:35, tol:0.6, why:"You divided 14 by 40, but this person’s week has 35 hours."},
            {v:60, tol:0.5, why:"60% is the part of the week that’s left for other tasks."}
          ],
          hint2:"Add the two tasks, then divide by the whole week."
        },
        {
          id:"t7u4-l2-x4",
          after:3,
          type:"order",
          q:"Think of generative AI today. Put these tasks in order, from the one that is likely to change **first** to the one likely to change **last**.",
          items:[
            {t:"Drafting a reply to “What time do you open?”", why:"The reply is short, the same question comes up often, and a mistake is easy to fix."},
            {t:"Drafting a contract that a lawyer then checks and signs", why:"Software can help to write the contract, but a mistake is serious, so a lawyer still checks everything."},
            {t:"Fixing a leak behind the wall of an old house", why:"This is physical work, and every wall is different. A text tool can’t hold the pipe."}
          ]
        },
        {
          id:"t7u4-l2-x5",
          after:4,
          type:"mcq",
          q:"What does the study of telephone operators show?",
          options:[
            {t:"Automation did no harm, because new jobs appeared", why:"New jobs did appear, but many of the women who were already operators ended up worse off."},
            {t:"Automation left young women as a group with nothing to do", why:"The next generation of young women found other kinds of work."},
            {t:"Later groups adapted, while many existing operators lost out", ok:true, why:"Young women who came later found other work, but many who were already operators didn’t recover."},
            {t:"The phone companies went back to connecting calls by hand", why:"The phone companies kept automatic dialing, and it spread from city to city."}
          ]
        },
        {
          id:"t7u4-l2-x6",
          after:1,
          type:"mcq",
          q:"Which new finding would most help the view that AI, and not the wider economy, explains the gap for young workers?",
          options:[
            {t:"Many young people say in a survey that they worry about AI", why:"The worry is real, but it doesn’t show what caused the change in hiring."},
            {t:"Companies that use AI most cut beginner jobs more than similar companies", ok:true, why:"If the companies are alike in other ways, their use of AI is a better explanation for the difference."},
            {t:"Technology companies had hired too many people a few years earlier, during a boom", why:"This helps the other view, because it suggests that jobs fell when a hiring boom ended."},
            {t:"The drop began long before chatbots were available", why:"A cause can’t come after its effect, so an early drop would make the AI explanation weaker."}
          ]
        },
        {
          id:"t7u4-l2-x7",
          type:"explain",
          q:"A manager says, “This tool does 40% of the team’s tasks, so we can cut four of our ten people.” Explain what is wrong with this step.",
          size:"3–5 sentences",
          model:"The 40% is a share of tasks, not of people. It is probably spread across all ten jobs, so each person still has work that only a person can do. Someone also has to check the tool’s output and handle the unusual cases, and that takes time. The team might need fewer people, but the manager should first test how many hours are saved after checking. The manager could also use the time in other ways, such as faster service or shorter hours.",
          points:[
            "Says that a share of tasks isn’t a share of people",
            "Mentions checking, unusual cases or the tasks that are left",
            "Suggests measuring the time that is really saved",
            "Says that there is more than one way to use the saved time"
          ]
        }
      ],
      apply:{
        intro:"This is the main practice for the unit: break one job into tasks and judge each one. Choose your own job, a job you know well or a job you want.",
        tasks:[
          {
            t:"One job, task by task",
            how:[
              "List five to eight tasks. Give each one a rough number of hours a week.",
              "Mark each task: software can do most of it, software can help, or a person should do it.",
              "Give one reason for each: the data, the cost of a mistake or the need for a person.",
              "Add up the hours for each mark.",
              "If possible, ask someone who does this job to check your list. People often forget the small tasks.",
              "Finish with two sentences: what might happen to the saved time, and who would decide?"
            ],
            write:"The job… Task 1 (hours, mark, reason)… Task 2… Totals… The saved time might… The people who decide are…"
          }
        ],
        proof:"A task list with hours, a judgment and a reason for each task, and two sentences about who decides."
      },
      read:[{book:"soc", where:"Section 18.3 “Work in the United States”", note:"Explains automation and polarization, with US examples."}],
      sources:[
        {t:"Humlum, A. and Vestergaard, E. (2026), Still waters, rapid currents: Early labor market transformation under generative AI (Brookings summary of NBER Working Paper 33777)", url:"https://www.brookings.edu/articles/still-waters-rapid-currents-early-labor-market-transformation-under-generative-ai/"},
        {t:"Brynjolfsson, Chandar and Chen, Stanford Digital Economy Lab (August 12, 2026), No Widespread Displacement, but the AI Employment Gap for Young Workers Has Widened to 19%", url:"https://digitaleconomy.stanford.edu/news/canariesaug26/"},
        {t:"AI-exposed jobs deteriorated before ChatGPT (arXiv preprint 2601.02554, 2026)", url:"https://arxiv.org/pdf/2601.02554"},
        {t:"The Budget Lab at Yale, Tracking the Impact of AI on the Labor Market", url:"https://budgetlab.yale.edu/research/tracking-impact-ai-labor-market"},
        {t:"Feigenbaum, J. and Gross, D. (2024), Answering the Call of Automation: How the Labor Market Adjusted to Mechanizing Telephone Operation, Quarterly Journal of Economics 139(3): 1879–1939", url:"https://nber.org/papers/w28061"},
        {t:"Brynjolfsson, E., Li, D. and Raymond, L. (2025), Generative AI at Work, Quarterly Journal of Economics 140(2): 889–942", url:"https://digitaleconomy.stanford.edu/publication/generative-ai-at-work"}
      ]
    },
    {
      id:"t7u4-l3",
      title:"Who gains and who loses, within and between countries",
      minutes:60,
      hook:{
        q:"In July 2026, the trade group for call centers and other office services in the Philippines changed its goals for 2028. What did it do to its jobs goal?",
        options:["Raised it, because AI would bring more work", "Cut it from 2.5 million to about 2 million", "Kept it at 2.5 million", "Dropped it, because all the work would be automated"],
        answer:1,
        reveal:"**It cut the goal from 2.5 million to about 2 million** (a range of 1.85 to 2.14 million). It named fast changes in AI, stronger competition and slower decisions by investors. The industry still expected to grow in 2026, in both money and jobs. So is this a story of gain or loss? It depends on whose gain you count, and this lesson shows you how to count."
      },
      goals:[
        "Trace where the savings from a new tool can go, and who decides",
        "Explain why low exposure to AI can be a disadvantage for a poorer country",
        "Name groups within a country that may gain or lose, and give evidence",
        "Present two serious views on AI and inequality between countries"
      ],
      learn:[
        {
          h:"A growing industry with a smaller goal",
          body:[
            {lead:"About 1.9 million people in the Philippines worked for the office services industry in 2025."},
            "They answer calls, process payments, check records and write code for customers abroad. For those customers, this is [[offshoring]]: moving work to another country. The industry earned more than 40 billion US dollars that year. Only India’s is larger.",
            "In 2022, the trade group, IBPAP, had planned for 2.5 million jobs and 59 billion dollars by 2028. In July 2026, it lowered both numbers.",
            {
              table:[
                ["", "Jobs", "Revenue"],
                ["2025, result", "1.9 million", "More than $40 billion"],
                ["2026, expected", "1.96 million", "$42.3 billion"],
                ["2028, old goal", "2.5 million", "$59 billion"],
                ["2028, new goal", "1.85–2.14 million", "$43.3–50.5 billion"]
              ]
            },
            "The head of the trade group said that AI had not caused the mass job losses that many people feared. Workers whose tasks were affected had been moved to other work. Read the table again, though. At the low end of the new range, the industry would earn more than in 2025 with fewer people. In that case, who would get the extra money?"
          ]
        },
        {
          h:"Where can the savings go?",
          body:[
            "Suppose a tool lets a company do the same work for less money. The saving doesn’t have one natural owner. It can go in four directions, often at the same time.",
            {
              fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t7f-u4l3\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"70\" y=\"8\" width=\"200\" height=\"50\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"30\" text-anchor=\"middle\">A tool saves money</text><text class=\"s\" x=\"170\" y=\"48\" text-anchor=\"middle\">who gets the saving?</text><path class=\"d-ink\" d=\"M170 60 L170 74 M85 74 L255 74\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M85 74 L85 90\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l3)\"/><path class=\"d-ink\" d=\"M255 74 L255 90\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l3)\"/><rect class=\"d-lup\" x=\"10\" y=\"94\" width=\"152\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"86\" y=\"116\" text-anchor=\"middle\">Customers</text><text class=\"s\" x=\"86\" y=\"134\" text-anchor=\"middle\">lower prices,</text><text class=\"s\" x=\"86\" y=\"150\" text-anchor=\"middle\">better service</text><rect class=\"d-rose\" x=\"178\" y=\"94\" width=\"152\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"254\" y=\"116\" text-anchor=\"middle\">Owners</text><text class=\"s\" x=\"254\" y=\"134\" text-anchor=\"middle\">higher profit, here</text><text class=\"s\" x=\"254\" y=\"150\" text-anchor=\"middle\">or at the tool maker</text><rect class=\"d-sage\" x=\"10\" y=\"172\" width=\"152\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"86\" y=\"194\" text-anchor=\"middle\">Workers</text><text class=\"s\" x=\"86\" y=\"212\" text-anchor=\"middle\">better pay, shorter</text><text class=\"s\" x=\"86\" y=\"228\" text-anchor=\"middle\">hours, less stress</text><rect class=\"d-panel\" x=\"178\" y=\"172\" width=\"152\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"254\" y=\"194\" text-anchor=\"middle\">The public</text><text class=\"s\" x=\"254\" y=\"212\" text-anchor=\"middle\">taxes for schools,</text><text class=\"s\" x=\"254\" y=\"228\" text-anchor=\"middle\">care and training</text><text x=\"170\" y=\"268\" text-anchor=\"middle\">What decides the shares?</text><text class=\"s\" x=\"170\" y=\"288\" text-anchor=\"middle\">competition, bargaining, tax rules,</text><text class=\"s\" x=\"170\" y=\"305\" text-anchor=\"middle\">and who owns the tool and the data</text></svg>",
              alt:"A tool saves money, and four groups may get the saving. Customers: lower prices or better service. Owners: higher profit, here or at the tool maker. Workers: better pay, shorter hours, less stress. The public: taxes for schools, care and training. The shares depend on competition, bargaining, tax rules, and who owns the tool and the data.",
              cap:"The technology creates the saving. People and rules divide it."
            },
            "In a market with many competitors, customers may get much of the gain, because prices fall. If workers are hard to replace or have a strong [[labor-union|union]], they may win a larger share. If one company owns the only good tool, it can charge more for it. {{labor-markets-wages}} explains how pay is set."
          ]
        },
        {
          h:"Within a country: who is most exposed?",
          body:[
            "Lesson 1 showed the world totals. They hide large differences between groups.",
            {
              table:[
                ["Group", "Evidence", "What it doesn’t show"],
                ["Women", "In high-income countries, 9.6% of employed women are in the highest exposure group, and 3.5% of men (ILO, 2025). One reason is that more women do office support work", "That these women will lose their jobs. The tools may also help them"],
                ["Young people", "Lesson 2: fewer of them in some exposed jobs", "That AI is the main cause. Researchers disagree"],
                ["Highly educated workers", "Many exposed tasks are office tasks, so many graduates are exposed too", "Whether AI will compete with them or raise their pay"],
                ["Owners and investors", "They receive the profits, if profits grow", "That profits will grow. Many tools are expensive, and some projects fail"]
              ]
            },
            "Earlier computers mostly helped people with more education and hurt workers in the middle. AI may not repeat the pattern. Some studies found that weaker or newer workers gained most from it. Others warn that owners of data and machines could gain more than anyone who works."
          ]
        },
        {
          h:"Between countries: low exposure isn’t luck",
          body:[
            "In the ILO’s index, 34% of workers in high-income countries have some exposure, and 11% in low-income countries. It sounds as if poorer countries are safer. There are two problems with that idea.",
            {
              list:[
                "**Fewer risks can mean fewer benefits.** Farming, building and street trade are less exposed. They also gain less from tools for text.",
                "**The benefits need electricity, devices, connections and skills.** In 2024, the ILO and the World Bank studied Latin America and the Caribbean. They warned that millions of workers who could become more productive with AI lack the digital access they would need."
              ]
            },
            "In some places, then, the risk arrives before the benefit. A call center has good internet, so AI can change it quickly. A village clinic could gain from a translation tool, but it may have no stable connection. {{digital-divide}} tells you more, and {{global-value-chains}} explains how work is divided between countries."
          ]
        },
        {
          h:"Your turn 1: count the winners and losers",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** imagine a bank that starts to use an AI system for simple calls. Waiting times fall from 12 minutes to 2. The bank stops using a call center abroad with 300 workers. Forty of them are trained to handle difficult cases. The bank’s profit rises, and its fees stay the same.",
            "Name who gained, who lost and one group you can’t judge yet. Then write one question to ask before you call the change “good” or “bad.”",
            {
              ex:"Customers gained time, but not money, because the fees didn’t change. The bank’s owners gained higher profit. The 40 trained workers may have gained better jobs, if their pay rose. The other 260 lost their work at this bank, and the people who sell them food and housing may lose income too. I can’t judge the workers in the bank’s own branches yet. My question: did the 260 find similar work, and who paid for their search?",
              label:"Model answer"
            }
          ]
        },
        {
          h:"Will AI make the world more equal or less?",
          body:[
            "Serious economists give different answers. Here is each case in its strongest form.",
            {
              table:[
                ["“It can narrow the gap”", "“It will widen the gap”"],
                ["A tool that shares expert knowledge helps most where experts are few. A nurse far from a hospital gains more than a nurse next to one", "The companies, chips and data centers are concentrated in a few rich countries, so the profits go there"],
                ["People in poorer countries can sell skilled services worldwide, with better language support", "Services sold abroad were a path out of poverty. AI could close that path, as cheap robots might in factories"],
                ["Some studies find the largest gains among the least experienced workers", "Access, language and training decide who can use the tools well, and poorer countries have less of all three"]
              ]
            },
            "**What could change a mind?** Watch three things over the next years: how much service work countries such as the Philippines and India sell abroad, how fast pay grows in poor and rich countries, and how well the tools work in smaller languages."
          ]
        },
        {
          h:"Your turn 2: do the division",
          body:[
            {h:"Your turn 2"},
            "Use the table at the start of the lesson. About how much money did the Philippine industry expect to earn **per worker** in 2026? What does the result tell you, and what doesn’t it tell you?",
            {
              ex:"42.3 billion ÷ 1.96 million is about 21,600 US dollars per worker for the year. This is revenue: the money that comes in. It isn’t pay. Rent, equipment, taxes, managers and profit also come from it. To learn who gains, I would compare this figure with average pay, now and in five years. If revenue per worker rises much faster than pay, the extra money is going somewhere else.",
              label:"Model answer"
            }
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to ask"],
                ["A company report about “higher productivity”", "Did prices, pay, hours or profit change?"],
                ["A government plan to become “a leader in AI”", "Which regions and groups are in the plan, and which are missing?"],
                ["A help line that now answers at once", "Who answered before, and what do they do now?"]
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
                ["“The country gained, so its people gained”", "A total can rise while some groups lose. Look at the parts"],
                ["“Low exposure means a country is safe”", "It may also miss the benefits, or lose work that it sells abroad"],
                ["“Revenue per worker went up, so workers are better off”", "Revenue isn’t pay, and higher [[productivity]] doesn’t raise wages by itself. Compare both"],
                ["“The machine decided who lost”", "People chose how to use the tool and how to share the saving"]
              ]
            },
            {key:"For every gain, ask: whose? For every loss, ask: who, where and for how long?"}
          ]
        },
        {h:"Key terms", body:[{terms:["productivity", "offshoring", "labor-union"]}]}
      ],
      try:[
        {
          id:"t7u4-l3-x1",
          after:0,
          type:"mcq",
          q:"The Philippines has a large call center and office services industry, and AI is changing it. Which statement about its outlook in 2026 is true?",
          options:[
            {t:"The industry had collapsed by the end of 2026", why:"The industry expected 1.96 million jobs in 2026, which was more than in 2025."},
            {t:"The industry still expected to grow, but less than it once planned", ok:true, why:"The goals for 2028 are lower than the old ones, but the industry still expected to grow in 2026."},
            {t:"The trade group said that AI was the only reason for the lower goals", why:"The trade group also named competition and investors who were slower to decide."},
            {t:"The new goals promise that every worker will keep the same job", why:"The new goals are a range, and at its low end there would be fewer jobs than in 2025."}
          ]
        },
        {
          id:"t7u4-l3-x2",
          after:1,
          type:"match",
          q:"New software saves a company money. Match each change with the group that gets the saving.",
          pairs:[
            ["The online shop lowers its prices", "Customers", "Customers pay less for the same goods."],
            ["The staff move to a four-day week with the same pay", "Workers", "The workers get the saving as free time, because their pay stays the same."],
            ["The company pays a larger dividend", "Owners", "A dividend is profit that a company pays to the people who own its shares."],
            ["The city uses the extra tax for evening classes", "The public", "Through taxes, part of the gain pays for services that everyone can use."]
          ]
        },
        {
          id:"t7u4-l3-x3",
          after:6,
          type:"number",
          q:"Imagine a support company. Last year it earned 50 million dollars with 2,500 workers. This year it earns 54 million with 2,000 workers. By what percentage did revenue **per worker** rise?",
          answer:35,
          tol:0.5,
          unit:"%",
          why:"Last year, it was 50 million ÷ 2,500 = 20,000 per worker. This year, it’s 54 million ÷ 2,000 = 27,000. The rise is 7,000 ÷ 20,000 = **35%**. Five hundred people no longer work there, and we still don’t know anything about pay.",
          wrongs:[
            {v:8, tol:0.5, why:"Total revenue rose by 8%, but the question asks about revenue per worker."},
            {v:7000, tol:10, why:"Revenue per worker rose by 7,000 dollars. Divide that by last year’s 20,000 to get a percentage."},
            {v:26, tol:0.6, why:"You divided 7,000 by this year’s 27,000. Use last year’s figure, 20,000."}
          ],
          hint2:"Find revenue per worker for each year first."
        },
        {
          id:"t7u4-l3-x4",
          after:3,
          type:"mcq",
          q:"Why can low exposure to AI be a disadvantage for a low-income country?",
          options:[
            {t:"Low exposure means its workers can’t learn to use computers", why:"Exposure describes the tasks in today’s jobs. It doesn’t tell you what people can learn."},
            {t:"Its jobs may gain less from AI, and access may be missing", ok:true, why:"AI tools for text help office work most, and people need power, devices and connections to use them."},
            {t:"Low exposure forces employers to pay higher wages", why:"There’s no rule like that, and exposure doesn’t decide what people are paid."},
            {t:"The ILO gives money only to countries with high exposure", why:"The ILO’s index is a piece of research. It isn’t used to hand out money."}
          ]
        },
        {
          id:"t7u4-l3-x5",
          after:5,
          type:"sort",
          q:"Which view does each argument support?",
          buckets:["AI can narrow gaps between countries", "AI will widen gaps between countries"],
          items:[
            {t:"Expert help on a phone matters most where experts are far away", b:0, why:"If experts are far away, advice on a phone helps a lot, so places with few experts would gain most."},
            {t:"The profits go to firms in a few rich countries", b:1, why:"If only a few firms own the technology, the gains go to places that are already rich."},
            {t:"A small firm in Nairobi can now sell well-written services in five languages", b:0, why:"When a tool helps with languages, people in poorer countries can sell to new markets."},
            {t:"Automated support could replace the services that poorer countries sell abroad", b:1, why:"Poorer countries would lose work that brings in money from abroad."},
            {t:"Tools work better in English than in languages with little online text", b:1, why:"The gains would go mostly to people who speak languages that the tools handle well."}
          ]
        },
        {
          id:"t7u4-l3-x6",
          after:2,
          type:"spot",
          q:"Practice text: a short report about AI in one city. Tap the parts where a total or an average may hide a group.",
          ask:"may hide a group that gains or loses",
          parts:[
            {t:"Average pay in the city rose by 3%.", flag:true, why:"The average can rise even while pay falls for some groups."},
            " ",
            {t:"Pay for clerks fell by 6%, and pay for engineers rose by 11%.", flag:false, why:"The report gives a figure for each group, so you can compare them."},
            " ",
            {t:"The number of jobs didn’t change.", flag:true, why:"The total can stay the same while many people lose their jobs and others are hired."},
            " ",
            {t:"Of 400 clerks who lost their jobs, 150 found new work within a year.", flag:false, why:"The report follows the same 400 clerks over time, so you can see what happened to them."},
            " ",
            {t:"Overall, everybody benefited.", flag:true, why:"The clerks’ figures show that some people didn’t benefit."}
          ]
        },
        {
          id:"t7u4-l3-x7",
          type:"explain",
          q:"A news report says, “AI raised our country’s output by 2%, so we are all richer.” Explain why this doesn’t follow, and what else you would want to know.",
          size:"3–5 sentences",
          model:"Output is a total, and it doesn’t show how the extra 2% was shared. It could go to customers through lower prices, to workers through pay, to owners through profit or to the public through taxes. Some groups may have lost work while the total grew. I would want to see changes in pay and employment for different groups and regions. I would also ask whether the gain stayed in the country or went to the owners of the tools abroad.",
          points:[
            "Says that a total doesn’t show how a gain is shared",
            "Names at least two groups that might receive the gain",
            "Says that some people can lose while the total rises",
            "Asks for specific evidence, such as pay by group or region"
          ]
        }
      ],
      apply:{
        intro:"Choose one change at a workplace, school, shop or public office you know: a new app, a self-service machine or an online form. It doesn’t have to use AI.",
        tasks:[
          {
            t:"A map of gains and losses",
            how:[
              "Write what changed, in one sentence.",
              "List the four directions: customers, workers, owners and the public.",
              "For each one, write a gain, a loss or “I don’t know.”",
              "Mark which entries are facts you have seen and which are guesses.",
              "Write one question that could turn a guess into a fact, and who could answer it."
            ],
            write:"The change… Customers… Workers… Owners… The public… Facts and guesses… My question, and who could answer it…"
          }
        ],
        proof:"A map with four groups, with facts and guesses marked, and one question."
      },
      read:[
        {book:"wdr2020", where:"Chapter 3 “Consequences for development”, section “Distribution of gains”", note:"Who gained from global trade in production, and who didn’t."},
        {book:"osecon", where:"Section 15.4 “Income Inequality: Measurement and Causes”", note:"How economists measure inequality, and the possible role of technology."}
      ],
      sources:[
        {t:"Philippine Daily Inquirer (July 2026), Philippine BPOs slash growth goals on AI shift", url:"https://business.inquirer.net/600460/philippine-bpos-slash-growth-goals-on-ai-shift"},
        {t:"ILO Working Paper 140 (2025), Generative AI and Jobs: A Refined Global Index of Occupational Exposure", url:"https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure"},
        {t:"Gmyrek, P., Winkler, H. and Garganta, S. (2024), Buffer or Bottleneck? Employment Exposure to Generative AI and the Digital Divide in Latin America (ILO and World Bank)", url:"https://webapps.ilo.org/static/english/intserv/working-papers/wp121/index.html"},
        {t:"ILO, Generative AI and jobs in the Philippines: Labour market exposure and policy implications", url:"https://www.ilo.org/publications/generative-ai-and-jobs-philippines-labour-market-exposure-and-policy"},
        {t:"World Bank (2020), World Development Report 2020, Chapters 3 and 6", url:"https://www.worldbank.org/en/publication/wdr2020"}
      ]
    },
    {
      id:"t7u4-l4",
      title:"Hidden workers behind AI",
      minutes:60,
      hook:{
        q:"In 1770, an inventor in Vienna showed a “machine” that could play chess. It beat many of its human opponents. How did it work?",
        options:["With hundreds of metal gears", "A strong player was hidden inside", "The opponents were paid to lose", "It copied moves from a printed book"],
        answer:1,
        reveal:"**A strong player was hidden inside.** People called the machine the Mechanical Turk. In 2005, Amazon used the same name for a website where people do small online tasks that software can’t. AI today isn’t a trick like the chess machine. But a great deal of human work is behind it, and most users never see it. This lesson shows you who does it."
      },
      goals:[
        "Name the kinds of human work behind an AI system, and find them in a real product",
        "Work out what an online task pays per hour, with unpaid time included",
        "Say what courts in Kenya have and haven’t decided about Meta",
        "Present the case for this work as an opportunity and the case that it is unfair"
      ],
      learn:[
        {
          h:"The chess player in the box",
          body:[
            {lead:"In 1770, Wolfgang von Kempelen showed his chess machine at the court in Vienna."},
            "A wooden figure in Ottoman dress sat behind a large cabinet. It moved the pieces with its own arm, and it won most of its games. It later toured Europe and the Americas. Inside the cabinet, behind false machinery, a human chess master was working in the dark.",
            "In 2005, Amazon opened a website called Mechanical Turk. Companies post small tasks that computers find hard, and people around the world do them for small payments. The name is a joke about the old machine: from the outside, it looks like software.",
            "The difference matters. The chess machine was a trick. An AI system really does compute its answers. But people prepared the examples it learned from, and people check and correct what it produces. When we say “the AI learned,” we often leave them out."
          ]
        },
        {
          h:"Who does what",
          body:[
            "This work has many names: data labeling, annotation, content review. Together they are often called [[tas-data-work|data work]].",
            {
              fig:"<svg viewBox=\"0 0 340 366\"><defs><marker id=\"t7f-u4l4\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text class=\"s\" x=\"72\" y=\"18\" text-anchor=\"middle\">the system</text><text class=\"s\" x=\"238\" y=\"18\" text-anchor=\"middle\">the people</text><rect class=\"d-gold\" x=\"10\" y=\"28\" width=\"124\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"72\" y=\"62\" text-anchor=\"middle\">1 Collect</text><rect class=\"d-panel\" x=\"150\" y=\"28\" width=\"180\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"240\" y=\"53\" text-anchor=\"middle\">write, photograph and</text><text class=\"s\" x=\"240\" y=\"70\" text-anchor=\"middle\">record examples</text><path class=\"d-ink\" d=\"M72 88 L72 106\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l4)\"/><rect class=\"d-gold\" x=\"10\" y=\"110\" width=\"124\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"72\" y=\"144\" text-anchor=\"middle\">2 Label</text><rect class=\"d-panel\" x=\"150\" y=\"110\" width=\"180\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"240\" y=\"135\" text-anchor=\"middle\">mark what is in a photo,</text><text class=\"s\" x=\"240\" y=\"152\" text-anchor=\"middle\">text or recording</text><path class=\"d-ink\" d=\"M72 170 L72 188\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l4)\"/><rect class=\"d-gold\" x=\"10\" y=\"192\" width=\"124\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"72\" y=\"226\" text-anchor=\"middle\">3 Train, adjust</text><rect class=\"d-panel\" x=\"150\" y=\"192\" width=\"180\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"240\" y=\"217\" text-anchor=\"middle\">rank answers, write</text><text class=\"s\" x=\"240\" y=\"234\" text-anchor=\"middle\">better ones</text><path class=\"d-ink\" d=\"M72 252 L72 270\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l4)\"/><rect class=\"d-gold\" x=\"10\" y=\"274\" width=\"124\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"72\" y=\"308\" text-anchor=\"middle\">4 Use</text><rect class=\"d-panel\" x=\"150\" y=\"274\" width=\"180\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"240\" y=\"299\" text-anchor=\"middle\">check errors, review</text><text class=\"s\" x=\"240\" y=\"316\" text-anchor=\"middle\">harmful content</text><text class=\"s\" x=\"170\" y=\"356\" text-anchor=\"middle\">Corrections go back to steps 1 to 3.</text></svg>",
              alt:"Four stages of an AI system, with the people at each stage. One, collect: people write, photograph and record examples. Two, label: people mark what is in a photo, text or recording. Three, train and adjust: people rank answers and write better ones. Four, use: people check errors and review harmful content. Corrections go back to steps one to three.",
              cap:"There are people at every stage."
            },
            "Some of this is skilled, well-paid work. Doctors mark tumors on scans, and linguists correct translations. Some of it is [[tas-microwork|microwork]]: very small tasks, paid one by one. And some of it is painful. [[content-moderation|Content moderators]] look at violence and abuse all day, so that you don’t have to.",
            "How many people do this? Nobody knows exactly. In 2023, the World Bank estimated that between 154 and 435 million people did some kind of online gig work, from design to data labeling. The wide range shows how hard this work is to count."
          ]
        },
        {
          h:"Kenya: the courts and the companies",
          body:[
            "Nairobi is a center for this work, and its courts are deciding questions that nobody had answered before. A company called Sama reviewed Facebook posts there for Meta until 2023. It also labeled data for AI companies.",
            {
              table:[
                ["When", "What happened"],
                ["May 2022", "A former moderator, Daniel Motaung, sued Sama and Meta over working conditions, mental health support and union rights"],
                ["January 2023", "*Time* magazine reported that Kenyan workers had labeled disturbing texts for OpenAI, through Sama, for less than $2 an hour. Sama disagreed with some of its figures"],
                ["March 2023", "More than 180 moderators sued over how they lost their jobs"],
                ["September 2024", "The Court of Appeal rejected Meta’s appeal: Kenyan courts can hear the case"],
                ["April 2026", "Sama announced that more than 1,100 workers would lose their jobs after a contract with Meta ended"]
              ]
            },
            "Read the rulings carefully. The courts have decided **who can be sued in Kenya**. They haven’t decided whether the workers’ main claims are true. In April 2026, the labor court ordered a Meta manager to answer questions in court about a written statement for the company. That was a step toward a trial, and the court gave no verdict on the claims. Meta argues that it has no office for this business in Kenya and didn’t employ the moderators: Sama did. As of December 2026, we found no final judgment on the claims themselves.",
            "The question matters far outside Kenya. If a company buys work through a supplier, how much responsibility does it have for the people who do it?"
          ]
        },
        {
          h:"Your turn 1: what does the task pay?",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** imagine a platform that pays 3 cents (0.03 dollars) for each photo you label. You label 120 photos in 45 minutes. Before that, you spent 30 minutes looking for tasks and 15 minutes on an unpaid test. What do you earn per hour of paid tasks, and per hour of your real time?",
            {
              ex:"120 × 0.03 = 3.60 dollars. The labeling took 45 minutes, or 0.75 hours, so the platform could say it pays 3.60 ÷ 0.75 = 4.80 dollars an hour. But my real time was 45 + 30 + 15 = 90 minutes, or 1.5 hours. 3.60 ÷ 1.5 = 2.40 dollars an hour, which is half as much.",
              label:"Model answer"
            },
            "When you read about pay for online tasks, ask which hours were counted. Then compare the figure with local wages and prices. The same amount can be low in one country and above average in another."
          ]
        },
        {
          h:"Workers as makers and organizers",
          body:[
            "Data workers aren’t just passive. They organize, build tools and start companies.",
            {
              list:[
                "**United States and India:** in 2008, researcher Lilly Irani and others built Turkopticon, a tool that let Mechanical Turk workers warn each other about unfair customers. Volunteers kept it running for ten years.",
                "**India:** a nonprofit called Karya pays people in rural areas to record and check speech in Indian languages. It says that it pays up to 20 times the minimum wage. The recordings help to build tools in languages that big companies have often ignored.",
                "**Kenya:** in 2023, moderators voted to form a union, and data labelers have started an association of their own.",
                "**Venezuela:** during the economic crisis, many people turned to labeling work because it paid in dollars. Researchers have described both sides: income when there was little else, and pay that fell with no warning."
              ]
            }
          ]
        },
        {
          h:"Opportunity or unfair deal?",
          body:[
            "Both of these cases are made by serious people, including some data workers themselves.",
            {
              table:[
                ["“These jobs open doors”", "“These jobs aren’t fair”"],
                ["Many workers choose them because the pay or the conditions are better than in other local jobs", "Having no better choice isn’t the same as a fair deal, when the buyer is one of the richest companies in the world"],
                ["They bring foreign income, office skills and first jobs to people whom employers often don’t hire", "The work often leads nowhere. Contracts are short, and one lost customer can end a thousand jobs"],
                ["If rules in one country raise costs too fast, buyers will move the work elsewhere", "Buyers move the work wherever protection is weakest, so countries need common rules"],
                ["Good suppliers offer counseling and stable pay, and buyers can choose them", "Workers who review harmful content report lasting harm, and secrecy contracts stop them from talking about it"]
              ]
            },
            "**What could change a mind?** Follow the same workers for several years. Compare their pay, health and next jobs with those of similar people who did other work. There is little research of this kind so far.",
            "Separate the facts from the values here. “How much did they earn per hour of real time?” is a question of fact. “How much should they earn?” isn’t."
          ]
        },
        {
          h:"Your turn 2: find the people",
          body:[
            {h:"Your turn 2"},
            "Choose one: a phone keyboard that turns speech into text, a map that warns about traffic or a social media app that hides violent videos. Use the four stages in the picture. Who might work at each one?",
            {
              ex:"Speech to text. Collect: people with different accents read sentences aloud. Label: people listen and write down exactly what was said. Train and adjust: people compare two versions and choose the better one. Use: people check a sample of errors, if the settings and the law allow recordings to be kept. I don’t know who did this work for my phone, so I could look for the company’s report on its suppliers.",
              label:"Model answer"
            },
            "“Might” is important. You are making a careful guess about the kinds of work. You aren’t claiming to know what one company did."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What it is"],
                ["“Select all the pictures with traffic lights”", "Some tests like this have also been used to label images"],
                ["Thumbs up or down under an AI answer", "A small, unpaid piece of feedback. The settings may let you say how it is used"],
                ["A company’s promise of “responsible AI”", "Look for its suppliers. Does it say anything about their pay and support?"]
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
                ["“AI learns by itself”", "It learns from examples that people made, chose or corrected"],
                ["“The court ruled that Meta is guilty”", "The rulings so far are about whether Kenyan courts can hear the cases"],
                ["“All data work is badly paid”", "Pay runs from cents per task to expert rates. Say which work you mean"],
                ["“Two dollars an hour” with no context", "Give the date, the country, the hours counted and a local comparison"]
              ]
            },
            {key:"When a product seems automatic, ask: who prepared it, who checks it and what were they paid?"}
          ]
        },
        {h:"Key terms", body:[{terms:["tas-data-work", "tas-microwork", "ghost-work", "content-moderation"]}]}
      ],
      try:[
        {
          id:"t7u4-l4-x1",
          after:1,
          type:"match",
          q:"Match each piece of work with the stage of building AI.",
          pairs:[
            ["Reading 200 sentences aloud in Swahili for a recording", "Collect", "Each recorded sentence gives the system a new example to learn from."],
            ["Drawing a box around every bicycle in a street photo", "Label", "The box tells the system where the bicycle is in the picture."],
            ["Choosing the better of two answers to the same question", "Train and adjust", "When people rank answers, the system learns which ones they prefer."],
            ["Reviewing posts that users have reported as violent", "Use", "The product is already running, and people check the posts that it can’t judge."]
          ]
        },
        {
          id:"t7u4-l4-x2",
          after:3,
          type:"number",
          q:"Suppose a worker earns 9 dollars for tasks that take 2 hours. The worker also spends 1 hour searching for tasks and redoing work that was refused. What is the pay per hour of real time, in dollars?",
          answer:3,
          tol:0.02,
          unit:"dollars an hour",
          why:"The worker really spends 2 + 1 = 3 hours, so the pay is 9 ÷ 3 = **3 dollars** an hour. Without the unpaid hour, it would look like 4.50.",
          wrongs:[
            {v:4.5, tol:0.02, why:"You counted only the 2 paid hours. The worker also spends time searching for tasks and redoing work."},
            {v:9, tol:0.02, why:"9 dollars is the pay for the whole job, not for one hour."},
            {v:27, tol:0.1, why:"You multiplied the pay by the hours. Divide it by the hours to get the pay for one hour."}
          ],
          hint2:"Add up all the time first, including the unpaid part."
        },
        {
          id:"t7u4-l4-x3",
          after:2,
          type:"mcq",
          q:"In a case brought by content moderators against Meta, what did Kenya’s Court of Appeal decide in September 2024?",
          options:[
            {t:"Meta must pay the moderators for harm to their health", why:"The court didn’t decide the main claims, and it didn’t order Meta to pay for harm."},
            {t:"Sama, a contractor, was the moderators’ only employer, not Meta", why:"Meta argues something close to this, but the court didn’t accept it as a reason to stop the case."},
            {t:"Kenyan courts can hear the case against Meta", ok:true, why:"The ruling was only about where the case can be heard, and the court said that Kenyan judges can hear it."},
            {t:"Content moderation is illegal in Kenya", why:"No court said that content moderation is illegal. The case is about working conditions and dismissals."}
          ]
        },
        {
          id:"t7u4-l4-x4",
          after:5,
          type:"sort",
          q:"Is it mainly a question of fact, or a question of values?",
          buckets:["Fact: evidence could answer it", "Value: people must decide"],
          items:[
            {t:"How many hours a week do moderators in one city work?", b:0, why:"You can find out by counting the hours that moderators work."},
            {t:"Should a rich company pay the same rate in every country?", b:1, why:"Evidence can help here, but the answer to a “should” question depends on what people think is fair."},
            {t:"Did pay rise after the workers formed an association?", b:0, why:"You can compare the pay before and after, although it may be hard to prove what caused a change."},
            {t:"Is a job fair if a person freely chose it?", b:1, why:"People can mean different things by “fair” and “freely,” so evidence alone can’t answer this."},
            {t:"Do former moderators report more health problems than similar workers?", b:0, why:"A careful study could compare the health of the two groups."}
          ]
        },
        {
          id:"t7u4-l4-x5",
          after:5,
          type:"mcq",
          q:"Some say data work, such as labeling images for AI, opens doors. Which sentence gives the strongest form of that view?",
          options:[
            {t:"Workers in poor countries should be grateful for any job", why:"A serious defender of this view wouldn’t say this. It insults the workers and gives no reason."},
            {t:"It often pays better than local alternatives and gives a first office job", ok:true, why:"The sentence names two benefits, better pay and a first office job, and you could check both with evidence."},
            {t:"Critics only want to stop technology", why:"The sentence attacks the critics but doesn’t give any argument for data work."},
            {t:"Nobody has ever been harmed by this work", why:"Some people have been harmed by this work. You can make a strong case for it without denying that."}
          ]
        },
        {
          id:"t7u4-l4-x6",
          after:8,
          type:"spot",
          q:"Practice text: a post about data workers. Tap the parts that need a correction or more information.",
          ask:"needs a correction or more information",
          parts:[
            {t:"AI systems use examples that people have labeled.", flag:false, why:"Many AI systems do use examples like these, and the post doesn’t claim more than that."},
            " ",
            {t:"Every data worker in the world earns 2 dollars an hour.", flag:true, why:"Pay is very different from place to place. The well-known report was about one project in Kenya."},
            " ",
            {t:"A Kenyan court has found Meta guilty of harming its moderators.", flag:true, why:"The courts have ruled that the cases can be heard, but they haven’t decided the claims yet."},
            " ",
            {t:"Some workers have formed associations.", flag:false, why:"Workers have formed associations in Kenya, for example, so this is correct."},
            " ",
            {t:"The work pays well.", flag:true, why:"The post should say what the pay is compared with, where the work is and which hours are counted."}
          ]
        },
        {
          id:"t7u4-l4-x7",
          type:"explain",
          q:"A friend says, “This app is fully automatic. No people are involved.” Explain where people may be involved, in a friendly way.",
          size:"3–5 sentences",
          model:"The app may give its answer with no person watching, so I see why it feels automatic. But systems like this usually learn from examples that people wrote, recorded or labeled. People often rank its answers during training, and others check errors or remove harmful content later. I don’t know who did that work for this app. The company’s website may say something about its suppliers.",
          points:[
            "Accepts the part that is true: the app may answer without a person at that moment",
            "Names at least two kinds of human work",
            "Uses careful words such as “may” or “usually”",
            "Says how you could find out more"
          ]
        }
      ],
      apply:{
        intro:"Write to a company, or prepare a question for a meeting. You don’t have to send anything.",
        tasks:[
          {
            t:"Three questions for a supplier of AI",
            how:[
              "Choose a product that uses AI, at work, at school or at home.",
              "Write one question about **pay**: which hours are counted?",
              "Write one question about **conditions**: for example support for people who review harmful content.",
              "Write one question about **proof**: who checks, and is the report public?",
              "Keep the tone polite and neutral. You are asking for information, and you aren’t accusing anyone."
            ],
            write:"The product… My question about pay… My question about conditions… My question about proof… What a good answer would include…"
          }
        ],
        proof:"Three polite, specific questions and a note on what a good answer would include."
      },
      read:[{book:"datafem", where:"Chapter 7 “Show Your Work”, sections “The Invisible Labor of Data Science” and “Crediting Data Work”", note:"Two researchers argue that data projects should name everyone who worked on them. The authors take a clear side."}],
      sources:[
        {t:"IEEE Spectrum, Untold History of AI: When Charles Babbage Played Chess With the Original Mechanical Turk", url:"https://spectrum.ieee.org/untold-history-of-ai-charles-babbage-and-the-turk"},
        {t:"World Bank (2023), Working Without Borders: The Promise and Peril of Online Gig Work", url:"https://openknowledge.worldbank.org/entities/publication/ebc4a7e2-85c6-467b-8713-e2d77e954c6c"},
        {t:"Conflict of Laws (2026), Jurisdiction over Meta Inc. in Kenyan courts: three ongoing lawsuits", url:"https://conflictoflaws.net/2026/jurisdiction-over-meta-inc-in-kenyan-courts-three-ongoing-lawsuits/"},
        {t:"Capital FM (April 27, 2026), Court backs Facebook moderators in case against Meta, Sama", url:"https://capitalfm.africa/court-backs-facebook-moderators-in-case-against-meta-sama/"},
        {t:"Time (January 2023), report on OpenAI, Sama and Kenyan workers", url:"https://time.com/6247678/openai-chatgpt-kenya-workers/"},
        {t:"TechCabal (April 16, 2026), Sama to lay off over 1,100 Kenyan workers after Meta contract ends", url:"https://techcabal.com/2026/04/16/sama-lay-off-kenyan-workers-meta/"},
        {t:"Forbes India (2025), Why Karya’s Manu Chopra, Safiya Husain pay people handsomely to speak local languages", url:"https://www.forbesindia.com/article/ai-special-2025/why-karyas-manu-chopra-safiya-husain-pay-people-handsomely-to-speak-local-languages/96181/1"},
        {t:"MIT Technology Review (April 20, 2022), report on AI data labelers in Venezuela", url:"https://www.technologyreview.com/2022/04/20/1050392/ai-industry-appen-scale-data-labels/amp/"}
      ]
    },
    {
      id:"t7u4-l5",
      title:"Platform and gig work",
      minutes:60,
      hook:{
        q:"Courts in three countries were asked nearly the same question: do people who drive with Uber have the rights of workers? By the end of 2026, what had they answered?",
        options:["All three said yes", "All three said no", "Two said yes, and one hadn’t decided", "One said yes, and two said no"],
        answer:2,
        reveal:"**Two said yes, and one hadn’t decided.** The top courts of the United Kingdom (2021) and New Zealand (2025) gave the drivers in their cases rights. Brazil’s top court ended 2026 without a decision and moved its case to 2027. The app was much the same, but the laws and the categories were different. This lesson shows what judges look at, and why so much depends on one word."
      },
      goals:[
        "Explain why a worker’s legal status matters, and compare three models",
        "Use the facts judges look at to describe a working relationship",
        "Work out what gig work pays after costs",
        "Present the strongest case for flexibility and for protection"
      ],
      learn:[
        {
          h:"Four drivers and a top court",
          body:[
            {lead:"On November 17, 2025, New Zealand’s Supreme Court ruled on the case of four Uber drivers."},
            "Uber’s contracts called the drivers independent business people. The court looked behind the contract, at how the work was really done. It decided that the four were employees while they were working with the app. The drivers’ union celebrated the end of a court case that had taken four years. Critics, including a business-friendly research group, said that the court had missed how freely drivers choose their hours.",
            "The story didn’t end there. In February 2026, New Zealand’s parliament changed the law. A person now counts as a contractor if the written contract and the work meet certain conditions. For example, the person may work for others and may refuse extra work. Supporters say that this gives businesses certainty. Unions say that it weakens workers’ rights.",
            "In August 2026, the drivers’ union announced a settlement with Uber that covers more than 1,600 drivers’ claims. Each driver receives a separate offer. So the older claims may end in payments, and new cases may end differently.",
            "{{platform-labour}} explains what platform work is and lists the newest rules. This lesson goes one step further: how do you decide what somebody **is**, and what follows from the answer?"
          ]
        },
        {
          h:"One word, many rights",
          body:[
            "Your [[tas-worker-status|worker status]] is the legal category of your work. It decides which rights you have. Many countries have two categories, and some have a third one in the middle.",
            {
              fig:"<svg viewBox=\"0 0 340 330\"><rect class=\"d-gold\" x=\"10\" y=\"10\" width=\"320\" height=\"84\" rx=\"9\" stroke-width=\"2\"/><text x=\"24\" y=\"33\">Self-employed (contractor)</text><text class=\"s\" x=\"24\" y=\"54\">You set prices and find your customers.</text><text class=\"s\" x=\"24\" y=\"72\">You carry the costs and the risk.</text><text class=\"s\" x=\"24\" y=\"88\">Few or no work rights.</text><rect class=\"d-lup\" x=\"10\" y=\"106\" width=\"320\" height=\"84\" rx=\"9\" stroke-width=\"2\"/><text x=\"24\" y=\"129\">A middle category (some countries)</text><text class=\"s\" x=\"24\" y=\"150\">UK “workers,” Singapore’s platform workers.</text><text class=\"s\" x=\"24\" y=\"168\">Some rights, for example minimum pay</text><text class=\"s\" x=\"24\" y=\"184\">or injury insurance.</text><rect class=\"d-sage\" x=\"10\" y=\"202\" width=\"320\" height=\"84\" rx=\"9\" stroke-width=\"2\"/><text x=\"24\" y=\"225\">Employee</text><text class=\"s\" x=\"24\" y=\"246\">The company directs the work.</text><text class=\"s\" x=\"24\" y=\"264\">It carries most of the business risk.</text><text class=\"s\" x=\"24\" y=\"280\">The full set of work rights.</text><text class=\"s\" x=\"170\" y=\"312\" text-anchor=\"middle\">Top to bottom: more control by the company</text></svg>",
              alt:"Three categories from top to bottom, with more control by the company at each step. Self-employed: you set prices, find customers and carry the risk, with few or no work rights. A middle category in some countries, such as UK workers and Singapore’s platform workers, with some rights. Employee: the company directs the work and carries most of the risk, with the full set of rights.",
              cap:"The names and rights differ from country to country."
            },
            "Think about who carries the cost when something goes wrong. An employee with a cold may get sick pay. A contractor with a cold earns nothing that day. When business is slow, an employer still pays the staff who are at work. A driver waiting for an order usually isn’t paid. Risk is part of the price of a job, although no app shows it."
          ]
        },
        {
          h:"What judges look at",
          body:[
            "The label in the contract is only a start. In 2021, the UK Supreme Court found that Uber drivers were “workers,” with rights such as minimum pay and paid holidays. The judges looked at facts like these:",
            {
              table:[
                ["Question", "Points toward control by the company", "Points toward independence"],
                ["Who sets the price?", "The app fixes it", "The worker does, or bargains with the customer"],
                ["Can you refuse work?", "Yes, but refusing often brings a penalty", "Yes, with no effect on later offers"],
                ["Who chooses how the work is done?", "Ratings and rules set the standard", "The worker chooses the method"],
                ["Whose customer is it?", "The app hides contact details", "The worker keeps the customer for the future"]
              ]
            },
            "No single answer decides the case. Judges weigh them all together. The same platform may also have different rules in different cities, so a ruling about one app doesn’t cover every app."
          ]
        },
        {
          h:"The map in December 2026",
          body:[
            {
              table:[
                ["Place", "What has happened", "Status"],
                ["European Union", "A 2024 directive tells countries to presume employment where the facts show control. The deadline was December 2, 2026", "The European trade union confederation says that only 4 of 27 countries were ready on time"],
                ["Singapore", "Since January 1, 2025, “platform workers” are a separate legal group, with injury insurance, retirement savings and the right to be represented", "In force"],
                ["Brazil", "The Supreme Federal Court is considering whether app drivers are employees", "Moved to 2027"],
                ["New Zealand", "The 2025 ruling for four drivers, then a new test for contractors in February 2026", "The new law is in force. A settlement covers older claims"],
                ["The world", "The ILO’s Convention No. 193 (June 2026) sets basic rights for platform workers, whatever their status", "It binds only countries that ratify it. By December 2026, we had found no ratification. The Philippines said in August that it planned to"]
              ]
            },
            "Notice the different routes. A court can stretch an old category. A parliament can add a new one, as Singapore did. Or, like the ILO, a rule can attach some rights to the work itself, so that the category matters less."
          ]
        },
        {
          h:"Your turn 1: what is left after costs?",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** imagine a delivery rider. In one week, customers pay 600 for deliveries, in local money. The platform keeps 25%. The rider pays 60 for fuel, 15 for phone data and 35 for repairs. The rider worked 40 hours, including 12 hours of waiting. What does the rider earn per hour?",
            {
              ex:"The platform keeps 25% of 600, which is 150, so 450 is left. The costs are 60 + 15 + 35 = 110, so 340 is left. 340 ÷ 40 hours = 8.50 an hour. If I counted only the 28 delivery hours, I would get about 12.14, and that would hide the waiting.",
              label:"Model answer"
            },
            "Two honest people can report 8.50 and 12.14 for the same week. Always ask: before or after costs, and with or without waiting time?"
          ]
        },
        {
          h:"Flexibility and protection: each side’s best case",
          body:[
            {
              table:[
                ["“Keep it flexible and independent”", "“This is work, and it needs protection”"],
                ["Many people value choosing their hours each day. A 2019 study of Uber drivers estimated that they would need much higher pay to accept fixed shifts. (One author had worked for Uber)", "Flexible hours and basic rights can exist together. Employers can offer both, and some do"],
                ["The work is open to people whom employers often refuse: students, carers, new migrants", "People with few other choices are the ones who most need protection"],
                ["If every worker costs more, platforms may offer less work, raise prices or leave small towns", "If platforms don’t pay for injury and old age, families and taxpayers do"],
                ["Different people want different things, so one rule won’t fit a student and a full-time driver", "A platform that sets prices and removes people already acts like a boss, so it should have a boss’s duties"]
              ]
            },
            "**What could change a mind?** Look at places that changed their rules. Did the number of workers fall? Did pay per hour rise after costs? Were hours still flexible? Studies of Spain, which passed a law for delivery riders in 2021, are one place to start.",
            "You may notice that the sides partly agree. Both want people to have good work and choices. They disagree about who should pay when things go wrong."
          ]
        },
        {
          h:"Your turn 2: describe before you decide",
          body:[
            {h:"Your turn 2"},
            "**Practice case:** imagine a cleaning app. Cleaners choose which days to be available. The app sets the price. A cleaner who refuses three jobs in a week gets fewer offers. Cleaners bring their own materials and may work for other apps. Customers rate them, and nobody may exchange phone numbers.",
            "Use the four questions in the table. Which facts point toward control, and which toward independence? Don’t give a verdict.",
            {
              ex:"Toward control: the app sets the price, refusing jobs reduces later offers, ratings set the standard, and the cleaner can’t keep the customer. Toward independence: the cleaner chooses the days, brings the materials and may work for other apps. A court would weigh all of this under its own country’s law. I would also like to know who pays if something is broken.",
              label:"Model answer"
            }
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to look at"],
                ["A delivery app’s receipt", "How much is the fee, and does the app say what the rider receives?"],
                ["A contract that says “independent partner”", "Who sets the price, the hours and the rules?"],
                ["An advertisement: “Earn up to 30 an hour!”", "“Up to” gives the best case. Before or after costs?"]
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
                ["“The contract says contractor, so that settles it”", "In many countries, courts look at how the work is really done"],
                ["“Uber drivers are employees now”", "Where, under which law, and which drivers?"],
                ["“Gig workers all want to be employees,” or “none of them do”", "Surveys and unions report different wishes. Ask who was asked, and by whom"],
                ["“The ILO convention protects every platform worker”", "It binds countries that ratify it, and they must then put it into their own law"]
              ]
            },
            {key:"Look at the facts of the work before the name of the contract."}
          ]
        },
        {h:"Key terms", body:[{terms:["platform-work", "tas-worker-status", "tas-employment-presumption"]}]}
      ],
      try:[
        {
          id:"t7u4-l5-x1",
          after:0,
          type:"mcq",
          q:"What did New Zealand’s Supreme Court decide in November 2025?",
          options:[
            {t:"Everyone who works through any app is an employee", why:"The case was about four Uber drivers, not about every app or every worker."},
            {t:"Four Uber drivers were employees while they worked with the app", ok:true, why:"The ruling was only about those four drivers and how their work was done."},
            {t:"Uber may no longer operate in New Zealand", why:"The court decided whether the drivers were employees. It didn’t ban Uber."},
            {t:"The drivers’ contract settled the question", why:"The court looked at how the work was done in practice, not only at the contract."}
          ]
        },
        {
          id:"t7u4-l5-x2",
          after:2,
          type:"sort",
          q:"Does each fact point toward control by the platform, or toward the worker’s independence?",
          buckets:["Control by the platform", "Independence of the worker"],
          items:[
            {t:"The app sets the price of every trip", b:0, why:"People who run their own business usually set their own prices."},
            {t:"The worker has three regular customers and sends them invoices", b:1, why:"A worker who finds and keeps their own customers looks like an independent business."},
            {t:"A low rating leads to a blocked account", b:0, why:"The platform decides what rating is good enough, and it can stop the person from working."},
            {t:"The worker may send a friend to do the job", b:1, why:"Someone with an independent business can usually choose who does the work."},
            {t:"The worker hears where the trip goes only after accepting it", b:0, why:"A business owner would need to know this before accepting, but the platform keeps it back."}
          ]
        },
        {
          id:"t7u4-l5-x3",
          after:4,
          type:"number",
          q:"Imagine a driver whose customers pay 800 in a week. The platform keeps 20%. Fuel and other costs are 160. The driver works 48 hours, including 10 hours of waiting. What are the earnings per hour?",
          answer:10,
          tol:0.05,
          unit:"per hour",
          why:"The platform takes 20% of 800, which is 160, so 640 is left. Take away 160 for costs, and you have 480. 480 ÷ 48 = **10** per hour.",
          wrongs:[
            {v:16.67, tol:0.05, why:"You divided the full 800 by 48. Take off the platform’s share and the costs first."},
            {v:13.33, tol:0.05, why:"You took off only one of the two amounts. The platform’s share and the costs are 160 each."},
            {v:12.63, tol:0.05, why:"You left out the 10 hours of waiting, but the driver was working then too."}
          ],
          hint2:"Two things come off the 800. Then use all 48 hours."
        },
        {
          id:"t7u4-l5-x4",
          after:3,
          type:"match",
          q:"Match each one with where its rules on platform workers stood at the end of 2026.",
          pairs:[
            ["Singapore", "Parliament created a separate legal group", "Singapore’s law gives platform workers some rights without calling them employees."],
            ["European Union", "Countries must presume employment where facts show control", "If the facts show control, the platform has to prove that the person is independent."],
            ["Brazil", "The top court hadn’t decided by the end of 2026", "The case in Brazil was moved to 2027."],
            ["ILO", "Basic rights follow the work, whatever the status", "The ILO’s convention applies in countries that ratify it."]
          ]
        },
        {
          id:"t7u4-l5-x5",
          after:5,
          type:"mcq",
          q:"Someone says drivers should stay independent contractors. Which reply from the other side deals with the argument itself?",
          options:[
            {t:"“You must be paid by the platforms”", why:"The reply attacks the person and doesn’t answer the argument."},
            {t:"“Flexible hours and basic rights can exist together”", ok:true, why:"Supporters of independent contracts often say that rights would end flexibility, and this reply answers that point."},
            {t:"“Everybody knows that gig work is terrible”", why:"“Everybody knows” isn’t evidence, and many workers would disagree."},
            {t:"“Nobody really wants to choose their own hours”", why:"Studies and many workers say that people do want to choose their hours, and this reply just denies it."}
          ]
        },
        {
          id:"t7u4-l5-x6",
          after:7,
          type:"spot",
          q:"Practice text: an advertisement for delivery riders. Tap the parts that leave out something a rider needs to know.",
          ask:"leaves out something important",
          parts:[
            {t:"Earn up to 25 an hour!", flag:true, why:"“Up to” gives only the best case. Riders can’t tell whether costs and waiting time are included."},
            " ",
            {t:"You choose your days in the app.", flag:false, why:"The rule is clear, and choosing your own days is a real advantage for many people."},
            " ",
            {t:"You need your own bicycle and phone.", flag:false, why:"Riders learn before they start that they have to pay for a bicycle and a phone."},
            " ",
            {t:"Riders with good ratings get more orders.", flag:true, why:"The advertisement doesn’t say what happens to riders with lower ratings, or how much ratings change the income."},
            " ",
            {t:"You are fully insured.", flag:true, why:"Riders need to know what they’re insured against, and by whom. Injury, theft and damage are different things."}
          ]
        },
        {
          id:"t7u4-l5-x7",
          type:"explain",
          q:"A student who works for a delivery app says, “I love the freedom. New rules would only ruin it.” Explain the best argument for protection, and show that you understood the student’s point.",
          size:"3–5 sentences",
          model:"I can see why the freedom matters: you can work around your exams, and a fixed shift wouldn’t allow that. People who want protection usually don’t want to take the freedom away. They worry about the rider who is hit by a car or gets sick, and then has no income. They argue that the platform should share that cost, because it sets the prices and earns from every order. Some rules, such as Singapore’s, try to add insurance and keep flexible hours. We could look at whether riders there still have as much choice.",
          points:[
            "Repeats the student’s point fairly before answering",
            "Gives a specific reason for protection, such as injury or illness",
            "Says that flexibility and some protection may exist together",
            "Mentions evidence that could test the claim, and gives no order about what to think"
          ]
        }
      ],
      apply:{
        intro:"Look at one kind of platform work in your area: rides, deliveries, cleaning, care or online tasks. Use public information, such as the platform’s terms or an advertisement.",
        tasks:[
          {
            t:"A fact sheet in four questions",
            how:[
              "Who sets the price?",
              "What happens if the worker refuses a job?",
              "Who chooses how the work is done?",
              "Who can contact the customer later?",
              "Add one line about risk: who pays if the worker is ill or hurt?",
              "Mark anything you couldn’t find. A missing answer is useful information too."
            ],
            write:"The work… Price… Refusing… Method… Customers… Risk… What I couldn’t find…"
          }
        ],
        proof:"A fact sheet that describes the work, with no verdict and with the gaps marked."
      },
      read:[
        {book:"osecon", where:"Section 14.2 “Wages and Employment in an Imperfectly Competitive Labor Market”", note:"What happens to pay when workers have few employers to choose from."},
        {book:"soc", where:"Section 18.2 “Globalization and the Economy”"}
      ],
      sources:[
        {t:"1News (November 17, 2025), Supreme Court dismisses Uber appeal, says drivers are employees", url:"https://www.1news.co.nz/2025/11/17/supreme-court-dismisses-uber-appeal-says-drivers-are-employees/"},
        {t:"New Zealand Legislation, Employment Relations Amendment Act 2026", url:"https://legislation.govt.nz/act/public/2026/4/en/latest/"},
        {t:"Employers.co.nz (August 2026), Uber contractors or employees: news", url:"https://www.employers.co.nz/uber-contractors-or-employees-news-aug-2026-newsitem.aspx"},
        {t:"The New Zealand Initiative, Analysing Uber: the critical point the Supreme Court failed to properly consider", url:"https://www.nzinitiative.org.nz/reports-and-media/opinion/analysing-uber-the-critical-point-the-supreme-court-failed-to-properly-consider"},
        {t:"European Trade Union Confederation (December 2026), 23 member states fail to deliver platform work directive", url:"https://www.etuc.org/en/pressrelease/23-member-states-fail-deliver-platform-work-directive"},
        {t:"ILO (2026), Convention No. 193 concerning decent work in the platform economy", url:"https://www.ilo.org/sites/default/files/2026-06/ILC114-Instrument%20C.193-EN.pdf"},
        {t:"ILO policy brief (June 2025), Platform Work Associations and the Platform Workers Act: evolving protections for platform workers in Singapore", url:"https://www.ilo.org/sites/default/files/2025-06/Policy%20Brief%20ACTRAV_Evolving%20protections%20for%20platform%20workers%20in%20Singapore_LAY4.pdf"},
        {t:"TV SIM Brasil (December 20, 2026), STF encerra o ano sem decidir sobre uberização e pejotização", url:"https://tvsimbrasil.com.br/brasil/politica/noticia/2026/12/20/stf-encerra-ano-sem-decidir-uberizacao-pejotizacao"},
        {t:"Chen, M. K., Chevalier, J., Rossi, P. and Oehlsen, E. (2019), The Value of Flexible Work: Evidence from Uber Drivers, Journal of Political Economy", url:"https://papers.ssrn.com/abstract=2946702"}
      ]
    },
    {
      id:"t7u4-l6",
      title:"Managed by software",
      minutes:60,
      hook:{
        q:"In a warehouse in France, a scanner recorded when a worker stored two items less than 1.25 seconds apart. The privacy regulator fined the company 32 million euros over this and other tracking. What did France’s top administrative court do in December 2025?",
        options:["It confirmed the whole fine", "It canceled the fine completely", "It cut the fine to 15 million euros", "It doubled the fine"],
        answer:2,
        reveal:"**It cut the fine to 15 million euros.** The court said that the three speed and pause measures could be lawful. It also agreed with the regulator that keeping all the data for 31 days went too far. So the question isn’t simply “Is tracking allowed?” This lesson shows you how to ask better ones: which data, for what purpose, for how long, and who can object?"
      },
      goals:[
        "Name four things software can do in the place of a manager",
        "Explain what European regulators and courts have accepted and refused in two real cases",
        "Judge a workplace measure with five questions",
        "Write a clear, fair message about an automated decision"
      ],
      learn:[
        {
          h:"One and a quarter seconds",
          body:[
            {lead:"In a large warehouse, a scanner in a worker’s hand records almost every movement of goods."},
            "At Amazon’s warehouses in France, the software turned these records into measures of each worker. In December 2023, the French privacy regulator, the CNIL, fined Amazon France Logistique 32 million euros. The company appealed. On December 23, 2025, the Conseil d’État, the top court for such cases, gave a mixed answer.",
            {
              table:[
                ["Measure or practice", "What it is", "What the court said"],
                ["“Stow machine gun”", "Two items stored less than 1.25 seconds apart", "It can be lawful, because it helps to find mistakes. It doesn’t force workers to hurry unreasonably"],
                ["“Idle time”", "A scanner not used for more than 10 minutes in a row", "It can be lawful. It doesn’t cover protected breaks"],
                ["“Latency”", "Short gaps at the start and end of a shift, and around breaks", "It can be lawful"],
                ["Keeping every measure for 31 days", "Detailed records of each worker", "Unlawful. The company didn’t show that it needed them for so long"],
                ["Information for temporary workers", "What workers were told about their data", "Not good enough. The company didn’t dispute this point"]
              ]
            },
            "Each side won something. The company had said that such tools are normal in its industry and keep orders correct. The regulator had said that the tracking put people under constant pressure. The court drew a line between **measuring** and **keeping more than you need**. The rule behind that line is called [[data-minimization|data minimization]]."
          ]
        },
        {
          h:"Four jobs of an invisible manager",
          body:[
            "Using software to do a manager’s work is called [[algorithmic-management|algorithmic management]]. It started with ride and delivery apps. Today you can find parts of it in warehouses, stores, call centers, hospitals and offices.",
            {
              table:[
                ["The software can…", "Example", "A possible benefit", "A possible problem"],
                ["Assign work", "It sends the nearest rider", "Less waiting", "Nobody can explain why you got the worst shifts"],
                ["Measure", "It counts calls per hour", "Good work is noticed", "It counts what is easy to count, not what matters"],
                ["Set pay", "It changes the price every few minutes", "More pay at busy times", "You can’t predict your income"],
                ["Punish or remove", "It blocks an account", "Fast action against real danger", "A mistake can take away your income at once"]
              ]
            },
            "The third job, setting pay, deserves a closer look. An [[tas-algorithmic-wage|algorithmic wage]] is pay that a formula sets again and again, using data such as demand, place or a worker’s past choices. The law scholar Veena Dubal has argued that it can lead to different pay for the same work, without anyone knowing. Platforms answer that changing prices bring workers to the places where customers need them."
          ]
        },
        {
          h:"When the software says goodbye",
          body:[
            "In August 2026, news broke that the Dutch privacy regulator had fined Uber almost 825 million euros. The case began with complaints from 171 drivers in France.",
            "The regulator found that Uber had blocked drivers’ accounts by fully automated decisions between 2018 and 2022, over suspected fraud or low ratings. The drivers lost income while they were blocked. European law limits important decisions made only by software, and it gives people a right to human review. According to the regulator, Uber has stopped the violations. Uber has appealed, and as of December 2026 we found no final court decision.",
            "Losing an account in this way is called [[tas-deactivation|deactivation]]. For a platform it is a safety tool. For a worker it can feel like being fired by a machine.",
            {
              fig:"<svg viewBox=\"0 0 340 340\"><defs><marker id=\"t7f-u4l6\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"40\" y=\"8\" width=\"260\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"29\" text-anchor=\"middle\">1 Record</text><text class=\"s\" x=\"170\" y=\"47\" text-anchor=\"middle\">the phone or scanner sends data</text><path class=\"d-ink\" d=\"M170 58 L170 72\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l6)\"/><rect class=\"d-lup\" x=\"40\" y=\"76\" width=\"260\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"97\" text-anchor=\"middle\">2 Score</text><text class=\"s\" x=\"170\" y=\"115\" text-anchor=\"middle\">a rule turns the data into a number</text><path class=\"d-ink\" d=\"M170 126 L170 140\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l6)\"/><rect class=\"d-gold\" x=\"40\" y=\"144\" width=\"260\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"165\" text-anchor=\"middle\">3 A person checks</text><text class=\"s\" x=\"170\" y=\"183\" text-anchor=\"middle\">with time and power to say no</text><path class=\"d-ink\" d=\"M170 194 L170 208\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l6)\"/><rect class=\"d-rose\" x=\"40\" y=\"212\" width=\"260\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"233\" text-anchor=\"middle\">4 Decide and explain</text><text class=\"s\" x=\"170\" y=\"251\" text-anchor=\"middle\">what, why and until when</text><path class=\"d-ink\" d=\"M170 262 L170 276\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l6)\"/><rect class=\"d-sage\" x=\"40\" y=\"280\" width=\"260\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"301\" text-anchor=\"middle\">5 The worker can answer</text><text class=\"s\" x=\"170\" y=\"319\" text-anchor=\"middle\">and a mistake is corrected</text></svg>",
              alt:"Five steps from data to a fair decision. One, record: the phone or scanner sends data. Two, score: a rule turns the data into a number. Three, a person checks, with time and power to say no. Four, decide and explain: what, why and until when. Five, the worker can answer, and a mistake is corrected.",
              cap:"If steps 3 and 5 are missing, a wrong score becomes a lost income."
            }
          ]
        },
        {
          h:"Changing the rules of the machine",
          body:[
            "Rules inside software are choices, so people can change them. Here are two examples from different directions.",
            "**China.** Food delivery riders and journalists had criticized apps that gave riders less and less time for each order. The government told platforms to ease the pressure. In 2025, Meituan, one of the largest, said it would end its fines for late deliveries by the end of the year, and other platforms announced similar steps. In October 2026, the government published draft rules for this kind of work and for the algorithms behind it. As of December 2026, we found only the draft.",
            "**United States.** Many stores use software that changes shifts at the last minute to match the number of customers. Researchers tested a different approach in stores of the clothing company Gap. In some stores, workers got more stable and predictable schedules. Those stores did better than the others in sales and in productivity, according to the 2018 report. A paper in *Management Science* came to a similar result in 2022. The company cooperated with the study, and it covered only one chain.",
            "In the second case, a kinder schedule was also good for business. That won’t always happen. But it shows that “what the software suggests” and “what works best” can be different."
          ]
        },
        {
          h:"Your turn 1: five questions about one measure",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** imagine a call center for a water company. New software records the length of every call, the number of seconds between calls and the tone of the worker’s voice. Managers see a daily ranking of all the workers. The records are kept for two years.",
            {
              ol:[
                "**Purpose:** what problem does this solve?",
                "**Need:** is there a way with less data?",
                "**Time and access:** who sees it, and for how long?",
                "**Errors:** what can the measure get wrong?",
                "**Voice:** can workers see it, question it and help to change it?"
              ]
            },
            "Choose one of the three measures. Answer the five questions, then say *keep*, *change* or *drop*, with a reason."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ex:"Length of calls. Purpose: to plan how many people are needed. Need: the average for the whole team would be enough for that. Time and access: planners need it for some weeks, and nobody needs a daily ranking. Errors: a long call may be a careful one with an elderly customer. Voice: workers should see their own numbers and be able to add a comment. My decision is to change it: team averages only, kept for three months.",
              label:"Model answer"
            },
            "You may have chosen the voice measure. Software can easily misread tone, for example because of an accent, an illness or a bad line. The same five questions work for it. Somebody else may keep a measure that you drop. Compare your reasons, not only your answers."
          ]
        },
        {
          h:"Is software a better boss? Two cases",
          body:[
            {
              table:[
                ["“It can be fairer and safer”", "“It puts too much pressure on people”"],
                ["Human managers have favorites and bad days. A rule treats everyone the same", "A rule treats different situations the same, and that can be unfair too"],
                ["Data can show that somebody works too long or in danger, and prove good work", "The same data can push people to skip breaks and rush"],
                ["Customers get correct orders and safer rides, and the company can keep its prices low", "Workers carry the hidden cost in stress and unpredictable income"],
                ["Clear numbers are easier to check than a manager’s opinion", "You can’t check a formula that the company keeps secret"]
              ]
            },
            "**What could change a mind?** Compare similar workplaces with and without the tool. Look at injuries, sick days, pay, mistakes and how many people leave. Then ask whether the workers had a say in the design, because that may change the result.",
            "In several countries, unions and works councils bargain about these tools before they are used. For your own rights when a system makes a decision about you, see {{ai-decisions-about-people}}."
          ]
        },
        {
          h:"Your turn 2: write a better message",
          body:[
            {h:"Your turn 2"},
            "Imagine that a delivery rider receives this message:",
            {ex:"Your account has been closed due to irregular activity. This decision is final.", label:"Practice text"},
            "Rewrite it in four or five sentences. Say what happened, why, what the rider can do and by when. Make up any details you need.",
            {
              ex:"We have paused your account today, March 3. Our system noticed that your location jumped 40 km within one minute, four times this week. This may be a phone problem, so a member of our team will look at it by March 5. You can send us an explanation or a screenshot in the app under Help. If we made a mistake, we will open the account again and pay you for the lost days.",
              label:"Model answer"
            },
            "The better message is longer, and it is fairer. It names the fact, admits that the system could be wrong and gives a person, a date and a way to answer."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to notice"],
                ["“How did we do? Rate your driver from 1 to 5”", "Your rating may affect someone’s income. Rate the person, not the traffic"],
                ["A green or gray dot next to your name in a work chat", "It shows activity on a screen, not work"],
                ["A shift app that changes your hours", "Who can say no, and how early do you hear about it?"]
              ]
            },
            {key:"A number about a person is a beginning. Somebody should ask what it missed."}
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["Mistake", "Better"],
                ["“Tracking at work is illegal” or “always legal”", "It depends on the country, the purpose, the amount of data and the time"],
                ["“A computer has no opinions, so its score is fair”", "People chose what to measure and what counts as good"],
                ["“A person clicked OK, so there was human review”", "A real review needs time, information and the power to disagree"],
                ["“The fine is final because it was in the news”", "Companies can appeal, as in both cases here. Look for the latest status"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["algorithmic-management", "tas-algorithmic-wage", "tas-deactivation", "data-minimization"]}]}
      ],
      try:[
        {
          id:"t7u4-l6-x1",
          after:0,
          type:"mcq",
          q:"What did the French court refuse to accept in the warehouse case?",
          options:[
            {t:"Any use of scanners by warehouse workers", why:"The court accepted that scanners and some measures can be lawful."},
            {t:"Keeping every worker’s detailed measures for 31 days", ok:true, why:"The company didn’t show that it needed so much data about each worker for so long."},
            {t:"The idea that a company may look for mistakes in its work", why:"Finding mistakes was a reason that helped the company in this case."},
            {t:"The right of a company to appeal against a fine", why:"The company did appeal, and it won part of the case."}
          ]
        },
        {
          id:"t7u4-l6-x2",
          after:1,
          type:"match",
          q:"Match each example with the manager’s job that the software does.",
          pairs:[
            ["The app offers the next job to the nearest cleaner", "Assign work", "The app decides which cleaner gets which job."],
            ["A dashboard shows how many parcels each person packed", "Measure", "The dashboard turns each person’s work into a number."],
            ["The rate for a trip rises when it rains", "Set pay", "A formula changes how much the driver gets for the trip."],
            ["An account is blocked after three complaints", "Punish or remove", "The software stops the person from getting any more work."]
          ]
        },
        {
          id:"t7u4-l6-x3",
          after:2,
          type:"order",
          q:"Put the steps of a fair automated decision in order.",
          items:[
            {t:"The app records that a driver canceled many trips", why:"The app has to record what happened before a rule can react to it."},
            {t:"A rule marks the driver’s account for a check", why:"The rule only marks the account so that someone looks at it. It doesn’t punish the driver."},
            {t:"A person looks at the trips and asks the driver what happened", why:"A person should check the facts before the company decides anything."},
            {t:"The company decides and gives its reason in writing", why:"The company decides after the check, and the driver gets to know the reason."},
            {t:"The driver appeals, and a second person reviews the case", why:"A driver can only appeal after a decision, and somebody new should look at the case."}
          ]
        },
        {
          id:"t7u4-l6-x4",
          after:5,
          type:"sort",
          q:"A bakery wants to know how many staff it needs each morning. Which data does it need for this, and which goes further than it needs?",
          buckets:["Needed for this purpose", "More than needed"],
          items:[
            {t:"The number of customers per hour", b:0, why:"The bakery needs enough staff for the number of customers."},
            {t:"The minutes each worker spends in the restroom", b:1, why:"Restroom visits are private, and they don’t show how many customers will come."},
            {t:"The days with a market or a holiday", b:0, why:"More or fewer customers come on market days and holidays."},
            {t:"The location of workers’ phones after work", b:1, why:"Where workers go after work is their own business, and the bakery doesn’t need it to plan the mornings."},
            {t:"Records of each worker’s speed, kept for five years", b:1, why:"The bakery can plan its mornings without five years of data about each person."},
            {t:"How long it takes to open the shop", b:0, why:"The bakery needs to know this to plan the first shift."}
          ]
        },
        {
          id:"t7u4-l6-x5",
          after:3,
          type:"mcq",
          q:"A study tested more stable work schedules at Gap stores. What is a careful conclusion from it?",
          options:[
            {t:"Every company earns more when it changes nothing", why:"The stores did change something. They made the schedules more stable."},
            {t:"Stable schedules can help workers and sales at the same time", ok:true, why:"The word “can” is careful enough for one study in the stores of one company."},
            {t:"Scheduling software should be against the law everywhere, because it harms workers", why:"The study tested better schedules. It didn’t test what happens if the software is banned."},
            {t:"Sales rose because the stores lowered their prices", why:"The report links the rise in sales to the schedules, and the test compared stores to check this."}
          ]
        },
        {
          id:"t7u4-l6-x6",
          after:7,
          type:"spot",
          q:"Practice text: a message from a shift app. Tap the parts that a worker couldn’t check or answer.",
          ask:"gives the worker nothing to check or answer",
          parts:[
            {t:"On May 6 and May 9, you started your shift more than 15 minutes late.", flag:false, why:"The worker gets the dates and the reason, so they can check whether it’s true."},
            " ",
            {t:"Your reliability score is now too low.", flag:true, why:"The message doesn’t say how the score is calculated or how low is too low."},
            " ",
            {t:"You may therefore receive fewer shifts for some time.", flag:true, why:"The worker can’t tell how many shifts they’ll lose or for how long."},
            " ",
            {t:"If a date is wrong, reply before May 15, and a manager will check it.", flag:false, why:"The worker can reply, knows the last day for it, and knows that a person will check."},
            " ",
            {t:"Other decisions are automatic and can’t be discussed.", flag:true, why:"If one of these decisions is a mistake, the worker has no way to correct it."}
          ]
        },
        {
          id:"t7u4-l6-x7",
          type:"explain",
          q:"A team leader says, “The software ranks people by calls per hour, so now we know who our best workers are.” Explain what the ranking may miss, and suggest a fairer use.",
          size:"3–5 sentences",
          model:"The ranking shows who finishes most calls, but that isn’t the same as good work. Someone who takes the difficult calls, or explains things patiently, will look slow. People may also hurry customers off the phone to rise in the ranking. You could use team averages to plan shifts, and check quality with a few real calls and customer feedback. It would also help to ask the workers which measures they find fair.",
          points:[
            "Says that calls per hour isn’t the same as quality",
            "Gives a specific case that the number would treat unfairly",
            "Mentions how people may change their behavior because of the measure",
            "Suggests a fairer use, such as team averages, more than one measure or the workers’ views"
          ]
        }
      ],
      apply:{
        intro:"Choose one number that is used about people at a workplace, school, club or app you know: a rating, a response time, a step count or a score.",
        tasks:[
          {
            t:"One measure, five questions",
            how:[
              "Name the measure and who uses it. Leave out people’s names.",
              "Answer the five questions: purpose, need, time and access, errors, voice.",
              "Write *keep*, *change* or *drop*, with one reason.",
              "If you chose *change*, write the new rule in one sentence.",
              "Add the best argument that somebody could make against your choice."
            ],
            write:"The measure… Purpose… Need… Time and access… Errors… Voice… My decision… The best argument against it…"
          }
        ],
        proof:"Five answers, a decision with a reason and a fair argument against it."
      },
      read:[{book:"soc", where:"Section 6.3 “Formal Organizations”", note:"How rules, numbers and efficiency shaped organizations long before apps."}],
      sources:[
        {t:"Conseil d’État (December 23, 2025), Decision No. 492830, Amazon France Logistique (in French)", url:"https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2025-12-23/492830"},
        {t:"European Data Protection Board (October 8, 2026), Dutch DPA fines Uber EUR 824,990,000 for unlawful automated decision-making and insufficient information on profiling", url:"https://www.edpb.europa.eu/news/dutch-dpa-fines-uber-eur-824-990-000-for-unlawful-automated-decision-making-and-insufficient_en"},
        {t:"Carnegie Endowment (November 2022), How Food Delivery Workers Shaped Chinese Algorithm Regulations", url:"https://carnegieendowment.org/posts/2022/11/how-food-delivery-workers-shaped-chinese-algorithm-regulations"},
        {t:"China Daily (October 15, 2025), Food delivery platforms to abolish late-delivery fines", url:"https://www.chinadaily.com.cn/a/202510/15/WS68ef3d65a310f735438b5208.html"},
        {t:"Sixth Tone (October 2026), China Drafts Landmark Gig Worker Labor Rights Rules", url:"https://www.sixthtone.com/news/1019108/china-drafts-landmark-gig-worker-labor-rights-rules"},
        {t:"Kesavan, S. and others (2022), Doing Well by Doing Good: Improving Retail Store Performance with Responsible Scheduling Practices at the Gap, Inc., Management Science 68(11): 7818–7836", url:"https://econpapers.repec.org/RePEc:inm:ormnsc:v:68:y:2022:i:11:p:7818-7836"},
        {t:"University of Chicago (2018), Stable scheduling increases sales and employee productivity, study finds", url:"https://news.uchicago.edu/story/stable-scheduling-increases-sales-and-employee-productivity-study-finds"}
      ]
    },
    {
      id:"t7u4-l7",
      title:"Skills, safety nets and policy choices",
      minutes:60,
      hook:{
        q:"In a US study, 1,000 people with low incomes received 1,000 dollars a month for three years, with no conditions. How did this change the hours they worked, compared with a similar group that received 50 dollars?",
        options:["They stopped working", "They worked about 10 hours less a week", "They worked about 1.3 hours less a week", "They worked more hours"],
        answer:2,
        reveal:"**They worked about 1.3 hours less a week, on average.** Some people call this a small change, and others call it a warning. The number is the same for both. In this lesson you look at what countries do when work changes, what the evidence says, and where evidence ends and values begin."
      },
      goals:[
        "Compare three kinds of help for workers: skills, income and a say in the change",
        "Read results from cash and training studies, with their limits",
        "Separate what a study found from what people think is right",
        "Write a short, balanced note on one policy choice"
      ],
      learn:[
        {
          h:"Money with no conditions",
          body:[
            {lead:"What do people do when they receive money without having to work for it? Researchers have tested this in very different places."},
            {
              table:[
                ["", "United States", "Kenya"],
                ["Who gave the money", "OpenResearch, a nonprofit. Sam Altman, the head of the AI company OpenAI, helped to start it and pay for the study", "GiveDirectly, a charity"],
                ["What people received", "1,000 dollars a month for three years. A comparison group got 50 dollars", "About 75 US cents a day, monthly for 2 or 12 years, or as one large payment"],
                ["What happened to work", "About 1.3 hours less a week, and about 2 percentage points fewer people employed in years two and three", "No sign that people worked less overall. Some moved from paid jobs to small businesses of their own"],
                ["Another result", "People spent a little more time on leisure and looked for work more actively", "One large payment, or the promise of 12 years, helped people to start businesses more than two years of small payments"],
                ["Limits", "It began during the COVID-19 pandemic, and people knew the money would end", "Rural villages, and results after about two years"]
              ]
            },
            "Neither study was about AI. They matter here because cash is often suggested as an answer to job losses. They also show why “Does cash work?” is too simple. For whom does it work, with how much money, for how long, and compared with what?"
          ]
        },
        {
          h:"Three moments, three kinds of help",
          body:[
            "Imagine that a person’s job is going to change or end. Help can come at three moments.",
            {
              fig:"<svg viewBox=\"0 0 340 318\"><defs><marker id=\"t7f-u4l7\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"16\" y=\"8\" width=\"308\" height=\"84\" rx=\"9\" stroke-width=\"2\"/><text x=\"30\" y=\"31\">Before: shape the change</text><text class=\"s\" x=\"30\" y=\"52\">tell workers early, bargain about tools,</text><text class=\"s\" x=\"30\" y=\"69\">set rules, share the saved time</text><path class=\"d-ink\" d=\"M170 94 L170 110\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l7)\"/><rect class=\"d-gold\" x=\"16\" y=\"114\" width=\"308\" height=\"84\" rx=\"9\" stroke-width=\"2\"/><text x=\"30\" y=\"137\">During: protect the income</text><text class=\"s\" x=\"30\" y=\"158\">unemployment benefits, cash,</text><text class=\"s\" x=\"30\" y=\"175\">health care that doesn’t need a job</text><path class=\"d-ink\" d=\"M170 200 L170 216\" stroke-width=\"2\" marker-end=\"url(#t7f-u4l7)\"/><rect class=\"d-sage\" x=\"16\" y=\"220\" width=\"308\" height=\"84\" rx=\"9\" stroke-width=\"2\"/><text x=\"30\" y=\"243\">After: help people into new work</text><text class=\"s\" x=\"30\" y=\"264\">training, advice, help with moving,</text><text class=\"s\" x=\"30\" y=\"281\">support for new businesses</text></svg>",
              alt:"Three moments of help, from top to bottom. Before, shape the change: tell workers early, bargain about tools, set rules, share the saved time. During, protect the income: unemployment benefits, cash, health care that doesn’t need a job. After, help people into new work: training, advice, help with moving, support for new businesses.",
              cap:"Most countries use some of each. They differ in how much."
            },
            "The second kind of help is a large part of a [[welfare-state|welfare state]]. Some of it works without a new decision: when more people lose their jobs, more people receive benefits. Economists call these programs [[automatic-stabilizers|automatic stabilizers]]."
          ]
        },
        {
          h:"Two countries, two mixes",
          body:[
            "**Singapore** puts a lot of weight on skills. Its SkillsFuture program gives people credit to spend on courses. In 2024, the government added 4,000 Singapore dollars for every citizen aged 40 and over, for selected courses, and an allowance for some people who study full time.",
            "**Denmark** is known for [[tas-flexicurity|flexicurity]]. The word joins “flexible” and “security.” Employers can hire and dismiss people quite easily. Insured workers who lose their jobs can usually receive benefits for up to two years. In return, they must look for work and take part in advice or training. Taxes are high, and unions and employers settle many of the rules together.",
            "Could another country copy one of these? Parts of it, perhaps. Denmark’s system depends on strong unions, trust and a lot of public money. Singapore’s depends on a government with detailed plans and on employers who accept the courses. A policy is more than its rules. It also needs the institutions around it. {{kinds-of-unemployment}} explains why people lose jobs for different reasons."
          ]
        },
        {
          h:"Does training work?",
          body:[
            "“Learn new skills” is the most popular answer to AI. The evidence is more mixed than the speeches suggest.",
            "Three economists, David Card, Jochen Kluve and Andrea Weber, combined more than 200 studies of programs for job seekers. They published the result in 2018. On average, the effects in the first year were close to zero. After two or three years, they were clearly better, above all for programs that built skills.",
            {
              list:[
                "**Good news:** training can pay off, for long-term unemployed people too.",
                "**Bad news:** it is slow, and people need money while they learn.",
                "**A limit:** most of these programs came before generative AI. Nobody can be sure which skills will be needed in ten years."
              ]
            },
            "The details matter. A course connected to a real employer and a real job opening isn’t the same as a certificate that no one asked for."
          ]
        },
        {
          h:"Your turn 1: finding or value?",
          body:[
            {h:"Your turn 1"},
            "Read four statements about the US cash study. Which report a finding, and which give an opinion about what is good?",
            {
              ol:[
                "On average, people worked 1.3 hours less a week.",
                "People shouldn’t get money unless they work for it.",
                "People who received the cash looked for jobs more actively.",
                "An extra hour with your children is worth the lost output."
              ]
            },
            {
              ex:"1 and 3 are findings. Someone could check them in the data. 2 and 4 are values: they say what people deserve, or what matters more. A finding can’t prove a value, but it can test the facts behind it. For example, a person who says “everyone will stop working” is making a claim about facts, and this study doesn’t support it.",
              label:"Model answer"
            }
          ]
        },
        {
          h:"Three positions, each at its best",
          body:[
            "People who agree about the facts can still want different policies. Here are three serious positions.",
            {
              table:[
                ["Position", "Its strongest case", "Its hardest question"],
                ["**Help people adapt.** Invest in skills and keep hiring easy", "New work has followed earlier technology. People want a job and a role, not only money. Slowing the tools would make everyone poorer", "What about a 58-year-old whose town has no new jobs?"],
                ["**Protect incomes.** Give strong benefits or cash", "Nobody can predict which jobs will go. Income lets people choose, learn and refuse bad work. If machines produce more, everyone should share it", "Who pays, and will enough people still do the hard jobs?"],
                ["**Shape the technology.** Give workers a say, and set rules or taxes", "Technology isn’t weather. Companies choose whether a tool helps people or replaces them, and the rules influence that choice", "Can one country set limits if its competitors don’t?"]
              ]
            },
            "**What could change a mind?** For the first position: do training programs reach the people who lose most? For the second: what do large, long programs do to work and prices? For the third: do companies that involve workers get better or worse results?",
            "Most real plans mix all three. The argument is about how much of each, and who pays."
          ]
        },
        {
          h:"Your turn 2: spend a town’s budget",
          body:[
            {h:"Your turn 2"},
            "**Practice case:** imagine a town of 40,000 people. A company will close an office with 500 workers in six months. The town has 3 million, in local money, to help them.",
            {
              table:[
                ["Option", "Cost per person"],
                ["Advice and help with finding a job", "500"],
                ["A course linked to a local employer", "4,000"],
                ["Income support for six months", "6,000"]
              ]
            },
            "The town can’t afford all three for everyone: that would cost 10,500 × 500 = 5.25 million. Make a plan, check the sum, and name who gets less because of your choice."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"Advice for all 500 people: 250,000. Courses for 300 people: 1,200,000. Income support for 250 people: 1,500,000. Total: 2,950,000, so 50,000 is left for people with special needs, such as child care during a course.\n\nThe price of my plan is that half of the workers get no income support. I would offer it first to people with no savings and no second income in the home. Somebody could argue that this punishes people who saved. I would also ask the company to pay a share, because the town isn’t the one closing the office.",
              label:"One possible plan"
            },
            "Your plan may be very different and just as good. Check three things: the sum is right, the choice has a reason, and you say openly who gets less."
          ]
        },
        {
          h:"Write it as a short note",
          body:[
            "Turn your plan into a note that a busy town council could read. If you like, use the Writing Lab. The opinion isn’t scored. Clear facts and fairness are.",
            {
              lab:"write",
              tool:"draft",
              task:"t7u4-l7-note",
              t:"A policy note for a town council",
              words:[150, 250],
              prompt:"Write a note of 150 to 250 words for a town council. Recommend how to spend 3 million on 500 workers whose office is closing. Give the costs, one piece of evidence, the best argument against your plan and your answer to it.",
              rubric:[
                "The recommendation is in the first two sentences",
                "The costs are correct and add up to 3 million or less",
                "One piece of evidence is given with its limit",
                "The best argument against the plan is stated fairly",
                "The note says who gets less"
              ]
            },
            {
              ex:"We recommend three measures for the 500 workers: job advice for everyone, 300 courses linked to local employers and six months of income support for 250 people. The total is 2.95 million.\n\nA review of more than 200 programs found that training often shows little effect in the first year and better results after two or three. So courses alone aren’t enough. People need income while they learn. The review covers older programs in many countries, so our results may differ.\n\nThe strongest argument against this plan is that 250 people receive no income support, although they also lost their jobs. This is true. We suggest giving the support to people with no savings and no other income at home, and checking the list after three months. If the council prefers equal treatment, it could give all 500 people support for three months. That costs the same.\n\nWe also suggest asking the company to pay a share of the costs.",
              label:"Model note"
            }
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to ask"],
                ["A politician’s speech about “the jobs of the future”", "Who pays for the training, and what do people live on while they learn?"],
                ["A headline: “Free money makes people lazy” or “Free money works”", "Which study, how much money, how long and what was measured?"],
                ["A new tool at your workplace", "At which moment are workers asked: before, during or after?"]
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
                ["“Training is the answer”", "For whom, to do which job, and with what income during the course?"],
                ["“Denmark does it, so we can too”", "Ask which institutions make it work there"],
                ["“The study proves that basic income is right”", "A study can show effects. What is right also depends on values and cost"],
                ["“There is only one reasonable policy”", "Serious people weigh freedom, security and fairness differently"]
              ]
            },
            {key:"Get the facts straight first. Then say openly which values you are using."}
          ]
        },
        {h:"Key terms", body:[{terms:["tas-flexicurity", "welfare-state", "automatic-stabilizers"]}]}
      ],
      try:[
        {
          id:"t7u4-l7-x1",
          after:0,
          type:"mcq",
          q:"In a US study, people got 1,000 dollars a month for three years. Which sentence reports accurately what happened to their work?",
          options:[
            {t:"The cash made most people give up their jobs", why:"Employment was about 2 percentage points lower, so most people who worked kept working."},
            {t:"On average, people worked a little over an hour less a week", ok:true, why:"They worked about 1.3 hours less a week than the group that got 50 dollars."},
            {t:"The study proved that every country should pay a basic income", why:"One study of 1,000 people for three years can’t settle this, and it’s also a question of values."},
            {t:"The cash had no effect on work", why:"The researchers did measure a difference in hours and in employment."}
          ]
        },
        {
          id:"t7u4-l7-x2",
          after:1,
          type:"sort",
          q:"At which moment does each measure help?",
          buckets:["Before: shape the change", "During: protect the income", "After: into new work"],
          items:[
            {t:"The company and the union agree on how a new tool will be used", b:0, why:"The company and the union decide this before any jobs change."},
            {t:"A worker receives benefits for the months without a job", b:1, why:"The benefits replace part of the income that the worker has lost."},
            {t:"A course prepares former bank clerks for work in health offices", b:2, why:"The former bank clerks learn what they need for a different job."},
            {t:"A law says that workers must hear about big changes three months early", b:0, why:"Workers who hear about changes early have time to do something."},
            {t:"The city helps a former driver to open a repair shop", b:2, why:"The former driver gets help to start a new kind of work."},
            {t:"Health insurance continues after a job ends", b:1, why:"People stay insured while they don’t have a job."}
          ]
        },
        {
          id:"t7u4-l7-x3",
          after:3,
          type:"mcq",
          q:"A city checks its training program after six months. Few people have found jobs, so the mayor wants to close it. What does a large 2018 review of such programs suggest?",
          options:[
            {t:"Six months may be too early to judge a training program", ok:true, why:"On average, the effects were near zero in the first year and better after two or three years."},
            {t:"The mayor is right, because programs that work show results at once", why:"The review found the opposite. Results often come later."},
            {t:"Training always works if people wait long enough", why:"The averages were better later, but many programs still had small effects or none."},
            {t:"The city should stop measuring results", why:"The review shows how useful it is to measure results. The city should do it for longer."}
          ]
        },
        {
          id:"t7u4-l7-x4",
          after:7,
          type:"number",
          q:"Imagine a town with 1,200,000 to spend. It gives advice to all 400 workers who lost their jobs, at 500 each. It uses the rest for courses at 4,000 each. How many courses can it pay for?",
          answer:250,
          tol:0.4,
          unit:"courses",
          why:"The advice costs 400 × 500 = 200,000, so 1,000,000 is left. 1,000,000 ÷ 4,000 = **250** courses, so 150 workers get advice only.",
          wrongs:[
            {v:300, tol:0.4, why:"You spent the whole budget on courses. Pay for the advice first."},
            {v:400, tol:0.4, why:"Courses for all 400 workers would cost 1,600,000, which is more than the budget."},
            {v:266, tol:1, why:"You divided by 4,500. But everyone gets advice, including people who don’t take a course."}
          ],
          hint2:"Subtract the cost of the advice, then divide what is left."
        },
        {
          id:"t7u4-l7-x5",
          after:5,
          type:"match",
          q:"People disagree about what to do when AI changes jobs. Match each sentence with its position.",
          pairs:[
            ["“Give people the skills for the next job, and they will find it”", "Help people adapt", "The speaker wants to help people move into new work."],
            ["“We can’t guess the future, so make sure nobody falls too far”", "Protect incomes", "The speaker wants people to be secure, whatever happens to jobs."],
            ["“Workers should help to decide how the tool is used”", "Shape the technology", "The speaker wants workers to have a say in the tools and the rules."]
          ]
        },
        {
          id:"t7u4-l7-x6",
          after:4,
          type:"spot",
          q:"Practice text: part of a speech about basic income. Tap the parts that are value judgments, not findings.",
          ask:"is a value judgment",
          parts:[
            {t:"In the trial, employment fell by 2 percentage points.", flag:false, why:"The trial measured this, so it’s a finding."},
            " ",
            {t:"That is a price worth paying.", flag:true, why:"What a result is “worth” depends on what people value, and they don’t all agree."},
            " ",
            {t:"The payments ended after three years.", flag:false, why:"The trial was planned to last three years, so this is a fact."},
            " ",
            {t:"A decent society owes every person an income.", flag:true, why:"The speaker believes that society has this duty. Data can’t prove it or disprove it."},
            " ",
            {t:"Results could differ in a permanent program.", flag:false, why:"The speaker is being careful here about what the evidence can show."}
          ]
        },
        {
          id:"t7u4-l7-x7",
          type:"explain",
          q:"Choose one of the three positions that you **don’t** prefer. Explain its strongest case so that a supporter would say, “Yes, that’s my argument.”",
          size:"4–6 sentences",
          model:"(For someone who prefers training.) People who want to protect incomes start from an honest fact: nobody knows which jobs will change next. A training plan has to guess, and the workers pay if the guess is wrong. A secure income lets people decide for themselves whether to study, move, care for a parent or wait for a better job. It also gives them the strength to refuse unsafe or badly paid work. If machines help a country to produce more, it seems fair that everyone receives part of it. Supporters point to trials in which most people kept working.",
          points:[
            "Names the position and gives at least two of its real reasons",
            "Uses respectful words that a supporter would accept",
            "Includes a fact or a study, not only a feeling",
            "Doesn’t add “but” and argue against it"
          ]
        }
      ],
      apply:{
        intro:"Find out what help exists for a worker who loses a job where you live, or in a country that interests you. Use a government website if you can.",
        tasks:[
          {
            t:"A one-page map of help",
            how:[
              "Make three headings: before, during and after.",
              "Write one or two real measures under each heading. If there are none, write “I found none.”",
              "For each one, note who can get it. Are part-time, self-employed or platform workers included?",
              "Give the website and the date you looked.",
              "Finish with one change you would suggest, and the best argument against it."
            ],
            write:"Before… During… After… Who is left out… Source and date… My suggestion… The best argument against it…"
          }
        ],
        proof:"A map with three headings, a source and date, one suggestion and one fair objection."
      },
      read:[
        {book:"osecon", where:"Section 15.3 “The Safety Net”", note:"US programs, and why they are debated."},
        {book:"wdr2020", where:"Chapter 8 “Policies for inclusion and sustainability”, sections “Sharing the gains” and “Managing adjustment”"}
      ],
      sources:[
        {t:"OpenResearch (July 21, 2024), Key Findings: Employment and Income (Unconditional Cash Study)", url:"https://www.openresearchlab.org/findings/key-findings-employment-and-income"},
        {t:"Vivalt, E. and others (2026), The Employment Effects of a Guaranteed Income, Quarterly Journal of Economics", url:"https://evavivalt.com/papers/Vivalt-et-al-ORUS-employment.pdf"},
        {t:"Banerjee, A., Faye, M., Krueger, A., Niehaus, P. and Suri, T. (2023), Universal Basic Income: Short-Term Results from a Long-Term Experiment in Kenya", url:"https://econweb.ucsd.edu/~pniehaus/papers/UBI_main_paper.pdf"},
        {t:"NPR (December 7, 2023), report on the basic income experiment in Kenya", url:"https://www.npr.org/sections/goatsandsoda/2023/12/07/1217478771/its-one-of-the-biggest-experiments-in-fighting-global-poverty-now-the-results-ar"},
        {t:"Card, D., Kluve, J. and Weber, A. (2018), What Works? A Meta Analysis of Recent Active Labor Market Program Evaluations, Journal of the European Economic Association 16(3)", url:"https://academic.oup.com/jeea/article-abstract/16/3/894/4430618"},
        {t:"Ministry of Education, Singapore (March 4, 2024), New SkillsFuture Level-Up Programme", url:"https://www.moe.gov.sg/news/press-releases/20240304-new-skillsfuture-level-up-programme-to-boost-mid-career-upskilling-and-reskilling"},
        {t:"Life in Denmark (official guide), Unemployment benefits", url:"https://lifeindenmark.borger.dk/working/work-rights/unemployment-benefits"},
        {t:"Resolution Foundation (June 2023), Flexicurity and the future of work: lessons from Denmark", url:"https://economy2030.resolutionfoundation.org/wp-content/uploads/2023/06/Flexicurity-and-the-future-of-work.pdf"}
      ]
    }
  ],
  checkpoint:["t7u4-q01", "t7u4-q03", "t7u4-q08", "t7u4-q09", "t7u4-q12", "t7u4-q17", "t7u4-q20", "t7u4-q24", "t7u4-q29", "t7u4-q33", "t7u4-q36", "t7u4-q42"],
  cpBank:[
    {
      id:"t7u4-cp01",
      lesson:"t7u4-l1",
      level:1,
      q:"A report says that library work has “medium exposure” to AI. Which sentence repeats this correctly?",
      options:[
        {t:"Half of all librarians will be replaced", why:"Exposure doesn’t predict that anyone will be replaced."},
        {t:"Libraries spend a medium amount on AI", why:"Exposure is about the tasks in a job, not about how much money is spent."},
        {t:"AI could do or help with some library tasks", ok:true, why:"The sentence only says what’s possible, and so does an exposure score."},
        {t:"Librarians are fairly good at using AI", why:"Exposure doesn’t measure how well people use AI."}
      ]
    },
    {
      id:"t7u4-cp02",
      lesson:"t7u4-l4",
      level:1,
      q:"A person listens to short recordings and types exactly what each speaker said. What kind of work is this?",
      options:[
        {t:"Data work, at the labeling stage", ok:true, why:"The typed text tells the system what was said in the recording."},
        {t:"Algorithmic management of other workers", why:"The description doesn’t mention any software that manages workers."},
        {t:"Content moderation of harmful videos", why:"Nobody is checking the recordings for harmful content here."},
        {t:"Unpaid practice for a language course", why:"The typed texts are labels for an AI system, not exercises for a course."}
      ]
    },
    {
      id:"t7u4-cp03",
      lesson:"t7u4-l5",
      level:1,
      q:"Which question would a judge most likely ask about a dog walker who uses an app?",
      options:[
        {t:"Does the walker love animals?", why:"The answer wouldn’t show who controls the work."},
        {t:"Who decides the price of a walk?", ok:true, why:"If the app sets the price, that’s one sign that it controls the work."},
        {t:"How many dogs are registered in the city?", why:"The number of dogs doesn’t tell the judge how the walker and the app work together."},
        {t:"Is the app popular with young people?", why:"It doesn’t matter to the law whether an app is popular."}
      ]
    },
    {
      id:"t7u4-cp04",
      lesson:"t7u4-l2",
      level:2,
      q:"A travel agent’s week has 40 hours: 16 hours of price searches, 14 of advice to nervous travelers and 10 of solving problems during trips. Software could do most of the searches. What is a fair conclusion?",
      options:[
        {t:"The agency can close 40% of its offices next month", why:"You know about one person’s hours, but that doesn’t tell you how many offices the agency needs."},
        {t:"The agent’s job won’t change at all, because advice needs a person", why:"Software could do most of the searches, so 16 hours of the week may change a lot."},
        {t:"Software could do the whole job within a year", why:"In the other 24 hours, the agent deals with nervous travelers and unusual problems."},
        {t:"About 40% of the hours may change, and the agency must decide how to use them", ok:true, why:"16 ÷ 40 = 40%, and it’s the agency’s choice what to do with that time."}
      ]
    },
    {
      id:"t7u4-cp05",
      lesson:"t7u4-l3",
      level:2,
      q:"After a bank automates its letters, its fees fall, its staff keep the same pay, and its profit stays the same. Who got the saving?",
      options:[
        {t:"The owners", why:"The bank’s profit stayed the same, so the owners didn’t get more."},
        {t:"The staff", why:"The staff’s pay stayed the same, so they didn’t get the saving."},
        {t:"The customers", ok:true, why:"The bank passed the saving on to its customers when it lowered the fees."},
        {t:"Nobody, because profit is the same", why:"Look at the fees. They fell, so somebody did get the saving."}
      ]
    },
    {
      id:"t7u4-cp06",
      lesson:"t7u4-l6",
      level:2,
      q:"A hotel records how long each cleaner takes in every room and shows the list on a wall. It says the purpose is to order enough soap. What is the main problem?",
      options:[
        {t:"The data doesn’t fit the purpose", ok:true, why:"To order enough soap, the hotel only needs to know how many rooms there are."},
        {t:"Hotels may never keep any records", why:"Hotels may keep records if they have a good reason and set a limit."},
        {t:"Cleaners should be paid by the room", why:"How cleaners are paid is a separate question."},
        {t:"The list should be on a website, so that everyone can see it", why:"Even more people would see the cleaners’ personal data."}
      ]
    },
    {
      id:"t7u4-cp07",
      lesson:"t7u4-l7",
      level:2,
      q:"A city gives workers six months’ notice before it buys new software, and asks them to test it. At which moment does this help?",
      options:[
        {t:"After the change, because testing is a kind of training", why:"The workers can help now because the city hasn’t made its decision yet."},
        {t:"During the change, because it replaces lost pay", why:"The city isn’t paying the workers any money here."},
        {t:"It doesn’t help, because no money is paid", why:"It also helps people to hear about a change early and to have a say in it."},
        {t:"Before the change, by shaping it", ok:true, why:"The workers have time to prepare, and they can influence which tool the city chooses."}
      ]
    },
    {
      id:"t7u4-cp08",
      lesson:"t7u4-l5",
      level:2,
      q:"Imagine that rider A keeps 14 an hour before costs of 4 an hour. Rider B is an employee and gets 11 an hour, plus sick pay. Which comparison is fair?",
      options:[
        {t:"Rider A earns more, because 14 is higher than 11", why:"Rider A still has to pay the costs out of the 14."},
        {t:"After costs, A has 10, and B has 11 plus sick pay", ok:true, why:"After costs, rider A has 14 − 4 = 10. Rider B’s sick pay is worth something too."},
        {t:"They earn the same, because both ride a bicycle for a living", why:"They do the same kind of work, but they don’t get the same pay for it."},
        {t:"Nothing can be compared, because the contracts differ", why:"You can compare the two if you count the costs and the rights."}
      ]
    },
    {
      id:"t7u4-cp09",
      lesson:"t7u4-l2",
      level:3,
      q:"Imagine a study of 20 similar hospitals. Ten used an AI tool for reports, and ten didn’t. Beginner jobs fell by 6% in both groups. A politician says that the tool destroyed the jobs. What is the best answer?",
      options:[
        {t:"The politician is right, because jobs fell where the tool was used", why:"Jobs fell just as much in the hospitals that didn’t use the tool."},
        {t:"The study proves that AI creates jobs", why:"Jobs fell in both groups, so the study doesn’t show that AI creates any."},
        {t:"Something else that affected both groups is a likelier cause", ok:true, why:"Both groups lost 6%, so the tool probably wasn’t the cause."},
        {t:"Twenty hospitals can’t tell us anything at all, so ignore the study", why:"The study has limits, but the comparison is still useful evidence."}
      ]
    },
    {
      id:"t7u4-cp10",
      lesson:"t7u4-l4",
      level:3,
      q:"A company says, “We don’t employ the people who label our data. Our supplier does.” Which response keeps facts and values apart?",
      options:[
        {t:"“You are lying, so you must pay them”", why:"You’d be accusing the company without evidence, and mixing a claim with a demand."},
        {t:"“The supplier employs them, so nobody else can have any duty”", why:"The first part is a fact, but it isn’t a reason for the judgment about duty in the second part."},
        {t:"“Labeling is easy, so the pay can’t matter”", why:"The speaker judges the work without evidence and avoids the question about the company."},
        {t:"“That may be true in law. Should buyers still check conditions?”", ok:true, why:"The first sentence is about a fact that you can check, and the second asks a question of values."}
      ]
    },
    {
      id:"t7u4-cp11",
      lesson:"t7u4-l6",
      level:3,
      q:"An app blocks a driver because a customer reported a dangerous trip. Which rule protects passengers **and** the driver best?",
      options:[
        {t:"Block the driver forever, because safety always comes first", why:"If the report was false, the driver would lose this income for good."},
        {t:"Pause the account, and have a person hear both sides within two days", ok:true, why:"The app reacts quickly to the danger, and a mistake can still be corrected."},
        {t:"Do nothing until a court has decided the case", why:"If the danger is real, it could go on for months."},
        {t:"Let the software decide, but use a longer list of data", why:"Even with more data, there’s still no person who can listen to the driver."}
      ]
    },
    {
      id:"t7u4-cp12",
      lesson:"t7u4-l7",
      level:3,
      q:"A country’s index shows many exposed office workers. The government wants to spend its whole budget on one coding course for all of them. Which objection uses this unit’s evidence best?",
      options:[
        {t:"Exposure isn’t a forecast, and training results are slow and mixed", ok:true, why:"The government would be spending everything on one guess about the future."},
        {t:"Office workers aren’t able to learn anything as difficult as coding", why:"This insults office workers, and no evidence supports it."},
        {t:"Training has never helped anyone", why:"The 2018 review found better results after two or three years."},
        {t:"The index proves that the jobs are already gone", why:"An exposure index doesn’t show that any job is gone."}
      ]
    }
  ],
  codex:[
    {
      id:"tas-exposure-and-tasks",
      title:"AI exposure, tasks and jobs",
      aka:["occupational exposure", "task-based view", "AI and jobs", "augmentation"],
      tags:["work", "ai", "economy", "evidence"],
      summary:"Exposure measures how many of a job’s tasks AI could do or help with. It shows where change is possible. It doesn’t predict lost jobs.",
      levels:{
        starter:[
          "A job is a bundle of tasks. A hotel worker answers messages, prepares bills, welcomes guests and deals with leaks. Software may do the first two well and the last two not at all.",
          "[[tas-exposure|Exposure]] is a measure of how many of the tasks in a job AI could do or help with. It is a little like a weather map that shows where rain is possible. It doesn’t tell you if you will get wet, or whether you own an umbrella.",
          "Between an exposed task and a changed job, there are four questions: Is the tool good enough? Does it save money after checking? Do rules and trust allow it? Will people want more of the work if it becomes cheaper?",
          "The same job can change in different ways in different places. One company may keep its staff and give better service. Another may hire fewer people.",
          {key:"Exposed means “AI could do or help with some of these tasks.” It doesn’t mean “this job will end.”"}
        ],
        builder:[
          "To use the idea, list five to eight tasks and give each one a rough number of hours a week. Mark each task: software can do most of it, software can help, or a person should do it. Give a reason each time.",
          {
            table:[
              ["Ask about each task", "Why it matters"],
              ["Is there enough good data?", "Tools learn from examples. Rare cases are harder"],
              ["How serious is a mistake?", "Serious mistakes mean more checking by people"],
              ["Does it matter that a person does it?", "Trust, care and responsibility are part of some jobs"]
            ]
          },
          "Then be careful with the sum. If software could do 40% of the hours, it doesn’t follow that 40% of the people can go. The tasks are spread across jobs, and checking takes time.",
          "Know the best-known figures and what they count. In 2025, the ILO and the Polish institute NASK found that one worker in four has a job with some exposure to generative AI. Only 3.3% are in the highest group. The share with some exposure is 34% in high-income countries and 11% in low-income ones. In 2024, the IMF reported almost 40% of jobs worldwide, using a different method and a wider meaning of AI. Always name the source.",
          "Watch the words, too. A headline that changes “could” to “will” has turned a measure into a forecast."
        ],
        pro:[
          "Exposure indexes differ in three design choices: who scores the tasks (experts, workers, software), what counts as help (full automation or partial support) and how task scores become one score for an occupation. The ILO–NASK index combined a survey of workers, discussions among experts and predictions by an AI model, and then sorted occupations into four levels.",
          "Economists often describe two opposite forces. In the task-based approach linked to Daron Acemoglu and Pascual Restrepo, automation **displaces** people from tasks, while higher productivity and new tasks can bring them back. The balance isn’t fixed. It depends on prices, demand and the kind of technology.",
          "Measured effects by December 2026 are mixed. In Denmark, Humlum and Vestergaard linked surveys to official records up to December 2024 and could rule out average effects larger than 2% on earnings or hours. In US payroll data, Brynjolfsson, Chandar and Chen found that employment of workers aged 22 to 25 in highly exposed jobs was about 19% lower in June 2026 than if it had kept pace with less exposed jobs. They call the pattern descriptive. The gap gets smaller when education is taken into account, and some of the trends began earlier.",
          "The Danish study also saw falls in early-career jobs, but they were the same in workplaces that encouraged AI and those that didn’t. This is a useful test, because a cause should have a larger effect where there is more of it.",
          {tip:"When two studies seem to clash, compare the period, the people, the outcome and the comparison group before you choose a side."}
        ]
      },
      related:["ai-strengths-and-limits", "kinds-of-unemployment", "labor-markets-wages", "tas-work-transition-policy"],
      read:[{book:"soc", where:"Section 18.3 “Work in the United States”"}],
      sources:[
        {t:"ILO Working Paper 140 (2025), Generative AI and Jobs: A Refined Global Index of Occupational Exposure", url:"https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure"},
        {t:"Humlum and Vestergaard (2026), Still waters, rapid currents (Brookings summary)", url:"https://www.brookings.edu/articles/still-waters-rapid-currents-early-labor-market-transformation-under-generative-ai/"},
        {t:"Stanford Digital Economy Lab (August 12, 2026), update on young workers in AI-exposed jobs", url:"https://digitaleconomy.stanford.edu/news/canariesaug26/"}
      ],
      checked:"2026-12"
    },
    {
      id:"tas-data-work-behind-ai",
      title:"The people behind AI: data work",
      aka:["data labeling", "annotation", "microwork", "hidden labor", "human in the loop"],
      tags:["work", "ai", "global", "labor"],
      summary:"People write, label, rank and check the material that AI systems learn from. This work is spread across the world, and its pay and conditions differ widely.",
      levels:{
        starter:[
          "An AI system can look as if it learned by itself. In fact, people prepared much of what it learned from. They recorded speech, drew boxes around bicycles in photos, chose the better of two answers and removed violent images.",
          "This is called [[tas-data-work|data work]]. Some of it is done in offices, for example in Nairobi or Manila. Some is done at home, as very small tasks paid one by one. That is [[tas-microwork|microwork]].",
          "Think of a restaurant where you never see the kitchen. The meal arrives, and it is easy to forget the people who washed, cut and cooked.",
          "Data work can be a good first job, and it can also be badly paid or painful. Both are true, in different places and tasks.",
          {key:"When a product seems automatic, ask who prepared it and who checks it."}
        ],
        builder:[
          "Use four stages to find the people in any AI product.",
          {
            table:[
              ["Stage", "Human work"],
              ["Collect", "Writing, photographing and recording examples"],
              ["Label", "Marking what is in a text, picture or sound"],
              ["Train and adjust", "Ranking answers, writing better ones, looking for dangerous ones"],
              ["Use", "Checking errors, reviewing harmful content, answering when the tool can’t"]
            ]
          },
          "To judge a claim about pay, ask three things. Which hours were counted? Unpaid searching and refused tasks can halve the real rate. Which country and year? And compared with what: local wages, or what the buyer would pay at home?",
          "If your workplace buys an AI tool, you can ask the supplier who did this work, who checks the conditions, and whether the report is public. A good answer names a standard and somebody independent. “We take this seriously” isn’t an answer.",
          "Keep the kinds of work apart. A doctor who marks tumors on a scan, a student who labels photos of shoes and a moderator who watches violent videos all do data work. Their pay, skills and risks have little in common, so a sentence about “data workers” in general is rarely accurate.",
          "Remember that workers also act. They have built tools to rate employers, formed associations and unions, gone to court and started their own organizations."
        ],
        pro:[
          "Numbers are uncertain. In 2023, the World Bank estimated between 154 and 435 million online gig workers in the world. This includes designers and programmers as well as labelers. Many people do it beside another job, and national statistics rarely ask about it.",
          "The legal question is about chains of contracts. In Kenya, former moderators sued both Meta and its supplier, Sama. In September 2024, the Court of Appeal rejected Meta’s argument that Kenyan courts couldn’t hear the case. This is a ruling on **jurisdiction**: which court may decide. In April 2026, the labor court ordered a Meta manager to be questioned about a statement for the company. As of December 2026, we found no final judgment on the claims themselves. Meta says that it didn’t employ the workers.",
          "Researchers disagree about how to describe this work. Mary Gray and Siddharth Suri’s term [[ghost-work]] stresses that it is hidden. Julián Posada and others study how platforms use economic crises, for example in Venezuela. Others warn that such words can make workers look helpless, and point to skill, choice and organizing.",
          "Policy ideas include reports on the people in a company’s supply chain, a minimum rate per hour of real time, limits on secrecy contracts and support for people who review harmful content. A common objection is that rules in one country may move the work to another. Supporters answer that this is a reason for international rules."
        ]
      },
      related:["platform-labour", "tas-worker-status-compared", "global-value-chains", "algorithms-society"],
      read:[{book:"datafem", where:"Chapter 7 “Show Your Work”"}],
      sources:[
        {t:"World Bank (2023), Working Without Borders: The Promise and Peril of Online Gig Work", url:"https://openknowledge.worldbank.org/entities/publication/ebc4a7e2-85c6-467b-8713-e2d77e954c6c"},
        {t:"Conflict of Laws (2026), Jurisdiction over Meta Inc. in Kenyan courts: three ongoing lawsuits", url:"https://conflictoflaws.net/2026/jurisdiction-over-meta-inc-in-kenyan-courts-three-ongoing-lawsuits/"}
      ],
      checked:"2026-12"
    },
    {
      id:"tas-worker-status-compared",
      title:"Employee, contractor or something between",
      aka:["worker status", "employment status", "misclassification", "presumption of employment", "dependent contractor"],
      tags:["work", "law", "platforms", "global"],
      summary:"Worker status is the legal category that decides which rights you have. Courts look at how the work is done, and countries choose different categories.",
      levels:{
        starter:[
          "Two people deliver food in the same street. One is an employee and gets paid when she is ill. The other is self-employed and gets nothing. The work looks the same, but the legal category is different.",
          "This category is called [[tas-worker-status|worker status]]. In many countries there are two main ones: employee and self-employed. Some countries have a middle category with some rights.",
          "The name in the contract isn’t always the final word. Judges often look at the facts. Who sets the price? What happens if you say no? Who chooses how to do the work? Whose customer is it?",
          "The more the company controls, the more the work looks like employment.",
          {key:"Look at how the work is really done before you look at the name of the contract."}
        ],
        builder:[
          {
            table:[
              ["Model", "Usual rights", "Who carries the risk"],
              ["Employee", "Minimum pay, sick pay, paid holidays, protection from unfair dismissal", "Mostly the employer"],
              ["Middle category", "Some rights, such as minimum pay or injury insurance", "Shared"],
              ["Self-employed", "Few or no work rights, and more freedom to choose customers and prices", "Mostly the worker"]
            ]
          },
          "Status affects money in ways that an hourly rate hides. To compare two jobs, subtract the costs, count the waiting time and think about what happens in a month of illness.",
          "Three routes are being tried. **Courts** apply old categories to new work: the UK Supreme Court found in 2021 that Uber drivers were “workers,” and New Zealand’s found in 2025 that four drivers were employees. **Parliaments** write new categories: Singapore has had a separate group for platform workers since January 1, 2025. And some rules use a [[tas-employment-presumption|presumption]]: under the European Union’s 2024 directive, if the facts show control, the person counts as an employee unless the platform proves otherwise.",
          "None of these routes is automatic. A ruling helps the people in the case first, and others may have to go to court too. A new law needs inspectors who check it. A platform can also change its terms after a ruling, so that the facts look different.",
          "Before you repeat a claim about “gig workers,” check the place, the date, the law and the group of workers."
        ],
        pro:[
          "Legal tests differ. Some give most weight to control, some to economic dependence, and some to whether the person runs a real business. Contract terms count, but many systems follow the idea of the “primacy of facts,” which the ILO’s Recommendation No. 198 (2006) also supports.",
          "A third category has supporters and critics. Supporters say that it fits work which is both flexible and dependent. Critics say that companies can use it to move real employees into a weaker group, and that it creates new lines between groups to argue about.",
          "As of December 2026, the picture is moving. The deadline for the EU directive passed on December 2. The European Trade Union Confederation says that only 4 of 27 member states were ready on time. Brazil’s Supreme Federal Court moved its case on app drivers to 2027. New Zealand’s parliament changed the law on contractors in February 2026, after its top court’s ruling, and in August Uber and the drivers’ union agreed on a settlement for older claims. The ILO’s Convention No. 193 attaches basic rights to platform work whatever the status, but only in countries that ratify it.",
          "Evidence on effects is still thin. The questions to test are clear: after a change, what happens to the number of workers, to pay per hour after costs, to prices and to the freedom to choose hours? A 2019 study of Uber drivers found that they placed a high value on flexible hours. One of its authors had worked for the company, and the study used the company’s data."
        ]
      },
      related:["platform-labour", "labor-markets-wages", "tas-software-as-manager", "work-globalization"],
      read:[{book:"osecon", where:"Section 14.2 “Wages and Employment in an Imperfectly Competitive Labor Market”"}],
      sources:[
        {t:"JURIST (November 2025), New Zealand Supreme Court rules Uber drivers are employees", url:"https://www.jurist.org/news/2025/11/new-zealand-supreme-court-rules-uber-drivers-are-employees/"},
        {t:"Agence Europe (December 2026), Only four Member States transposed EU Platform Work Directive on time, says ETUC", url:"https://agenceurope.eu/en/bulletin/article/13995/25/only-four-member-states-transposed-eu-platform-work-directive-on-time-says-etuc"},
        {t:"ILO (2026), Convention No. 193 at a glance", url:"https://www.ilo.org/sites/default/files/2026-09/Convention%20No%20193%20at%20a%20glance.pdf"}
      ],
      checked:"2026-12"
    },
    {
      id:"tas-software-as-manager",
      title:"When software manages people",
      aka:["algorithmic wage", "deactivation", "workplace monitoring", "automated scheduling"],
      tags:["work", "data", "rights", "fairness"],
      summary:"Software can assign work, measure it, set pay and remove people. Five questions help you to judge a measure: purpose, need, time and access, errors, voice.",
      levels:{
        starter:[
          "Some people have a boss they have never met, because the boss is a program. It sends them a job, times it, sets the price and may close their account.",
          "This can be useful. A program doesn’t have favorites, and it can send the nearest driver. It can also be unfair. It counts what is easy to count, and it doesn’t know that the elevator was broken.",
          "A number about a person is like a photo taken through a keyhole. It can be sharp and still miss most of the room.",
          "So ask five questions about any measure. What is it for? Could less data do the job? Who sees it, and for how long? What can it get wrong? Can the worker see it and answer?",
          {key:"A score should start a conversation with a person. It shouldn’t end one."}
        ],
        builder:[
          "Software can do four parts of a manager’s work: assign, measure, set pay, and punish or remove. Look at each one separately, because the risks differ.",
          {
            table:[
              ["Question", "A good sign", "A warning sign"],
              ["Purpose", "One clear reason, written down", "“To improve performance”"],
              ["Need", "Team averages where they are enough", "Every second of every person"],
              ["Time and access", "Deleted after a short, stated time", "Kept “in case it is useful”"],
              ["Errors", "Known mistakes are listed", "“The system is objective”"],
              ["Voice", "Workers can see, comment and appeal", "“This decision is final”"]
            ]
          },
          "A fair message about a decision names the fact, the reason, the end date, the person who will check and the way to answer. If a person only clicks OK, it isn’t a review. A reviewer needs time, information and the power to say no.",
          "Be careful with comparisons between people. A driver in a city center and a driver in a village have different roads, customers and waiting times. A ranking that ignores this punishes one of them for where they work. The same is true of a nurse with difficult patients or a clerk with complicated cases.",
          "Rules inside software can change. In 2025, Chinese delivery platforms announced the end of fines for late orders. In a US experiment, more stable shifts in Gap stores went together with higher sales."
        ],
        pro:[
          "Two European cases show where the lines are being drawn. In December 2025, France’s Conseil d’État reviewed a 32-million-euro fine against Amazon France Logistique. It accepted that three measures of speed and pauses could rest on the company’s legitimate interest. It upheld the finding that keeping them all for 31 days broke the rule of [[data-minimization|data minimization]], along with failures in information and security. The fine fell to 15 million euros.",
          "In 2026, the Dutch regulator fined Uber 824,990,000 euros. It found fully automated blocking of drivers’ accounts between 2018 and 2022, against Article 22 of the General Data Protection Regulation ([[gdpr|GDPR]]), and missing information. The regulator says that the violations have stopped. Uber has appealed, so the case isn’t over.",
          "Read together, the cases say that measuring can be lawful, that keeping more data than you need isn’t, and that a decision with serious effects needs a real person. The EU’s platform work directive and the ILO’s Convention No. 193 add rules on human review.",
          "On pay, Veena Dubal’s term “algorithmic wage discrimination” (2023) describes individual rates that depend on data about the worker. Economists who defend changing prices point to shorter waiting times and more supply when demand is high. To test either claim, outsiders need data that companies rarely publish. This is why access to data is part of the debate."
        ]
      },
      related:["platform-labour", "ai-decisions-about-people", "tas-worker-status-compared"],
      read:[{book:"soc", where:"Section 6.3 “Formal Organizations”"}],
      sources:[
        {t:"Conseil d’État (December 23, 2025), Decision No. 492830 (in French)", url:"https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2025-12-23/492830"},
        {t:"European Data Protection Board (October 8, 2026), Dutch DPA fines Uber EUR 824,990,000", url:"https://www.edpb.europa.eu/news/dutch-dpa-fines-uber-eur-824-990-000-for-unlawful-automated-decision-making-and-insufficient_en"}
      ],
      checked:"2026-12"
    },
    {
      id:"tas-work-transition-policy",
      title:"Helping people when work changes",
      aka:["flexicurity", "retraining", "active labor market policy", "basic income", "just transition"],
      tags:["work", "policy", "economy", "evidence"],
      summary:"Countries can shape a change before it comes, protect incomes while it happens and help people into new work afterward. Each choice has costs, limits and supporters.",
      levels:{
        starter:[
          "When a job disappears, a person needs three things: a warning, some money and a way forward. Countries give these in different amounts.",
          "**Before:** workers hear about the change early and can help to decide how a tool is used. **During:** benefits or cash replace part of the lost pay. **After:** courses, advice or help with a new business lead to other work.",
          "Think of crossing a river. You can build the bridge better, give people a life jacket or help them on the other side. Most countries do some of each.",
          "People disagree about how much of each is right. Part of the disagreement is about facts, such as whether a course helps. Another part is about values, such as what people owe each other.",
          {key:"Ask when the help comes, who can get it and who pays."}
        ],
        builder:[
          {
            table:[
              ["Tool", "What the evidence says", "A limit"],
              ["Training", "A 2018 review of more than 200 programs: little effect in the first year, better results after two or three", "Slow. People need income while they learn"],
              ["Cash", "In a US trial, about 1.3 hours less work a week. In Kenya, no sign of less work overall", "Trials end, and people know it"],
              ["Easy dismissal with strong benefits (Denmark)", "Many people change jobs, and most are protected while they do", "Needs high taxes, trust and strong unions"],
              ["Course credits (Singapore)", "They make it easier for people in mid-career to study", "A credit isn’t a job. Employers must accept the course"]
            ]
          },
          "The table shows averages, and averages hide people. A course may help a 30-year-old in a big city and do little for a 58-year-old in a town with one employer. Ask for results by age, place and type of job.",
          "To judge a proposal, write down four things: who gets the help, at which moment, what it costs per person and who is left out. Self-employed and platform workers are often missing.",
          "Then separate the claims. “Cash makes people stop working” is a claim about facts, and studies can test it. “People should earn their income” is a value. You can respect a value and still ask for better facts."
        ],
        pro:[
          "[[tas-flexicurity|Flexicurity]] is usually described as a triangle: flexible rules for hiring and dismissal, generous income support, and active programs with duties for job seekers. Research on Denmark warns against copying one corner without the others. Easy dismissal without the support only moves the risk to workers.",
          "In the US study by OpenResearch, 1,000 people received 1,000 dollars a month for three years, and 2,000 people received 50 dollars. Those with the larger payment worked about 1.3 hours less a week, and their employment rate was about 2 percentage points lower in years two and three. The effects were larger for people under 30 and for single parents, but the authors call those results exploratory. Sam Altman, the head of OpenAI, helped to start and fund the project. Economists from several universities worked on the analysis. It is still fair to know who paid.",
          "In Kenya, the comparison of three designs is the most useful part. A large single payment, or a promise of 12 years, supported more business activity than small payments for two years. The design of a program can matter as much as its total cost.",
          "Results from trials don’t tell you everything about a national program. A small trial doesn’t change prices, wages or taxes for everyone else, and a national program might. This is the “general equilibrium” problem.",
          "A third group of ideas acts on the technology: rules on consultation, collective agreements about tools, or taxes that don’t favor machines over people. Supporters say that this treats the cause. Critics worry about slower growth and about activity moving abroad."
        ]
      },
      related:["kinds-of-unemployment", "labor-markets-wages", "tas-exposure-and-tasks"],
      read:[{book:"osecon", where:"Section 15.3 “The Safety Net”"}, {book:"wdr2020", where:"Chapter 8 “Policies for inclusion and sustainability”, section “Managing adjustment”"}],
      sources:[
        {t:"Card, Kluve and Weber (2018), What Works? A Meta Analysis of Recent Active Labor Market Program Evaluations", url:"https://academic.oup.com/jeea/article-abstract/16/3/894/4430618"},
        {t:"OpenResearch (2024), Key Findings: Employment and Income", url:"https://www.openresearchlab.org/findings/key-findings-employment-and-income"},
        {t:"Banerjee and others (2023), Universal Basic Income: Short-Term Results from a Long-Term Experiment in Kenya", url:"https://econweb.ucsd.edu/~pniehaus/papers/UBI_main_paper.pdf"}
      ],
      checked:"2026-12"
    }
  ],
  terms:[
    {id:"tas-exposure", term:"Exposure (to AI)", def:"A measure of how many of a job’s tasks AI could do or help with. It shows where change is possible, not what will happen.", codex:"tas-exposure-and-tasks"},
    {id:"tas-task", term:"Task", def:"One piece of work inside a job, such as answering an email or checking an invoice.", codex:"tas-exposure-and-tasks"},
    {id:"tas-augmentation", term:"Augmentation", def:"When a tool helps a person to do a task, and the person still does or controls it. If the tool does the task alone, that is automation.", codex:"tas-exposure-and-tasks"},
    {id:"tas-data-work", term:"Data work", def:"The human work of collecting, labeling, ranking and checking the material that AI systems learn from.", codex:"tas-data-work-behind-ai"},
    {id:"tas-microwork", term:"Microwork", def:"Very small online tasks that are paid one by one, such as labeling a photo.", codex:"tas-data-work-behind-ai"},
    {id:"tas-worker-status", term:"Worker status", def:"The legal category of a person’s work, such as employee or self-employed. It decides which rights the person has.", codex:"tas-worker-status-compared"},
    {id:"tas-employment-presumption", term:"Presumption of employment", def:"A rule that treats a person as an employee when certain facts show control, unless the company proves otherwise.", codex:"tas-worker-status-compared"},
    {id:"tas-algorithmic-wage", term:"Algorithmic wage", def:"Pay that a formula sets again and again, using data such as demand, place or a worker’s past choices.", codex:"tas-software-as-manager"},
    {id:"tas-deactivation", term:"Deactivation", def:"When a platform blocks a worker’s account, for a time or forever, so that the person can’t get work there.", codex:"tas-software-as-manager"},
    {id:"tas-flexicurity", term:"Flexicurity", def:"A mix of easy hiring and dismissal, strong unemployment benefits and active help with finding new work. Denmark is the best-known example.", codex:"tas-work-transition-policy"}
  ],
  bank:[
    {
      id:"t7u4-q01",
      lesson:"t7u4-l1",
      level:1,
      q:"What does “exposure to AI” measure?",
      options:[
        {t:"The chance that a worker loses the job this year", why:"Exposure has no date, and it doesn’t tell you the chance of losing a job."},
        {t:"How far AI could do or help with a job’s tasks", ok:true, why:"Exposure is about what AI could do, not about what will happen."},
        {t:"How often a worker uses a chatbot", why:"A job can be exposed even if nobody there uses AI. How often people use it is a separate question."},
        {t:"How much a company spends on AI tools", why:"Spending is a separate figure. Exposure is about the tasks in a job."}
      ]
    },
    {
      id:"t7u4-q02",
      lesson:"t7u4-l1",
      level:1,
      q:"In the ILO’s 2025 index, about how many workers worldwide have a job with **some** exposure to generative AI?",
      options:[
        {t:"One in four", ok:true, why:"In the ILO’s index, about 25% of workers have a job with some exposure."},
        {t:"One in thirty", why:"One in thirty is close to 3.3%, the share of workers in the highest group."},
        {t:"Two in three", why:"Two in three is far above the ILO’s figure."},
        {t:"Almost everyone", why:"Many jobs, for example in farming and building, have little exposure."}
      ]
    },
    {
      id:"t7u4-q03",
      lesson:"t7u4-l1",
      level:2,
      q:"A headline says, “AI will take 40% of jobs, says IMF.” Which correction is best?",
      options:[
        {t:"The figure should be 25%, because the ILO’s number is right and the IMF’s is wrong", why:"The two organizations use different methods, so both figures can be right. The problem is in the wording."},
        {t:"Nothing needs to change, because the IMF did publish the number", why:"The IMF did publish a number close to this, but it doesn’t measure how many jobs AI will “take.”"},
        {t:"“Will take” should be “could affect”", ok:true, why:"The IMF’s figure is about exposure, so it shows how many jobs AI could affect."},
        {t:"The IMF’s estimate covers only rich countries", why:"The estimate covers the whole world. The figure for advanced economies was about 60%."}
      ]
    },
    {
      id:"t7u4-q04",
      lesson:"t7u4-l1",
      level:2,
      q:"A translation tool halves the price of subtitles, and many small film makers start to order them. Which question does this answer?",
      options:[
        {t:"Quality: is the tool good enough?", why:"We don’t learn anything here about mistakes or quality."},
        {t:"Rules and trust: is it allowed?", why:"The example doesn’t mention a law or a problem with trust."},
        {t:"Cost: is the tool cheaper to run than a person, once checking is included?", why:"The tool did get cheaper, but the example is about what customers did next."},
        {t:"Demand: do people want more of it?", ok:true, why:"More film makers ordered subtitles because the price was lower."}
      ]
    },
    {
      id:"t7u4-q05",
      lesson:"t7u4-l1",
      level:3,
      q:"Two indexes give the job of “teacher” very different exposure scores. What should a careful reader conclude?",
      options:[
        {t:"The score depends on the method, so look at how each one was made", ok:true, why:"A job’s score can go up or down with the way that researchers choose and score its tasks."},
        {t:"One research team must have made a mistake in its calculations", why:"Both scores can be correct, because each team may use its own definitions."},
        {t:"Teaching can’t be affected by AI in any way", why:"The scores are different, but that doesn’t mean AI has no effect on teaching."},
        {t:"The average of the two scores is the true score", why:"The two scores measure different things, so their average has no clear meaning."}
      ]
    },
    {
      id:"t7u4-q06",
      lesson:"t7u4-l1",
      level:3,
      q:"In 2016, an AI scientist said people should stop training radiologists. Ten years later, US demand for them had grown. Why is this weak evidence that AI will **never** replace workers?",
      options:[
        {t:"Because radiologists don’t use AI", why:"Many radiologists do use AI. Think about what one job can tell us about all jobs."},
        {t:"Because the prediction was made by a scientist", why:"It doesn’t matter for this question who made the prediction."},
        {t:"Because pay for radiologists fell after 2016", why:"Reports in 2026 said that radiologists’ pay was higher."},
        {t:"Because it is one job, in one country, over ten years", ok:true, why:"Other jobs have other tasks, other rules and a different demand, so they may not go the same way."}
      ]
    },
    {
      id:"t7u4-q07",
      lesson:"t7u4-l2",
      level:1,
      q:"What is augmentation?",
      options:[
        {t:"A tool does the whole task alone", why:"When a tool does the whole task alone, it’s called automation."},
        {t:"A tool helps a person who still does the task", ok:true, why:"The tool helps, but the person still does the task and stays in control."},
        {t:"A company hires more people", why:"A company may hire more people, but the word doesn’t mean that."},
        {t:"A worker takes on a second job to earn more", why:"A second job has nothing to do with tools."}
      ]
    },
    {
      id:"t7u4-q08",
      lesson:"t7u4-l2",
      level:1,
      q:"Which task is generative AI likely to reach **earliest**?",
      options:[
        {t:"Repairing a roof after a storm", why:"Repairing a roof is physical work, and every roof is different."},
        {t:"Comforting a patient before surgery", why:"Before surgery, patients usually want a person to comfort them."},
        {t:"Signing a legal contract as the responsible lawyer", why:"Mistakes in a contract are serious, and a person must take responsibility for it."},
        {t:"A first draft of a routine reply", ok:true, why:"A routine reply is simple to write, and mistakes in a draft are easy to fix."}
      ]
    },
    {
      id:"t7u4-q09",
      lesson:"t7u4-l2",
      level:2,
      q:"In a Danish study, jobs for young people fell in some exposed occupations. The fall was the same whether or not employers encouraged AI. What does this suggest?",
      options:[
        {t:"AI may not be the main cause of the fall", ok:true, why:"If AI were the main cause, you’d expect a bigger fall where people used it more."},
        {t:"Employers who encourage AI treat young people badly", why:"Jobs fell just as much with employers who didn’t encourage AI."},
        {t:"Young people in Denmark can’t use chatbots", why:"The result doesn’t tell you what young people can do with chatbots."},
        {t:"The study’s figures on pay must be wrong as well", why:"The figures on pay come from official records, and they answer a different question."}
      ]
    },
    {
      id:"t7u4-q10",
      lesson:"t7u4-l2",
      level:2,
      q:"A nurse works 36 hours. Software could do most of the 9 hours of record keeping. Which sentence is correct?",
      options:[
        {t:"The hospital can cut a quarter of its nurses", why:"A quarter of the hours isn’t the same as a quarter of the nurses."},
        {t:"The nurse’s job is safe from any change", why:"The job will probably change, because software could do a lot of the record keeping."},
        {t:"Software could do most of 25% of the hours", ok:true, why:"Record keeping takes 9 of the 36 hours, and 9 ÷ 36 = 0.25, or 25%."},
        {t:"Software could do 9% of the job", why:"9 is the number of hours. To get the share, divide 9 by 36."}
      ]
    },
    {
      id:"t7u4-q11",
      lesson:"t7u4-l2",
      level:3,
      q:"Telephone operators lost work to automatic dialing. Later groups of young women found other jobs. Which question does this history teach you to ask today?",
      options:[
        {t:"Can we stop every new machine before it is used?", why:"This history doesn’t test that, and the question isn’t about what happened to the workers."},
        {t:"Do the new jobs go to the same people who lost the old ones?", ok:true, why:"The next generation did well, but many women who were already operators didn’t."},
        {t:"Are young workers better at their jobs than older ones?", why:"This history is about what happened to people. It doesn’t compare how good they were at their jobs."},
        {t:"Did phone calls become cheaper for the customers after the change?", why:"It’s fair to ask about the customers, but this story is about the workers."}
      ]
    },
    {
      id:"t7u4-q12",
      lesson:"t7u4-l2",
      level:3,
      q:"A study finds that an AI assistant helps beginners most. Another finds that companies hire fewer beginners. Which statement is right?",
      options:[
        {t:"The two results can’t both be true", why:"Both results can be true, because the studies answer different questions."},
        {t:"The first study shows that hiring will rise", why:"The first study looked only at people who already had the job."},
        {t:"The second study shows that the tool doesn’t work", why:"Companies can hire fewer people even if the tool works well."},
        {t:"They look at different things: skill in the job, and entry to it", ok:true, why:"A tool can make beginners better at the job and also mean that companies need fewer new people."}
      ]
    },
    {
      id:"t7u4-q13",
      lesson:"t7u4-l3",
      level:1,
      q:"Which of these is **revenue** and not pay?",
      options:[
        {t:"What a worker receives each month", why:"The money that a worker receives each month is pay."},
        {t:"All the money that comes into a company", ok:true, why:"Revenue is all the money that comes in. The company uses it for wages, rent and taxes, and the rest is profit."},
        {t:"What is left for the owners at the end", why:"The money that’s left for the owners at the end is profit."},
        {t:"The money that a worker saves", why:"A worker’s savings come out of their own income."}
      ]
    },
    {
      id:"t7u4-q14",
      lesson:"t7u4-l3",
      level:1,
      q:"In the ILO’s 2025 index, which countries have the larger share of workers with some exposure?",
      options:[
        {t:"Low-income countries, because they have fewer computers", why:"Low-income countries have the smaller share, 11%."},
        {t:"Both groups have the same share", why:"The shares are very different: 34% and 11%."},
        {t:"High-income countries", ok:true, why:"More people in high-income countries do office work, and AI can help with many office tasks."},
        {t:"The index doesn’t compare countries by income", why:"The index does compare countries by income, and the difference is large."}
      ]
    },
    {
      id:"t7u4-q15",
      lesson:"t7u4-l3",
      level:2,
      q:"A supermarket saves money with new software. Prices, pay and hours stay the same. Where did most of the saving probably go?",
      options:[
        {t:"To the owners, as profit", ok:true, why:"The customers and the workers didn’t get the saving, so it probably became profit."},
        {t:"To the customers, through better value", why:"The prices didn’t change, and the example doesn’t mention better service."},
        {t:"To the workers, because their work is easier", why:"The work may be easier, but the workers’ pay and hours are the same."},
        {t:"Nowhere, because a saving disappears", why:"The money doesn’t disappear. Somebody always gets a saving."}
      ]
    },
    {
      id:"t7u4-q16",
      lesson:"t7u4-l3",
      level:2,
      q:"Why might a rural clinic gain nothing from a good AI translation tool?",
      options:[
        {t:"Because translation isn’t useful in health care", why:"Translation helps a lot when patients and staff speak different languages."},
        {t:"Because clinics have high exposure to AI", why:"With high exposure, there would be more ways to use AI, not fewer."},
        {t:"Because the ILO doesn’t allow such tools in clinics", why:"The ILO doesn’t have a rule like that."},
        {t:"Because it has no stable connection or power", ok:true, why:"The clinic can’t use the tool without power and a connection, however good it is."}
      ]
    },
    {
      id:"t7u4-q17",
      lesson:"t7u4-l3",
      level:3,
      q:"A minister says, “Our workers have low exposure to AI, so we don’t need to do anything.” What is the best reply?",
      options:[
        {t:"Low exposure means that the workers are badly educated", why:"Exposure describes the tasks in a job. It isn’t a grade for the people who do it."},
        {t:"Low exposure figures are always false", why:"The figure may be right. The problem is what the minister concludes from it."},
        {t:"Workers may also miss the benefits, or lose services sold abroad", ok:true, why:"The minister’s average can hide both problems, so there may be a lot to do."},
        {t:"Exposure will be the same in every country within a year, so wait for it", why:"There’s no evidence for this, and the country still wouldn’t have a plan."}
      ]
    },
    {
      id:"t7u4-q18",
      lesson:"t7u4-l3",
      level:3,
      q:"Total jobs in a city stay the same after a new tool arrives. What would you need to know before you say that nobody lost?",
      options:[
        {t:"Whether the same people still have jobs, and at what pay", ok:true, why:"The total can stay the same while some people lose their jobs and others are hired."},
        {t:"How many tools the city’s companies bought", why:"The number of tools doesn’t tell you what happened to the people."},
        {t:"Whether the city’s population is growing", why:"A growing population may help to explain the total, but it doesn’t show who lost a job."},
        {t:"What the maker of the tool promised to its customers before the sale", why:"The maker’s promise doesn’t show what really happened to workers."}
      ]
    },
    {
      id:"t7u4-q19",
      lesson:"t7u4-l4",
      level:1,
      q:"What is microwork?",
      options:[
        {t:"Work that is done in very small companies", why:"The size of the company doesn’t matter. Big companies can use microwork too."},
        {t:"Work on very small machines, such as computer chips", why:"“Micro” is about the size of the tasks, not the size of a machine."},
        {t:"Part-time work of any kind", why:"You can have a part-time job with larger, normal tasks."},
        {t:"Very small online tasks, paid one by one", ok:true, why:"For example, someone gets paid for labeling one photo, and then for the next one."}
      ]
    },
    {
      id:"t7u4-q20",
      lesson:"t7u4-l4",
      level:1,
      q:"Someone chooses the better of two chatbot answers, all day. Which stage of building AI is this?",
      options:[
        {t:"Collecting examples", why:"People who collect examples make new ones or gather them."},
        {t:"Training and adjusting", ok:true, why:"The system learns from these choices which answers people prefer."},
        {t:"Selling the product", why:"People do this work long before the product is sold."},
        {t:"None, because machines do this alone", why:"People often do this ranking, as in this example."}
      ]
    },
    {
      id:"t7u4-q21",
      lesson:"t7u4-l4",
      level:2,
      q:"A platform says, “Our workers earn 8 dollars an hour.” What should you ask first?",
      options:[
        {t:"How many tasks are on the site each day?", why:"The number of tasks shows how busy the site is, but not which hours were counted."},
        {t:"Do the workers have a university degree?", why:"A degree may be interesting, but it doesn’t explain how the platform got 8 dollars."},
        {t:"Does the hour include unpaid searching and refused tasks?", ok:true, why:"If the platform leaves out unpaid time, the real rate can be much lower."},
        {t:"Do other platforms have more workers?", why:"The size of other platforms doesn’t show how this one counted the pay."}
      ]
    },
    {
      id:"t7u4-q22",
      lesson:"t7u4-l4",
      level:2,
      q:"A worker earns 12 dollars for 3 hours of paid tasks and 1 hour of unpaid tests. What is the real hourly rate?",
      options:[
        {t:"4 dollars", why:"You left out the unpaid hour of tests."},
        {t:"3 dollars", ok:true, why:"The worker spent 3 + 1 = 4 hours, and 12 ÷ 4 = 3."},
        {t:"12 dollars", why:"12 dollars is the total for all the hours, not for one."},
        {t:"9 dollars", why:"Divide the pay by all the hours: 12 ÷ 4."}
      ]
    },
    {
      id:"t7u4-q23",
      lesson:"t7u4-l4",
      level:3,
      q:"Kenyan judges ruled that a case against Meta can be heard in Kenya. What does this mean for the workers’ claims?",
      options:[
        {t:"The claims have been proved", why:"The court decided where the case can be heard, not who is right."},
        {t:"The claims have been rejected", why:"The case goes on, so the court hasn’t rejected the claims."},
        {t:"Meta must stop its services in Kenya", why:"The ruling doesn’t order Meta to stop anything in Kenya."},
        {t:"They can now be argued and decided there", ok:true, why:"The workers can now have a trial in Kenya, but nobody has decided yet who is right."}
      ]
    },
    {
      id:"t7u4-q24",
      lesson:"t7u4-l4",
      level:3,
      q:"Which plan would best test the claim that data work leads to better jobs later?",
      options:[
        {t:"Follow data workers and similar people for five years, and compare their jobs", ok:true, why:"If you compare them with similar people, you can see what might have happened without data work."},
        {t:"Ask the companies whether their workers are happy", why:"The companies want to look good, and a happy worker doesn’t show that a better job comes later."},
        {t:"Interview the three most successful former workers", why:"If you only ask successful people, you leave out everyone who didn’t succeed."},
        {t:"Count how many new data workers are hired each year", why:"Hiring numbers show that the work is growing, but not what happens to people later."}
      ]
    },
    {
      id:"t7u4-q25",
      lesson:"t7u4-l5",
      level:1,
      q:"What does worker status decide?",
      options:[
        {t:"How well someone does the job", why:"Status is a legal category. It isn’t a grade for someone’s work."},
        {t:"How long someone has worked", why:"The time that someone has worked is called length of service."},
        {t:"Which rights a worker has", ok:true, why:"For example, sick pay and paid holidays often depend on a worker’s status."},
        {t:"Which app someone must use", why:"A worker’s status has nothing to do with the choice of app."}
      ]
    },
    {
      id:"t7u4-q26",
      lesson:"t7u4-l5",
      level:1,
      q:"What does a presumption of employment mean?",
      options:[
        {t:"The worker counts as an employee unless the company proves otherwise", ok:true, why:"If the company thinks that the person is independent, the company has to show it."},
        {t:"Every person who uses an app becomes an employee on the first day", why:"The rule applies only when the facts show control, not to everyone with an app."},
        {t:"The worker must prove everything in court", why:"With this rule, the company has to prove its side, not the worker."},
        {t:"The company can presume that workers agree to its terms", why:"The rule is about a worker’s status, not about agreeing to a company’s terms."}
      ]
    },
    {
      id:"t7u4-q27",
      lesson:"t7u4-l5",
      level:2,
      q:"Which fact points most clearly toward an **independent** business?",
      options:[
        {t:"The app sends a warning after two refused jobs", why:"If an app punishes people for refusing a job, that’s a sign of control."},
        {t:"The app sets a fixed price for every job", why:"If the app sets the price, that’s a sign of control."},
        {t:"The worker wears the platform’s uniform", why:"A uniform suggests that the platform makes the rules."},
        {t:"The worker bargains with customers over the price", ok:true, why:"Independent businesses usually set their own prices or bargain over them."}
      ]
    },
    {
      id:"t7u4-q28",
      lesson:"t7u4-l5",
      level:2,
      q:"Customers pay 500 in a week. The platform keeps 20%, and costs are 100. The rider works 30 hours, waiting included. What is the hourly income?",
      options:[
        {t:"16.67", why:"You divided 500 by 30, but the platform’s share and the costs have to come off first."},
        {t:"10", ok:true, why:"The platform takes 100, and the costs are 100, so 300 is left. 300 ÷ 30 = 10."},
        {t:"13.33", why:"You took off only one of the two amounts."},
        {t:"3.33", why:"You divided the 100 for costs by 30. Divide the money that’s left."}
      ]
    },
    {
      id:"t7u4-q29",
      lesson:"t7u4-l5",
      level:3,
      q:"A blog says, “Courts have decided that Uber drivers are employees.” Which reply is most accurate?",
      options:[
        {t:"No court has ever ruled for drivers", why:"Courts in the UK and New Zealand have ruled for drivers."},
        {t:"The blog is right, and the rule is the same in every country now", why:"Each ruling is about the law of one country, and Brazil’s court hasn’t decided yet."},
        {t:"It depends on the country and the case", ok:true, why:"The UK used a middle category, for example, and New Zealand’s court ruled on four drivers."},
        {t:"Courts can’t rule on work that is done through an app", why:"Courts have ruled on this kind of work several times."}
      ]
    },
    {
      id:"t7u4-q30",
      lesson:"t7u4-l5",
      level:3,
      q:"On platform workers’ rights, what is the main difference between Singapore’s approach and the EU’s directive?",
      options:[
        {t:"Singapore bans platform work, and the EU allows it", why:"Singapore allows platform work and gives platform workers some rights."},
        {t:"The EU’s rules cover only taxi drivers", why:"The EU’s directive covers platform work in general, not only taxis."},
        {t:"Singapore left the question to its courts, and the EU left it to each platform", why:"Singapore and the EU both dealt with the question by making law."},
        {t:"Singapore made a new category, and the EU presumes employment", ok:true, why:"The EU treats workers as employees if the platform controls them. Singapore didn’t call them employees."}
      ]
    },
    {
      id:"t7u4-q31",
      lesson:"t7u4-l6",
      level:1,
      q:"What is an algorithmic wage?",
      options:[
        {t:"A bonus for people who write software", why:"The word isn’t about people who write software."},
        {t:"Pay that a formula keeps changing, using data", ok:true, why:"The formula may use demand, the place or what the worker chose in the past."},
        {t:"The legal minimum wage in a technology company", why:"A law or an agreement sets a minimum wage, not a formula that keeps changing."},
        {t:"Any salary that is paid through an online bank", why:"It doesn’t matter how the money is sent to the worker."}
      ]
    },
    {
      id:"t7u4-q32",
      lesson:"t7u4-l6",
      level:1,
      q:"What does deactivation mean for a platform worker?",
      options:[
        {t:"The account is blocked, so no work can be found there", ok:true, why:"The platform can block the account for a time or forever."},
        {t:"The worker takes a holiday of a few days", why:"Workers choose their own holidays, but they don’t choose to be deactivated."},
        {t:"The phone’s battery is empty", why:"The word is about the worker’s account, not about the phone."},
        {t:"The worker’s rating goes up after a very good week", why:"A higher rating is good news for a worker, and deactivation isn’t."}
      ]
    },
    {
      id:"t7u4-q33",
      lesson:"t7u4-l6",
      level:2,
      q:"A store keeps second-by-second records of each worker for a year, “in case they are useful.” What is the clearest problem with this?",
      options:[
        {t:"Errors: the records must be wrong", why:"The records may be correct. The problem is how many there are and how long the store keeps them."},
        {t:"Voice: workers may never speak", why:"The example doesn’t say whether workers may speak."},
        {t:"Need: it collects more than any stated purpose requires", ok:true, why:"“In case they are useful” isn’t a purpose, so the store can’t say why it needs the records."},
        {t:"None of them, because the store owns the records", why:"Even if the store owns the records, it still needs a reason to keep them."}
      ]
    },
    {
      id:"t7u4-q34",
      lesson:"t7u4-l6",
      level:2,
      q:"Which message gives a worker the best chance to correct a mistake?",
      options:[
        {t:"“Your account is under review. Please wait.”", why:"The worker doesn’t get a reason, a date or a way to answer."},
        {t:"“You broke our rules several times this month, as our system has clearly shown.”", why:"The worker can’t tell which rules they broke, when it happened or how to reply."},
        {t:"“Our decision was made carefully and is final.”", why:"If the decision is final, the worker can’t correct anything."},
        {t:"“Trips on May 2 look unusual. Reply by May 8.”", ok:true, why:"The worker can check what happened on May 2, and they know when to reply."}
      ]
    },
    {
      id:"t7u4-q35",
      lesson:"t7u4-l6",
      level:3,
      q:"What do the European data cases about Amazon’s warehouse workers and Uber’s drivers have in common?",
      options:[
        {t:"Each was about limits on data or on automated decisions", ok:true, why:"The Amazon case was about keeping too much data. The Uber case was about blocking accounts without a person deciding."},
        {t:"In each, all monitoring of workers was declared illegal", why:"In the Amazon case, the French court accepted that some measures can be lawful."},
        {t:"In each, the company agreed with the fine at once", why:"Both companies appealed."},
        {t:"In each, the workers were accused of stealing data", why:"The cases were about how the companies used data about their workers."}
      ]
    },
    {
      id:"t7u4-q36",
      lesson:"t7u4-l6",
      level:3,
      q:"A manager approves 400 automatic suspensions in one hour. Why is this not a real human review?",
      options:[
        {t:"Because managers aren’t allowed to use computers", why:"Managers may use computers. The problem here is the speed."},
        {t:"Because there was no time to look at any case", ok:true, why:"With 400 cases in an hour, the manager has nine seconds for each one. You can’t check facts or disagree in that time."},
        {t:"Because only a judge can suspend a worker’s account", why:"A company can suspend an account itself, but such a serious decision needs a real check."},
        {t:"Because software made the first list of cases", why:"It’s fine if software helps to find the cases, but then a person really has to check them."}
      ]
    },
    {
      id:"t7u4-q37",
      lesson:"t7u4-l7",
      level:1,
      q:"What does flexicurity combine?",
      options:[
        {t:"Flexible hours and secure passwords", why:"The “security” in the word is about income, not computers."},
        {t:"Fixed jobs for life and low taxes", why:"Danish employers can dismiss people quite easily, and taxes are high."},
        {t:"Easy hiring and firing with strong support", ok:true, why:"The “security” part means benefits and active help for people who lose a job."},
        {t:"Free courses for everyone, but no benefits", why:"Income support is a central part of flexicurity."}
      ]
    },
    {
      id:"t7u4-q38",
      lesson:"t7u4-l7",
      level:1,
      q:"What did the 2018 review of programs for job seekers find about time?",
      options:[
        {t:"Effects were strongest in the first month and then disappeared", why:"The review found the opposite. The effects grew with time."},
        {t:"Time made no difference to the results", why:"The review did find a difference over time, and it was one of the main findings."},
        {t:"Results were better after two or three years", ok:true, why:"In the first year, the average effect was close to zero."},
        {t:"Programs must last at least ten years to help anyone", why:"The review didn’t say that programs have to last this long."}
      ]
    },
    {
      id:"t7u4-q39",
      lesson:"t7u4-l7",
      level:2,
      q:"Which statement is a **value**, not a finding?",
      options:[
        {t:"Employment fell by 2 percentage points", why:"You can measure employment, so this is a finding."},
        {t:"Everyone deserves a basic income", ok:true, why:"People have to decide what others “deserve.” You can’t measure it."},
        {t:"The payments lasted three years", why:"The length of the payments is a fact about the study."},
        {t:"Some people in Kenya started small businesses", why:"Researchers saw and counted these businesses."}
      ]
    },
    {
      id:"t7u4-q40",
      lesson:"t7u4-l7",
      level:2,
      q:"A plan offers free courses but no income during them. Who is most likely to be left out?",
      options:[
        {t:"People with no savings and bills to pay", ok:true, why:"They can’t stop earning money while they learn."},
        {t:"People who like studying", why:"People who like studying may enjoy the course."},
        {t:"People who already have a new job", why:"People with a new job don’t need the course now."},
        {t:"People with a partner who earns a high income", why:"Their partner’s income makes it easier to manage without pay for some months."}
      ]
    },
    {
      id:"t7u4-q41",
      lesson:"t7u4-l7",
      level:3,
      q:"A trial gave cash to 1,000 people. Why might a program for a whole country have different effects?",
      options:[
        {t:"Because trials are always dishonest", why:"Nothing suggests that trials are dishonest. Think about the size of this one."},
        {t:"Because people in trials never spend the money", why:"People in trials do spend the money."},
        {t:"Because a country has only one kind of person", why:"A country has many kinds of people, and that can make the difference even larger."},
        {t:"Because it could also change prices, wages and taxes", ok:true, why:"A trial with 1,000 people hardly changes prices, wages or taxes, but a program for everyone could."}
      ]
    },
    {
      id:"t7u4-q42",
      lesson:"t7u4-l7",
      level:3,
      q:"“Technology isn’t weather.” Which position does this sentence support?",
      options:[
        {t:"Help people adapt, because change is natural and can’t be influenced by anyone", why:"The sentence says the opposite. We can’t choose the weather, but people do make choices about technology."},
        {t:"Protect incomes, because nobody can predict change", why:"You can want to protect incomes whoever controls the technology."},
        {t:"Shape the technology, because people make choices about it", ok:true, why:"People choose which tools to make, so rules can influence what they choose."},
        {t:"Do nothing, because forecasts are often wrong", why:"The sentence is about people’s choices, not about forecasts."}
      ]
    }
  ]
});
