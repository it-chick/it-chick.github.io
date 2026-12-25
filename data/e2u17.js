/* Social Science Primers · Political Science primer, Unit 1 (display Unit 20) · What politics is: power, authority and legitimacy (Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u17", track:"e2", n:20, title:"What politics is: power, authority and legitimacy", icon:"🏛️",
  blurb:"Twelve lessons that open the Political Science primer. Learn what political science studies and what politics is. Then meet power and its three faces, Weber’s three kinds of authority, and legitimacy. Ask why states exist, with Hobbes, Locke, Rousseau and their critics, and why groups struggle to act together. Compare the main ideologies and the left–right scale, three theories of justice, and how political scientists know what they claim.",
  goals:[
    "Explain what political science studies, name its subfields and use classic definitions of politics, such as Lasswell’s “who gets what, when, how”",
    "Tell power, authority and legitimacy apart. Use the three faces of power and Weber’s three types of authority to analyze real situations",
    "Explain why states exist through social contract theories (Hobbes, Locke, Rousseau) and their main critics. Explain collective action problems and how groups solve them",
    "Describe the main ideologies fairly, each with its best case and main criticisms. Explain the limits of the left–right scale",
    "Compare Rawls’s, Nozick’s and Sen’s ideas of justice. Tell empirical from normative questions, and describe how political scientists test claims"
  ],
  read:[
    {book:"ospol", where:"Chapter 1 “What Is Politics and What Is Political Science?” (sections 1.1–1.6), Chapter 2, section 2.1 “What Goals Should We Seek in Politics?”, Chapter 3 “Political Ideology” (sections 3.2–3.7), Chapter 6, sections 6.3–6.5 on collective action, and Chapter 13, section 13.1 “Contemporary Government Regimes: Power, Legitimacy, and Authority”", note:"The free OpenStax textbook. Read each section after the matching lesson. Its examples are mostly from the United States; the lessons add examples from other regions."},
    {book:"soc", where:"Chapter 17 “Government and Politics”", note:"The sociology view of power, authority and forms of government, already used in Unit 4 of the Social Science Primers."}
  ],
  lessons:[
  /* ===================== LESSON 1 · What political science studies ===================== */
  {id:"e2u17-l1", title:"What political science studies", minutes:80,
   hook:{q:"People have written about rulers, laws and power for thousands of years. When was the American Political Science Association, one of the first professional bodies for the subject, founded?", options:["1776","1851","1903","1968"], answer:2, reveal:"**1903.** Political science as a university subject with its own journals and associations is young. The International Political Science Association followed in 1949. But the questions are very old. Thinkers in China, India, Greece and North Africa wrote about power and good rule long before. This lesson shows what the modern field studies and how this primer is organized."},
   goals:[
     "Say what political science studies, using the idea of shared decisions",
     "Name the main subfields of political science and the kind of question each one asks",
     "Look at one event through several subfields",
     "Say what Units 20–23 cover, and how they link to the other primers in this track"
   ],
   learn:[
    {h:"Politics is all around you", body:[
      {lead:"Think about the last week of your life."},
      "Maybe the price of a bus ticket went up. Maybe a school changed its uniform rules, or your building’s residents argued about a new rule for bicycles. Maybe a farming village decided how to share water in a dry month. Each of these is a **shared decision**: one choice that applies to many people, who don’t all want the same thing.",
      "**Political science** studies how such decisions are made, who makes them, and what follows from them. It does this in a systematic way. “Systematic” means careful and organized. Researchers collect evidence, compare cases and test their ideas. They don’t rely on a gut feeling.",
      "Most political scientists focus on governments: parliaments, presidents, courts, ministries, city councils and the people who try to influence them. But the same questions appear in families, companies, clubs and villages. Who decides? Who gets what? Why do people accept the result, or refuse it?",
      {ex:"Suppose a city council votes to raise bus fares from 2.00 to 2.50 (in the local currency).\n**Who** decided? The council, after a proposal from the transport department.\n**Who gains and who pays?** Riders pay more. The budget for road repairs grows.\n**Why** did they decide this way? Costs rose, and a majority of council members agreed.\n**What happens next?** Some riders complain, a group collects signatures, and a newspaper writes about it.\nEvery one of these questions is a political science question.", label:"Example: one small decision"},
      {key:"Political science studies how groups of people make shared decisions, especially through government, and why others accept or resist them."}
    ]},
    {h:"An old question, a young discipline", body:[
      "People have written about power and good rule for a very long time. In China, Confucius taught that rulers should lead by moral example. In India, the *Arthashastra*, a book on statecraft linked to the adviser Kautilya, gave detailed advice on running a kingdom. In ancient Greece, Plato and Aristotle asked which kind of government is best. In North Africa in the 1300s, Ibn Khaldun studied how dynasties rise and fall. Later, Niccolò Machiavelli in Italy wrote *The Prince* about how rulers gain and keep power.",
      "As a separate subject in universities, political science is much younger. It grew in the late 1800s and early 1900s, first in Europe and the United States. The American Political Science Association began in 1903. The **International Political Science Association** (IPSA) began in 1949, with help from UNESCO, the UN body for education, science and culture. Today most countries have their own university departments. Many also have a national group for the subject.",
      "The name varies. Some universities say “politics”, others “government”, “political studies” or “political science”. They all mean the same broad field.",
      {tip:"The word *politics* comes from the Greek *polis*, a city-state. For the ancient Greeks, politics was the business of the whole community."}
    ]},
    {h:"The main subfields", body:[
      "The field is large, so it is divided into **subfields**. A subfield is a smaller area with its own questions and methods. Different countries divide it slightly differently, but five subfields appear almost everywhere.",
      {fig:'<svg viewBox="0 0 340 344"><rect class="d-panel" x="10" y="8" width="320" height="48" rx="8" stroke-width="2"/><text x="170" y="29" text-anchor="middle">Political science</text><text class="s" x="170" y="46" text-anchor="middle">the systematic study of politics</text><path class="d-ink" d="M24 56 L24 316" stroke-width="2" fill="none"/><path class="d-ink" d="M24 92 L36 92 M24 148 L36 148 M24 204 L36 204 M24 260 L36 260 M24 316 L36 316" stroke-width="2"/><rect class="d-lup" x="36" y="70" width="294" height="44" rx="8" stroke-width="2"/><text x="48" y="89">Political theory</text><text class="s" x="48" y="106">What is power? What is a just society?</text><rect class="d-sage" x="36" y="126" width="294" height="44" rx="8" stroke-width="2"/><text x="48" y="145">Comparative politics</text><text class="s" x="48" y="162">Why do countries’ systems differ?</text><rect class="d-gold" x="36" y="182" width="294" height="44" rx="8" stroke-width="2"/><text x="48" y="201">International relations</text><text class="s" x="48" y="218">How do states deal across borders?</text><rect class="d-rose" x="36" y="238" width="294" height="44" rx="8" stroke-width="2"/><text x="48" y="257">Public policy and administration</text><text class="s" x="48" y="274">How are decisions made and carried out?</text><rect class="d-soft" x="36" y="294" width="294" height="44" rx="8" stroke-width="2"/><text x="48" y="313">Political methodology</text><text class="s" x="48" y="330">How do we know? Data and methods</text></svg>', alt:"A box at the top labeled political science, the systematic study of politics. A line runs down the left side to five boxes. Political theory: what is power, what is a just society. Comparative politics: why do countries’ systems differ. International relations: how do states deal across borders. Public policy and administration: how are decisions made and carried out. Political methodology: how do we know, data and methods.", cap:"Five subfields found in most political science departments. Many countries also teach their own country’s politics as a separate subfield."},
      {table:[["Subfield","What it studies","A typical question"],["Political theory","Ideas about power, freedom, equality and justice","Why should anyone obey the law?"],["Comparative politics","Political systems inside different countries, compared","Why do some countries have many parties and others few?"],["International relations","Relations between states and other actors across borders","Why do states cooperate on some problems and not others?"],["Public policy and administration","How governments choose, run and evaluate programs","Did a new school-meal program raise attendance?"],["Political methodology","The tools for collecting and analyzing evidence","How can we measure trust in government fairly?"]]},
      "You have already met one subfield in this track. {{international-relations-field|International relations}} was the subject of Units 24–27 of the Social Science Primers. Political theory and comparative politics are at the center of this primer.",
      "Many countries also teach their own country’s politics as a subfield. In the United States it is called “American politics”. In other places it may be “Indian politics” or “African politics”. It uses the same tools, applied to one place."
    ]},
    {h:"One event, five subfields", body:[
      "The subfields are not separate boxes. They are different questions about the same world. Here is one event seen through each of them.",
      {ex:"**The event:** a country passes a law that makes voting compulsory, with a small fine for people who don’t vote.\n\n1. **Political theory:** Is it fair to fine people for not voting? Is voting a right, a duty, or both?\n2. **Comparative politics:** Which other countries have compulsory voting, and how is their turnout different from similar countries without it?\n3. **International relations:** Did international election observers or neighboring countries influence the decision? (Probably only a little, which is also a finding.)\n4. **Public policy:** How will the fines be collected? Did turnout really rise after the law? What did it cost?\n5. **Methodology:** How can we tell whether the law caused any change in turnout, and not something else that happened in the same year?", label:"Example: compulsory voting through five subfields"},
      "Notice that the questions mix two kinds. Some ask **what is** (did turnout rise?). Others ask **what should be** (is it fair to fine people?). Lesson 12 returns to this difference, because it shapes how political scientists work.",
      {warn:"A subfield is not a political position. Studying compulsory voting does not mean supporting or opposing it. Political scientists try to describe and explain first, and to keep their own preferences separate."}
    ]},
    {h:"What this primer covers", body:[
      "This is the sixth primer in the Social Science Primers track, after Sociology (Units 1–4), Psychology (Units 5–7), Geography (Units 8–11), History (Units 12–15) and Economics (Units 16–19). The International Relations primer (Units 24–27) comes after it. It has four units.",
      {table:[["Unit","Title","Main questions"],["17 (this unit)","What politics is: power, authority and legitimacy","What is politics? What is power, and when is it accepted? Why do states exist? What are the main ideologies and ideas of justice? How do political scientists know things?"],["18","States, constitutions and systems of government","What do constitutions do? How do parliamentary and presidential systems differ? What makes a regime a democracy or an autocracy?"],["19","Elections, parties and public opinion","How do electoral systems turn votes into seats? What do parties do? How are polls made?"],["20","Rights, courts and the rule of law","What is the rule of law? What kinds of rights are there? What do courts do?"]]},
      "The primer builds on earlier units. Sociology’s {{power-authority|Unit 4}} introduced [[power]], [[authority]] and [[democracy]]. This unit looks at {{the-state|the state}} and {{sovereignty}} from the inside of countries. The International Relations primer, which comes next, follows the same ideas between countries.",
      {key:"This primer does not tell you what to think about any party, leader or ideology. It gives you the tools to understand political arguments and to judge evidence for yourself."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Political science is about predicting elections.","Elections are one topic among many. The field also studies ideas, laws, courts, programs and relations between countries."],["Political scientists tell you which side is right.","They describe, explain and compare. Political theorists argue about values, but they show their reasons openly so others can test them."],["Politics only happens in government.","Shared decisions happen in families, firms and clubs too. Political science focuses on government but borrows ideas from everywhere."],["The study of politics began in Europe.","The modern subject grew in Europe and North America. But people in many places wrote about power and rule long ago."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["political-science","political-theory","public-policy"]}
    ]}
   ],
   try:[
    {id:"e2u17-l1-x1", after:1, type:"mcq", q:"Which statement about the history of political science is accurate?", options:[
      {t:"People wrote about power long ago in many places; the university subject is newer.", ok:true, why:"Confucius, Kautilya, Aristotle and Ibn Khaldun wrote about rule long ago. Departments and associations came in the late 1800s and 1900s (APSA 1903, IPSA 1949)."},
      {t:"Political science began in 1903, when people first started to think about government.", why:"The American association was founded in 1903. People thought and wrote about government thousands of years earlier."},
      {t:"Only European thinkers wrote about politics before the 1900s.", why:"Thinkers in China, India and North Africa also wrote about power and good rule."},
      {t:"The International Political Science Association created the subject in 1949.", why:"IPSA, set up in 1949, joined groups that already existed. Many universities taught the subject before then."}]},
    {id:"e2u17-l1-x2", after:2, type:"sort", q:"Which subfield mainly asks each question?", buckets:["Political theory","Comparative politics","International relations","Public policy"], items:[
      {t:"Is it ever right to break an unjust law?", b:0, why:"This question asks what should be, and people argue about it with reasons. That’s political theory."},
      {t:"Why do some countries hold elections every four years and others every five?", b:1, why:"This question compares the political systems inside different countries, so it belongs to comparative politics."},
      {t:"Why did two neighboring states sign a treaty on shared rivers?", b:2, why:"This question is about relations between states across borders, so it belongs to international relations."},
      {t:"Did a free bus pass for students change how many students go to school?", b:3, why:"This question evaluates a government program and its results, so it belongs to public policy."},
      {t:"What do we owe to people who will be born after us?", b:0, why:"This question is about duties and justice, so it belongs to political theory."},
      {t:"Why do coalition governments last longer in some countries than in others?", b:1, why:"This question compares how governments work inside different countries, so it belongs to comparative politics."}]},
    {id:"e2u17-l1-x3", after:2, type:"match", q:"Match each subfield to the kind of work its researchers typically do.", pairs:[
      ["Political methodology","Designing a fair way to measure trust in government","Researchers in methodology build and test the tools that the other subfields use."],
      ["Political theory","Comparing two thinkers’ arguments about freedom","Theorists work with ideas and with arguments about values."],
      ["Comparative politics","Collecting data on parliaments in 40 countries","Researchers in comparative politics compare countries with each other."],
      ["Public policy and administration","Studying how a ministry runs a vaccination program","This subfield looks at how programs are chosen and carried out."]]},
    {id:"e2u17-l1-x4", after:3, type:"mcq", q:"A researcher studies whether a new law that made voting compulsory caused turnout to rise. Which question belongs to **methodology** rather than to public policy?", options:[
      {t:"How can we separate the effect of the law from other things that happened in the same year?", ok:true, why:"Methodology is about how we know things. Here, it helps you tell a cause from a coincidence."},
      {t:"How much did collecting the fines cost the government?", why:"This is a public policy question, because it’s about what the program costs."},
      {t:"Is it fair to fine people who don’t vote?", why:"This is a normative question, so it belongs to political theory."},
      {t:"Which other countries have compulsory voting?", why:"This is a comparative politics question, though methodology helps you answer it well."}]},
    {id:"e2u17-l1-x5", after:4, type:"mcq", q:"Lucía reads that a political science professor studies a party that Lucía strongly disagrees with. Her friend says, “So the professor must support that party.” What is the best reply?", options:[
      {t:"Not necessarily. Studying a party is not the same as supporting it.", ok:true, why:"Political scientists study parties of every kind. What they research doesn’t tell you their own political position."},
      {t:"Yes. People only study the parties they agree with.", why:"Researchers study parties, movements and ideas that they disagree with all the time. They can understand something without approving of it."},
      {t:"No. The professor must oppose the party, or they would not study it.", why:"This is the same mistake in the other direction. The topic doesn’t tell you what the researcher thinks."},
      {t:"It depends on which subfield the professor works in.", why:"In every subfield, researchers can study something without supporting it."}]},
    {id:"e2u17-l1-x6", after:4, type:"explain", q:"A friend says, “Political science is just people arguing about their opinions.” Using the lesson, explain what political science studies and how it tries to be more than opinion.", size:"3–5 sentences", model:"Political science is the systematic study of how shared decisions are made, especially through government, who makes them and what follows. It asks questions like who gets what and why people accept a decision. Political scientists collect evidence, compare cases and test their ideas, so others can check their work. Even political theorists, who argue about values, show their reasons openly. Studying a party or an ideology does not mean supporting it.", points:["Defines political science as the study of shared decisions or government","Mentions evidence, comparison or testing","Notes that value arguments are made with open reasons","Separates studying something from supporting it"]}
   ],
   apply:{intro:"These tasks help you see politics in your own surroundings. They are private: keep your notes to yourself unless you choose to share them, and you never need to write down your own political views.",
    tasks:[
     {t:"Find three shared decisions in one week", how:["Over a few days, notice decisions that apply to many people at once. Look at home, at work or school, in your town, or in the news.","For each one, note who decided, who gains, who pays, and whether people accepted it.","Choose one and decide which subfield of political science would find it most interesting."], write:"Decision 1… who decided… who gains… who pays… accepted? … Decision 2… Decision 3… Subfield for one of them…"},
     {t:"Look at one news story through two subfields", how:["Choose one political news story from any country.","Write one question that a researcher in comparative politics might ask about it. Then write one that a theorist might ask.","Note which question is about what is and which is about what should be."], write:"Story… comparative question… theory question… which is “what is” and which is “what should be”…"},
     {t:"Find political science where you live", how:["Search for a political science group in your country or region. Many are listed as members on the IPSA website (ipsa.org).","Note its name, when it was founded if the site says, and one topic it lists for its conferences or journal."], write:"Association… founded… one topic…"}
    ],
    proof:"Notes on three shared decisions: who decided, who gains and who pays. Two questions about one news story, each marked with its subfield and as “is” or “should”. If you found one, a political science group near you."},
   read:[{book:"ospol", where:"Chapter 1, sections 1.3 “Political Science: The Systematic Study of Politics” and 1.6 “Individuals, Groups, Institutions, and International Relations”", note:"Read it after this lesson. Section 1.6 gives a tour of the whole textbook, which is organized from individuals up to international politics."}]
  },
  /* ===================== LESSON 2 · What politics is ===================== */
  {id:"e2u17-l2", title:"What politics is: who gets what, when, how", minutes:80,
   hook:{q:"In 1936 the political scientist Harold Lasswell gave a famous five-word definition of politics as the title of a book. Which one?", options:["The art of the possible","Who gets what, when, how","War by other means","The rule of the best"], answer:1, reveal:"**“Who gets what, when, how.”** Lasswell’s book *Politics: Who Gets What, When, How* (1936) said that politics is about how valued things are shared out. “The art of the possible” is a saying often linked to the German leader Otto von Bismarck. “War by other means” turns around Carl von Clausewitz’s idea that war continues politics by other means. This lesson compares several definitions, and shows what each one helps you notice."},
   goals:[
     "Explain Lasswell’s definition of politics and use it to break down a real decision",
     "Compare Easton’s and Crick’s definitions. Explain why politics has both conflict and cooperation",
     "Tell a narrow (arena) view of politics from a broad (process) view, and use each one on examples",
     "Describe a political event by its rules, reality and choices. Tell written rules from rules in practice"
   ],
   learn:[
    {h:"Three meanings of “politics”", body:[
      {lead:"People use the word “politics” in at least three ways."},
      "Sometimes it is an insult. “Stop playing politics” means “stop using tricks to get ahead”. “Office politics” means people competing for favor at work. In this sense, politics sounds selfish and a little dirty.",
      "Sometimes it means **government**: elections, parliaments, ministers and laws. “She went into politics” usually means she ran for office.",
      "Political scientists use a third, wider meaning. **[[politics|Politics]]** is the activity by which a group makes decisions that bind its members, even though the members disagree. In this sense, politics is neither good nor bad. It is how people live together without everyone getting their own way.",
      "The Greek thinker Aristotle called humans “political animals”. He meant that people reach their full potential only by living and deciding together in a community. Not everyone agrees with Aristotle. But his phrase shows that the wide meaning of politics is very old."
    ]},
    {h:"Who gets what, when, how", body:[
      "In 1936 the American political scientist Harold Lasswell published a book called *Politics: Who Gets What, When, How*. The title became one of the best-known definitions of politics. It says that politics is about how valued things are shared out.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-panel" x="95" y="120" width="150" height="56" rx="28" stroke-width="2"/><text x="170" y="144" text-anchor="middle">A shared</text><text x="170" y="162" text-anchor="middle">decision</text><rect class="d-lup" x="8" y="8" width="156" height="92" rx="8" stroke-width="2"/><text x="20" y="32">Who?</text><text class="s" x="20" y="54">people, groups,</text><text class="s" x="20" y="70">parties, officials</text><rect class="d-sage" x="176" y="8" width="156" height="92" rx="8" stroke-width="2"/><text x="188" y="32">Gets what?</text><text class="s" x="188" y="54">money, land, safety,</text><text class="s" x="188" y="70">rights, respect</text><rect class="d-gold" x="8" y="196" width="156" height="92" rx="8" stroke-width="2"/><text x="20" y="220">When?</text><text class="s" x="20" y="242">now or later, first</text><text class="s" x="20" y="258">or last in line</text><rect class="d-rose" x="176" y="196" width="156" height="92" rx="8" stroke-width="2"/><text x="188" y="220">How?</text><text class="s" x="188" y="242">votes, bargaining,</text><text class="s" x="188" y="258">rules, pressure, force</text><path class="d-ink" d="M120 100 L140 120 M220 100 L200 120 M120 196 L140 176 M220 196 L200 176" stroke-width="2"/></svg>', alt:"An oval in the middle labeled a shared decision, linked to four boxes. Who: people, groups, parties, officials. Gets what: money, land, safety, rights, respect. When: now or later, first or last in line. How: votes, bargaining, rules, pressure, force.", cap:"Lasswell’s four questions turn any shared decision into something you can analyze."},
      {ex:"A farming village has one well. In a dry month there is not enough water for everyone.\n**Who?** Farming families, the village council, a family that owns land next to the well.\n**Gets what?** Water for crops, water for animals, water for drinking.\n**When?** Drinking water first each morning; crops on alternate days.\n**How?** The council meets, families argue, the oldest members suggest a schedule, and the council votes on it.\nThe answer to each question shapes who does well and who does badly in the dry month.", label:"Example: a village well"},
      "Lasswell’s definition is broad. It fits a national budget, a company’s pay rules and a village well. Its strength is that it keeps attention on outcomes: who ends up with what. Its weakness is that almost everything can look like politics, so it does not tell you where politics stops."
    ]},
    {h:"Easton and Crick: binding decisions and peaceful compromise", body:[
      "Two other definitions are often quoted. Each adds something.",
      "In *The Political System* (1953), David Easton described politics as “the authoritative allocation of values for a society”. In plain words, politics decides who gets the things people want. And the whole society must follow the decision. Here, “values” means anything people want, such as money, safety or respect. “Authoritative” means that people accept the decision as binding. So Easton’s definition points to government. Governments make the decisions that bind everyone.",
      "In *In Defence of Politics* (1962), the British political theorist Bernard Crick described politics as a way of handling different interests by **discussion and compromise**, instead of by force. For Crick, politics is what happens when a ruler or group allows others a voice and a share. Where one side simply crushes the other, Crick would say politics has stopped.",
      {table:[["Definition","Main idea","What it helps you notice"],["Lasswell (1936)","Who gets what, when, how","Who wins and who loses from a decision"],["Easton (1953)","The authoritative allocation of values for a society","Decisions that everyone must follow, usually made by government"],["Crick (1962)","Settling different interests by discussion and compromise","The difference between politics and pure force"]]},
      {key:"Politics needs two things at once: **disagreement** about what to do, and a **need to decide together**. Without disagreement, there is nothing to settle. Without a shared decision, people could each go their own way."}
    ]},
    {h:"Conflict and cooperation", body:[
      "Politics is often shown as a fight. News stories report who won a vote, who lost an election, who attacked whom. Conflict is real: people want different things, and resources are limited.",
      "But politics is also **cooperation**. People make deals, form coalitions and agree on rules that let them live together. A parliament that passes a budget after long talks has cooperated, even if the debate was angry. A village that agrees on a water schedule has cooperated, even if some families are unhappy.",
      "So political scientists study both sides. They ask why people disagree, and also how they reach decisions they can all live with. Many important institutions, such as courts, elections and parliaments, exist to turn conflict into decisions without violence.",
      {ex:"Two neighborhoods both want a new health clinic, and the city can afford only one.\n**Conflict:** each neighborhood’s residents argue that they need it more.\n**Cooperation:** the council agrees on a rule first. The clinic goes where the most people live more than 5 km from any clinic. Then the council measures the distances.\n**Result:** one neighborhood is disappointed. But both accepted the rule in advance, so the decision is more likely to be accepted.", label:"Example: one clinic, two neighborhoods"}
    ]},
    {h:"Arena or process? Narrow and broad definitions", body:[
      "Where does politics stop? Political scientists give two kinds of answer. Some, such as Adrian Leftwich, describe them as the **arena** view and the **process** view.",
      {table:[["","Arena (narrow) view","Process (broad) view"],["Where politics happens","In government and the public sphere: parliaments, parties, elections, ministries","Anywhere people use power over shared decisions. Examples are families, firms, schools and clubs"],["Example","A parliament debates a tax law","A family decides who does the housework"],["Strength","Clear limits; easy to study","Notices power in everyday life"],["Weakness","Can miss power outside government","Can make everything political"]]},
      "The broad view became important in the women’s movement of the late 1960s and 1970s. The slogan “the personal is political” said that problems at home, such as who does the unpaid work, are shaped by power and by laws. They are also political. Sociology’s {{feminist-theory|feminist theory}} (Unit 1 of the Social Science Primers) comes from the same idea.",
      {ex:"A sports club votes to raise its fees, and some members leave.\n**Arena view:** this is not politics in the strict sense. No government is involved.\n**Process view:** it is politics. Members disagreed about a shared decision, and a vote settled it.\nBoth answers are defensible. What matters is to say which definition you are using.", label:"Example: one case, two definitions"},
      {tip:"This primer mostly uses the arena view, because it studies states, constitutions, elections and courts. But it borrows the process view when power outside government matters."}
    ]},
    {h:"Rules, reality and choices", body:[
      "The OpenStax textbook suggests three things to look at in any political event. Look at the **rules**, the **reality**, and the **choices** people make.",
      {list:["**Rules**: who can decide, and how. Rules can be written down, such as a constitution or a club’s rule book. They can also be informal habits that everyone follows.","**Reality**: the facts of the situation, such as how much money there is, how many people support each side, or a drought.","**Choices**: what the people involved decide to do, given the rules and the reality."]},
      "Written rules and real practice can differ. Political scientists call the written rule **de jure** (“by law”) and the rule in practice **de facto** (“in fact”).",
      {ex:"A country’s constitution says the prime minister chooses ministers freely (the de jure rule). In practice, every prime minister for decades has given the finance ministry to the largest coalition partner (a de facto rule). Someone who knows only the written rule will be surprised when a new prime minister “has to” do the same.", label:"Example: a written rule and a rule in practice"},
      {key:"To understand any political event, ask: What are the rules, written and unwritten? What is the reality? What choices did people make?"}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Politics is just dirty tricks.","That is one everyday meaning. In the wider sense, politics is how a group makes decisions that bind everyone, even when people disagree."],["Politics only means conflict.","Politics is also working together. People make deals and agree on rules, so they can decide without violence."],["There is one correct definition of politics.","Lasswell, Easton and Crick each stress something different. Say which definition you use."],["The written rules tell you how politics works.","Rules in practice (de facto) can differ from written rules (de jure)."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["politics"]}
    ]}
   ],
   try:[
    {id:"e2u17-l2-x1", after:0, type:"mcq", q:"Kenji says, “I’m not interested in politics. I just want my building’s residents to agree on a fair rule for bicycle parking.” In the wide sense used by political scientists, is Kenji involved in politics?", options:[
      {t:"Yes. A group must make a binding decision despite disagreement.", ok:true, why:"In the wide sense, politics is how a group makes decisions that bind its members when they disagree. Kenji’s building is doing that."},
      {t:"No. Politics only means elections and parliaments.", why:"This is one everyday meaning. The wide meaning used here includes any group that makes binding decisions."},
      {t:"No, because nobody is using tricks to get ahead.", why:"This is the insulting everyday meaning. In the wide sense, politics is neither good nor bad."},
      {t:"Only if the residents settle it with a formal vote by secret ballot.", why:"It doesn’t depend on the method. The residents could discuss it, vote or get a rule from the owner, and each of these would settle the shared decision."}]},
    {id:"e2u17-l2-x2", after:1, type:"match", q:"A city decides where to build one new bridge. Match each part of Lasswell’s definition of politics to the right detail.", pairs:[
      ["Who?","Commuters, shop owners, the city council and a construction company","“Who” means the people and groups that are involved."],
      ["Gets what?","A shorter trip to work, more customers, a building contract","“Gets what” means the valued things that people receive from the decision."],
      ["When?","The east side’s bridge is built first; the west side waits ten years","“When” is about timing and about who comes first."],
      ["How?","A council vote after public meetings and pressure from business groups","“How” means the way the decision was made."]]},
    {id:"e2u17-l2-x3", after:2, type:"match", q:"Match each thinker to their idea about politics.", pairs:[
      ["Harold Lasswell","Who gets what, when, how","These words come from the title of Lasswell’s 1936 book. They focus on who wins and who loses."],
      ["David Easton","The authoritative allocation of values for a society","Easton’s definition from 1953 stresses binding decisions for a whole society."],
      ["Bernard Crick","Settling different interests by discussion and compromise, not force","In his 1962 book, Crick defends politics as the alternative to force."],
      ["Aristotle","Humans are political animals","Aristotle argued that people reach their potential when they decide together in a community."]]},
    {id:"e2u17-l2-x4", after:4, type:"sort", q:"Is each situation politics under the **narrow (arena)** view, or only under the **broad (process)** view?", buckets:["Politics in both views","Politics only in the broad view"], items:[
      {t:"A national parliament votes on a new tax", b:0, why:"The government makes this decision in the public arena, so it’s politics in both views."},
      {t:"A family argues about who looks after an elderly grandparent", b:1, why:"There’s no government here, but a group is using power to settle a shared decision. Only the process view counts this as politics."},
      {t:"A city council decides bus routes", b:0, why:"A city council is a local government, so its decisions are politics in both views."},
      {t:"A company’s managers and staff bargain over working hours", b:1, why:"The people in one firm make a shared decision, but no government is involved. That’s politics only in the broad view."},
      {t:"A political party chooses its candidate for president", b:0, why:"Parties and the way they select candidates are part of the public arena, so this is politics in both views."},
      {t:"A religious community decides who may lead its services", b:1, why:"A community makes this decision for itself, outside government. Only the process view counts this as politics."}]},
    {id:"e2u17-l2-x5", after:5, type:"mcq", q:"A country’s law says any adult citizen may run for parliament (the written rule). In practice, candidates need large sums of money to be taken seriously. What is the best description?", options:[
      {t:"Open to all de jure, but de facto money limits who can compete.", ok:true, why:"The written (de jure) rule is different from what happens in practice (de facto)."},
      {t:"The de facto rule is the one written in the law.", why:"It’s the other way around. De jure means by law, and de facto means in fact."},
      {t:"There is no written rule about money, so money cannot matter here.", why:"Informal rules and real conditions, such as who has money, shape people’s choices even when the law doesn’t mention them."},
      {t:"This is not a political question, because it is about money.", why:"Who can compete for power is a core political question, and money is part of the real situation."}]},
    {id:"e2u17-l2-x6", after:5, type:"explain", q:"Your friend says, “Politics is just people fighting.” Use the lesson to explain why political scientists see politics as both conflict and cooperation.", size:"3–5 sentences", model:"Politics starts with conflict, because people want different things and resources are limited. But politics is also how people reach a decision they can all live with. They bargain, make deals, form coalitions and agree on rules in advance, such as a vote or a fair formula. Elections, parliaments and courts exist to turn disagreement into binding decisions without violence. Crick even saw politics as the alternative to force.", points:["Says disagreement or limited resources cause conflict","Gives a form of cooperation (deals, coalitions, agreed rules)","Mentions institutions that turn conflict into decisions without violence","Mentions Crick or the contrast with force"]}
   ],
   apply:{intro:"These tasks use the lesson’s tools on decisions near you. Keep your notes private, and describe decisions, not your own political views.",
    tasks:[
     {t:"Break down one decision with Lasswell’s questions", how:["Choose one shared decision from your town, workplace, school or the news.","Answer Lasswell’s four questions: who, gets what, when and how.","Note who seems to gain and who seems to lose."], write:"Decision… who… gets what… when… how… who gains… who loses…"},
     {t:"Find a written rule and a rule in practice", how:["Think of a group you know: a club, an office, an online forum or a building.","Write one rule that is written down, and one unwritten rule that everyone follows.","Note one time the two might clash."], write:"Group… written (de jure) rule… unwritten (de facto) rule… possible clash…"},
     {t:"Arena or process?", how:["List five decisions you have seen this month.","Mark each one as politics in both views, or only in the broad (process) view.","Write one sentence on which definition you find more useful, and why."], write:"Decisions and labels… the definition I find more useful, and why…"}
    ],
    proof:"One decision broken down by who, what, when and how. One written rule and one unwritten rule from a group you know. Five decisions marked as arena or process politics, with a short reason for the definition you prefer."},
   read:[{book:"ospol", where:"Chapter 1, sections 1.1 “Defining Politics: Who Gets What, When, Where, How, and Why?” and 1.2 “Public Policy, Public Interest, and Power”", note:"Read it after this lesson. Section 1.1 uses Lasswell’s definition and the idea of rules, reality and choices; section 1.2 adds conflict, bargaining and compromise."}]
  },
  /* ===================== LESSON 3 · Power and its faces ===================== */
  {id:"e2u17-l3", title:"Power and its three faces", minutes:85,
   hook:{q:"In 1974 the British political theorist Steven Lukes argued that the most effective power is often the hardest to see. Why did he think so?", options:["Because it stops people from even wanting change","Because it uses the largest army","Because it is written in the constitution","Because only the richest people hold it"], answer:0, reveal:"**Because it can shape what people want.** If people never think of asking for change, nobody has to say no to them, and no conflict ever appears. Lukes called this the third face of power. This lesson builds up to it, starting with the most visible kind: winning an open decision."},
   goals:[
     "Define power and political power, and tell force, persuasion and reward apart",
     "Explain the three faces of power (Dahl; Bachrach and Baratz; Lukes) and apply each one to a case",
     "Describe the main criticism of the third face of power",
     "Explain Hannah Arendt’s idea of power as people acting together, and how it differs from violence"
   ],
   learn:[
    {h:"What power is", body:[
      {lead:"Power is the central idea of political science."},
      "Unit 4 of the Social Science Primers gave Max Weber’s definition of [[power]]: the ability to carry out your will, even against resistance. In everyday words, power means getting an outcome you want when others would choose differently.",
      "**[[political-power|Political power]]** is power over public decisions: the laws, budgets and rules that apply to a whole community. A minister, a large union, a big company or a well-organized movement can all have political power. So can a voter, in a small way, when many voters act alike.",
      "Political scientists often separate **power over** others from **power to** do things. Power over is about control: one side gets its way against another. Power to is about ability: a group can build a school, run a clinic or win an election together. Both matter, and this lesson looks at each."
    ]},
    {h:"Ways of using power", body:[
      "People and governments get others to act in a few basic ways.",
      {table:[["Way","How it works","Example"],["Force and threats","Make people act out of fear of harm","Police arrest protesters; an army occupies a town"],["Rewards","Offer something people want","A government gives subsidies to farmers who plant a new crop"],["Persuasion","Change people’s minds with reasons or feelings","A campaign convinces people to recycle"],["Authority","People obey because they accept the right to command","Drivers stop at a red light even when no police officer is watching"]]},
      "The Articulation track (Unit 10) contrasts [[coercion]] with [[persuasion]]. The International Relations primer (Units 24–27 of this track) uses the same contrast for states. It calls them [[hard-power|hard power]] (force and payment) and [[soft-power|soft power]] (attraction and persuasion).",
      "Force is costly and often unstable. A government that must threaten everyone all the time is weak, not strong. That is why most lasting power depends on **authority**, which Lesson 4 explains.",
      {h:"Resources are not the same as outcomes"},
      "It is tempting to measure power by counting **resources**: money, votes, soldiers, members. Resources help, but they do not decide every outcome. A group must also be organized, choose the right moment, and use its resources well.",
      {ex:"Imagine a large farmers’ association with 200,000 members and a small group of water engineers with 300.\nA new law on water use is debated. The engineers know the technical details, write the draft, and meet officials every week. The farmers’ association argues within itself and sends no clear message.\nThe final law follows the engineers’ draft. The group with fewer resources had more influence on this decision.", label:"Example: resources and outcomes"},
      "So political scientists usually look at **outcomes** as well as resources. They ask who actually got their way, on which issues, and how."
    ]},
    {h:"The first face: winning open decisions", body:[
      "In 1957 the American political scientist Robert Dahl gave a famous definition. A has power over B to the extent that A can get B to do something that B would not otherwise do.",
      "To study power this way, you look at **decisions** where people openly disagree. Who proposed what? Who opposed it? Whose view won? In *Who Governs?* (1961), Dahl studied decisions in one American city, New Haven. He found that different groups won on different issues. He concluded that power was spread among many groups, a view called **pluralism**.",
      {ex:"A city debates where to put a new bus station. Shop owners want it downtown. Residents of the east side want it near them. The council votes for downtown.\nUnder the first face, the shop owners showed power on this issue. They won an open contest.\nIf the east side wins the next decision, on school funding, a pluralist would say power is shared.", label:"Example: the first face"},
      "The first face is easy to observe. Its weakness is that it only sees issues that reach a decision. What about the issues that never do?"
    ]},
    {h:"The second face: keeping issues off the agenda", body:[
      "In 1962 Peter Bachrach and Morton Baratz published an article called “Two Faces of Power”. They argued that power is also used to decide **which issues get discussed at all**. A powerful group can keep a topic off the agenda, so it never reaches a vote. In a second article (1963), they called this **non-decision-making**.",
      "This can happen through rules (only certain people may propose items), through habits (some topics are “not discussed here”), or through quiet pressure. Nobody loses a vote, because no vote happens.",
      {ex:"Suppose factory waste pollutes a river near a town. Residents complain to each other, but the issue never reaches the town council. The council’s rules let only members propose items, and the factory owner’s relatives hold several seats.\nUnder the first face, there is no sign of power: there was no vote.\nUnder the second face, power was used to keep the issue off the agenda.", label:"Example: the second face"},
      "The second face adds an important question: **Whose problems never become public questions, and why?**"
    ]},
    {h:"The third face: shaping what people want", body:[
      "In *Power: A Radical View* (1974), Steven Lukes added a third face. Power can shape people’s **wishes and beliefs**, so they do not even want change. Then there is no open conflict and no blocked agenda item, because nobody asks.",
      "Lukes pointed to things like control of information, education, media and social customs. People may accept a situation that harms them because they have learned to see it as natural or unchangeable.",
      {fig:'<svg viewBox="0 0 340 318"><defs><marker id="e2u17-l3-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-sage" x="8" y="8" width="272" height="88" rx="8" stroke-width="2"/><text x="20" y="32">1st face (Dahl, 1957)</text><text class="s" x="20" y="54">Who wins open decisions?</text><text class="s" x="20" y="72">Look at votes and debates.</text><rect class="d-gold" x="8" y="114" width="272" height="88" rx="8" stroke-width="2"/><text x="20" y="138">2nd face (Bachrach and</text><text x="20" y="156">Baratz, 1962)</text><text class="s" x="20" y="176">Which issues never reach</text><text class="s" x="20" y="192">a decision?</text><rect class="d-rose" x="8" y="220" width="272" height="88" rx="8" stroke-width="2"/><text x="20" y="244">3rd face (Lukes, 1974)</text><text class="s" x="20" y="266">Who shapes what people</text><text class="s" x="20" y="282">want and believe?</text><path class="d-ink" d="M310 20 L310 296" stroke-width="3" marker-end="url(#e2u17-l3-ar)"/><text class="s" x="304" y="150" text-anchor="end" transform="rotate(-90 304 150)">harder to see</text></svg>', alt:"Three boxes stacked from top to bottom. First face, Dahl 1957: who wins open decisions, look at votes and debates. Second face, Bachrach and Baratz 1962: which issues never reach a decision. Third face, Lukes 1974: who shapes what people want and believe. An arrow on the right points down, labeled harder to see.", cap:"Each face adds a less visible way of using power. The Codex entry on {{power-authority|power and authority}} and the glossary entry on the [[faces-of-power|three faces of power]] summarize them."},
      "The third face is the most debated. Critics ask: **how can an outsider know what people “really” want?** If a researcher says people have been misled, the researcher may simply be putting their own values in place of other people’s choices. That can be disrespectful. Lukes answered that researchers can look for evidence: what people choose when a pressure is removed, or what they say in safe, private settings. The debate continues.",
      {warn:"Use the third face with care. Saying that people “don’t know their real interests” is a strong claim. It needs evidence. Disagreeing with their choices is not enough."}
    ]},
    {h:"Arendt: power as acting together", body:[
      "The German-born American thinker **Hannah Arendt** saw power differently. In *On Violence* (1970), she argued that power is the ability of people **to act together**. No single person holds it. It belongs to a group, and it lasts only as long as the group holds together.",
      "For Arendt, **violence** is the opposite of power, not its strongest form. Violence uses tools, such as weapons, to force people. A government that relies on violence alone shows that its power, meaning people’s willingness to act with it, has already gone.",
      {ex:"In a city, thousands of residents refuse to pay an unpopular new fee, all at the same time and peacefully. The authorities cannot collect it.\nIn Dahl’s terms, the residents got the authorities to do something they would not otherwise do: drop the fee.\nIn Arendt’s terms, the residents showed power by acting together. If the authorities answered with violence, Arendt would see a sign of their weakness, not their strength.", label:"Example: Arendt’s view"},
      {key:"Power can be seen as control over others (power over) or as the ability of people to act together (power to). The three faces show that power over can be visible, hidden in the agenda, or built into what people want."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Power is only force.","Force is one way. Rewards, persuasion and authority are usually more important and last longer."],["If nobody loses a vote, nobody used power.","The second face shows power can keep issues off the agenda, so no vote ever happens."],["The third face proves people are fooled.","It is a claim that needs evidence. Critics warn against assuming you know people’s real interests better than they do."],["More violence means more power.","Arendt argued the opposite: violence often appears when power, meaning people’s support, has gone."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["political-power"]}
    ]}
   ],
   try:[
    {id:"e2u17-l3-x1", after:1, type:"sort", q:"Which way of using power does each example show?", buckets:["Force or threats","Rewards","Persuasion"], items:[
      {t:"A ministry pays families a bonus if their children finish school", b:1, why:"The ministry offers families something they want if they do something in return. That’s a reward."},
      {t:"Police tell a crowd to leave a square or be arrested", b:0, why:"The police want people to obey because they fear being arrested. That’s a threat."},
      {t:"A health campaign shows evidence that seat belts save lives", b:2, why:"The campaign gives people reasons and evidence to change their minds. That’s persuasion."},
      {t:"A company offers a town a new sports center if it approves a factory", b:1, why:"The company offers something in exchange for a decision, so this is a reward."},
      {t:"A newspaper column argues for a new park, using residents’ stories", b:2, why:"The writer tries to change people’s minds with arguments and stories. That’s persuasion."},
      {t:"An army surrounds a parliament building during a vote", b:0, why:"The army uses the threat of force to influence the vote."}]},
    {id:"e2u17-l3-x2", after:2, type:"mcq", q:"Under Robert Dahl’s first face of power, what would a researcher mainly study?", options:[
      {t:"Open decisions: who proposed what, who opposed it and whose view won", ok:true, why:"Dahl looked at open contests over decisions that a researcher can observe."},
      {t:"Issues that never reached the agenda", why:"This is the second face of power (Bachrach and Baratz)."},
      {t:"How media and education shape what people want", why:"This is the third face of power (Lukes)."},
      {t:"How many soldiers a government has", why:"If you count soldiers, you learn about resources, not about who wins decisions. Dahl studied decisions."}]},
    {id:"e2u17-l3-x3", after:4, type:"match", q:"Match each case to the face of power it shows best.", pairs:[
      ["A union and an employers’ group lobby parliament; the union’s version of a law passes","First face","The two groups openly fight over a decision, and one side wins."],
      ["A committee chair never schedules a debate on a tenants’ complaint","Second face","The chair keeps the issue off the agenda. This is called non-decision-making."],
      ["People in a region have long believed that a dangerous job is simply “how things are”, and never ask for safety rules","Third face","People’s beliefs and wishes have been shaped, so they never even ask for a change."]]},
    {id:"e2u17-l3-x4", after:4, type:"spot", q:"A researcher writes about a mining town. Tap the sentences that show the **second or third face** of power.", ask:"shows the second or third face", parts:[
      {t:"The town council voted 7 to 2 to extend the mine’s license.", flag:false, why:"This is an open vote with a winner, so it shows the first face of power."},
      " ",
      {t:"Residents asked to discuss the water. Their requests never got onto the council’s agenda.", flag:true, why:"The residents’ issue is kept off the agenda, and that’s the second face of power."},
      " ",
      {t:"The mining company paid for the town’s new school.", flag:false, why:"The school is a reward. It may build support, but by itself it isn’t a hidden face of power."},
      " ",
      {t:"School textbooks paid for by the company describe mining as the town’s only possible future, and few young people imagine other jobs.", flag:true, why:"The textbooks shape what people believe and want, and that’s the third face of power."},
      " ",
      {t:"Two council members said openly that they opposed the license.", flag:false, why:"The two members oppose the license openly, so this is part of a visible contest, the first face."}]},
    {id:"e2u17-l3-x5", after:5, type:"mcq", q:"A government faces mass peaceful protests and answers by sending tanks into the streets. How would Hannah Arendt most likely interpret this?", options:[
      {t:"As a sign that its power is failing, since violence replaces support", ok:true, why:"For Arendt, power means that people are willing to act with the government. When that is gone, violence appears."},
      {t:"As proof that the government has more power than ever", why:"Arendt rejected the idea that violence is the strongest form of power."},
      {t:"As an example of the second face of power, used to control the agenda", why:"The second face is about the agenda. Arendt’s idea is about how power and violence are related."},
      {t:"As a normal use of authority", why:"With authority, people accept a command without force. A government that sends tanks is using force."}]},
    {id:"e2u17-l3-x6", after:5, type:"explain", q:"A researcher says, “In this town, nobody ever complains about the factory, so the factory has no power over local politics.” Use the second and third faces of power to explain why this conclusion may be wrong.", size:"3–5 sentences", model:"The absence of complaints does not prove an absence of power. Under the second face, the factory might keep the issue off the agenda, for example through rules or allies on the council, so no complaint reaches a decision. Under the third face, the factory might shape what residents believe, so they see pollution as normal and never ask for change. The researcher should look for evidence, such as complaints that were blocked or what people say in private.", points:["States that no visible conflict does not prove no power","Explains the second face (agenda)","Explains the third face (shaping wishes or beliefs)","Suggests looking for evidence rather than assuming"]}
   ],
   apply:{intro:"These tasks help you notice the faces of power around you. They are about observing, not about taking sides.",
    tasks:[
     {t:"Look for the three faces in one organization", how:["Choose an organization you know: a workplace, a school, a club or a town.","Note one open decision and who won it (first face).","Note one issue that people talk about privately but that never reaches a meeting (second face).","Note one belief that most members take for granted (third face). Ask whether it helps some members more than others."], write:"Group… open decision… who won… issue that is never raised… belief that all take for granted… who it helps…"},
     {t:"Power to: a group that acted together", how:["Find a story, from history or from your area, of people who achieved something by acting together. Examples are a cooperative, a clean-up or a petition.","Note what they achieved and what held the group together."], write:"Story… what they achieved… what held them together…"}
    ],
    proof:"Notes on one organization with an example of each face of power, and one story of power as acting together."},
   read:[{book:"ospol", where:"Chapter 1, section 1.2 “Public Policy, Public Interest, and Power”", note:"Read it after this lesson for the textbook’s view of power, conflict and bargaining."},{book:"ospol", where:"Chapter 14, section 14.1 “What Is Power, and How Do We Measure It?”", note:"Optional: how the textbook defines the power of states, which links to Units 24–27 of this track."}]
  },
  /* ===================== LESSON 4 · Authority: Weber's three types ===================== */
  {id:"e2u17-l4", title:"Authority: Weber’s three types", minutes:80,
   hook:{q:"The German sociologist Max Weber named three reasons why people accept someone’s right to rule. Which of these is **not** one of his three?", options:["Tradition: “it has always been this way”","Charisma: “this leader is extraordinary”","Legal rules: “the rules give this office the right”","Wealth: “this person is the richest”"], answer:3, reveal:"**Wealth.** Money can buy influence, but Weber did not count it as a basis of authority. His three types were traditional, charismatic and rational-legal. Sociology’s Unit 4 introduced them. This lesson looks at them more closely, shows how they mix in real cases, and explains what happens when a charismatic leader dies."},
   goals:[
     "Explain the difference between power and authority",
     "Describe Weber’s three types of authority, with examples from many regions",
     "Explain why Weber’s types are “ideal types” that mix in real cases",
     "Explain the routinization of charisma and apply it to a case"
   ],
   learn:[
    {h:"From power to authority", body:[
      {lead:"Power gets people to act. Authority gets them to act willingly."},
      "Lesson 3 showed that force is costly and unstable. Most of the time, people follow rules and orders because they accept them as rightful. Unit 4 of the Social Science Primers called this [[authority]]: power that people accept because it comes from a source they see as legitimate.",
      "The difference shows up in everyday life. A robber with a knife has power over you. A tax official who sends you a bill has authority. You may dislike both, but you pay the bill because you accept that the office has the right to collect taxes. You don’t pay it only out of fear.",
      "**Max Weber** (1864–1920) was a German sociologist and political economist. He asked why people accept rule. His answers appear in his lecture “Politics as a Vocation” (1919) and in *Economy and Society*, published after his death. He described three “pure types” of legitimate rule. The Codex entry {{max-weber-politics|Max Weber on politics}} gives more detail."
    ]},
    {h:"Traditional authority", body:[
      "**[[traditional-authority|Traditional authority]]** rests on custom. People accept a ruler because things have always been done this way. Power often passes by inheritance or through long-standing rules about who may lead.",
      "Examples include hereditary monarchs and customary leaders. In Ghana, the constitution of 1992 has a chapter on chieftaincy and protects the role of traditional chiefs. In Samoa, villages are led by *matai*, who hold family chief titles. Under Samoa’s Electoral Act 2019, candidates for parliament must hold a registered *matai* title. In many parts of the world, elders still settle local disputes by custom.",
      "Traditional authority can give stability and a strong sense of belonging. It is also cheap to keep: people follow customs without needing police or written laws. Its critics point out that it can exclude people. Often only men, or only members of certain families, may lead. And it can resist change because “it has always been so”."
    ]},
    {h:"Charismatic authority", body:[
      "**[[charismatic-authority|Charismatic authority]]** rests on followers’ belief that a leader has exceptional personal qualities. Weber used the Greek word *charisma*, meaning a gift of grace. Followers obey the person, not a rule or a custom.",
      "Weber’s examples were prophets, war heroes and great speakers. In the 1900s, people often used the word for leaders of independence movements. Examples are Kwame Nkrumah in Ghana and Sukarno in Indonesia. Many founders of religions and of parties start with this kind of authority too.",
      "Charismatic authority can bring big changes quickly, because it breaks with old customs and old rules. But Weber saw it as **unstable**. It depends on one person. If the leader fails, followers may lose faith. When the leader dies, the movement faces a crisis: who can replace someone whose authority came from being special?"
    ]},
    {h:"Rational-legal authority", body:[
      "**[[rational-legal-authority|Rational-legal authority]]** rests on rules. People accept an order because it comes from an office that the rules create. They also accept that the person in the office was chosen in the way the rules require.",
      "Here, obedience goes to the **office**, not to the person. A judge’s ruling counts because she is a judge, appointed under the law. When her term ends, her authority ends too. A prime minister who loses a vote in parliament must leave, however popular they are personally.",
      "Weber linked this type to modern states and to [[bureaucracy]], which Unit 2 of the Social Science Primers described. A bureaucracy has written rules, clear offices, files, and staff chosen for their skills. He thought rational-legal authority was the most typical type in modern societies. He also worried that rule-bound offices could become cold and inflexible, an “iron cage”.",
      {ex:"A new mayor is elected. Before the election she was a schoolteacher. The day after she takes office, city staff follow her instructions, and they will follow her successor’s instructions the day after she leaves.\nThe staff are not obeying her because she is extraordinary, or because her family has always ruled. They obey the office of mayor, which the city’s rules created.", label:"Example: obeying the office"}
    ]},
    {h:"Real cases mix the types", body:[
      "Weber called these **ideal types**. “Ideal” here does not mean “best”. It means a pure model that helps you think. Real cases almost always mix the types.",
      {fig:'<svg viewBox="0 0 340 334"><path class="d-panel" d="M170 40 L318 270 L22 270 Z" stroke-width="2"/><rect class="d-gold" x="104" y="6" width="132" height="44" rx="8" stroke-width="2"/><text x="170" y="25" text-anchor="middle">Traditional</text><text class="s" x="170" y="42" text-anchor="middle">“always this way”</text><rect class="d-rose" x="6" y="262" width="140" height="66" rx="8" stroke-width="2"/><text x="76" y="283" text-anchor="middle">Charismatic</text><text class="s" x="76" y="301" text-anchor="middle">“an extraordinary</text><text class="s" x="76" y="317" text-anchor="middle">leader”</text><rect class="d-sage" x="194" y="262" width="140" height="66" rx="8" stroke-width="2"/><text x="264" y="283" text-anchor="middle">Rational-legal</text><text class="s" x="264" y="301" text-anchor="middle">“the rules give this</text><text class="s" x="264" y="317" text-anchor="middle">office the right”</text><circle class="d-inkf" cx="214" cy="146" r="5"/><text class="s" x="224" y="140">constitutional</text><text class="s" x="224" y="154">monarch</text><circle class="d-inkf" cx="170" cy="246" r="5"/><text class="s" x="170" y="236" text-anchor="middle">popular elected leader</text><circle class="d-inkf" cx="112" cy="160" r="5"/><text class="s" x="100" y="154" text-anchor="end">founder of a</text><text class="s" x="100" y="168" text-anchor="end">dynasty</text><text class="s" x="170" y="196" text-anchor="middle">Real cases mix</text><text class="s" x="170" y="210" text-anchor="middle">the three types</text></svg>', alt:"A triangle. The top corner is traditional: “always this way”. The bottom left corner is charismatic: “an extraordinary leader”. The bottom right corner is rational-legal: “the rules give this office the right”. Inside are three dots. A constitutional monarch is between the top and the right. A popular elected leader is between the two bottom corners. The founder of a dynasty is between the top and the left. The middle says real cases mix the three types.", cap:"Weber’s three types are pure models. Real leaders and offices are usually somewhere between the corners."},
      {list:["A **constitutional monarch** inherits the throne, which is traditional. But a constitution sets the limits of the role. That part is rational-legal.","A **popular elected leader** may inspire strong personal loyalty. That is charismatic. But they hold office only under the election rules. That part is rational-legal.","The **founder of a dynasty** may win power through personal qualities (charismatic). Later, the family’s right to rule becomes a custom (traditional)."]},
      {ex:"Picture a newly independent country in the 1960s. Its first president is a famous independence leader. The constitution, written at independence, sets a five-year term. In the countryside, many people still bring disputes to their customary chiefs.\nCharismatic: many citizens follow the president because of his role in the independence struggle.\nRational-legal: his office and its limits come from the new constitution.\nTraditional: in daily life, chiefs keep authority based on custom.\nOne country, three types at once. Over time, political scientists would ask which type grows stronger.", label:"Example: three types in one country"},
      {tip:"When you analyze a case, ask what **mix** of the three types it shows, and which one matters most. That is more useful than forcing it into one box."}
    ]},
    {h:"When the charismatic leader is gone", body:[
      "Weber asked what happens to charismatic authority over time. His answer was the **[[routinization-of-charisma|routinization of charisma]]**. To survive its founder, a movement turns personal authority into something more lasting. It creates rules, offices and ways of choosing successors. Charisma becomes routine: it is attached to an office or a family instead of one person.",
      {ex:"Imagine a religious teacher with thousands of followers who believe she has special gifts. She makes all decisions herself.\nWhen she grows old, followers argue about who should lead next. Some want her chosen student. Others want a council of senior members.\nAfter her death, the movement writes a constitution. It creates the office of “leader”, chosen by a council every ten years, and a set of written teachings.\nFollowers now obey whoever holds the office. Authority has moved from charismatic toward rational-legal.", label:"Example: routinizing charisma"},
      "The same pattern appears in political parties, independence movements and companies founded by one strong person. The moment of succession is often the most dangerous moment for such groups.",
      {key:"Power becomes authority when people accept it as rightful. Weber described three pure types: traditional, charismatic and rational-legal. Real cases mix them, and charisma tends to turn into rules over time."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Authority is just power with a nicer name.","Authority is power that people accept as rightful. That acceptance makes it cheaper and more stable than force."],["“Ideal type” means the best type.","It means a pure model used for thinking. Weber did not rank the three types."],["Traditional authority only exists in the past.","In many countries today, kings, chiefs and elders still have a recognized role. It often works next to legal offices."],["Charismatic authority means being likeable.","It means followers believe the leader has exceptional qualities and obey the person. It is about the followers’ belief, not about charm alone."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["routinization-of-charisma"]}
    ]}
   ],
   try:[
    {id:"e2u17-l4-x1", after:0, type:"mcq", q:"Which case shows **authority** rather than power alone?", options:[
      {t:"Residents pay a local tax because they accept the council’s right to collect it", ok:true, why:"The residents obey because they accept that the council has the right to collect the tax. That’s authority."},
      {t:"A gang forces shop owners to pay “protection” money every month, or it will hurt them", why:"The gang gets its power from threats. The shop owners don’t accept that it has a right to collect the money."},
      {t:"A thief takes a wallet", why:"The thief uses force and doesn’t claim any right to rule."},
      {t:"A neighbor pays a child to wash a car", why:"This is a simple exchange with a reward. It isn’t about rule that people accept as rightful."}]},
    {id:"e2u17-l4-x2", after:3, type:"sort", q:"Which of Weber’s types does each case show most clearly?", buckets:["Traditional","Charismatic","Rational-legal"], items:[
      {t:"Villagers accept a chief whose family has led the village for generations", b:0, why:"The villagers accept the chief because of custom and inheritance, so the authority is traditional."},
      {t:"Followers obey a preacher because they believe he has special spiritual gifts", b:1, why:"The followers believe that the preacher has exceptional qualities, so the authority is charismatic."},
      {t:"A tax inspector’s letter is obeyed because the law created her post", b:2, why:"People obey an office that was created by rules, so the authority is rational-legal."},
      {t:"An army officer who led a famous victory gains a loyal personal following", b:1, why:"A war hero is Weber’s classic example of charisma."},
      {t:"A court ruling is accepted because the court was set up by the constitution", b:2, why:"The court’s authority comes from legal rules and offices, so it’s rational-legal."},
      {t:"Elders settle a land dispute using customs nobody wrote down", b:0, why:"The elders’ authority comes from custom, so it’s traditional."}]},
    {id:"e2u17-l4-x3", after:4, type:"mcq", q:"A king inherits his throne, but a written constitution says he must sign laws passed by parliament. Which description fits best?", options:[
      {t:"A mix of traditional and rational-legal authority", ok:true, why:"The king inherited his office (traditional), but written rules set limits on what he can do (rational-legal)."},
      {t:"Purely traditional authority", why:"The constitution’s written rules also shape the king’s role, so his authority isn’t purely traditional."},
      {t:"Purely charismatic authority", why:"The question doesn’t suggest that people obey the king because of exceptional personal qualities."},
      {t:"No authority at all, because the parliament decides", why:"The king still holds a recognized office. His authority is mixed and limited, but it’s there."}]},
    {id:"e2u17-l4-x4", after:5, type:"order", q:"Put the stages of the **routinization of charisma** in a typical order.", items:[
      {t:"A leader gains followers who believe she has exceptional gifts", why:"Charismatic authority begins when followers believe in one person."},
      {t:"The leader makes decisions personally, without fixed rules", why:"With pure charisma, everything depends on the person. There are no offices yet."},
      {t:"The leader dies or grows weak, and followers argue about succession", why:"Weber described this succession crisis as the turning point."},
      {t:"The movement creates written rules and an office of leader", why:"With rules and offices, authority can continue after the founder is gone."},
      {t:"Followers obey whoever holds the office", why:"Authority now belongs to the office, so it has become routine."}]},
    {id:"e2u17-l4-x5", after:5, type:"match", q:"Match each statement to the idea it shows.", pairs:[
      ["“Ideal” here means a pure model, not the best one","Ideal type","Weber used ideal types as tools for thinking."],
      ["Authority passes from a founder to an office chosen by rules","Routinization of charisma","At first, authority belongs to one person. Later, it’s attached to rules and offices."],
      ["Rule-bound offices can become cold and inflexible","Iron cage","Weber worried about this side of bureaucracy and rational-legal rule."],
      ["People obey because they accept the source as rightful","Authority","With power alone, people may obey without accepting the source. That is how authority is different."]]},
    {id:"e2u17-l4-x6", after:5, type:"explain", q:"Why did Weber think that charisma is an unstable basis for rule? What do movements usually do about it?", size:"3–5 sentences", model:"Charismatic authority depends on followers believing that one leader has exceptional qualities. So it is tied to that person. If the leader fails, followers may lose faith. When the leader dies, the movement faces a crisis over who comes next, because no one else has the same special status. To survive, movements usually create rules, offices and ways of choosing a successor. Authority moves from the person to the office, which Weber called the routinization of charisma.", points:["Says charisma depends on one person","Mentions failure or the succession crisis","Describes creating rules, offices or succession methods","Names or describes the routinization of charisma"]}
   ],
   apply:{intro:"These tasks help you see Weber’s types in the institutions around you.",
    tasks:[
     {t:"Find all three types in your society", how:["Find one example of each type of authority in your country or region today. Look at religious, local, national and family life.","For each one, note why people accept it.","Choose one example and describe the mix of types it shows."], write:"Custom: an example… why people accept it… A leader: an example… why… Rules: an example… why… One case that mixes them…"},
     {t:"Look at a succession", how:["Choose an organization that has changed leaders: a company, a party, a club, a religious group or a monarchy. It can be from history.","Find out how the new leader was chosen.","Note whether authority moved toward rules and offices, and whether the change caused conflict."], write:"Group… how the new leader was chosen… did rules replace the person? … was there conflict? …"}
    ],
    proof:"One example of each type of authority with the reason people accept it, one case described as a mix, and notes on one succession."},
   read:[{book:"ospol", where:"Chapter 13, section 13.1 “Contemporary Government Regimes: Power, Legitimacy, and Authority” (the parts “Authority” and “Methods of Developing Legitimacy”)", note:"Read it after this lesson. It presents Weber’s traditional, charismatic and rational-legal types as ways that legitimacy develops."},{book:"soc", where:"Chapter 17, section 17.1 “Power and Authority”", note:"The sociology textbook’s short version, used in Unit 4 of the Social Science Primers."}]
  },
  /* ===================== LESSON 5 · Legitimacy ===================== */
  {id:"e2u17-l5", title:"Legitimacy: why people accept rule", minutes:80,
   hook:{q:"Imagine a country where most citizens believe their government has the right to rule. But it won power in an election with serious fraud. Is the government legitimate?", options:["Yes, in every sense","No, in every sense","It depends on whether you mean what people believe or what moral standards require","Only if a foreign government recognizes it"], answer:2, reveal:"**It depends on which meaning you use.** Political scientists who follow Max Weber look at what people **believe**: by that test, the government is legitimate. Political philosophers ask whether rule meets **standards**, such as fair procedures: by that test, it is not. This lesson separates the two meanings and shows where legitimacy comes from, how it is lost and how researchers try to measure it."},
   goals:[
     "Define legitimacy and explain why it makes rule cheaper and more stable",
     "Tell the meaning based on belief from the meaning based on moral standards",
     "Use Beetham’s three conditions to check a claim to legitimacy",
     "Describe several sources of legitimacy, how it can be lost, and the limits of measuring it"
   ],
   learn:[
    {h:"Power that people accept", body:[
      {lead:"Lesson 4 said that authority is power people accept as rightful. Legitimacy is the reason they accept it."},
      "**[[legitimacy|Legitimacy]]** is the quality of being accepted as having the right to rule and to be obeyed. A government, a law, a court or an election result can each be more or less legitimate.",
      "Legitimacy matters because it makes rule **cheaper and more stable**. When people accept a government’s right to make laws, most of them pay taxes, follow traffic rules and accept court rulings without being forced. A government with little legitimacy has to watch and threaten people constantly. That costs money and creates anger, and it can collapse quickly when the threats stop working.",
      {ex:"Two imaginary towns each need to collect a waste fee.\nIn **Town A**, most residents think the council was chosen fairly and spends money well. About nine in ten pay on time. Two staff members handle the few who don’t.\nIn **Town B**, most residents think the council is corrupt. Only half pay. The council hires inspectors, sends threatening letters and takes people to court. Collecting the fee costs more, and anger grows.\nThe two councils have the same legal power. The difference is legitimacy.", label:"Example: the cost of low legitimacy"}
    ]},
    {h:"Two meanings: belief and standards", body:[
      "The word is used in two different ways, and many arguments come from mixing them up.",
      {table:[["","Empirical meaning","Normative meaning"],["The question","Do people **believe** the ruler has the right to rule?","**Should** people accept this ruler, by moral standards?"],["Who uses it","Political scientists studying behavior, following Max Weber","Political philosophers and theorists"],["How you check it","Surveys, behavior (do people obey willingly?), protests","Arguments about consent, fair procedures, rights, justice"],["Example claim","“Most citizens trust the courts.”","“Courts that ignore basic rights lack legitimacy, whatever people think.”"]]},
      "Weber used the **empirical** meaning. For him, rule is legitimate when people believe it is. This lets researchers compare very different governments in the same way. Its weakness is that people can be led to believe almost anything, for example through propaganda or fear.",
      "The **normative** meaning asks whether rule **deserves** acceptance. Its weakness is that people disagree about the standards. Is fair procedure enough? Must the government also protect rights or deliver good results?",
      {key:"Always ask which meaning someone is using. “The government is legitimate” can be a report of what people believe, or a moral judgment. They are different claims and need different evidence."}
    ]},
    {h:"Beetham’s three conditions", body:[
      "In *The Legitimation of Power* (1991), the British political theorist David Beetham tried to combine the two meanings. He argued that power is fully legitimate when three conditions are met.",
      {fig:'<svg viewBox="0 0 340 330"><rect class="d-sage" x="8" y="8" width="324" height="92" rx="8" stroke-width="2"/><text x="20" y="32">1. Legal validity</text><text class="s" x="20" y="54">Was power gained and used</text><text class="s" x="20" y="70">according to the rules?</text><text class="s" x="20" y="90">If not: illegitimate</text><rect class="d-gold" x="8" y="118" width="324" height="92" rx="8" stroke-width="2"/><text x="20" y="142">2. Shared beliefs</text><text class="s" x="20" y="164">Can the rules be justified by beliefs</text><text class="s" x="20" y="180">that rulers and ruled share?</text><text class="s" x="20" y="200">If not: a legitimacy deficit</text><rect class="d-lup" x="8" y="228" width="324" height="92" rx="8" stroke-width="2"/><text x="20" y="252">3. Expressed consent</text><text class="s" x="20" y="274">Do the ruled show consent, e.g. by</text><text class="s" x="20" y="290">voting or swearing loyalty?</text><text class="s" x="20" y="310">If not: delegitimation</text></svg>', alt:"Three stacked boxes. One, legal validity: was power gained and used according to the rules? If not, it is illegitimate. Two, shared beliefs: can the rules be justified by beliefs that rulers and ruled share? If not, there is a legitimacy deficit. Three, expressed consent: do the ruled show consent, for example by voting or swearing loyalty? If not, delegitimation.", cap:"Beetham’s three conditions, with the name he gave to the failure of each."},
      "Beetham’s idea is useful because it shows that legitimacy can fail in different ways. A coup breaks the rules (condition 1). A law that favors one religious group in a mixed society may be legal but hard to justify by shared beliefs (condition 2). A government that faces mass boycotts of its elections has lost expressed consent (condition 3).",
      {ex:"An imaginary country’s parliament extends its own term from four years to eight, without an election. It follows the amendment procedure in the constitution.\n1. **Legal validity:** met. The procedure was followed.\n2. **Shared beliefs:** doubtful. Most citizens believe that representatives must face voters regularly.\n3. **Expressed consent:** weak. Citizens were not asked, and large peaceful protests follow.\nBeetham’s test shows a legitimacy problem even though the change was legal.", label:"Example: legal but not fully legitimate"}
    ]},
    {h:"Where legitimacy comes from", body:[
      "Governments draw legitimacy from several sources. Most draw on more than one.",
      {table:[["Source","The claim","Example"],["Fair procedure","“We were chosen and we rule by fair rules.”","Free elections, independent courts, open lawmaking"],["Performance","“We deliver what people need.”","Economic growth, safety, clean water, working schools"],["Tradition or religion","“Our right comes from custom or faith.”","A long-ruling royal family; religious approval of rulers"],["Ideology or nation","“We serve a shared cause.”","Founding revolution, national independence, a guiding doctrine"],["Charisma","“Our leader is extraordinary.”","A famous founder or hero"]]},
      "Political scientists use **[[performance-legitimacy|performance legitimacy]]** for support that rests mainly on results, such as growth, order or services. Any government can draw on it, democratic or not. Its weakness is that it depends on continued success. An economic crisis can shake it quickly.",
      "Fair procedure is often called **input** legitimacy. It is about who decides, and how. Performance is **output** legitimacy. It is about what is delivered. International Studies uses the same pair for bodies like the UN: see [[input-output-legitimacy]]."
    ]},
    {h:"How legitimacy is lost and rebuilt", body:[
      "Legitimacy is a matter of **degree**, and it changes. Governments often lose it through scandals about bribes, or elections that people see as unfair. Broken promises, a failing economy and violence against citizens can also cost a lot of support.",
      "Legitimacy can also differ **between groups** in one country. A government may have strong support in one region or among one community, and very little in another. For example, people in the capital may trust the government, while people in a distant border region who speak another language see it as unfair. That gap is often a warning sign of conflict.",
      "Governments respond to a loss of legitimacy in different ways. Some reform: they hold new elections, fight corruption or share power. Some try to persuade: they use media and symbols. Some use repression. As Lesson 3 showed with Arendt, relying on force can be a sign that legitimacy is already weak.",
      {warn:"Low legitimacy does not always lead to change. People may dislike a government but see no realistic alternative, or fear the cost of protest. Researchers should not assume that the absence of protest means acceptance."}
    ]},
    {h:"Measuring legitimacy", body:[
      "How can a researcher tell how legitimate a government is? There are two main kinds of evidence.",
      {list:["**What people say.** Surveys ask whether people trust public bodies and feel they should obey the law. Some regional projects ask the same questions in many countries, year after year. Examples are Afrobarometer, Latinobarómetro, the Asian Barometer and the Arab Barometer.","**What people do.** Researchers look at behavior: whether people pay taxes willingly, accept court rulings, take part in elections, or join boycotts and protests."]},
      "Both kinds of evidence have limits. Where it is risky to criticize the government, people may give the answer they think is safe. Behavior can also mislead: people may obey because they fear punishment, not because they accept the rule. So careful researchers use several measures together and compare them.",
      {ex:"A survey in an imaginary country finds that 85% of people say they trust the president. But the survey was run by a government agency, face to face, with the interviewer writing down names.\nThe high figure may show real support. It may also show fear of giving a critical answer.\nA careful researcher would look for anonymous surveys, compare with neighboring countries, and check behavior such as tax payment and turnout.", label:"Example: reading a trust survey"}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Legal means legitimate.","Something can follow the rules and still lack shared support or consent (Beetham)."],["Legitimacy is all or nothing.","It is a matter of degree, and it can differ between groups and change over time."],["Only democracies can have legitimacy.","In the empirical sense, any government that people accept has legitimacy. Whether it deserves it is the normative question."],["No protests means people accept the government.","Silence can come from fear or a lack of alternatives. Researchers need other evidence."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["legitimacy","performance-legitimacy"]}
    ]}
   ],
   try:[
    {id:"e2u17-l5-x1", after:1, type:"sort", q:"Is each claim about government **empirical** or **normative**? Empirical claims describe what people really believe or do. Normative claims say what should be accepted.", buckets:["Empirical","Normative"], items:[
      {t:"In a survey, 62% of respondents said they trust the courts.", b:0, why:"The survey reports what people believe, so the claim is empirical."},
      {t:"A government that jails journalists does not deserve to be obeyed.", b:1, why:"This is a moral judgment about what deserves to be accepted, so the claim is normative."},
      {t:"Tax payment rose after the new government took office.", b:0, why:"The claim describes behavior that may show acceptance, so it’s empirical."},
      {t:"Only rulers chosen by free elections have a right to rule.", b:1, why:"The claim sets a standard for what makes rule rightful, so it’s normative."},
      {t:"Support for the government is much lower in the northern region than in the capital.", b:0, why:"The claim reports how beliefs differ between groups, so it’s empirical."}]},
    {id:"e2u17-l5-x2", after:2, type:"match", q:"Match each case to the condition in Beetham’s test of legitimacy that it fails.", pairs:[
      ["Generals take over the government by force, ignoring the constitution","Legal validity","The generals got their power by breaking the rules."],
      ["A legal rule gives all top jobs to one ethnic group in a mixed country","Shared beliefs","The rule is legal, but it’s hard to justify with beliefs that the whole society shares."],
      ["Most voters boycott an election, and a general strike follows","Expressed consent","The citizens had shown their consent, and now they’re taking it back."]]},
    {id:"e2u17-l5-x3", after:3, type:"sort", q:"Which source of legitimacy does each government mainly appeal to?", buckets:["Fair procedure","Performance","Tradition or religion"], items:[
      {t:"“Our country has grown richer every year since we took office.”", b:1, why:"The government says it has the right to rule because of its results, so it appeals to performance."},
      {t:"“We won a free election watched by independent observers.”", b:0, why:"The government points to how it won power, so it appeals to fair procedure."},
      {t:"“Our royal family has ruled this land for four hundred years.”", b:2, why:"The royal family points to a long custom, so it appeals to tradition."},
      {t:"“Crime has fallen by half and every village now has electricity.”", b:1, why:"The government points to the safety and services it has delivered, so it appeals to performance."},
      {t:"“Every law we pass is debated openly and can be challenged in court.”", b:0, why:"The government points to its fair way of making laws, so it appeals to procedure."},
      {t:"“Our leaders are approved by the country’s religious council.”", b:2, why:"The government points to religious approval, so it appeals to tradition or religion."}]},
    {id:"e2u17-l5-x4", after:5, type:"spot", q:"A short news analysis about an imaginary country. Tap the claims that go **beyond the evidence**.", ask:"goes beyond the evidence", parts:[
      {t:"An anonymous survey of 1,500 adults found that 40% trust parliament.", flag:false, why:"This is a clear finding with a source and a method, so it’s fine."},
      " ",
      {t:"This proves the government will fall within a year.", flag:true, why:"Low trust doesn’t tell you that a government will fall. Many governments survive with low trust."},
      " ",
      {t:"Trust was lower in rural areas than in cities.", flag:false, why:"The survey can support a comparison like this."},
      " ",
      {t:"There were no protests last year, so people clearly accept the government.", flag:true, why:"People may not protest because they’re afraid or have no alternatives. A year without protests doesn’t prove that they accept the government."},
      " ",
      {t:"Tax payment also fell over the same period.", flag:false, why:"Tax payment shows how people behave, so it adds evidence. The claim is fine as it’s stated."}]},
    {id:"e2u17-l5-x5", after:5, type:"mcq", q:"A researcher wants to measure legitimacy in a country where criticizing the government is risky. Which approach is most careful?", options:[
      {t:"Use an anonymous survey, add behavior data, and compare similar countries", ok:true, why:"Fear can distort one kind of evidence. When you put several kinds together, that risk gets smaller."},
      {t:"Use the government’s own face-to-face survey, because it is the largest", why:"A large survey doesn’t fix the problem, because people may still give the answer that they think is safe."},
      {t:"Count protests only", why:"If there are few protests, people may be afraid, not satisfied. Protests alone are a weak measure."},
      {t:"Ask senior government officials how legitimate they think the government is", why:"Officials have a strong interest in the answer, so what they say isn’t independent evidence."}]},
    {id:"e2u17-l5-x6", after:5, type:"explain", q:"What is the difference between saying “this government is legal” and “this government is legitimate”? Use the lesson.", size:"3–5 sentences", model:"Legal means that power was gained and used according to the rules. Legitimate means that the government is accepted as having the right to rule. In Weber’s empirical sense, that is about what people believe; in the normative sense, it is about whether rule meets moral standards. Beetham shows that legal validity is only one of three conditions. A government can follow the rules and still lack legitimacy if the rules can’t be justified by shared beliefs or if people withdraw their consent.", points:["Defines legal as following the rules","Defines legitimacy as accepted right to rule","Mentions the empirical and normative meanings","Uses Beetham or a case where legal is not legitimate"]}
   ],
   apply:{intro:"These tasks help you look at legitimacy as a researcher would. Keep your notes private, and don’t record anyone’s political views.",
    tasks:[
     {t:"Read a trust survey", how:["Find a published survey about trust in public bodies in your country or region. Good places to look are the regional “barometer” surveys or your national statistics office.","Note one finding, the year, how the survey was done (face to face, by phone, online) and whether answers were anonymous.","Write down one reason the figure might be too high or too low."], write:"Survey… year… finding… method… anonymous? … why it might be off…"},
     {t:"Sources of legitimacy in official speech", how:["Read one official speech or statement by any government (your own or another).","Mark each claim to the right to rule with its source. The sources are fair procedure, results, custom or faith, a cause, or the leader.","Note which source it uses most."], write:"Speech… date… claims and their sources… the main source…"}
    ],
    proof:"Notes on one trust survey: its year, its method and a possible bias. One official statement, with each claim to the right to rule marked by its source."},
   read:[{book:"ospol", where:"Chapter 13, section 13.1 “Contemporary Government Regimes: Power, Legitimacy, and Authority” (the parts “Legitimacy” and “Methods of Developing Legitimacy”)", note:"Read it after this lesson. It has case studies on emergency rule and on how governments build legitimacy."}]
  },
  /* ===================== LESSON 6 · The state and the social contract ===================== */
  {id:"e2u17-l6", title:"Why states exist: the social contract", minutes:90,
   hook:{q:"The English thinker Thomas Hobbes wrote that without government, human life would be “solitary, poor, nasty, brutish, and short”. When did he publish this?", options:["1651, just after a civil war in his country","1789, during the French Revolution","1848, the year of revolutions across Europe","1919, after the First World War"], answer:0, reveal:"**1651**, in his book *Leviathan*. England had just gone through years of civil war, and Hobbes had seen what happens when nobody can keep order. His answer was a strong state. This lesson explains his argument and two famous answers to it, by John Locke and Jean-Jacques Rousseau."},
   goals:[
     "Define the state with Weber’s idea of a monopoly of legitimate force. Tell state, government and nation apart",
     "Explain the state of nature and the social contract as a thought experiment",
     "Compare Hobbes’s, Locke’s and Rousseau’s versions of the social contract, with the main criticisms of each",
     "Recognize similar ideas about rulers’ duties in other traditions"
   ],
   learn:[
    {h:"What a state is", body:[
      {lead:"Before asking why states exist, be clear about what a state is."},
      "Unit 24 of the Social Science Primers described a [[state]] from the outside. A state has a permanent population, a defined territory and a government. It can also deal with other states. That is the view of international relations.",
      "From the inside, Max Weber gave a famous definition in his 1919 lecture “Politics as a Vocation”. A state is a community that successfully claims the **[[monopoly-of-force|monopoly of the legitimate use of physical force]]** within a territory. In plain words: only the state, or those it allows, may use force legally. Police and armies act for the state. A private person who uses force is a criminal, except in narrow cases such as self-defense.",
      {table:[["Word","Meaning","Example"],["State","The lasting body that rules a territory. It alone may use force legally","The courts, army, ministries and laws of a country"],["Government","The people and parties running the state at a given time","The ministers in office this year"],["Nation","A group of people who see themselves as one community","People who share a language and history, who may live in one state or several"]]},
      "Governments change at every election or coup. The state continues. The {{the-state|Codex entry on the state}} gives the international side."
    ]},
    {h:"A thought experiment: life without a state", body:[
      "Why should anyone accept a state at all? States tax people, make rules and can use force against them. Three famous thinkers answered with the same **thought experiment**.",
      "Imagine a world with no government, no police and no courts. Philosophers call this the **[[state-of-nature|state of nature]]**. What would life be like? Then imagine that people in this world make an agreement to create a government. This imagined agreement is the **[[social-contract|social contract]]**.",
      {warn:"The social contract is not a historical event. Nobody believes people really signed such a contract. It is a way of asking: **what kind of state would reasonable people agree to, and why?**"},
      {fig:'<svg viewBox="0 0 340 318"><defs><marker id="e2u17-l6-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-rose" x="8" y="8" width="324" height="70" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">State of nature</text><text class="s" x="170" y="52" text-anchor="middle">no government, no police, no courts</text><text class="s" x="170" y="68" text-anchor="middle">full freedom, little security</text><path class="d-ink" d="M170 80 L170 128" stroke-width="3" marker-end="url(#e2u17-l6-ar)"/><rect class="d-gold" x="60" y="132" width="220" height="56" rx="28" stroke-width="2"/><text x="170" y="155" text-anchor="middle">Social contract</text><text class="s" x="170" y="174" text-anchor="middle">give up some freedom</text><path class="d-ink" d="M170 190 L170 236" stroke-width="3" marker-end="url(#e2u17-l6-ar)"/><rect class="d-sage" x="8" y="240" width="324" height="70" rx="8" stroke-width="2"/><text x="170" y="264" text-anchor="middle">The state</text><text class="s" x="170" y="284" text-anchor="middle">laws, police, courts</text><text class="s" x="170" y="300" text-anchor="middle">less freedom, more security and rights</text></svg>', alt:"A box at the top labeled state of nature: no government, no police, no courts; full freedom, little security. An arrow points down to an oval labeled social contract: give up some freedom. Another arrow points down to a box labeled the state: laws, police, courts; less freedom, more security and rights.", cap:"The basic trade in social contract theory. Each thinker disagrees about how bad the state of nature is, and how much freedom people should give up."}
    ]},
    {h:"Hobbes: order above all", body:[
      "**Thomas Hobbes** (1588–1679) wrote *Leviathan* (1651) after the English Civil War. He thought that people are roughly equal in strength and cunning, and that they compete for scarce things. Without a power to keep them all in awe, life becomes a “war of every man against every man”. Nobody can farm, trade or build, because nobody is safe. Life is “solitary, poor, nasty, brutish, and short”.",
      "Hobbes’s answer: people agree to give almost all their freedom to a **sovereign**, one person or assembly, with nearly unlimited power. The sovereign’s job is to keep peace. Even a harsh sovereign is better than civil war. Subjects keep only the right to defend their own lives.",
      {list:["**Strongest case:** order is the first need of any society. Without it, nothing else, including rights or wealth, is possible. People who have lived through civil war often find this argument powerful.","**Main criticisms:** it gives rulers too much power and almost no limits. Locke later asked: why would people escape the danger of each other by handing unlimited power to one ruler, who could be more dangerous than all of them?"]},
      "The Codex entry {{thomas-hobbes}} has more."
    ]},
    {h:"Locke: government to protect rights", body:[
      "**John Locke** (1632–1704) published *Two Treatises of Government* in 1689. His state of nature is less frightening. People already have **[[natural-rights|natural rights]]** to life, liberty and property, and a natural law tells them not to harm each other. The problem is that there is no fair judge to settle disputes.",
      "So people agree to create a government with a limited job: to protect their rights and judge disputes fairly. Government rests on the **[[consent-of-the-governed|consent of the governed]]**. If a government seriously breaks this trust, for example by taking people’s property without consent or ruling by force, the people may resist it and replace it.",
      {list:["**Strongest case:** it explains why government power should be limited and why rulers answer to the people. Ideas like these shaped later documents, such as the American Declaration of Independence (1776).","**Main criticisms:** critics say Locke’s focus on property protected those who already owned land. Some point out that Locke himself invested in a company that traded enslaved Africans. His ideas about land were also used to justify taking land from Indigenous peoples in the Americas. Others ask how anyone actually gives consent (Lesson 7)."]},
      "The Codex entry {{john-locke}} has more."
    ]},
    {h:"Rousseau: the general will", body:[
      "**Jean-Jacques Rousseau** (1712–1778), born in Geneva, published *The Social Contract* in 1762. It begins: “Man is born free, and everywhere he is in chains.” Rousseau thought that existing societies, with their inequality and private property, had made people dependent and unfree.",
      "His contract is different. Each person gives themselves to the whole community. Together, the people form a **sovereign** body that makes laws for the common good. Rousseau called the people’s shared will for the common good the **[[general-will|general will]]**. It is different from the sum of private wishes. When you obey laws that you, as part of the people, gave yourself, you are free.",
      {list:["**Strongest case:** it puts sovereignty in the people as a whole, not in a king or in property owners. It links freedom to self-government. It inspired ideas of popular sovereignty and direct democracy.","**Main criticisms:** Rousseau wrote that someone who refuses the general will may be “forced to be free”. Critics, especially in the 1900s, warned that rulers who claim to speak for the general will could crush dissent. Defenders reply that Rousseau meant laws made by all citizens, not orders from a leader."]}
    ]},
    {h:"Comparing the three", body:[
      {table:[["","Hobbes","Locke","Rousseau"],["State of nature","War of all against all","Rights exist, but no fair judge","Free and equal, later corrupted by society"],["What people give up","Almost all freedom","The right to judge and punish others themselves","Everything, to the whole community"],["Who rules","An all-powerful sovereign","A limited government that people can replace","The people as a whole, through the general will"],["Main worry","Disorder and civil war","Rulers who abuse power","Inequality and dependence"]]},
      {ex:"Imagine a city where the police go on strike for a week.\n**Hobbes** would predict looting and fear, and would conclude that strong central power is essential.\n**Locke** would expect most people to behave decently, but disputes would have no fair judge, so problems would pile up. He would conclude that a fair, limited government is needed.\n**Rousseau** might ask why some people have so much to protect and others so little. He would focus on the inequality that makes conflict likely.\nThe same event supports different lessons, depending on your view of human nature and society.", label:"Example: one event, three thinkers"}
    ]},
    {h:"Similar ideas in other traditions", body:[
      "The social contract is a European idea, but questions about what rulers owe their people appear in many traditions. These ideas are not the same as the social contract, but they share its central question.",
      {list:["In ancient China, the idea of the **Mandate of Heaven** held that a ruler had the right to rule only while ruling well. The philosopher Mencius argued that a cruel ruler loses that right, and that removing him is not rebellion.","Among the Akan peoples of Ghana, a chief can be **destooled**: removed by the elders who chose him if he rules badly. Authority depends on continuing approval.","In Islamic thought, scholars wrote about *shura*, which means consultation. They also asked when a ruler should be obeyed."]},
      {key:"Social contract theories ask why people should accept a state. Hobbes stressed order, Locke stressed limited government and rights, and Rousseau stressed popular sovereignty and the general will. Each has a strong case and serious critics."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The social contract was a real agreement in history.","It is a thought experiment about what reasonable people would agree to."],["The state and the government are the same thing.","Governments change; the state, with its courts, army and laws, continues."],["Hobbes, Locke and Rousseau agreed with each other.","They disagreed about human nature, how much freedom to give up and who should rule."],["Only European thinkers asked what rulers owe the people.","Thinkers in China, Africa and the Islamic world, and elsewhere, asked similar questions in their own ways."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["monopoly-of-force","state-of-nature","social-contract","consent-of-the-governed","general-will"]}
    ]}
   ],
   try:[
    {id:"e2u17-l6-x1", after:0, type:"sort", q:"Does each sentence describe the **state**, the **government** or a **nation**?", buckets:["State","Government","Nation"], items:[
      {t:"The ministers who took office after last month’s election", b:1, why:"These are the people who run the state at one time, and that’s the government."},
      {t:"The courts, army and laws that continue whoever wins elections", b:0, why:"This is the lasting organization that rules the territory, and that’s the state."},
      {t:"A people with a shared language and history, living in three countries", b:2, why:"This is a community with a shared identity, and it may cross state borders. That’s a nation."},
      {t:"The body that claims the only legal right to use force in a territory", b:0, why:"Weber defined the state by its monopoly of legitimate force."},
      {t:"The ruling coalition of three parties", b:1, why:"The parties that are in office are part of the government."}]},
    {id:"e2u17-l6-x2", after:1, type:"mcq", q:"Why do social contract thinkers describe a “state of nature” if it never existed?", options:[
      {t:"As a thought experiment about what state reasonable people would accept", ok:true, why:"The state of nature is a tool for justifying the state or for limiting it. It isn’t meant as history."},
      {t:"Because they believed humans once really signed a written contract with a ruler", why:"None of these thinkers claimed that people really signed a contract."},
      {t:"To describe life in rural areas of their time", why:"The state of nature means life without any government, not life in the countryside."},
      {t:"To argue that states should be abolished", why:"All three thinkers used it to justify some kind of state. Anarchists draw different conclusions."}]},
    {id:"e2u17-l6-x3", after:5, type:"match", q:"Match each idea to the thinker.", pairs:[
      ["Life without government would be “solitary, poor, nasty, brutish, and short”","Hobbes","Hobbes wrote this in Leviathan (1651)."],
      ["Government exists to protect natural rights to life, liberty and property","Locke","Locke argued this in Two Treatises of Government (1689)."],
      ["“Man is born free, and everywhere he is in chains”","Rousseau","Rousseau opens The Social Contract (1762) with this sentence."],
      ["A state claims the monopoly of the legitimate use of physical force","Weber","Weber said this in his lecture “Politics as a Vocation” (1919)."]]},
    {id:"e2u17-l6-x4", after:5, type:"sort", q:"Which thinker’s view does each statement fit best?", buckets:["Hobbes","Locke","Rousseau"], items:[
      {t:"People may replace a government that takes their property without consent.", b:1, why:"Locke believed that people have a right to resist a government that breaks its trust."},
      {t:"Even a harsh ruler is better than civil war.", b:0, why:"For Hobbes, order was more important than anything else."},
      {t:"Laws should express the people’s shared will for the common good.", b:2, why:"Rousseau called this shared will the general will."},
      {t:"Subjects keep only the right to defend their own lives.", b:0, why:"Hobbes gave the sovereign nearly unlimited power, so subjects keep very few rights."},
      {t:"Inequality and private property have made people dependent.", b:2, why:"Rousseau said that people are in chains because of the inequality in society."},
      {t:"The main problem without government is that there is no fair judge.", b:1, why:"In Locke’s state of nature, people have rights, but there’s no impartial judge."}]},
    {id:"e2u17-l6-x5", after:6, type:"mcq", q:"In Akan tradition in Ghana, elders can **destool** a chief who rules badly. Which idea from the lesson is this closest to?", options:[
      {t:"Locke’s view that the people may remove a government that breaks its trust", ok:true, why:"In both, rulers keep their authority only if they rule well, and the people who gave it to them can take it back. The traditions are different, but the idea is similar."},
      {t:"Hobbes’s view that subjects must obey any sovereign", why:"Elders can remove a chief by destooling. Hobbes didn’t allow subjects to remove a ruler."},
      {t:"Weber’s monopoly of legitimate force", why:"Weber’s definition describes the state. It isn’t about removing rulers."},
      {t:"Rousseau’s idea that people can be “forced to be free”", why:"That phrase is about citizens who refuse the general will, not about removing a ruler."}]},
    {id:"e2u17-l6-x6", after:6, type:"explain", q:"Explain how Hobbes and Locke disagree about how much power a government should have, and why their views of the state of nature lead them there.", size:"3–5 sentences", model:"Hobbes thought the state of nature was a war of all against all, so life without government would be terrible. Almost any government is better, so people should give nearly all their freedom to a powerful sovereign. Locke thought people already had natural rights and a natural law in the state of nature; the problem was only the lack of a fair judge. So government needs limited powers to protect rights, and people may replace it if it abuses power.", points:["Describes Hobbes’s state of nature as war or chaos","Says Hobbes favors a nearly unlimited sovereign","Describes Locke’s state of nature as having rights but no fair judge","Says Locke favors limited government that people can replace"]}
   ],
   apply:{intro:"These tasks connect the social contract to documents and institutions you can find yourself.",
    tasks:[
     {t:"Look for social contract ideas in a constitution", how:["Go to constituteproject.org. It is free. Open the text of your own constitution, or any other one.","Read the preamble or the first articles.","Note any words about where power comes from (“the people”, “God”, “the nation”), about rights, or about the purpose of government. Decide which thinker each idea is closest to."], write:"Constitution… words about the source of power… about rights… about the purpose of government… closest thinker…"},
     {t:"A thought experiment of your own", how:["Imagine your neighborhood without any police or courts for a month.","Write what you think would happen in the first week and in the fourth week.","Decide whether your picture is closer to Hobbes’s or Locke’s, and why."], write:"Week 1… week 4… closer to Hobbes or Locke, and why…"}
    ],
    proof:"Notes on the opening of one constitution, with ideas linked to Hobbes, Locke or Rousseau. A short thought experiment about life without police or courts."},
   read:[{book:"ospol", where:"Chapter 3, section 3.2 “The Laws of Nature and the Social Contract”", note:"Read it after this lesson. It covers Hobbes, Locke and Rousseau, with a case on applying Locke’s ideas to trade."}]
  },
  /* ===================== LESSON 7 · Consent, obligation and the critics ===================== */
  {id:"e2u17-l7", title:"Consent, obligation and the critics of the contract", minutes:85,
   hook:{q:"The Scottish philosopher David Hume (1748) compared a person who “consents” to their government by staying in the country to someone carried onto a ship while asleep. What was his point?", options:["Staying does not prove agreement, because leaving is so hard","Sailors should obey the captain","Governments are like ships that need one leader","People who travel abroad have no duty to obey"], answer:0, reveal:"**Staying does not prove agreement.** Hume said the sleeper, waking at sea, can only leave by jumping into the ocean. In the same way, most people cannot easily leave their country, so their staying is not real consent. This lesson asks why anyone should obey the law, and looks at the strongest criticisms of the social contract."},
   goals:[
     "Explain the problem of political obligation",
     "Tell three kinds of consent apart. Explain why Hume rejected tacit consent",
     "Describe other answers to why people should obey, such as fair play",
     "Sum up what Pateman, Mills, anarchists and Marxists say against the contract. Define civil disobedience"
   ],
   learn:[
    {h:"Why should I obey the law?", body:[
      {lead:"Imagine a law you think is unwise. Must you still obey it?"},
      "Most people obey most laws most of the time. But that is a fact about behavior. Political philosophers ask a different question: do people have a **moral duty** to obey the law, just because it is the law? This is the problem of **[[political-obligation|political obligation]]**.",
      "The question is not whether a law is good. A good law, such as a ban on murder, is worth obeying for its own sake. The hard case is a law you disagree with, made by a government you did not vote for. Is there still a reason to obey?",
      "Social contract theory gave one answer: you should obey because you **consented**. Lesson 6 showed how Locke based government on the consent of the governed. This lesson asks whether that answer works."
    ]},
    {h:"Three kinds of consent", body:[
      "Consent can mean several things. Philosophers separate three kinds.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-sage" x="8" y="8" width="324" height="84" rx="8" stroke-width="2"/><text x="20" y="32">Express consent</text><text class="s" x="20" y="54">You say yes openly: an oath,</text><text class="s" x="20" y="70">a citizenship ceremony</text><text class="s" x="320" y="86" text-anchor="end">clear, but rare</text><rect class="d-gold" x="8" y="108" width="324" height="84" rx="8" stroke-width="2"/><text x="20" y="132">Tacit consent</text><text class="s" x="20" y="154">Shown by actions: staying, using</text><text class="s" x="20" y="170">roads, owning property</text><text class="s" x="320" y="186" text-anchor="end">common, but disputed</text><rect class="d-lup" x="8" y="208" width="324" height="84" rx="8" stroke-width="2"/><text x="20" y="232">Hypothetical consent</text><text class="s" x="20" y="254">What reasonable people would</text><text class="s" x="20" y="270">agree to, if asked</text><text class="s" x="320" y="286" text-anchor="end">nobody actually agrees</text></svg>', alt:"Three stacked boxes. Express consent: you say yes openly, such as an oath or a citizenship ceremony; clear, but rare. Tacit consent: shown by actions such as staying, using roads, owning property; common, but disputed. Hypothetical consent: what reasonable people would agree to, if asked; nobody actually agrees.", cap:"Three meanings of consent. Each answers the obligation question in a different way, and each has a weakness."},
      "**Express consent** is clear. A new citizen who takes an oath has openly agreed. But most people never do this. They are born citizens and never asked.",
      "Locke saw the problem. He answered with **[[tacit-consent|tacit consent]]**: by living in a country, owning property or even traveling on its roads, you show your agreement through your actions.",
      "**Hypothetical consent** says that a government is legitimate if reasonable people **would** agree to it, whether or not anyone actually did. Lesson 11 shows how John Rawls used this idea. Critics reply that a hypothetical agreement is not an agreement at all: it does not bind real people."
    ]},
    {h:"Hume’s challenge", body:[
      "In his essay “Of the Original Contract” (1748), **David Hume** made two famous objections.",
      "First, **history**. Almost every government, Hume said, began in conquest or seizure of power, not in an agreement. The contract story does not match how states were actually founded.",
      "Second, the **sleeping sailor**. Can a poor farmer who speaks only one language and has no money really leave his country? If not, his staying is not free consent. It is like a man carried onto a ship asleep, who can only leave by jumping into the sea.",
      "Hume did not conclude that people should disobey. He thought people obey because of **habit** and because order is **useful** to everyone. Obligation, for Hume, rests on the benefits of government, not on a promise.",
      {ex:"Priya was born in a country and has never left. She has never taken an oath. She pays taxes and uses public hospitals.\n**Express consent:** none.\n**Tacit consent (Locke):** yes, through staying and using public services.\n**Hume’s reply:** she had no real choice to leave, so this is not consent.\n**Hume’s own answer:** she has reasons to obey because order and public services benefit her and everyone else.", label:"Example: has Priya consented?"}
    ]},
    {h:"Other reasons to obey", body:[
      "Because consent is so hard to show, philosophers have looked for other grounds for obligation.",
      {table:[["Ground","The idea"],["Fair play","If you benefit from others obeying the rules, such as safe roads and public order, it is unfair to take the benefits without doing your share. The British legal philosopher H. L. A. Hart set out this idea in 1955."],["Benefit and gratitude","The state gives you security, schools and services, so you owe it something in return."],["Natural duty","Everyone has a duty to support just institutions, whether or not they agreed to them."],["Democratic participation","If you can take part in making the laws, through voting and debate, you have reason to accept the results even when you lose."]]},
      "Each answer has critics. Fair play may not fit benefits you never asked for. Gratitude seems odd toward a state that treats some groups badly. And democratic participation does not help people who are excluded from voting.",
      {tip:"These grounds do not say you must obey **every** law. Most thinkers accept limits. The question is how strong the duty is, and when it ends."}
    ]},
    {h:"Critics of the contract", body:[
      "Some critics argue that the social contract is unproven and also misleading. They ask: **who was included in the contract, and who was left out?**",
      {list:["**Carole Pateman**, in *The Sexual Contract* (1988), argued that classic contract theories assumed a hidden agreement among men. Women were brought under men’s rule through marriage, not invited as equal parties.","**Charles W. Mills**, in *The Racial Contract* (1997), argued that in practice the contract applied fully only to white Europeans. Colonized and enslaved peoples were treated as outside it, and their land and labor were taken.","**Anarchists** argue that no state is fully legitimate, because none rests on real consent. Some are called philosophical anarchists. They conclude that there is no general duty to obey the law. Lesson 10 explains anarchism as an ideology.","**Marxists** argue that the state mainly protects the interests of the class that owns property. Unit 1 of the Social Science Primers introduced {{karl-marx|Karl Marx}}."]},
      "Defenders of contract theory reply that these critiques show the contract was **applied** badly, not that the idea is wrong. A contract that really included everyone equally would be the standard to aim at. Pateman and Mills answered that the exclusions were built into the theory itself, as well as its use. The debate continues in political theory today."
    ]},
    {h:"When obligation reaches its limit: civil disobedience", body:[
      "If the duty to obey has limits, what happens at the limit? One answer is **civil disobedience**: openly breaking a law you think is unjust, without violence, to appeal to the public’s sense of justice, while accepting the legal penalty.",
      "The idea has a long history. Henry David Thoreau wrote an essay on it in 1849 after refusing to pay a tax. Mohandas Gandhi developed *satyagraha*, nonviolent resistance, in South Africa and India. Martin Luther King Jr. defended it in his “Letter from Birmingham Jail” (1963). Rawls later gave a careful definition in *A Theory of Justice* (1971).",
      {ex:"Under a careful definition, civil disobedience has four features:\n1. It is **public**: done openly, not in secret.\n2. It is **nonviolent**.\n3. It is **conscientious**: based on a sincere belief that a law or policy is unjust.\n4. The person **accepts the legal consequences**, to show respect for the legal system as a whole.\nAn act missing these features may still be protest, but it is not civil disobedience in this sense.", label:"Example: what makes disobedience “civil”"},
      "Political theorists debate whether civil disobedience is ever justified in a democracy, and how far its limits go. This lesson describes the idea; it does not recommend any action. Laws and penalties differ greatly between countries.",
      {key:"Consent is the classic answer to why people should obey, but real consent is rare and tacit consent is disputed. Other answers include fair play, benefit and democratic participation. Critics ask who the contract left out."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Living in a country clearly means you agreed to its rule.","That is Locke’s tacit consent. Hume argued it is not real consent when leaving is very hard."],["Political obligation means you must obey every law.","Most thinkers accept limits. The debate is about how strong the duty is and when it ends."],["Critics of the contract want no rules at all.","Pateman and Mills ask who was excluded; Marxists ask whose interests the state serves. Only some anarchists reject the state altogether."],["Civil disobedience is any law-breaking for a cause.","In the careful definition, it is open and nonviolent. It comes from conscience, and the person accepts the penalty."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["political-obligation","tacit-consent"]}
    ]}
   ],
   try:[
    {id:"e2u17-l7-x1", after:1, type:"sort", q:"Which kind of consent does each case show?", buckets:["Express","Tacit","Hypothetical"], items:[
      {t:"Lena takes an oath at a citizenship ceremony.", b:0, why:"Lena openly says yes to her new country, so this is express consent."},
      {t:"Oluwaseun has lived in his country all his life and uses its roads and hospitals.", b:1, why:"Oluwaseun stays in the country and uses public services. Locke would count that as tacit consent."},
      {t:"A philosopher argues that any reasonable person would agree to basic laws against violence.", b:2, why:"The philosopher talks about what people would agree to, not what they did agree to. That’s hypothetical consent."},
      {t:"A new member of parliament swears to uphold the constitution.", b:0, why:"The new member says yes openly by swearing an oath, so this is express consent."},
      {t:"Dmitri owns a small shop and pays rent and taxes, but was never asked about the government.", b:1, why:"Locke’s own examples of tacit consent are owning property and staying in the country, and Dmitri does both."}]},
    {id:"e2u17-l7-x2", after:2, type:"mcq", q:"What was Hume’s main objection to tacit consent?", options:[
      {t:"Staying in a country is not free consent if leaving is extremely hard.", ok:true, why:"Hume used the example of a sleeping sailor to make this point."},
      {t:"People should never obey any government.", why:"Hume thought that people have good reasons to obey: they’re used to it, and order is useful."},
      {t:"Only a written contract can create obligations.", why:"Hume didn’t ask for a written contract. He rejected the idea that obligation is based on consent."},
      {t:"Tacit consent is too clear and too common.", why:"Hume complained about the opposite: he said that tacit consent isn’t real consent."}]},
    {id:"e2u17-l7-x3", after:3, type:"match", q:"Match each reason to obey with its description.", pairs:[
      ["Fair play","You benefit from others following the rules, so you should do your share","This is Hart’s idea. It’s unfair to take the benefits and leave the burdens to others."],
      ["Democratic participation","You helped make the laws through voting and debate","If you took part, you have a reason to accept the result, even when you lose."],
      ["Natural duty","Everyone should support just institutions, agreed or not","You have this duty even if you never agreed to anything."],
      ["Express consent","You openly promised, for example by an oath","An open promise is the clearest kind of consent."]]},
    {id:"e2u17-l7-x4", after:4, type:"match", q:"Match each critic to their main argument.", pairs:[
      ["Carole Pateman","The contract hid an agreement among men that placed women under men’s rule","Pateman argued this in her 1988 book The Sexual Contract."],
      ["Charles W. Mills","In practice the contract applied fully only to white Europeans","Mills argued this in his 1997 book The Racial Contract."],
      ["David Hume","Most governments began in conquest, and staying is not real consent","Hume argued this in his 1748 essay “Of the Original Contract”."],
      ["Philosophical anarchists","No state rests on real consent, so there is no general duty to obey","Philosophical anarchists don’t accept that the state has a right to be obeyed."]]},
    {id:"e2u17-l7-x5", after:5, type:"mcq", q:"Which act fits the careful definition of **civil disobedience** in the lesson?", options:[
      {t:"A group openly blocks a public building without violence and accepts arrest.", ok:true, why:"The group acts in public, without violence and for reasons of conscience, and it accepts the penalty."},
      {t:"Someone secretly avoids a tax they dislike and hopes not to be caught.", why:"This person acts in secret and avoids the penalty, so it isn’t civil disobedience in this sense."},
      {t:"A group damages government offices at night to protest a law it sees as unjust.", why:"The group is violent against property and hides what it does, so this doesn’t fit the definition."},
      {t:"A company ignores a safety rule to save money.", why:"The company wants to make a profit. It isn’t acting out of conscience or a sense of injustice."}]},
    {id:"e2u17-l7-x6", after:5, type:"explain", q:"Choose one critic of the social contract (Hume, Pateman or Mills) and explain their criticism in your own words. Then give one reply a defender of the contract might make.", size:"3–5 sentences", model:"Charles Mills argued that the social contract, in practice, included only white Europeans as full parties. Colonized and enslaved peoples were treated as outside it, so their land and labor could be taken. This means the contract was not a neutral agreement among equals. A defender might reply that this shows the contract was applied badly, and that a contract that includes everyone equally is still a good standard. Mills would answer that the exclusion was built into the theory itself.", points:["Names one critic and states their main criticism accurately","Explains who was excluded or why consent fails","Gives a defender’s reply","Notes the critic’s answer or that the debate continues"]}
   ],
   apply:{intro:"These tasks are for reflection. Keep your notes private. They do not ask you to break any law or to share your views.",
    tasks:[
     {t:"Have you consented?", how:["Think about your own relationship to the state you live in.","Note any express consent you have given (an oath, a ceremony, a form).","Note what Locke might count as your tacit consent.","Write whether you find Hume’s sleeping sailor convincing in your own case, and why."], write:"Express consent… tacit consent… Hume’s objection in my case…"},
     {t:"Read a classic text on obligation", how:["Read the opening paragraphs of one classic text: Hume’s “Of the Original Contract” or King’s “Letter from Birmingham Jail”. Both are widely available online for free.","Write one sentence summarizing its main argument about when people should obey the law.","Note one point you find strong and one you would question."], write:"Text… main argument… a strong point… a point I would question…"}
    ],
    proof:"Notes on the kinds of consent that apply to you, and your view of Hume’s objection. A one-sentence summary of a classic text, with one strong point and one question."},
   read:[{book:"ospol", where:"Chapter 2, section 2.1 “What Goals Should We Seek in Politics?” (the parts “What Is the Purpose of Government?” and “Non-Western and Feminist Critiques”)", note:"Read it after this lesson. It also discusses Gandhi’s philosophy of nonviolence."}]
  },
  /* ===================== LESSON 8 · Collective action ===================== */
  {id:"e2u17-l8", title:"Collective action: why groups struggle to act together", minutes:85,
   hook:{q:"In 1965 the economist Mancur Olson argued something surprising about groups that share an interest. What was it?", options:["Large groups are often harder to organize than small ones, even when more is at stake","Large groups always win because they have more votes","People never join groups unless forced","Only rich people form interest groups"], answer:0, reveal:"**Large groups are often harder to organize.** In a big group, each person’s effort makes little difference, and each can enjoy the result without helping. In a small group, each member’s share is large and others notice who doesn’t help. This lesson explains the free-rider problem, how groups solve it, and why it matters for states, interest groups and movements."},
   goals:[
     "Explain collective action problems and free riding with an everyday example",
     "Explain why public goods are hard to provide without some form of organization",
     "Use Olson’s argument to explain why small groups often organize more easily than large ones. Work out costs and gains per person",
     "Describe ways to solve the problem, including Ostrom’s rules for communities"
   ],
   learn:[
    {h:"Everyone gains, but each prefers to wait", body:[
      {lead:"Picture an apartment building with a shared garden that nobody looks after."},
      "Every resident would enjoy a tidy garden. If all 20 residents gave one hour a month, the garden would look good. But each resident thinks: “If the others do it, the garden will be fine without me. If they don’t, my one hour won’t make much difference.” So many people stay home, and the garden gets worse.",
      "This is a **[[collective-action-problem|collective action problem]]**: everyone would gain from cooperating, but each person does better, at least in the short term, by holding back. The person who enjoys the benefit without paying their share is a **[[free-rider|free rider]]**. Unit 27 of the Social Science Primers used the same ideas for climate change between states.",
      "Collective action problems are everywhere in politics. Why do some people not vote, when everyone benefits from a working democracy? Why is it hard to get countries, companies or neighbors to cut pollution? Why do some groups with millions of members have little influence?"
    ]},
    {h:"Public goods", body:[
      "Many collective action problems involve **[[public-good|public goods]]**. International Studies, Unit 14 defined them. A public good has two features:",
      {list:["**Non-excludable:** once it exists, you can’t easily stop people who didn’t pay from using it. A streetlight lights the road for everyone.","**Non-rival:** one person’s use doesn’t reduce what is left for others. Your safety from a flood wall doesn’t reduce your neighbor’s."]},
      "Because nobody can be excluded, each person is tempted to let others pay. If everyone thinks this way, the good is not provided, or not enough of it. Clean air, national defense, flood protection and basic research are common examples.",
      "Political gains can be public goods too. If a group of workers wins a higher minimum wage, all workers in that job benefit, including those who never joined the campaign. If a neighborhood campaign gets a new bus line, everyone can ride it.",
      {key:"When a benefit is shared by everyone and nobody can be excluded, each person is tempted to free ride. That is why public goods are hard to provide without some kind of organization."}
    ]},
    {h:"Olson: why small groups have an advantage", body:[
      "In *The Logic of Collective Action* (1965), the American economist **Mancur Olson** applied this idea to interest groups. He said it is a mistake to assume that people who share an interest will form a group to defend it.",
      "Olson’s point was about **group size**. In a large group, each member’s share of the benefit is small, and nobody notices if one member doesn’t help. In a small group, each member’s share is large, and members can see who contributes. So small groups with a concentrated interest often organize more easily than large groups with a spread-out interest.",
      {fig:'<svg viewBox="0 0 340 318"><rect class="d-sage" x="8" y="8" width="324" height="140" rx="8" stroke-width="2"/><text x="20" y="32">Small group: 5 firms</text><circle class="d-inkf" cx="40" cy="62" r="11"/><circle class="d-inkf" cx="72" cy="62" r="11"/><circle class="d-inkf" cx="104" cy="62" r="11"/><circle class="d-inkf" cx="136" cy="62" r="11"/><circle class="d-inkf" cx="168" cy="62" r="11"/><text class="s" x="20" y="98">Each gains a lot from the policy</text><text class="s" x="20" y="116">Everyone sees who doesn’t help</text><text class="s" x="20" y="134">Easy to organize</text><rect class="d-rose" x="8" y="166" width="324" height="144" rx="8" stroke-width="2"/><text x="20" y="190">Large group: millions of buyers</text><g class="d-ink"><circle cx="30" cy="212" r="4" stroke-width="1.5"/><circle cx="46" cy="212" r="4" stroke-width="1.5"/><circle cx="62" cy="212" r="4" stroke-width="1.5"/><circle cx="78" cy="212" r="4" stroke-width="1.5"/><circle cx="94" cy="212" r="4" stroke-width="1.5"/><circle cx="110" cy="212" r="4" stroke-width="1.5"/><circle cx="126" cy="212" r="4" stroke-width="1.5"/><circle cx="142" cy="212" r="4" stroke-width="1.5"/><circle cx="158" cy="212" r="4" stroke-width="1.5"/><circle cx="174" cy="212" r="4" stroke-width="1.5"/><circle cx="190" cy="212" r="4" stroke-width="1.5"/><circle cx="206" cy="212" r="4" stroke-width="1.5"/><circle cx="222" cy="212" r="4" stroke-width="1.5"/><circle cx="238" cy="212" r="4" stroke-width="1.5"/><circle cx="254" cy="212" r="4" stroke-width="1.5"/><circle cx="270" cy="212" r="4" stroke-width="1.5"/><circle cx="286" cy="212" r="4" stroke-width="1.5"/><circle cx="302" cy="212" r="4" stroke-width="1.5"/></g><text class="s" x="20" y="244">Each loses a little from the policy</text><text class="s" x="20" y="262">Nobody notices who doesn’t help</text><text class="s" x="20" y="280">Hard to organize</text><text class="s" x="20" y="298">(free riding is tempting)</text></svg>', alt:"Two boxes. Top: a small group of 5 firms, shown as five large dots. Each gains a lot from the policy, everyone sees who doesn’t help, so it is easy to organize. Bottom: a large group of millions of buyers, shown as a row of many small dots. Each loses a little from the policy, nobody notices who doesn’t help, so it is hard to organize and free riding is tempting.", cap:"Olson’s argument: the size of a group and the size of each member’s share shape how easily it organizes."},
      {ex:"A government is asked to put a tax on imported steel. The tax would raise the price of steel.\n**Who gains?** Five domestic steel companies. Together they would gain about 40 million a year in extra profit, or 8 million each.\n**Who pays?** About 20 million households, through slightly higher prices for cars, tools and buildings. Together they would pay about 40 million, or 2 each per year.\nEach company has a strong reason to hire lobbyists. No household will spend an afternoon campaigning to save 2 a year. Olson would predict that the steel companies are organized and the households are not, even though the total amounts are the same.", label:"Example: concentrated gains, spread-out costs (practice figures)"},
      "This helps explain why small, well-organized interests sometimes win policies that most people would oppose if they noticed. It does not mean large groups never organize. The next sections show how they do."
    ]},
    {h:"How groups solve the problem", body:[
      "Olson described several ways around free riding.",
      {table:[["Solution","How it works","Example"],["Selective incentives","Give benefits only to people who join or contribute","A union offers members cheap insurance. A farmers’ group gives members news on prices"],["Rules and coercion","Make contributing compulsory","Taxes pay for public goods; some places require all workers in a firm to pay union fees"],["Small groups","Keep the group small enough that each share is large and free riders are visible","A few firms in one industry form an association"]]},
      "**[[selective-incentive|Selective incentives]]** are Olson’s best-known idea. People may join a large group for private benefits, such as discounts, training or legal help. Their fees then also pay for the group’s political work.",
      "**Coercion** is the solution Hobbes would recognize. One reason states exist is to solve collective action problems by **requiring** contributions. Taxes are compulsory because voluntary donations would not pay for roads, courts or defense.",
      "Other researchers added more solutions: **shared identity** and a sense of duty, **trust** built over repeated contact, and **leaders** who pay the early costs of organizing. Social movements often grow this way (Sociology’s {{social-movements}}). Some people also take part because they value taking part itself."
    ]},
    {h:"Ostrom: communities that manage shared resources", body:[
      "Some thinkers said that shared resources, such as fish or grazing land, will always be overused. Only two things could stop this: control by a government, or dividing the resource into private property. Unit 27 called this the [[tragedy-of-the-commons|tragedy of the commons]].",
      "The American political scientist **Elinor Ostrom** challenged this. In *Governing the Commons* (1990), she studied communities around the world that had managed shared resources for a long time. They used neither central control nor private ownership. Her cases included mountain meadows in Switzerland, village forests in Japan, irrigation systems in Spain and the Philippines, and fisheries in Turkey. In 2009 she became the first woman to receive the Nobel Prize in economics. See {{elinor-ostrom}}.",
      "Ostrom found that successful communities shared certain **design principles**. These include:",
      {ol:["Clear boundaries: everyone knows who may use the resource.","Rules that fit local conditions.","Users help make and change the rules.","Monitoring by people who answer to the users.","Sanctions that start small and grow for repeat rule-breaking.","Cheap, local ways to settle conflicts.","Outside authorities respect the community’s right to make its own rules."]},
      {ex:"Suppose thirty families share a lake. Fish numbers have fallen.\nThey agree that only the thirty families may fish there (boundaries). They set a closed season when fish breed (local rules). All families vote on the rules each year (participation). Two families take turns checking catches (monitoring). A first offense means a warning; a second means a week without fishing (graduated sanctions). Disputes go to a meeting of elders (conflict resolution). The regional government recognizes the agreement (right to organize).\nOstrom’s research suggests such a system can last for generations.", label:"Example: a lake managed by its users"},
      {key:"Collective action problems are real, but they are not destiny. Selective incentives, rules, small groups, trust and community institutions can all help people act together."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["People with a shared interest will naturally organize.","Olson showed that free riding often stops them, especially in large groups."],["Free riders are just selfish or lazy.","Free riding is often a reasonable response to how a situation is set up. Changing the rules or incentives changes behavior."],["Shared resources are always ruined unless the state or the market takes over.","Ostrom showed that many communities manage them well with their own rules."],["Large groups can never win.","They can, through selective incentives, rules, strong identity and good leadership."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["selective-incentive"]}
    ]}
   ],
   try:[
    {id:"e2u17-l8-x1", after:1, type:"sort", q:"Is each item a **public good** (hard to exclude non-payers) or a **private good** (easy to exclude non-payers)?", buckets:["Public good","Private good"], items:[
      {t:"A lighthouse that guides all ships", b:0, why:"Every ship can see the light, whether it paid or not. The lighthouse can’t exclude anyone."},
      {t:"A seat at a concert", b:1, why:"Only people with a ticket get in, and each seat holds one person."},
      {t:"Clean air in a city", b:0, why:"You can’t stop anyone from breathing the air."},
      {t:"A national flood warning system", b:0, why:"The warnings reach everyone in the area, whether they paid or not."},
      {t:"A sandwich", b:1, why:"A shop can sell the sandwich only to people who pay, and once someone eats it, it’s gone."},
      {t:"A higher minimum wage won by a campaign", b:0, why:"All workers in the job benefit, even those who didn’t join the campaign."}]},
    {id:"e2u17-l8-x2", after:2, type:"number", q:"Imagine a new rule that would give 4 sugar producers a total extra profit of 30 million a year. The cost is spread over 60 million consumers through higher prices. How much does it cost **each consumer** per year?", answer:0.5, tol:0.001, unit:"per consumer", why:"Divide the total cost by the number of consumers: 30,000,000 ÷ 60,000,000 = **0.5** per year. Each producer gains 30,000,000 ÷ 4 = 7.5 million. This is what Olson pointed out: the producers have a strong reason to organize, and the consumers hardly notice the cost.", wrongs:[{v:7500000, tol:1, why:"You found the gain for each producer (30 million ÷ 4). The question asks for the cost to each consumer."},{v:2, tol:0.001, why:"You divided 60 million by 30 million. Divide the total cost by the number of consumers: 30 million ÷ 60 million."},{v:30000000, tol:1, why:"This is the total cost for all consumers together. Divide it by 60 million consumers."}]},
    {id:"e2u17-l8-x3", after:3, type:"match", q:"Match each case to the solution to free riding it uses.", pairs:[
      ["A professional association offers members free legal advice","Selective incentive","Only members get the legal advice, so people have a reason to join."],
      ["Every household must pay a local tax for street lighting","Rules and coercion","Every household has to pay, so no one can ride for free."],
      ["Six fishing families meet weekly and see who has helped repair the harbor","Small group","In a small group, each person’s share is large, and everyone can see who doesn’t help."],
      ["People join a march because they feel they belong to the community","Shared identity","People may take part because they feel they belong or feel a duty."]]},
    {id:"e2u17-l8-x4", after:3, type:"mcq", q:"An organization of 5 million car owners wants lower fuel taxes, but few members pay fees and it has little influence. Using Mancur Olson’s theory of group action, what is the most likely explanation?", options:[
      {t:"Each owner’s share is small, so many enjoy any success without paying", ok:true, why:"In a large group, the benefits are spread over many people, so there’s a strong free-rider problem."},
      {t:"Car owners don’t really want lower fuel taxes", why:"Car owners may want lower taxes. But wanting something is different from paying to organize for it."},
      {t:"Large groups always have more power, so something else must be wrong", why:"Olson argued that large groups often have less power than you’d expect from their size."},
      {t:"The organization simply has too few members to be noticed by parliament", why:"The organization has millions of potential members. The problem is getting them to contribute."}]},
    {id:"e2u17-l8-x5", after:4, type:"order", q:"A village sets up rules for a shared forest. Put these steps in the same order as Ostrom’s design principles in the lesson.", items:[
      {t:"Agree who may use the forest", why:"First, the boundaries have to be clear, so that everyone knows who may use the forest."},
      {t:"Users agree rules for when and how much wood each household may take", why:"The users make the rules themselves, so the rules fit local conditions."},
      {t:"Two users take turns checking the forest", why:"The people who check the forest answer to the other users."},
      {t:"A household that takes too much gets a warning, then a small fine", why:"The first sanction is small, and it grows if someone breaks the rule again."},
      {t:"Disagreements go to a monthly village meeting", why:"A village meeting is a cheap, local way to settle conflicts."}]},
    {id:"e2u17-l8-x6", after:4, type:"explain", q:"Street lighting is a public good. Why might it not be provided if people rely only on gifts of money? Name two ways to solve the problem.", size:"3–5 sentences", model:"Street lighting is non-excludable: once the lights are on, everyone benefits, whether they paid or not. So each person is tempted to free ride and let others pay, and if many think this way, the lights are never paid for. One solution is coercion: a compulsory local tax. Another is a selective incentive, or a small community that can see who contributes and agree its own rules, as Ostrom described.", points:["Explains non-excludability or that everyone benefits","Names free riding","Gives one solution (for example tax or rules)","Gives a second solution (selective incentive, small group, community rules)"]}
   ],
   apply:{intro:"These tasks help you spot collective action problems in daily life.",
    tasks:[
     {t:"Find a free-rider problem near you", how:["Look for a shared space or task where some people don’t help: a shared kitchen, a group project, a building’s recycling, a community chat group.","Describe the shared benefit and why some people don’t contribute.","Suggest one solution from the lesson and say how it would work."], write:"Shared space or task… shared benefit… why some don’t help… solution… how it would work…"},
     {t:"Look at an organization’s membership benefits", how:["Choose a group that people join and pay to belong to. Examples are a union, a group for one job, or a farmers’ group.","Look at its website for the benefits it offers only to members.","Decide which benefits are for members only. Then note the group’s wider goals."], write:"Organization… members-only benefits… wider goals… how the benefits help it grow…"}
    ],
    proof:"Notes on one free-rider problem, with a possible solution. A list of one group’s benefits for members only, next to its wider goals."},
   read:[{book:"ospol", where:"Chapter 6, sections 6.4 “Collective Action Problems: The Problem of Incentives” and 6.5 “Resolving Collective Action Problems”", note:"Read it after this lesson. It adds the prisoner’s dilemma and more on Ostrom’s work."}]
  },
  /* ===================== LESSON 9 · Ideologies I ===================== */
  {id:"e2u17-l9", title:"Ideologies (1): liberalism, conservatism, socialism and social democracy", minutes:90,
   hook:{q:"In the United States, “liberal” usually describes the center-left. In Australia, what kind of party is the Liberal Party?", options:["The main party of the center-right","A small communist party","The main green party","A party with no seats in parliament"], answer:0, reveal:"**The main party of the center-right.** The same word means different things in different countries. In much of Europe and Australia, “liberal” points to free markets and individual freedom. In the United States, it usually points to a larger role for government in reducing inequality. This lesson explains where four major ideologies come from, what each believes, and why labels travel badly."},
   goals:[
     "Define a political ideology and name its three parts",
     "Describe four ideologies, each with its best case and main criticisms",
     "Explain why ideology labels mean different things in different countries",
     "Compare the four ideologies on freedom, equality, the role of the state and change"
   ],
   learn:[
    {h:"What an ideology is", body:[
      {lead:"An ideology is a set of ideas that helps people make sense of politics."},
      "A **[[political-ideology|political ideology]]** is a fairly connected set of beliefs about politics. Most ideologies have three parts:",
      {ol:["**A picture of how society works now**, and what is wrong with it.","**A picture of a better society**: what it should value, such as freedom, equality, order or community.","**A program**: how to get from here to there, by reform, by keeping what works, or by deep change."]},
      "In everyday speech, “ideological” can be an insult, meaning rigid or blind. Karl Marx used “ideology” for ideas that hide the interests of the ruling class. Political scientists today mostly use the word neutrally. Everyone who has political views has some ideology, even if they don’t use a label.",
      "Each ideology is a **family**, not a single doctrine. Its members share core values but disagree about much else. This lesson presents each one fairly: first its strongest case, as its supporters would put it, then the main criticisms.",
      {warn:"This lesson does not rank ideologies. Political science describes them and studies their effects. Which values matter most is for you to decide."}
    ]},
    {h:"Liberalism", body:[
      "**[[liberalism|Liberalism]]** puts the **freedom of the individual** at the center. Its core ideas are rights for each person and equality before the law. Government should rest on consent and have limits. Laws should bind rulers too, and people should be free to follow any religion. Most liberals also support free markets.",
      "Its roots include Locke’s ideas of natural rights and consent (Lesson 6). Adam Smith’s *The Wealth of Nations* (1776) argued that free exchange could make societies richer. John Stuart Mill’s *On Liberty* (1859) argued that the state may limit a person’s freedom only to prevent harm to others.",
      "Liberalism later split into two main branches:",
      {table:[["","Classical liberalism","Social (modern) liberalism"],["Main idea","Freedom means being left alone by the state","Freedom also needs the means to use it, such as education and health"],["Role of the state","Small: protect rights, enforce contracts, keep order","Larger: provide schools, health care, social insurance"],["Thinkers","Locke, Smith","L. T. Hobhouse (*Liberalism*, 1911), later John Rawls"]]},
      {list:["**Strongest case:** liberalism protects each person’s right to choose their own way of life, religion and opinions. It limits rulers through rights and law, and it has supported both prosperity and peaceful change.","**Main criticisms:** socialists say that legal freedom means little to people who are poor. Markets, they argue, create large gaps between rich and poor. Conservatives say that a focus on the individual weakens family, community and shared values."]},
      "Don’t mix it up with [[liberalism-ir|liberalism in International Relations]]. That is a theory about how states work together (Unit 25)."
    ]},
    {h:"Conservatism", body:[
      "**[[conservatism|Conservatism]]** values **tradition, order and gradual change**. The Irish-born writer and politician Edmund Burke set out its classic form in *Reflections on the Revolution in France* (1790).",
      "Burke argued that a society is like a living inheritance, built up over generations. Its customs and institutions contain practical wisdom that no single generation fully understands. So reformers should change things carefully and step by step, keeping what works. Plans to rebuild society from abstract principles, he warned, can destroy more than they create.",
      "Conservatives often value family, religion, the nation, property and old institutions. But **what they want to keep differs between countries**, because traditions differ. In one country, a conservative may defend a king or queen. In another, it may be a republic, or a religious tradition.",
      "From the 1970s and 1980s, many conservative parties also adopted strong support for free markets and a smaller state. This combination of market liberalism and traditional values is sometimes called the **New Right**.",
      "A related family, **Christian democracy**, draws on Catholic social teaching. Christian democratic parties have been important in Western Europe, for example in Italy and Germany, and in some Latin American countries, such as Chile. They join religious and family values with workers’ rights and a middle way between unregulated markets and state planning. Supporters see this as a politics of community and human dignity that avoids both extremes.",
      {list:["**Strongest case:** society is complex, and sudden change often has harmful side effects that nobody planned. Traditions give people stability and a sense of belonging. They also give a sense of duty to past and future generations.","**Main criticisms:** critics argue that defending tradition can protect unfair privileges and slow necessary reform. If a tradition is itself unjust, “keeping what works” may mean keeping injustice. Critics also note tension between market liberalism, which brings rapid change, and the wish to preserve tradition."]}
    ]},
    {h:"Socialism", body:[
      "Unit 4 of the Social Science Primers described [[socialism]] as an economic system. As an ideology, socialism values **equality, cooperation and solidarity**. It says that capitalism splits society in two. Some own the factories, land and machines. Others must sell their work for wages. Socialists argue that this split creates inequality and exploitation.",
      "Socialists have proposed many forms of **social ownership**: by the state, by workers’ cooperatives, or by local communities. They disagree sharply about how to get there.",
      {list:["**Revolutionary socialism**, including Marxism, said that capitalism would have to be overthrown. Its best-known text is *The Communist Manifesto* (1848), by Karl Marx and Friedrich Engels. In the 1900s, parties in this tradition ruled many states. They were [[communism|communist]] states with only one legal party.","**Democratic socialism** also wants deep change in the economy. But it seeks it by winning votes, not by revolution."]},
      {list:["**Strongest case:** socialism takes seriously that freedom and dignity depend on material conditions. It argues that workers should share in the wealth they create and have a voice at work, and that basic needs should not depend on luck.","**Main criticisms:** critics, including many economists, say that central planning lacks the price signals of markets. Without them, there can be shortages and waste. Critics also point to repression and economic failure in many states ruled by communist parties. Democratic socialists reply that those states betrayed the socialist ideals of democracy and freedom."]}
    ]},
    {h:"Social democracy", body:[
      "**[[social-democracy|Social democracy]]** grew out of socialism but chose to **reform capitalism rather than replace it**. Around 1899, the German writer Eduard Bernstein argued that socialists should work for gradual change through parliaments and trade unions.",
      "After the Second World War, social democratic and labor parties helped build **welfare states** in many countries. They combined a market economy with strong public services, social insurance, workers’ rights and taxes that take a larger share from higher incomes. Unit 4 called this kind of system a [[mixed-economy|mixed economy]].",
      {list:["**Strongest case:** markets create wealth, and social democracy keeps them. At the same time, it protects people from poverty, illness and the loss of a job. Supporters point to countries where high living standards, small gaps between rich and poor, and stable democracy go together.","**Main criticisms:** critics on the right say high taxes can slow growth and weaken the wish to work and invest. Large welfare states may also cost too much as populations age. Critics on the left say social democracy gave up on deeper change. It leaves the power of business owners in place."]},
      "The line between social democracy and social liberalism can be thin. Both support welfare states. They differ mainly in history and focus. Social democrats stress equality and the labor movement. Social liberals stress each person’s chances in life."
    ]},
    {h:"Comparing the four, and why labels travel badly", body:[
      {table:[["Ideology","Most valued","Role of the state in the economy","Attitude to change"],["Classical liberalism","Individual freedom","Small","Reform to protect rights and markets"],["Conservatism","Order, tradition","Varies by country","Gradual, careful"],["Social democracy","Equality and security","Large, alongside markets","Gradual reform"],["Socialism","Equality, cooperation","Large; social ownership","Deep change"]]},
      {fig:'<svg viewBox="0 0 340 228"><defs><marker id="e2u17-l9-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><text class="s" x="170" y="20" text-anchor="middle">Role of the state in the economy</text><path class="d-ink" d="M16 40 L324 40" stroke-width="2" marker-start="url(#e2u17-l9-ar)" marker-end="url(#e2u17-l9-ar)"/><text class="s" x="16" y="60">larger</text><text class="s" x="324" y="60" text-anchor="end">smaller</text><rect class="d-rose" x="8" y="76" width="96" height="44" rx="8" stroke-width="2"/><text x="56" y="103" text-anchor="middle">Socialism</text><rect class="d-gold" x="76" y="130" width="120" height="44" rx="8" stroke-width="2"/><text x="136" y="150" text-anchor="middle">Social</text><text x="136" y="166" text-anchor="middle">democracy</text><rect class="d-sage" x="214" y="76" width="118" height="44" rx="8" stroke-width="2"/><text x="273" y="96" text-anchor="middle">Classical</text><text x="273" y="112" text-anchor="middle">liberalism</text><rect class="d-lup" x="150" y="184" width="182" height="36" rx="8" stroke-width="2" stroke-dasharray="5 4"/><text x="241" y="207" text-anchor="middle">Conservatism: varies</text></svg>', alt:"A horizontal arrow labeled role of the state in the economy, from larger on the left to smaller on the right. Socialism is on the far left. Social democracy is left of center. Classical liberalism is on the right. Conservatism is shown with a dashed box below the right half, labeled varies.", cap:"A rough map on one question only. Conservatism is shown with a dashed box because conservatives in different countries hold very different economic views. Lesson 10 explains why one line is never enough."},
      "Labels change meaning from country to country:",
      {list:["In the United States, “liberal” usually means center-left. In Australia, the Liberal Party is the main center-right party. In much of Europe, “liberal” parties stress free markets and civil liberties.","Many parties called “socialist” or “labor” follow social democratic policies. They don’t aim for full social ownership.","Parties called “conservative” in one country may hold views that a party called “liberal” holds in another."]},
      {ex:"Mei reads that a party in another country is “liberal”. Before deciding what that means, she checks three things:\n1. **Its economic policy:** does it want lower taxes and less regulation, or more public services?\n2. **Its social policy:** what does it say about personal freedoms and traditions?\n3. **Its own history:** where did the party come from, and who are its rivals?\nOnly then does she compare it with parties in her own country.", label:"Example: reading a label from another country"},
      {key:"Ideologies are families of ideas with a view of society, a goal and a program. Each has a strong case and serious critics. Labels mean different things in different countries, so look at what a party actually proposes."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["“Ideology” means extreme or blind thinking.","Political scientists use it neutrally: any connected set of political beliefs."],["Liberal always means left-wing.","In the United States it means center-left. Elsewhere it often means center-right, or in favor of free markets."],["Socialism and social democracy are the same.","Social democracy reforms capitalism. Fuller forms of socialism want to replace it with social ownership."],["Conservatives everywhere want the same things.","What is conserved depends on each country’s traditions."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["political-ideology","liberalism","conservatism","social-democracy"]}
    ]}
   ],
   try:[
    {id:"e2u17-l9-x1", after:0, type:"sort", q:"Which part of an ideology does each statement show?", buckets:["How society works now","A better society","A program for change"], items:[
      {t:"“Markets reward hard work but leave many families without security.”", b:0, why:"The statement describes how things are now and what’s wrong with them."},
      {t:"“A good society gives every child the same start in life.”", b:1, why:"The statement describes the ideal that people should aim for."},
      {t:"“We will raise taxes on high incomes to fund free schools.”", b:2, why:"The statement gives a plan for getting to a better society."},
      {t:"“Old customs hold communities together in hard times.”", b:0, why:"The statement makes a claim about how society works now."},
      {t:"“Change laws one step at a time and keep what has worked.”", b:2, why:"The statement says how to change things: gradually."}]},
    {id:"e2u17-l9-x2", after:3, type:"match", q:"Match each thinker or text to the ideology it is most closely linked to.", pairs:[
      ["John Stuart Mill, On Liberty (1859)","Liberalism","Mill argued that the state may limit freedom only to prevent harm to others."],
      ["Edmund Burke, Reflections on the Revolution in France (1790)","Conservatism","Burke defended tradition and gradual change."],
      ["Marx and Engels, The Communist Manifesto (1848)","Revolutionary socialism","Marx and Engels called for the overthrow of capitalism."],
      ["Eduard Bernstein (around 1899)","Social democracy","Bernstein argued for gradual reform through parliaments and unions."]]},
    {id:"e2u17-l9-x3", after:4, type:"sort", q:"Which ideology does each statement fit best?", buckets:["Classical liberalism","Conservatism","Social democracy"], items:[
      {t:"“The state should protect rights and enforce contracts, and otherwise leave people alone.”", b:0, why:"Classical liberals want a small state that protects individual freedom."},
      {t:"“Institutions built over centuries contain wisdom; change them slowly.”", b:1, why:"Burke, a conservative, defended tradition and gradual change."},
      {t:"“Keep the market economy, but fund strong public health care and unemployment insurance.”", b:2, why:"Social democrats want to keep capitalism but reform it with a welfare state."},
      {t:"“Plans to rebuild society from abstract principles often cause harm.”", b:1, why:"Conservatives have often given this warning."},
      {t:"“Taxes should take a larger share from higher incomes to reduce inequality.”", b:2, why:"Social democrats want to redistribute income within a market economy."},
      {t:"“Free exchange between individuals makes societies richer.”", b:0, why:"This is Adam Smith’s idea, and it’s central to classical liberalism."}]},
    {id:"e2u17-l9-x4", after:4, type:"mcq", q:"Which statement is the **strongest case** for conservatism, as its supporters would put it?", options:[
      {t:"Society is complex. Slow change that keeps what has worked avoids harmful surprises.", ok:true, why:"Burke argued like this, and conservatives themselves would agree with it."},
      {t:"Conservatism protects the privileges of the rich.", why:"Opponents make this criticism. Conservatives wouldn’t use it to support their own view."},
      {t:"Conservatism wants no change at all.", why:"This is a misunderstanding. Burke accepted change, but he wanted it to be gradual."},
      {t:"Conservatives are against all government.", why:"Conservatives usually value order and established institutions, including government."}]},
    {id:"e2u17-l9-x5", after:5, type:"mcq", q:"Tomás reads that a party in another country calls itself “liberal”. What should he do before comparing it to parties at home?", options:[
      {t:"Check its policies and history, because labels differ by country", ok:true, why:"The same label can mean different things in different countries, so look at the policies."},
      {t:"Assume it is center-left, because that is what “liberal” means in the United States", why:"In many countries, liberal parties are center-right or market-oriented."},
      {t:"Assume it is center-right, as in Australia", why:"This is just as risky, so check the policies."},
      {t:"Ignore it, because labels never mean anything", why:"Labels do mean something, but the meaning varies by country. Check what is behind them."}]},
    {id:"e2u17-l9-x6", after:5, type:"explain", q:"Explain the main difference between social democracy and socialism in its fuller forms, and give one criticism of each.", size:"3–5 sentences", model:"Social democracy accepts a market economy but reforms it. It adds a welfare state, public services, workers’ rights and higher taxes on higher incomes. Fuller forms of socialism want to replace capitalism with social ownership of factories, land and machines. Critics on the left say social democracy leaves the power of capital in place. Critics of socialism say that central planning causes shortages and waste. They also point to repression in communist one-party states. Democratic socialists reply that those states betrayed socialist ideals.", points:["Says social democracy reforms capitalism","Says socialism seeks social ownership or replacing capitalism","Gives a fair criticism of social democracy","Gives a fair criticism of socialism"]}
   ],
   apply:{intro:"These tasks help you read ideology in real documents. Never write down or share your own vote or party preference.",
    tasks:[
     {t:"Map a party program", how:["Choose one political party in any country and find its program or manifesto on its official website.","Find one sentence for each part of an ideology: how society works now, the better society, and the program.","Decide which ideological family the program is closest to, and note any mix."], write:"Party and country… sentence on society now… sentence on the ideal… sentence on the program… closest family… any mix…"},
     {t:"One label, two countries", how:["Choose one label: liberal, conservative, socialist or social democratic.","Find a party using this label in two different countries.","Compare one economic policy and one social policy of each."], write:"Label… country 1, party, two policies… country 2, party, two policies… what differs…"}
    ],
    proof:"Notes on one party program, with a sentence for each part of an ideology and a family name. A comparison of one label in two countries."},
   read:[{book:"ospol", where:"Chapter 3, sections 3.3 “The Development of Varieties of Liberalism”, 3.5 “Contemporary Democratic Liberalism”, 3.6 “Contemporary Ideologies Further to the Political Left” and 3.7 “Contemporary Ideologies Further to the Political Right”", note:"Read it after this lesson. The textbook uses mostly US examples and labels, so remember how labels change between countries."}]
  },
  /* ===================== LESSON 10 · Ideologies II and the left–right scale ===================== */
  {id:"e2u17-l10", title:"Ideologies (2): more families, and the limits of left and right", minutes:90,
   hook:{q:"Where do the political words “left” and “right” come from?", options:["Where members sat in France’s National Assembly in 1789","The two sides of the British House of Commons in the 1600s","The seating of the first United States Congress","The two hands of a Roman senator’s vote"], answer:0, reveal:"**France, 1789.** During the French Revolution, members of the new National Assembly who supported the king’s power sat on the right of the chair. Those who wanted bigger changes sat on the left. The words spread around the world. This lesson meets four more ideological families, then asks what “left” and “right” mean today, and why one line is never enough."},
   goals:[
     "Describe four more ideologies, each with its best case and main criticisms",
     "Explain the origin and core meaning of the left–right scale",
     "Explain why one line cannot capture political views, using a second axis such as GAL–TAN",
     "Explain why populism and many national divides don’t fit neatly on the left–right scale"
   ],
   learn:[
    {h:"Anarchism", body:[
      {lead:"Anarchism asks a radical question: do we need the state at all?"},
      "**[[anarchism|Anarchism]]** holds that the state is not needed and does harm. Society, it says, can be run by **voluntary cooperation** instead. The French writer Pierre-Joseph Proudhon was the first to call himself an anarchist, in *What Is Property?* (1840). The Russian thinker Peter Kropotkin argued in *Mutual Aid* (1902) that cooperation is as natural to humans and animals as competition.",
      "Anarchism does not mean chaos. Most anarchists want order, but order that comes from free agreement. Examples are cooperatives, local meetings and unions of communities. This is different from [[anarchy]] in International Relations, which means there is no world government above states.",
      "Anarchists divide into two broad strands. **Social anarchists** add socialist ideas of shared ownership. **Individualist anarchists** stress each person’s freedom and private exchange. Some of them favor free markets.",
      {list:["**Strongest case:** states have often used their power to make war, jail critics and protect the powerful. Anarchists say people can govern themselves. They point to cooperatives and to communities that ran their own affairs, all through history.","**Main criticisms:** critics ask who would protect the weak from the strong. They also ask how big problems, such as defense, pandemics or climate change, could be handled without a state. Lesson 8’s collective action problems suggest that voluntary cooperation can break down in large groups. Anarchists reply with examples of federations and of Ostrom-style community rules."]}
    ]},
    {h:"Nationalism", body:[
      "Unit 24 of the Social Science Primers introduced [[nationalism]]. It is the belief that a nation should have its own state, or strong loyalty to one’s nation. As an ideology, nationalism makes the **nation** the main focus of political loyalty.",
      "There are very different kinds. **[[civic-nationalism|Civic nationalism]]** defines the nation by shared citizenship and values, so anyone can join. **[[ethnic-nationalism|Ethnic nationalism]]** defines it by shared ancestors, language or culture. **[[anti-colonial-nationalism|Anti-colonial nationalism]]** drove the fight for independence in Asia, Africa and the Caribbean in the 1900s.",
      "Nationalism can combine with almost any other ideology. There have been liberal, conservative and socialist nationalists. That is one reason some scholars see it as an ideology with a small core that attaches itself to fuller ones.",
      {list:["**Strongest case:** a nation gives people a shared identity and trust in each other. That can support welfare states and democracy. The right of nations to rule themselves also freed many peoples from colonial rule.","**Main criticisms:** critics argue that nationalism can exclude minorities and migrants, and that it has fueled wars and violence. Ethnic forms are especially criticized for treating some citizens as outsiders."]}
    ]},
    {h:"Green politics", body:[
      "**[[green-politics|Green politics]]** puts **ecology** at the center. It argues that human societies depend on the natural world, that economic growth has limits, and that today’s choices must not harm future generations.",
      "The first green parties formed in the early 1970s. In 1972, the United Tasmania Group in Australia and the Values Party in New Zealand were among the first. The Global Greens, a network of green parties, first agreed a shared charter in Canberra in 2001. Its current version (2023) names eight core values. They include ecological wisdom (care for nature), social justice, equality, freedom and participatory democracy (democracy with wide participation). They also include nonviolence, sustainability and respect for diversity.",
      "Similar ideas also grew outside Europe. In the Andes, the Indigenous idea of *buen vivir* (in Quechua, *sumak kawsay*), a good life in harmony with nature, shaped Ecuador’s 2008 constitution. That constitution gives rights to nature itself (Article 71).",
      "Greens disagree among themselves. Some believe green technology and well-designed markets can protect nature while growth continues. Others argue that rich countries must move beyond growth itself, which International Studies discusses as [[limits-to-growth|limits to growth]].",
      {list:["**Strongest case:** environmental damage, such as climate change and loss of species, threatens everyone, especially the poorest and people not yet born. Other ideologies were built before these problems were understood.","**Main criticisms:** critics argue that some green policies raise costs for poorer households or cost jobs in some regions, and that poorer countries need growth to escape poverty. Some on the left say green politics pays too little attention to class. Greens answer with ideas such as a “just transition” that supports workers and regions affected by change."]}
    ]},
    {h:"Feminism", body:[
      "**Feminism** is a family of ideologies that seeks **equality between women and men**. It studies how gender shapes power. Unit 1 of the Social Science Primers introduced [[feminist-theory|feminist theory]], and Unit 3 introduced [[patriarchy]].",
      "Early texts include Mary Wollstonecraft’s *A Vindication of the Rights of Woman* (1792). Feminism has several strands:",
      {table:[["Strand","Main focus"],["Liberal feminism","Equal legal rights and equal opportunities: votes, education, jobs, pay"],["Socialist feminism","Links between gender inequality and economic inequality, including unpaid care work"],["Radical feminism","Male power as a basic part of society, at home too (“the personal is political”)"],["Intersectional feminism","How gender works together with race, class and other parts of who we are. Kimberlé Crenshaw named this [[intersectionality]] in 1989"]]},
      "Women’s movements around the world have built their own kinds of feminism. Examples are African, Latin American, Asian and Islamic feminisms. Many of them reject the idea that one model fits all.",
      {list:["**Strongest case:** for a long time, half of humanity was shut out of political power and many rights. Gender still shapes pay, safety and care work. Other ideologies claim equality as a value, but have not fully delivered it.","**Main criticisms:** some conservatives say feminism gives too little value to traditional family roles and to differences between the sexes. Inside feminism, some women from poorer countries and from minority groups add a different point. They say some feminism mainly shows the views of richer Western women."]}
    ]},
    {h:"The left–right scale", body:[
      "The **[[left-right-scale|left–right scale]]** comes from the seating in France’s National Assembly in 1789. Supporters of the king’s powers sat on the right of the president’s chair. Those who wanted bigger changes sat on the left.",
      "Today the scale has a common core. The Italian political philosopher Norberto Bobbio, in *Left and Right* (1994), argued that the main difference is attitude to **equality**. The left sees most inequalities as social and changeable, and wants to reduce them. The right sees many inequalities as natural, earned or hard to change, and gives more weight to order, tradition, freedom of markets or personal responsibility.",
      "The scale is useful. Surveys in many countries ask people to place themselves from 0 (left) to 10 (right), and most can do it. Parties can be compared on the same line, and changes can be tracked over time."
    ]},
    {h:"Why one line is not enough", body:[
      "One line mixes two different kinds of question:",
      {list:["**Economic questions:** how much should the state tax, spend and regulate?","**Social and cultural questions:** should society protect tradition, authority and the nation? Or should it put personal choice, variety and openness to the world first?"]},
      "People and parties can combine these in any way. So political scientists often use a **two-dimensional map**, also called a **[[political-spectrum|political spectrum]]** with two axes. Researchers who study European parties, such as Liesbet Hooghe and Gary Marks, use a second axis from **GAL** (green, alternative, libertarian) to **TAN** (traditional, authoritarian, nationalist). See [[gal-tan|GAL–TAN]].",
      {fig:'<svg viewBox="0 0 340 340"><defs><marker id="e2u17-l10-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><path class="d-ink" d="M30 170 L310 170" stroke-width="2" marker-start="url(#e2u17-l10-ar)" marker-end="url(#e2u17-l10-ar)"/><path class="d-ink" d="M170 40 L170 300" stroke-width="2" marker-start="url(#e2u17-l10-ar)" marker-end="url(#e2u17-l10-ar)"/><text class="s" x="170" y="24" text-anchor="middle">GAL: green, alternative, libertarian</text><text class="s" x="170" y="326" text-anchor="middle">TAN: traditional, authoritarian, nationalist</text><text class="s" x="30" y="192">economic</text><text class="s" x="30" y="206">left</text><text class="s" x="310" y="192" text-anchor="end">economic</text><text class="s" x="310" y="206" text-anchor="end">right</text><circle class="d-rose" cx="96" cy="100" r="14" stroke-width="2"/><text x="96" y="105" text-anchor="middle">A</text><circle class="d-gold" cx="96" cy="250" r="14" stroke-width="2"/><text x="96" y="255" text-anchor="middle">B</text><circle class="d-sage" cx="250" cy="100" r="14" stroke-width="2"/><text x="250" y="105" text-anchor="middle">C</text><circle class="d-lup" cx="250" cy="250" r="14" stroke-width="2"/><text x="250" y="255" text-anchor="middle">D</text></svg>', alt:"A cross-shaped map. The horizontal axis runs from economic left to economic right. The vertical axis runs from GAL (green, alternative, libertarian) at the top to TAN (traditional, authoritarian, nationalist) at the bottom. Four imaginary parties: A is economic left and GAL; B is economic left and TAN; C is economic right and GAL; D is economic right and TAN.", cap:"Four imaginary parties. A and B have the same economic position, so one left–right line would put them in the same place. The second axis shows how different they are."},
      {ex:"In an imaginary country, **Party A** wants higher taxes on the rich, more immigration and same-sex marriage. **Party B** also wants higher taxes on the rich, but wants less immigration and stronger traditional values.\nOn an economic left–right line, A and B are in the same place.\nOn the GAL–TAN axis, A is near GAL and B is near TAN.\nA voter who cares mainly about immigration would see them as opposites. One line hides that.", label:"Example: two parties, one line"}
    ]},
    {h:"Divides the scale misses, and populism", body:[
      "In many countries, the main political divide is not left versus right at all. It may be **religion**, **language**, **ethnicity**, **region**, the question of **independence** for part of the country, or loyalty to a particular **leader** or family. The meaning of “left” and “right” also changes with history. In some former communist countries, for example, “left” is linked with the old ruling parties.",
      "**[[populism|Populism]]** is another reason the scale has limits. International Studies, Unit 30 gives a widely used definition. Populism divides society into “the pure people” and “the corrupt elite”. It claims that politics should express the people’s will. It is a [[thin-centred-ideology|thin-centered ideology]]. That means it has a small core and joins with fuller ideologies. So there are left-wing populists, who attack economic elites, and right-wing populists, who often attack cultural or political elites and outsiders.",
      "Supporters say that populism gives a voice to citizens whom established parties ignore. Critics say that it can treat all opponents as enemies of the people and weaken courts, a free press and other checks on power.",
      {key:"Ideologies are families with strong cases and serious critics. The left–right scale is a useful shortcut built around equality, but one line mixes economic and cultural questions. Use a second axis, and remember that many countries’ main divides are something else entirely."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Anarchism means chaos and violence.","Most anarchists want order based on voluntary cooperation, not on the state."],["Left and right mean the same thing everywhere.","The core is about equality, but the meaning changes with each country’s history and main divides."],["Nationalism is always right-wing.","Nationalism has joined with ideas from the left and the right. It also drove many movements for independence."],["Populism is an ideology of the left (or of the right).","It is a thin-centered ideology found on both sides."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["anarchism","green-politics","left-right-scale","political-spectrum","gal-tan"]}
    ]}
   ],
   try:[
    {id:"e2u17-l10-x1", after:3, type:"match", q:"Match each statement to the ideological family it fits best.", pairs:[
      ["“Communities can run their own affairs through free agreement, without a state.”","Anarchism","Anarchists want voluntary cooperation in place of the state."],
      ["“Our people deserve their own state, free from foreign rule.”","Nationalism","Nationalists claim that a nation has the right to govern itself."],
      ["“Decisions today must not harm the planet for those not yet born.”","Green politics","Green politics cares about ecology and about future generations."],
      ["“Unpaid care work, mostly done by women, should count in how we measure the economy.”","Feminism","This is a typical claim of socialist feminists, and it’s about gender and economics."]]},
    {id:"e2u17-l10-x2", after:3, type:"mcq", q:"Which is the strongest **criticism** of anarchism that uses an idea from earlier in this unit?", options:[
      {t:"Large groups without a state may struggle with free riding, as on defense.", ok:true, why:"Lesson 8 showed that voluntary cooperation can break down in large groups. Anarchists reply that federations and community rules can solve this."},
      {t:"Anarchists want chaos.", why:"This is a misunderstanding, not a strong criticism. Most anarchists want order that’s based on free agreement."},
      {t:"Anarchism has never existed anywhere, in any group, at any time in the past.", why:"Some communities have run their own affairs. People debate whether this can work on a large scale."},
      {t:"Anarchism is the same as anarchy in International Relations.", why:"These are two different ideas. Anarchism is an ideology, and anarchy describes the system of states."}]},
    {id:"e2u17-l10-x3", after:5, type:"sort", q:"Imagine two parties, X and Y. Is each difference mainly **economic** or mainly **social and cultural**?", buckets:["Economic","Social and cultural"], items:[
      {t:"Party X wants a higher top income tax rate; Party Y wants a lower one.", b:0, why:"The parties disagree about taxes, and that’s an economic question."},
      {t:"Party X wants stricter immigration rules; Party Y wants more open ones.", b:1, why:"Immigration and the nation are cultural questions, so they belong on the cultural axis, called GAL–TAN."},
      {t:"Party X wants to privatize the railways; Party Y wants them public.", b:0, why:"The parties disagree about who should own an industry, and that’s an economic question."},
      {t:"Party X wants religion taught in public schools; Party Y does not.", b:1, why:"Religion and tradition are social and cultural questions."},
      {t:"Party X wants stronger police powers; Party Y wants more privacy protection.", b:1, why:"The social and cultural axis includes the question of how to balance authority and personal freedom."}]},
    {id:"e2u17-l10-x4", after:5, type:"mcq", q:"Two parties both want higher taxes on the rich. One wants more immigration and the other wants much less. What does this show?", options:[
      {t:"One left–right line can put them together, though they are far apart on cultural questions", ok:true, why:"This is why political scientists add a second axis, such as GAL–TAN."},
      {t:"They must belong to the same ideology", why:"The parties share an economic view, but they disagree sharply on cultural questions."},
      {t:"Immigration is not a political question", why:"Immigration is a major political question, and it’s a main part of the social and cultural axis."},
      {t:"The left–right scale is always useless", why:"The left–right scale is still useful for economic questions. It just isn’t enough by itself."}]},
    {id:"e2u17-l10-x5", after:6, type:"mcq", q:"A new movement says, “Ordinary people are honest; the political class is corrupt and has stolen power from the people.” It wants both higher spending on pensions and less immigration. Where does it fit?", options:[
      {t:"It is populism, joined to a left economic view and a TAN cultural view", ok:true, why:"The movement sets the people against the elite, and that’s the core of populism. It then adds positions from different places on the political map."},
      {t:"It must be a far-left party", why:"Less immigration is usually a TAN position, so this movement doesn’t fit neatly on one side."},
      {t:"It must be a far-right party", why:"Higher pension spending is usually a position of the economic left, so one label doesn’t fit."},
      {t:"It is anarchist, because it criticizes politicians", why:"Someone can criticize politicians without rejecting the state."}]},
    {id:"e2u17-l10-x6", after:6, type:"explain", q:"Explain to a friend why the left–right scale is useful but not enough, using one example.", size:"3–5 sentences", model:"The left–right scale has a clear core. The left wants to reduce inequality, and the right gives more weight to order, tradition or markets. So most people can place themselves on it. But it mixes economic questions with social and cultural ones. Two parties can both want higher taxes on the rich, yet one wants more immigration and the other much less. A second axis, such as GAL–TAN, shows that difference. In some countries the main divide is religion, language or region instead.", points:["Explains the core meaning (equality) or why the scale is useful","Says it mixes economic and cultural questions","Gives an example of two positions one line hides","Mentions a second axis or other national divides"]}
   ],
   apply:{intro:"These tasks help you read political maps carefully. Don’t write down or share your own position on any map.",
    tasks:[
     {t:"Place parties on two axes", how:["Choose any country and three of its parties.","For each party, read its view on one economic issue, such as taxes. Then read its view on one cultural issue, such as immigration or religion.","Sketch a two-axis map on paper and place each party. Note where one left–right line would mislead."], write:"Country… party 1: economic… cultural… party 2… party 3… where one line misleads…"},
     {t:"What divides politics here?", how:["Think about the country or region you know best.","Note whether its main divide is left versus right, or something else. Other divides can be religion, language, region, ethnic group, or loyalty to a leader.","Find one source, such as a news analysis or a textbook, that supports your view."], write:"Country or region… main divide… evidence… source…"}
    ],
    proof:"A sketch or notes that place three parties on two axes. A note on where one line misleads. A short note on the main divide in one country, with a source."},
   read:[{book:"ospol", where:"Chapter 3, sections 3.4 “Nationalism, Communism, Fascism, and Authoritarianism” and 3.6 “Contemporary Ideologies Further to the Political Left” (the parts on environmentalism and feminism), and 3.7 “Contemporary Ideologies Further to the Political Right” (the part “The Political Spectrum”)", note:"Read it after this lesson. Section 3.7 has a part on the political spectrum; compare it with the two-axis map here."}]
  },
  /* ===================== LESSON 11 · Theories of justice ===================== */
  {id:"e2u17-l11", title:"What is a just society? Rawls, Nozick and Sen", minutes:90,
   hook:{q:"You must choose the rules for a new society. But you will not know who you will be in it: rich or poor, healthy or sick, of which religion or gender. The philosopher John Rawls asked what you would choose. What did he think most people would do?", options:["Make sure the worst-off position is as good as possible","Make the richest people as rich as possible","Choose rules at random","Copy the rules of their own country"], answer:0, reveal:"**Protect the worst-off position.** Rawls called this thought experiment the “veil of ignorance”. Not knowing who you will be, you would want basic freedoms for all and a decent life even at the bottom. Not everyone agrees. This lesson compares Rawls with Robert Nozick, who put freedom and fair exchange first, and Amartya Sen, who asked what people are actually able to do and be."},
   goals:[
     "Explain utilitarianism and its main weakness",
     "Explain Rawls’s original position, veil of ignorance and two principles of justice",
     "Explain Nozick’s entitlement theory and his criticism of Rawls",
     "Explain Sen’s capability approach, and compare the three theories on the same case"
   ],
   learn:[
    {h:"Why justice is a political question", body:[
      {lead:"Lasswell asked who gets what. Political theory asks who **should** get what."},
      "Every society shares out income, wealth, opportunities, rights and burdens. Taxes, inheritance laws, school funding and health care all affect who gets what. A theory of justice tries to say which way of sharing is fair, and why.",
      "This is a **normative** question: it is about what should be, not what is (Lesson 12 looks at this difference). Political theorists answer with arguments, not experiments. Their arguments still matter in practice. They shape debates about tax, welfare, property and development everywhere.",
      "This lesson presents three of the most influential modern answers, plus an older one they all react to. As before, no theory is presented as the right one."
    ]},
    {h:"An older answer: utilitarianism", body:[
      "**[[utilitarianism|Utilitarianism]]**, developed by Jeremy Bentham and John Stuart Mill in the 1700s and 1800s, says the right choice produces the **greatest total happiness** (or well-being). A just society is the one where the sum of everyone’s well-being is highest.",
      "Its strength is that it counts everyone equally and looks at real effects on people’s lives. Its main weakness is that it only cares about the **total**. In principle, it could accept great suffering for a few people if many others gained a little more. Critics say this ignores that each person has their own life, which cannot simply be traded against others’.",
      {ex:"A city could build a highway that would save 100,000 commuters ten minutes a day. It would require forcing 200 families out of their homes with little compensation.\nA simple utilitarian sum might favor the highway, because the total gain is large.\nCritics would ask whether the 200 families’ losses can be outweighed by small gains to many others. Rawls’s theory, next, was built partly to answer this worry.", label:"Example: the problem with totals"}
    ]},
    {h:"Rawls: justice as fairness", body:[
      "The American philosopher **John Rawls** published *A Theory of Justice* in 1971. He called his view **[[justice-as-fairness|justice as fairness]]**.",
      "Rawls used a thought experiment, like the social contract (Lesson 6). Imagine people choosing the basic rules of their society in an **[[original-position|original position]]**. They stand behind a **[[veil-of-ignorance|veil of ignorance]]**: they don’t know their own sex, race, talents, religion, wealth or place in society. So they can’t choose rules that favor themselves.",
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="22" text-anchor="middle">Behind the veil: which society?</text><text class="s" x="170" y="40" text-anchor="middle">(you could be in any group)</text><text x="10" y="70">Society A</text><text class="s" x="10" y="92">Group 1</text><rect class="d-rose" x="70" y="80" width="22" height="16" stroke-width="1.5"/><text class="s" x="98" y="93">10</text><text class="s" x="10" y="114">Group 2</text><rect class="d-gold" x="70" y="102" width="110" height="16" stroke-width="1.5"/><text class="s" x="186" y="115">50</text><text class="s" x="10" y="136">Group 3</text><rect class="d-sage" x="70" y="124" width="198" height="16" stroke-width="1.5"/><text class="s" x="274" y="137">90</text><text class="s" x="10" y="158">total 150, lowest 10</text><text x="10" y="192">Society B</text><text class="s" x="10" y="214">Group 1</text><rect class="d-rose" x="70" y="202" width="66" height="16" stroke-width="1.5"/><text class="s" x="142" y="215">30</text><text class="s" x="10" y="236">Group 2</text><rect class="d-gold" x="70" y="224" width="88" height="16" stroke-width="1.5"/><text class="s" x="164" y="237">40</text><text class="s" x="10" y="258">Group 3</text><rect class="d-sage" x="70" y="246" width="132" height="16" stroke-width="1.5"/><text class="s" x="208" y="259">60</text><text class="s" x="10" y="282">total 130, lowest 30</text></svg>', alt:"Two imaginary societies, each with three equal-sized groups shown as bars. Society A: group 1 has 10, group 2 has 50, group 3 has 90; total 150, lowest 10. Society B: group 1 has 30, group 2 has 40, group 3 has 60; total 130, lowest 30.", cap:"Practice figures: incomes for three equal-sized groups. A simple utilitarian total favors A. Rawls argued that people behind the veil would choose B, because its worst-off group is better off."},
      "Rawls argued that people in this position would choose **two principles**:",
      {ol:["**Equal basic liberties for all**: freedom of speech, conscience, the vote, the person. These come first and cannot be traded for economic gains.","Inequalities of income and position are allowed only on two conditions. (a) Jobs and positions are open to all, with **fair equality of opportunity**. (b) The inequalities bring the **greatest benefit to the least advantaged**. Part (b) is the **[[difference-principle|difference principle]]**."]},
      "The difference principle does not demand full equality. A doctor may earn more than a cleaner, if that inequality also makes the worst-off better off, for example by making sure there are enough doctors. What it rules out is inequality that helps the top without helping the bottom.",
      {list:["**Strongest case:** it builds fairness into the rules by removing self-interest. It protects basic freedoms first. And it takes the luck of birth seriously, because nobody earns their starting point in life.","**Main criticisms:** Nozick (next) says it ignores how wealth was fairly earned. Communitarians, such as Michael Sandel, say real people cannot be separated from their communities and values. Feminist critics, such as Susan Moller Okin, asked why Rawls paid so little attention to justice inside the family. Sen argues it focuses too much on goods rather than on what people can do with them."]}
    ]},
    {h:"Nozick: justice as fair holdings", body:[
      "Rawls’s Harvard colleague **Robert Nozick** answered with *Anarchy, State, and Utopia* (1974). His view is a form of **[[libertarianism|libertarianism]]**. In political philosophy, this means putting individual freedom and property rights first, with a very small state.",
      "Nozick’s **[[entitlement-theory|entitlement theory]]** says a distribution is just if people got what they have in a just way. There are three parts: just **acquisition** (how things were first owned), just **transfer** (by free exchange or gift), and **rectification** (correcting past injustices such as theft). If every step was fair, the result is fair, however unequal it is.",
      {ex:"Nozick’s famous example uses a basketball star (he named the player Wilt Chamberlain). Start from any distribution you think is fair. Now a million fans each choose to pay 25 cents extra to watch the star play. At the end of the season, the star is much richer than everyone else.\nEach step was a free choice. Nozick asked: how can the result be unjust? To keep a fixed pattern, such as equality, the state would have to keep stopping free exchanges or taking money back. For Nozick, that interferes with liberty.", label:"Example: Nozick’s basketball star"},
      {list:["**Strongest case:** it respects people as owners of their own lives and work, and treats free exchange as legitimate. It warns that enforcing any fixed pattern needs constant state interference.","**Main criticisms:** critics say almost no real property has a clean history. Conquest, slavery and colonial seizure shaped many holdings, so correcting them would be a huge task. Others say luck in talent and birth makes “earned” wealth less earned than it looks. The theory also gives little help to people in desperate need."]}
    ]},
    {h:"Sen: what people can do and be", body:[
      "The Indian economist and philosopher **Amartya Sen** (Nobel Prize in economics, 1998) argued that both Rawls and Nozick look at the wrong thing. What matters is what people are actually **able to do and be**, as well as what they **have**. He called these **capabilities**. See {{amartya-sen}} and the {{capability-approach|capability approach}}.",
      "People turn resources into a good life in different ways. A person who uses a wheelchair may need more income than others to move around the same city. A pregnant woman needs more food. A person in a town without schools cannot use money to get an education. Equal resources can mean unequal freedom.",
      "Sen developed these ideas in *Development as Freedom* (1999) and *The Idea of Justice* (2009). He argued that we don’t need a perfect theory of a fully just society. We can still agree to remove clear injustices, such as famine or the denial of schooling to girls, by comparing real options. The philosopher Martha Nussbaum built a related list of central capabilities, such as health, education and taking part in political life.",
      {list:["**Strongest case:** it focuses on real lives and real differences between people, and links justice to development. Measures such as the Human Development Index draw on it.","**Main criticisms:** critics say it is hard to agree which capabilities matter most, and how to compare them. It also gives less exact guidance than Rawls’s principles."]}
    ]},
    {h:"One case, three theories", body:[
      {table:[["","Rawls","Nozick","Sen"],["Main question","What rules would people choose behind a veil of ignorance?","Did people acquire and transfer their holdings fairly?","What are people actually able to do and be?"],["On a large inequality","Acceptable only if it benefits the worst-off","Acceptable if it came from fair steps","Ask whether it limits some people’s real capabilities"],["Role of the state","Guarantee liberties and fair opportunity; reduce unhelpful inequality","Minimal: protect rights and enforce contracts","Expand people’s capabilities, such as health and education"]]},
      {ex:"A country debates a large tax on inheritances.\n**Rawls:** would people behind the veil choose it? Possibly yes, if it funds fair opportunity for children born poor.\n**Nozick:** a gift to your children is a just transfer. A heavy tax interferes with it, unless the wealth was unjustly acquired.\n**Sen:** what would the money do for people’s capabilities, such as schooling and health? Would the tax remove a clear injustice?\nEach theory points to different evidence and values. Political theory helps you see what the disagreement is really about.", label:"Example: an inheritance tax"},
      {key:"Theories of justice ask who should get what. Utilitarians look at total well-being, Rawls at fair rules chosen behind a veil of ignorance, Nozick at fair steps of acquisition and transfer, and Sen at what people can actually do and be."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Rawls wanted everyone to have the same income.","The difference principle allows inequality if it benefits the worst-off."],["Nozick did not care about injustice.","His theory includes rectifying past injustice; he argued that fair steps give fair results."],["Libertarianism in philosophy is the same as the “libertarian” end of GAL–TAN.","They overlap, but they are not the same. Nozick’s libertarianism is mainly about property and a very small state."],["Sen only cared about income.","He argued that income is a means; what matters is what people can do and be."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["utilitarianism","justice-as-fairness","original-position","veil-of-ignorance","difference-principle","libertarianism","entitlement-theory"]}
    ]}
   ],
   try:[
    {id:"e2u17-l11-x1", after:1, type:"mcq", q:"What is the main criticism of simple utilitarianism?", options:[
      {t:"It could accept great harm to a few for small gains to many.", ok:true, why:"Critics say that you can’t just trade one person’s life against the lives of others."},
      {t:"It does not count everyone equally, because it favors the rich and powerful.", why:"Utilitarianism does count everyone equally, and that’s one of its strengths."},
      {t:"It ignores people’s well-being.", why:"Utilitarianism measures people’s well-being, so it doesn’t ignore it."},
      {t:"It was invented in the 2000s.", why:"Bentham and Mill developed utilitarianism in the 1700s and 1800s."}]},
    {id:"e2u17-l11-x2", after:2, type:"number", q:"Use the imaginary societies in the diagram. Each has three groups of equal size. What is the **average income** in Society B (30, 40 and 60)? Round to two decimal places.", answer:43.33, tol:0.01, unit:"income units", why:"Add the three incomes and divide by 3: (30 + 40 + 60) ÷ 3 = 130 ÷ 3 = **43.33**. Society A’s average is 150 ÷ 3 = 50. So A has the higher average and total, but the lowest group is better off in B (30 versus 10). A simple utilitarian would prefer A. Rawls argued that people behind the veil would prefer B.", wrongs:[{v:130, tol:0.5, why:"You found the total. Divide it by the 3 groups to get the average."},{v:50, tol:0.01, why:"You found Society A’s average (150 ÷ 3). The question asks about Society B."},{v:40, tol:0.01, why:"This is the income of the middle group (the median), not the average. Add all three and divide by 3."}]},
    {id:"e2u17-l11-x3", after:2, type:"mcq", q:"Behind the veil of ignorance, why can’t people choose rules that favor themselves?", options:[
      {t:"Because they don’t know their own position, talents, sex, race or wealth", ok:true, why:"People don’t know who they’ll be, so they can’t choose rules out of self-interest."},
      {t:"Because a judge forbids it", why:"There’s no judge in the thought experiment. The veil itself stops people from favoring themselves."},
      {t:"Because everyone is equally rich", why:"People behind the veil don’t know whether they’re rich or poor."},
      {t:"Because they vote by secret ballot", why:"Rawls’s original position doesn’t include any voting."}]},
    {id:"e2u17-l11-x4", after:4, type:"match", q:"Match each idea to the thinker.", pairs:[
      ["Inequalities are allowed only if they benefit the least advantaged","Rawls","This is the difference principle, from A Theory of Justice (1971)."],
      ["A distribution is just if it came about through just acquisition and transfer","Nozick","This is the entitlement theory, from Anarchy, State, and Utopia (1974)."],
      ["Justice should look at what people are actually able to do and be","Sen","This is the capability approach, which Sen developed in Development as Freedom (1999)."],
      ["The right choice produces the greatest total well-being","Bentham","This is the main idea of utilitarianism."]]},
    {id:"e2u17-l11-x5", after:5, type:"sort", q:"Which theory does each argument about a new public health service fit best?", buckets:["Rawls","Nozick","Sen"], items:[
      {t:"Taxing people’s fairly earned income to fund it interferes with their liberty.", b:1, why:"Nozick argued that people may keep what they earned fairly, and that the state should interfere with it as little as possible."},
      {t:"People who did not know whether they would be born sick or healthy would choose to guarantee basic care.", b:0, why:"These people have to choose without knowing their own position. This is Rawls’s veil of ignorance."},
      {t:"Good health is a basic capability; without it, people can’t work, study or take part in community life.", b:2, why:"Sen looks at what people can really do and be."},
      {t:"It is justified if it makes the worst-off group better off.", b:0, why:"Rawls’s difference principle allows inequalities only if they help the worst-off group."},
      {t:"People with disabilities may need more resources to reach the same level of health and freedom.", b:2, why:"Sen points out that people need different amounts of resources to reach the same capabilities."}]},
    {id:"e2u17-l11-x6", after:5, type:"explain", q:"Explain how Rawls and Nozick would disagree about a large gap between rich and poor in a society, and why.", size:"3–5 sentences", model:"Rawls would ask whether the inequality benefits the least advantaged. If it doesn’t, the difference principle says it is unjust. People behind a veil of ignorance would not choose rules that leave the bottom worse off than necessary. Nozick would ask how the wealth was acquired and transferred. If each step was fair, for example free exchanges and gifts, the result is just however unequal it is, and redistributing it would interfere with liberty. So Rawls judges the pattern of outcomes, while Nozick judges the history of how holdings came about.", points:["States Rawls’s test (benefit to the least advantaged or the veil)","States Nozick’s test (fair acquisition and transfer)","Says Nozick sees redistribution as interfering with liberty","Contrasts outcomes or patterns with history or process"]}
   ],
   apply:{intro:"These tasks help you use theories of justice to think about real debates. Keep your notes private; the aim is to understand the arguments, not to choose a side.",
    tasks:[
     {t:"Behind the veil yourself", how:["Choose one rule in your society: how schools are funded, how health care is paid for, or how inheritance is taxed.","Imagine you don’t know your future income, health, family or region.","Write what rule you would choose, and why. Then write what Nozick would say about your choice."], write:"Rule… what I would choose behind the veil… why… Nozick’s reply…"},
     {t:"Look at capabilities in a report", how:["Open the latest Human Development Report summary on the UNDP website (hdr.undp.org).","Find which capabilities the Human Development Index measures, and the year of the data.","Note one thing the index cannot capture."], write:"Report year… capabilities measured… one thing it misses…"}
    ],
    proof:"Notes on one rule chosen from behind the veil, with Nozick’s reply. Notes on what the Human Development Index measures, and one thing it misses."},
   read:[{book:"ospol", where:"Chapter 2, section 2.1 “What Goals Should We Seek in Politics?” (the parts “Utilitarianism”, “Libertarianism” and “Rawls’s Theory of Justice”)", note:"Read it after this lesson. It also covers Marxism and non-Western critiques of these theories."}]
  },
  /* ===================== LESSON 12 · How political scientists know things ===================== */
  {id:"e2u17-l12", title:"How political scientists know things, and what comes next", minutes:90,
   hook:{q:"Imagine a study finds that countries with more newspapers per person tend to have less corruption. What can we safely conclude?", options:["Newspapers reduce corruption","The two go together, but something else, such as wealth or education, might explain both","Corruption makes people stop reading newspapers","Nothing at all, because politics can’t be studied with data"], answer:1, reveal:"**They go together, but we don’t yet know why.** Richer, more educated countries may have both more newspapers and less corruption. Or less corruption may let a free press grow. Telling a pattern from a cause is one of the central skills in political science. This last lesson shows how political scientists test claims, then points you to Unit 21."},
   goals:[
     "Tell empirical questions from normative ones, and explain how each is answered",
     "Describe the research cycle and the main methods political scientists use",
     "Tell a pattern from a cause with a political example, and use the method of difference",
     "Summarize what this unit covered and how Unit 21 builds on it"
   ],
   learn:[
    {h:"Two kinds of question", body:[
      {lead:"Lesson 1 noticed that political questions come in two kinds. Now look at them closely."},
      "**[[empirical-political-science|Empirical political science]]** asks what **is**: what happens, and why. Does compulsory voting raise turnout? Do coalition governments last for a shorter time than single-party ones? It answers with evidence, and its claims can be tested and shown wrong.",
      "**[[normative-political-theory|Normative political theory]]** asks what **ought** to be. Is compulsory voting fair? Should a government be limited? It answers with arguments about values, like the theories of justice in Lesson 11. International Relations, Unit 25, calls these [[normative-theory|normative theories]], and the Economics primer uses the same contrast between positive and normative statements.",
      {table:[["","Empirical","Normative"],["Asks","What is? Why?","What should be?"],["Example","Did a new voting law change turnout?","Should voting be compulsory?"],["Answered by","Evidence: data, cases, experiments","Arguments: reasons, principles, examples"],["Can be shown wrong by","New evidence","A better argument, or a hidden contradiction"]]},
      "Most real debates mix both. “We should lower the voting age to 16, because it would raise turnout for life” has a normative part (we should) and an empirical part (it would raise turnout). Good analysis separates them and checks each one with the right tools.",
      {ex:"Claim: “Term limits are good, because leaders who stay too long become corrupt.”\nNormative part: term limits are good.\nEmpirical part: leaders who stay longer become more corrupt. This can be checked with evidence from many countries.\nIf the evidence does not support the empirical part, the normative claim loses one of its reasons. It might still be supported by other reasons, such as fairness.", label:"Example: splitting a claim"}
    ]},
    {h:"The research cycle", body:[
      "Research about what is follows a cycle, as in other social sciences. Unit 1 of the Social Science Primers introduced [[theory]], [[hypothesis]] and [[variable]].",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e2u17-l12-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="90" y="8" width="160" height="44" rx="8" stroke-width="2"/><text x="170" y="35" text-anchor="middle">1. Question</text><rect class="d-sage" x="196" y="96" width="138" height="44" rx="8" stroke-width="2"/><text x="265" y="123" text-anchor="middle">2. Theory</text><rect class="d-gold" x="196" y="190" width="138" height="44" rx="8" stroke-width="2"/><text x="265" y="217" text-anchor="middle">3. Hypothesis</text><rect class="d-rose" x="90" y="278" width="160" height="44" rx="8" stroke-width="2"/><text x="170" y="305" text-anchor="middle">4. Data and test</text><rect class="d-panel" x="6" y="142" width="150" height="44" rx="8" stroke-width="2"/><text x="81" y="169" text-anchor="middle">5. Revise</text><path class="d-ink" d="M250 40 L270 92" stroke-width="2" marker-end="url(#e2u17-l12-ar)"/><path class="d-ink" d="M265 142 L265 186" stroke-width="2" marker-end="url(#e2u17-l12-ar)"/><path class="d-ink" d="M250 232 L230 274" stroke-width="2" marker-end="url(#e2u17-l12-ar)"/><path class="d-ink" d="M110 278 L90 190" stroke-width="2" marker-end="url(#e2u17-l12-ar)"/><path class="d-ink" d="M80 140 L100 56" stroke-width="2" marker-end="url(#e2u17-l12-ar)"/></svg>', alt:"A cycle of five boxes joined by arrows: 1, question; 2, theory; 3, hypothesis; 4, data and test; 5, revise; then back to the question.", cap:"The research cycle. Each answer leads to new questions, and findings are always open to revision."},
      {ol:["**Question:** something puzzling, such as why turnout is higher in some countries.","**Theory:** a general explanation, such as “people vote more when voting is easy”.","**Hypothesis:** a testable statement drawn from the theory: “countries that hold elections on rest days have higher turnout”.","**Data and test:** collect evidence and check whether it supports the hypothesis.","**Revise:** strengthen, change or drop the theory, and ask the next question."]},
      "Before testing, researchers must decide how to **measure** each idea. How do you measure “democracy”, “corruption” or “trust”? Different choices can give different results. Unit 21 shows how three well-known democracy indices measure democracy in different ways."
    ]},
    {h:"The main methods", body:[
      "Political scientists use many methods. Each fits some questions better than others.",
      {table:[["Method","What it does","Typical question"],["Case study","Studies one case in depth, often with documents and interviews","How did this country’s peace agreement come about?"],["Small-N comparison","Compares a few carefully chosen cases","Why did two similar countries end up with different party systems?"],["Large-N statistics","Looks for patterns across many cases with numbers","Is income linked to turnout across 100 countries?"],["Surveys","Ask many people the same questions","What share of citizens trust parliament?"],["Experiments","Randomly give a treatment to some people and compare","Does a reminder letter make people more likely to vote?"],["Natural experiments","Use an accident of history that works like a random split","Did a rule change in some regions, but not others, affect outcomes?"]]},
      "Unit 1 introduced the [[case-study|case study]]. International Studies covers [[large-n|large-N]] studies and the {{comparative-method|comparative method}}. Field experiments became common in political science in the early 2000s. An influential early example was a study by Alan Gerber and Donald Green in the United States (2000). They tested whether door-to-door visits, phone calls and letters made people more likely to vote. Interviews and close reading of texts are also important. They help researchers understand what political actions mean to the people involved.",
      {tip:"No method is best for everything. Strong research often combines methods: numbers to find a pattern, and cases or interviews to explain it."}
    ]},
    {h:"Correlation is not causation", body:[
      "When two things go together, they are **correlated**. That does not show that one causes the other. Unit 1 introduced [[correlation]] and [[causation]]. In politics, three problems appear again and again:",
      {list:["**A hidden third factor:** wealth might cause both more newspapers and less corruption.","**Reverse causation:** less corruption might allow a free press to grow, instead of the press reducing corruption.","**Chance:** with few cases, a pattern can appear by luck."]},
      {ex:"Claim: “Countries with more women in parliament spend more on health care. So electing more women raises health spending.”\nCheck 1, a third factor: richer countries with long welfare traditions may have both more women in parliament and higher health spending.\nCheck 2, reverse causation: a culture that values care work may both elect more women and spend more on health.\nBetter evidence: compare places where the share of women rose for a reason not linked to health policy, such as a new quota rule introduced suddenly. India’s rule reserving one-third of village council leader posts for women, rotated between villages, has been used this way by researchers.\nOnly then can we say more about cause.", label:"Example: testing a causal claim"}
    ]},
    {h:"Comparing cases: the method of difference", body:[
      "With only a few cases, political scientists often use the [[method-of-difference|method of difference]], an idea from the philosopher John Stuart Mill. Choose cases that are **alike in many ways but differ in the outcome**. Then look for the one important factor that also differs.",
      {ex:"Two imaginary neighboring countries, Norland and Sudland, share a language, a similar income level, a similar history and a parliamentary system.\nOutcome: Norland has two big parties; Sudland has six.\nWhat differs? Norland elects one member per district, where the candidate with the most votes wins. Sudland uses proportional representation.\nThe method of difference points to the electoral system as a likely cause. Unit 22 tests this idea, called Duverger’s law, and shows its limits.", label:"Example: two similar countries"},
      "The method has limits. Real countries never differ in only one way, and a few cases can mislead. So researchers check their idea on more cases, or with other methods.",
      {warn:"Political science is **probabilistic**: it finds what is likely under certain conditions, not laws that always hold. People also change their behavior when they learn about research, which makes politics harder to predict than physics."}
    ]},
    {h:"Looking back, and on to Unit 21", body:[
      "This unit built a toolkit for thinking about politics:",
      {list:["**Politics** is how groups make binding decisions despite disagreement (Lessons 1–2).","**Power** can be visible, hidden in the agenda, or built into what people want. **Authority** is power accepted as rightful. **Legitimacy** is why people accept it (Lessons 3–5).","**States** claim the only right to use force legally. Social contract theories and their critics ask why we should accept them. Collective action problems help explain why states and other groups exist (Lessons 6–8).","**Ideologies** offer different pictures of a good society. **Theories of justice** argue about who should get what (Lessons 9–11).","**Evidence** separates what is from what should be, and patterns from causes (Lesson 12)."]},
      "Unit 21 turns from ideas to **institutions**. It asks what a [[constitution]] does. It shows how [[federalism|federal]] and unitary states share power. It explains how [[parliamentary-system|parliamentary]] and [[presidential-system|presidential]] systems form and remove governments. It also compares democracies, autocracies and the mixed types in between. The ideas from this unit, especially authority, legitimacy and the social contract, will appear in every lesson.",
      {key:"Political scientists separate empirical questions from normative ones, test hypotheses with methods suited to the question, and treat correlation with care. Unit 21 uses these tools to study how states are built and governed."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Normative questions are just opinions.","They are answered with arguments that others can test for consistency and strength."],["If two things go together, one causes the other.","A third factor, reverse causation or chance may explain the pattern."],["Numbers are always more scientific than case studies.","Each method fits different questions. Strong research often combines them."],["Political science finds laws that always hold.","Its findings are probabilistic: what is likely under certain conditions."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["empirical-political-science","normative-political-theory"]}
    ]}
   ],
   try:[
    {id:"e2u17-l12-x1", after:0, type:"sort", q:"Is each question **empirical** or **normative**?", buckets:["Empirical","Normative"], items:[
      {t:"Did turnout rise after the country moved elections to a weekend?", b:0, why:"This question asks what happened, and you can check it with data, so it’s empirical."},
      {t:"Should 16-year-olds be allowed to vote?", b:1, why:"This question asks what ought to be, so it’s normative."},
      {t:"Do coalition governments last for a shorter time than single-party governments?", b:0, why:"You can answer this with evidence from many governments, so it’s empirical."},
      {t:"Is it fair for parliament to reserve seats for minority groups?", b:1, why:"This question asks about fairness, so it’s normative."},
      {t:"Are people with more education more likely to trust courts?", b:0, why:"You can measure this pattern, so the question is empirical."},
      {t:"Is a government that delivers growth but limits free speech legitimate?", b:1, why:"“Legitimate” is used in the normative sense here. The question asks whether this rule deserves to be accepted."}]},
    {id:"e2u17-l12-x2", after:1, type:"order", q:"Put the steps of the research cycle in order.", items:[
      {t:"Notice a puzzle: turnout differs a lot between similar countries", why:"Research starts when you notice something you can’t explain and ask a question about it."},
      {t:"Develop a general explanation: people vote more when voting is easy", why:"Next comes a theory, which offers a general explanation."},
      {t:"State a testable claim: countries with postal voting have higher turnout", why:"You get a hypothesis from the theory, and you can test it."},
      {t:"Collect turnout and voting-rule data and test the claim", why:"You can only collect the right data and test the claim once you have a hypothesis."},
      {t:"Revise the explanation in light of the results", why:"The findings help you improve the theory, and they lead to new questions."}]},
    {id:"e2u17-l12-x3", after:2, type:"match", q:"Match each research question to the method that fits it best.", pairs:[
      ["Does a text-message reminder make young people more likely to vote?","Experiment","You send reminders to a random group and not to the others. Then you can see the effect directly."],
      ["How did one country’s peace agreement come about?","Case study","You study one event in depth, using documents and interviews."],
      ["Is income linked to turnout across 120 countries?","Large-N statistics","With many cases and numbers, you can find a pattern."],
      ["What share of citizens trust their parliament?","Survey","In a survey, you ask a sample of people the same question."]]},
    {id:"e2u17-l12-x4", after:3, type:"spot", q:"Imagine a news story about a study. Tap the parts that **overstate** what the evidence shows.", ask:"overstates the evidence", parts:[
      {t:"Researchers compared 80 cities.", flag:false, why:"This just describes the study, so it’s fine."},
      " ",
      {t:"Cities with more public parks had higher voter turnout.", flag:false, why:"This reports a correlation as a pattern and doesn’t claim a cause, so it’s fine."},
      " ",
      {t:"This proves that building parks makes people vote.", flag:true, why:"A correlation doesn’t prove a cause. Richer cities might have both more parks and higher turnout."},
      " ",
      {t:"So every city in the world should build parks to save democracy.", flag:true, why:"This jumps from one pattern to a sweeping normative claim about all cities, without evidence of a cause."},
      " ",
      {t:"The authors say more research is needed.", flag:false, why:"This is a careful statement, and it fits the evidence."}]},
    {id:"e2u17-l12-x5", after:4, type:"mcq", q:"A researcher wants to use the method of difference to explain why one country had a military coup and another did not. Which pair of countries is the best choice?", options:[
      {t:"Two neighbors with similar history, income and institutions, one with a coup and one without", ok:true, why:"With the method of difference, you compare cases that are alike in many ways but have different outcomes."},
      {t:"Two very different countries on different continents that both had coups", why:"These countries have the same outcome and differ in many ways. That fits a different design, and it can’t isolate a cause."},
      {t:"Any two countries chosen at random", why:"Two random countries differ in too many ways, so you can’t point to one factor."},
      {t:"Only the country that had the coup", why:"You need at least two cases for this method, because you have to compare them."}]},
    {id:"e2u17-l12-x6", after:4, type:"explain", q:"A friend reads, “Countries with more women in parliament spend more on health, so electing women raises health spending.” Explain why this conclusion may not follow, and what better evidence would look like.", size:"3–5 sentences", model:"The claim is based on a correlation, which does not prove a cause. A third factor, such as wealth or a strong welfare tradition, might lead to both more women in parliament and more health spending. Reverse causation is also possible. A society that values care might both elect more women and spend more on health. Better evidence would compare places where the share of women rose for a reason not linked to health, such as a sudden quota rule. Then it would check whether spending changed.", points:["Says correlation is not causation","Names a possible third factor","Mentions reverse causation or chance","Describes better evidence (for example a quota rule or natural experiment)"]}
   ],
   apply:{intro:"These tasks help you read political claims like a researcher. They do not ask for your own views.",
    tasks:[
     {t:"Split a claim", how:["Find a political claim in a news story, speech or post.","Write its normative part (what should be) and its empirical part (what is, or what would happen).","Note what evidence would test the empirical part."], write:"Claim… normative part… empirical part… evidence that would test it…"},
     {t:"Check a causal claim", how:["Find a news story that says one political thing causes another.","Ask the three questions: could a third factor explain both? Could the cause run the other way? Could it be chance?","Note whether the story mentions any of these, and what method the research used."], write:"Story… claimed cause and effect… third factor? … reverse causation? … chance? … method used…"},
     {t:"Look ahead to Unit 21", how:["Go to constituteproject.org and open any country’s constitution.","Read its table of contents and list its main parts (for example rights, parliament, president, courts).","Keep the list; Unit 21 asks what each part does."], write:"Country… main parts of its constitution…"}
    ],
    proof:"One claim split into its “should” part and its “is” part, with the evidence needed. One claim about a cause, checked with three questions. A list of the main parts of one constitution."},
   read:[{book:"ospol", where:"Chapter 1, sections 1.4 “Normative Political Science” and 1.5 “Empirical Political Science”", note:"Read it after this lesson. Section 1.5 includes a video on motivated reasoning in politics."}]
  }
  ],
  checkpoint:["e2u17-q02","e2u17-q09","e2u17-q16","e2u17-q21","e2u17-q28","e2u17-q34","e2u17-q39","e2u17-q47","e2u17-q53","e2u17-q59","e2u17-q64","e2u17-q71"],
  cpBank:[
    {id:"e2u17-cp01", lesson:"e2u17-l1", level:1, q:"Oluwaseun studies how a ministry ran a new national vaccination program and whether it reached rural areas. Which subfield is this?", options:[
      {t:"Political theory, because it asks whether the program was fair", why:"Political theory argues about values such as fairness. Oluwaseun studies how a program was run and what it achieved."},
      {t:"Public policy and administration", ok:true, why:"This subfield studies how government programs are carried out and what they achieve."},
      {t:"International relations", why:"This program doesn’t involve relations across borders."},
      {t:"Political methodology", why:"Methodology builds the tools for research. Oluwaseun is using tools to study one program."}]},
    {id:"e2u17-cp02", lesson:"e2u17-l2", level:2, q:"A football club’s members argue about selling the stadium name to a sponsor, then vote yes. Which statement is accurate?", options:[
      {t:"Politics in the process view only", ok:true, why:"The members settled a shared decision although they disagreed, but no government was involved."},
      {t:"It is politics in both views, because a vote was held.", why:"A vote alone doesn’t make this part of government. The arena view only counts what happens in the public sphere."},
      {t:"It is not politics in any view, because it is about money and sponsors", why:"Lasswell’s “who gets what” is often about money, and the process view counts it as politics."},
      {t:"It is politics only if a court reviews the vote.", why:"Neither view says that a court has to be involved."}]},
    {id:"e2u17-cp03", lesson:"e2u17-l3", level:2, q:"In a company, staff never raise complaints about long hours. A researcher finds that new staff are told on day one that “complaining shows weakness here.” Which face of power does this point to?", options:[
      {t:"The first face: open decisions", why:"The staff and the company don’t openly fight over a decision, so this isn’t the first face."},
      {t:"The third face: shaping beliefs", ok:true, why:"New staff are taught this belief, so they don’t even want to complain."},
      {t:"Arendt’s power as people acting together in one group", why:"The staff aren’t acting together here. Someone is shaping what they believe."},
      {t:"Force and threats", why:"The company doesn’t threaten to harm anyone. It works through a belief, not through fear of punishment."}]},
    {id:"e2u17-cp04", lesson:"e2u17-l4", level:1, q:"Villagers accept a new court judge they have never met, because the constitution created the court and the judge was appointed properly. Which type of authority is this?", options:[
      {t:"Traditional", why:"This case doesn’t depend on custom or inheritance."},
      {t:"Charismatic", why:"The villagers have never met the judge, so they aren’t following the judge’s personal qualities."},
      {t:"Rational-legal", ok:true, why:"The villagers accept an office that was created and filled by rules."},
      {t:"Performance legitimacy, from good results", why:"Performance is a source of legitimacy, not one of Weber’s three types of authority."}]},
    {id:"e2u17-cp05", lesson:"e2u17-l5", level:3, q:"An imaginary country’s new leader took power legally, but citizens of two regions boycott every election and refuse to use national courts. Using Lessons 4 and 5, what is the best description?", options:[
      {t:"It is legal, but consent is weak in two regions.", ok:true, why:"Beetham’s third condition fails in those two regions. Legitimacy is a matter of degree, and it can vary by group."},
      {t:"The government is fully legitimate, because it followed the rules.", why:"Beetham’s test has three conditions, and legal validity is only one of them."},
      {t:"The government has charismatic authority in those regions.", why:"The question doesn’t suggest that people see the leader as extraordinary. These two regions reject the government."},
      {t:"The boycott proves the government will soon fall.", why:"Low legitimacy doesn’t tell you that a government will fall. Many governments last a long time with weak support."}]},
    {id:"e2u17-cp06", lesson:"e2u17-l6", level:2, q:"After a hurricane, a town has no working police for two weeks. Residents share food and set up night watches. A writer says this proves one thinker right. Which thinker’s picture fits best?", options:[
      {t:"Hobbes, because life became a war of all against all", why:"The residents cooperated, and that’s the opposite of Hobbes’s picture."},
      {t:"Locke: decent people, but no fair judge", ok:true, why:"In Locke’s state of nature, people are decent and have rights, but there’s no impartial judge."},
      {t:"Weber, because the state kept its monopoly of force", why:"The town had no police, so the state wasn’t using force there."},
      {t:"Nozick, because property was justly transferred", why:"Nozick writes about what makes it just to own something, not about life without a state."}]},
    {id:"e2u17-cp07", lesson:"e2u17-l7", level:2, q:"Ravi says, “I take part in elections and public debates, so I have a reason to accept laws even when my side loses.” Which ground for obligation is this?", options:[
      {t:"Tacit consent, because he lives in the country and uses it", why:"You give tacit consent by staying in a country or using its public services. Ravi talks about taking part in decisions."},
      {t:"Democratic participation", ok:true, why:"Ravi takes part in how laws are made, so he has a reason to accept the results."},
      {t:"Hypothetical consent", why:"Ravi talks about what he really does, not about what he would agree to."},
      {t:"Philosophical anarchism", why:"Philosophical anarchists say there’s no general duty to obey. Ravi accepts one."}]},
    {id:"e2u17-cp08", lesson:"e2u17-l8", level:3, q:"Practice figures: a rule would give 2 shipping firms 18 million a year in total and cost 9 million taxpayers 2 each. The firms lobby; the taxpayers do nothing. Which explanation joins Lessons 3 and 8 best?", options:[
      {t:"Concentrated gains, and an issue kept off the agenda", ok:true, why:"Olson explains why the firms have an advantage. The second face of power explains why the issue may never be debated."},
      {t:"Taxpayers lose 18 million, so they will surely organize.", why:"Each taxpayer loses only 2, and most people won’t act for so little."},
      {t:"The firms have charismatic authority over taxpayers.", why:"Charisma is about belief in a leader. This case is about incentives."},
      {t:"It shows the tragedy of the commons.", why:"No one is overusing a shared resource here. A few firms gain a lot, and the cost is spread over many people."}]},
    {id:"e2u17-cp09", lesson:"e2u17-l9", level:3, q:"A party says: “Keep private businesses. Fund free universities and public health care through higher taxes on the rich. Protect workers’ rights to organize.” A newspaper abroad calls it “far-left socialist.” What is the most accurate reply?", options:[
      {t:"It fits social democracy, which reforms capitalism.", ok:true, why:"The party keeps private business and adds welfare and labor rights, and that’s social democracy. Labels from abroad can be misleading."},
      {t:"It is revolutionary socialism, because it raises taxes.", why:"Revolutionary socialism seeks to overthrow capitalism. This party keeps private businesses."},
      {t:"It is classical liberalism, because it keeps markets.", why:"Classical liberals want a small state and low taxes, not a large welfare state."},
      {t:"It is conservative, because it protects existing businesses.", why:"The party’s main aims are equality and security through welfare, not tradition."}]},
    {id:"e2u17-cp10", lesson:"e2u17-l10", level:2, q:"In an imaginary country, Party P wants lower taxes and more open immigration. Party Q wants lower taxes and much less immigration. Where are they on a two-axis map?", options:[
      {t:"Both economic right; P nearer GAL", ok:true, why:"Both parties want lower taxes, so they share an economic view. They differ on the cultural axis."},
      {t:"Both on the economic left; P nearer TAN", why:"Parties on the economic right want lower taxes. Open immigration is nearer GAL."},
      {t:"Exactly the same point, because both want lower taxes", why:"On a single line, the two parties would be in the same place, but the second axis separates them."},
      {t:"P on the left and Q on the right of the economic axis", why:"The parties agree on taxes, so they’re close to each other on the economic axis."}]},
    {id:"e2u17-cp11", lesson:"e2u17-l11", level:3, q:"A country can choose Policy 1 or Policy 2. Policy 1 raises average income but lowers the income of the poorest tenth. Policy 2 raises average income less but helps the poorest tenth. Using Lessons 11 and 12, which statement is accurate?", options:[
      {t:"The choice is normative; Rawls would favor Policy 2.", ok:true, why:"It’s a normative question which policy is better. Rawls looks at the worst-off, so he would favor Policy 2. A simple utilitarian looks at totals and might favor Policy 1."},
      {t:"Rawls would favor Policy 1, because averages matter most.", why:"Rawls’s difference principle is about the least advantaged, not about averages."},
      {t:"Nozick would favor Policy 2, because it helps the poor.", why:"Nozick asks how people got what they own, not which pattern helps the poor."},
      {t:"It is an empirical question, so data alone can settle which policy is better.", why:"Data can show the effects of each policy. But the choice between them depends on values, and that part is normative."}]},
    {id:"e2u17-cp12", lesson:"e2u17-l12", level:1, q:"Which statement is **empirical**?", options:[
      {t:"Every citizen ought to vote.", why:"The word “ought” makes this statement normative."},
      {t:"Turnout among people under 25 fell between two elections.", ok:true, why:"This statement describes what happened, and you can check it with data."},
      {t:"It is unfair that some regions have fewer polling stations.", why:"This statement judges what is fair, so it’s normative."},
      {t:"Governments should make voting easier.", why:"The word “should” makes this statement normative."}]}
  ],
  codex:[
    {id:"what-is-politics", title:"What politics is", aka:["definitions of politics","who gets what, when, how"], tags:["political science","foundations"], summary:"Politics is how groups make decisions that bind their members despite disagreement. Lasswell, Easton and Crick each stress a different side of it.",
     levels:{
      starter:["**Politics** is how a group makes decisions that everyone in it must follow, even though people want different things. A family choosing where to live, a village sharing water and a parliament passing a budget all involve politics in this wide sense.","Two things are needed. People must **disagree**, and they must **need to decide together**. Without disagreement, there is nothing to settle. Without a shared decision, everyone could go their own way.","Politics includes conflict. It is also how people cooperate: they make deals, agree on rules and accept results they don’t like, without violence.",{key:"Politics is the activity of settling shared decisions when people disagree."}],
      builder:[{table:[["Thinker","Definition","What it helps you see"],["Harold Lasswell (1936)","Who gets what, when, how","Winners and losers"],["David Easton (1953)","The authoritative allocation of values for a society","Binding decisions, usually by government"],["Bernard Crick (1962)","Settling different interests by discussion and compromise","The line between politics and force"]]},"Political scientists also separate a narrow **arena** view, in which politics happens in government and the public sphere, from a broad **process** view, in which politics happens wherever power shapes shared decisions, including families and workplaces. The broad view was important to the women’s movement’s slogan “the personal is political”.","The OpenStax textbook suggests looking at three things in any political event: the **rules** (written, or de jure, and in practice, or de facto), the **reality** of the situation, and the **choices** people make."],
      pro:["Each definition has costs. Lasswell’s is broad enough to include almost any distribution, so it does not tell you where politics stops. Easton’s ties politics to authoritative decisions, which fits states well but can miss power outside government. Crick’s is partly normative: it treats politics as a valuable alternative to force, so a dictatorship may have little “politics” in his sense, even though political scientists study it.","Adrian Leftwich’s arena–process distinction is a useful check. Before comparing studies, ask which view each one uses. A study of “politics in the workplace” and a study of “politics in parliament” may use the word in different senses.","The rules–reality–choices frame links political theory and empirical work. Rules and reality set the options; choices are what actors do with them. Many debates in comparative politics, such as how much institutions matter compared with leaders, are debates about the weight of each part."]},
     related:["political-ideologies","social-contract-theories","power-authority"], read:[{book:"ospol", where:"Chapter 1, section 1.1 “Defining Politics: Who Gets What, When, Where, How, and Why?”"}],
     sources:[{t:"OpenStax, Introduction to Political Science, 1.1 Defining Politics: Who Gets What, When, Where, How, and Why?", url:"https://openstax.org/books/introduction-political-science/pages/1-1-defining-politics-who-gets-what-when-where-how-and-why"}], checked:"2026-12"},
    {id:"political-ideologies", title:"Political ideologies", aka:["ideology","the left–right scale"], tags:["political science","ideas"], summary:"Connected sets of beliefs about how society works, how it should work and how to get there. Each is a family with internal debates.",
     levels:{
      starter:["A **political ideology** is a set of connected beliefs about politics. It usually has three parts: a picture of how society works now, a picture of a better society, and a plan for getting there.","The main families include liberalism, conservatism, socialism, social democracy, anarchism, nationalism, green politics and feminism. Each is a family, not a single rule book. Members share core values but disagree about much else.","Ideology labels travel badly. “Liberal” means center-left in the United States, but the Liberal Party in Australia is the main center-right party.",{key:"Look at what a party or movement actually proposes, not only at its label."}],
      builder:[{table:[["Family","Core value","Classic text or thinker"],["Liberalism","Individual freedom","Locke; J. S. Mill, On Liberty (1859)"],["Conservatism","Tradition, gradual change","Burke, Reflections on the Revolution in France (1790)"],["Socialism","Equality, cooperation","Marx and Engels, The Communist Manifesto (1848)"],["Social democracy","Reformed capitalism, welfare","Eduard Bernstein (around 1899)"],["Anarchism","Voluntary cooperation without the state","Proudhon (1840), Kropotkin (1902)"],["Green politics","Ecology, future generations","Global Greens Charter (2001)"],["Feminism","Gender equality","Wollstonecraft (1792)"]]},"The **left–right scale** comes from seating in France’s National Assembly in 1789. Norberto Bobbio argued that its core is attitude to equality. Because one line mixes economic and cultural questions, researchers often add a second axis, such as GAL–TAN (green, alternative, libertarian versus traditional, authoritarian, nationalist)."],
      pro:["Ideologies can be studied empirically (who holds them, how coherent they are, how they change) or normatively (are their values defensible?). Surveys show that many citizens hold views that do not line up neatly with one family; political elites are usually more consistent than voters.","Some ideologies are described as “thin-centered”: they have a small core that attaches to fuller ones. Nationalism and populism are common examples. That is why there are left-wing and right-wing forms of both.","When comparing countries, check three things: the economic positions, the cultural positions and the history of each party. In many countries the main divide is not left versus right at all but religion, language, region, ethnicity or independence. Party position data, such as expert surveys of parties, help researchers place parties on several dimensions at once."]},
     related:["what-is-politics","theories-of-justice","feminist-theory"], read:[{book:"ospol", where:"Chapter 3 “Political Ideology”, sections 3.3–3.7"}],
     sources:[{t:"OpenStax, Introduction to Political Science, 3.3 The Development of Varieties of Liberalism", url:"https://openstax.org/books/introduction-political-science/pages/3-3-the-development-of-varieties-of-liberalism"},{t:"Global Greens: The Charter", url:"https://globalgreens.org/about/charter/"}], checked:"2026-12"},
    {id:"social-contract-theories", title:"Social contract theories", aka:["the social contract","contractarianism","state of nature"], tags:["political theory","the state"], summary:"Thought experiments that justify the state by asking what people in a state of nature would agree to. Hobbes, Locke and Rousseau give different answers.",
     levels:{
      starter:["Why should anyone accept a government? Social contract thinkers imagine a **state of nature**, a world without government, and ask what people living there would agree to.","Their answer is a **social contract**: people give up some freedom in exchange for security and rights. It is a thought experiment, not a real event in history.","Three famous versions differ. **Hobbes** feared chaos and wanted a very strong ruler. **Locke** wanted a limited government that protects rights and can be replaced. **Rousseau** wanted the people as a whole to make laws for the common good.",{key:"The social contract asks what kind of state reasonable people would agree to, and why."}],
      builder:[{table:[["","Hobbes","Locke","Rousseau"],["Book","Leviathan (1651)","Two Treatises of Government (1689)","The Social Contract (1762)"],["State of nature","War of all against all","Rights, but no fair judge","Free, later corrupted by inequality"],["Result","Near-absolute sovereign","Limited government by consent","Sovereignty of the people (general will)"]]},"Consent is the key idea. Locke said people consent **tacitly** by staying and using public goods. David Hume (1748) replied that staying is not real consent if leaving is very hard, like a man carried onto a ship while asleep.","Similar questions about rulers’ duties appear in other traditions, such as the Mandate of Heaven in China and the destoolment of chiefs among the Akan of Ghana."],
      pro:["Modern contract theory is often **hypothetical**: Rawls asked what principles people would choose behind a veil of ignorance. Critics reply that a hypothetical agreement binds no one; defenders say it shows which principles are fair.","Three strong critiques ask who the contract left out. Carole Pateman’s *The Sexual Contract* (1988) argued that it hid men’s rule over women. Charles W. Mills’s *The Racial Contract* (1997) argued that in practice it applied fully only to white Europeans. Anarchists argue that no state rests on real consent.","Other answers to political obligation avoid consent: fair play (H. L. A. Hart, 1955), the natural duty to support just institutions, and democratic participation. Each has its own problems, and most theorists accept limits to the duty to obey, as debates on civil disobedience show."]},
     related:["thomas-hobbes","john-locke","theories-of-justice","the-state"], read:[{book:"ospol", where:"Chapter 3, section 3.2 “The Laws of Nature and the Social Contract”"}],
     sources:[{t:"OpenStax, Introduction to Political Science, 3.2 The Laws of Nature and the Social Contract", url:"https://openstax.org/books/introduction-political-science/pages/3-2-the-laws-of-nature-and-the-social-contract"},{t:"Stanford Encyclopedia of Philosophy: Hobbes’s Moral and Political Philosophy", url:"https://plato.stanford.edu/entries/hobbes-moral/"}], checked:"2026-12"},
    {id:"theories-of-justice", title:"Theories of justice", aka:["distributive justice","Rawls, Nozick and Sen"], tags:["political theory","justice"], summary:"Arguments about who should get what. Utilitarians look at totals, Rawls at fair rules behind a veil of ignorance, Nozick at fair holdings, Sen at capabilities.",
     levels:{
      starter:["Every society shares out income, opportunities, rights and burdens. A theory of justice asks which way of sharing is fair.","**Utilitarians** say the best choice gives the greatest total well-being. **John Rawls** asked what rules people would choose if they didn’t know who they would be. **Robert Nozick** said a result is fair if people got their holdings by fair steps. **Amartya Sen** asked what people are actually able to do and be.","These are normative theories: they are argued with reasons, not proved with data. They still shape real debates about tax, welfare and development.",{key:"Theories of justice disagree about what to look at: totals, fair rules, fair history or real capabilities."}],
      builder:[{table:[["Theory","Main test","Main criticism"],["Utilitarianism","Greatest total well-being","May sacrifice a few for small gains to many"],["Rawls, A Theory of Justice (1971)","Rules chosen behind a veil of ignorance; equal liberties; the difference principle","Ignores how wealth was earned (Nozick); ignores community (communitarians)"],["Nozick, Anarchy, State, and Utopia (1974)","Just acquisition, just transfer, rectification","Few holdings have a clean history; gives little help to people in need"],["Sen, Development as Freedom (1999), The Idea of Justice (2009)","What people can do and be","Hard to agree which capabilities matter most"]]},"Rawls’s **difference principle** allows inequalities only if they benefit the least advantaged. Nozick’s basketball-star example asks how free exchanges can produce an unjust result."],
      pro:["Rawls’s two principles are ordered: equal basic liberties come first and cannot be traded for economic gain. The second principle combines fair equality of opportunity with the difference principle. In later work, *Political Liberalism* (1993), Rawls asked how people with different religions and moral views can share fair rules.","Critics come from several sides. Michael Sandel argued that Rawls’s choosers are cut off from the communities that make people who they are. Susan Moller Okin asked why justice should stop at the family. Sen argued that a perfect theory is not needed to remove clear injustices, and that resources are only means.","Martha Nussbaum developed a list of central capabilities. The Human Development Index, which UNDP has published since 1990, draws on the capability approach. It measures health, education and income, which is far narrower than the full idea."]},
     related:["political-ideologies","social-contract-theories","amartya-sen","capability-approach"], read:[{book:"ospol", where:"Chapter 2, section 2.1 “What Goals Should We Seek in Politics?”"}],
     sources:[{t:"OpenStax, Introduction to Political Science, 2.1 What Goals Should We Seek in Politics?", url:"https://openstax.org/books/introduction-political-science/pages/2-1-what-goals-should-we-seek-in-politics"},{t:"Stanford Encyclopedia of Philosophy: John Rawls", url:"https://plato.stanford.edu/entries/rawls/"}], checked:"2026-12"},
    {id:"thomas-hobbes", title:"Thomas Hobbes", aka:["Hobbes","Leviathan"], tags:["thinker","political theory"], summary:"English philosopher (1588–1679) whose Leviathan (1651) argued that people should give nearly all power to a sovereign to escape a war of all against all.",
     levels:{
      starter:["**Thomas Hobbes** was an English philosopher who lived from 1588 to 1679. He lived through the English Civil War, and that experience shaped his ideas.","In *Leviathan* (1651), he asked what life would be like with no government. His answer was famous: a “war of every man against every man”, in which life is “solitary, poor, nasty, brutish, and short”.","To escape this, Hobbes said, people should agree to give almost all their freedom to a powerful ruler, the **sovereign**, whose job is to keep peace.",{key:"Hobbes put order first: even a harsh ruler is better than civil war."}],
      builder:["Hobbes started from a picture of people as roughly equal in strength and cunning, competing for scarce things and fearful of each other. Without a common power, nobody can trust others, so nobody can farm, trade or build safely.","The **social contract** in Hobbes is an agreement among subjects to authorize a sovereign, one person or an assembly. The sovereign is not a party to the contract, so subjects cannot claim the sovereign broke it. Subjects keep only the right to defend their own lives.","Hobbes’s ideas are used today in international relations, where realists compare the lack of a world government to a Hobbesian state of nature, and in debates about why order comes before other political goods."],
      pro:["Critics have pressed several points. Locke asked why people would escape danger from each other by giving unlimited power to one ruler, who could be the greatest danger of all. Others note that Hobbes’s state of nature describes competitive adults and ignores families and cooperation.","Defenders reply that Hobbes identified a real problem: without trusted rules and enforcement, cooperation breaks down. Modern game theory, such as the prisoner’s dilemma, gives formal versions of his argument. Some scholars also read Hobbes as more liberal than his reputation, because his sovereign exists to protect subjects’ lives and peace.","*Leviathan* was published in English in 1651, with a revised Latin version in 1668."]},
     related:["social-contract-theories","john-locke","the-state"], read:[{book:"ospol", where:"Chapter 3, section 3.2 “The Laws of Nature and the Social Contract” (the part “Thomas Hobbes”)"}],
     sources:[{t:"Stanford Encyclopedia of Philosophy: Hobbes’s Moral and Political Philosophy", url:"https://plato.stanford.edu/entries/hobbes-moral/"}], checked:"2026-12"},
    {id:"john-locke", title:"John Locke", aka:["Locke","Two Treatises of Government"], tags:["thinker","political theory"], summary:"English philosopher (1632–1704) who argued that government rests on consent and exists to protect natural rights to life, liberty and property.",
     levels:{
      starter:["**John Locke** was an English philosopher who lived from 1632 to 1704. His *Two Treatises of Government* was published in 1689.","Locke believed people have **natural rights** to life, liberty and property, even without a government. The problem without government is that there is no fair judge to settle disputes.","So people agree to create a government with a limited job: to protect their rights. Government rests on the **consent of the governed**. If it seriously abuses its power, the people may resist and replace it.",{key:"For Locke, government is limited, based on consent and answerable to the people."}],
      builder:["Locke’s ideas became central to liberalism. They influenced later revolutions and documents, including the American Declaration of Independence (1776), and the wider idea that rulers answer to the people.","Locke also wrote *A Letter Concerning Toleration* (1689), which argued that the state should not force religious belief. Toleration became another core liberal value.","Because most people never openly agree to their government, Locke said they give **tacit consent** by living in a country, owning property or using its roads. This idea has been strongly criticized, most famously by David Hume."],
      pro:["Critics raise several issues. Locke’s theory of property, in which people gain ownership by mixing their labor with land, was used to justify taking land from Indigenous peoples in the Americas who did not farm it in European ways. Locke himself invested in the Royal African Company, which traded enslaved Africans. Scholars debate how these facts should affect our reading of his theory.","Others question whether tacit consent is consent at all, and whether property should be as central as Locke made it. Social liberals and socialists argue that formal rights mean little without the means to use them.","Defenders argue that Locke’s core ideas, limited government, consent and a right to resist abuse, have been extended to people he excluded, and that this shows their power."]},
     related:["social-contract-theories","thomas-hobbes","political-ideologies"], read:[{book:"ospol", where:"Chapter 3, section 3.2 “The Laws of Nature and the Social Contract” (the part “John Locke”)"}],
     sources:[{t:"Stanford Encyclopedia of Philosophy: Locke’s Political Philosophy", url:"https://plato.stanford.edu/entries/locke-political/"},{t:"Aeon: Does Locke’s entanglement with slavery undermine his philosophy?", url:"https://aeon.co/essays/does-lockes-entanglement-with-slavery-undermine-his-philosophy"}], checked:"2026-12"},
    {id:"max-weber-politics", title:"Max Weber on politics", aka:["Politics as a Vocation","Weber’s three types of authority"], tags:["thinker","power","the state"], summary:"Weber defined the state by its monopoly of legitimate force and described traditional, charismatic and rational-legal authority.",
     levels:{
      starter:["**Max Weber** (1864–1920) was a German sociologist and political economist. Unit 1 introduced him in {{max-weber}}. This entry covers his ideas about politics.","In a 1919 lecture in Munich, “Politics as a Vocation”, he defined the **state** as a community that successfully claims the monopoly of the legitimate use of physical force within a territory.","He also asked why people accept rule. He named three types of legitimate authority: **traditional** (custom), **charismatic** (belief in an extraordinary leader) and **rational-legal** (rules and offices).",{key:"For Weber, states rest on legitimate force, and lasting rule rests on people’s belief that it is legitimate."}],
      builder:[{table:[["Type","People obey because…","Weakness"],["Traditional","It has always been this way","Can exclude people and resist change"],["Charismatic","The leader seems extraordinary","Unstable; crisis when the leader dies"],["Rational-legal","Rules created the office","Can become a rigid “iron cage” of rules"]]},"Weber called these **ideal types**: pure models for analysis. Real cases mix them. He also described the **routinization of charisma**: movements survive their founders by turning personal authority into rules and offices."],
      pro:["Weber’s idea of legitimacy is **empirical**: rule is legitimate when people believe it is. This lets researchers compare very different regimes, but critics say it cannot tell real acceptance from belief produced by propaganda or fear. David Beetham’s three conditions (1991) tried to combine belief with standards.","In “Politics as a Vocation”, Weber also contrasted an ethic of conviction (acting on principle whatever the result) with an ethic of responsibility (answering for the likely results). He argued that a mature politician needs both.","Much of Weber’s writing on authority appears in *Economy and Society*, published after his death (1921–22). Translators render his German term *Herrschaft* as “domination”, “authority” or “rule”, which affects how his ideas read in English."]},
     related:["max-weber","power-authority","hannah-arendt","the-state"], read:[{book:"ospol", where:"Chapter 13, section 13.1 “Contemporary Government Regimes: Power, Legitimacy, and Authority”"}],
     sources:[{t:"Stanford Encyclopedia of Philosophy: Max Weber", url:"https://plato.stanford.edu/entries/weber/"},{t:"OpenStax, Introduction to Political Science, 13.1 Contemporary Government Regimes", url:"https://openstax.org/books/introduction-political-science/pages/13-1-contemporary-government-regimes-power-legitimacy-and-authority"}], checked:"2026-12"},
    {id:"hannah-arendt", title:"Hannah Arendt", aka:["Arendt","On Violence"], tags:["thinker","power"], summary:"German-born American political thinker (1906–1975) who saw power as people acting together and contrasted it with violence.",
     levels:{
      starter:["**Hannah Arendt** was born in Germany in 1906 and died in New York in 1975. She left Germany after the Nazis came to power and later became an American citizen.","She is known for studying the worst political crimes of the 1900s and for thinking about what makes political life free. Her books include *The Origins of Totalitarianism* (1951), *The Human Condition* (1958) and *On Violence* (1970).","Arendt saw **power** as the ability of people to act together. Power belongs to a group, not to one person. **Violence** is different: it uses tools, such as weapons, to force people.",{key:"For Arendt, violence often appears when power, meaning people’s support, has gone."}],
      builder:["Arendt’s view differs from Max Weber’s and Robert Dahl’s, which treat power as getting your way over others. She argued that this view confuses power with command and obedience. For her, real power comes from people agreeing to act together, as in a peaceful mass movement or the founding of a republic.","This has a practical side. A government that has lost the support of its officials and citizens may still control weapons, but in Arendt’s sense its power is gone. Violence can destroy power, she wrote, but it cannot create it.","In *The Human Condition*, Arendt described **action**, people speaking and acting together in public, as the core of political life."],
      pro:["Critics say Arendt’s definition of power is too narrow and too positive. It leaves out the hidden forms of power that Bachrach and Baratz or Lukes described. Others note that violence and power often work together in practice.","Her report on the trial of Adolf Eichmann, *Eichmann in Jerusalem* (1963), introduced the phrase “the banality of evil”. It caused strong controversy and is still debated by historians.","Arendt remains important for debates about totalitarianism, refugees and statelessness, which she called the loss of “the right to have rights”, and civil disobedience."]},
     related:["max-weber-politics","power-authority","what-is-politics"], read:[{book:"ospol", where:"Chapter 1, section 1.2 “Public Policy, Public Interest, and Power”"}],
     sources:[{t:"Stanford Encyclopedia of Philosophy: Hannah Arendt", url:"https://plato.stanford.edu/entries/arendt/"}], checked:"2026-12"}
  ],
  terms:[
    {id:"political-science", term:"Political science", def:"The careful, organized study of how shared decisions are made, especially by governments, and what follows from them.", codex:"what-is-politics"},
    {id:"political-theory", term:"Political theory", def:"The subfield that studies ideas about power, freedom, equality and justice, and argues about what should be.", codex:"theories-of-justice"},
    {id:"public-policy", term:"Public policy", def:"What governments decide to do, or not do, about a problem, and the study of how those decisions are made, carried out and judged."},
    {id:"politics", term:"Politics", def:"The activity by which a group makes decisions that bind its members, even though they disagree.", codex:"what-is-politics"},
    {id:"political-power", term:"Political power", def:"Power over public decisions, such as laws, budgets and rules that apply to a whole community.", codex:"power-authority"},
    {id:"routinization-of-charisma", term:"Routinization of charisma", def:"Weber’s term for how a movement survives its founder: personal authority is turned into rules, offices and ways of choosing successors.", codex:"max-weber-politics"},
    {id:"legitimacy", term:"Legitimacy", def:"Being accepted as having the right to rule and be obeyed. It can mean what people believe (empirical) or what moral standards require (normative).", codex:"max-weber-politics"},
    {id:"performance-legitimacy", term:"Performance legitimacy", def:"Support for a government that rests mainly on its results, such as growth, order or services. It weakens when results stop."},
    {id:"monopoly-of-force", term:"Monopoly of legitimate force", def:"Weber’s defining feature of the state: only the state, or those it allows, may use physical force legally in its territory.", codex:"max-weber-politics"},
    {id:"state-of-nature", term:"State of nature", def:"An imagined situation with no government, used by social contract thinkers to ask why people would agree to create a state.", codex:"social-contract-theories"},
    {id:"social-contract", term:"Social contract", def:"An imagined agreement in which people accept a government in exchange for security or rights. It is a thought experiment, not a historical event.", codex:"social-contract-theories"},
    {id:"consent-of-the-governed", term:"Consent of the governed", def:"The idea, central to Locke, that a government’s right to rule comes from the agreement of the people it rules.", codex:"john-locke"},
    {id:"general-will", term:"General will", def:"Rousseau’s term for the people’s shared will for the common good, expressed in laws they give themselves. It differs from the sum of private wishes.", codex:"social-contract-theories"},
    {id:"political-obligation", term:"Political obligation", def:"A moral duty to obey the law because it is the law, even laws you disagree with. Philosophers debate whether it exists and where it comes from.", codex:"social-contract-theories"},
    {id:"tacit-consent", term:"Tacit consent", def:"Consent shown by actions rather than words, such as living in a country or using its roads. Locke used it; Hume argued it is not real consent.", codex:"john-locke"},
    {id:"selective-incentive", term:"Selective incentive", def:"Olson’s term for a benefit given only to people who join or contribute, which helps a large group overcome free riding."},
    {id:"political-ideology", term:"Political ideology", def:"A connected set of beliefs about how society works, how it should work and how to get there.", codex:"political-ideologies"},
    {id:"liberalism", term:"Liberalism", def:"An ideology that puts individual freedom first: rights, consent, limited government and the rule of law. Classical liberals want a small state; social liberals accept a larger one.", codex:"political-ideologies"},
    {id:"conservatism", term:"Conservatism", def:"An ideology that values tradition, order and gradual change. What conservatives want to keep differs between countries.", codex:"political-ideologies"},
    {id:"social-democracy", term:"Social democracy", def:"An ideology that reforms capitalism instead of replacing it, with a welfare state, public services, workers’ rights and redistribution.", codex:"political-ideologies"},
    {id:"anarchism", term:"Anarchism", def:"An ideology that holds the state is unnecessary and harmful, and that society can be organized by voluntary cooperation.", codex:"political-ideologies"},
    {id:"green-politics", term:"Green politics", def:"An ideology that puts ecology at the center, stressing limits to growth, sustainability and duties to future generations.", codex:"political-ideologies"},
    {id:"left-right-scale", term:"Left–right scale", def:"A line used to place political views, from the seating in France’s National Assembly in 1789. Its core is attitude to equality.", codex:"political-ideologies"},
    {id:"political-spectrum", term:"Political spectrum", def:"The range of political positions, shown on one line or, more accurately, on a map with two or more axes.", codex:"political-ideologies"},
    {id:"gal-tan", term:"GAL–TAN", def:"A second axis for cultural views, from green, alternative and libertarian (GAL) to traditional, authoritarian and nationalist (TAN).", codex:"political-ideologies"},
    {id:"utilitarianism", term:"Utilitarianism", def:"The view that the right choice produces the greatest total well-being. Developed by Bentham and Mill.", codex:"theories-of-justice"},
    {id:"justice-as-fairness", term:"Justice as fairness", def:"John Rawls’s theory (1971): just principles are those people would choose behind a veil of ignorance.", codex:"theories-of-justice"},
    {id:"original-position", term:"Original position", def:"Rawls’s imagined situation in which people choose the basic rules of society without knowing their own place in it.", codex:"theories-of-justice"},
    {id:"veil-of-ignorance", term:"Veil of ignorance", def:"In Rawls’s thought experiment, not knowing your own sex, race, talents, wealth or position when choosing society’s rules.", codex:"theories-of-justice"},
    {id:"difference-principle", term:"Difference principle", def:"Rawls’s rule that inequalities are allowed only if they bring the greatest benefit to the least advantaged.", codex:"theories-of-justice"},
    {id:"libertarianism", term:"Libertarianism", def:"In political philosophy, a view that puts individual freedom and property rights first and wants a minimal state, as in Nozick’s work.", codex:"theories-of-justice"},
    {id:"entitlement-theory", term:"Entitlement theory", def:"Nozick’s theory that a distribution is just if holdings came from just acquisition and just transfer, with past injustice corrected.", codex:"theories-of-justice"},
    {id:"empirical-political-science", term:"Empirical political science", def:"Political science that asks what is and why, and tests its claims with evidence.", codex:"what-is-politics"},
    {id:"normative-political-theory", term:"Normative political theory", def:"Political theory that asks what ought to be, and answers with reasoned arguments about values.", codex:"theories-of-justice"}
  ],
  bank:[
    {id:"e2u17-q01", lesson:"e2u17-l1", level:1, q:"Which description of political science is best?", options:[
      {t:"The careful study of how shared decisions are made, mostly by governments", ok:true, why:"Political scientists study who decides, who gets what, and why people accept or resist decisions. They use evidence and comparison."},
      {t:"The training of people who want to become politicians", why:"Some politicians did study political science. But the field does research and teaching about politics, and it isn’t a career school for politicians."},
      {t:"The study of which political party is right", why:"Political scientists describe, explain and compare. They don’t choose a winning party."},
      {t:"The study of laws only, as written in legal codes", why:"Law is only one topic. The field also studies elections, parties, ideas, policies and international relations."}]},
    {id:"e2u17-q02", lesson:"e2u17-l1", level:1, q:"Which subfield mainly asks “What makes a society just?”", options:[
      {t:"Comparative politics", why:"Comparative politics looks at how different countries are governed. People argue about justice in political theory."},
      {t:"Political theory", ok:true, why:"Political theorists study ideas about power, freedom, equality and justice."},
      {t:"Public administration", why:"Public administration studies how governments carry out programs, not what justice is."},
      {t:"Political methodology", why:"Methodology studies how to collect and analyze evidence, not what is just."}]},
    {id:"e2u17-q03", lesson:"e2u17-l1", level:2, q:"Tomás wants to know why voter turnout is higher in some countries than in others. He collects data from 30 countries. Which subfield is his project mainly in?", options:[
      {t:"International relations", why:"International relations looks at how states deal with each other. Tomás compares what happens inside each country."},
      {t:"Political theory", why:"Political theorists argue about values. Tomás is using data to explain a pattern."},
      {t:"Comparative politics", ok:true, why:"This subfield compares how people vote and how countries are run, and Tomás is doing the same."},
      {t:"Public administration", why:"This subfield studies how government offices run programs. It does not explain why turnout differs between countries."}]},
    {id:"e2u17-q04", lesson:"e2u17-l1", level:2, q:"A city starts free school meals. Mei, a researcher, measures whether school attendance changed afterward and what the program cost. Which subfield is this?", options:[
      {t:"Public policy", ok:true, why:"Mei evaluates the effects and the cost of a government program, and that’s public policy work."},
      {t:"International relations", why:"This program doesn’t cross any borders, because it’s in one city."},
      {t:"Political theory", why:"A political theorist might ask whether free meals are fair. Mei measures what happened, and that’s policy evaluation."},
      {t:"It is not political science, because schools are not part of government", why:"The government decides about public schools and their programs, so political science studies them."}]},
    {id:"e2u17-q05", lesson:"e2u17-l1", level:3, q:"A town’s residents argue about whether to close a street to cars on Sundays. Which pair of questions shows **two different subfields** at work?", options:[
      {t:"“Who decided?” and “Who made the decision?”", why:"These are the same question in different words."},
      {t:"“Is it fair to close a public street?” and “Did shop sales change after the closure?”", ok:true, why:"The first question asks what should be (political theory). The second one measures the effect of a policy (public policy)."},
      {t:"“How many cars use the street?” and “How many bicycles use the street?”", why:"Both questions count something for the same policy study, so they don’t show two different subfields."},
      {t:"“Did the mayor vote yes?” and “Did the council vote yes?”", why:"Both questions ask who supported the decision, so they belong to the same kind of study."}]},
    {id:"e2u17-q06", lesson:"e2u17-l1", level:3, q:"Fatima reads a political science article about an ideology she dislikes. The author explains clearly why the ideology attracts supporters. What can Fatima fairly conclude?", options:[
      {t:"The author must share the ideology, or they would not explain its appeal so clearly.", why:"You can explain why people support something without supporting it yourself. Researchers often study views they don’t share."},
      {t:"The article must be biased, because it does not attack the ideology.", why:"A fair description is what political science normally aims for. It isn’t a sign of bias."},
      {t:"Explaining a view is not supporting it, so she can judge the evidence herself.", ok:true, why:"The author explains the ideology, but that isn’t the same as supporting it. Fatima can test the evidence herself."},
      {t:"Political scientists should only study ideologies they oppose.", why:"If researchers did this, their work would be one-sided. The field studies all ideologies with the same tools."}]},
    {id:"e2u17-q07", lesson:"e2u17-l2", level:1, q:"Which definition of politics did Harold Lasswell give in the title of his 1936 book?", options:[
      {t:"The art of the possible", why:"People often link this saying to Otto von Bismarck, not to Lasswell."},
      {t:"The authoritative allocation of values for a society", why:"This is David Easton’s definition, from 1953."},
      {t:"Who gets what, when, how", ok:true, why:"Lasswell’s title focuses on how valued things are shared out."},
      {t:"Settling differences by discussion instead of force", why:"This is close to Bernard Crick’s view, from 1962."}]},
    {id:"e2u17-q08", lesson:"e2u17-l2", level:1, q:"What does “de facto” mean when political scientists talk about rules?", options:[
      {t:"The rule as written in the law", why:"This is called “de jure”, which means by law."},
      {t:"The rule as it works in practice", ok:true, why:"De facto means “in fact”, so it’s the rule that people really follow."},
      {t:"A rule that has been cancelled", why:"A cancelled rule is no longer in force. De facto is about what happens in practice."},
      {t:"A rule made by a court", why:"A rule made by a court can be de jure. De facto is about what happens in practice."}]},
    {id:"e2u17-q09", lesson:"e2u17-l2", level:2, q:"A school board decides that every school will get new computers. Schools with the oldest machines get them in January, and the others get them in June. Which of Lasswell’s questions does this schedule mainly answer?", options:[
      {t:"Who gets what", why:"Every school gets computers in the end. The schedule only tells you who goes first."},
      {t:"When", ok:true, why:"The schedule tells you about the order in time. Some schools get their computers before others."},
      {t:"How", why:"“How” would be the way the decision was made, such as a vote or a formula."},
      {t:"It is not one of Lasswell’s questions", why:"One of Lasswell’s questions does cover order and timing."}]},
    {id:"e2u17-q10", lesson:"e2u17-l2", level:2, q:"Which situation is politics under the **broad (process)** view but **not** under the narrow (arena) view?", options:[
      {t:"A parliament debating a budget", why:"A parliament is part of government, so this counts as politics in both views."},
      {t:"A political party choosing its leader", why:"Parties are part of the public arena, so this counts as politics in both views."},
      {t:"A family deciding how to share an inheritance", ok:true, why:"The family makes a shared decision, and power plays a part. But no government is involved."},
      {t:"A ministry deciding where to build roads", why:"The government makes this decision, so it counts as politics in both views."}]},
    {id:"e2u17-q11", lesson:"e2u17-l2", level:3, q:"After a long war, two armed groups stop fighting and agree to settle disputes in a shared council. Bernard Crick would most likely say that:", options:[
      {t:"Politics has started: differences are now settled by talk, not force.", ok:true, why:"For Crick, politics is the alternative to force. People handle their differences by talking and compromising."},
      {t:"Politics has ended, because there is no more conflict.", why:"The groups still disagree. The difference is that they now discuss and don’t fight."},
      {t:"Nothing important has changed, because politics and war are really the same activity.", why:"Crick saw politics and force as two very different things."},
      {t:"Politics only begins when the council holds national elections.", why:"Crick cared about settling differences in peace, not about whether there were elections."}]},
    {id:"e2u17-q12", lesson:"e2u17-l2", level:3, q:"Amara says, “Politics is all conflict. Look at the shouting in parliament.” Which observation best challenges her claim?", options:[
      {t:"Some members of parliament are polite.", why:"Some members may be polite, but that doesn’t answer Amara. The question is whether politics includes cooperation."},
      {t:"Afterward, the parties bargained and passed a budget with votes from both sides.", ok:true, why:"The parties bargained and decided together, so this shows the cooperative side of politics."},
      {t:"Parliament has rules about who may speak and for how long, which the speaker enforces.", why:"Rules matter, but they don’t show by themselves that people cooperate."},
      {t:"Many citizens do not watch parliament on television.", why:"It doesn’t matter how many people watch. This tells you nothing about whether politics involves cooperation."}]},
    {id:"e2u17-q13", lesson:"e2u17-l3", level:1, q:"Who described the “second face” of power, the power to keep issues off the agenda?", options:[
      {t:"Robert Dahl", why:"Dahl’s 1957 definition describes the first face: winning open decisions."},
      {t:"Peter Bachrach and Morton Baratz", ok:true, why:"In their 1962 article “Two Faces of Power”, they added the power to keep issues off the agenda. In 1963 they called it non-decision-making."},
      {t:"Steven Lukes", why:"Lukes added the third face in 1974. It’s about shaping what people want."},
      {t:"Hannah Arendt", why:"Arendt saw power as people acting together. She did not write about the faces of power."}]},
    {id:"e2u17-q14", lesson:"e2u17-l3", level:1, q:"What is the main criticism of Lukes’s third face of power?", options:[
      {t:"It only looks at open votes and ignores everything that happens before a decision.", why:"This is a criticism of the first face, not the third."},
      {t:"It ignores the media completely.", why:"The third face pays close attention to media, education and customs."},
      {t:"Researchers may claim to know people’s “real” interests better than they do.", ok:true, why:"Critics warn that researchers can put their own values in place of people’s choices. Lukes asked for evidence to avoid that."},
      {t:"It says power can never be studied.", why:"Lukes thought hidden power could be studied with careful evidence."}]},
    {id:"e2u17-q15", lesson:"e2u17-l3", level:2, q:"A government offers tax cuts to companies that open factories in poorer regions. Which way of using power is this?", options:[
      {t:"Force", why:"The government doesn’t threaten anyone. Companies may just refuse the offer."},
      {t:"Reward", ok:true, why:"The government offers something that companies want in exchange for an action."},
      {t:"The third face of power", why:"The offer is open and visible. It doesn’t shape what companies want in a hidden way."},
      {t:"Non-decision-making", why:"The government isn’t keeping anything off the agenda. It openly offers a policy."}]},
    {id:"e2u17-q16", lesson:"e2u17-l3", level:2, q:"In a university, staff often complain privately about unpaid overtime. The topic has never appeared at a staff meeting, because only managers set the agenda. Which face of power is shown?", options:[
      {t:"The first face", why:"The staff and the managers haven’t had an open decision that anyone could win or lose."},
      {t:"The second face", ok:true, why:"The managers control the agenda, so the issue is never discussed."},
      {t:"The third face", why:"The staff complain, so they clearly want change. Nobody has stopped them from wanting it."},
      {t:"No power is involved, because nobody voted", why:"Power can also work by preventing a vote, and the second face shows this."}]},
    {id:"e2u17-q17", lesson:"e2u17-l3", level:3, q:"In a village, most women say they have no interest in joining the council, which has always been all male. A researcher wants to argue that this shows the third face of power. What evidence would make her case strongest?", options:[
      {t:"Her own belief that women should join the council", why:"Her own values aren’t evidence about the villagers. Critics of the third face warn about this mistake."},
      {t:"A record of how the council voted last year", why:"Votes show the first face. They don’t tell you how people’s wishes were shaped."},
      {t:"That the council meets in the evening", why:"This might make it harder for women to come, but alone it doesn’t show that their wishes were shaped."},
      {t:"After a women’s group started meeting in the village, many women soon asked to join the council.", ok:true, why:"A pressure was removed, and people chose differently. Lukes said that this kind of evidence can support the third face."}]},
    {id:"e2u17-q18", lesson:"e2u17-l3", level:3, q:"A ruler loses the support of the army, officials and citizens, then tries to stay in office by shooting protesters. How do Dahl’s and Arendt’s views of this differ?", options:[
      {t:"Dahl asks if the ruler still gets people to act; Arendt sees the violence as a sign of lost power.", ok:true, why:"Dahl’s definition is about getting others to act. Arendt contrasts power (acting together) with violence."},
      {t:"Both would say the ruler now has more power than before, because he controls the guns.", why:"Arendt saw violence as the opposite of power, so she would not say this."},
      {t:"Dahl would call it the third face; Arendt would call it the second face.", why:"Neither face fits. Shooting protesters is open force."},
      {t:"Arendt would say the protesters have no power at all, because they have no weapons.", why:"For Arendt, power comes from acting together, not from weapons."}]},
    {id:"e2u17-q19", lesson:"e2u17-l4", level:1, q:"In Weber’s rational-legal authority, what do people obey?", options:[
      {t:"The person, because of their exceptional qualities", why:"This describes charismatic authority."},
      {t:"The office, as created and filled by the rules", ok:true, why:"People obey the office, not the person who holds it."},
      {t:"The family that has always ruled", why:"This describes traditional authority."},
      {t:"Whoever has the most weapons", why:"This is power through force. It isn’t any type of authority."}]},
    {id:"e2u17-q20", lesson:"e2u17-l4", level:1, q:"When Weber called his three types “ideal types”, what did he mean?", options:[
      {t:"They are the best forms of government.", why:"The word “ideal” doesn’t mean “best” here. Weber didn’t rank the types."},
      {t:"They exist only in theory, and no real ruler or office ever shows them.", why:"Real cases do show them, but usually mixed. The types are models, not fantasies."},
      {t:"They are pure models for analysis; real cases usually mix them.", ok:true, why:"Weber used ideal types as tools for thinking."},
      {t:"They are legal categories written into constitutions.", why:"Weber used these categories to analyze authority. They aren’t legal categories."}]},
    {id:"e2u17-q21", lesson:"e2u17-l4", level:2, q:"Ana works in a ministry. A new minister arrives whom Ana has never met, and Ana follows her instructions from the first day. Which type of authority explains this best?", options:[
      {t:"Charismatic", why:"Ana has never met the minister, so she can’t be obeying because of the minister’s personal qualities."},
      {t:"Traditional", why:"The question doesn’t mention custom or inheritance. The minister was appointed under rules."},
      {t:"Rational-legal", ok:true, why:"Ana obeys the office of minister, and rules created that office."},
      {t:"None, because Ana is just afraid of losing her job", why:"Fear may play a part, but staff usually follow a new minister because they accept the office as rightful."}]},
    {id:"e2u17-q22", lesson:"e2u17-l4", level:2, q:"Why did Weber see charismatic authority as unstable?", options:[
      {t:"Because it depends on one person and faces a crisis when that person fails or dies", ok:true, why:"Charismatic authority is tied to followers’ belief in one leader."},
      {t:"Because charismatic leaders are always removed by courts", why:"Weber wasn’t thinking of courts. The problem is that this authority depends on one person."},
      {t:"Because it only exists in small villages", why:"Charismatic leaders have led whole countries and global movements."},
      {t:"Because it is based on written rules that change often", why:"Charisma isn’t based on rules, so this can’t be its weakness."}]},
    {id:"e2u17-q23", lesson:"e2u17-l4", level:3, q:"A political party was built around one founder who chose every candidate personally. After the founder’s death, the party adopts a rule book, an elected leadership council and primaries for candidates. What has happened, in Weber’s terms?", options:[
      {t:"Traditional authority has replaced legal authority.", why:"The new system is based on written rules, not custom."},
      {t:"Charisma has become routine. Authority moved from the person to rules and offices.", ok:true, why:"Weber called this the routinization of charisma."},
      {t:"The party has lost all authority.", why:"The party still has authority, but it now rests on rules and offices."},
      {t:"Charismatic authority has grown stronger.", why:"Rules have replaced the founder’s personal authority, so charisma has faded, not grown."}]},
    {id:"e2u17-q24", lesson:"e2u17-l4", level:3, q:"In one country, a customary chief settles land disputes in villages, while national courts handle crimes. A researcher asks why villagers accept the chief’s decisions. Which answer best uses Weber?", options:[
      {t:"Mainly custom and long tradition, perhaps with some legal recognition by the state", ok:true, why:"This is mainly traditional authority, and it may be mixed with legal recognition."},
      {t:"Villagers accept the chief only because he is the richest landowner in the area.", why:"Wealth is not one of Weber’s bases of authority."},
      {t:"The chief’s authority must be charismatic, because villagers respect him so much.", why:"People can respect someone who isn’t charismatic. The chief’s authority comes from custom."},
      {t:"The chief has no real authority, because only national courts have authority in law.", why:"Several bodies can have authority at once, and many countries recognize customary leaders."}]},
    {id:"e2u17-q25", lesson:"e2u17-l5", level:1, q:"Which definition of legitimacy did Max Weber use?", options:[
      {t:"Rule is legitimate when it meets the best moral standards.", why:"This is the normative meaning, and political philosophers use it."},
      {t:"Rule is legitimate when people believe it is rightful.", ok:true, why:"Weber’s meaning is empirical, because it’s about what people believe."},
      {t:"Rule is legitimate when foreign governments recognize it.", why:"Recognition matters in international relations, but it was not Weber’s definition."},
      {t:"Rule is legitimate when it has the most soldiers.", why:"This describes power through force, not legitimacy."}]},
    {id:"e2u17-q26", lesson:"e2u17-l5", level:1, q:"What is **performance legitimacy**?", options:[
      {t:"Support based mainly on results, such as growth, order or services", ok:true, why:"This kind of support depends on what a government delivers."},
      {t:"Support based on a leader’s skill at giving speeches", why:"This is closer to charisma."},
      {t:"Support based on free and fair elections", why:"This is procedural (input) legitimacy."},
      {t:"Support based on long custom", why:"This is traditional legitimacy."}]},
    {id:"e2u17-q27", lesson:"e2u17-l5", level:2, q:"Why does legitimacy make governing cheaper?", options:[
      {t:"Because legitimate governments don’t need any laws", why:"Legitimate governments still need laws. The difference is that people follow them more willingly."},
      {t:"Because people who accept it usually obey without force", ok:true, why:"When people follow the rules willingly, the government spends less on police, inspectors and courts."},
      {t:"Because legitimate governments collect no taxes", why:"Legitimate governments do collect taxes, but people pay them more willingly."},
      {t:"Because foreign countries pay for legitimate governments", why:"Legitimacy is about the people who are governed, not about money from abroad."}]},
    {id:"e2u17-q28", lesson:"e2u17-l5", level:2, q:"A president stays in office after the constitutional term ends, using a court ruling that many judges call invalid. Which of Beetham’s conditions for legitimacy is most clearly in doubt?", options:[
      {t:"Legal validity", ok:true, why:"The first condition asks whether a ruler holds power according to the rules. Here, people disagree about that."},
      {t:"Shared beliefs", why:"Shared beliefs may also be in doubt, but the most direct problem is whether the president followed the rules."},
      {t:"Expressed consent", why:"Consent may also be weak, but this case is mainly about breaking or bending the rules."},
      {t:"None, because a court was involved", why:"Many judges reject the court ruling, so it doesn’t settle whether the president followed the rules."}]},
    {id:"e2u17-q29", lesson:"e2u17-l5", level:3, q:"A government’s support rests mostly on fast economic growth. Growth suddenly stops for two years. What would you expect?", options:[
      {t:"Nothing, because legitimacy never changes", why:"Legitimacy is a matter of degree, and it changes over time."},
      {t:"Its legitimacy may weaken, because its support depends on results", ok:true, why:"Performance legitimacy depends on results, and that’s its main weakness."},
      {t:"Its legitimacy will rise, because people support governments in hard times", why:"People sometimes support their government more in a crisis. But this government’s claim is based on results, so it’s in trouble when the results stop."},
      {t:"It will automatically become a democracy", why:"A loss of legitimacy doesn’t lead automatically to any particular type of regime."}]},
    {id:"e2u17-q30", lesson:"e2u17-l5", level:3, q:"Sione reads, “Ninety percent of citizens say they support the ruling council.” Which extra fact would most reduce his confidence that this shows real legitimacy?", options:[
      {t:"The survey had 2,000 respondents.", why:"A large sample usually makes a survey stronger, not weaker."},
      {t:"The survey was done in all regions.", why:"It’s good for a survey to cover every region."},
      {t:"A government agency ran it face to face, and people gave their names.", ok:true, why:"People may be afraid to give a critical answer, so the result may show that they’re careful, not that they really support the council."},
      {t:"The survey was done in the same month as a national holiday and a big sports win.", why:"The timing could matter a little, but it’s a much bigger problem when people are afraid to answer honestly."}]},
    {id:"e2u17-q31", lesson:"e2u17-l6", level:1, q:"How did Max Weber define the state?", options:[
      {t:"A community that successfully claims the only legal right to use force in a territory", ok:true, why:"Weber gave this definition in his 1919 lecture “Politics as a Vocation”."},
      {t:"A group of people who share a language and history", why:"This describes a nation, not a state."},
      {t:"The ministers in office at a given time", why:"This describes a government. It changes, but the state continues."},
      {t:"Any large organization that collects money from its members and makes rules they must follow", why:"Clubs and companies collect money too. Weber’s definition is about legitimate force in a territory."}]},
    {id:"e2u17-q32", lesson:"e2u17-l6", level:1, q:"Which book did Thomas Hobbes publish in 1651?", options:[
      {t:"The Social Contract", why:"Rousseau wrote The Social Contract, in 1762."},
      {t:"Two Treatises of Government", why:"Locke wrote Two Treatises of Government, in 1689."},
      {t:"Leviathan", ok:true, why:"Hobbes wrote Leviathan after the English Civil War."},
      {t:"The Prince", why:"Machiavelli wrote The Prince over a century earlier."}]},
    {id:"e2u17-q33", lesson:"e2u17-l6", level:2, q:"What is Rousseau’s **general will**?", options:[
      {t:"The total of everyone’s private wishes, added up in a vote", why:"For Rousseau, the general will is different from the sum of private wishes."},
      {t:"The will of the strongest leader", why:"Rousseau believed that sovereignty belongs to the people as a whole, not to a leader."},
      {t:"The people’s shared will for the common good, expressed in law", ok:true, why:"For Rousseau, people who obey laws like these are free in a way."},
      {t:"The will of the majority party in parliament, which speaks for the voters", why:"Rousseau meant the will of the whole people for the common good, not the will of a party."}]},
    {id:"e2u17-q34", lesson:"e2u17-l6", level:2, q:"A government seizes farmland without paying owners and refuses to let courts review it. According to Locke, what may the people do?", options:[
      {t:"Nothing, because any government is better than none", why:"This is closer to Hobbes."},
      {t:"Resist and replace the government, because it has broken the trust it was given", ok:true, why:"For Locke, government exists to protect rights, including property, and it’s based on consent."},
      {t:"Ask the sovereign for permission to complain", why:"Locke says that rulers answer to the people, not the other way around."},
      {t:"Form a new general will", why:"The general will is Rousseau’s idea, not Locke’s."}]},
    {id:"e2u17-q35", lesson:"e2u17-l6", level:3, q:"A country has just come out of a long civil war. A new leader says, “We need a strong central power first; rights can come later.” Which thinker’s argument is closest, and what would a critic reply?", options:[
      {t:"Rousseau; a critic would say the general will needs elections first.", why:"The leader puts order before rights. That’s Hobbes’s position, not Rousseau’s."},
      {t:"Locke; a critic would say property must be protected first.", why:"Locke cared most about rights and limited government, not about order first."},
      {t:"Hobbes; a critic following Locke would ask what protects people from the strong power itself.", ok:true, why:"Hobbes ranked order above everything. Locke objected that unlimited power can become the greatest danger."},
      {t:"Weber; a critic would say Weber’s definition is outdated.", why:"Weber defined the state. He didn’t argue that order should come before rights."}]},
    {id:"e2u17-q36", lesson:"e2u17-l6", level:3, q:"Why is the social contract called a “thought experiment” rather than history?", options:[
      {t:"Because historians have found the original contract and shown it was fake", why:"There was never a document to find, because these thinkers don’t claim that anyone really signed one."},
      {t:"Because it asks what reasonable people would agree to; it is not a real event", ok:true, why:"The social contract is useful for its reasoning, not as a description of history."},
      {t:"Because only Europeans had states before the 1600s, so there was nobody else to sign", why:"There were states in many parts of the world. This isn’t why it’s called a thought experiment."},
      {t:"Because Hobbes, Locke and Rousseau did not believe in states", why:"All three used the idea to justify some kind of state."}]},
    {id:"e2u17-q37", lesson:"e2u17-l7", level:1, q:"What is the problem of **political obligation**?", options:[
      {t:"Whether people have a moral duty to obey the law because it is the law", ok:true, why:"The problem is to find a reason to obey even the laws that you disagree with."},
      {t:"Whether governments must hold elections", why:"This is a question about types of regime."},
      {t:"How much tax people must pay", why:"The law sets how much tax people pay. Political obligation asks why we should obey laws at all."},
      {t:"Whether politicians must keep their promises", why:"This is about the duties of politicians, not about the citizens’ duty to obey."}]},
    {id:"e2u17-q38", lesson:"e2u17-l7", level:1, q:"Which book argued that the classic social contract hid an agreement among men that placed women under men’s rule?", options:[
      {t:"The Racial Contract", why:"Charles Mills’s book is about race and colonialism."},
      {t:"The Sexual Contract", ok:true, why:"Carole Pateman published The Sexual Contract in 1988."},
      {t:"Leviathan", why:"Hobbes’s book presents a social contract theory. It doesn’t criticize one."},
      {t:"Of the Original Contract", why:"Hume’s essay criticizes the idea of consent, but it isn’t about gender."}]},
    {id:"e2u17-q39", lesson:"e2u17-l7", level:2, q:"Kofi says, “I never agreed to this government, but I drive on its roads, use its hospitals and feel safe because others obey the law. So I should do my share.” Which ground for obligation is he using?", options:[
      {t:"Express consent", why:"Kofi says that he never agreed, so this isn’t express consent."},
      {t:"Fair play", ok:true, why:"Kofi benefits because others obey the rules, so he thinks it would be unfair not to do his share."},
      {t:"Hypothetical consent", why:"Kofi doesn’t talk about what he would agree to. He talks about benefits that he receives."},
      {t:"Philosophical anarchism", why:"Philosophical anarchists say there’s no general duty to obey. Kofi accepts one."}]},
    {id:"e2u17-q40", lesson:"e2u17-l7", level:2, q:"A philosopher says, “Any reasonable person would accept a government that protects basic safety, so everyone is bound to it.” A critic replies, “But nobody actually agreed.” Which idea is the critic attacking?", options:[
      {t:"Tacit consent", why:"People show tacit consent by what they do. The philosopher talks about what people would accept."},
      {t:"Hypothetical consent", ok:true, why:"The critic says that real people aren’t bound by an agreement they never made."},
      {t:"Express consent", why:"Express consent is an open promise, and no one made one here."},
      {t:"Civil disobedience", why:"No one is breaking a law here."}]},
    {id:"e2u17-q41", lesson:"e2u17-l7", level:3, q:"Mei has lived her whole life in a country whose language she speaks only partly, with no passport and no savings. A writer says she has tacitly consented to the government by staying. How would Hume respond?", options:[
      {t:"He would agree that she has consented, because she uses public roads every day.", why:"This is Locke’s argument, and Hume rejected it."},
      {t:"He would say staying is not free consent when leaving is almost impossible.", ok:true, why:"Hume made this objection with his example of the sleeping sailor."},
      {t:"He would say she has no reason at all to obey the government or its laws.", why:"Hume thought that people do have reasons to obey: they’re used to it, and order is useful."},
      {t:"He would say she has given express consent.", why:"Mei hasn’t made any open promise."}]},
    {id:"e2u17-q42", lesson:"e2u17-l7", level:3, q:"A group secretly blocks a road at night with no message and runs away before the police arrive. Why is this **not** civil disobedience in the strict sense?", options:[
      {t:"Because civil disobedience must target a national law", why:"People can also use civil disobedience against local laws and policies."},
      {t:"Because it is secret and avoids the legal consequences", ok:true, why:"With civil disobedience, people act in public and accept the penalty. They want to appeal to the public’s sense of justice."},
      {t:"Because only famous leaders can practice civil disobedience", why:"Anyone can practice civil disobedience. The definition is about the act, not the person."},
      {t:"Because roads are never a subject of protest", why:"It doesn’t matter what the protest is about. This group didn’t act in public, and it didn’t accept the penalty."}]},
    {id:"e2u17-q43", lesson:"e2u17-l8", level:1, q:"What is a **free rider**?", options:[
      {t:"Someone who enjoys a shared benefit without paying their share", ok:true, why:"Free riding is the central problem of collective action."},
      {t:"Only someone who rides public transport without buying a ticket", why:"This is one everyday example, but the idea covers any shared benefit."},
      {t:"Someone who refuses to vote for any party in any election", why:"If you don’t vote, you may be a free rider on democracy, but the definition is broader than that."},
      {t:"Someone who pays more than their share", why:"This is the opposite of a free rider."}]},
    {id:"e2u17-q44", lesson:"e2u17-l8", level:1, q:"What is a **selective incentive** in Olson’s theory?", options:[
      {t:"A tax that everyone must pay", why:"This is coercion, and that’s a different solution."},
      {t:"A benefit given only to people who join or contribute", ok:true, why:"When only members get a benefit, each person has a good reason to join."},
      {t:"A public good that nobody can be excluded from", why:"Public goods cause the problem. They don’t solve it."},
      {t:"A punishment for the leaders of a group", why:"Selective incentives are usually rewards for members, not punishments for leaders."}]},
    {id:"e2u17-q45", lesson:"e2u17-l8", level:2, q:"Why did Elinor Ostrom’s research matter for the idea of the “tragedy of the commons”?", options:[
      {t:"She showed that shared resources are always destroyed", why:"Ostrom showed the opposite in many cases."},
      {t:"She showed that many communities manage shared resources well", ok:true, why:"Ostrom studied cases from many countries, and they led to her design principles."},
      {t:"She showed that only governments can protect resources such as forests and fish", why:"Ostrom found that communities can manage resources successfully, often without much help from a government."},
      {t:"She proved that free riding never happens", why:"Ostrom accepted that free riding happens. She studied how communities limit it."}]},
    {id:"e2u17-q46", lesson:"e2u17-l8", level:2, q:"Olson wrote about collective action, and Hobbes saw coercion as a solution. Which idea explains why states make taxes compulsory?", options:[
      {t:"Voluntary gifts would not pay for public goods", ok:true, why:"Without compulsory taxes, many people would be free riders, and there wouldn’t be enough money for public goods."},
      {t:"People enjoy paying taxes", why:"If people enjoyed paying taxes, the state wouldn’t have to make them compulsory."},
      {t:"Taxes are a selective incentive that only members of the state receive", why:"Taxes are a form of coercion, not a benefit for members only."},
      {t:"Small groups cannot exist without taxes", why:"Small groups often organize without any tax."}]},
    {id:"e2u17-q47", lesson:"e2u17-l8", level:3, q:"Imagine a rule that would give 3 taxi companies 12 million a year in total, while costing 4 million riders 3 each. Which prediction fits Olson’s theory best?", options:[
      {t:"The riders will organize quickly, because together they lose 12 million.", why:"The total is large, but each rider loses only 3. Most people won’t start a campaign for so little."},
      {t:"The taxi companies will lobby hard, because each gains 4 million; the riders will mostly not organize.", ok:true, why:"Each company gains 4 million, so it has a strong reason to act. Each rider loses only 3, so most of them won’t."},
      {t:"Neither side will act, because the totals are equal.", why:"Olson says that the totals matter less than the share of each member."},
      {t:"The government will always side with the larger group.", why:"Olson argued that a small, organized group often beats a large group that isn’t organized."}]},
    {id:"e2u17-q48", lesson:"e2u17-l8", level:3, q:"A village’s shared well is overused. A visitor suggests three plans. Which plan best follows Ostrom’s design principles?", options:[
      {t:"Sell the well to the richest family, who will charge everyone else for water", why:"This is private ownership. Ostrom showed that there are other ways to protect a shared resource."},
      {t:"Let a distant ministry set all the rules and send inspectors, with no local say", why:"Ostrom stressed that users should help make the rules, so that the rules fit local conditions."},
      {t:"Users decide who may use it, set limits, check in turns and warn first", ok:true, why:"Ostrom stressed clear limits, local rules, checking, and penalties that start small."},
      {t:"Do nothing, because communities can never manage shared resources", why:"Ostrom’s work showed that many communities can manage shared resources."}]},
    {id:"e2u17-q49", lesson:"e2u17-l9", level:1, q:"Which three parts do most political ideologies have?", options:[
      {t:"A view of how society works, a picture of a better society, and a program for change", ok:true, why:"These three parts are what make a set of ideas an ideology."},
      {t:"A leader, a flag and a party", why:"Parties and movements have these things, but they aren’t part of the ideas themselves."},
      {t:"A constitution, a court and a parliament", why:"These are institutions of the state, not parts of an ideology."},
      {t:"A religion, a language and a nation", why:"Some ideologies stress these things, but not every ideology has them."}]},
    {id:"e2u17-q50", lesson:"e2u17-l9", level:1, q:"Who wrote *Reflections on the Revolution in France* (1790), a founding text of conservatism?", options:[
      {t:"John Stuart Mill", why:"Mill wrote On Liberty (1859), a liberal text."},
      {t:"Eduard Bernstein", why:"Bernstein argued for gradual socialist reform around 1899."},
      {t:"Edmund Burke", ok:true, why:"Burke defended tradition and gradual change."},
      {t:"Adam Smith", why:"Smith wrote The Wealth of Nations (1776), and it’s linked to classical liberalism."}]},
    {id:"e2u17-q51", lesson:"e2u17-l9", level:2, q:"Which statement shows **social liberalism** rather than classical liberalism?", options:[
      {t:"Freedom means being left alone; the state should only keep order and enforce contracts.", why:"This is classical liberalism."},
      {t:"People need education and health care to use freedom, so the state should provide them.", ok:true, why:"Social liberals argue that people need real means to use their freedom."},
      {t:"Traditions should be kept because they contain wisdom.", why:"This is conservatism."},
      {t:"Private ownership of factories should be replaced by workers’ ownership.", why:"This is a socialist position."}]},
    {id:"e2u17-q52", lesson:"e2u17-l9", level:2, q:"Why does conservatism vary more between countries than some other ideologies?", options:[
      {t:"Because conservatives have no core values", why:"Conservatives do have core values: tradition, order and gradual change."},
      {t:"Because what conservatives want to conserve depends on each country’s own traditions", ok:true, why:"A conservative may defend a monarchy in one country and a republic in another."},
      {t:"Because conservatism only exists in Europe", why:"Conservative parties and ideas exist on every continent."},
      {t:"Because conservatives always support free markets", why:"Many conservatives have supported free markets since the 1970s and 1980s, but not all of them do. Their economic views vary."}]},
    {id:"e2u17-q53", lesson:"e2u17-l9", level:3, q:"A party wants to keep private businesses, raise taxes on high incomes, expand public health care and strengthen unions. Which family fits best?", options:[
      {t:"Revolutionary socialism", why:"The party keeps private businesses, so it doesn’t want to overthrow capitalism."},
      {t:"Classical liberalism", why:"Classical liberals want a small state and low taxes."},
      {t:"Social democracy", ok:true, why:"Social democracy keeps the market economy and reforms it with a welfare state, redistribution and labor rights."},
      {t:"Traditional conservatism", why:"The party doesn’t defend tradition. Its aims are equality and security."}]},
    {id:"e2u17-q54", lesson:"e2u17-l9", level:3, q:"Which pair correctly gives a criticism of liberalism **from the left** and **from conservatives**?", options:[
      {t:"Left: legal freedom means little to the poor. Conservatives: it weakens family and community.", ok:true, why:"These are two main criticisms of liberalism, one from each side."},
      {t:"Left: it taxes too much. Conservatives: it is too religious.", why:"Neither of these is a main criticism of liberalism from those sides."},
      {t:"Left: it protects old traditions too much. Conservatives: it is far too slow to change anything.", why:"These criticisms fit conservatism better, and the two sides are the wrong way around."},
      {t:"Left: it abolishes markets. Conservatives: it abolishes property.", why:"Liberalism supports markets and property, so it doesn’t abolish them."}]},
    {id:"e2u17-q55", lesson:"e2u17-l10", level:1, q:"Where do the political terms “left” and “right” come from?", options:[
      {t:"The seating in France’s National Assembly in 1789", ok:true, why:"People who supported the king’s powers sat on the right. People who wanted bigger change sat on the left."},
      {t:"The two parties of the first US Congress", why:"The terms come from revolutionary France, not the United States."},
      {t:"Marx and Engels’s Communist Manifesto", why:"The terms are older than the Manifesto (1848)."},
      {t:"The two sides of the UN General Assembly", why:"The UN was founded in 1945, long after the terms appeared."}]},
    {id:"e2u17-q56", lesson:"e2u17-l10", level:1, q:"What does the **GAL–TAN** axis measure?", options:[
      {t:"How much a party wants to tax and spend", why:"This is the economic left–right axis."},
      {t:"Cultural views, from green, alternative, libertarian to traditional, authoritarian, nationalist", ok:true, why:"GAL–TAN is a second axis, and it’s used for social and cultural questions."},
      {t:"How old a party is", why:"The axis measures a party’s views, not its age."},
      {t:"How many seats a party holds", why:"The axis measures a party’s positions, not its size."}]},
    {id:"e2u17-q57", lesson:"e2u17-l10", level:2, q:"According to Norberto Bobbio, what is the core difference between left and right?", options:[
      {t:"Attitude to equality", ok:true, why:"The left thinks that most inequalities can be changed, and it wants to reduce them. The right thinks that many are natural, earned or hard to change."},
      {t:"Attitude to religion", why:"Religion matters in some countries, but it wasn’t Bobbio’s main criterion."},
      {t:"Support for the military", why:"Support for the military varies a lot, and it wasn’t Bobbio’s criterion."},
      {t:"Age of voters", why:"Bobbio’s argument was about values, not about who votes."}]},
    {id:"e2u17-q58", lesson:"e2u17-l10", level:2, q:"A movement says the state is harmful and that communities should run their own affairs through cooperatives and local assemblies. Which ideology is this?", options:[
      {t:"Conservatism", why:"Conservatives usually value established institutions, including the state."},
      {t:"Anarchism", ok:true, why:"Anarchists want voluntary cooperation in place of the state."},
      {t:"Nationalism", why:"Nationalists usually want a state for their nation."},
      {t:"Social democracy", why:"Social democrats use the state to provide welfare and services."}]},
    {id:"e2u17-q59", lesson:"e2u17-l10", level:3, q:"In an imaginary country, the two biggest parties agree on most economic policy, but one draws voters from one language group and the other from another. What does this show about the left–right scale?", options:[
      {t:"Here the main divide is language, so left–right explains little", ok:true, why:"In many countries, people are mainly divided by religion, language, region or ethnicity."},
      {t:"The two parties must be on opposite ends of the left–right scale, whatever they say", why:"The two parties agree on economics, so they may be close to each other on the scale."},
      {t:"Language is an economic question", why:"Language is a question of culture and identity, not of economics."},
      {t:"The country has no politics", why:"The country does have politics. The main divide just isn’t left against right."}]},
    {id:"e2u17-q60", lesson:"e2u17-l10", level:3, q:"Why do political scientists say populism cannot be placed neatly on the left–right scale?", options:[
      {t:"Because its thin core can join ideas from the left or the right", ok:true, why:"At its core, populism says “the people versus the elite”, and this can be combined with many other positions."},
      {t:"Because populists never take part in elections or join any parliament", why:"Many populist parties take part in elections and win them."},
      {t:"Because populism is the same as anarchism", why:"Populists usually want to control the state, not to abolish it."},
      {t:"Because populism has no supporters", why:"Populist movements often have many supporters."}]},
    {id:"e2u17-q61", lesson:"e2u17-l11", level:1, q:"In Rawls’s theory, what is the **veil of ignorance**?", options:[
      {t:"Not knowing your own place in society when choosing its basic rules", ok:true, why:"If you don’t know your own place, you can’t choose rules out of self-interest."},
      {t:"Citizens’ lack of knowledge about politics", why:"The veil is part of a thought experiment. It doesn’t describe real voters."},
      {t:"Secret government decisions", why:"The veil isn’t about secrets that a government keeps."},
      {t:"A rule that hides people’s incomes from tax officials", why:"The veil is an idea from philosophy, not a tax rule."}]},
    {id:"e2u17-q62", lesson:"e2u17-l11", level:1, q:"Which book did Robert Nozick publish in 1974?", options:[
      {t:"A Theory of Justice", why:"Rawls wrote A Theory of Justice, in 1971."},
      {t:"Anarchy, State, and Utopia", ok:true, why:"In this book, Nozick explains his entitlement theory."},
      {t:"Development as Freedom", why:"Sen wrote Development as Freedom, in 1999."},
      {t:"The Logic of Collective Action", why:"Olson wrote The Logic of Collective Action, in 1965."}]},
    {id:"e2u17-q63", lesson:"e2u17-l11", level:2, q:"Hana and Kenji each receive the same monthly income. Hana uses a wheelchair, and her city has few ramps or accessible buses. What would Sen say?", options:[
      {t:"They are equally well off, because their incomes are equal.", why:"Sen says that people with equal resources can still have unequal capabilities."},
      {t:"Hana may be less free to move around the city, so equal income is not equal freedom.", ok:true, why:"People need different things to turn their resources into capabilities. Hana has the same income as Kenji, but she can’t get around as freely with it."},
      {t:"The situation is just as long as both of them earned their incomes through fair transfers.", why:"This is Nozick’s test, not Sen’s."},
      {t:"Only the total income of the city matters.", why:"This is a simple utilitarian view, not Sen’s."}]},
    {id:"e2u17-q64", lesson:"e2u17-l11", level:2, q:"Which inequality does Rawls’s difference principle allow?", options:[
      {t:"One that benefits only the richest group", why:"The principle doesn’t allow inequality that helps the top but not the bottom."},
      {t:"One that also makes the least advantaged better off", ok:true, why:"Rawls allows inequality only if it brings the greatest benefit to the least advantaged."},
      {t:"Any inequality that results from free exchange", why:"This is closer to Nozick’s view."},
      {t:"None at all", why:"Rawls did not demand full equality."}]},
    {id:"e2u17-q65", lesson:"e2u17-l11", level:3, q:"A government wants to return land taken from Indigenous communities a century ago, even though it has been sold many times since. Which theory gives the most direct support, and why?", options:[
      {t:"Nozick’s, because his theory corrects past unjust takings", ok:true, why:"One part of Nozick’s theory, called rectification, is about correcting past injustice. Critics say it’s very hard to apply."},
      {t:"Simple utilitarianism, because it only looks at history", why:"Utilitarians look at total well-being now and in the future, not at history."},
      {t:"Nozick’s theory rejects this, because any sale makes holdings just", why:"If the land was first taken unjustly, later sales can’t make it just."},
      {t:"No theory of justice deals with the past", why:"Nozick’s theory does deal with the past, because it includes correcting past injustice."}]},
    {id:"e2u17-q66", lesson:"e2u17-l11", level:3, q:"Society X has a higher average income than Society Y, but its poorest group is much worse off. Which pair of judgments fits the theories?", options:[
      {t:"A simple utilitarian may prefer X; Rawls would prefer Y.", ok:true, why:"Utilitarians look at totals, and Rawls looks at how the worst-off are doing."},
      {t:"Rawls would prefer X; Nozick would prefer Y, for its fairer pattern.", why:"Rawls looks at the worst-off, so he wouldn’t prefer X. Nozick would ask how people got what they own, not compare patterns."},
      {t:"Both Rawls and utilitarians would prefer X.", why:"Rawls wouldn’t accept a worse position for the poorest if they could have a better one."},
      {t:"Sen would say only averages matter.", why:"Sen looks at what people can really do and be, not only at averages."}]},
    {id:"e2u17-q67", lesson:"e2u17-l12", level:1, q:"Which question is **normative**?", options:[
      {t:"Did turnout fall after voter ID rules were introduced?", why:"This question asks what happened, so it’s empirical."},
      {t:"Should voters be required to show ID?", ok:true, why:"This question asks what ought to be, so it’s normative."},
      {t:"How many countries require voter ID?", why:"You can count this and check it, so it’s empirical."},
      {t:"Are older people more likely to have ID?", why:"You can measure this pattern, so it’s empirical."}]},
    {id:"e2u17-q68", lesson:"e2u17-l12", level:1, q:"What is a **hypothesis** in the research cycle?", options:[
      {t:"A testable statement drawn from a theory", ok:true, why:"Researchers use their data to test the hypothesis."},
      {t:"A final, proven law of politics", why:"A hypothesis isn’t certain yet. Political science finds likely patterns, not fixed laws."},
      {t:"A moral judgment about what is fair", why:"This is a normative claim, not a hypothesis."},
      {t:"A list of data sources", why:"You use data to test a hypothesis, but the data aren’t the hypothesis."}]},
    {id:"e2u17-q69", lesson:"e2u17-l12", level:2, q:"Suppose a study finds that regions with more mobile phones have more protests. Which is a possible **third factor**?", options:[
      {t:"Protests cause people to buy phones so they can organize the next one", why:"This is reverse causation, not a third factor."},
      {t:"City life: urban areas have more phones and more people nearby", ok:true, why:"Cities have more phones and also more people nearby to join a protest, so city life could explain both."},
      {t:"Phones cause protests", why:"This is the original claim about cause, not a third factor."},
      {t:"The researcher counted wrongly", why:"This is a measurement error, not a third factor."}]},
    {id:"e2u17-q70", lesson:"e2u17-l12", level:2, q:"Which method fits the question “Does a door-to-door visit make people more likely to vote?” best?", options:[
      {t:"A case study of one election", why:"In one election, you can’t separate the effect of the visits from everything else."},
      {t:"A field experiment that randomly chooses which households get a visit", ok:true, why:"The households are chosen at random, so the two groups are alike and researchers can compare them fairly."},
      {t:"A normative argument about voting", why:"The question asks about an effect, so it’s empirical."},
      {t:"A survey asking people whether they like visits", why:"People may like the visits and still not vote more because of them."}]},
    {id:"e2u17-q71", lesson:"e2u17-l12", level:3, q:"Ana says, “We should give city councils more power, because councils with more power have more trust.” What should a careful reader do first?", options:[
      {t:"Separate the “should” from the factual claim, and test whether power causes trust", ok:true, why:"The factual part may only be a correlation. A third factor, such as smaller or richer cities, could explain it."},
      {t:"Accept it, because trust is good", why:"You may agree that trust is good, but Ana’s claim about cause still needs evidence."},
      {t:"Reject it at once, because normative claims are only personal opinions and can’t be tested", why:"People can argue about normative claims with reasons, and they can test the empirical part."},
      {t:"Ask which party Ana supports", why:"Judge the claim by its evidence and reasoning, not by who says it."}]},
    {id:"e2u17-q72", lesson:"e2u17-l12", level:3, q:"Two imaginary countries are alike in language, income, history and system of government. One has a free press law and low corruption; the other has neither. What can the method of difference suggest, and what is its limit?", options:[
      {t:"The press law may be a cause, but two cases can’t rule out other differences", ok:true, why:"The method points to a likely cause, but two cases can’t prove it."},
      {t:"The press law certainly causes low corruption, because it is the only difference", why:"Two cases can’t prove a cause, because other differences may matter."},
      {t:"Nothing, because the countries are too similar", why:"The method of difference needs similar cases, so this isn’t a problem."},
      {t:"Low corruption certainly causes press freedom", why:"This is possible (it would be reverse causation), but the method can’t prove it either."}]}
  ]
});
