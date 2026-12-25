/* Track 4 · Unit 8 · Surveys and numbers */
ICA.addUnit({
  id:"t4u8", track:"t4", n:8, title:"Surveys and numbers", icon:"📋",
  blurb:"Decide when a survey fits. Write questions that people can answer truthfully. Reach the right people. Report the numbers without overstating them.",
  goals:[
    "Decide whether a survey suits a research question, and choose a mode and an online tool with privacy in mind",
    "Write and test clear, neutral questions with fair answer options",
    "Design and analyze Likert-type rating questions correctly",
    "Explain sampling frames, response rates, nonresponse bias and the margin of error, and calculate them",
    "Summarize survey results fairly, using frequency tables, averages, standard deviation and cross-tabs"
  ],
  read:[
    {book:"bhatt", where:"Chapter 9, “Survey Research”", note:"The book is from 2012: it predates smartphone-first web surveys and the EU’s GDPR (2018), so the lessons add current tools and privacy rules."},
    {book:"bhatt", where:"Chapter 14, “Quantitative Analysis: Descriptive Statistics”"},
    {book:"soc", where:"Chapter 2, Section 2.2 “Research Methods” (on LibreTexts: 2.3)", note:"The part on surveys, populations and samples."}
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"t4u8-l1", title:"Is a survey the right tool?", minutes:50,
   hook:{q:"In a 2008 US poll, when “the economy” was read out as one of five choices, 58% picked it as the issue that mattered most to their vote. Another group was asked the same question with no list and answered in their own words. What share of them named the economy?", options:["About 75%","About 58%, the same","About 35%","About 5%"], answer:2, reveal:"About **35%**. Pew Research Center found that a list of choices changes answers. Only 8% of people given the list chose something not on it. But 43% of those who answered freely named something that the list didn’t include. Neither version is “wrong”. They measure slightly different things. This lesson covers when a survey fits and how people answer. It also shows how the question format and the way you ask shape the numbers."},
   goals:[
     "Say what kinds of research questions a survey answers well, and which it doesn’t",
     "Describe the four steps a person goes through to answer a question",
     "Choose between closed and open questions, and between survey modes",
     "Plan a questionnaire’s order and pick an online tool with privacy and data location in mind"
   ],
   learn:[
    {h:"What surveys are good at", body:[
      {lead:"A survey is like taking the same short measurement from many people, in the same way, so the answers can be counted and compared."},
      "A [[survey]] collects answers from people using a fixed set of questions. People either fill in a [[questionnaire]] themselves, or an interviewer reads the questions out. Everyone gets the same questions, so you can add answers up. You can count how many, how often and how much. You can also see how this differs between groups or changes over time.",
      "That makes surveys the natural choice for questions such as: What share of patients waited more than an hour? How many hours a week do apprentices study? Do farmers in two districts use different seed suppliers? Has trust in local libraries changed since the last survey?",
      "Surveys are weaker at other jobs. They can’t easily tell you **why** something happens in depth: a checkbox can’t follow up a surprising answer. They can’t prove that one thing **causes** another (see {{correlation-causation}}). They measure what people **say**, so they struggle with things people can’t remember or don’t want to admit. And people who can’t read the questions, or can’t be reached, are left out.",
      {table:[["Your question","Does a survey fit?","Often better"],["How common is X in this group?","Yes, if you can reach a fair sample","—"],["Why do people feel this way?","Partly","Interviews or focus groups (Unit 7)"],["Does changing X cause Y?","No","An [[experiment]]"],["What do people actually do?","Only what they report","Observation or records"],["Has someone already measured this?","Check first","[[secondary-data|Existing data]], such as a national statistics office"]]},
      {tip:"Before you write any question, search for existing data. National statistics offices, international bodies and research data archives may already have asked a large, well-drawn sample exactly what you want to know."}
    ]},
    {h:"How a person answers a question", body:[
      "Survey researchers often describe answering as four quick steps, a model set out by Roger Tourangeau, Lance Rips and Kenneth Rasinski in *The Psychology of Survey Response* (2000). Each step is a place where a question can fail.",
      {ol:[
        "**Understand** the question. If Kenji reads “How often do you exercise **regularly**?”, he must guess what counts as exercise and what “regularly” means.",
        "**Recall** the relevant information. Memory fades and it’s easy to misjudge when things happened: something from eight months ago can feel like “this year”.",
        "**Judge**: turn memories into an answer by counting, estimating or weighing feelings.",
        "**Report**: fit that answer into the options offered, and perhaps adjust it to look better to the researcher."
      ]},
      {fig:'<svg viewBox="0 0 340 352"><defs><marker id="t4u8-l1-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="8" y="8" width="130" height="64" rx="10" stroke-width="2"/><text x="73" y="36" text-anchor="middle">1 Understand</text><text class="s" x="73" y="56" text-anchor="middle">the question</text><text class="s" x="150" y="28">Fails with vague words,</text><text class="s" x="150" y="46">jargon, or two questions</text><text class="s" x="150" y="64">in one</text><path class="d-ink" d="M73 72 L73 94" stroke-width="2" marker-end="url(#t4u8-l1-a)"/><rect class="d-sage" x="8" y="96" width="130" height="64" rx="10" stroke-width="2"/><text x="73" y="124" text-anchor="middle">2 Recall</text><text class="s" x="73" y="144" text-anchor="middle">what happened</text><text class="s" x="150" y="116">Fails when memory fades</text><text class="s" x="150" y="134">or events slide into the</text><text class="s" x="150" y="152">wrong time period</text><path class="d-ink" d="M73 160 L73 182" stroke-width="2" marker-end="url(#t4u8-l1-a)"/><rect class="d-gold" x="8" y="184" width="130" height="64" rx="10" stroke-width="2"/><text x="73" y="212" text-anchor="middle">3 Judge</text><text class="s" x="73" y="232" text-anchor="middle">count or estimate</text><text class="s" x="150" y="204">Fails when the sum is</text><text class="s" x="150" y="222">hard, so people guess</text><text class="s" x="150" y="240">or take a shortcut</text><path class="d-ink" d="M73 248 L73 270" stroke-width="2" marker-end="url(#t4u8-l1-a)"/><rect class="d-rose" x="8" y="272" width="130" height="64" rx="10" stroke-width="2"/><text x="73" y="300" text-anchor="middle">4 Report</text><text class="s" x="73" y="320" text-anchor="middle">pick an option</text><text class="s" x="150" y="292">Fails when no option fits,</text><text class="s" x="150" y="310">or the true answer feels</text><text class="s" x="150" y="328">embarrassing</text></svg>', alt:"Four boxes in a column joined by arrows: 1 Understand the question, 2 Recall what happened, 3 Judge by counting or estimating, 4 Report by picking an option. Beside each box is how that step fails: vague words or two questions in one; fading memory or events in the wrong period; hard sums leading to guesses; no option that fits or an embarrassing true answer.", cap:"Every answer passes through four steps. Good question design removes the obstacles at each one."},
      {key:"Most bad survey data isn’t caused by dishonest people. It comes from questions that made one of the four steps hard."}
    ]},
    {h:"Closed and open questions", body:[
      "A [[closed-question|closed question]] gives a fixed list of answers: check one, check all that apply, choose a number on a scale, rank items. An [[open-question|open question]] lets people answer in their own words.",
      "Closed questions are quick to answer and easy to count, which is why most survey questions are closed. Their danger is the one in the warm-up: the list itself suggests answers and hides ones you didn’t think of. In the Pew Research Center example, people almost never went beyond the five options read to them.",
      "Open questions catch the unexpected, but they take longer, many people skip them, and someone has to read and group every answer before it can be counted. That grouping is a form of coding, which Unit 7 teaches.",
      {table:[["","Closed","Open"],["Speed for respondent","Fast","Slower; more skipped"],["Analysis","Count directly","Read and code first"],["Risk","List steers answers or misses some","Vague or very short answers"],["Best for","Measuring how common known answers are","Exploring; finding answers you didn’t expect"]]},
      {tip:"Pew’s questionnaire advice gives a good pattern. Ask an open version in a small pilot. See which answers come up most often. Then build your closed list from them, and keep an “Other (please specify)” option."}
    ]},
    {h:"Who asks, and how: survey modes", body:[
      "The **mode** is how the questions reach people: a web form, a paper form, a phone call or a face-to-face interview. Web and paper forms are **self-administered**; phone and face-to-face surveys are **interviewer-administered**.",
      {table:[["Mode","Strengths","Watch out for"],["Web form","Cheap, fast, data arrives tidy","Misses people offline or less confident online"],["Paper","Reaches people without internet","Data entry by hand; no skip logic"],["Phone","Interviewer can clarify; good reach","Answer lists must be short to remember"],["Face to face","Best for long or complex surveys, low literacy","Costly; people may change sensitive answers to look better"]]},
      "Mode changes answers. Pew Research Center and many studies report that people give more “socially acceptable” answers when an interviewer is present. They tend to overstate things like voting and charitable giving. They understate things like drug use. Web and paper forms that people fill in themselves reduce this. Mode also changes **who** can take part. A web-only survey of older residents in a rural area may miss many of them.",
      "Many large surveys now mix modes, for example a web form with a paper or phone option for people who prefer it."
    ]},
    {h:"The shape of a questionnaire", body:[
      "Order matters. Pew Research Center’s questionnaire guidance notes that the order in which questions are asked can influence how people respond, because earlier questions set the context for later ones. Asking about a bad experience first can affect every later rating.",
      {list:[
        "**Open with a short introduction**: who is asking, why, how long it takes, how answers are kept, that taking part is voluntary and questions can be skipped. This is part of [[informed-consent|informed consent]].",
        "**Start with easy, relevant questions** that show the survey is about what the introduction promised.",
        "**Group questions by topic**, with a short line when the topic changes.",
        "**Use skip logic** (branching) so people only see questions that apply to them: no car questions for people without a car.",
        "**Put personal background questions near the end** (age group, income band), unless you need them early to check who is eligible.",
        "**Keep it short.** Every question should have a good reason to be there: for each one, write down what you will do with the answer. If you can’t, cut it."
      ]},
      {warn:"If you plan to compare results with an earlier survey, keep the questions, their wording and their order the same. Changing any of them can create a “change” that is really just a different question."}
    ]},
    {h:"Choosing an online tool, and where the data goes", body:[
      "Most small surveys today are built online. Several tools are free or have free plans. These details were checked in November 2026. Plans change, so look at each one’s current pricing page.",
      {table:[["Tool","Cost and access","Data location notes"],["Google Forms","Free with a Google account; responses can go straight to Google Sheets","Stored by Google; some paid Google Workspace plans let organizations choose where some data is stored"],["Microsoft Forms","Free with a Microsoft account (up to 200 responses per form on free personal accounts)","Stored by Microsoft; work and school accounts follow the organization’s settings"],["LimeSurvey","Open source: install it free on your own server, or use the hosted Cloud (a small free plan of 25 responses a month, or paid plans)","Cloud lets you pick the server country (e.g. Germany, Finland, Canada, Australia)"],["KoboToolbox","Built for field data collection and works offline. A free Community plan is for people at non-profit organizations, including non-profit schools and universities. Paid plans are for personal or business use","Choose the Global server or the European Union server"],["Qualtrics","Paid; many universities and companies hold licenses","Set by the license holder"]]},
      "Why location matters: survey answers are often [[personal-data|personal data]]. Data-protection laws such as the EU’s [[gdpr|GDPR]] set rules about storing and transferring it. Research ethics committees usually ask where the data will be kept and who can see it (see {{data-protection-laws}} and {{research-ethics}}). Rules differ by country and institution, so check yours.",
      {list:[
        "**Collect only what you need.** Don’t ask for names or email addresses unless you must, for example to send a prize.",
        "**Check identity settings.** Many tools can record sign-in emails, require sign-in, or log technical details such as IP addresses. A survey that does this isn’t [[anonymity|anonymous]], even if the introduction says so.",
        "**Know who can see responses**: collaborators on the form, the linked spreadsheet’s sharing settings, anyone with a results link.",
        "**Plan deletion**: when will you delete the raw responses?"
      ]},
      {key:"Never promise “anonymous” unless the tool’s settings collect nothing that identifies people. “[[confidentiality|Confidential]]” (you know, but won’t tell) is a different promise."}
    ]}
   ],
   try:[
    {id:"t4u8-l1-x1", type:"sort", q:"For each research question, is a survey a good fit, or would another method fit better?", buckets:["A survey fits well","Another method fits better"], items:[
      {t:"What share of a town’s households have a working smoke alarm, by their own report?", b:0, why:"Surveys are good at finding out “what share” of a group does or has something, as long as you can reach a fair sample of households."},
      {t:"Why do some family caregivers stop attending a support group after one visit?", b:1, why:"To understand “why” in depth, interviews work better, because you can follow up on each person’s reasons. A survey could come later and show how common those reasons are."},
      {t:"Does a reminder text message cause more people to attend vaccination appointments?", b:1, why:"This question asks about cause and effect, so you need an experiment. You’d send the text to some people at random and compare how many attend."},
      {t:"How many hours a week do apprentices in a trade spend studying outside work?", b:0, why:"A survey is good at measuring how common something is, or how much of it there is, across many people."},
      {t:"How did a country’s population size change between its last two censuses?", b:1, why:"The census figures already exist, so use them (secondary data) instead of asking people."},
      {t:"How satisfied are members of a community choir with rehearsal times, and does this differ by age group?", b:0, why:"With a short questionnaire, you can collect ratings from all the members and compare the age groups."}
    ]},
    {id:"t4u8-l1-x2", type:"mcq", q:"In a 2008 Pew poll, 58% picked “the economy” from a list as the top issue for their vote. Only 35% of another group named it when answering in their own words. What is the best conclusion?", options:[
      {t:"The list shaped the answers, so the question format is part of what it measures.", ok:true, why:"The list prompted people to think of “the economy”. The open question measured what came to mind without any help. When you report a number like this, say which format was used."},
      {t:"The open question was wrong, so open questions should never be used in serious surveys.", why:"Neither version is wrong. The open question shows what people bring up on their own, and it found answers that the list missed (43% gave an answer that wasn’t on it)."},
      {t:"People lied in the closed version.", why:"There’s no sign that anyone lied. A list reminds people of options that they agree with but might not have thought of. This is called a format effect."},
      {t:"The difference must be due to a small sample.", why:"A gap of 23 points is far too large to be chance. The two versions used different question formats, and the study shows how much that matters."}
    ]},
    {id:"t4u8-l1-x3", type:"match", q:"Match each answering problem to the step of the answering process where it happens.", pairs:[
      ["Lucía isn’t sure whether “household” includes her student son who lives away during the school year","Understand","Lucía isn’t sure what “household” means here, so the problem comes at the first step."],
      ["Tomás reports a hospital visit from 14 months ago as being “in the last year”","Recall","Tomás remembers the visit but puts it in the wrong period, so this is a memory problem."],
      ["Asked for monthly spending on transport, Mei guesses rather than adding up dozens of fares","Judge","Mei has to turn her memories into a number, and that’s the judgment step. When the sums are hard, people guess."],
      ["Oluwaseun’s true answer is “twice a month”, but the options only offer “weekly” or “never”","Report","Oluwaseun knows his answer, but none of the options fits it."]
    ]},
    {id:"t4u8-l1-x4", type:"mcq", q:"Cheska, a master’s student in regional disaster and community studies, is planning a survey of older residents in a rural district about access to health services. Many residents don’t use the internet. Which plan is best?", options:[
      {t:"Offer a paper form or a phone option alongside a web form.", ok:true, why:"With more than one way to answer, people without internet can take part too. The topic matters most to them, so the results shouldn’t leave them out."},
      {t:"Use only a web form, because it’s cheapest and the data arrives tidy.", why:"A web form is cheap, but people who are offline couldn’t answer. The results would mostly describe residents who are online."},
      {t:"Post the link on social media and use whoever replies.", why:"On social media, people choose themselves whether to take part, and you still miss everyone who is offline."},
      {t:"Ask only the residents she knows personally, because they will answer honestly.", why:"The people Cheska knows aren’t a fair sample of the district. And because they know her, some may answer less openly."}
    ]},
    {id:"t4u8-l1-x5", type:"order", q:"Put these parts of a questionnaire in a sensible order, from first to last.", items:[
      {t:"Introduction: who is asking, why, how long, how answers are kept, that it’s voluntary", why:"People need this information to decide whether they want to take part (informed consent), so it comes first."},
      {t:"An easy question clearly about the survey’s topic", why:"An easy question about the topic shows people that the survey is what you promised, and it helps them get started."},
      {t:"The main topic questions, grouped by subject", why:"The main questions come once people have settled in. Group them by subject, so that people don’t have to jump around."},
      {t:"Background questions such as age group and income band", why:"Put personal questions near the end, unless you need them first to check who is eligible."},
      {t:"A thank-you, and how to contact the researcher", why:"At the end, thank people and tell them how they can ask questions or withdraw."}
    ]},
    {id:"t4u8-l1-x6", type:"mcq", q:"Hana’s survey introduction says “This survey is anonymous.” Her form tool is set to record each respondent’s sign-in email address. What should she do?", options:[
      {t:"Turn off email collection, or explain that emails are recorded but kept confidential.", ok:true, why:"Hana’s promise must match what the tool does. She can either collect nothing that identifies people, or say clearly what she collects and how she protects it."},
      {t:"Nothing: email addresses don’t count as identifying information.", why:"An email address usually identifies a person directly. If the tool records it, the survey isn’t anonymous."},
      {t:"Keep the setting as it is, but delete the emails herself before anyone else sees them.", why:"Hana’s tool would still collect the answers together with people’s identities. So the promise of “anonymous” wouldn’t be true at the moment when people answer."},
      {t:"Add “Please don’t write your name” to the introduction.", why:"Even if nobody writes a name, the tool still records the email addresses automatically."}
    ]},
    {id:"t4u8-l1-x7", type:"explain", q:"A youth charity wants to know why young volunteers stop volunteering, and plans an online check-box survey of its current volunteers. Explain what this survey could tell them well, and what it would struggle with.", size:"3–4 sentences", hint:"Think about what surveys count well, and who this particular survey would reach.", model:"A survey is good at counting: it could show how common known reasons are, such as lack of time or travel costs, and compare age groups. But closed check-boxes can’t follow up a surprising answer, so they’re weak at explaining why in depth, and the list may hide reasons nobody thought of. It also measures what people say, not what they do. Most importantly, surveying current volunteers misses the people who have already stopped, who are the ones the question is about.", points:["Says surveys are good at how common or how many", "Says check-box surveys are weak at explaining why in depth", "Notes the frame misses people who have already stopped", "Names another limit: unforeseen reasons missing from the list, or measuring what people say rather than do"]}
   ],
   apply:{intro:"Plan a small survey you could really run. Keep it to people who agree to help, such as a friend, family member or colleague; Lesson 2 shows how to test it with them.", tasks:[
     {t:"Decide whether a survey fits", how:["Write your research question in one sentence.","Underline the key words: is it about how many, how often or how much (survey-friendly), or about why, cause, or what people actually do?","Search for existing data first, for example on your national statistics office’s website.","Decide: survey, another method, or both."], write:"My question… Survey-friendly or not, and why… Existing data I found… My decision…"},
     {t:"Build a first draft in a free form tool", how:["Choose a tool and sign in, or create a free account. Examples are Google Forms, Microsoft Forms or LimeSurvey’s free Cloud plan. KoboToolbox is free if you work or study at a non-profit organization, such as a non-profit university. All of them work in a phone browser.","Create a new blank form and give it a clear title.","Write the introduction: who you are, why you’re asking, how long it takes, how answers are kept, and that people can skip questions or stop.","Add four to six questions, mostly closed (multiple choice), plus one open “Is there anything else…?” question.","Use the tool’s preview to see the form as a respondent would, ideally on a phone."], write:"Tool I chose… My introduction… My questions… What looked odd in preview…"},
     {t:"Check the privacy settings", how:["Find the form’s settings and note whether it records email addresses, requires sign-in, or limits people to one response.","Find out where your tool stores data (its help pages or privacy page) and who can see the responses.","Decide whether your survey is anonymous, confidential, or neither, and correct your introduction if needed."], write:"What the tool records… Where data is stored… Who can see it… Anonymous or confidential?…"}
   ], proof:"A one-sentence research question, with a reason for your choice of method. A draft form with an introduction and four to six questions. Notes on what the tool records and where the data goes."},
   read:[
     {book:"bhatt", where:"Chapter 9, “Survey Research”", note:"Read the parts on questionnaire surveys and interview surveys. Online tools have changed a lot since 2012; the lesson covers current ones."},
     {book:"soc", where:"Chapter 2, Section 2.2 “Research Methods” (on LibreTexts: 2.3)", note:"The survey part: populations, samples and what surveys are good for."}
   ]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"t4u8-l2", title:"Writing and testing questions", minutes:60,
   hook:{q:"People are asked about a sensitive habit, such as how much alcohol they drink. In which situation do they, on average, report the least flattering (and usually more accurate) answers?", options:["Face to face with an interviewer","On the phone with an interviewer","Filling in a web form on their own","It makes no difference"], answer:2, reveal:"**Filling in a form on their own.** Survey research finds again and again that people give more “socially desirable” answers when an interviewer is present. They understate things like drinking and drug use. They overstate things like voting and giving to charity. Web and paper forms that people fill in themselves reduce this. Wording can help too. This lesson shows how, and it shows other ways that a question can steer or confuse people."},
   goals:[
     "Recognize and fix leading, loaded, double-barreled, double-negative and assumption-laden questions",
     "Write answer options that are balanced, exhaustive and don’t overlap",
     "Decide when to offer “Don’t know” and “Prefer not to say”",
     "Handle memory problems and sensitive topics",
     "Test a questionnaire with a pilot and cognitive interviews"
   ],
   learn:[
    {h:"One question, one clear meaning", body:[
      {lead:"A good survey question is like a good recipe step: everyone who reads it does the same thing."},
      "Jon Krosnick and Stanley Presser’s review of questionnaire research (2010) lists the long-standing rules of thumb. Most of them still hold up well. Use simple, familiar words. Keep sentences short. Avoid vague terms and be specific. Give answer options that cover everyone without overlapping. Avoid leading or loaded wording. Ask about one thing at a time. Avoid negatives, especially double negatives.",
      "Vague words are the most common problem because they don’t look vague to the writer. “Regularly”, “often”, “recently”, “income” and even “household” mean different things to different people.",
      {table:[["Vague","Clearer"],["Do you exercise regularly?","In the past 7 days, on how many days did you do at least 30 minutes of exercise that made you breathe harder?"],["What is your income?","What was your household’s total income before tax in the last 12 months? (with ranges)"],["Do you use the library recently?","Have you visited a public library in person in the past 4 weeks?"]]},
      {tip:"Define the time period, the unit and the thing. Then read the question aloud as if you were someone with a very different life from yours."}
    ]},
    {h:"Questions that push", body:[
      "A [[leading-question|leading question]] nudges people toward one answer: “Don’t you agree that the new opening hours are better?” A **loaded question** uses emotionally charged words (“wasteful”, “heroic”, “so-called experts”) that make one answer feel right. An **assumption** builds in something that may not be true: “How much did you enjoy the workshop?” assumes the person enjoyed it.",
      {table:[["Problem","Example","Neutral version"],["Leading","Don’t you agree the park needs more lighting?","How would you rate the lighting in the park?"],["Loaded","Should the council stop wasting money on art?","How should the council’s arts budget change: increase, stay the same, decrease?"],["Assumption","How much did you enjoy the workshop?","How would you rate the workshop overall?"]]},
      "A less obvious kind of push is the agree–disagree format itself. Many people tend to agree with statements whatever they say, which is called [[acquiescence-bias|acquiescence bias]]. Pew Research Center notes this is stronger among less educated and less informed respondents, and Krosnick and Presser recommend asking about the thing directly instead. Rather than “Agree or disagree: my commute is stressful”, ask “How stressful is your commute?” with labeled options from “Not at all” to “Extremely”."
    ]},
    {h:"Two questions in one, and double negatives", body:[
      "A [[double-barrelled-question|double-barreled question]] asks about two things but allows one answer: “How satisfied are you with the cost and quality of the bus service?” Someone who finds it cheap but unreliable can’t answer truthfully, and you can’t tell which part any answer refers to. Look for “and” or “or” joining two different things, and split them into two questions.",
      "A **double negative** makes people untangle logic before they can answer: “Do you disagree that the school should not ban phones?” Even careful readers get it wrong. Rewrite it as a direct choice: “Should the school ban phones during lessons? Yes / No / Not sure”.",
      {ex:"Before: “Do you oppose not extending the clinic’s hours?”\nProblem: “oppose” together with “not” makes a double negative.\nAfter: “Should the clinic extend its opening hours? Yes / No / No opinion”", label:"Example"}
    ]},
    {h:"Answer options that fit everyone", body:[
      "Options need to be **exhaustive** (everyone has an answer) and **mutually exclusive** (no one fits two). Overlapping ranges are a common mistake: if the bands are 18–25 and 25–35, where does a 25-year-old go? Write 18–24, 25–34, 35–44 and so on. Add “Other (please specify)” when you can’t list every possibility, and “Not applicable” when a question won’t apply to some people.",
      "Rating options should be **balanced**: as many positive as negative steps, with equal-feeling gaps. An unbalanced list makes people look more positive than they are.",
      {fig:'<svg viewBox="0 0 340 300"><text x="87" y="22" text-anchor="middle">Unbalanced</text><text x="253" y="22" text-anchor="middle">Balanced</text><rect class="d-sage" x="8" y="36" width="158" height="36" rx="8" stroke-width="1.5"/><text x="87" y="59" text-anchor="middle">Very satisfied</text><rect class="d-sage" x="8" y="80" width="158" height="36" rx="8" stroke-width="1.5"/><text x="87" y="103" text-anchor="middle">Satisfied</text><rect class="d-sage" x="8" y="124" width="158" height="36" rx="8" stroke-width="1.5"/><text x="87" y="147" text-anchor="middle">Quite satisfied</text><rect class="d-sage" x="8" y="168" width="158" height="36" rx="8" stroke-width="1.5"/><text x="87" y="191" text-anchor="middle">Slightly satisfied</text><rect class="d-rose" x="8" y="212" width="158" height="36" rx="8" stroke-width="1.5"/><text x="87" y="235" text-anchor="middle">Dissatisfied</text><rect class="d-sage" x="174" y="36" width="158" height="36" rx="8" stroke-width="1.5"/><text x="253" y="59" text-anchor="middle">Very satisfied</text><rect class="d-sage" x="174" y="80" width="158" height="36" rx="8" stroke-width="1.5"/><text x="253" y="103" text-anchor="middle">Satisfied</text><rect class="d-panel" x="174" y="124" width="158" height="36" rx="8" stroke-width="1.5"/><text x="253" y="147" text-anchor="middle">Neither</text><rect class="d-rose" x="174" y="168" width="158" height="36" rx="8" stroke-width="1.5"/><text x="253" y="191" text-anchor="middle">Dissatisfied</text><rect class="d-rose" x="174" y="212" width="158" height="36" rx="8" stroke-width="1.5"/><text x="253" y="235" text-anchor="middle">Very dissatisfied</text><text class="s" x="87" y="272" text-anchor="middle">4 positive, 1 negative</text><text class="s" x="87" y="290" text-anchor="middle">tilts results upward</text><text class="s" x="253" y="272" text-anchor="middle">2 positive, a middle,</text><text class="s" x="253" y="290" text-anchor="middle">2 negative</text></svg>', alt:"Two columns of five answer options. Left, unbalanced: Very satisfied, Satisfied, Quite satisfied, Slightly satisfied, Dissatisfied, which is four positive options and one negative. Right, balanced: Very satisfied, Satisfied, Neither, Dissatisfied, Very dissatisfied, which is two positive, a neutral middle and two negative.", cap:"An unbalanced scale offers four ways to be satisfied and one way not to be. A balanced scale mirrors its two sides."},
      "Order matters as well. Krosnick and Presser report that people lean toward options near the top when they **read** a list (a primacy effect). When they **hear** a list on the phone, they lean toward the last options (a recency effect). For unordered lists, such as reasons or brands, many tools can shuffle the order for each respondent. Never shuffle a rating scale, because its order has meaning."
    ]},
    {h:"“Don’t know” and “Prefer not to say”", body:[
      "Should you offer “Don’t know”? It depends on the question. For a factual question that some people can’t answer (“What year was your home built?”), “Don’t know” is an honest option and forcing a guess creates fake precision.",
      "For opinion questions the evidence is more surprising. Krosnick and Presser’s review found that offering “Don’t know” or “No opinion” did not consistently improve data quality. Many people who choose it do hold a view, and people can use it to avoid a question that takes effort. Some researchers therefore leave it off opinion questions but let people skip.",
      "“Prefer not to say” is different. It is about respect, not measurement. For personal topics such as income, health, religion or sexuality, people should be able to decline without leaving the whole survey. Ethics committees usually expect this. Most online tools also let you make questions optional instead of required.",
      {list:[
        "Keep these options **visually separate** from a rating scale, so “Don’t know” isn’t read as the middle point.",
        "Keep “Not applicable”, “Don’t know” and “Prefer not to say” as **separate codes** in your data. They mean different things.",
        "Report how many people chose them. Lesson 5 shows how they change percentages."
      ]}
    ]},
    {h:"Memory and sensitive topics", body:[
      "**Memory.** People forget. They also tend to pull events into the period being asked about. This error is called **telescoping**. Here are ways to help. Ask about a short, recent period (“the past 7 days” rather than “the past year”). Give anchors (“since New Year”, “since the start of the school term”). Break big questions into parts (“How many times did you see a doctor? …a nurse? …a pharmacist?”). Don’t make people do arithmetic that you could do yourself.",
      "**Sensitive topics.** People change their answers to look good, which is [[social-desirability-bias|social desirability bias]]. You can reduce it by:",
      {list:[
        "Using a mode that people **complete themselves**, rather than an interviewer, and collecting no identifying details if you can.",
        "Using **face-saving wording**: “Some people weren’t able to vote in the last election because they were busy or unwell. Did you vote?”",
        "Offering **ranges** rather than exact amounts for income or alcohol.",
        "Saying **why** you are asking and how answers will be protected.",
        "Placing sensitive questions **later**, once people trust the survey."
      ]},
      {warn:"Some topics (self-harm, abuse, illegal activity, immigration status) can put people at risk or cause distress. Real research on them needs ethics review, support information for participants and careful data protection. Don’t include them in practice surveys."}
    ]},
    {h:"Test before you launch", body:[
      "Pew Research Center calls pretesting an essential step in questionnaire design. Problems you can’t see as the writer show up immediately when someone else answers.",
      "A [[cognitive-interview|cognitive interview]] tests how people understand questions. You sit with someone like your intended respondents while they answer, using two techniques:",
      {list:[
        "**Thinking aloud**: “Please say whatever goes through your mind as you answer.”",
        "**Probing**: “What does ‘household’ mean to you here?”, “How did you arrive at that number?”, “Can you say that question back in your own words?”"
      ]},
      "Krosnick and Presser add a warning. Thinking aloud can change how people answer. So it shows misunderstandings well, but it does not show everything that happens in a real survey.",
      "A [[pilot-study|pilot]] then runs the whole survey, exactly as planned, with a small group from the target population. Check how long it takes. Check whether skip logic sends people to the right places. Check where people stop and which questions they skip. Check whether the exported data looks the way you expected. Expert review is free and catches many problems early. In expert review, an experienced colleague critiques the draft.",
      {key:"Pilot people should not be counted in the final results if you changed the questions afterwards: they answered a different survey."},
      "If your survey will be translated, test each language version. A word can be neutral in one language and loaded in another."
    ]}
   ],
   try:[
    {id:"t4u8-l2-x1", type:"spot", q:"Fatima drafted this questionnaire for a community sports center. Tap each question that has a problem.", ask:"has a problem", parts:[
      {t:"1. In the past 4 weeks, how many times did you visit the center?", flag:false, why:"This question is clear. It gives a fixed period and asks about something that people can count."},
      "\n",
      {t:"2. How satisfied are you with the changing rooms and the café?", flag:true, why:"This question is double-barreled. Someone could like the café and dislike the changing rooms, so ask about each one separately."},
      "\n",
      {t:"3. Age: 16–25 / 25–40 / 40–60 / 60+", flag:true, why:"The ranges overlap, because 25, 40 and 60 each fit two bands. There’s also no option for anyone under 16. Use 16–24, 25–39, 40–59, 60+ and check who is eligible."},
      "\n",
      {t:"4. How would you rate the cleanliness of the pool? (Very good / Good / Neither / Poor / Very poor)", flag:false, why:"The wording is neutral, and the five-point scale is balanced."},
      "\n",
      {t:"5. Don’t you agree the center should stay open later?", flag:true, why:"“Don’t you agree” is leading, because it pushes people toward yes. Ask “What closing time would suit you best?” or “Should the center stay open later? Yes / No / No opinion”."},
      "\n",
      {t:"6. Do you disagree that the gym should not be closed on Sundays?", flag:true, why:"“Disagree” and “not closed” together make a double negative. Ask directly: “Should the gym be open on Sundays?”"},
      "\n",
      {t:"7. Is there anything else you’d like to tell us about the center?", flag:false, why:"This open question is a good way to finish. It invites comments without steering people."}
    ]},
    {id:"t4u8-l2-x2", type:"match", q:"Match each flawed question to the best fix.", pairs:[
      ["How much did you enjoy the training course?","Ask “How would you rate the training course?” with balanced options","The original question assumes that people enjoyed the course. With a neutral rating, they can also say that it was poor."],
      ["How often do you use public transport? (Often / Sometimes / Rarely)","Ask about a defined period with countable options, such as days in the past 7","“Often” means different things to different people. When you ask for days in a fixed period, everyone counts the same way."],
      ["Over the past year, how many times did you buy fruit?","Ask about a shorter recent period, such as the past 7 days","Nobody can count how often they bought fruit in a whole year. With a short period, people guess less, and there’s less telescoping."],
      ["Agree or disagree: My neighborhood is safe at night.","Ask “How safe or unsafe do you feel walking in your neighborhood at night?”","Some people tend to agree with any statement, which is called acquiescence bias. You avoid this problem when you ask directly."]
    ]},
    {id:"t4u8-l2-x3", type:"sort", q:"Which problem does each question have?", buckets:["Leading or loaded","Double-barreled","Assumes something that may be untrue"], items:[
      {t:"Should the town stop pouring money into its failing museum?", b:0, why:"“Pouring money” and “failing” are loaded words, and they push people toward yes."},
      {t:"How useful and enjoyable were the parenting sessions?", b:1, why:"The question asks about two different things, because a session can be useful without being enjoyable."},
      {t:"Which streaming service do you use most?", b:2, why:"This question assumes that the person uses a streaming service. Add “I don’t use any”, or ask a filter question first."},
      {t:"Most dentists recommend flossing every day. Do you floss every day?", b:0, why:"When you quote what experts recommend, people feel pressure to say yes."},
      {t:"Was the nurse friendly and quick?", b:1, why:"A nurse can be friendly but slow, so ask about each quality separately."},
      {t:"How long is your drive to work?", b:2, why:"This question assumes that the person works and drives. Ask how they travel first, or offer other options."}
    ]},
    {id:"t4u8-l2-x4", type:"mcq", q:"Sione is asking members of a tenants’ association how much they pay in rent each month. Some live in social housing where rent is deducted automatically, and some share costs with relatives. Which design is best?", options:[
      {t:"Rent ranges, with separate “Don’t know” and “Prefer not to say” options, not required.", ok:true, why:"Ranges are easier and less sensitive than exact amounts. People who never see the bill can truthfully choose “Don’t know”. And with “Prefer not to say” and an optional question, you respect people’s right to decline."},
      {t:"An exact amount, required, so nobody can skip it.", why:"If you force people to answer, they guess or give up on the survey. Exact amounts are also more sensitive than ranges."},
      {t:"Ranges, with “Don’t know” placed as the middle option.", why:"In the middle, “Don’t know” looks like a mid-range rent, so you’d mix up two different answers."},
      {t:"Leave the question out completely, because money questions are always too sensitive to ask.", why:"You can ask about rent respectfully. If the information matters for the research, design the question carefully and keep it."}
    ]},
    {id:"t4u8-l2-x5", type:"mcq", q:"During a cognitive interview, Ana answers “How many people live in your household?” with 5. Which probe would best reveal whether the question works?", options:[
      {t:"“Who did you include when you counted, and was anyone you weren’t sure about?”", ok:true, why:"With this probe, you find out how Ana understood “household”. Did she count students who are away, lodgers, or a partner who works abroad? Cognitive interviews are there to find this out."},
      {t:"“Are you sure it’s 5?”", why:"This question sounds as if you doubt Ana’s honesty, and she may get defensive. You don’t learn how she understood the question."},
      {t:"“Most households have about three people. Does 5 sound right?”", why:"This probe is leading and may change Ana’s answer. Probes should be neutral."},
      {t:"“Great, let’s move on to the next question.”", why:"If you move on without a probe, you won’t learn whether Ana understood the question the way you meant it."}
    ]},
    {id:"t4u8-l2-x6", type:"order", q:"Put these questionnaire testing steps in a sensible order.", items:[
      {t:"Ask an experienced colleague to review the draft", why:"An expert review is cheap, and it catches obvious problems before you involve anyone else."},
      {t:"Run cognitive interviews with a few people like your respondents", why:"Next, find out how real people understand each question."},
      {t:"Revise the wording based on what you learned", why:"Fix the problems that you found in the interviews before you test the full survey."},
      {t:"Pilot the complete online survey with a small group, then check timing, skips and the exported data", why:"In a pilot, you test the final version from start to finish, including the technical side."},
      {t:"Launch the survey to the full sample", why:"Only launch the survey when you’ve tested both the questions and the tool."}
    ]},
    {id:"t4u8-l2-x7", type:"mcq", q:"Which question is most likely to get accurate answers about voting from people who didn’t vote?", options:[
      {t:"“Some people didn’t vote last time because they were busy or unwell. Did you vote?”", ok:true, why:"This face-saving wording makes it easier to give the less “desirable” answer. Pew Research Center describes this technique for reducing social desirability bias."},
      {t:"“As a responsible citizen, you voted in the last election, didn’t you?”", why:"This question is leading and loaded, so it’s even harder to say “no”."},
      {t:"“Did you vote in the last election?” asked face to face by an interviewer from the electoral office.", why:"With an interviewer, especially an official one, people feel more pressure to give the socially desirable answer."},
      {t:"“Did you fail to vote in the last election?”", why:"“Fail” is a loaded, negative word. The question still makes it sound shameful not to vote."}
    ]},
    {id:"t4u8-l2-x8", type:"explain", q:"Explain why “Do you exercise regularly?” is a weak survey question, and rewrite it so that everyone who reads it would understand it the same way.", size:"2–4 sentences", hint:"Which words could mean different things to different people? Define the time period, the unit and the thing.", model:"“Exercise” and “regularly” are vague: one person counts a daily walk to work and three times a month as regular, another only counts gym sessions several times a week. Their answers then measure different things, even if everyone is honest. A clearer version defines the time period, the unit and the activity: “In the past 7 days, on how many days did you do at least 30 minutes of exercise that made you breathe harder?”", points:["Identifies vague words (“exercise”, “regularly”)", "Explains that people interpret them differently, so answers aren’t comparable", "Rewrites with a defined time period", "Defines the activity or unit in the rewrite"]}
   ],
   apply:{intro:"Improve the draft questions from Lesson 1, then test them with one person who agrees to help. Tell them it’s practice and they can skip anything.", tasks:[
     {t:"Fix five questions", how:["Take five questions from your draft (or write five on a topic you care about).","Check each question against the problems in this lesson: vague words, leading, loaded, assumptions, double-barreled, double negatives, overlapping or unbalanced options, memory and sensitivity.","Rewrite each one, and note which problem you fixed.","Decide for each whether it needs “Don’t know”, “Not applicable” or “Prefer not to say”."], write:"Original… Problem… Rewritten version… Extra options and why…"},
     {t:"Run one cognitive interview", how:["Ask a willing friend, colleague or family member to answer your draft while thinking aloud.","After each question, use one neutral probe, such as “What does this question mean to you?” or “How did you choose that answer?”","Take brief notes (no recording unless they agree).","Mark every question where their understanding differed from yours."], write:"Questions they understood differently… What they said… How I’ll change each…"},
     {t:"Time a pilot run", how:["Revise the form in your survey tool.","Ask your tester (or do it yourself if no one is available) to complete it on a phone while you time it.","Download or open the responses and check that each question produced the data you expected."], write:"Time taken… Problems on a phone… Did the data look right?…"}
   ], proof:"Five before-and-after questions, with the problem named. Notes from one cognitive interview. A timed test run with the changes that you made."},
   read:[
     {book:"bhatt", where:"Chapter 9, “Survey Research”", note:"Its guidance on question wording, response formats and survey biases matches this lesson. For more recent evidence, see the Krosnick and Presser chapter listed in the Codex."}
   ]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"t4u8-l3", title:"Likert scales and rating questions", minutes:50,
   hook:{q:"The “Likert scale” is named after the American social scientist Rensis Likert. What was his original 1932 publication designed to measure?", options:["Customer satisfaction with products","People’s attitudes","Intelligence","Physical pain"], answer:1, reveal:"**Attitudes.** Likert’s 1932 monograph was titled *A Technique for the Measurement of Attitudes*. People rated a set of statements from “strongly approve” to “strongly disapprove”. The statements were on topics such as war and international relations. The scores for the items were added up into one total. That idea, many statements combined into one score, is what “Likert scale” strictly means. This lesson shows how to design and analyze these questions correctly."},
   goals:[
     "Tell a Likert item from a Likert scale, and build a simple scale score",
     "Choose the number of points, labels and whether to include a midpoint",
     "Explain why rating answers are ordinal and summarize them appropriately",
     "Check common claims about Likert scales against the evidence"
   ],
   learn:[
    {h:"Where the name comes from", body:[
      {lead:"One rating question is a single thermometer reading. A Likert scale is several readings combined, so one odd reading matters less."},
      "In 1932 Rensis Likert published *A Technique for the Measurement of Attitudes* (Archives of Psychology, No. 140). His method was simple. Write a set of statements about one topic. Ask people to respond to each one on a five-category scale: strongly approve, approve, undecided, disapprove, strongly disapprove. Score the categories 1 to 5. Add the scores to give each person a total.",
      "The method spread partly because it was simpler to build and score than earlier attitude-measurement techniques. Scoring the categories 1 to 5 gave totals almost identical to a more complicated statistical scoring method (a correlation of about 0.99). Today, rating questions of this kind are everywhere. Examples are course evaluations, patient experience surveys, staff surveys and product reviews.",
      "People often forget Likert’s main idea. An attitude such as “confidence using online health information” is too broad for one question to capture reliably. Several statements, each about a different side of it, measure it better together."
    ]},
    {h:"Item versus scale", body:[
      "Strictly, a single statement with its answer options is a **Likert item** (many researchers say **Likert-type item**). A [[likert-scale|Likert scale]] is a **set** of items about one idea, combined into a score. In everyday speech people call any agree–disagree question a “Likert scale”, so check which one a writer means.",
      {fig:'<svg viewBox="0 0 340 296"><defs><marker id="t4u8-l3-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><text class="s" x="108" y="22" text-anchor="middle">Four items, answers 1–5</text><rect class="d-lup" x="8" y="34" width="200" height="50" rx="8" stroke-width="1.5"/><text x="18" y="55">Item 1 → 5</text><text class="s" x="18" y="74">I know where to look</text><rect class="d-lup" x="8" y="94" width="200" height="50" rx="8" stroke-width="1.5"/><text x="18" y="115">Item 2 → 4</text><text class="s" x="18" y="134">I can judge its quality</text><rect class="d-rose" x="8" y="154" width="200" height="50" rx="8" stroke-width="1.5"/><text x="18" y="175">Item 3 ↺ 2 → 4</text><text class="s" x="18" y="194">I find it confusing</text><rect class="d-lup" x="8" y="214" width="200" height="50" rx="8" stroke-width="1.5"/><text x="18" y="235">Item 4 → 4</text><text class="s" x="18" y="254">I can use what I find</text><path class="d-ink" d="M208 59 L238 130" stroke-width="1.5" marker-end="url(#t4u8-l3-a)"/><path class="d-ink" d="M208 119 L236 140" stroke-width="1.5" marker-end="url(#t4u8-l3-a)"/><path class="d-ink" d="M208 179 L236 160" stroke-width="1.5" marker-end="url(#t4u8-l3-a)"/><path class="d-ink" d="M208 239 L238 170" stroke-width="1.5" marker-end="url(#t4u8-l3-a)"/><rect class="d-sage" x="240" y="100" width="92" height="96" rx="10" stroke-width="2"/><text x="286" y="124" text-anchor="middle">Scale</text><text x="286" y="144" text-anchor="middle">score</text><text x="286" y="168" text-anchor="middle">17</text><text class="s" x="286" y="186" text-anchor="middle">of 20</text><text class="s" x="170" y="286" text-anchor="middle">↺ reversed item: score = 6 − answer</text></svg>', alt:"Four item boxes on the left feed arrows into a Scale score box on the right. Item 1, I know where to look, answer 5. Item 2, I can judge its quality, answer 4. Item 3, I find it confusing, is reverse-worded: its answer 2 becomes 4. Item 4, I can use what I find, answer 4. The scale score is 17 out of 20. A note says a reversed item is scored 6 minus the answer.", cap:"A Likert scale combines several items about one idea. A negatively worded item is reverse-scored before adding."},
      "In the diagram, item 3 is worded the other way round: agreeing with “I find it confusing” means **less** confidence. Before adding, it is **reverse-scored**. On a 1–5 scale, the new score is 6 minus the answer, so 2 becomes 4 (on a 1–7 scale it is 8 minus the answer). Forgetting this step is one of the most common analysis errors.",
      "Reverse-worded items are often included to catch people who check the same column throughout. Krosnick and Presser warn they have costs too: some people misread them, and they don’t fully cancel out acquiescence. If you use them, word them simply and avoid double negatives.",
      "Before treating items as one scale, researchers check that the items go together. One way is a statistic called Cronbach’s alpha, which is linked to [[reliability]]. Even better, use an **established scale** that has already been tested for [[validity]]. Check its license: some scales are free to use, and others need permission or payment."
    ]},
    {h:"How many points, and how to label them", body:[
      "There is no single correct number. Five and seven points are the most common. Krosnick and Presser’s review found that reliability tends to rise from two points up to about seven, and then stops rising. They concluded that seven points are probably best in many cases. They add a caution for telephone surveys, where people must remember all the options as they listen.",
      "**Label every point with words** where you can. Their review found that fully labeled scales are more reliable than ones with words only at the ends (“1 = Strongly disagree … 7 = Strongly agree” with bare numbers in between). Choose labels that feel evenly spaced.",
      {table:[["Kind","Example labels","Use for"],["Bipolar (two opposite sides)","Very dissatisfied · Dissatisfied · Neither · Satisfied · Very satisfied","Feelings that can go either way"],["Unipolar (none to a lot)","Not at all · Slightly · Moderately · Very · Extremely","Amounts: how useful, how often, how worried"],["Frequency","Never · Rarely · Sometimes · Often · Always","How often something happens"]]},
      {tip:"Preview rating questions on a phone. Wide grids with many columns can be cramped or displayed differently on small screens, which can change how people answer."}
    ]},
    {h:"Odd or even: the middle point", body:[
      "An odd number of points gives a **midpoint** (“Neither agree nor disagree”); an even number forces people to lean one way. People argue about this, so here is what the evidence says.",
      {list:[
        "**Against dropping the middle:** Krosnick and Presser report that removing the midpoint pushes people with neutral views to one side. This makes the results less accurate. They cite a 1999 study by Colm O’Muircheartaigh and colleagues, which found that adding midpoints improved reliability and validity.",
        "**For caution**: some argue a midpoint invites people to take the easy option without thinking. The evidence on this is mixed.",
        "**A neutral view isn’t “Don’t know”**: someone who has thought and feels neutral differs from someone with no idea. Put “Don’t know” or “Not applicable” apart from the scale, not in the middle."
      ]},
      {key:"Offer a midpoint when neutral is a real position people can hold. If you leave it out, say so in your report, because it affects the percentages."}
    ]},
    {h:"Numbers that are really ranks: ordinal data", body:[
      "Coding answers as 1 to 5 makes them look like measurements, but they are [[ordinal-data|ordinal]]: the order is meaningful (“Agree” is more than “Neither”), but the distances aren’t known. Is the step from “Agree” to “Strongly agree” the same size as from “Neither” to “Agree”? Nobody can say.",
      "For a **single item**, the safest summaries are:",
      {list:[
        "the **frequency distribution**: how many chose each option (Lesson 5);",
        "the **median** (the middle answer) and the **mode** (the most common one);",
        "the share choosing the top two options, **if** you also show the full distribution."
      ]},
      "What about the **mean**? This is an old debate. Gail Sullivan and Anthony Artino’s widely cited 2013 editorial explains both sides. Means of single items can mislead, and the median is the usual choice. But reviews such as Geoff Norman’s (2010) argue that common “parametric” methods based on means are robust enough to use with Likert data, especially with **multi-item scale scores**. In practice many researchers report the mean of a scale score. Whatever you do, say which one you used and show the distribution too.",
      {ex:"Team A (10 people): every person answers 3.\nTeam B (10 people): five answer 1 and five answer 5.\nBoth teams: mean = 3, median = 3.\nBut Team A is calm and united; Team B is split down the middle.\nOnly the distribution shows the difference.", label:"Example", mono:true}
    ]},
    {h:"Agree–disagree, or ask directly?", body:[
      "Likert’s original items asked people to approve or disapprove of statements, and agree–disagree items are still common. But as Lesson 2 showed, they invite [[acquiescence-bias|acquiescence bias]]. Krosnick and Presser found that they are generally less reliable and valid than questions that ask directly about the quality you care about.",
      {table:[["Agree–disagree","Asking directly"],["“The website is easy to use.” Strongly disagree … Strongly agree","“How easy or difficult was the website to use?” Very difficult … Very easy"],["“I feel safe at work.” Strongly disagree … Strongly agree","“How safe do you feel at work?” Not at all safe … Completely safe"]]},
      "Agree–disagree items aren’t forbidden, and many established scales use them. If you adopt a tested scale, keep its wording so results stay comparable with other studies. If you are writing new questions, asking directly is usually the better choice."
    ]},
    {h:"Checking common claims", body:[
      {table:[["Claim","What’s accurate"],["“Any rating question is a Likert scale.”","People often use it that way, but strictly, a Likert scale is several items combined into one score."],["“Likert scales always have 5 points.”","Likert’s 1932 example used five; 5 and 7 are both common, and other numbers are used."],["“More points are always better.”","Reliability gains level off at around 7 points; very long scales are harder to answer."],["“The midpoint means no opinion.”","It should mean a neutral view. Keep “Don’t know” separate."],["“You can never calculate a mean.”","This is debated. Medians and distributions are safest for single items; means of multi-item scale scores are widely used."]]}
    ]}
   ],
   try:[
    {id:"t4u8-l3-x1", type:"mcq", q:"A report says: “We used a Likert scale: ‘How satisfied are you with the bus service?’ (1–5).” What is the most accurate description?", options:[
      {t:"It’s a single Likert-type item, not a multi-item Likert scale.", ok:true, why:"One rating question is called an item. Strictly speaking, a Likert scale combines several items about the same idea into one score."},
      {t:"It’s a Likert scale because it has five points.", why:"The number of points doesn’t make it a Likert scale. You need several items that you combine."},
      {t:"It isn’t a rating question at all.", why:"People do rate something here, so it’s a rating question. The only problem is what the report calls it."},
      {t:"It’s an open question.", why:"People choose from fixed options from 1 to 5, so this is a closed question."}
    ]},
    {id:"t4u8-l3-x2", type:"number", q:"A four-item scale uses 1–5 answers (5 = strongly agree). Item 3 is reverse-worded. Dmitri answers: item 1 = 4, item 2 = 5, item 3 = 2, item 4 = 3. What is his total scale score?", answer:16, tol:0, unit:"points", why:"Reverse item 3 first: 6 − 2 = 4. Then add the four scores: 4 + 5 + 4 + 3 = 16 (out of a possible 20).", wrongs:[
      {v:14, tol:0, why:"You added the answers without reversing item 3 (4 + 5 + 2 + 3). Flip a reverse-worded item first: 6 − 2 = 4."},
      {v:4, tol:0, why:"4 is Dmitri’s average item score (16 ÷ 4). The question asks for the total."},
      {v:3.5, tol:0, why:"You found the average without reversing item 3 (14 ÷ 4). Reverse the item first, and then add the four scores."},
      {v:18, tol:0, why:"Check how you reversed item 3. On a 1–5 scale, the reversed score is 6 − answer, so 2 becomes 4, not 6."}
    ], hint2:"Flip the reverse-worded item with 6 − answer, then add all four."},
    {id:"t4u8-l3-x3", type:"spot", q:"Kenji designed this rating question for a staff survey. Tap each part that is a design problem.", ask:"a design problem", parts:[
      "“How supported do you feel by your manager?”  ",
      {t:"1 = Not at all supported", flag:false, why:"It’s good to label the end points. It would only be a problem to leave the middle points without labels."},
      "  ·  ",
      {t:"2, 3, 4, 5, 6 with no labels", flag:true, why:"People have to guess what “4” means. Scales with unlabeled middle points are less reliable than fully labeled ones."},
      "  ·  ",
      {t:"7 = Completely supported", flag:false, why:"This end label is clear. The scale is unipolar, so it goes from none to complete."},
      "  ·  ",
      {t:"“Don’t know” placed between 3 and 4", flag:true, why:"In the middle, “Don’t know” looks like a neutral rating. Place it separately after the scale."},
      "  ·  ",
      {t:"The question is set as required with no way to skip", flag:true, why:"Some staff may not want to rate their manager. If the question is optional or offers “Prefer not to say”, you respect them and avoid forced answers."},
      "  ·  ",
      {t:"Seven points", flag:false, why:"Seven points are a good choice, and research supports it. Reliability tends to level off around there."}
    ]},
    {id:"t4u8-l3-x4", type:"sort", q:"Lucía has 200 answers to one five-point item (“How useful was the workshop?” Not at all … Extremely). Which summaries are safe on their own, and which need extra care?", buckets:["Safe on its own","Needs care or extra information"], items:[
      {t:"A table of how many people chose each option", b:0, why:"A frequency distribution shows all the answers, and it doesn’t assume anything about the distances between the options."},
      {t:"The median answer (“Very useful”)", b:0, why:"You only need the order of the options to find the median, and ordinal data has an order."},
      {t:"The mean, 3.7", b:1, why:"A mean assumes that the gaps between the options are equal, and people debate this for single items. If you report it, show the distribution too."},
      {t:"“72% found it very or extremely useful”", b:1, why:"Many reports combine the top two options, but this can hide a lot. Show the full distribution and the number of people who answered."},
      {t:"The mode (the most chosen option)", b:0, why:"The mode only needs categories, so it’s always safe. Just check whether several options are nearly tied."},
      {t:"“Twice as useful for Group B (mean 4) as Group A (mean 2)”", b:1, why:"You can only say “twice as” when a scale has a true zero and equal intervals. A rating of 4 isn’t twice a rating of 2."}
    ]},
    {id:"t4u8-l3-x5", type:"match", q:"Match each design choice to its main consequence.", pairs:[
      ["Removing the neutral midpoint","People with neutral views are pushed to one side","People with neutral views have to choose a side, and Krosnick and Presser report that this reduces accuracy."],
      ["Labeling every point with words","Answers are more reliable","In Krosnick and Presser’s review, scales with a label at every point do better than scales with labels only at the ends."],
      ["Using agree–disagree statements","Some people agree whatever the statement says","This tendency is called acquiescence bias. You can reduce it when you ask directly."],
      ["Forgetting to reverse-score a negatively worded item","The scale score is wrong for everyone","If someone agrees with that item, it means the opposite, so you have to flip the score first."]
    ]},
    {id:"t4u8-l3-x6", type:"mcq", q:"Amara wants to measure how much a training course helped participants. She is choosing between “Agree or disagree: The course helped me” and “How much did the course help you? (Not at all / A little / Somewhat / Quite a lot / A great deal)”. Which is better, and why?", options:[
      {t:"The second: it asks directly, with labeled options, avoiding acquiescence bias.", ok:true, why:"Amara wants to know “how much”, and this question asks for that directly. The labels go evenly from none to a great deal. The options are unipolar, which means that they run in one direction only."},
      {t:"The first, because agree–disagree statements are the only real Likert-style format.", why:"Likert’s original items used approve–disapprove, but direct rating questions are generally more reliable and valid."},
      {t:"The first, because people answer statements faster.", why:"A faster format doesn’t help if it adds bias. Direct questions aren’t noticeably harder to answer."},
      {t:"They are identical in quality; the choice doesn’t matter.", why:"Research that compares the two formats finds real differences in reliability and validity."}
    ]},
    {id:"t4u8-l3-x7", type:"explain", q:"Two teams both have a mean of 3 on a single five-point rating question. Explain why that mean could hide something important, and what you should report instead.", size:"3–4 sentences", hint:"What kind of data are rating answers, and what can a distribution show that a mean can’t?", model:"Rating answers are ordinal: the order means something, but the gaps between options aren’t known, so a mean of a single item can mislead. A mean of 3 could come from everyone choosing the middle option, or from half choosing 1 and half choosing 5. One team is united and neutral; the other is split down the middle. So I’d report the frequency distribution (how many chose each option), with the median or mode, and say which summary I used.", points:["Says rating answers are ordinal", "Gives an example of the same mean from very different answers", "Recommends showing the frequency distribution", "Mentions the median or mode as safer summaries"]}
   ],
   apply:{intro:"Practice designing and checking rating questions. No data collection from strangers is needed.", tasks:[
     {t:"Look at an established scale", how:["Search for a published, freely available scale in a field that interests you. Examples are a wellbeing, loneliness, job satisfaction or health literacy scale. National statistics offices and open-access journals publish some.","Note how many items it has and how many points. Note whether every point is labeled. Note whether any items are reverse-worded.","Check its license or terms of use: is it free for your purpose?"], write:"Scale name and source… Items, points, labels… Reversed items… License…"},
     {t:"Draft a four-item scale of your own", how:["Pick one idea to measure (for example, “confidence using a spreadsheet”).","Write four items that each touch a different side of it.","Choose direct wording and fully labeled options, or agree–disagree if you have a reason.","Write down how you will score it, including any reversed item."], write:"The idea… Four items… Labels… Scoring rule…"},
     {t:"Preview it on a phone", how:["Build the four items in your survey tool, using its multiple-choice or rating question type.","Preview the form on a phone, or shrink your browser window.","Check whether all labels are readable and whether the layout changes on a small screen."], write:"How it looked on a phone… What I changed…"}
   ], proof:"Notes on one established scale, including its license. Your own four-item scale with a scoring rule. Notes from previewing it on a phone."},
   read:[
     {book:"bhatt", where:"Chapter 6, “Measurement of Constructs”", note:"Covers rating scales and scaling methods, including Likert’s."},
     {book:"bhatt", where:"Chapter 7, “Scale Reliability and Validity”", note:"Explains how researchers check that items work together and measure what they claim."}
   ]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"t4u8-l4", title:"Who answers: samples, nonresponse and the margin of error", minutes:60,
   hook:{q:"In 1936 the US magazine *The Literary Digest* mailed about 10 million ballots and got 2.4 million back. The replies said Alf Landon would beat President Franklin Roosevelt. What happened?", options:["Landon won narrowly","Landon won easily","Roosevelt won in a landslide","The result was a near tie"], answer:2, reveal:"**Roosevelt won in a landslide.** A huge number of replies didn’t help, because of *who* replied. The names came mostly from telephone directories and car registrations, which in 1936 leaned toward wealthier people, and Landon supporters were more likely to send the ballot back. Those are coverage error and nonresponse bias, the two big ideas of this lesson, along with the margin of error."},
   goals:[
     "Trace the path from population to sampling frame to sample to respondents, and name the error at each step",
     "Calculate a response rate and explain why a low one is a warning rather than proof of bias",
     "Calculate and correctly interpret a margin of error for a simple random sample",
     "Estimate the sample size needed for a given margin of error, and know when not to report one"
   ],
   learn:[
    {h:"From population to respondents", body:[
      {lead:"Imagine fishing with a net. The lake is your population. The net is your list. The catch is your sample. The fish that stay in the net long enough to count are your respondents."},
      "The [[population-research|population]] is everyone your question is about, for example all registered nurses in a region. You rarely have a perfect list of them. The list you actually draw from is the [[sampling-frame|sampling frame]]: a professional register, an email list, a school roll, a list of addresses. From it you draw a [[sample]]; from the sample, some people actually answer.",
      {fig:'<svg viewBox="0 0 340 356"><defs><marker id="t4u8-l4-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="8" y="8" width="200" height="50" rx="10" stroke-width="2"/><text x="108" y="38" text-anchor="middle">Population</text><path class="d-ink" d="M108 58 L108 92" stroke-width="2" marker-end="url(#t4u8-l4-a)"/><text x="222" y="72">Coverage error</text><text class="s" x="222" y="88">missing from the list</text><rect class="d-sage" x="23" y="96" width="170" height="50" rx="10" stroke-width="2"/><text x="108" y="126" text-anchor="middle">Sampling frame</text><path class="d-ink" d="M108 146 L108 180" stroke-width="2" marker-end="url(#t4u8-l4-a)"/><text x="222" y="160">Sampling error</text><text class="s" x="222" y="176">chance in who</text><text class="s" x="222" y="190">is drawn</text><rect class="d-gold" x="38" y="184" width="140" height="50" rx="10" stroke-width="2"/><text x="108" y="214" text-anchor="middle">Sample</text><path class="d-ink" d="M108 234 L108 268" stroke-width="2" marker-end="url(#t4u8-l4-a)"/><text x="222" y="248">Nonresponse</text><text class="s" x="222" y="264">who doesn’t answer</text><rect class="d-rose" x="53" y="272" width="110" height="50" rx="10" stroke-width="2"/><text x="108" y="302" text-anchor="middle">Respondents</text><text x="222" y="296">Measurement</text><text class="s" x="222" y="312">wording, memory,</text><text class="s" x="222" y="328">wanting to look good</text><text class="s" x="170" y="350" text-anchor="middle">Only sampling error is in the margin of error.</text></svg>', alt:"A narrowing column of four boxes joined by arrows: Population, Sampling frame, Sample, Respondents. Beside each step is the error it can introduce: coverage error (people missing from the list), sampling error (chance in who is drawn), nonresponse (who doesn’t answer), and measurement error (wording, memory, wanting to look good). A note says only sampling error is included in the margin of error.", cap:"Each step from population to respondents can introduce error. The margin of error only describes one of them."},
      "Survey researchers call this whole picture **total survey error**. Matthew Salganik’s free book *Bit by Bit* explains it well, using the *Literary Digest* poll as its example. The rest of this lesson takes the steps in order."
    ]},
    {h:"Sampling frames and coverage", body:[
      "[[coverage-error|Coverage error]] happens when the frame doesn’t match the population. Some people can’t be selected at all, or some are listed twice, or people outside the population get in. It causes **bias** only if the missing people differ from the included people on what you are measuring. But they often do.",
      {table:[["Frame","Who it may miss"],["Members’ email list","Members without email, or with old addresses"],["Landline phone directory","People with only cell phones, unlisted numbers"],["Visitors to a website","Everyone who doesn’t visit it"],["Patients attending a clinic this month","People who need care but can’t get there"]]},
      "In 1936 the *Literary Digest* frame, mainly telephone directories and car registrations, leaned toward wealthier households, which leaned toward Landon. No number of replies from that list could fix it.",
      {tip:"Write down your frame and ask: who is in my population but not on this list? If you can’t fix the gap, describe it in your report."}
    ]},
    {h:"How the sample is drawn", body:[
      "In a [[probability-sampling|probability sample]], every person on the frame has a known, non-zero chance of selection, decided by chance rather than by anyone’s choice. The simplest kind is a **simple** [[random-sample|random sample]], where everyone has the same chance, like drawing names from a well-shaken hat. Stratified and cluster samples are common variations, and Unit 6 covers them in more depth (see {{sampling-methods}}).",
      "Many surveys use [[non-probability-sampling|non-probability]] samples instead. These include whoever sees a link and chooses to answer, people the researcher can easily reach, or an opt-in online panel. They can be useful for exploring ideas or testing questions. But no chance process links them to the population. So you can’t calculate how far they might be from the truth. Statistical adjustments such as **weighting** can help. Weighting means giving under-represented groups more weight. It works only for characteristics that you have measured, as the sociology unit notes in {{survey-research}}.",
      {key:"How people are chosen matters more than how many. A small probability sample can beat a huge self-selected one."}
    ]},
    {h:"Response rates", body:[
      "The [[response-rate|response rate]] is the share of eligible sampled people who completed the survey. The basic idea is: completed surveys ÷ eligible people in the sample × 100.",
      "Details matter. The American Association for Public Opinion Research (AAPOR) publishes *Standard Definitions* (10th edition, 2023), with several official response-rate formulas. They differ in two ways. One is whether partly completed surveys count. The other is how to treat people whose eligibility is unknown. When you report a rate, say how you calculated it.",
      {ex:"Invited: 800 members of a farmers’ cooperative\nFound to be ineligible (left the cooperative before the survey): 40\nEligible sample: 800 − 40 = 760\nCompleted: 312\nResponse rate = 312 ÷ 760 × 100 = 41.1%\n(Counting all 800 would give 39.0%, which is too low.)", label:"Example", mono:true},
      "Several things can raise response: a short survey, a clear invitation from someone people trust, an explanation of why it matters, a design that works on phones, more than one way to answer, and one or two polite reminders. Many surveys also offer small thank-you incentives. Check your ethics committee’s rules first."
    ]},
    {h:"Nonresponse bias: who didn’t answer?", body:[
      "[[nonresponse-bias-term|Nonresponse bias]] happens when the people who answer differ from those who don’t **on the things you are measuring**. A staff wellbeing survey answered mostly by people with the time and energy to fill it in may underestimate how overworked everyone is.",
      "A low response rate is a **warning**, not proof of bias. Bias depends on how different the non-responders are. Research comparing surveys has found that lower response rates don’t always mean less accurate results. In a Pew Research Center experiment led by Scott Keeter and published in 2006, one survey had about a 25% response rate. A more intensive survey had about 50%. The two gave results that were statistically indistinguishable on 77 of 84 measures. On the other hand, the *Literary Digest* shows how badly things go when responding is linked to the answer.",
      "**Unit nonresponse** is a whole person not answering; **item nonresponse** is someone skipping particular questions. Both can bias results.",
      {list:[
        "Compare respondents with known figures for the population (age, sex, region from a census or register).",
        "Compare early and late responders: if late ones differ, non-responders may differ further.",
        "Follow up a small group of non-responders with a short version of the survey.",
        "Report the response rate and what you did to check for bias."
      ]}
    ]},
    {h:"The margin of error, carefully", body:[
      "The [[margin-of-error|margin of error]] describes how much a result could differ from the population value **just because of chance in who was sampled**. For a percentage from a **simple random sample**, at the usual 95% confidence level, the standard formula is:",
      {ex:"Margin of error ≈ 1.96 × √( p × (1 − p) ÷ n )\np = the proportion (e.g. 0.5 for 50%)\nn = the number of respondents\nIt is largest when p = 0.5, so surveys often quote that worst case.\nQuick check: at p = 0.5 it is about 1 ÷ √n.", label:"The formula", mono:true},
      {table:[["Respondents (n)","Margin of error at p = 0.5"],["100","±9.8 points"],["400","±4.9 points"],["1,000","±3.1 points"],["2,500","±2.0 points"]]},
      "Read the table carefully: to **halve** the margin of error you need **four times** as many people. And the size of the population hardly matters unless your sample is a large share of it.",
      "**What 95% means:** suppose you repeated the survey many times with fresh random samples. About 95% of the ranges built this way would contain the true population value. It does not mean that there is a 95% chance the truth lies in this particular range. This is a common misreading, and Unit 3 discusses it for confidence intervals.",
      "**Limits that matter just as much:**",
      {list:[
        "It covers **sampling error** only. Coverage, nonresponse and measurement error are extra. So the real uncertainty is usually larger.",
        "It applies to **probability samples**. For a self-selected or convenience sample, the formula means nothing.",
        "**Subgroups** have larger margins. Pew Research Center’s example: in a sample of 1,067 (±3 points), a group making up about 15% of it, around 160 people, has a margin of about ±8 points.",
        "The **gap between two results** in the same poll has a larger margin than each result, up to about double when both are near 50%. A 3-point “lead” with ±3 on each figure is not a clear lead.",
        "**Weighting** and complex designs increase the margin (the **design effect**); good surveys report the adjusted figure."
      ]}
    ]},
    {h:"How many people do you need?", body:[
      "You can rearrange the formula to get the sample size for a margin of error E that you choose (as a proportion). Assume the worst case p = 0.5 and a simple random sample:",
      {ex:"n = 1.96² × p × (1 − p) ÷ E²\nFor ±5 points: 3.8416 × 0.25 ÷ 0.0025 = 384.16, so round up to 385\nFor ±3 points: 3.8416 × 0.25 ÷ 0.0009 = 1,067.1, so round up to 1,068", label:"Example", mono:true},
      "For small populations, a **finite population correction** lowers the number: n_adjusted = n ÷ (1 + (n − 1) ÷ N), where N is the population size. For a workplace of 600 staff and ±5 points: 384.16 ÷ (1 + 383.16 ÷ 600) = 234.4, so 235 completed responses.",
      "Then allow for nonresponse. If you expect 40% to respond, you would need to invite about 235 ÷ 0.4 ≈ 588 people, nearly all 600. In a case like this, simply inviting everyone is easier, and the challenge becomes getting a good response.",
      {warn:"These numbers are completed responses from a probability sample. Many small projects, such as student assignments or a club survey, use convenience samples. That’s fine for learning and exploring; just describe the sample honestly and don’t quote a margin of error."}
    ]}
   ],
   try:[
    {id:"t4u8-l4-x1", type:"match", q:"Match each problem to the kind of survey error it causes.", pairs:[
      ["A survey of a city’s residents uses a list of people who own property, missing renters","Coverage error","Renters are part of the population but not on the frame, so nobody can ever select them."],
      ["By chance, a random sample of 200 includes slightly more over-60s than the population","Sampling error","When a random sample differs from its population by chance, that’s sampling error. The margin of error measures only this kind of error."],
      ["Parents with long working hours are less likely to complete a school survey","Nonresponse bias","The parents who don’t answer are different from the others in a way that is likely to matter for the results."],
      ["People over-report how often they exercise to look healthier","Measurement error","The answers themselves are wrong. Here the reason is social desirability."]
    ]},
    {id:"t4u8-l4-x2", type:"number", q:"A survey invites 800 members of a cooperative. Afterwards, 40 turn out to have left before the survey began, so they weren’t eligible. 312 complete it. What is the response rate among eligible members, as a percentage? (one decimal place)", answer:41.1, tol:0.1, unit:"%", why:"Take away the people who weren’t eligible first: 800 − 40 = 760. Then 312 ÷ 760 × 100 = 41.05…, which rounds to 41.1%.", wrongs:[
      {v:39, tol:0.1, why:"You divided by all 800 people who were invited. Leave out the ones who weren’t eligible."},
      {v:58.9, tol:0.1, why:"58.9% is the share of eligible members who didn’t respond (448 ÷ 760). The response rate is the share who did."},
      {v:0.41, tol:0.01, why:"0.41 is the proportion. Multiply it by 100 to get a percentage."}
    ], hint2:"Work out how many eligible people were invited, then divide the completed surveys by that."},
    {id:"t4u8-l4-x3", type:"number", q:"A simple random sample of 400 people finds that 50% support a proposal. Using the 95% formula 1.96 × √(p(1 − p) ÷ n), what is the margin of error, in percentage points?", answer:4.9, tol:0.15, unit:"points", why:"1.96 × √(0.5 × 0.5 ÷ 400) = 1.96 × √0.000625 = 1.96 × 0.025 = 0.049, which is 4.9 percentage points. (The quick check 1 ÷ √400 = 0.05, or 5 points, is close.)", wrongs:[
      {v:0.049, tol:0.002, why:"You found the margin as a proportion. Multiply by 100 to get percentage points: 4.9."},
      {v:2.5, tol:0.05, why:"You found the standard error: √(0.25 ÷ 400) = 0.025, or 2.5 points. Multiply it by 1.96 for the 95% margin."},
      {v:9.8, tol:0.15, why:"9.8 points would be the margin for a sample of 100, and it’s double the correct answer. Check that you used n = 400 under the square root."}
    ], hint2:"Work inside the square root first: 0.5 × 0.5 ÷ 400."},
    {id:"t4u8-l4-x4", type:"mcq", q:"A poll of 1,000 randomly selected adults reports 46% support, with a margin of error of ±3 points at 95% confidence. Which statement is correct?", options:[
      {t:"Over many repeated polls, about 95% of ranges built this way would contain the true value.", ok:true, why:"Each new poll would take a fresh random sample. The 95% confidence level tells you how often the method succeeds in the long run."},
      {t:"There is exactly a 95% chance that the true level of public support is between 43% and 49%.", why:"Many people read it this way, but the 95% isn’t a probability about this one range. It describes the method over many samples. The range also ignores non-sampling errors."},
      {t:"The result can’t be more than 3 points wrong.", why:"The margin covers only sampling error, and only 95% of the time. Problems with coverage, nonresponse and wording can add more."},
      {t:"Results for young adults in this poll will also be accurate to ±3 points.", why:"There are fewer people in a subgroup, so its margin of error is larger."}
    ]},
    {id:"t4u8-l4-x5", type:"sort", q:"Does the margin of error account for each of these?", buckets:["Included in the margin of error","Not included"], items:[
      {t:"Chance differences between a random sample and the population", b:0, why:"The margin of error measures these chance differences."},
      {t:"People without internet access who couldn’t take a web survey", b:1, why:"These people couldn’t take part, which is coverage error. The formula ignores it."},
      {t:"A leading question that pushed answers toward “yes”", b:1, why:"The wording causes measurement error here. With a bigger sample, you’d just measure the same bias more precisely."},
      {t:"People who ignored the invitation and differ from those who replied", b:1, why:"This is nonresponse bias, and the margin of error doesn’t include it."},
      {t:"Having 400 rather than 1,600 respondents", b:0, why:"The formula uses the sample size. With four times as many respondents, the margin is half as big."},
      {t:"A sample made up of volunteers who clicked a link on social media", b:1, why:"These people chose themselves, so the margin-of-error formula doesn’t describe anything meaningful for this sample."}
    ]},
    {id:"t4u8-l4-x6", type:"mcq", q:"A health board’s patient survey had a 22% response rate. A manager says, “22% is low, so the results are definitely biased and useless.” What is the best response?", options:[
      {t:"A low rate is a warning sign, not proof: compare respondents with all patients.", ok:true, why:"The bias depends on how different the people are who didn’t respond. So the board should compare respondents with the known figures for all patients, such as age, condition and clinic."},
      {t:"Agree: anything under 50% is always biased.", why:"Surveys with low response rates can come close to surveys with higher ones. Studies have found this, including the Pew comparison published in 2006. It depends on who is missing."},
      {t:"Response rates don’t matter at all, as long as the original sample was chosen at random.", why:"Even a random sample can be biased if the people who reply differ from the ones who don’t. The Literary Digest is a famous example."},
      {t:"Fix it by adding more volunteers from the waiting room.", why:"These volunteers would choose themselves, so you’d mix in a convenience sample. The count goes up, but you still don’t know what the missing patients think."}
    ]},
    {id:"t4u8-l4-x7", type:"number", q:"Using n = 1.96² × p(1 − p) ÷ E² with p = 0.5, how many completed responses from a simple random sample do you need for a margin of error of ±5 percentage points? (Ignore population size.)", answer:385, tol:0, unit:"people", why:"1.96² = 3.8416, and 3.8416 × 0.25 = 0.9604. E = 0.05, so E² = 0.0025. Then 0.9604 ÷ 0.0025 = 384.16. Always round sample sizes up, so you need 385.", wrongs:[
      {v:384, tol:0, why:"If you round 384.16 down, the margin is slightly above ±5. Round sample sizes up to be safe: 385."},
      {v:400, tol:0, why:"You used the quick rule 1 ÷ E², with 2 instead of 1.96. The result is close and slightly cautious, but the question asks for the formula with 1.96."},
      {v:1068, tol:0, why:"You’d need 1,068 people for ±3 points. For ±5, use E = 0.05."},
      {v:20, tol:0, why:"You calculated 1 ÷ 0.05. You need to square E and include 1.96² × 0.25."}
    ], hint2:"Square 1.96, multiply by 0.25, then divide by 0.05²."},
    {id:"t4u8-l4-x8", type:"explain", q:"A staff survey got a 20% response rate, and a manager says: “So the results must be biased.” Explain why that doesn’t automatically follow, and what you could check.", size:"3–4 sentences", hint:"Bias depends on how the non-responders differ, not just on how many there are.", model:"A low response rate is a warning, not proof. Nonresponse bias only happens if the people who didn’t answer differ from those who did on the things being measured; in one Pew experiment, surveys with about 25% and 50% response rates gave statistically indistinguishable results on 77 of 84 measures. But it can be serious if responding is linked to the answer, for example if the most overworked staff had no time to reply. I’d compare respondents with known staff figures, compare early and late responders, and follow up some non-responders.", points:["Says a low response rate is a warning, not proof of bias", "Explains bias depends on non-responders differing on what is measured", "Gives an example of how it could bias this survey", "Names a check (compare with known figures, early vs late responders, or follow-up)"]}
   ],
   apply:{intro:"Look at real surveys with a critical eye, and plan the numbers for your own.", tasks:[
     {t:"Read a published survey’s methods", how:["Find a survey report from a national statistics office, a research organization or a government department. A research organization could be Pew Research Center or a university survey center.","Find its methods or technical section.","Note these things: the population, the sampling frame, how the sample was drawn, the mode, the response rate (and how it was calculated), whether results were weighted, and the margin of error."], write:"Survey and year… Population and frame… Sampling… Mode… Response rate… Weighting… Margin of error… Who might be missing?…"},
     {t:"Build a margin-of-error calculator in a spreadsheet", how:["In any spreadsheet app, type sample sizes 100, 200, 400, 800 and 1600 in cells A2 to A6.","In B2 type `=1.96*SQRT(0.5*(1-0.5)/A2)*100` and fill it down to B6. (In locales that use a comma as the decimal mark, type the decimals as 1,96 and 0,5; see {{common-functions}}.)","Check that B4 shows about 4.9 and that each doubling of n shrinks the margin by less each time."], write:"My results… What happens when n doubles?…"},
     {t:"Plan your own sample", how:["Describe the population for your planned survey and the frame you could use.","List who might be missing from the frame.","Decide whether you can draw a probability sample. If not, write one sentence describing the sample honestly for your report."], write:"Population… Frame… Who’s missing… Probability sample or not… My honest description…"}
   ], proof:"Notes on one real survey’s methods, a working margin-of-error table, and a written sampling plan that names its gaps."},
   read:[
     {book:"bhatt", where:"Chapter 8, “Sampling”", note:"Populations, frames and probability and non-probability sampling."},
     {book:"bhatt", where:"Chapter 9, “Survey Research”", note:"Its section on biases in survey research covers nonresponse and sampling bias. Response rates have fallen in many countries since 2012."},
     {book:"soc", where:"Chapter 2, Section 2.2 “Research Methods” (on LibreTexts: 2.3)", note:"Populations, samples and random sampling."}
   ]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"t4u8-l5", title:"Summarizing results honestly", minutes:60,
   hook:{q:"Nine volunteers report how many hours they helped last month: 2, 3, 3, 4, 5, 5, 5, 6 and 30. What is the mean (the usual “average”)?", options:["4.5 hours","5 hours","7 hours","30 hours"], answer:2, reveal:"**7 hours** (63 ÷ 9). Yet eight of the nine volunteers gave 6 hours or fewer: one very committed person pulls the mean up. The **median**, the middle value, is 5 hours, which describes the typical volunteer much better. Choosing the right summary, and the right denominator for percentages, is how survey results stay honest. That’s this lesson."},
   goals:[
     "Organize responses into a tidy table and build a frequency table",
     "Choose between percentages of all respondents and valid percentages, and say which you used",
     "Choose the mean, median or mode to fit the data, and calculate a standard deviation",
     "Build and read a cross-tab with the right percentages",
     "Spot and avoid misleading summaries"
   ],
   learn:[
    {h:"From answers to a tidy table", body:[
      {lead:"Before you count anything, get the data into a shape that makes counting reliable."},
      "Most survey tools export responses as a spreadsheet or a [[csv|CSV file]]. Keep the original download untouched and work on a copy. The layout to aim for is [[tidy-data|tidy data]] (see {{tidy-data}}): **one row per respondent, one column per question**, one value per cell.",
      {list:[
        "Give each respondent an ID number instead of a name.",
        "Keep blanks and special answers distinct: a blank (skipped), “Don’t know”, “Not applicable” and “Prefer not to say” mean different things.",
        "For “check all that apply” questions, many tools put all choices in one cell; split them into one yes/no column per option.",
        "Write a short **codebook**: each column’s question wording, its possible answers, and how missing answers are coded.",
        "Check for impossible values (an age of 230) and duplicate submissions before analyzing."
      ]},
      {tip:"Make a note of every cleaning step. If someone asks why a total changed, you can show exactly what you did."}
    ]},
    {h:"Frequency tables and the right denominator", body:[
      "A [[frequency-table|frequency table]] lists each answer, how many people gave it (the **count**), and the percentage. In a spreadsheet, COUNTIF counts matching answers (see {{countif-sumif}}) and a [[pivot-table|pivot table]] can build the whole table at once (see {{pivot-tables}}).",
      {lab:"fl-countif", t:"Practice: count matching answers with COUNTIF"},
      "The main choice is the **denominator**: percent of what? Here are 250 respondents’ answers to “The new opening hours suit me”, where 30 people skipped the question.",
      {table:[["Answer","Count","% of all 250","Valid %"],["Strongly agree","40","16.0%","18.2%"],["Agree","85","34.0%","38.6%"],["Neither","50","20.0%","22.7%"],["Disagree","30","12.0%","13.6%"],["Strongly disagree","15","6.0%","6.8%"],["No answer","30","12.0%","—"],["Total","250","100%","100% (n = 220)"]]},
      "The [[valid-percent|valid percentage]] leaves out people who didn’t answer, so it uses 220 as the denominator. “Agree or strongly agree” is 125 people: **50.0%** of all respondents, or **56.8%** of those who answered. Both are correct; they answer different questions. Say which one you report, and always give **n**, the number it’s based on.",
      {list:[
        "If many people skipped a question, or chose “Don’t know”, that’s a finding in itself. Report it rather than dropping them without saying so.",
        "For “check all that apply” questions, percentages add up to more than 100%, because each person can choose several. Say so.",
        "Rounded percentages may add to 99% or 101%. That’s normal; a note saying “figures may not sum to 100 because of rounding” is enough."
      ]}
    ]},
    {h:"Middle values: mean, median and mode", body:[
      "There are three common ways to describe a “typical” answer:",
      {list:[
        "The [[mean-stat|mean]]: add the values and divide by how many there are. Spreadsheet function: AVERAGE.",
        "The [[median-stat|median]]: the middle value when sorted (with an even count, the mean of the two middle values). Function: MEDIAN.",
        "The [[mode-stat|mode]]: the most common value or category. Function: MODE (Excel also has MODE.SNGL)."
      ]},
      {lab:"fl-average", t:"Practice: calculate an average with AVERAGE"},
      "Which to use depends on the **kind** of data:",
      {table:[["Kind of data","Example","Sensible “middle”"],["Categories with no order","Main way of traveling to work","Mode only"],["Ordered categories (ordinal)","A five-point rating","Median and mode; mean with care (Lesson 3)"],["Numbers, roughly symmetric","Height, test scores","Mean (and median)"],["Numbers with a long tail","Income, hours volunteered","Median, plus the mean if useful"]]},
      "In the warm-up, the mean (7 hours) is pulled up by one person who gave 30 hours; the median (5) and mode (5) describe the typical volunteer. Remove the 30, and the mean drops to 4.1 while the median only moves to 4.5. Extreme values change the median very little, but they can change the mean a lot. Neither is “the right average” in general: report what describes your data well, and say which you used. The spreadsheet unit’s {{common-functions}} entry has more on these functions."
    ]},
    {h:"Spread: the standard deviation", body:[
      "Two groups can share a mean but differ hugely in how spread out they are. The [[standard-deviation|standard deviation]] (SD) summarizes spread: roughly, how far values typically are from the mean. A small SD means answers cluster closely; a large SD means they are spread out.",
      {ex:"Values: 3, 5, 7, 9   (n = 4)\n1. Mean = (3 + 5 + 7 + 9) ÷ 4 = 6\n2. Differences from the mean: −3, −1, 1, 3\n3. Square them: 9, 1, 1, 9   → sum = 20\n4. Divide by n − 1: 20 ÷ 3 = 6.67   (the variance)\n5. Square root: √6.67 = 2.58   (the standard deviation)", label:"Example", mono:true},
      "Why n − 1? When your data is a **sample** and you are estimating the spread in the wider population, dividing by n − 1 corrects a slight underestimate. If your data is the **entire** group you care about, divide by n instead, giving 2.24 here. Spreadsheet functions: STDEV.S (sample) and STDEV.P (whole population) in Excel, Google Sheets and LibreOffice Calc. The older STDEV (sample) and STDEVP (population) work in all of these and in Apple Numbers, which doesn’t have STDEV.S.",
      "Report the SD together with the mean, for example “mean 6.0 hours (SD 2.6)”. Some data have a long tail. Then extreme values make the SD too large, just as they do for the mean. In the volunteer data the SD is 8.7 hours with the 30 included and 1.4 without. For such data, the median and the range describe the spread better. So does the interquartile range, which is the middle half of the values."
    ]},
    {h:"Cross-tabs: comparing groups", body:[
      "A [[crosstab|cross-tab]] (cross-tabulation) counts answers to one question broken down by another, for example cycling to work by age group. A [[pivot-table|pivot table]] builds it in a spreadsheet.",
      {table:[["","Cycles to work","Doesn’t","Total"],["Under 35","50","150","200"],["35 and over","45","255","300"],["Total","95","405","500"]]},
      "Which percentages? Calculate them **within the groups you are comparing**. To compare age groups, use **row percentages**: 50 ÷ 200 = **25%** of under-35s cycle, compared with 45 ÷ 300 = **15%** of those 35 and over.",
      "**Column percentages** answer a different question: of the 95 cyclists, 50 ÷ 95 = 52.6% are under 35. That figure partly reflects how many people are in each age group, so it can’t tell you which group is more likely to cycle.",
      "Describe the difference precisely: 25% versus 15% is a gap of **10 [[percentage-point|percentage points]]**, or a relative difference of 66.7% (10 ÷ 15). Both are true; “10 percentage points” is usually clearer (see {{misleading-numbers}}).",
      {warn:"Cross-tabs show association, not cause (see {{correlation-causation}}). Younger people may cycle more because of where they live or work, not because of age itself. And check how many people are in each cell: a percentage built on 12 people can change a lot by chance. Unit 3, Lesson 5 shows how to read cross-tabs, and the regression tables that take such comparisons further, in published papers ({{results-tables}})."}
    ]},
    {h:"Summaries that mislead", body:[
      "Survey summaries can be accurate number by number and still mislead. Here are some common traps.",
      {list:[
        "**No n.** “75% of members agree” could be 3 of 4 people.",
        "**Hidden denominators.** Switching between valid percentages and all-respondent percentages to make results look better.",
        "**Flattering groupings.** Combining the top three of five options into “positive”, or dropping the neutral middle.",
        "**A mean hiding a split.** A mean of 3 on a five-point item can be everyone neutral, or half at each extreme.",
        "**Ignoring the margin of error.** Reporting a 2-point “rise” when each figure is ±4.",
        "**Generalizing from a convenience sample** to “people in this country”.",
        "**Cherry-picking** the questions that support the conclusion, and leaving out the rest.",
        "**Charts that exaggerate** small differences with a cut-off axis (see {{choosing-charts}})."
      ]},
      {fig:'<svg viewBox="0 0 340 296"><text x="170" y="18" text-anchor="middle">Team A: mean 3, median 3</text><path class="d-ink" d="M40 120 L300 120" stroke-width="1.5"/><rect class="d-panel" x="53" y="118" width="34" height="2" stroke-width="1"/><rect class="d-panel" x="103" y="118" width="34" height="2" stroke-width="1"/><rect class="d-gold" x="153" y="40" width="34" height="80" rx="3" stroke-width="1.5"/><rect class="d-panel" x="203" y="118" width="34" height="2" stroke-width="1"/><rect class="d-panel" x="253" y="118" width="34" height="2" stroke-width="1"/><text class="s" x="170" y="34" text-anchor="middle">10</text><text class="s" x="70" y="136" text-anchor="middle">1</text><text class="s" x="120" y="136" text-anchor="middle">2</text><text class="s" x="170" y="136" text-anchor="middle">3</text><text class="s" x="220" y="136" text-anchor="middle">4</text><text class="s" x="270" y="136" text-anchor="middle">5</text><text x="170" y="170" text-anchor="middle">Team B: mean 3, median 3</text><path class="d-ink" d="M40 260 L300 260" stroke-width="1.5"/><rect class="d-rose" x="53" y="220" width="34" height="40" rx="3" stroke-width="1.5"/><rect class="d-panel" x="103" y="258" width="34" height="2" stroke-width="1"/><rect class="d-panel" x="153" y="258" width="34" height="2" stroke-width="1"/><rect class="d-panel" x="203" y="258" width="34" height="2" stroke-width="1"/><rect class="d-sage" x="253" y="220" width="34" height="40" rx="3" stroke-width="1.5"/><text class="s" x="70" y="214" text-anchor="middle">5</text><text class="s" x="270" y="214" text-anchor="middle">5</text><text class="s" x="70" y="276" text-anchor="middle">1</text><text class="s" x="120" y="276" text-anchor="middle">2</text><text class="s" x="170" y="276" text-anchor="middle">3</text><text class="s" x="220" y="276" text-anchor="middle">4</text><text class="s" x="270" y="276" text-anchor="middle">5</text><text class="s" x="170" y="294" text-anchor="middle">answer on a 1–5 scale</text></svg>', alt:"Two bar charts of answers on a 1 to 5 scale from ten people each. Team A: all ten people answered 3, so there is one tall bar in the middle. Team B: five people answered 1 and five answered 5, so there are two bars at the ends and nothing in the middle. Both teams have a mean of 3 and a median of 3.", cap:"Same mean, same median, completely different stories. Show the distribution. One number is not enough."},
      {key:"An honest summary lets a reader reach the conclusion you did, or a different one, from what you show them."}
    ]},
    {h:"A checklist for an honest report", body:[
      "Good survey reports let readers judge the results for themselves. Include:",
      {ol:[
        "**Who and when**: the population, the dates, and who ran and paid for the survey.",
        "**How people were chosen**: the frame and sampling method, or an honest description of a convenience sample.",
        "**Mode and response:** how people answered, how many were invited, how many responded, and how the response rate was calculated.",
        "**Exact wording** of the questions you report, ideally the whole questionnaire.",
        "**n for every figure**, and whether percentages are of all respondents or valid answers.",
        "**Weighting**, if used, and what it adjusted for.",
        "**Uncertainty:** a margin of error, for a probability sample only, and a note that it leaves out other errors.",
        "**Limitations**: who may be missing, and what the survey can’t tell you."
      ]},
      "Bhattacherjee’s Chapter 14 goes on to more descriptive statistics. Unit 3 of this track explains the inferential statistics (p-values and confidence intervals) that you will meet in published papers."
    ]}
   ],
   try:[
    {id:"t4u8-l5-x1", type:"number", q:"Of 250 respondents, 30 skipped a question. Of the 220 who answered, 40 chose “Strongly agree” and 85 chose “Agree”. What **valid percentage** agreed or strongly agreed? (one decimal place)", answer:56.8, tol:0.1, unit:"%", why:"125 people agreed or strongly agreed (40 + 85), and 220 people gave a valid answer. 125 ÷ 220 × 100 = 56.818…, so it’s 56.8%.", wrongs:[
      {v:50, tol:0.1, why:"You divided by all 250 respondents. For a valid percentage, use only the 220 who answered."},
      {v:38.6, tol:0.1, why:"38.6% is only the people who chose “Agree” (85 ÷ 220). Add “Strongly agree” too."},
      {v:18.2, tol:0.1, why:"18.2% is only the people who chose “Strongly agree” (40 ÷ 220). The question asks for both options together."},
      {v:0.568, tol:0.002, why:"0.568 is the proportion. Multiply it by 100 to get a percentage."}
    ], hint2:"Add the two counts, then divide by the number who answered, not everyone."},
    {id:"t4u8-l5-x2", type:"mcq", q:"Which “middle” value best summarizes answers to “What is your main way of traveling to school?” (Walk / Bus / Car / Bicycle / Other)?", options:[
      {t:"The mode: the most common answer", ok:true, why:"These categories have no order, so only the mode makes sense. It tells you the most common way of traveling."},
      {t:"The mean of the codes 1 to 5", why:"The codes are only labels here. A mean of 2.7 would mean nothing, because “Bus” isn’t halfway between anything."},
      {t:"The median", why:"You need values with an order for a median, and walk, bus and car don’t go from low to high."},
      {t:"The standard deviation", why:"The standard deviation tells you how spread out numbers are, not what a typical answer is. You can’t use it for categories without an order."}
    ]},
    {id:"t4u8-l5-x3", type:"number", q:"Five respondents report hours of sleep: 6, 7, 7, 8, 12. What is the mean? (one decimal place if needed)", answer:8, tol:0.05, unit:"hours", why:"The sum is 6 + 7 + 7 + 8 + 12 = 40, and 40 ÷ 5 = 8.0 hours. The median and the mode are both 7, so you can see that the 12 pulls the mean up.", wrongs:[
      {v:7, tol:0.05, why:"7 is the median (the middle value) and also the mode. For the mean, add all the values and divide by how many there are: 40 ÷ 5 = 8."},
      {v:40, tol:0.05, why:"40 is the sum. Now divide it by the number of respondents (5)."},
      {v:9, tol:0.05, why:"9 is halfway between the lowest and the highest value (6 and 12), which is called the midrange. The mean uses every value."}
    ], hint2:"Add all five values, then divide by 5."},
    {id:"t4u8-l5-x4", type:"number", q:"Calculate the **sample** standard deviation (divide by n − 1) of 3, 5, 7, 9. Give two decimal places.", answer:2.58, tol:0.01, unit:"", why:"The mean is 24 ÷ 4 = 6, so the differences are −3, −1, 1 and 3. Their squares are 9, 1, 1 and 9, which add up to 20. Divide by n − 1 = 3 to get 6.67. The square root is 2.58.", wrongs:[
      {v:2.24, tol:0.01, why:"You divided by n (4) instead of n − 1 (3), so you found the population SD. The question asks for the sample SD."},
      {v:6.67, tol:0.01, why:"6.67 is the variance. Take its square root to get the standard deviation."},
      {v:20, tol:0.01, why:"20 is the sum of the squared differences. Divide it by n − 1, and then take the square root."},
      {v:6, tol:0.01, why:"6 is the mean. The standard deviation measures the spread around it."},
      {v:5, tol:0.01, why:"You divided 20 by 4, which gives the population variance. For the sample SD, divide 20 by n − 1 = 3, and then take the square root."}
    ], hint2:"Find the mean first. Then add up the squared differences, divide by n − 1, and take the square root."},
    {id:"t4u8-l5-x5", type:"mcq", q:"In a survey of 500 commuters, 50 of 200 people under 35 cycle to work, and 45 of 300 people aged 35 and over cycle. Which sentence describes the age difference correctly?", options:[
      {t:"25% of under-35s cycle, against 15% of those 35 and over.", ok:true, why:"These are row percentages. They show the share of each age group that cycles, so you can compare the groups fairly. The gap is 25 − 15 = 10 percentage points."},
      {t:"52.6% of cyclists are under 35, so younger people are only slightly more likely to cycle.", why:"52.6% is a column percentage (50 of 95 cyclists). It depends on how many people are in each age group, so it can’t show which group is more likely to cycle."},
      {t:"Under-35s are 10% more likely to cycle.", why:"The gap is 10 percentage points. In relative terms, 25% is 66.7% higher than 15%. So “10% more likely” is wrong either way."},
      {t:"Being under 35 causes people to cycle more.", why:"A cross-tab shows an association. The difference could come from where people live and work, or from other factors."}
    ]},
    {id:"t4u8-l5-x6", type:"spot", q:"Aoi, a master’s student in regional disaster and community studies, is reviewing a draft summary of a community survey. Tap each statement that is misleading or missing something important.", ask:"misleading or incomplete", parts:[
      {t:"“We received 412 responses between March 3 and 24 (response rate 38% of 1,084 invited households).”", flag:false, why:"This sentence gives readers what they need: n, the dates, the number of invited households and the response rate."},
      "\n",
      {t:"“A massive 80% of young people want a skate park!”", flag:true, why:"The sentence doesn’t give n. If only 10 of the 412 people were “young people”, 80% would be 8 people. Give the size of the subgroup."},
      "\n",
      {t:"“Overall, satisfaction was positive (mean 3.1 out of 5).”", flag:true, why:"The mean is just above the midpoint, but there could be two groups behind it, one very satisfied and one very dissatisfied. Show the distribution."},
      "\n",
      {t:"“Support for longer library hours rose from 51% to 53% since last year (margin of error ±5 points).”", flag:true, why:"A change of 2 points is well within the margin of error, so “rose” says too much. Say that there was no clear change."},
      "\n",
      {t:"“Percentages are of people who answered each question; the number answering is shown under each chart.”", flag:false, why:"Readers can see who the percentages are based on and how many people answered. This is good practice."},
      "\n",
      {t:"“These results show what residents across the whole country think.”", flag:true, why:"The survey asked people in only one community, so it can’t speak for a whole country."}
    ]},
    {id:"t4u8-l5-x7", type:"sort", q:"For each set of survey results, which summary of the “typical” value fits best?", buckets:["Mean","Median","Mode"], items:[
      {t:"Monthly household income in a town (a few very high earners)", b:1, why:"Income has a long tail. A few very high values don’t pull the median up."},
      {t:"Favorite type of library event (talks, film, crafts, storytime)", b:2, why:"The events are categories without an order, so only the most common answer makes sense."},
      {t:"Scores on a 40-question knowledge quiz, roughly symmetric with no extreme values", b:0, why:"The scores are numbers and roughly symmetric. The mean uses all the information in them and is useful for further analysis."},
      {t:"A single five-point item from “Very poor” to “Very good”", b:1, why:"Ordinal answers have a meaningful order, but you don’t know the distances between them. So people usually choose the median and show the distribution with it."},
      {t:"Country of birth of respondents", b:2, why:"Countries are categories without an order. Report the most common one, and if you can, the full frequency table."},
      {t:"Days waited for a hospital appointment, where most wait under a week but some wait months", b:1, why:"A few people wait for months, and they would pull the mean up. The median shows the typical wait."}
    ]},
    {id:"t4u8-l5-x8", type:"explain", q:"Explain the difference between a percentage of all respondents and a valid percentage, using an example, and why a report must say which one it uses.", size:"3–4 sentences", hint:"Percent of what? Think about people who skipped the question.", model:"A percentage of all respondents uses everyone who took the survey as the denominator; a valid percentage leaves out people who skipped the question. If 250 people took part, 30 skipped a question and 125 agreed, that’s 50.0% of all respondents but 56.8% of the 220 who answered. Both are correct but answer different questions, so a report must say which it used and give n; otherwise a writer could switch between them to make results look better.", points:["Defines both denominators correctly", "Gives an example showing different percentages", "Says both are correct but answer different questions", "Says to state which was used and give n"]}
   ],
   apply:{intro:"Use a small practice dataset in any spreadsheet app (Excel, Google Sheets, LibreOffice Calc or Numbers). Then write a fair summary.", tasks:[
     {t:"Build a frequency table with valid percentages", how:["In column A, type these 12 answers to “How useful was the session?”, one per row from A2: Very, Very, Quite, Not, Quite, Very, (leave blank), Quite, Extremely, Very, (leave blank), Quite.","In C2 to C5 type the options: Not, Quite, Very, Extremely.","In D2 type `=COUNTIF($A$2:$A$13,C2)` and fill down to D5.","In D6 type `=SUM(D2:D5)` to get the number who answered (it should be 10).","In E2 type `=D2/$D$6` and fill down, then format as percentages. These are valid percentages.","Note how the percentages would change if you divided by all 12 instead."], write:"Counts… Valid percentages… Percentages of all 12… Which I’d report and why…"},
     {t:"See how one value changes the summaries", how:["Type 2, 3, 3, 4, 5, 5, 5, 6, 30 in a column.","Calculate `=AVERAGE(…)`, `=MEDIAN(…)`, `=MODE(…)` and `=STDEV(…)` for the range.","Delete the 30 and watch which numbers change the most."], write:"With 30: mean, median, mode, SD… Without 30… Which summary I’d report…"},
     {t:"Write an honest one-paragraph summary", how:["Using your frequency table, write three or four sentences a reader could trust.","Include n, the denominator you used, the exact question wording and one limitation. For example, it was a tiny convenience sample.","Check it against the list of misleading summaries in this lesson."], write:"My summary…"}
   ], proof:"A frequency table with counts and valid percentages. A note on how one extreme value changed the mean, median and SD. A short, fair summary with n, wording and a limitation."},
   read:[
     {book:"bhatt", where:"Chapter 14, “Quantitative Analysis: Descriptive Statistics”", note:"Covers preparing data, frequency distributions, central tendency, dispersion and bivariate analysis such as cross-tabulation."}
   ]
  }
  ],
  checkpoint:["t4u8-q02","t4u8-q06","t4u8-q11","t4u8-q14","t4u8-q17","t4u8-q21","t4u8-q24","t4u8-q29","t4u8-q32","t4u8-q36","t4u8-q40","t4u8-q44"],
  cpBank:[
   {id:"t4u8-cp01", lesson:"t4u8-l1", level:1, q:"A survey asks Ama, “How often do you cook dinner at home?” Her true answer is “about every other day”, but the only options are Every day / Once a week / Once a month / Never. Which step of answering fails?", options:[
     {t:"Understand", why:"Ama understands the question perfectly. Her problem comes later, when she already knows her answer."},
     {t:"Recall", why:"Ama remembers how often she cooks, so memory isn’t the problem."},
     {t:"Report", ok:true, why:"In the Report step, people have to fit their answer to the options. No option fits “every other day”, so Ama has to pick a wrong one."},
     {t:"Judge", why:"Ama has already worked out her answer, but she can’t find it among the options."}]},
   {id:"t4u8-cp02", lesson:"t4u8-l2", level:1, q:"What is the main problem with this survey question? **“Should the city stop throwing money at useless bike lanes?”**", options:[
     {t:"It is loaded: “throwing money” and “useless” push one answer", ok:true, why:"“Throwing money” and “useless” are emotionally charged words. A neutral version would be: “How should spending on bike lanes change: increase, stay the same, decrease?”"},
     {t:"It is double-barreled: it asks about money and about bike lanes", why:"The question asks about only one thing, spending on bike lanes. The problem is the wording, not the number of topics."},
     {t:"It contains a double negative that makes it hard to follow", why:"The question has no pair of negatives, such as “disagree” with “not”. The words are charged, but the sentence isn’t hard to follow."},
     {t:"Its answer options overlap", why:"You can’t see any answer options here. The problem is in the wording of the question."}]},
   {id:"t4u8-cp03", lesson:"t4u8-l3", level:1, q:"Which set of answer labels fits the question **“How useful was the cooking class?”** best?", options:[
     {t:"Strongly disagree · Disagree · Neither · Agree · Strongly agree", why:"You can’t answer “how useful” with “agree” or “disagree”. It’s usually more reliable to ask directly about the quality."},
     {t:"Never · Rarely · Sometimes · Often · Always", why:"These labels tell you how often something happens, not how useful it was."},
     {t:"Not useful · Useful · Very useful · Extremely useful", why:"This scale isn’t balanced. It has three ways to say useful and only one to say not useful, so the results look more positive."},
     {t:"Not at all useful · Slightly · Moderately · Very · Extremely useful", ok:true, why:"“How useful” asks for an amount from none to a lot, so a unipolar scale with a label at every point fits."}]},
   {id:"t4u8-cp04", lesson:"t4u8-l1", level:2, q:"Wei wants to ask former members why they left his gym, but he doesn’t yet know what reasons people give. What is the best plan?", options:[
     {t:"Write his own list of five likely reasons and use it in the survey", why:"A closed list steers the answers and hides the reasons that Wei didn’t think of. People rarely go beyond the options they’re offered."},
     {t:"Pilot an open question, then build a closed list plus “Other”", ok:true, why:"Pew gives the same advice. In the open pilot, Wei hears reasons that he didn’t expect. With the closed list, the main survey is quick to answer and count."},
     {t:"Ask an open question of everyone, then report the answers without reading or grouping them", why:"Someone has to read and group (code) open answers before they can be counted. Raw answers aren’t a summary."},
     {t:"Use agree–disagree statements about each reason he guesses", why:"Wei would still depend on his own guesses, and agree–disagree items invite acquiescence bias."}]},
   {id:"t4u8-cp05", lesson:"t4u8-l2", level:2, q:"A survey asks, “How do you usually travel to work?” with the options **Car / Bus / Train**. What is the main problem?", options:[
     {t:"The options overlap, so some people could fit two", why:"Car, bus and train don’t overlap. Think about the people who don’t fit any of them."},
     {t:"It is double-barreled, asking two things at once", why:"The question asks about only one thing, the usual way of getting to work."},
     {t:"It leaves out people who walk, cycle or work at home", ok:true, why:"The options must cover everyone. Add the missing ones, “Other (please specify)”, and “Not applicable” for people who don’t travel to work."},
     {t:"Nothing: people can just choose the closest option", why:"When people have to choose a wrong option, the data becomes false. Good options fit everyone."}]},
   {id:"t4u8-cp06", lesson:"t4u8-l3", level:2, q:"Ibrahim plans a 15-point rating scale “to get more precise answers”. What does Krosnick and Presser’s review suggest?", options:[
     {t:"More points always give more reliable and precise answers", why:"More points only help for a while. The gains in reliability level off at around seven points."},
     {t:"Reliability rises up to about seven points, then levels off", ok:true, why:"Seven points are probably best in many cases. With 15 points, people have to think harder, but the answers don’t get more reliable."},
     {t:"Scales must have exactly five points, as Likert’s own scales did", why:"Likert’s example from 1932 used five points. But five and seven are both common, and people use other numbers too."},
     {t:"Two points (yes/no) are the most reliable", why:"The review found that reliability goes up from two points, so a yes/no scale is less reliable."}]},
   {id:"t4u8-cp07", lesson:"t4u8-l4", level:2, q:"A random poll of 1,000 adults (±3 points) finds 62% support among its 100 rural respondents and 55% among its 900 urban ones. A headline says rural people are clearly more supportive. Which reading is best?", options:[
     {t:"Rural support is clearly higher: 7 points is more than the ±3 margin", why:"The ±3 belongs to the whole sample of 1,000. Each subgroup has its own, wider margin, and the gap between two figures is less certain than either figure."},
     {t:"The rural figure has about ±10 points, so a 7-point gap isn’t clear", ok:true, why:"For the 100 rural people, the quick check 1 ÷ √100 = 0.1 gives about ±10 points. The margin is larger because the subgroup is small, so a gap of 7 points could be chance."},
     {t:"Urban support is less certain, because it is spread across more people", why:"When more people are behind a figure, it’s **more** precise. The urban figure (about ±3 points) is the more certain one, and the rural figure is the uncertain one."},
     {t:"Nothing can be said, because subgroups of a poll have no margin of error", why:"A subgroup of a probability sample has a margin of error too. It’s wider because there are fewer people in it."}]},
   {id:"t4u8-cp08", lesson:"t4u8-l4", level:3, q:"Two councils want ±5 points from a simple random sample. A town has 20,000 adults; a city has 2,000,000. With the finite population correction, roughly how many completed responses does each need?", options:[
     {t:"About 385 for the town and 38,500 for the city", why:"You made the sample 100 times bigger because the city is 100 times bigger. But the sample size comes from the margin of error, and a bigger population needs almost no more people."},
     {t:"About 100 for the town and 385 for the city", why:"The correction only makes a big difference when the sample would be a large share of the population. 385 is under 2% of 20,000, so the town still needs about 377."},
     {t:"About 2,000 for the town and 200,000 for the city", why:"You don’t need a fixed share (here 10%) of the population. That’s a myth. Both councils need fewer than 400 completed responses."},
     {t:"About 377 for the town and 385 for the city", ok:true, why:"For the town, 384.16 ÷ (1 + 383.16 ÷ 20,000) ≈ 376.9, so 377. For the city, the correction barely changes 384.16, so 385. The size of the population hardly matters unless the sample is a large share of it."}]},
   {id:"t4u8-cp09", lesson:"t4u8-l4", level:3, q:"A staff survey got a 35% response rate. The manager asks whether the results are biased. Which step gives the most useful evidence?", options:[
     {t:"None needed: a 35% response rate proves the results are biased", why:"A low response rate is a warning, but it doesn’t prove anything. The bias depends on whether the people who didn’t respond differ on what you measure."},
     {t:"None needed: the margin of error already covers nonresponse", why:"The margin of error covers only sampling error. Nonresponse is an extra source of error."},
     {t:"Compare respondents with known staff figures, such as grade and age", ok:true, why:"Bias depends on whether the people who answered differ from those who didn’t, and this comparison helps you see that. You get more evidence if you compare early and late responders and follow up with a few people who didn’t respond."},
     {t:"Send more reminders; once more people reply, the results will be unbiased", why:"More responses help, but they don’t show whether there’s still bias. The manager would still need to check."}]},
   {id:"t4u8-cp10", lesson:"t4u8-l5", level:2, q:"In Thabo’s dataset, the income column codes “Don’t know”, “Prefer not to say” and skipped answers all as **0**. He then calculates the mean income. What is wrong?", options:[
     {t:"Nothing is wrong, as long as he reports the mean to one decimal place", why:"The zeros aren’t incomes at all, and rounding can’t fix wrong values."},
     {t:"He should use the median instead, and keep the zeros", why:"The median is a good idea for income, but the zeros are still false values. Thabo has to code them separately first."},
     {t:"He should delete every respondent who didn’t give an income", why:"If Thabo removes these people, he also loses their other answers. He should keep them, code the special answers separately, and report how many there are."},
     {t:"Those aren’t incomes of 0: code them separately and leave them out", ok:true, why:"Blanks, “Don’t know” and “Prefer not to say” each need their own code. If Thabo counts them as 0, they drag the mean down. It’s also worth reporting how many of them there are."}]},
   {id:"t4u8-cp11", lesson:"t4u8-l3", level:3, q:"Ratings of a new clinic (n = 400): Very poor 10%, Poor 18%, Neither 22%, Good 35%, Very good 15%. A report says: “72% gave a positive or neutral rating, showing strong approval.” What is the problem?", options:[
     {t:"Nothing is wrong, because all the percentages add up correctly", why:"The numbers are accurate, but they can still mislead people. Look at how the answers are grouped."},
     {t:"Only the mean (3.27) should be reported, not percentages", why:"A mean on its own hides the distribution. Show the full set of answers."},
     {t:"It should instead say “50% were poor or neutral”", why:"Now the neutral answers are grouped with the negative ones. That misleads people too, only in the other direction."},
     {t:"Neutral isn’t approval: only 50% rated it good or very good", ok:true, why:"People who choose the midpoint have a neutral view. If you count them as “positive”, the clinic looks better than it is. Show all five options, so readers can judge for themselves."}]},
   {id:"t4u8-cp12", lesson:"t4u8-l5", level:3, q:"Suppose a survey finds that 30% of people who cycle to work rate their health as “excellent”, against 18% of those who don’t cycle. A headline says: “Cycling makes you healthier.” What is the best response?", options:[
     {t:"Surveys show association, not cause; age might explain it", ok:true, why:"Surveys and cross-tabs show an association. They can’t prove that one thing causes another. A third factor, such as age, could make people both healthier and more likely to cycle."},
     {t:"The headline is right, because the gap is 12 percentage points", why:"Even a large gap is only an association. Its size doesn’t show what caused it."},
     {t:"The headline would be right if the sample were much bigger", why:"With a bigger sample, the estimate gets more precise. It still doesn’t show the cause."},
     {t:"The gap should be described as a 67% increase instead", why:"12 ÷ 18 ≈ 67% is a relative difference. It makes the gap sound bigger, but it doesn’t tell you what caused it."}]},
  ],
  codex:[
   {id:"survey-design", title:"Designing a survey", aka:["questionnaire design","survey research","survey mode","question order"], tags:["research","surveys","methods"],
    summary:"When a survey fits a research question, how people answer, and how mode, format and order shape the results.",
    levels:{
     starter:[
      "A [[survey]] asks many people the same questions in the same way, so the answers can be counted and compared. It’s the right tool when your question is about **how many**, **how often** or **how much**, and how that differs between groups or changes over time.",
      "It’s a weaker tool for **why** questions that need follow-up, for proving cause and effect, and for things people can’t remember or don’t want to admit. Interviews, experiments, observation or existing records may fit better.",
      "Answering a question takes four quick steps: understand it, recall the information, form a judgment, and fit it to the options. Each step can go wrong, which is why wording and answer options matter so much.",
      {key:"Before you write a question, check whether someone has already measured what you need, for example a national statistics office."}
     ],
     builder:[
      "**Format.** [[closed-question|Closed questions]] (fixed options) are quick and easy to count but steer people toward the listed answers; [[open-question|open questions]] catch the unexpected but need coding. Pew Research Center found that offering “the economy” as an option raised it from 35% (unprompted) to 58%.",
      "**Mode.** Web and paper forms are self-administered; phone and face-to-face surveys use interviewers. Interviewers help with complex or long surveys and people with low literacy, but they increase socially desirable answers. Web-only surveys miss people offline. Many surveys mix modes.",
      "**Order.** Earlier questions set the context for later ones. Open with an introduction that supports [[informed-consent|informed consent]], then easy, relevant questions; group by topic; use skip logic; put personal background questions near the end unless needed for eligibility; and keep it short.",
      "**A planning habit:** for every question, write down how you will analyze the answer. If a question has no planned use, cut it.",
      "**Testing.** Every questionnaire needs testing before launch; see {{piloting}}.",
      {ex:"Research question: How do adult learners in our evening classes travel, and does travel time affect attendance?\nQ1 Main way of traveling: frequency table (mode)\nQ2 Usual travel time in minutes: median and range\nQ3 Classes missed in the past 4 weeks: cross-tab with Q2 bands\nQ4 Age band: only if needed to compare groups", label:"A planning table", mono:true},
      "If a question has no line in a table like this, it probably doesn’t belong in the survey. Writing the table first also shows you which answer formats you need: a number, a category, or a rating."
     ],
     pro:[
      "Survey methodologists describe answering with the four-stage model of Tourangeau, Rips and Rasinski (*The Psychology of Survey Response*, 2000): comprehension, retrieval, judgment and response. Krosnick’s idea of **satisficing**, giving a merely acceptable answer to save effort, explains many effects: choosing the first reasonable option in a visual list (primacy), the last one heard on the phone (recency), agreeing with statements, and picking “Don’t know”.",
      "Context effects come in two kinds. **Assimilation** makes answers to later questions more like earlier ones; **contrast** makes them more different. Pew reports examples of several percentage points from order alone, and notes that asking a specific question before a general one often produces a contrast effect. For trend measurement, wording and order must stay fixed across waves.",
      "**Mode effects** combine coverage (who can be reached), measurement (social desirability, primacy versus recency) and nonresponse. Mixed-mode designs trade comparability for coverage; when comparing modes or waves, check whether a change might simply be a mode change.",
      "The **total survey error** framework (see {{survey-sampling}}) is the standard way to think about all these errors together: coverage, sampling, nonresponse, measurement and processing.",
      "Bhattacherjee’s Chapter 9 (2012) gives a classic overview; for current evidence, Krosnick and Presser’s chapter “Question and Questionnaire Design” in the *Handbook of Survey Research* (2nd ed., 2010) is a widely cited review."
     ]},
    related:["question-wording","piloting","online-survey-tools","survey-sampling","survey-research"],
    read:[{book:"bhatt", where:"Chapter 9, “Survey Research”"}],
    sources:[{t:"Pew Research Center: Writing Survey Questions", url:"https://www.pewresearch.org/writing-survey-questions/"},{t:"Krosnick & Presser (2010), Question and Questionnaire Design (author’s copy, Stanford)", url:"https://web.stanford.edu/dept/communication/faculty/krosnick/docs/2010/2010%20Handbook%20of%20Survey%20Research.pdf"}], checked:"2026-11"},

   {id:"question-wording", title:"Writing good survey questions", aka:["question wording","leading questions","double-barreled questions","loaded questions","answer options","don’t know option"], tags:["research","surveys","writing"],
    summary:"How to write clear, neutral questions with balanced, complete answer options, and handle memory, sensitive topics and “Don’t know”.",
    levels:{
     starter:[
      "A good question means the same thing to everyone and doesn’t push anyone toward an answer. Here are some common problems.",
      {list:[
        "**Vague words**, such as “regularly”, “recently” and “household”.",
        "[[leading-question|Leading questions]], such as “Don’t you agree…?”",
        "**Loaded words**, such as “wasteful” and “so-called”.",
        "**Assumptions**, such as “How much did you enjoy…?”",
        "[[double-barrelled-question|Double-barreled questions]], which ask about two things but allow only one answer.",
        "**Double negatives**, such as “Do you oppose not…?”"
      ]},
      "Answer options must cover everyone (add “Other” or “Not applicable”), must not overlap (18–24, 25–34, not 18–25, 25–35), and rating options should be balanced: as many negative steps as positive.",
      {ex:"Before: “Don’t you agree the new bus schedule is much better?”\nAfter: “How does the new bus schedule compare with the old one? Much better / A little better / About the same / A little worse / Much worse / I didn’t use the old one”", label:"Example"},
      {tip:"Read every question aloud and imagine answering it as someone whose life is very different from yours: a different age, job, household or country."}
     ],
     builder:[
      "**Be specific about time and units**: “In the past 7 days, on how many days…” beats “How often do you…”. Short, recent reference periods reduce forgetting and **telescoping** (pulling older events into the period).",
      "**Ask directly rather than agree–disagree.** Agree–disagree items invite [[acquiescence-bias|acquiescence bias]]. “How stressful is your commute?” (Not at all … Extremely) usually works better than “Agree or disagree: My commute is stressful.”",
      "**Order effects in lists.** People favor early options in lists they read, and later options in lists they hear. Shuffle the order of unordered lists, but never shuffle a rating scale.",
      "**“Don’t know” and “Prefer not to say”.** “Don’t know” is honest for factual questions some people can’t answer. For opinions, research reviewed by Krosnick and Presser found it doesn’t reliably improve data quality and can become a way to avoid thinking. “Prefer not to say” respects people’s right to decline personal questions. Keep these options visually separate from scales and as separate codes in the data.",
      "**Sensitive questions.** Use a mode that people complete themselves, offer ranges, use face-saving wording, explain why you ask, and place these questions later. This reduces [[social-desirability-bias|social desirability bias]].",
      "**Filter questions** prevent assumptions: ask “Do you have a car?” before asking how often people drive it, and use skip logic so others don’t see the follow-up. Where you can’t list every possibility, add “Other (please specify)” and read those answers: if many people write the same thing, it deserves its own option next time."
     ],
     pro:[
      "Krosnick and Presser (2010) found the conventional rules of thumb largely supported by experiments, and added evidence-based refinements: fully label rating points; prefer construct-specific questions to agree–disagree, yes–no or true–false formats (acquiescence averages around 10% in their review); be wary of reversed items as a fix for acquiescence; and use decomposition, landmarks and bounded recall for behavioral frequency questions. They also note that people should not have to do calculations the researcher can do.",
      "For sensitive behaviors, the evidence favors self-administered modes (web, paper, audio computer-assisted) over interviewers. Specialized techniques such as the **randomized response technique** and the **item count (list) technique** give individual privacy by design, at the cost of statistical precision.",
      "**Cross-cultural and translated surveys** need more than translation: concepts, examples and response scales may not carry the same meaning. Teams commonly use structured approaches such as team translation with review and adjudication, followed by cognitive testing in each language.",
      "**Check-all-that-apply versus forced choice**: when people check options in a long list, they may stop reading carefully; asking yes/no for each option takes longer but forces a decision on each.",
      "Wording effects can be large. Pew Research Center reports question-wording and context experiments with differences of 10 percentage points or more, so publish exact wording with every result."
     ]},
    related:["survey-design","likert-scales","piloting","misleading-numbers"],
    read:[{book:"bhatt", where:"Chapter 9, “Survey Research”"}],
    sources:[{t:"Krosnick & Presser (2010), Question and Questionnaire Design (author’s copy, Stanford)", url:"https://web.stanford.edu/dept/communication/faculty/krosnick/docs/2010/2010%20Handbook%20of%20Survey%20Research.pdf"},{t:"Pew Research Center: Writing Survey Questions", url:"https://www.pewresearch.org/writing-survey-questions/"}], checked:"2026-11"},

   {id:"likert-scales", title:"Likert scales and rating questions", aka:["Likert item","Likert-type item","rating scale","agree-disagree scale","midpoint","reverse scoring"], tags:["research","surveys","measurement"],
    summary:"What Likert items and scales are, how to design the points and labels, and how to analyze ordinal ratings honestly.",
    levels:{
     starter:[
      "A rating question asks people to place their answer on an ordered set of options, such as **Strongly disagree · Disagree · Neither · Agree · Strongly agree**.",
      "The name comes from Rensis Likert, whose 1932 monograph *A Technique for the Measurement of Attitudes* asked people to respond to several statements on one topic and added their scores into a total.",
      "Strictly, one statement is a **Likert item** (or Likert-type item) and a set of items combined into one score is a [[likert-scale|Likert scale]]. Everyday speech mixes the two.",
      "The numbers 1 to 5 are labels for **ordered** categories, not measurements: “Agree” is more than “Neither”, but we can’t say by how much. That makes rating data [[ordinal-data|ordinal]].",
      {tip:"Show the full spread of answers, not just an average."}
     ],
     builder:[
      "**Points.** Five and seven are common. Krosnick and Presser found reliability rises up to about seven points and then levels off.",
      "**Labels.** Label every point with words; fully labeled scales are more reliable than end-labeled ones. Use **bipolar** labels for feelings with two sides (from dissatisfied to satisfied) and **unipolar** labels for amounts (Not at all … Extremely).",
      "**Consistency.** Within one questionnaire, keep the direction of scales the same (for example, always negative on the left or top) so people don’t have to keep re-reading the labels.",
      "**Midpoint.** Omitting it pushes neutral people to one side; studies have found midpoints can improve reliability and validity. Keep “Don’t know” separate from the scale.",
      "**Scale scores.** Add (or average) the items, reverse-scoring any negatively worded item first: on a 1–k scale, reversed score = (k + 1) − answer. Check that the items go together (for example with Cronbach’s alpha, a [[reliability]] statistic) and prefer established scales with evidence of [[validity]].",
      "**Analysis.** For single items, report the frequency distribution, median and mode. Means are widely used, especially for multi-item scale scores, but should come with the distribution.",
      {ex:"Four items on a 1–5 scale; item 3 is reverse-worded.\nAnswers: 4, 5, 2, 3\nReverse item 3: 6 − 2 = 4\nTotal: 4 + 5 + 4 + 3 = 16 (possible range 4–20)\nMean item score: 16 ÷ 4 = 4.0 (on the original 1–5 scale)", label:"Example", mono:true}
     ],
     pro:[
      "**The ordinal-versus-interval debate.** Strictly ordinal data supports medians, percentiles and non-parametric tests. Sullivan and Artino (2013) summarize both sides: means of single items can mislead, but Norman (2010) and others showed that parametric tests (t-tests, ANOVA, regression) are robust with Likert data, particularly summed scales with several items and adequate samples. Many journals accept both; transparency matters more than the choice.",
      "**Acquiescence and reversed items.** Agree–disagree formats invite acquiescence. Balancing a scale with reversed items reduces its effect on total scores but doesn’t remove it, and reversed items can introduce misreading and their own method factors. Construct-specific question formats are an alternative where comparability with established scales isn’t needed.",
      "**Response styles** differ between people and cultures (some favor extremes, others the middle), which complicates cross-national comparison of rating data. Methods such as anchoring vignettes have been developed to adjust for this.",
      "**Visual design** matters on the web: spacing, whether options are shown vertically or as a grid, and how they reflow on phones can shift answers. Grids also encourage “straight-lining” (the same answer down a column).",
      "**Missing items**: if someone skips one item of a multi-item scale, a common approach is to average the items they did answer, provided most were answered; the rule should be decided in advance and reported. Established scales often specify their own scoring and missing-data rules.",
      "Likert’s 1932 monograph described a more complex statistical (“sigma”) scoring method, but also reported that simply scoring the categories 1 to 5 gave totals correlating about 0.99 with it. Later writers such as Ferguson (1941) cite this as a reason the simple method spread."
     ]},
    related:["question-wording","descriptive-statistics","survey-design"],
    read:[{book:"bhatt", where:"Chapter 6, “Measurement of Constructs”"},{book:"bhatt", where:"Chapter 7, “Scale Reliability and Validity”"}],
    sources:[{t:"Sullivan & Artino (2013), Analyzing and Interpreting Data From Likert-Type Scales, J Grad Med Educ 5(4)", url:"https://montana.edu/msse/archive/old-files/jgme-5-4-18.pdf"},{t:"Krosnick & Presser (2010), Question and Questionnaire Design (author’s copy, Stanford)", url:"https://web.stanford.edu/dept/communication/faculty/krosnick/docs/2010/2010%20Handbook%20of%20Survey%20Research.pdf"},{t:"Ferguson (1941), A Study of the Likert Technique of Attitude Scale Construction (Mead Project archive)", url:"https://brocku.ca/MeadProject/sup/Ferguson_1941.html"}], checked:"2026-11"},

   {id:"survey-sampling", title:"Sampling for surveys and the margin of error", aka:["sampling frame","coverage error","margin of error","sample size","total survey error","design effect"], tags:["research","surveys","statistics"],
    summary:"From population to frame to sample to respondents; coverage and sampling error; how to calculate and correctly read a margin of error and a sample size.",
    levels:{
     starter:[
      "You usually can’t ask everyone in a [[population-research|population]], so you ask a [[sample]]. You draw it from a list, the [[sampling-frame|sampling frame]]. If people are missing from that list, that’s [[coverage-error|coverage error]].",
      "In a random sample, chance decides who is picked, so the sample tends to look like the population. Even so, by chance it won’t match exactly. The [[margin-of-error|margin of error]] describes how big that chance difference is likely to be.",
      "Bigger samples have smaller margins, but with diminishing returns: you need **four times** as many people to **halve** the margin. A random sample of about 1,000 gives roughly ±3 percentage points.",
      {key:"The margin of error only covers chance. It doesn’t cover a bad list, people who didn’t answer, or badly worded questions."}
     ],
     builder:[
      "**Formula.** For a proportion from a simple random sample, at 95% confidence, the margin is about 1.96 × √(p(1 − p) ÷ n). It is largest at p = 0.5, where it is about 1 ÷ √n. For n = 400: 1.96 × √(0.25 ÷ 400) = 0.049, or ±4.9 points.",
      "**Meaning**: across many repeated random samples, about 95% of ranges built this way would contain the true value. It is not a 95% probability about one particular range.",
      "**Sample size** for margin E: n = 1.96² × p(1 − p) ÷ E². For ±5 points this gives 384.16, so 385 people; for ±3 points it gives 1,068. These are completed responses, so divide by the expected response rate to find how many to invite.",
      "**Subgroups** have fewer people and larger margins. In Pew Research Center’s example, about 160 people within a sample of 1,067 have a margin of about ±8 points. The **difference** between two figures in the same poll has a margin up to about double each figure’s.",
      "**Non-probability samples** (volunteers, convenience, opt-in panels) have no chance mechanism, so the formula doesn’t apply. Describe them honestly instead.",
      {ex:"Whole sample of 1,000, at 50%: 1.96 × √(0.25 ÷ 1,000) = ±3.1 points\nSubgroup of 250 people: 1.96 × √(0.25 ÷ 250) = ±6.2 points\nSubgroup of 100 people: 1.96 × √(0.25 ÷ 100) = ±9.8 points", label:"Example: subgroups", mono:true}
     ],
     pro:[
      "**Finite population correction**: when the sample is a large share of the population, n_adj = n ÷ (1 + (n − 1) ÷ N). For N = 600 and ±5 points, 384.16 becomes about 235. With expected nonresponse, inviting everyone (a census attempt) is often simpler for small populations.",
      "**Design effect**: stratification can reduce variance; clustering and weighting usually increase it. The design effect (deff) is the ratio of the actual variance to that of a simple random sample of the same size, and the effective sample size is n ÷ deff. Pew notes that weighting makes the margin of error larger and that good pollsters report the adjusted figure.",
      "**Total survey error**: a widely used version of the framework, from Robert Groves and colleagues, groups errors into representation (coverage, sampling, nonresponse, adjustment) and measurement (validity, measurement error, processing). Salganik’s *Bit by Bit* (Section 3.3) gives a readable account of representation and measurement errors. Large “big data” or opt-in samples can have tiny sampling error yet large bias, which is why a famously huge sample like the 1936 *Literary Digest* poll (2.4 million replies) failed.",
      "**Probability-based online panels** recruit members offline (for example by address-based sampling) and then survey them online, combining a known selection mechanism with web efficiency. Opt-in panels rely on modeling and weighting, which some studies find can work for some measures and fail for others.",
      "The confidence-interval logic behind the margin of error is the same as in Unit 3 of this track."
     ]},
    related:["nonresponse-bias","survey-research","descriptive-statistics","crosstabs"],
    read:[{book:"bhatt", where:"Chapter 8, “Sampling”"}],
    sources:[{t:"Pew Research Center (2016): 5 key things to know about the margin of error in election polls", url:"https://www.pewresearch.org/short-reads/2016/09/08/understanding-the-margin-of-error-in-election-polls/"},{t:"Salganik, Bit by Bit, Section 3.3.1 “Representation”", url:"https://www.bitbybitbook.com/en/1st-ed/asking-questions/total-survey-error/representation/"}], checked:"2026-11"},

   {id:"nonresponse-bias", title:"Response rates and nonresponse bias", aka:["response rate","nonresponse","unit nonresponse","item nonresponse","AAPOR Standard Definitions"], tags:["research","surveys","bias"],
    summary:"How to calculate a response rate, why a low one is a warning rather than proof of bias, and how to check for and reduce nonresponse bias.",
    levels:{
     starter:[
      "The [[response-rate|response rate]] is the share of eligible people you invited who completed the survey: completed ÷ eligible invited × 100. If 312 of 760 eligible people answer, the rate is 41.1%.",
      "[[nonresponse-bias-term|Nonresponse bias]] happens when people who don’t answer differ from those who do on the things you are measuring. If busy parents skip a school survey about homework time, the results may describe less busy families.",
      "A low response rate is a **warning light**, not proof of bias. What matters is **who** is missing. The 1936 *Literary Digest* poll got 2.4 million replies and still predicted the wrong winner, partly because supporters of one candidate were more likely to send their ballots back.",
      {tip:"Always report your response rate and how you calculated it."}
     ],
     builder:[
      "**Calculating it properly.** Remove people who turn out to be ineligible (moved away, not in the population) from the denominator. The American Association for Public Opinion Research (AAPOR) publishes *Standard Definitions* (10th edition, 2023) with several standard response-rate formulas; they differ in whether partial completions count and how cases of unknown eligibility are treated. Name the one you used.",
      "**Unit and item nonresponse.** Unit nonresponse is a whole person missing; item nonresponse is skipped questions. Both can bias results.",
      "**Raising response.** Things that help include short, phone-friendly questionnaires, a trusted sender, a clear purpose, advance notice, reminders, several ways to respond, and (where ethics rules allow) small incentives.",
      "**Checking for bias**: compare respondents with known population figures (age, region, sex from a census or register); compare early and late responders; follow up a sample of non-responders; and look at whether results change when weighted to known totals.",
      "**Evidence**: in a Pew Research Center experiment published in 2006 (Keeter and colleagues, *Public Opinion Quarterly*), a standard survey (about 25% response) and a more rigorous one (about 50%) gave statistically indistinguishable results on 77 of 84 comparisons.",
      "That evidence doesn’t mean response rates are irrelevant: the same study found some measures differed by several points, and the *Literary Digest* shows how badly things go when the decision to respond is linked to the answer. Report both the rate and the checks you made, and report item nonresponse (how many skipped each question) alongside each result."
     ],
     pro:[
      "Nonresponse bias for an estimate depends on two things together: the nonresponse rate and the difference between respondents and nonrespondents on that variable. Equivalently, bias arises when the propensity to respond is correlated with the survey variable. This is why response rates are weak predictors of bias across surveys, and why bias can differ from one question to another within the same survey.",
      "Response rates for many household and telephone surveys have fallen substantially since the 1990s in many countries. The field’s response has been weighting (post-stratification, raking to population margins), nonresponse follow-up, responsive or adaptive designs (changing effort or mode for under-represented groups during fieldwork), and probability-based panels.",
      "**Weighting only corrects what it measures.** If nonresponse is linked to the outcome even within weighting groups (for example, civic engagement in a survey about volunteering), weighting by age, sex and region won’t remove it. Survey researchers often report that politically or civically engaged people are over-represented among respondents.",
      "**Item nonresponse** is often handled by imputation (filling in plausible values using other information) in large surveys; small surveys should at least report missing-data counts per question.",
      "AAPOR’s codes also define cooperation, refusal and contact rates, which help diagnose where nonresponse comes from (people not reached versus people declining)."
     ]},
    related:["survey-sampling","survey-design","descriptive-statistics"],
    read:[{book:"bhatt", where:"Chapter 9, “Survey Research”"}],
    sources:[{t:"AAPOR: Standard Definitions", url:"https://www.aapor.org/Standards-Ethics/Standard-Definitions"},{t:"Salganik, Bit by Bit, Section 3.3.1 “Representation”", url:"https://www.bitbybitbook.com/en/1st-ed/asking-questions/total-survey-error/representation/"}], checked:"2026-11"},

   {id:"online-survey-tools", title:"Online survey tools and data privacy", aka:["Google Forms","Microsoft Forms","LimeSurvey","KoboToolbox","Qualtrics","web survey"], tags:["research","surveys","tools","privacy"],
    summary:"Free and paid tools for building online surveys, and how to choose one with data location, identity settings and data protection in mind.",
    levels:{
     starter:[
      "Most small surveys are built with an online form tool. Here are some widely used options, checked in November 2026. Plans change, so check each tool’s current terms.",
      {list:[
        "**Google Forms**: free with a Google account; responses can go straight to Google Sheets.",
        "**Microsoft Forms**: free with a Microsoft account; free personal accounts allow up to 200 responses per form.",
        "**LimeSurvey**: open-source software you can install yourself, or use as a hosted Cloud service (the free Cloud plan is small: 25 responses a month).",
        "**KoboToolbox**: designed for field data collection, including offline; its free Community plan is for people at non-profit organizations, including non-profit schools and universities, with paid plans for personal or business use.",
        "**Qualtrics**: a paid platform many universities and organizations license."
      ]},
      "Whatever you use, ask: where are the answers stored, who can see them, and does the tool record anything that identifies people?",
      "Also check the practical things: does the form work well on a phone, can people save and come back, and can you download the answers as a spreadsheet?",
      {key:"A survey is only anonymous if the tool truly collects nothing identifying."}
     ],
     builder:[
      "**Choosing.** Consider cost and response limits, question types (rating grids, skip logic, randomized option order), phone friendliness, offline needs, languages, export formats ([[csv|CSV]] for analysis), accessibility, and what your organization or ethics committee approves.",
      "**Data location.** LimeSurvey Cloud asks you to choose the server country when you create an instance (options include Australia, Canada, Finland, Germany, Singapore, the United Kingdom and the USA), and LimeSurvey Community Edition stores data wherever you install it. KoboToolbox runs a Global server and a European Union server for people who need data hosted in the EU. Google and Microsoft store personal-account data under their standard terms; some paid organizational plans offer more control over where some data is stored.",
      "**Identity settings.** Many tools can record sign-in email addresses, require sign-in, limit people to one response, or log technical details such as IP addresses. Turn off what you don’t need, and describe accurately what you collect: “anonymous” and confidential are different promises.",
      "**Law and ethics.** Survey answers are often [[personal-data|personal data]]. Laws such as the EU’s [[gdpr|GDPR]] regulate storage and transfers, and research ethics committees expect a data plan (see {{data-protection-laws}} and {{research-ethics}}). Rules vary by country and institution.",
      "**Accessibility.** Test the form with a screen reader or your device’s zoom settings if you can, use clear labels rather than images of text, avoid color-only cues, and keep grids small. People using assistive technology or older phones should be able to answer as easily as everyone else."
     ],
     pro:[
      "**Offline and field collection.** KoboToolbox forms can be completed offline in the KoboCollect Android app, or in web forms that cache in the browser once opened online, with submissions sent when a connection returns. Its documentation says data on both servers is stored with Amazon Web Services.",
      "**Self-hosting.** Installing LimeSurvey Community Edition (GNU GPL v2 or later) on your institution’s server keeps data in-house and removes response limits, but makes you responsible for security, backups and updates.",
      "**Organizational accounts.** Work or school Microsoft 365 and Google Workspace accounts follow the organization’s settings, may restrict responses to people inside it (which records identity), and may store data in specific regions under the organization’s contract. Ask your IT or research office which tools are approved for personal or sensitive data.",
      "**Linked data.** Responses often flow into a spreadsheet or cloud folder whose sharing settings differ from the form’s. Check both, and remember collaborators and anyone with a results link.",
      "**Retention.** Decide in advance how long raw responses are kept, where de-identified copies are kept, and how deletion is done; data-protection laws generally require you not to keep personal data longer than necessary.",
      "**Microsoft Forms limits** (per Microsoft’s support page): up to 200 responses per form for free personal accounts, 1,000 for paid personal accounts, and far more for work and school accounts; limits change, so check before planning a large survey."
     ]},
    related:["survey-design","piloting","data-protection-laws","research-ethics"],
    sources:[{t:"Microsoft Support: Form, question, response, and character limits in Microsoft Forms", url:"https://support.microsoft.com/en-US/Forms/form-question-response-and-character-limits-in-microsoft-Forms"},{t:"LimeSurvey FAQ: Where and how is my survey data hosted/stored?", url:"https://www.limesurvey.org/support/faq/39-data-protection-and-policy/515-where-and-how-is-my-survey-data-hosted-stored"},{t:"KoboToolbox documentation: Data storage", url:"https://support.kobotoolbox.org/data_storage.html"}], checked:"2026-11"},

   {id:"piloting", title:"Piloting and cognitive testing", aka:["pretesting","pilot study","cognitive interview","think-aloud","verbal probing","expert review"], tags:["research","surveys","methods"],
    summary:"How to test a questionnaire before launch: expert review, cognitive interviews, and a full pilot run.",
    levels:{
     starter:[
      "You can’t see the problems in your own questions, because you already know what you meant. Testing shows you how other people read them.",
      "A [[cognitive-interview|cognitive interview]] is a one-to-one session where someone answers your questions while saying what they are thinking, and you ask gentle follow-up questions such as “What does ‘household’ mean to you here?”",
      "A [[pilot-study|pilot]] is a small trial run of the whole survey, exactly as you plan to send it, to check timing, instructions, skip logic and the data you get back.",
      "Pew Research Center calls pretesting an essential step in questionnaire design.",
      "Think of it like a dress rehearsal: the script may look perfect on paper, but only a run-through shows where actors stumble.",
      {tip:"Even testing with two or three people who are like your respondents will catch problems."}
     ],
     builder:[
      "**A typical sequence.** Start with an expert review, then run cognitive interviews and revise. Next, run a pilot, revise again, and launch.",
      "**Expert review**: an experienced colleague critiques the draft. Krosnick and Presser note it needs no data collection and is relatively cheap.",
      "**Cognitive interviews** use two techniques: **thinking aloud** (people narrate as they answer) and **probing** (comprehension: “What does this question mean to you?”; recall: “How did you work out that number?”; paraphrase: “Can you put the question in your own words?”; confidence: “How sure are you?”). Keep probes neutral. Interview a handful of people in rounds, revising between rounds.",
      "**Pilot checks.** Check how long the survey takes on a phone and on a computer, where people stop, which questions they skip, and whether skip logic works. Also check whether open answers suggest a missing option, and whether the exported data has the columns and codes you expect.",
      "Pilot participants normally aren’t included in the final results if questions changed afterwards.",
      {ex:"Question: “How many people live in your household?”\nProbe: “Who did you include when you counted?”\nAnswer: “Me, my partner, our daughter… and my son, who’s away at college most of the year. I wasn’t sure about him.”\nFix: add a definition, for example “Include people who usually live here, including students who live here during school breaks.”", label:"Example: a probe that found a problem"},
      "Keep a simple log for each question: what testers said, what you changed, and why. It makes the methods section of your report easy to write."
     ],
     pro:[
      "Krosnick and Presser describe four main pretesting methods: conventional pretests (a small field trial with interviewer debriefing), cognitive interviewing, **behavior coding** (systematically coding interviewer–respondent exchanges, such as requests for clarification or interviewers changing wording, which have been linked to lower item reliability), and expert review. Each finds different problems, so they are often combined.",
      "They caution that thinking aloud may itself change how people answer, so cognitive interviews are better at revealing misunderstandings than at reproducing the real survey experience.",
      "Other methods include **split-ballot experiments** (randomly giving two versions of a question in a pilot to compare results), **paradata** from web surveys (time per question, changed answers, break-off points), and **respondent debriefing** questions at the end of a pilot.",
      "For translated or cross-cultural surveys, cognitive testing in each language and cultural group checks whether concepts carry the same meaning, not just whether the words were translated correctly.",
      "In large statistical agencies, questionnaire testing is a specialist function with published reports; reading a few such reports is a good way to see how professional teams document problems and fixes.",
      "**How many cognitive interviews?** There is no fixed number; practice usually involves small rounds (often in the range of five to fifteen people), with revisions between rounds until no new serious problems appear. Including people from different backgrounds within the target population matters more than the total count."
     ]},
    related:["survey-design","question-wording","online-survey-tools"],
    sources:[{t:"Krosnick & Presser (2010), Question and Questionnaire Design (author’s copy, Stanford)", url:"https://web.stanford.edu/dept/communication/faculty/krosnick/docs/2010/2010%20Handbook%20of%20Survey%20Research.pdf"},{t:"Pew Research Center: Writing Survey Questions", url:"https://www.pewresearch.org/writing-survey-questions/"}], checked:"2026-11"},

   {id:"descriptive-statistics", title:"Describing survey results", aka:["descriptive statistics","frequency table","valid percent","mean","median","mode","standard deviation"], tags:["statistics","surveys","data"],
    summary:"Frequency tables, valid percentages, the mean, median and mode, and the standard deviation, with when to use each and how to calculate them.",
    levels:{
     starter:[
      "Descriptive statistics summarize what your data says about the people who answered.",
      {list:[
        "A [[frequency-table|frequency table]] lists each answer with its count and percentage.",
        "A [[valid-percent|valid percentage]] leaves out people who didn’t answer that question. Always say which denominator you used, and give n.",
        "The [[mean-stat|mean]] adds up the values and divides by how many; the [[median-stat|median]] is the middle value; the [[mode-stat|mode]] is the most common.",
        "The [[standard-deviation|standard deviation]] shows how spread out the values are."
      ]},
      "Example: nine volunteers gave 2, 3, 3, 4, 5, 5, 5, 6 and 30 hours. The mean is 7, but the median and mode are both 5. One very high value pulls the mean up.",
      {tip:"Always give n, the number of people a figure is based on, and say whether percentages are of everyone or only of those who answered."}
     ],
     builder:[
      "**Pick the summary to fit the data.** For unordered categories, use the mode and percentages. For [[ordinal-data|ordinal]] ratings, use the frequency distribution, median and mode, and use means with care. For roughly symmetric numbers, use the mean and SD. For skewed numbers, such as income or waiting times, use the median and interquartile range, perhaps with the mean.",
      "**Standard deviation by hand.** For 3, 5, 7 and 9, the mean is 6. The squared differences from it are 9, 1, 1 and 9, which add up to 20. Divide by n − 1 = 3 to get 6.67, then take the square root: 2.58. Dividing by n instead gives the population SD, 2.24.",
      "**In spreadsheets**: COUNTIF for counts ({{countif-sumif}}), AVERAGE, MEDIAN, MODE ({{common-functions}}), and STDEV.S or STDEV.P in Excel, Google Sheets and LibreOffice Calc (the older STDEV and STDEVP do the same and also work in Apple Numbers). Excel’s STDEV.S ignores text and empty cells in a range, so “Prefer not to say” typed in a numeric column won’t be counted, but check how your app treats them.",
      "**Missing data**: keep “Don’t know”, “Not applicable”, “Prefer not to say” and blanks as separate codes, report how many there were, and don’t let them become zeros.",
      "Check-all-that-apply questions give percentages that add to more than 100%.",
      "**Present numbers clearly**: a frequency table or simple bar chart for categories, a table of median and range (or mean and SD) for numeric answers, and the exact question wording under each table or chart."
     ],
     pro:[
      "**Why n − 1.** The sample mean is closer to the sample values than the true population mean is, so squared deviations around it underestimate population variance; dividing by n − 1 (Bessel’s correction) makes the variance estimate unbiased. The SD itself remains slightly biased, but this is the standard convention.",
      "**Robust summaries**: median, interquartile range (Q3 − Q1) and trimmed means resist outliers. Spreadsheet quartile functions use different interpolation methods (for example QUARTILE.INC versus QUARTILE.EXC in Excel), so small datasets can give different quartiles in different apps; state the method.",
      "**Weighted estimates**: when surveys are weighted, every summary (percentages, means, SDs, cross-tabs) should use the weights, and the n reported should distinguish the unweighted count of respondents from weighted totals.",
      "**Rounding and precision**: report percentages to whole numbers or one decimal place; more digits imply precision a sample can’t deliver. With n under about 30 to 50, consider giving counts rather than percentages.",
      "**Outliers**: check extreme values before deciding what to do. A typing error (230 instead of 23) should be corrected or removed with a note; a real but unusual value should normally stay, with robust summaries reported alongside.",
      "**Reporting standards**: professional codes such as AAPOR’s call for disclosure of sample size, wording, weighting and precision, so that readers can judge results. Bhattacherjee’s Chapter 14 covers these descriptive tools; inferential statistics follow in Chapter 15 and in Unit 3 of this track."
     ]},
    related:["crosstabs","likert-scales","misleading-numbers","common-functions"],
    read:[{book:"bhatt", where:"Chapter 14, “Quantitative Analysis: Descriptive Statistics”"}],
    sources:[{t:"Microsoft Support: STDEV.S function", url:"https://support.microsoft.com/en-us/excel/functions/stdev-s-function"},{t:"Sullivan & Artino (2013), Analyzing and Interpreting Data From Likert-Type Scales, J Grad Med Educ 5(4)", url:"https://montana.edu/msse/archive/old-files/jgme-5-4-18.pdf"}], checked:"2026-11"},

   {id:"crosstabs", title:"Cross-tabulations", aka:["crosstab","cross-tab","contingency table","row percentages","column percentages","two-way table"], tags:["statistics","surveys","data"],
    summary:"Tables that break one question down by another, how to choose row or column percentages, and how to read them without overclaiming.",
    levels:{
     starter:[
      "A [[crosstab|cross-tab]] shows answers to one question split by answers to another. Suppose a survey asks people whether they cycle to work, and you split the answers by age group.",
      {table:[["","Cycles","Doesn’t","Total"],["Under 35","50","150","200"],["35+","45","255","300"]]},
      "To compare the age groups, work out the percentage **within each group**: 50 of 200 is 25%; 45 of 300 is 15%. Comparing raw counts (50 versus 45) would mislead, because the groups are different sizes.",
      "The gap is **10 [[percentage-point|percentage points]]**. Percentages within each group show that cycling is clearly more common among the younger group in this survey.",
      "Remember that a cross-tab shows that two things go together, not that one causes the other.",
      {tip:"A [[pivot-table|pivot table]] in any spreadsheet app builds cross-tabs quickly."}
     ],
     builder:[
      "**Row or column percentages?** Put the groups you are comparing (often the explanatory variable, such as age group) in the rows, and calculate row percentages so each row adds to 100%. Column percentages answer a different question: “of the cyclists, what share are under 35?” (50 of 95 = 52.6%), which depends on how big each group is.",
      "**Always show the bases** (the n for each group). A percentage based on 12 people is very uncertain.",
      "**Percentage points versus percent**: 25% versus 15% is 10 percentage points, or 66.7% higher in relative terms. Be explicit (see {{misleading-numbers}}).",
      "**Association, not cause**: a cross-tab shows that two answers go together. A third variable (where people live, the kind of work they do) may explain it. Adding a third variable as a separate layer, for example the same table for city and rural respondents, can reveal this. See {{correlation-causation}}.",
      "**Margins of error for subgroups** are larger than for the whole sample (see {{survey-sampling}}).",
      "**Layout tips**: give each table a title that states both variables, show the n for every row, round percentages to whole numbers or one decimal place, and put the percentages you want readers to compare side by side. A note under the table should say whether figures are row or column percentages."
     ],
     pro:[
      "**Testing association.** The chi-square test of independence asks whether a pattern as strong as the one observed would be unlikely if there were no association in the population. It assumes a probability sample and reasonably large expected counts in each cell (a common rule of thumb is at least 5). A significant result says nothing about the size or importance of the difference; report the percentages and, where useful, an effect-size measure such as Cramér’s V. Unit 3 of this track covers significance testing.",
      "**Simpson’s paradox**: an association in a combined table can shrink, vanish or reverse within every subgroup when a third variable is controlled, because the groups have different compositions. This is why layered tables or multivariable models matter.",
      "**Ordinal variables** in cross-tabs (rating by group) can be summarized by comparing distributions or medians; collapsing categories should be decided in advance and reported.",
      "**Weighted cross-tabs** should use survey weights for percentages, while reporting unweighted bases so readers know how many people each figure rests on.",
      "**Multiple comparisons**: scanning dozens of cross-tabs for “interesting” differences will turn up some by chance alone, so decide on the main comparisons in advance.",
      "**Small cells and disclosure**: in small surveys, a cross-tab cell with one or two people can identify someone (the only respondent over 65 in a small team, for example). Many organizations suppress or merge small cells before publishing for this reason."
     ]},
    related:["descriptive-statistics","correlation-causation","survey-sampling","pivot-tables"],
    read:[{book:"bhatt", where:"Chapter 14, “Quantitative Analysis: Descriptive Statistics”"}],
    sources:[{t:"Pew Research Center (2016): 5 key things to know about the margin of error in election polls", url:"https://www.pewresearch.org/short-reads/2016/09/08/understanding-the-margin-of-error-in-election-polls/"}], checked:"2026-11"}
  ],
  terms:[
   {id:"questionnaire", term:"Questionnaire", def:"The fixed set of questions, answer options and instructions used in a survey, whether people fill it in themselves or an interviewer reads it out.", codex:"survey-design"},
   {id:"closed-question", term:"Closed question", def:"A question with a fixed list of answers to choose from, such as multiple choice or a rating scale.", codex:"survey-design"},
   {id:"open-question", term:"Open question", def:"A question people answer in their own words. It catches unexpected answers but must be read and coded before counting.", codex:"survey-design"},
   {id:"likert-scale", term:"Likert scale", def:"Strictly, a set of rating items about one idea whose scores are combined into one total; loosely, any agree–disagree rating question. Named after Rensis Likert (1932).", codex:"likert-scales"},
   {id:"leading-question", term:"Leading question", def:"A question worded to push people toward a particular answer, such as “Don’t you agree that…?”", codex:"question-wording"},
   {id:"double-barrelled-question", term:"Double-barreled question", def:"A question that asks about two things but allows only one answer, such as “How satisfied are you with the cost and quality?”", codex:"question-wording"},
   {id:"response-rate", term:"Response rate", def:"The percentage of eligible people invited to a survey who completed it. Say how you calculated it.", codex:"nonresponse-bias"},
   {id:"nonresponse-bias-term", term:"Nonresponse bias", def:"Error that arises when the people who don’t answer a survey differ from those who do on the things being measured.", codex:"nonresponse-bias"},
   {id:"sampling-frame", term:"Sampling frame", def:"The actual list or source a sample is drawn from, such as a register, an email list or a list of addresses. Ideally it matches the population.", codex:"survey-sampling"},
   {id:"pilot-study", term:"Pilot (pilot study)", def:"A small trial run of a survey or study, exactly as planned, to find problems before the real thing.", codex:"piloting"},
   {id:"mean-stat", term:"Mean", def:"The sum of the values divided by how many there are; the usual “average”. It is pulled strongly by extreme values.", codex:"descriptive-statistics"},
   {id:"median-stat", term:"Median", def:"The middle value when the values are sorted (with an even count, halfway between the two middle ones). It is little affected by extreme values.", codex:"descriptive-statistics"},
   {id:"mode-stat", term:"Mode", def:"The most common value or category. It is the only “average” that works for unordered categories.", codex:"descriptive-statistics"},
   {id:"standard-deviation", term:"Standard deviation", def:"A measure of spread: roughly how far values typically lie from the mean. For a sample, it is calculated by dividing by n − 1.", codex:"descriptive-statistics"},
   {id:"crosstab", term:"Cross-tab (cross-tabulation)", def:"A table that shows answers to one question broken down by answers to another, such as cycling to work by age group.", codex:"crosstabs"},
   {id:"margin-of-error", term:"Margin of error", def:"For a probability sample, how far a result could differ from the population value because of chance in who was sampled, usually at 95% confidence. It excludes other errors.", codex:"survey-sampling"},
   {id:"frequency-table", term:"Frequency table", def:"A table listing each possible answer with how many people gave it and the percentage.", codex:"descriptive-statistics"},
   {id:"ordinal-data", term:"Ordinal data", def:"Categories with a meaningful order but unknown distances between them, such as “Poor, Fair, Good, Very good”.", codex:"likert-scales"},
   {id:"acquiescence-bias", term:"Acquiescence bias", def:"The tendency of some respondents to agree with statements regardless of what they say, which distorts agree–disagree questions.", codex:"question-wording"},
   {id:"social-desirability-bias", term:"Social desirability bias", def:"The tendency to give answers that make you look good, such as over-reporting voting or under-reporting drinking.", codex:"question-wording"},
   {id:"cognitive-interview", term:"Cognitive interview", def:"A one-to-one test of survey questions in which a person thinks aloud and answers probes, showing how they understand each question.", codex:"piloting"},
   {id:"coverage-error", term:"Coverage error", def:"Error that arises when the sampling frame leaves out (or wrongly includes) members of the population, so some people can never be selected.", codex:"survey-sampling"},
   {id:"valid-percent", term:"Valid percentage", def:"A percentage calculated only from people who answered a question, leaving out those who skipped it. Always state which denominator you used.", codex:"descriptive-statistics"}
  ],
  bank:[
   /* Lesson 1 */
   {id:"t4u8-q01", lesson:"t4u8-l1", level:1, q:"Which kind of research question does a survey answer best?", options:[
     {t:"How common something is in a group, and how subgroups differ", ok:true, why:"When you ask many people the same questions, you get counts and percentages that you can compare."},
     {t:"Whether one thing causes another", why:"To show cause and effect, you need an experiment or a careful design. A survey mainly shows associations."},
     {t:"Exactly what people do when no one is watching", why:"Surveys record what people say, and that can be different from what they do."},
     {t:"Why one particular person made an unusual decision, explored in depth", why:"If you want to understand one person’s reasons in depth, an interview with follow-up questions works better."}
   ]},
   {id:"t4u8-q02", lesson:"t4u8-l1", level:2, q:"Kenji wants to know how the number of people living alone in his country has changed since 2000. What should he do first?", options:[
     {t:"Look for census or official statistics that already measure it", ok:true, why:"National statistics offices often publish these numbers. It would be slower and less accurate to collect new data."},
     {t:"Run an online survey of his social media followers", why:"Kenji’s followers aren’t a fair sample of the country, and he can’t measure the change since 2000 with a single survey."},
     {t:"Interview ten neighbors", why:"Kenji can’t learn about a national trend over more than 25 years from ten neighbors."},
     {t:"Design an experiment", why:"In an experiment, you change something to see what happens. Kenji only wants to know about a trend that already exists."}
   ]},
   {id:"t4u8-q03", lesson:"t4u8-l1", level:1, q:"What is the main drawback of closed questions?", options:[
     {t:"The options can steer answers and miss ones the designer didn’t think of", ok:true, why:"Pew found that people rarely go beyond the options they’re offered, so the list shapes the results."},
     {t:"They are impossible to count", why:"Closed answers are the easiest ones to count, and that’s their main advantage."},
     {t:"They take much longer to answer than open questions do, so people give up", why:"People can usually answer closed questions faster than open ones."},
     {t:"They can only have two options", why:"A closed question can have many options, and it can also be a rating scale or a ranking."}
   ]},
   {id:"t4u8-q04", lesson:"t4u8-l1", level:1, q:"Which is the correct order of the four steps people go through to answer a survey question?", options:[
     {t:"Understand, recall, judge, report", ok:true, why:"People first have to understand the question. Then they remember information, form an answer and fit it to the options."},
     {t:"Recall, understand, report, judge", why:"You can’t recall the right information before you understand the question."},
     {t:"Report, judge, recall, understand", why:"People report their answer at the end, not at the beginning."},
     {t:"Judge, report, understand, recall", why:"You need the information that you recall before you can judge, and you need to understand the question before that."}
   ]},
   {id:"t4u8-q05", lesson:"t4u8-l1", level:2, q:"In which mode are people most likely to over-report socially approved behavior, such as giving to charity?", options:[
     {t:"A face-to-face interview", ok:true, why:"When an interviewer is there, people feel a stronger pull to give answers that look good."},
     {t:"A web form completed alone", why:"When people fill in a form alone, social desirability has less effect."},
     {t:"A paper form mailed back without a name", why:"When people fill in a form alone and without a name, they feel less pressure to look good."},
     {t:"All modes give identical answers", why:"Research consistently finds that the mode changes the answers to sensitive questions."}
   ]},
   {id:"t4u8-q06", lesson:"t4u8-l1", level:3, q:"Ana’s questionnaire for a youth club starts with “What is your exact date of birth and home address?” before any questions about the club. What is the best advice?", options:[
     {t:"Start with easy questions about the club, and move background questions to the end", ok:true, why:"Personal questions at the start feel intrusive, and people may quit. Ana should also ask only for what she needs. She rarely needs exact birth dates and addresses, and they make the data identifying."},
     {t:"Keep it: personal details always come first", why:"Pew advises putting background questions near the end, unless you need them first to check who is eligible."},
     {t:"Make the questions required so nobody can skip them", why:"If you force people to answer intrusive questions, more of them drop out. It’s also ethically poor practice."},
     {t:"Keep the address question, but promise that the survey is anonymous so people feel safe", why:"If Ana collects addresses, the survey isn’t anonymous, so her promise would be false."}
   ]},
   {id:"t4u8-q07", lesson:"t4u8-l1", level:2, q:"A researcher in the EU needs survey data hosted in the European Union. Which option is described in the tools’ own documentation as offering this?", options:[
     {t:"KoboToolbox’s European Union server, or LimeSurvey Cloud with a server location such as Germany or Finland", ok:true, why:"KoboToolbox runs a separate EU server. With LimeSurvey Cloud, you can choose the hosting country when you set it up."},
     {t:"Any tool, because all data on the internet is stored in the EU", why:"Data is stored wherever the provider has its servers, and each provider is different."},
     {t:"Only paper surveys can be stored in the EU", why:"Several online tools offer hosting in the EU too."},
     {t:"Data location never matters for research", why:"Data-protection laws and ethics committees often care where personal data is stored and where it’s sent."}
   ]},
   {id:"t4u8-q08", lesson:"t4u8-l1", level:1, q:"What is the difference between promising answers are “anonymous” and promising they are “confidential”?", options:[
     {t:"Anonymous means nobody can link answers to people; confidential means the researcher can but won’t tell.", ok:true, why:"With anonymous answers, not even the researcher can link them to a person. Only promise what your tool and your procedures can really do."},
     {t:"They mean exactly the same thing", why:"These are two different promises, and you have to do different things to keep them."},
     {t:"Anonymous means answers are published with names", why:"If the answers are published with names, they’re the opposite of anonymous."},
     {t:"Confidential means nobody at all can ever see the answers, including the researcher who collects them", why:"The researcher can see confidential answers but protects people’s identities."}
   ]},
   {id:"t4u8-q09", lesson:"t4u8-l1", level:3, q:"Oluwaseun plans to compare this year’s staff survey with last year’s. He wants to reword several questions and move the job-satisfaction questions to the start. What is the risk?", options:[
     {t:"Changed wording or order can create changes that aren’t real", ok:true, why:"If the questions are different, the answers may change for that reason alone. To compare two years, you need the same wording and context. Even a new order can shift the answers."},
     {t:"There is no risk if the topic is the same", why:"The same topic isn’t enough. Pew advises keeping the wording identical, and the order and context similar, when you compare with earlier surveys."},
     {t:"The response rate will automatically double", why:"A new order of questions doesn’t change the response rate in a way that you could predict."},
     {t:"Moving questions only matters on paper surveys, not online ones", why:"The order of the questions can change the answers in every mode, online too."}
   ]},
   /* Lesson 2 */
   {id:"t4u8-q10", lesson:"t4u8-l2", level:1, q:"Which question is double-barreled?", options:[
     {t:"How satisfied are you with the price and speed of your internet service?", ok:true, why:"This question asks about two different things (price and speed), but people can give only one answer."},
     {t:"How satisfied are you with the speed of your internet service?", why:"This question asks only about the speed."},
     {t:"In the past 7 days, how many days did you use the internet?", why:"This question is clear. It asks about one thing that people can count, in a fixed period."},
     {t:"Which device do you use most to go online?", why:"This question asks about one thing only, the device that people use most."}
   ]},
   {id:"t4u8-q11", lesson:"t4u8-l2", level:2, q:"Which set of age options is best?", options:[
     {t:"Under 18 · 18–29 · 30–44 · 45–64 · 65 or over", ok:true, why:"These bands cover every age and don’t overlap, so every person fits only one."},
     {t:"18–30 · 30–45 · 45–65 · 65+", why:"People who are 30, 45 or 65 fit two bands, and anyone under 18 has no option."},
     {t:"Young · Middle-aged · Old", why:"Words like “young” and “old” mean different things to different people."},
     {t:"20–29 · 30–39 · 40–49", why:"Anyone under 20 or over 49 has no option, so the list isn’t exhaustive."}
   ]},
   {id:"t4u8-q12", lesson:"t4u8-l2", level:1, q:"What is acquiescence bias?", options:[
     {t:"A tendency to agree with statements whatever they say", ok:true, why:"Some people tend to agree whatever the statement says. This particularly affects agree–disagree questions, so it’s often better to ask directly."},
     {t:"Giving answers that make you look good to the researcher", why:"When people want to look good, it’s called social desirability bias."},
     {t:"Choosing the first option in a list", why:"When people choose the first option in a list, it’s called a primacy effect."},
     {t:"Forgetting when events happened", why:"When people forget when something happened, it’s a recall problem, such as telescoping."}
   ]},
   {id:"t4u8-q13", lesson:"t4u8-l2", level:2, q:"What is wrong with “Do you disagree that the library should not close on Mondays?”", options:[
     {t:"It’s a double negative, so many will answer the opposite of what they mean", ok:true, why:"“Disagree” together with “should not close” makes the question hard to follow. Ask directly: “Should the library open on Mondays?”"},
     {t:"It’s double-barreled", why:"The question asks about only one thing, closing on Mondays. The problem is the double negative."},
     {t:"It uses loaded words", why:"There are no emotionally charged words here. The problem is the logic of the sentence."},
     {t:"Nothing; it’s a clear, polite question that anyone can answer quickly and easily", why:"Many people get confused by a double negative, so it’s a well-known source of errors."}
   ]},
   {id:"t4u8-q14", lesson:"t4u8-l2", level:3, q:"Priya’s survey asks, “Over the past year, how many hours did you spend reading to your children?” Answers range wildly. What is the best fix?", options:[
     {t:"Ask about a short recent period, such as the past 7 days", ok:true, why:"With a short, recent period, people guess less, and there’s less telescoping. Priya can also let them answer in days or minutes per day, so they don’t have to do sums in their heads."},
     {t:"Make the question required", why:"Nobody can remember this for a whole year, even if you require an answer. People would just have to guess."},
     {t:"Add “Don’t you think reading is important?” before it", why:"This sentence makes the question leading, and people feel more pressure to look good."},
     {t:"Ask about the past five years instead, to get more data from each person", why:"It’s even harder to remember five years than one."}
   ]},
   {id:"t4u8-q15", lesson:"t4u8-l2", level:2, q:"According to Krosnick and Presser’s review, what does offering “Don’t know” on opinion questions usually do?", options:[
     {t:"It doesn’t reliably improve quality, and some use it to avoid thinking", ok:true, why:"Some people choose “Don’t know” even when they have a view, and many of them give meaningful answers when they’re encouraged. The review found no consistent gain in reliability or validity."},
     {t:"It always makes the data more accurate, because people no longer have to guess", why:"The evidence doesn’t show that the data consistently gets better."},
     {t:"It is legally required in all surveys", why:"There’s no general law about this. You can decide it yourself when you design the survey."},
     {t:"It removes all social desirability bias", why:"People may still want to look good, even when they can choose “Don’t know”."}
   ]},
   {id:"t4u8-q16", lesson:"t4u8-l2", level:1, q:"In a cognitive interview, what is a “probe”?", options:[
     {t:"A neutral follow-up question about how the person understood a question", ok:true, why:"For example, you could ask, “What does ‘household’ mean to you here?”"},
     {t:"A trick question to catch people lying", why:"With a probe, you want to understand how people read the question. You aren’t trying to catch them."},
     {t:"A reminder email sent to the people who haven’t yet responded to the survey", why:"This email is a reminder. You send it while the survey is running, not when you test the questions."},
     {t:"A device that records the interview", why:"A probe is a question, not a piece of equipment."}
   ]},
   {id:"t4u8-q17", lesson:"t4u8-l2", level:3, q:"After piloting, Tomás rewrote three questions. Should he include the pilot participants’ answers in his final results?", options:[
     {t:"Not for the changed questions, because they answered different versions", ok:true, why:"If the questions changed, you normally don’t combine the pilot data with the final data."},
     {t:"Yes, always: more data is better", why:"More data doesn’t help if people answered different questions. The results get harder to understand."},
     {t:"Yes, but only for the people who agreed with the final wording of the questions", why:"Even if people like the new wording, they answered the old questions, so you can’t compare their answers."},
     {t:"Yes, as long as he doubles their weight", why:"These people answered a different question, and weighting can’t fix that."}
   ]},
   {id:"t4u8-q18", lesson:"t4u8-l2", level:2, q:"Which wording best reduces social desirability bias when asking about recycling?", options:[
     {t:"“Many find recycling hard. Last week, did you recycle all, most, some or none of your waste?”", ok:true, why:"With this face-saving wording and several options, it’s easier to give a less “virtuous” answer."},
     {t:"“As a responsible resident, you recycle, don’t you?”", why:"This question is leading and loaded, so it’s very hard to say “no”."},
     {t:"“Do you fail to recycle?”", why:"“Fail” sounds like a judgment, and it pushes people away from the honest answer."},
     {t:"“Recycling saves the planet and protects our children’s future. Do you recycle everything you can?”", why:"The question starts by telling people what is good, so they feel more pressure to say yes."}
   ]},
   /* Lesson 3 */
   {id:"t4u8-q19", lesson:"t4u8-l3", level:1, q:"Strictly speaking, what is a Likert scale?", options:[
     {t:"A set of rating items about one idea, combined into a single score", ok:true, why:"With Likert’s method from 1932, you add up the responses to several statements."},
     {t:"Any single question with five options", why:"A single rating question is a Likert-type item, not a scale."},
     {t:"An open question about attitudes", why:"Likert items are closed questions, with fixed options in a certain order."},
     {t:"A single rating scale that must always have exactly seven labeled points", why:"A Likert scale can have different numbers of points. Likert’s own example used five."}
   ]},
   {id:"t4u8-q20", lesson:"t4u8-l3", level:2, q:"On a 1–7 scale, a respondent answers 3 to a reverse-worded item. What is the reversed score?", options:[
     {t:"5", ok:true, why:"Add 1 to the number of points and take away the answer: (7 + 1) − 3 = 5."},
     {t:"3", why:"You left the item as it was. It still has to be reversed."},
     {t:"4", why:"4 is the midpoint, and only a 4 stays in the middle when you reverse it. A 3 becomes a 5."},
     {t:"6", why:"You calculated 9 − 3, so you added 2 to the number of points instead of 1. The rule is (k + 1) − answer = 8 − 3 = 5."}
   ]},
   {id:"t4u8-q21", lesson:"t4u8-l3", level:2, q:"Why are answers to a single five-point rating item usually called ordinal?", options:[
     {t:"The options are ordered, but the gaps between them aren’t known to be equal", ok:true, why:"“Agree” is more than “Neither”, but we can’t say that all the steps are the same size."},
     {t:"Because they are numbers, so they are measurements just like height or weight", why:"The numbers are only labels for categories with an order. Nobody measured anything, as you do with height or weight."},
     {t:"Because they have no order at all", why:"Data without any order is called nominal."},
     {t:"Because the answers are always normally distributed", why:"“Ordinal” tells you what type of scale you have, not how the answers are distributed."}
   ]},
   {id:"t4u8-q22", lesson:"t4u8-l3", level:1, q:"What did Krosnick and Presser’s review find about labeling scale points?", options:[
     {t:"Labeling every point with words tends to give more reliable answers", ok:true, why:"People have to guess less about the numbers in the middle, so this works better than labeling only the ends."},
     {t:"Only numbers should ever be used", why:"A scale with only numbers is harder to understand."},
     {t:"Labels make no difference", why:"The evidence shows that labels do matter for reliability."},
     {t:"Only the midpoint should be labeled, so people aren’t led by the words", why:"If only the midpoint has a label, most of the points stay unclear."}
   ]},
   {id:"t4u8-q23", lesson:"t4u8-l3", level:2, q:"Where should a “Don’t know” option go on a five-point agreement scale?", options:[
     {t:"Separate from the scale, after the last point", ok:true, why:"When “Don’t know” stands apart, people don’t read it as a neutral rating."},
     {t:"In the middle, as point 3", why:"In the middle, “no idea” would be mixed up with a neutral view that someone has thought about."},
     {t:"At the start, as point 1", why:"At the start, “Don’t know” would look like the strongest disagreement."},
     {t:"Instead of “Strongly agree”", why:"You’d take away a real answer, and the scale would get confusing."}
   ]},
   {id:"t4u8-q24", lesson:"t4u8-l3", level:3, q:"Two departments both have a mean of 3.0 on a five-point item. In Department A, almost everyone chose 3. In Department B, half chose 1 and half chose 5. What should the report do?", options:[
     {t:"Show each department’s full distribution, not just the mean", ok:true, why:"The two means are the same, but one department is united and the other is split. If you report only the mean, nobody sees this. For ordinal ratings, show the whole distribution."},
     {t:"Report that the departments are identical", why:"The two departments are very different. One is neutral, and the other is polarized."},
     {t:"Report only the medians, which will show the difference clearly", why:"Both medians are 3 as well, so readers still wouldn’t see the split."},
     {t:"Drop Department B as an outlier", why:"When people are split into two camps, that’s a real finding and not an error."}
   ]},
   {id:"t4u8-q25", lesson:"t4u8-l3", level:2, q:"What does the evidence say about removing the neutral midpoint from a rating scale?", options:[
     {t:"It pushes neutral people to one side, which can reduce accuracy", ok:true, why:"Krosnick and Presser report this. They also cite studies which found that midpoints improved reliability and validity."},
     {t:"It always improves data quality", why:"The evidence doesn’t support this, and many studies favor a midpoint."},
     {t:"It has no effect at all", why:"Without a midpoint, neutral people have to put their answer somewhere else."},
     {t:"It is required by Likert’s original 1932 method, so it always improves accuracy", why:"Likert’s original categories had an “undecided” option in the middle."}
   ]},
   {id:"t4u8-q26", lesson:"t4u8-l3", level:1, q:"Rensis Likert’s 1932 monograph was titled…", options:[
     {t:"A Technique for the Measurement of Attitudes", ok:true, why:"Likert published it in 1932 in Archives of Psychology, No. 140."},
     {t:"The Psychology of Survey Response", why:"Tourangeau, Rips and Rasinski wrote this book, and it came out in 2000."},
     {t:"Standard Definitions", why:"This is AAPOR’s publication on response rates."},
     {t:"Social Science Research", why:"This is the title of Bhattacherjee’s textbook."}
   ]},
   {id:"t4u8-q27", lesson:"t4u8-l3", level:3, q:"Hana wants to measure how confident nurses feel using a new records system. She could adopt a published, tested scale or write her own items. Which consideration is most important?", options:[
     {t:"A tested scale has evidence behind it, but she must check its license and fit", ok:true, why:"There’s evidence that a tested scale is reliable and valid, and Hana can compare her results with other studies. But some scales need permission or payment, and they don’t suit every context."},
     {t:"Writing her own is always better because it’s new", why:"Nobody has tested new items for reliability and validity yet, and Hana couldn’t compare her results with other studies."},
     {t:"Published scales are free to use in every case", why:"Some scales are under copyright, so you need permission or have to pay."},
     {t:"The number of items doesn’t matter, so a single item she writes herself is enough", why:"Confidence is a broad idea, and one item is less reliable for that. This is why scales use several items."}
   ]},
   /* Lesson 4 */
   {id:"t4u8-q28", lesson:"t4u8-l4", level:1, q:"What is a sampling frame?", options:[
     {t:"The list or source a sample is actually drawn from", ok:true, why:"A membership register or an address list can be a sampling frame. Ideally, it matches the population."},
     {t:"The final group of people who answered", why:"The people who answered are called the respondents."},
     {t:"The margin of error", why:"The margin of error tells you how uncertain the results are because you asked a sample. It isn’t a list."},
     {t:"The questionnaire’s layout", why:"The layout belongs to the design of the questionnaire, not to sampling."}
   ]},
   {id:"t4u8-q29", lesson:"t4u8-l4", level:2, q:"A random sample of 1,600 gives 50% support. Using 1.96 × √(p(1 − p) ÷ n), what is the margin of error?", options:[
     {t:"About ±2.5 percentage points", ok:true, why:"1.96 × √(0.25 ÷ 1,600) = 1.96 × 0.0125 = 0.0245, which is about 2.5 points."},
     {t:"About ±5 percentage points", why:"You’d get ±5 points with about 400 people. Four times as many people make the margin half as big."},
     {t:"About ±1.25 percentage points", why:"1.25 points is the standard error. You still have to multiply it by 1.96."},
     {t:"About ±0.6 percentage points", why:"±0.6 points is too small. Check your square root step."}
   ]},
   {id:"t4u8-q30", lesson:"t4u8-l4", level:1, q:"What does the margin of error NOT include?", options:[
     {t:"Errors from frame gaps, nonresponse and poorly worded questions", ok:true, why:"The margin of error covers only sampling error in a probability sample. If people are missing from the frame, don’t respond or get badly worded questions, there’s more error on top of it."},
     {t:"Chance differences between a random sample and the whole population", why:"The margin of error does include these chance differences."},
     {t:"The effect of sample size", why:"The sample size is part of the formula, so the margin does include its effect."},
     {t:"The 95% confidence level", why:"The confidence level is already in the formula, because the 1.96 comes from it."}
   ]},
   {id:"t4u8-q31", lesson:"t4u8-l4", level:2, q:"What happened in the 1936 Literary Digest poll?", options:[
     {t:"About 2.4 million replies predicted Landon would win, but Roosevelt won in a landslide", ok:true, why:"The list leaned toward wealthier people, and Landon’s supporters were more likely to reply. Even a huge sample couldn’t fix these two problems."},
     {t:"A small sample of 1,000 correctly predicted Landon’s victory", why:"Landon lost the election, and the Digest’s poll was enormous, not small."},
     {t:"The poll was accurate to within 1 point", why:"The Digest’s prediction was badly wrong."},
     {t:"It was the first poll to use random sampling", why:"The Digest used lists of telephone and car owners, not random sampling."}
   ]},
   {id:"t4u8-q32", lesson:"t4u8-l4", level:3, q:"A council posts a survey link on its social media page and gets 3,000 responses. A report adds “margin of error ±1.8 points”. What’s the problem?", options:[
     {t:"The sample is self-selected, so the margin-of-error formula doesn’t apply", ok:true, why:"The formula assumes a probability sample. Volunteers from a social media page may differ systematically from the residents, so the real error could be much larger."},
     {t:"The margin should be ±0.5 points instead, because 3,000 is a very large sample", why:"These people chose to take part themselves, so the formula doesn’t apply. A new calculation doesn’t change that."},
     {t:"Nothing: any sample over 1,000 is accurate", why:"Even a large sample can’t fix the problem of who chose to respond. The Literary Digest had 2.4 million replies."},
     {t:"Margins of error are only for phone surveys", why:"You can use a margin of error for a probability sample in any mode."}
   ]},
   {id:"t4u8-q33", lesson:"t4u8-l4", level:2, q:"A survey invites 1,000 people; 50 turn out to be ineligible; 380 complete it. What is the response rate among eligible people?", options:[
     {t:"40%", ok:true, why:"Only 1,000 − 50 = 950 people were eligible. 380 ÷ 950 = 0.40, or 40%."},
     {t:"38%", why:"You divided by all 1,000 people, but 50 of them weren’t eligible."},
     {t:"43%", why:"You added the ineligible people to the ones who completed the survey (430 ÷ 1,000)."},
     {t:"60%", why:"60% is the share of eligible people who didn’t respond."}
   ]},
   {id:"t4u8-q34", lesson:"t4u8-l4", level:1, q:"To halve the margin of error of a simple random sample, you need to…", options:[
     {t:"Quadruple the sample size", ok:true, why:"The margin gets smaller with the square root of n, so 4 × n gives ½ the margin."},
     {t:"Double the sample size", why:"If you double n, the margin gets only about 29% smaller."},
     {t:"Halve the sample size", why:"With a smaller sample, the margin gets bigger."},
     {t:"Double the population size", why:"The size of the population hardly affects the margin, unless the sample is a large share of it."}
   ]},
   {id:"t4u8-q35", lesson:"t4u8-l4", level:2, q:"In a poll with ±3 points on each figure, Candidate A has 48% and Candidate B 45%. Which statement is best?", options:[
     {t:"The lead isn’t clearly outside sampling error; the margin for the gap is larger", ok:true, why:"The margin for the difference between two figures in the same poll can be up to about double the margin of each figure."},
     {t:"A is definitely ahead, because 48 is more than 45 and the sample was chosen at random", why:"A gap of this size could come from sampling error alone."},
     {t:"The candidates are certainly tied", why:"The poll doesn’t show a tie either. It just can’t clearly separate the two candidates."},
     {t:"The margin for the lead is ±1.5 points", why:"The margin for a difference is larger than the margin for each figure, not smaller."}
   ]},
   {id:"t4u8-q36", lesson:"t4u8-l4", level:3, q:"A school survey of parents has a 30% response rate. Respondents’ children have much higher attendance than the school average. What does this suggest?", options:[
     {t:"Possible nonresponse bias: engaged families may be over-represented", ok:true, why:"The families who answered seem to be more engaged, so the results may look better than reality. You check for nonresponse bias like this: compare the respondents with a figure that you know, such as attendance."},
     {t:"The survey is definitely accurate because the response rate is above 25%", why:"No response rate guarantees accuracy, and the gap in attendance is a warning sign."},
     {t:"Attendance has nothing to do with the survey", why:"Families who are engaged with the school probably also see it differently."},
     {t:"Low-attendance families must have answered dishonestly", why:"Nobody has to be dishonest for this. Think about who responded and who didn’t."}
   ]},
   /* Lesson 5 */
   {id:"t4u8-q37", lesson:"t4u8-l5", level:1, q:"What is a valid percentage?", options:[
     {t:"A percentage calculated only from people who answered that question", ok:true, why:"A valid percentage leaves out the people who skipped the question. Always say which denominator you used."},
     {t:"A percentage that has been checked and approved by a trained statistician", why:"“Valid” tells you which people are in the denominator. It doesn’t mean that somebody checked the number."},
     {t:"A percentage of everyone in the population", why:"A survey percentage is about the respondents, not the whole population."},
     {t:"A percentage rounded to a whole number", why:"A valid percentage has nothing to do with rounding."}
   ]},
   {id:"t4u8-q38", lesson:"t4u8-l5", level:2, q:"Ten respondents report commute times (minutes): 10, 12, 15, 15, 15, 18, 20, 22, 25, 90. Which statement is correct?", options:[
     {t:"The median is 16.5 minutes, and the mean (24.2) is pulled up by the 90", ok:true, why:"The two middle values are 15 and 18, so the median is 16.5. The sum is 242, so the mean is 24.2."},
     {t:"The mean and median are both 15", why:"15 is the mode. The median is 16.5, and the mean is 24.2."},
     {t:"The median is 24.2", why:"24.2 is the mean, not the middle value."},
     {t:"The mode is 90", why:"90 appears only once, but 15 appears three times."}
   ]},
   {id:"t4u8-q39", lesson:"t4u8-l5", level:1, q:"What does the standard deviation describe?", options:[
     {t:"How spread out values are around the mean", ok:true, why:"With a small SD, the values are close to the mean. With a large SD, they’re spread out."},
     {t:"The most common value", why:"The most common value is the mode."},
     {t:"The middle value", why:"The middle value is the median."},
     {t:"The number of people who answered", why:"The number of people who answered is the sample size, n. It doesn’t tell you about the spread."}
   ]},
   {id:"t4u8-q40", lesson:"t4u8-l5", level:3, q:"In a cross-tab, 60 of 150 rural respondents and 90 of 450 urban respondents use a mobile clinic. Which comparison is correct?", options:[
     {t:"40% rural versus 20% urban: a gap of 20 percentage points", ok:true, why:"These are row percentages, so you can compare the two groups fairly: 60 ÷ 150 = 40% and 90 ÷ 450 = 20%."},
     {t:"Urban respondents use it more, because 90 is more than 60", why:"There are three times as many urban respondents, and the raw counts ignore this."},
     {t:"60% of clinic users are urban, so urban people are more likely to use it", why:"60% of the users are urban (90 of 150), but only because the urban group is bigger. A column percentage can’t tell you which group is more likely to use the clinic."},
     {t:"Rural respondents are 20% more likely to use it", why:"The gap is 20 percentage points. In relative terms, 40% is double 20%."}
   ]},
   {id:"t4u8-q41", lesson:"t4u8-l5", level:2, q:"Why might percentages for a “check all that apply” question add up to 150%?", options:[
     {t:"Each person could choose more than one option", ok:true, why:"People can choose several options, so the percentages aren’t parts of one whole. A total like this is normal, but say so in the report."},
     {t:"There must be a calculation error", why:"When people can give several answers, a total above 100% is normal and not a mistake."},
     {t:"Some respondents were counted twice by the survey tool", why:"The tool counts each person once for every option they chose, and it’s supposed to do that."},
     {t:"Percentages always add up to more than 100% in surveys", why:"In single-choice questions, the percentages add up to 100% (apart from rounding)."}
   ]},
   {id:"t4u8-q42", lesson:"t4u8-l5", level:2, q:"Which spreadsheet function gives the sample standard deviation (dividing by n − 1) in Excel?", options:[
     {t:"STDEV.S", ok:true, why:"Microsoft says that STDEV.S estimates the standard deviation from a sample, using the n − 1 method."},
     {t:"STDEV.P", why:"STDEV.P treats the data as the whole population, so it divides by n."},
     {t:"MEDIAN", why:"MEDIAN finds the middle value. It doesn’t tell you about the spread."},
     {t:"COUNTIF", why:"COUNTIF counts the cells that meet a condition."}
   ]},
   {id:"t4u8-q43", lesson:"t4u8-l5", level:1, q:"Which “average” makes sense for respondents’ favorite season?", options:[
     {t:"The mode", ok:true, why:"Seasons are categories and don’t go from low to high, so only the most common answer makes sense."},
     {t:"The mean", why:"Seasons aren’t numbers, so you can’t calculate an average."},
     {t:"The median", why:"For a median, you need an order from low to high, and seasons don’t have one here."},
     {t:"The standard deviation", why:"The standard deviation measures how spread out numbers are, and seasons aren’t numbers."}
   ]},
   {id:"t4u8-q44", lesson:"t4u8-l5", level:3, q:"A press release says: “Support for the new bus route jumped from 48% to 51%!” Each figure comes from a random sample with a ±4-point margin of error. What is the most honest description?", options:[
     {t:"No clear evidence of change: 3 points is within the margins of error", ok:true, why:"A change that’s smaller than the margin of error isn’t clear evidence of a real change."},
     {t:"Support jumped by 3 percentage points, so the route is now more popular", why:"“Jumped” says too much. Sampling error alone could produce this change."},
     {t:"A majority now supports the route", why:"51% ± 4 also includes values below 50%, so you can’t be sure that there’s a majority."},
     {t:"Support rose by 6.25%", why:"6.25% is the relative change (3 ÷ 48), and it still ignores the margin of error."}
   ]},
   {id:"t4u8-q45", lesson:"t4u8-l5", level:2, q:"Which item should always appear next to a survey percentage in a report?", options:[
     {t:"The number of people it is based on (n)", ok:true, why:"Without n, readers can’t tell whether 75% means 3 of 4 people or 750 of 1,000."},
     {t:"The name of the survey tool", why:"The name of the tool is useful in a methods section, but readers don’t need it next to each figure."},
     {t:"The researcher’s own opinion of the result", why:"Save the interpretation for the discussion. It doesn’t belong next to every figure."},
     {t:"A chart with a cut-off axis", why:"A cut-off axis can make differences look bigger than they are, and nobody requires one."}
   ]}
  ]
});
