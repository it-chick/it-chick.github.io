/* International Studies · Unit 28 · Eastern Europe, the Balkans, Russia and Türkiye */
ICA.addUnit({
  id:"e4u29", track:"e4", n:28, title:"Eastern Europe, the Balkans, Russia and Türkiye", icon:"🌉",
  blurb:"From Tallinn to Diyarbakır, countries that changed at about the same time have taken very different roads. This unit begins where the story of the Soviet bloc ends, around 2004. It looks at courts and elections in Central Europe, power-sharing in Bosnia, the open question of Kosovo, and Ukraine’s choices since 1991. It then compares Belarus and Moldova, looks at Russia from the inside, and follows Türkiye’s arguments at home and its place among its neighbors. There is also pizza at a polling station, a wine cellar with street names and a ferry that waits for a tanker.",
  goals:[
    "Explain why countries that joined the EU at about the same time took different political roads, and what makes repair hard",
    "Describe how Bosnia and Herzegovina is governed, and what is agreed and still disputed between Kosovo and Serbia",
    "Tell the story of independent Ukraine through its people’s choices as well as through war",
    "Compare the choices open to Belarus and Moldova, and describe life in Transnistria",
    "Explain how Russia is governed, and judge how far a survey in Russia can be trusted",
    "Set out the main arguments inside Türkiye fairly, and read the Montreux Convention as a document"
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"e4u29-l1",
  read: [{book:"ospol", where:"Chapter 13, section 13.3 “Recent Trends: Illiberal Representative Regimes”", note:"Read the part on Hungary. It was written around 2021, long before Fidesz lost the election of 2026."}], title:"Different roads since the 1990s", minutes:65,
   hook:{q:"In December 2024, a constitutional court canceled a presidential election after the first round had already been counted. In which country did this happen?", options:["Belarus","Russia","Romania","Serbia"], answer:2, reveal:"**Romania**, a member of the EU and NATO. On December 6, 2024, its Constitutional Court canceled the whole election, two days before the second round. Some people said that the judges had saved democracy. Others said that they had harmed it. This lesson is about countries that had the same goal in the 1990s, and about how hard it is to protect a democracy, or to repair one."},
   goals:[
     "Compare the political roads of six countries that joined the EU in 2004 or 2007",
     "Explain how an elected government can weaken the checks on its own power, step by step",
     "Compare scholars’ explanations of why this happened in some places and not in others",
     "Explain why repairing courts and media raises legal problems of its own"
   ],
   learn:[
    {h:"The polling station that stayed open until almost three", body:[
      "On the night of October 15, 2023, hundreds of people were still standing in line in Jagodno, a new housing area in Wrocław, Poland. Voting had officially ended at nine. But anyone already in line had the right to vote, so the line moved on, slowly, through a cold night. Neighbors came out with tea, coffee and blankets, and people in the line ordered pizza. The last person voted at a quarter to three in the morning.",
      "Across Poland, about 74% of voters took part. No national election since the end of communism had brought out so many people. The governing party won the most votes but lost its majority.",
      "Why did people wait for up to five hours in the cold? Many on both sides believed that this vote would decide what kind of state Poland would be."
    ]},
    {h:"One start, six roads", body:[
      "*Life in the Soviet bloc, and what came after* (Social Science Primers) ends when these countries join the EU. This lesson starts there. To join, a country had to show stable democratic institutions, the rule of law and a working market economy. The EU could say, “First change this law, then you can come in.” Scholars call this pressure **conditionality**: a reward in return for change (see *Joining, waiting and leaving*).",
      "After entry, the reward was gone. In 2010, Philip Levitz and Grigore Pop-Eleches looked at the new members and found no general slide backward. Reforms had slowed, but they had not been reversed. EU money, trade and travel still gave people reasons to keep them. In the same year, one country’s road began to turn.",
      {table:[
        ["Country","One turning point","As of December 2026"],
        ["Estonia (EU 2004)","People could vote online in local elections from 2005. In the parliamentary election of 2023, for the first time, more people voted online than on paper.","Governments change often, but courts and media have stayed independent."],
        ["Czech Republic (EU 2004)","The party of the businessman Andrej Babiš was in opposition after the election of 2021. It came first in 2025.","Through elections, power has moved from one side to the other and back."],
        ["Poland (EU 2004)","The Law and Justice party (PiS) governed from 2015 to 2023 and changed the courts.","A new majority is trying to undo the changes, and the president often blocks it."],
        ["Hungary (EU 2004)","Viktor Orbán’s party Fidesz won two thirds of the seats in 2010.","It lost in April 2026, after 16 years. Péter Magyar’s Tisza party won more than two thirds, and he has been prime minister since May 9, 2026."],
        ["Romania (EU 2007)","A presidential election was canceled in 2024 and held again in 2025.","The pro-EU candidate Nicușor Dan won the new vote and is president."],
        ["Bulgaria (EU 2007)","Voters went to eight parliamentary elections between 2021 and 2026.","It has used the euro since January 2026. Former president Rumen Radev leads the government."]
      ]},
    ]},
    {h:"How checks can disappear legally", body:[
      "In Hungary’s election of 2010, Fidesz and its small partner won about 53% of the party-list vote and 263 of 386 seats. That is 68%. Hungary’s constitution could be changed with two thirds of the seats, so the winners could rewrite all the rules without asking anyone else. Voters had chosen them freely. The question is what they did next.",
      {table:[
        ["Step","What happened","Who objected"],
        ["Constitution","A new one passed in April 2011 with the votes of the governing side only. It took effect in January 2012.","The opposition, and the Venice Commission, the Council of Europe’s group of constitutional lawyers"],
        ["Judges","The retirement age was lowered to 62, so many senior judges had to leave.","The EU’s Court of Justice. In 2012, it said that this broke EU law."],
        ["Media","In late 2018, owners began to hand hundreds of news outlets to one foundation close to the government.","Press freedom groups"],
        ["Elections","Fidesz won again in 2014, 2018 and 2022.","Election observers from the OSCE. In 2022, they wrote that the vote was well run, but that there was no “level playing field”."]
      ]},
      "This is [[democratic-backsliding]], and many political scientists called the result [[competitive-authoritarianism]]: real elections on an unfair field. Miklós Bánkuti, Gábor Halmai and Kim Lane Scheppele described the first steps as early as 2012.",
      "Orbán himself said in 2014 that Hungary would move away from liberal democracy. His supporters defended this road. They said that Hungarians had chosen him four times in a row. They pointed to support for families, low taxes and strict border control. In their view, judges and Brussels officials whom nobody had elected should not overrule voters."
    ]},
    {h:"Poland: breaking and repairing", body:[
      "PiS never had the votes to change Poland’s constitution. It changed the courts by ordinary laws and by appointments. The best-known fight was about the **Constitutional Tribunal**, where judges chosen in a disputed way took seats from 2015. A new body to discipline judges followed. In July 2021, the EU’s Court of Justice ruled that this system broke EU law. In October 2021, the Court ordered Poland to pay €1 million a day until it obeyed an earlier order.",
      "PiS had an argument, too. It said that Poland’s judges were a closed group that chose its own members, and that elected politicians should have more say. The Venice Commission agreed that reform could be needed, but not that politicians should control it.",
      "In December 2023, Donald Tusk formed a new government. Then came the harder question. Thousands of judges had been appointed under the disputed rules, and they had decided hundreds of thousands of cases. Are those judges real judges? Are those divorces and bank cases still valid?",
      "New laws need the president’s signature. Andrzej Duda and, since August 2025, Karol Nawrocki are close to PiS, and both have used the veto. In 2026, the two sides were still fighting over who may sit on the Tribunal.",
      {key:"The **restoration dilemma**: if you obey the unfair rules, nothing changes. If you ignore them, you are doing what you accused your opponents of."},
      {fig:'<svg viewBox="0 0 340 372"><text x="85" y="20" text-anchor="middle">Hungary</text><text x="255" y="20" text-anchor="middle">Poland</text><path class="d-ink" d="M85 80 L85 330" stroke-width="2"/><path class="d-ink" d="M255 80 L255 330" stroke-width="2"/><rect class="d-gold" x="8" y="32" width="154" height="58" rx="8" stroke-width="2"/><text x="85" y="56" text-anchor="middle">2010</text><text class="s" x="85" y="76" text-anchor="middle">wins two thirds</text><rect class="d-gold" x="178" y="32" width="154" height="58" rx="8" stroke-width="2"/><text x="255" y="56" text-anchor="middle">2015</text><text class="s" x="255" y="76" text-anchor="middle">wins a small majority</text><rect class="d-rose" x="8" y="116" width="154" height="58" rx="8" stroke-width="2"/><text x="85" y="140" text-anchor="middle">2011–2012</text><text class="s" x="85" y="160" text-anchor="middle">new constitution</text><rect class="d-rose" x="178" y="116" width="154" height="58" rx="8" stroke-width="2"/><text x="255" y="140" text-anchor="middle">2015–2020</text><text class="s" x="255" y="160" text-anchor="middle">court laws, new judges</text><rect class="d-sage" x="8" y="200" width="154" height="58" rx="8" stroke-width="2"/><text x="85" y="224" text-anchor="middle">April 2026</text><text class="s" x="85" y="244" text-anchor="middle">voters change power</text><rect class="d-sage" x="178" y="200" width="154" height="58" rx="8" stroke-width="2"/><text x="255" y="224" text-anchor="middle">October 2023</text><text class="s" x="255" y="244" text-anchor="middle">voters change power</text><rect class="d-lup" x="8" y="284" width="154" height="76" rx="8" stroke-width="2"/><text x="85" y="306" text-anchor="middle">Tools for repair</text><text class="s" x="85" y="326" text-anchor="middle">two thirds: can</text><text class="s" x="85" y="344" text-anchor="middle">rewrite everything</text><rect class="d-lup" x="178" y="284" width="154" height="76" rx="8" stroke-width="2"/><text x="255" y="306" text-anchor="middle">Tools for repair</text><text class="s" x="255" y="326" text-anchor="middle">only ordinary laws,</text><text class="s" x="255" y="344" text-anchor="middle">and a veto</text></svg>', alt:"Two timelines side by side. Hungary: 2010, a party wins two thirds of the seats; 2011 to 2012, a new constitution; April 2026, voters change power; tools for repair: two thirds of the seats, so the new majority can rewrite everything. Poland: 2015, a party wins a small majority; 2015 to 2020, court laws and new judges; October 2023, voters change power; tools for repair: only ordinary laws, and the president has a veto.", cap:"The same problem, with different tools. Read each column from top to bottom."},
      "Hungary’s new majority has the opposite problem. Two thirds of the seats let it change anything. So the test is whether it will write rules that also protect the people it defeated."
    ]},
    {h:"Romania: a vote that was canceled", body:[
      "On November 24, 2024, Călin Georgescu came first in the first round of Romania’s presidential election. He was a far-right candidate whom polls had hardly noticed. Officials then published intelligence papers. They described a campaign on TikTok with paid and coordinated accounts, and spoke of a foreign state behind it. The Constitutional Court canceled the election on December 6. Georgescu denied breaking any rules.",
      {table:[
        ["The court was right","The court was wrong"],
        ["Hidden money and fake accounts can take a free choice away from voters.","Millions of people had voted, and nobody had shown that the count was false."],
        ["A court must act before a result becomes final.","The proof came from secret services and gave few details."],
        ["The vote was held again, and citizens decided.","People who distrust the state now have one more reason."]
      ]},
      "The Venice Commission answered in January 2025. A court may cancel an election, it said, but only in exceptional cases, with clear reasons and evidence that people can examine. Secret intelligence alone isn’t enough. In May 2025, Nicușor Dan, a mathematician and the mayor of Bucharest, won the new election against George Simion, the leader of a nationalist party."
    ]},
    {h:"Why there and not elsewhere?", body:[
      {table:[
        ["Explanation","The idea","Who argues this"],
        ["Party strategy","Leaders win by saying that “the real nation” is under attack, and then use that to justify taking control.","Milada Anna Vachudova (2020)"],
        ["The EU’s own weakness","EU money, party friends in Brussels and the freedom to leave all helped such governments to stay in power.","R. Daniel Kelemen (2020)"],
        ["A turn or a swerve?","A “turn” lasts. A “swerve” is less permanent and can be reversed. In 2017, only Hungary seemed close to a real turn.","Lenka Buštíková and Petra Guasti (2017)"],
        ["Look at the whole region","Hungary and Poland are not a model for everybody. Elsewhere, corruption and the power of rich business owners matter more.","Licia Cianetti, James Dawson and Seán Hanley (2018)"]
      ]},
      "These ideas can be true together. Notice what is missing. None of these scholars says that people in the region are “not ready” for democracy. Estonia, Poland and Hungary had a similar past and took different roads. The past alone can’t explain that.",
      "People also share more than politics. About every five years, thousands of singers fill one huge stage at Estonia’s Song Celebration in Tallinn. The tradition goes back to 1869.",
      {h:"Your turn"},
      "A new government has just won an election with 52% of the seats. The constitution needs two thirds to be changed. The old government had filled the public broadcaster’s board with its own supporters, by a legal vote, for nine years. The new minister says, “Voters gave us power. We’ll replace the whole board tomorrow by a simple decision.”",
      {ol:[
        "What’s the strongest argument for the minister?",
        "What’s the strongest argument against?",
        "Suggest one lawful step that both sides could accept."
      ]}
    ]},
    {h:"Check Your turn, and common misconceptions", body:[
      {ex:"1. For nine years, one side would control news that everyone pays for. Voters have just rejected that, and waiting means that the unfair situation goes on.\n2. The board was chosen by a legal vote. If a minister can remove it by a simple decision, the next government can do the same. The problem grows.\n3. Pass a law, in public and with experts’ advice, that creates a new way to choose the board. For example, the opposition, journalists and universities each name some members. It applies to this government, too.", label:"One possible answer"},
      "Did you find a rule that would also be fair to you if you lost the next election? That’s a good test for any repair.",
      {table:[
        ["Misconception","Closer to the truth"],
        ["Democracy ends with tanks in the street.","In Hungary, it weakened through laws, appointments and media sales, with elections every four years."],
        ["Once a country is in the EU, its democracy is safe.","The EU has more power before a country joins than after."],
        ["When the old party loses, everything goes back.","Judges, laws and company owners stay. Poland was still arguing in 2026."],
        ["The whole region is turning away from democracy.","Since 2021, governments in Poland, Hungary and the Czech Republic have lost elections and left office."]
      ]}
    ]},
    {h:"Where you’ll see this", body:[
      {table:[
        ["Where","What to look for"],
        ["Election news","The share of **votes** and the share of **seats**. They can be far apart."],
        ["Reports by election observers","Words such as “competitive”, “fair” and “level playing field”. Each one has a different meaning."],
        ["Headlines about “Brussels and Warsaw”","Which court is speaking, and about which law"]
      ]}
    ]},
    {h:"Key terms", body:[{terms:["eura-disproportional-win","democratic-backsliding","competitive-authoritarianism","judicial-independence","constitutional-court","eura-restoration-dilemma"]}]}
   ],
   try:[
    {id:"e4u29-l1-x1", after:1, type:"mcq", q:"Before 2004, the EU could make a candidate country change its laws. After 2004, this became much harder. Why?", options:[
      {t:"The EU’s courts closed after 2004.", why:"The EU’s Court of Justice kept working after 2004. It even ruled against Hungary and Poland."},
      {t:"The main reward, membership, had already been given.", ok:true, why:"A candidate country changes its laws because it wants to join. Conditionality works best while the country is still waiting for something."},
      {t:"New members left the single market, so EU law no longer applied to them.", why:"The new members stayed in the single market, and EU law applies to every member."},
      {t:"The new members had more votes than the old ones.", why:"The new members didn’t have more votes than the old ones, and votes aren’t the reason why the pressure got weaker."}
    ]},
    {id:"e4u29-l1-x2", after:2, type:"number", q:"In Hungary’s election of 2014, Fidesz and its partner won 133 of the 199 seats in the new, smaller parliament. What percent of the seats was that? Round to a whole number.", answer:67, tol:0.5, unit:"%", why:"133 ÷ 199 = 0.668, and 0.668 × 100 ≈ **67%**. Fidesz and its partner got just over two thirds of the seats with about 45% of the party-list vote.", wrongs:[
      {v:45, tol:1, why:"They got about 45% of the party-list votes. The question asks about seats."},
      {v:33, tol:1, why:"You found the share of seats that the other parties won. Use 133 instead of 66."}
    ], hint2:"Divide the seats they won by all the seats."},
    {id:"e4u29-l1-x3", after:3, type:"order", q:"Put these steps in Poland’s story in order.", items:[
      {t:"Poland joins the European Union.", why:"Poland became a member on May 1, 2004."},
      {t:"Law and Justice (PiS) wins a majority and begins to change the courts.", why:"PiS won this election in October 2015."},
      {t:"The EU’s Court of Justice rules against the system for disciplining judges.", why:"The Court of Justice made this ruling in July 2021."},
      {t:"Voters in Jagodno wait in line until almost three in the morning on the day when PiS loses its majority.", why:"The long line in Jagodno was on election day, October 15, 2023."},
      {t:"Karol Nawrocki becomes president.", why:"Nawrocki took office in August 2025. He used the veto, as Andrzej Duda had done before him."}
    ]},
    {id:"e4u29-l1-x4", after:4, type:"sort", q:"Which country does each sentence describe?", buckets:["Hungary","Poland","Romania"], items:[
      {t:"The winners could change the constitution without any other party.", b:0, why:"In Hungary, Fidesz had 263 of 386 seats in 2010. That was more than the two thirds it needed."},
      {t:"A court canceled a vote because of a hidden online campaign.", b:2, why:"Romania’s Constitutional Court canceled the vote on December 6, 2024."},
      {t:"The new government must pass ordinary laws, and a president can veto them.", b:1, why:"In Poland, PiS lost its majority in 2023, but the presidents were close to the party and still had the veto."},
      {t:"The retirement age of judges was lowered to 62.", b:0, why:"Hungary lowered the retirement age, and the EU’s Court of Justice ruled against this in 2012."},
      {t:"The EU’s Court ordered payments of €1 million a day.", b:1, why:"Poland had not obeyed an earlier order, so the Court ordered these payments in October 2021."},
      {t:"A mathematician won the second attempt.", b:2, why:"Nicușor Dan, a mathematician, won Romania’s new election in May 2025."}
    ]},
    {id:"e4u29-l1-x5", after:4, type:"spot", q:"A student’s notes on Romania’s presidential election of 2024–2025. Tap the sentences that are **wrong**.", ask:"wrong", parts:[
      {t:"The court canceled the election before the second round was held.", flag:false, why:"The court made its decision two days before the second round."}, " ",
      {t:"The Venice Commission said that a court may never cancel an election.", flag:true, why:"The Commission said that a court may cancel an election in exceptional cases, if there are clear reasons and evidence."}, " ",
      {t:"The intelligence papers that officials published described coordinated accounts on TikTok.", flag:false, why:"The papers did describe TikTok accounts that worked together."}, " ",
      {t:"Călin Georgescu won the new election in May 2025.", flag:true, why:"Nicușor Dan won the new election against George Simion."}, " ",
      {t:"People still disagree about whether the court was right.", flag:false, why:"Both sides have serious arguments, so the debate goes on."}
    ]},
    {id:"e4u29-l1-x6", after:5, type:"match", q:"Match each point about democratic backsliding in Central and Eastern Europe to the scholar or scholars who made it.", pairs:[
      ["Leaders win by saying that “the real nation” is under attack","Milada Anna Vachudova","Vachudova’s article of 2020 looks at the strategies that parties use to win."],
      ["EU money and party friends helped governments that weakened democracy to survive","R. Daniel Kelemen","Kelemen looks at how the EU itself was part of the problem."],
      ["Is democratic backsliding a lasting turn, or only a swerve?","Lenka Buštíková and Petra Guasti","Buštíková and Guasti thought that only Hungary was close to a lasting turn."],
      ["Don’t use Hungary and Poland as a model for the whole region","Licia Cianetti, James Dawson and Seán Hanley","These three ask readers to look at the problems that other countries have of their own."]
    ]},
    {id:"e4u29-l1-x7", after:5, type:"explain", q:"Explain to a friend why it can be hard to repair courts after an election, even when the new government has good intentions. Use Poland, and compare it with Hungary.", size:"3–5 sentences", hint:"What can each new government do with its share of seats? What happens to judges who are already in office?", model:"Judges who were appointed under the disputed rules stay in office, and they have decided many ordinary cases. If the new government ignores the rules to remove them, it does what it criticized. In Poland, the new majority can only pass ordinary laws, and the president can veto them. In Hungary, the new majority has two thirds of the seats, so it can change the constitution itself. Its problem is different: nothing stops it from writing rules that help only its own side.", points:["Says that judges and laws stay after an election","Explains the dilemma: obeying the rules changes little, and ignoring them repeats the harm","Mentions the president’s veto in Poland","Mentions the two-thirds majority in Hungary and its risk"]}
   ],
   apply:{intro:"Use one election to practice reading results and rules together.", tasks:[
     {t:"Votes and seats", how:["Choose a national parliamentary election from the last five years, in any country.","Find the official result on the election commission’s website: the winner’s share of votes and share of seats.","Work out the difference in percentage points.","Find out what share of seats is needed to change the constitution. Did the winner reach it alone?"], write:"Country and year… Votes… Seats… Difference… Needed to change the constitution… What this means…"},
     {t:"Read three lines by observers", how:["Go to the website of ODIHR, the OSCE’s election office, and open one report on a country from this lesson.","Read only the first page of the summary.","Copy the title of the report and its date. In your own words, write one thing that the observers praised and one that they criticized."], write:"Report and date… Praise… Criticism… A word I had to look up…"}
   ], proof:"One short table with votes and seats, and four lines about an observers’ report."},
   sources:[
     {t:"Buštíková, L. and Guasti, P. (2017), The Illiberal Turn or Swerve in Central Europe?, Politics and Governance 5(4): 166–176 (open access)", url:"https://doi.org/10.17645/pag.v5i4.1156"},
     {t:"Cianetti, L., Dawson, J. and Hanley, S. (2018), Rethinking “democratic backsliding” in Central and Eastern Europe: looking beyond Hungary and Poland, East European Politics 34(3): 243–256", url:"https://doi.org/10.1080/21599165.2018.1491401"},
     {t:"Vachudova, M. A. (2020), Ethnopopulism and democratic backsliding in Central Europe, East European Politics 36(3): 318–340", url:"https://doi.org/10.1080/21599165.2020.1787163"},
     {t:"Kelemen, R. D. (2020), The European Union’s authoritarian equilibrium, Journal of European Public Policy 27(3): 481–499", url:"https://doi.org/10.1080/13501763.2020.1712455"},
     {t:"Levitz, P. and Pop-Eleches, G. (2010), Why No Backsliding?, Comparative Political Studies 43(4): 457–485", url:"https://doi.org/10.1177/0010414009355266"},
     {t:"Bánkuti, M., Halmai, G. and Scheppele, K. L. (2012), Hungary’s Illiberal Turn: Disabling the Constitution, Journal of Democracy 23(3): 138–146", url:"https://doi.org/10.1353/jod.2012.0054"},
     {t:"Council of Europe, Venice Commission: urgent report on the cancellation of election results by constitutional courts (January 2025)", url:"https://www.coe.int/en/web/kyiv/-/venice-commission-urgent-report-on-the-cancellation-of-election-results-by-constitutional-courts-published"},
     {t:"ODIHR and partners, Hungary, parliamentary elections of April 12, 2026: preliminary statement", url:"https://odihr.osce.org/sites/default/files/documents/official_documents/2026/04/HUN%20Parliamentary%20Elections%202026%20PS_13.04.2026.pdf"}
   ]},
  /* ===================== LESSON 2 ===================== */
  {id:"e4u29-l2",
  read: [{book:"alstonhr", where:"Chapter 16, section 16.1 “A. International Criminal Tribunals for the Former Yugoslavia and Rwanda”", note:"What the Yugoslavia tribunal achieved and what it couldn’t, C1 level. The first lines blame old ethnic tension; many historians disagree."}, {book:"pilmpa", where:"Chapter 7, section 7.1 “C. Existential Questions: Creation, Continuity, and Extinction”", note:"C1 level. The part on recognition explains what it means when some states recognize a country and others don’t."}], title:"The Balkans after Yugoslavia", minutes:65,
   hook:{q:"How many people share the presidency of Bosnia and Herzegovina at the same time?", options:["One","Two","Three","Eight"], answer:2, reveal:"**Three**: one Bosniak, one Croat and one Serb. The chair passes from one to the next every eight months. A citizen who belongs to none of the three groups can’t be elected to the presidency at all. Two men, one Roma and one Jewish, took that rule to a European court in 2006, and won. This lesson explains why the rule is still there."},
   goals:[
     "Describe what happened to the states that came out of Yugoslavia, and where each stands today",
     "Explain how the Dayton agreement divides power in Bosnia and Herzegovina, and why people disagree about it",
     "Say what is agreed and what is disputed between Kosovo and Serbia",
     "Read a dispute about a name or a language from both sides"
   ],
   learn:[
    {h:"One warning, printed three times", body:[
      "Write “Smoking kills” in the three official languages of Bosnia and Herzegovina. *Pušenje ubija.* *Pušenje ubija.* *Пушење убија.* The first line is Bosnian, the second is Croatian and the third is Serbian. Two of them are identical, letter for letter. The third says the same thing in Cyrillic.",
      "People who speak one of these languages understand the others without an interpreter. In March 2017, writers and linguists from Bosnia and Herzegovina, Croatia, Montenegro and Serbia published a *Declaration on the Common Language*. They wrote that people in the four countries share one language with several standard forms, as English or German speakers do. Hundreds of public figures and organizations stood behind it. Others were angry. For them, the name of their language is part of the freedom that they won.",
      "The Balkans after Yugoslavia are full of questions like this one. What is shared? What is separate? And who decides?"
    ]},
    {h:"Seven countries, seven positions", body:[
      "The wars of the 1990s are told in the Social Science Primers and in *When states fail: the responsibility to protect*. International courts have ruled that the killing of more than 8,000 Bosniak men and boys at Srebrenica in July 1995 was genocide. This lesson looks at what was built afterward.",
      {table:[
        ["Country","Independent since","As of December 2026"],
        ["Slovenia","1991","In the EU and NATO since 2004"],
        ["Croatia","1991","In NATO since 2009 and the EU since 2013. It has used the euro since January 2023."],
        ["North Macedonia","1991","In NATO since 2020. EU candidate since 2005"],
        ["Bosnia and Herzegovina","1992","EU candidate since 2022"],
        ["Montenegro","2006, after a referendum (55.5% voted yes)","In NATO since 2017. It has gone furthest in its EU talks."],
        ["Serbia","2006, when its union with Montenegro ended","EU candidate since 2012. Not in NATO, by its own choice"],
        ["Kosovo","Declared in 2008; disputed","Recognized by most EU members and the US. Serbia, Russia, China and others do not recognize it."]
      ]},
      "Some things are shared again. Since July 2021, a phone from any country of the Western Balkans works in the others without roaming fees. Films, songs, basketball players and recipes cross the borders every day. In June 2026, Bosnia and Herzegovina’s football team reached the last 32 of the World Cup, and people celebrated in the streets of Sarajevo."
    ]},
    {h:"Dayton: a peace agreement that became a constitution", body:[
      "The [[eura-dayton-agreement|Dayton agreement]] was negotiated at an air base in Dayton, Ohio, and signed in Paris on December 14, 1995. It ended the war. One of its appendices, Annex 4, is still the country’s constitution. It was written in English, by diplomats and lawyers, as part of a peace deal.",
      {fig:'<svg viewBox="0 0 340 402"><rect class="d-gold" x="50" y="8" width="240" height="58" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Bosnia and Herzegovina</text><text class="s" x="170" y="52" text-anchor="middle">one state, a small government</text><path class="d-ink" d="M170 66 L170 84" stroke-width="2"/><rect class="d-lup" x="30" y="84" width="280" height="58" rx="8" stroke-width="2"/><text x="170" y="108" text-anchor="middle">Presidency of three</text><text class="s" x="170" y="128" text-anchor="middle">a Bosniak, a Croat and a Serb</text><path class="d-ink" d="M90 142 L90 164 M250 142 L250 164" stroke-width="2"/><rect class="d-sage" x="8" y="164" width="158" height="78" rx="8" stroke-width="2"/><text x="87" y="186" text-anchor="middle">Federation of</text><text x="87" y="204" text-anchor="middle">Bosnia-Herzegovina</text><text class="s" x="87" y="226" text-anchor="middle">mostly Bosniaks, Croats</text><rect class="d-sage" x="174" y="164" width="158" height="78" rx="8" stroke-width="2"/><text x="253" y="194" text-anchor="middle">Republika Srpska</text><text class="s" x="253" y="218" text-anchor="middle">mostly Serbs</text><path class="d-ink" d="M87 242 L87 262" stroke-width="2"/><rect class="d-soft" x="8" y="262" width="158" height="50" rx="8" stroke-width="2"/><text x="87" y="284" text-anchor="middle">10 cantons</text><text class="s" x="87" y="302" text-anchor="middle">each with a government</text><rect class="d-soft" x="174" y="262" width="158" height="50" rx="8" stroke-width="2"/><text x="253" y="284" text-anchor="middle">Brčko District</text><text class="s" x="253" y="302" text-anchor="middle">governs itself</text><rect class="d-rose" x="30" y="332" width="280" height="62" rx="8" stroke-width="2"/><text x="170" y="356" text-anchor="middle">High Representative</text><text class="s" x="170" y="376" text-anchor="middle">from abroad; can make or cancel laws</text></svg>', alt:"The levels of government in Bosnia and Herzegovina. At the top is one state with a small government, and a presidency of three people: a Bosniak, a Croat and a Serb. Below are two entities: the Federation of Bosnia and Herzegovina, with mostly Bosniaks and Croats, and Republika Srpska, with mostly Serbs. The Federation has ten cantons, each with a government. Brčko District governs itself. Outside these levels stands the High Representative, from abroad, who can make or cancel laws.", cap:"Count the governments: one state, two entities, ten cantons and a district make fourteen."},
      "This is [[consociationalism]], or power-sharing between groups. Each of the three can block decisions about its “vital interests”. Nobody can take over the whole state. The price is that decisions are slow, and that jobs and votes are tied to a group.",
      "The [[eura-high-representative|High Representative]] watches over the agreement for a group of states. Since 1997, the office has been able to remove officials and to impose laws. Christian Schmidt, a German, left the office in 2026. The US diplomat Louis Crishock took over as acting High Representative on July 1, because the states that oversee the agreement couldn’t agree on a new name."
    ]},
    {h:"Who can be president?", body:[
      "Dervo Sejdić is Roma. Jakob Finci is Jewish. The constitution calls people like them “Others”. The three seats in the presidency are only for Bosniaks, Croats and Serbs. On December 22, 2009, the European Court of Human Rights ruled that this was discrimination. As of December 2026, the constitution still hadn’t been changed. In that same autumn’s elections, the rule applied again.",
      "Why not? Each side would like a different repair.",
      {table:[
        ["Position","What people who hold it say"],
        ["Leaders of Republika Srpska","The entity’s powers were promised in 1995. The High Representative has taken some of them away without any vote. Some leaders have spoken of leaving the state."],
        ["Many Bosniak parties","The country needs a stronger common state that nobody can block or break up."],
        ["The largest Croat parties","Bosniaks outnumber Croats in the Federation and can choose the Croat member for them. The election law must change."],
        ["Civic parties, Sejdić and Finci","Citizens should be equal first. No office should ask who your parents were."]
      ]},
      "Lawyers disagree, too. Many welcomed the judgment. Others warned that a court can’t safely change just one part of an agreement that ended a war."
    ]},
    {h:"Kosovo and Serbia: what a document can and can’t settle", body:[
      "After the war of 1998–1999, the UN ran Kosovo under Security Council Resolution 1244. On February 17, 2008, its parliament declared independence. Serbia’s government says that Kosovo is still its province, and that Resolution 1244 protects its borders. Kosovo’s government says that its people were oppressed and driven out, and that they chose their own state.",
      "In July 2010, the International Court of Justice gave an [[advisory-opinion]]. The declaration “did not violate” international law, it said. It added that it had not been asked whether Kosovo was a state, and it didn’t say so. Kosovo’s government says that more than 100 states recognize it, and other counts are lower. Serbia, Russia, China and five EU members, including Spain and Greece, do not. Kosovo isn’t a UN member.",
      "Meanwhile, people need documents that work. Since 2011, the EU has led talks between the two governments.",
      {table:[
        ["Practical question","What was agreed","Still open"],
        ["Phone calls","Kosovo has had its own code, +383, since 2016.","Nothing"],
        ["License plates and ID cards","Each side accepts more of the other’s documents than before.","Every change can lead to new roadblocks and protests."],
        ["Serbs in Kosovo","In 2013, both agreed on an association of towns where most people are Serbs.","It hadn’t been created. Kosovo’s government fears a state within the state. Serbia’s says that a promise was broken."],
        ["The relationship","In Ohrid, in March 2023, both accepted an EU plan for normal relations.","Neither signed it, and each blames the other for the delay."]
      ]},
      "NATO troops have been in Kosovo since 1999. In September 2023, armed Serbs killed a Kosovo police officer in the village of Banjska, and tension rose again. Most days are quieter. In Prishtina, people meet for a macchiato, which many of them will tell you is the best in the world."
    ]},
    {h:"A name, a history and a neighbor", body:[
      "For about a quarter of a century, Greece objected to its neighbor’s name. Its own northern region is called Macedonia, and it feared a claim to land and to ancient history. In June 2018, the two governments met at Lake Prespa and signed the [[eura-prespa-agreement|Prespa Agreement]]. The country became **North Macedonia**, at home and abroad. In return, Greece accepted that its people may call their language Macedonian. The text says that this language is Slavic and has nothing to do with ancient Greece. Neither side got everything, and both governments lost votes because of it.",
      "Then a second neighbor spoke up. Bulgaria’s governments say that Macedonian grew out of Bulgarian, and that Bulgarians in the country need protection in its constitution. Most Macedonians see their language and nation as their own. In 2022, North Macedonia’s parliament accepted a plan that France had proposed. The EU talks would go forward once Bulgarians were named in the constitution (*Joining, waiting and leaving* tells the EU side). The change needs two thirds of parliament, and as of December 2026, it hadn’t been passed. Supporters say that one sentence would open the door to the EU. Opponents ask what will be demanded next.",
      {h:"Your turn"},
      "On November 1, 2024, a concrete roof fell at the railway station in Novi Sad, Serbia. Sixteen people died. The station had just been renovated, although officials said that the roof had not been part of the work. Students stopped lessons and stood in silence for the victims. They asked for the contracts to be published. Aleksandar Vučić’s party had been in government since 2012. It pointed to new roads, factories and jobs, and said that foreign interests stood behind the protests. In September 2026, Vučić resigned as president to lead his party’s campaign. On October 25, a list supported by the students won 140 of 250 seats in parliament, and Vučić’s list won 103. A presidential election was called for December 27, 2026.",
      {ol:[
        "Which facts here can be checked in public records? Name three.",
        "Which sentence reports a claim? Who makes it?",
        "Why might a student list be able to win when older opposition parties couldn’t?"
      ]}
    ]},
    {h:"Check Your turn, and common misconceptions", body:[
      {ex:"1. The date and place of the accident, the number of deaths, and the 140 seats. (The date of the presidential election, too.)\n2. “Foreign interests stood behind the protests” is a claim by Vučić and his party. The new roads and jobs are facts that can be checked, but the credit for them is part of the argument.\n3. One idea: many voters distrusted all parties. Students had no past in government, one clear demand and a daily, peaceful habit that anybody could join.", label:"One possible answer"},
      "The political scientist Florian Bieber asked in 2018 why unfair competition had returned to several countries in the region. He gave two reasons. Democratic institutions there were weak, and outside powers, above all the EU, had lost much of their power to push for change.",
      {table:[
        ["Misconception","Closer to the truth"],
        ["People in the Balkans have always hated each other.","Mixed towns and marriages were ordinary in Yugoslavia. The wars had leaders, plans and dates."],
        ["The World Court said that Kosovo is a state.","It said that the declaration didn’t break international law. It didn’t decide about statehood."],
        ["Dayton failed.","It ended the war, and there has been no return to war. It has also made change very hard. Both are true."]
      ]}
    ]},
    {h:"Where you’ll see this", body:[
      {table:[
        ["Where","What to look for"],
        ["Maps and drop-down menus","Kosovo may be missing, or have a dotted border or a note about its status."],
        ["Language settings","Bosnian, Croatian, Montenegrin and Serbian as four choices"],
        ["Sports","Kosovo has competed at the Olympic Games under its own flag since 2016."]
      ]}
    ]},
    {h:"Key terms", body:[{terms:["eura-dayton-agreement","eura-high-representative","consociationalism","eura-prespa-agreement","advisory-opinion","breakaway-state"]}]}
   ],
   try:[
    {id:"e4u29-l2-x1", after:1, type:"match", q:"Match each country to the fact about it.", pairs:[
      ["Croatia","It has used the euro since January 2023","Croatia joined the EU in 2013 and started using the euro ten years later."],
      ["Montenegro","A referendum in 2006 ended its union with Serbia","In Montenegro’s referendum, 55.5% voted to leave the union."],
      ["North Macedonia","It joined NATO in 2020, after it had changed its name","Greece had objected to the old name. The Prespa Agreement solved this, so the country could join."],
      ["Serbia","It is an EU candidate, but it has chosen not to join NATO","NATO bombed Serbia in 1999, and most people there are against joining."],
      ["Slovenia","It joined both the EU and NATO in 2004","Slovenia was the first of the seven countries of the former Yugoslavia to join them."]
    ]},
    {id:"e4u29-l2-x2", after:2, type:"number", q:"The chair of Bosnia’s presidency passes to the next member every eight months. A term is four years. How many times does **each** of the three members chair the presidency in one full term?", answer:2, tol:0, unit:"times", why:"Four years are 48 months, and 48 ÷ 8 = 6 turns. With three members, that makes 6 ÷ 3 = **2** turns each.", wrongs:[
      {v:6, tol:0, why:"There are 6 turns for all three members together. Divide them by three."},
      {v:16, tol:0, why:"You worked out 48 ÷ 3, which is how many months each member spends in the chair. The question asks how many times."}
    ], hint2:"First find how many turns of eight months fit into four years."},
    {id:"e4u29-l2-x3", after:3, type:"mcq", q:"Ana was born in Sarajevo. Her mother is Bosniak and her father is Jewish. She refuses to choose one group and registers as one of the “Others”. What can’t she do under the constitution, as of December 2026?", options:[
      {t:"Vote in national elections", why:"Ana can vote. The limit is about who can be elected to some offices."},
      {t:"Own a home in Republika Srpska", why:"Ana may own a home there. The constitution protects property and the right to choose where to live."},
      {t:"Take a case to a European court", why:"Ana could go to a European court. Sejdić and Finci did, and they won."},
      {t:"Stand for the state presidency", ok:true, why:"The three seats are reserved for a Bosniak, a Croat and a Serb, so Ana can’t run as one of the “Others”. A European court ruled against this in 2009."}
    ]},
    {id:"e4u29-l2-x4", after:3, type:"sort", q:"In Bosnia and Herzegovina, who is most likely to say each sentence?", buckets:["A leader of Republika Srpska","A civic party","A large Croat party"], items:[
      {t:"“A foreign official has taken powers that were promised to us in 1995.”", b:0, why:"Leaders of Republika Srpska often use this argument against the High Representative, a foreign official."},
      {t:"“Voters from another group are choosing our member of the presidency.”", b:2, why:"Bosniaks and Croats vote together in the Federation. There are more Bosniaks, so some Croats feel that others choose their member."},
      {t:"“A form shouldn’t ask me for my ethnic group before I can run for office.”", b:1, why:"Civic parties put the citizen before the ethnic group, as Sejdić and Finci did in their case."},
      {t:"“If the state takes more from our entity, we may leave it.”", b:0, why:"Some leaders of Republika Srpska have threatened to leave the state. Most countries reject this idea."},
      {t:"“The election law has to be changed so that our votes count as ours.”", b:2, why:"The largest Croat parties want a new election law more than anything else."}
    ]},
    {id:"e4u29-l2-x5", after:4, type:"spot", q:"A news app published this summary. Tap the sentences that are **wrong**.", ask:"wrong", parts:[
      {t:"Kosovo’s parliament declared independence in February 2008.", flag:false, why:"The parliament declared independence on February 17, 2008."}, " ",
      {t:"In 2010, the International Court of Justice confirmed that Kosovo is a state.", flag:true, why:"The Court said only that the declaration did not violate international law. It didn’t say whether Kosovo is a state."}, " ",
      {t:"All EU members recognize Kosovo.", flag:true, why:"Five EU members don’t recognize Kosovo: Cyprus, Greece, Romania, Slovakia and Spain."}, " ",
      {t:"Serbia’s government refers to Security Council Resolution 1244.", flag:false, why:"Serbia’s government says that this resolution protects its borders."}, " ",
      {t:"The two sides have held talks led by the EU.", flag:false, why:"The EU has led talks between the two sides since 2011."}
    ]},
    {id:"e4u29-l2-x6", after:5, type:"order", q:"Put these steps in North Macedonia’s story in order.", items:[
      {t:"The country leaves Yugoslavia, and Greece objects to its name.", why:"The country left Yugoslavia in 1991, and the argument about its name began."},
      {t:"It becomes a candidate for the EU.", why:"The EU made it a candidate in 2005, but the dispute over the name wasn’t solved yet."},
      {t:"Two governments sign an agreement at Lake Prespa.", why:"The Prespa Agreement was signed on June 17, 2018."},
      {t:"It joins NATO under its new name.", why:"The country joined NATO in March 2020, after the name was settled."},
      {t:"Parliament accepts a plan that includes naming Bulgarians in the constitution.", why:"Parliament voted for this plan in July 2022."}
    ]},
    {id:"e4u29-l2-x7", after:5, type:"explain", q:"Choose one dispute from this lesson: the presidency of Bosnia and Herzegovina, Kosovo’s status or the Macedonian language. Explain it so that people on **both** sides would say, “Yes, that’s our view.”", size:"4–6 sentences", hint:"Name each side exactly. Use “says that” for claims. Add one fact that both sides accept.", model:"Kosovo’s parliament declared independence in 2008, and both sides accept that date. Kosovo’s government says that its people were oppressed and driven out by Serbia’s forces, and that they then chose their own state. It points to the many states that recognize it, among them the United States and most EU members. Serbia’s government says that Kosovo is still its province, and that Security Council Resolution 1244 confirms Serbia’s borders. It points out that Kosovo isn’t a UN member. The International Court of Justice said that the declaration didn’t violate international law, but it didn’t decide whether Kosovo is a state.", points:["Names who holds each view, not whole peoples","Gives each side’s best argument","Uses “says that” or similar words for claims","Includes a fact, a date or a document that both sides accept"]}
   ],
   apply:{intro:"Practice reading an agreement for what it says and what it leaves open.", tasks:[
     {t:"Read one article of the Dayton constitution", how:["Search for “Dayton Peace Agreement Annex 4” on the OSCE’s website.","Find Article V, on the Presidency. Read only the first few lines.","Write down who can be a member and who elects each one.","Mark the words that the court’s judgment of 2009 was about."], write:"Members… Elected by… The words that shut some people out… How I would rewrite them…"},
     {t:"One product, several languages", how:["Find a package, a manual or an app that is sold in several Balkan countries. A photo online is fine.","Which languages are listed? Are any two texts nearly the same?","Write what a company gains, and what a reader might feel, if one is left out."], write:"Product… Languages… Nearly the same… Gain… Feeling…"}
   ], proof:"A short note on Article V and four lines about one label."},
   sources:[
     {t:"European Court of Human Rights, Sejdić and Finci v. Bosnia and Herzegovina (December 22, 2009); note in the American Journal of International Law", url:"https://www.cambridge.org/core/journals/american-journal-of-international-law/article/sejdic-finci-v-bosnia-and-herzegovina/E23CF13D5E961276C3E44D91E223261F"},
     {t:"OSCE, Dayton Peace Agreement: full text with Annex 4, the Constitution", url:"https://www.osce.org/bih/126173"},
     {t:"European Western Balkans (July 1, 2026), Louis J. Crishock appointed as the Acting High Representative for BiH", url:"https://europeanwesternbalkans.com/2026/07/01/louis-j-crishock-appointed-as-the-acting-high-representative-for-bih/"},
     {t:"International Court of Justice, Accordance with international law of the unilateral declaration of independence in respect of Kosovo (advisory opinion, July 22, 2010)", url:"https://www.icj-cij.org/case/141"},
     {t:"Bieber, F. (2018), Patterns of competitive authoritarianism in the Western Balkans, East European Politics 34(3): 337–354", url:"https://doi.org/10.1080/21599165.2018.1490272"},
     {t:"Euronews (November 3, 2026), North Macedonia leader hits back at Bulgaria’s demands for constitutional change", url:"https://www.euronews.com/2026/11/03/north-macedonia-leader-hits-back-at-bulgarias-demands-for-constitutional-change"},
     {t:"House of Commons Library: Serbia under Aleksandar Vučić and the 2026 parliamentary election", url:"https://commonslibrary.parliament.uk/research-briefings/cbp-12267/"},
     {t:"CRTA (Serbian election observers): final results of the 2026 parliamentary elections", url:"https://crta.plus/updates/final-results-2026-parliamentary-elections-serbia/"}
   ]},
  /* ===================== LESSON 3 (quiet) ===================== */
  {id:"e4u29-l3",
  read: [{book:"eir", where:"Chapter 13 “Voices of the People”", note:"See “‘Colour’ and ‘umbrella’ revolutions” for Ukraine in 2004 and its neighbors. Written before the full-scale war."}], title:"Ukraine since independence", minutes:65, quiet:true,
   hook:{q:"On December 1, 1991, Ukrainians voted on independence. In which parts of the country did most voters say yes?", options:["Only in the west","In the west and the center, but not in the east","Everywhere except Crimea","In every region, Crimea included"], answer:3, reveal:"**In every region, Crimea included.** In Ternopil and Ivano-Frankivsk, in the west, more than 98% said yes. In Donetsk and Luhansk, in the east, it was about 84%, and in Crimea about 54%. Across the country, it was more than 90%. This lesson follows the choices that people in Ukraine have made since then."},
   goals:[
     "Tell the story of Ukraine since 1991 through votes, protests and reforms",
     "Explain what changed when towns and villages received more power and money",
     "Describe who the Crimean Tatars are, and what a European court found about Crimea",
     "Write about a disputed event so that facts and claims stay apart"
   ],
   learn:[
    {h:"A song that you probably know", body:[
      "More than a hundred years ago, the composer Mykola Leontovych worked for about ten years on one short piece for choir. He had taken an old village song and built something bright around it. The words are about a swallow that flies into a house and promises a good year. The song is called “Shchedryk”.",
      "In 1919, a short-lived Ukrainian republic was fighting to survive. Its leaders sent a choir on tour through Europe, so that people would hear that the country existed. The republic was lost, but the choir went on, and in October 1922 it sang in New York. In 1936, Peter Wilhousky, an American whose family had Ukrainian roots, wrote English words about bells. Today the world sings it every winter as “Carol of the Bells”.",
      "It’s a small story about a large question: how does a country make itself heard? This is a quiet lesson. The war appears in it, but the people come first. *Understanding today’s wars* (Social Science Primers) looks at the war itself."
    ]},
    {h:"1991: yes, in every region", body:[
      "Ukraine’s parliament declared independence in August 1991. On December 1, voters were asked to confirm it. About 84% of them took part, and more than 90% said yes. People had different reasons: hopes for a better life, their language and history, or the memory of Chornobyl and of how slowly the Soviet authorities had told them about it.",
      "The new state had borders, a parliament and one of the largest stores of nuclear weapons in the world. In 1994, it agreed to give the weapons up. In return, Russia, the United States and the United Kingdom promised in Budapest to respect its independence and its existing borders. Twenty years later, Russia took control of Crimea all the same.",
      "The 1990s were hard. A few business owners became very rich and bought television channels and influence. But one thing was different from several neighbors: presidents lost elections and left. It happened in 1994, and again in 2010 and 2019."
    ]},
    {h:"Three times in the same square", body:[
      "Kyiv’s main square is called Maidan Nezalezhnosti, Independence Square. In Ukrainian, *maidan* simply means a square. Since 2014, it has also meant a public protest that stays.",
      {table:[
        ["When","What people asked for","What happened"],
        ["October 1990","Students on hunger strike wanted new elections and no new union treaty with Moscow.","The head of the Soviet Ukrainian government resigned."],
        ["November 2004 to January 2005, the [[eura-orange-revolution|Orange Revolution]]","An honest count. The official result named Viktor Yanukovych the winner, and observers reported serious fraud.","The Supreme Court ordered a new vote. Viktor Yushchenko won it."],
        ["November 2013 to February 2014, the [[eura-euromaidan|Euromaidan]], or Revolution of Dignity","At first, an agreement with the EU that the government had stopped at the last minute. After police beat students, a government that answers to the law.","About a hundred people were killed, most of them protesters. President Yanukovych left Kyiv, and parliament voted to remove him."]
      ]},
      "Yanukovych had also won once, in 2010, in an election that international observers praised. Voters in the east and south supported him most. In the winter of 2013–2014, surveys showed that the country was divided about the protests.",
      "Russia’s government calls what happened in February 2014 a coup. Ukraine’s parliament said that the president had left his post. It set a new election for May, and observers judged that vote to be largely fair. Most states accepted the new government."
    ]},
    {h:"Crimea and the Crimean Tatars", body:[
      "At the end of February 2014, Russian soldiers without badges took control of Crimea. A vote was held on March 16, while they were in control, and Russia declared the peninsula its own. The UN General Assembly said that the vote had no validity, by 100 votes to 11, with 58 abstentions. Crimea has been occupied by Russia since 2014 and is internationally recognized as part of Ukraine. Russia’s government says that Crimea’s people chose to join Russia.",
      "For some peoples, Crimea is their only homeland. The largest of them are the [[eura-crimean-tatars|Crimean Tatars]], a mostly Muslim people with a Turkic language. In May 1944, Stalin’s government deported the whole people, most of them to Central Asia. Many died. The rest could return only from the late 1980s, often to find other families in their homes. By 2012, they were about 14% of Crimea’s population.",
      "Most of their leaders opposed the takeover. In 2016, Russia’s authorities banned their elected council, the Mejlis. In June 2024, the European Court of Human Rights found a pattern of violations by Russia in Crimea. Among other things, it named disappearances, the silencing of Ukrainian media and of Ukrainian in schools, and discrimination against Crimean Tatars. Russia’s government does not accept the court’s authority.",
      "The people are still there, and so is their voice. In 2016, the singer Jamala won the Eurovision Song Contest with “1944”, a song about her great-grandmother. Its chorus is in Crimean Tatar. In 2021, a Ukrainian law set out the rights of the Crimean Tatars, the Karaites and the Krymchaks as Indigenous peoples."
    ]},
    {h:"Power moves to the village", body:[
      "The best-known reform of these years has no dramatic photo. Before 2014, Ukraine had more than 11,000 local councils. Many had a few hundred residents and almost no money. A village head had to travel to a bigger office and ask for a new roof for the school.",
      "From 2015, councils could join together of their own free will. By 2020, there were about 1,470 larger communities, called [[eura-hromada|*hromadas*]]. The important part was the money: 60% of the income tax paid in a community now stayed there. Residents could see what their taxes became: a bus, a library, a warm kindergarten.",
      "Economists compared communities that joined early with others that joined later. Trust in local government grew more where the change came first. Yet people there weren’t more satisfied with local services. So the researchers think that something else built the trust: neighbors had come together to decide. In 2024, a team led by Maryna Rabinovych linked the reform to the way communities held out after the invasion. Geography and money mattered, too.",
      {table:[
        ["Another reform","The idea","The difficulty"],
        ["Prozorro, since 2016","Public contracts are made on a website that anyone can check.","Some wartime contracts were kept off it for safety, and journalists had to push for openness."],
        ["Anti-corruption office, prosecutor and court, 2015–2019","Special bodies investigate the powerful.","In July 2025, a new law took away their independence. Thousands of people came out with cardboard signs, and parliament reversed it nine days later."]
      ]}
    ]},
    {h:"Languages, and who belongs", body:[
      "In 2019, voters chose Volodymyr Zelenskyy, a comedian and TV producer, with almost three quarters of the vote. He comes from Kryvyi Rih, a steel city in the southeast. His family is Jewish, and he grew up speaking Russian. The political scientists Olga Onuch and Henry Hale argue that he didn’t create Ukraine’s unity. A **civic** identity was already growing: you are Ukrainian because you belong to this country, whatever your first language is.",
      "Critics also have questions for him. They say that too much power has moved to the president’s office. And no national elections have been held since the full-scale invasion, because the law forbids them under martial law.",
      "Language is a real debate. A law of 2019 made Ukrainian the language of public life, including service in shops. Supporters say that it repairs a long injustice, because Ukrainian was held down under the tsars and in Soviet times. The Venice Commission said that it fully understood the aim, but that the law did not strike a fair balance with minority languages. People who speak Hungarian, Romanian, Russian and other languages asked for more room in schools. In 2023, Ukraine changed its rules on minorities as part of its path to the EU.",
      "Since 2022, many people have changed languages by choice. The researcher Volodymyr Kulyk gave his article on this a careful title: “Ukrainians now (say that they) speak predominantly Ukrainian”."
    ]},
    {h:"What people are doing now", body:[
      "As of December 2026, the war isn’t over. Both sides agreed to short holiday ceasefires that month, but there was no peace deal. More than five million Ukrainians are recorded as refugees abroad, and millions more have moved inside the country, according to UN agencies. Ukraine has been an EU candidate since June 2022, and its talks now cover every group of topics.",
      "Life goes on as well. In Kharkiv, children have had lessons in metro stations, basements and bunkers. In March 2026, about 20,000 were learning underground. Many new bookshops have opened, and publishers can hardly print enough in Ukrainian. In Kyiv, *The Witch of Konotop*, a dark comedy with music, became one of the most popular plays in years. In July 2022, UNESCO put the culture of cooking Ukrainian borscht on its list of heritage that needs protection. Families still argue about whether beans belong in it.",
      {h:"Your turn"},
      "Two people describe February 2014 in one sentence each. **A:** “A coup removed the legal president.” **B:** “The people threw out a dictator.”",
      {ol:[
        "Which words carry a judgment?",
        "Write one or two sentences with only facts that both could check.",
        "Add one sentence for each side’s claim. Name who says it."
      ]}
    ]},
    {h:"Check Your turn, and a few corrections", body:[
      {ex:"1. In A: “coup” and “legal”. In B: “the people”, as if everyone had agreed, and “dictator”.\n2. “After months of protests in which about a hundred people were killed, President Yanukovych left Kyiv in February 2014. Parliament voted to remove him and set a new election for May.”\n3. “Russia’s government calls this a coup. Ukraine’s parliament said that he had left his post.”", label:"One possible answer"},
      {table:[
        ["You may hear","Closer to the evidence"],
        ["“Ukraine is divided into two halves.”","Regions vote differently, as in many countries. But every region chose independence in 1991, and Zelenskyy won almost all of them in 2019."],
        ["“People who speak Russian support Russia.”","Many Ukrainian soldiers, volunteers and refugees grew up speaking Russian."],
        ["“Reform stopped when the war began.”","Local communities, open contracts and the talks with the EU went on, with real difficulties."]
      ]},
      "If this subject is close to you, you don’t have to study it in one sitting. Take a break, call somebody you like, or put on the song from the first section. If the news makes it hard to sleep or work, talk to someone you trust or to a health professional."
    ]},
    {h:"Where you’ll see this", body:[
      {table:[
        ["Where","What to notice"],
        ["Names on maps","Kyiv, Kharkiv, Odesa and Lviv come from Ukrainian. Kiev, Kharkov, Odessa and Lvov come from Russian."],
        ["News about the EU","Words such as *candidate*, *cluster* and *chapter*: steps in the talks, not membership"],
        ["Winter concerts","“Carol of the Bells”, by Mykola Leontovych"]
      ]}
    ]},
    {h:"Key terms", body:[{terms:["eura-orange-revolution","eura-euromaidan","eura-crimean-tatars","eura-hromada","annexation","military-occupation","decentralization"]}]}
   ],
   try:[
    {id:"e4u29-l3-x1", after:1, type:"mcq", q:"What does the vote of December 1991 tell us about the idea that eastern Ukraine never wanted independence?", options:[
      {t:"It supports the idea, because the east voted no.", why:"The east voted yes. In Donetsk and Luhansk, it was about 84%."},
      {t:"It goes against it, because large majorities there said yes.", ok:true, why:"People may change their minds later, but in 1991 large majorities in the east wanted independence. So “never” is wrong."},
      {t:"It tells us nothing, because the east could not vote.", why:"People in every region voted, and that includes the east."},
      {t:"It proves that everyone in the east has always held the same opinion about every question since 1991.", why:"One vote can’t show that everyone agrees, or that they always will. People and their opinions change."}
    ]},
    {id:"e4u29-l3-x2", after:2, type:"order", q:"Put these moments in order.", items:[
      {t:"Students on hunger strike camp on the square in Kyiv.", why:"The students camped there in October 1990, before Ukraine was independent."},
      {t:"Voters confirm independence.", why:"The referendum was on December 1, 1991."},
      {t:"The Supreme Court orders a new presidential vote.", why:"The court made this decision in December 2004, during the Orange Revolution."},
      {t:"The government stops an agreement with the EU, and people gather on the square.", why:"The government stopped the agreement in November 2013, and the protests began."},
      {t:"Voters choose a former comedian as president.", why:"Volodymyr Zelenskyy was elected in April 2019."}
    ]},
    {id:"e4u29-l3-x3", after:3, type:"spot", q:"Tap the sentences that are **not accurate**.", ask:"not accurate", parts:[
      {t:"The Crimean Tatars were deported from Crimea in 1944.", flag:false, why:"Stalin’s government deported the whole people from Crimea."}, " ",
      {t:"Most states recognize Crimea as part of Russia.", flag:true, why:"Most states see Crimea as part of Ukraine. The UN General Assembly said that the vote of March 2014 had no validity."}, " ",
      {t:"In 2024, a European court found repeated violations of rights in Crimea.", flag:false, why:"The European Court of Human Rights ruled on this on June 25, 2024."}, " ",
      {t:"The Mejlis is a kind of Crimean Tatar food.", flag:true, why:"The Mejlis is the elected council of the Crimean Tatars. Russia’s authorities banned it in 2016."}, " ",
      {t:"Jamala’s song “1944” has a chorus in Crimean Tatar.", flag:false, why:"Jamala won the Eurovision Song Contest with this song in 2016."}
    ]},
    {id:"e4u29-l3-x4", after:4, type:"number", q:"People in one *hromada* pay 50 million hryvnias of income tax in a year. Under the rule in this lesson, how many million hryvnias stay in the community?", answer:30, tol:0, unit:"million hryvnias", why:"The community keeps 60% of the tax, and 60% of 50 million is 0.60 × 50 = **30** million.", wrongs:[
      {v:20, tol:0, why:"You found the 40% that goes elsewhere. The question asks how much stays."},
      {v:60, tol:0, why:"You wrote down the percentage. Now work out 60% of 50 million."}
    ], hint2:"The share that stays is 60%."},
    {id:"e4u29-l3-x5", after:5, type:"sort", q:"Which idea of a nation does each sentence show?", buckets:["Civic: belonging to the country","Ethnic: ancestry or language"], items:[
      {t:"“My parents spoke Hungarian, and I’m a Ukrainian citizen like everyone else here.”", b:0, why:"The speaker belongs because of citizenship, whatever language the family speaks."},
      {t:"“You’re only one of us if your grandparents were.”", b:1, why:"This speaker accepts only people with the right ancestors."},
      {t:"“We come from many families, and we chose this country together.”", b:0, why:"The speaker says that people chose the country together. That kind of choice is central to a civic identity."},
      {t:"“Someone with that accent can’t really belong.”", b:1, why:"The speaker uses language, here an accent, to decide who belongs."},
      {t:"“Everyone who votes, works and cares for this place is part of it.”", b:0, why:"The speaker cares about what people do for the place. Their family or language doesn’t matter."}
    ]},
    {id:"e4u29-l3-x6", after:5, type:"mcq", q:"Volodymyr Kulyk put “say that they” in brackets in his title. Why?", options:[
      {t:"He believes that nobody in Ukraine speaks Ukrainian.", why:"Kulyk describes a real change toward Ukrainian, so he doesn’t believe this."},
      {t:"He wanted the title to be as long as possible.", why:"The words in brackets add something important for the reader. Length wasn’t the goal."},
      {t:"The survey asked only teachers and journalists.", why:"The research is about people across the whole country."},
      {t:"A survey shows what people report, not exactly what they do.", ok:true, why:"In a survey, people may name the language that they’d like to speak. Their answers may differ from what they do every day, and that’s interesting in itself."}
    ]},
    {id:"e4u29-l3-x7", after:4, type:"explain", q:"Explain why giving money and decisions to local communities could help people to trust their government more. Use one example of something that residents could see.", size:"3–4 sentences", hint:"What changed for a village head after 2015? What could a resident check with their own eyes?", model:"Before the reform, a village council had almost no money and had to ask a higher office for everything. After 2015, communities could join together and keep 60% of the income tax paid there. Residents could see the result, for example a warm kindergarten or a new bus. If something went wrong, they knew whom to ask. Neighbors also had to come together and decide. Researchers found that trust in local government did grow, and they think that deciding together was the main reason.", points:["Says how little money or power small councils had before","Mentions the 60% of income tax or the joining of communities","Gives a visible example","Links deciding together, or what people can check, to trust"]}
   ],
   apply:{intro:"Two calm tasks. Choose one, or do both on different days.", tasks:[
     {t:"One city, two spellings", how:["Choose Kyiv, Kharkiv, Odesa or Lviv.","Search for the name with its Ukrainian and its Russian spelling in one newspaper’s archive or in a library catalog.","Note about when the newspaper or library changed its spelling, if it did."], write:"City… Old spelling… New spelling… When it changed… What I think the reason was…"},
     {t:"Read something by somebody from Ukraine", how:["Choose one author: Serhiy Zhadan (poems and novels), Andrey Kurkov (novels, written in Russian), Serhii Plokhy (history) or Oksana Zabuzhko (essays and novels).","Read one poem, interview or book page.","Write down one sentence that you’d like to remember, in your own words."], write:"Author… What I read… In my own words… A question I’d ask the author…"}
   ], proof:"A few lines about a spelling, or a few lines about something that you read."},
   sources:[
     {t:"Rabinovych, M. and others (2024), Explaining Ukraine’s resilience to Russia’s invasion: The role of local governance, Governance 37(4): 1121–1140", url:"https://doi.org/10.1111/gove.12827"},
     {t:"Arends, H., Brik, T., Herrmann, B. and Roesel, F., Ukraine’s resilience: how administrative reform boosted social capital and trust (summary of their article in the Journal of Comparative Economics, 2023)", url:"https://cepr.org/voxeu/columns/ukraines-resilience-how-administrative-reform-boosted-social-capital-and-trust"},
     {t:"Kulyk, V. (2023), Ukrainians Now (Say That They) Speak Predominantly Ukrainian, Ukrainian Analytical Digest 1", url:"https://www.ssoar.info/ssoar/bitstream/handle/document/88992/ssoar-ukrainad-2023-1-kulyk-Ukrainians_Now_Say_That_They.pdf"},
     {t:"Onuch, O. and Hale, H. E. (2022), The Zelensky Effect, Hurst and Oxford University Press", url:"https://www.hurstpublishers.com/book/the-zelensky-effect/"},
     {t:"European Court of Human Rights, Ukraine v. Russia (re Crimea), Grand Chamber judgment of June 25, 2024", url:"https://www.echr.coe.int/w/grand-chamber-judgment-in-an-inter-state-case"},
     {t:"UN News (March 27, 2014), the General Assembly’s vote on Ukraine’s territorial integrity (resolution 68/262)", url:"https://news.un.org/en/story/2014/03/464812"},
     {t:"Council of Europe (December 6, 2019), the Venice Commission’s opinion on Ukraine’s state language law", url:"https://www.coe.int/en/web/kyiv/-/state-language-law-of-ukraine-fails-to-strike-balance-between-strengthening-ukrainian-and-safeguarding-minorities-linguistic-rights-says-venice-commis"},
     {t:"UNHCR, Ukraine emergency: people displaced inside and outside the country", url:"https://www.unhcr.org/emergencies/ukraine-emergency"}
   ]},
  /* ===================== LESSON 4 ===================== */
  {id:"e4u29-l4",
  read: [{book:"ospol", where:"Chapter 13, section 13.1 “Contemporary Government Regimes: Power, Legitimacy, and Authority”", note:"A long section. The part on Belarus comes late, and shows how a government can steer what people hear. It covers only Belarus, not Moldova."}], title:"Belarus and Moldova", minutes:60,
   hook:{q:"In October 2024, about 1.5 million people voted on whether to write the goal of joining the EU into Moldova’s constitution. By how many votes did “yes” win?", options:["About 10,000","About 100,000","About 300,000","About 600,000"], answer:0, reveal:"**About 10,000**: 50.35% to 49.65%. Inside Moldova, slightly more people voted no. The votes of Moldovans abroad decided it. In Belarus, four years earlier, people had asked for something simpler: an honest count. This lesson puts the two neighbors of Ukraine side by side."},
   goals:[
     "Compare the political systems and foreign ties of Belarus and Moldova",
     "Explain what happened in Belarus in 2020, and what has happened since",
     "Explain why Moldova’s votes on Europe are so close, and who sees them differently",
     "Describe everyday life in Transnistria without calling it either a normal state or a joke"
   ],
   learn:[
    {h:"A courtyard and a cellar", body:[
      "In August 2020, just before the election, two DJs at a public event in Minsk played a song that nobody had ordered: “Changes”, by the Soviet rock singer Viktor Tsoi. They were prosecuted for it. Then someone painted the two of them, arms raised, on a wall between apartment blocks. City workers painted over it. By the next morning, it was back. This happened again and again. Neighbors who had never spoken began to meet there in the evenings, with tea, cakes and concerts. They called their courtyard the Square of Changes.",
      "In Moldova, not far from the capital, Chișinău, there’s another unusual place. In Cricova, about a hundred kilometers of tunnels run under the hills. The tunnels have street signs: Cabernet Street, Pinot Street. Millions of liters of wine rest here at the same cool temperature all year. In 2006 and again in 2013, Russia banned Moldovan wine. In 2006, its officials spoke of a health risk, and many observers saw political pressure. The wine makers had to learn new markets, and they did. Most of their bottles now go elsewhere, and many go to the EU.",
      "The courtyard shows what a state may try to shut down. The cellar shows how a small country can find new markets when a big one closes its doors."
    ]},
    {h:"Two neighbors side by side", body:[
      {table:[
        ["","Belarus","Moldova"],
        ["People","About 9 million","About 2.4 million, without Transnistria"],
        ["Who governs","One president since 1994, Alyaksandr Lukashenka (in Russian, Lukashenko)","Elected parliaments and presidents who have changed many times. President Maia Sandu since 2020"],
        ["Economy","Large state companies: tractors, fertilizer, dairy, oil products","Farms, wine, services, and money sent home by people who work abroad"],
        ["Foreign ties","The [[eura-union-state|Union State]] and a military alliance with Russia","Neutral under its constitution. EU candidate since June 2022"],
        ["Languages in public life","Belarusian and Russian, but mostly Russian","Romanian, with Russian, Ukrainian, Gagauz and others"]
      ]},
      "Both were Soviet republics until 1991. Both lost many young people to jobs abroad. Both buy energy from others. So geography and history can’t explain everything. Institutions and choices matter, too."
    ]},
    {h:"Belarus: a bargain, and the summer of 2020", body:[
      "Lukashenka won a free election in 1994. He promised order, and an end to corruption. Two years later, a referendum gave him power over parliament and the courts. Another, in 2004, ended the limit on terms.",
      "Researchers describe an unwritten bargain. The state kept factories open and paid wages and pensions on time. In return, people stayed out of politics. For many, it worked for years. A technology park near Minsk grew as well, and programmers there helped to build games and apps that are used all over the world.",
      "By 2020, the bargain was weak. Wages had stood still. When the pandemic came, Lukashenka joked about it, and volunteers bought masks for hospitals. Several opponents were jailed before the election or not allowed to run. So Sviatlana Tsikhanouskaya, a teacher, ran in place of her husband. Officials announced about 80% for Lukashenka and 10% for her. Tens of thousands of people marched, week after week.",
      "Seventeen states of the OSCE asked for an independent report. Its author, the Austrian law professor Wolfgang Benedek, found that there had been fraud in the election, and that police had tortured prisoners systematically. The government did not let him visit the country and did not answer his questions. It said that the protests were directed from abroad. In November, a young artist, Raman Bandarenka, was beaten at the Square of Changes and died."
    ]},
    {h:"Belarus since then", body:[
      "Tens of thousands of people were detained in the first months. Several hundred thousand left the country. Among those jailed was Ales Bialiatski, who had founded the human rights center Viasna and shared the Nobel Peace Prize in 2022. He was freed in December 2025, together with Maria Kalesnikava, a musician who had torn up her passport so that she couldn’t be forced out. The government released more people in 2026, in deals with the United States about [[sanctions]]. In October 2026, Viasna still counted 886 political prisoners. Officials say that there are none, only people who broke the law.",
      "The government needed help in 2020, and Russia gave it. In February 2022, Russian troops entered Ukraine from Belarus. Both governments say that Russian nuclear weapons have been placed there. Lukashenka presents himself as the leader who kept his own army out of the war. His critics answer that he gave away the country’s freedom to choose.",
      "Something else is alive, and it’s older than all this. In the census of 2019, more than half of the people called Belarusian their native language, but only about a quarter spoke it at home. Now people learn it in online courses, sing in it and publish in it, many of them from Vilnius and Warsaw. The writer Svetlana Alexievich won the Nobel Prize in Literature in 2015 for books built from ordinary people’s voices. And on a night in early July, people still jump over fires and float flower wreaths on rivers for Kupala Night."
    ]},
    {h:"Moldova: big choices, small margins", body:[
      "Moldovans have voted in very different directions, and governments have lost power peacefully. In 2020 they chose Maia Sandu, a former World Bank economist, as president. Her party, PAS, wants to join the EU.",
      {table:[
        ["Vote","Result","What people argued about"],
        ["Referendum, October 2024","50.35% yes to the EU goal","Police said that a network around the businessman Ilan Șor, who had fled to Moscow, was paying voters. Russia’s government denied any part in it."],
        ["President, November 2024","Sandu 55%, Alexandr Stoianoglo 45%","Stoianoglo won more votes inside the country. Voters abroad decided."],
        ["Parliament, September 2025","PAS 50.2% and 55 of 101 seats","Two parties were shut out two days before the vote. The opposition also said that too few polling stations opened in Russia and for people from Transnistria."]
      ]},
      "Observers from ODIHR said that voters had a real choice in 2025. They also criticized those late decisions, illegal money and foreign interference. The opposition says that PAS talks about Europe and forgets prices and wages. Its supporters answer that EU law and EU money are the way to better wages. By December 2026, all groups of topics in the EU talks were open. Opening a topic is a beginning, not a promise of membership.",
      {ex:"Count for yourself. In the referendum, 749,719 people voted yes and 739,155 voted no.\n\n1. Difference: 749,719 − 739,155 = 10,564 votes.\n2. All valid votes: 749,719 + 739,155 = 1,488,874.\n3. Share of yes: 749,719 ÷ 1,488,874 = 0.5035, or **50.35%**.\n4. If just 5,283 people had changed from yes to no, the result would have changed.", label:"Example: how close is close?"}
    ]},
    {h:"What’s the language called?", body:[
      "The constitution of 1994 called the state language Moldovan. The declaration of independence had called it Romanian. Linguists see one language. In Soviet times it was written in Cyrillic, and officials stressed the difference. In 2013, the Constitutional Court chose “Romanian”, and in March 2023, parliament put the word into all laws. Even so, in the census of 2024, more people wrote “Moldovan” than “Romanian” as their mother tongue. For some, it’s simply the name that their grandmother used.",
      "In the south, about 100,000 people speak something quite different. The Gagauz are Orthodox Christians with a Turkic language, close to Turkish. In 1994, Moldova gave [[eura-gagauzia|Gagauzia]] autonomy by law, with its own assembly and leader. No war was fought over it, and scholars often mention it as a success. The success is under strain today. Most Gagauz voters are against joining the EU. In August 2025, their elected leader, Evghenia Guțul, was sentenced to seven years in prison for illegal party money. An appeals court upheld the sentence in May 2026, and in August the region’s assembly declared her post vacant. She calls the case political, and the government says that the courts decided."
    ]},
    {h:"Transnistria: an ordinary day in an unrecognized place", body:[
      "Between the river Dniester and Ukraine is [[eura-transnistria|Transnistria]], a [[breakaway-state]]. It has its own money, police and stamps. No UN member recognizes it. Russian soldiers have been there since the war of 1992. Russia calls them peacekeepers, and Moldova and the UN General Assembly have asked for them to leave.",
      "What does this mean on a Tuesday? A nurse in the main city, Tiraspol, may have three passports: a Moldovan one for trips to the EU, a Russian one for a pension and a local one. Her salary is in a currency that no bank in Paris will exchange. Her son’s football team, Sheriff Tiraspol, plays in the Moldovan league. In September 2021, it beat Real Madrid in Madrid. Many local factories sell to the EU, under Moldova’s trade agreement.",
      "For years, the region paid nothing for Russian gas, and life was cheap. On January 1, 2025, the gas stopped. Gazprom said that Moldova had not paid its debts. Moldova’s government disputed the debt and called it pressure. For a month, homes on the left bank were without central heating, and power was cut for hours each day. Families cooked on wood stoves in courtyards. EU money and new deals brought some gas back, but the old model is gone.",
      {h:"Your turn"},
      "A travel video calls Transnistria “a country that doesn’t exist, a Soviet museum where time has stopped”.",
      {ol:[
        "What does the video get wrong about its status?",
        "Who might be hurt by the word “museum”, and why?",
        "Write two better sentences for the video."
      ]}
    ]},
    {h:"Check Your turn, and common misconceptions", body:[
      {ex:"1. It isn’t a recognized country, but it does exist: people work, vote, pay bills and go to school there. In law, it’s part of Moldova.\n2. The people whose home it is. A museum has objects and visitors. They have jobs, worries and phones.\n3. “Transnistria broke away from Moldova in the early 1990s, and no UN member recognizes it. Hundreds of thousands of people make a living there between two systems, and many of them have more than one passport.”", label:"One possible answer"},
      {table:[
        ["Misconception","Closer to the truth"],
        ["Belarusians support everything that their government does.","Tens of thousands marched in 2020. After that, speaking openly became dangerous."],
        ["Moldova is split between Romanians and Russians.","People also vote by age, wages, region and trust. Many Russian speakers voted for the EU goal, and many Romanian speakers against it."],
        ["Every region with a different language becomes a war.","Gagauzia got autonomy by law in 1994, without a war."]
      ]}
    ]},
    {h:"Where you’ll see this", body:[
      {table:[
        ["Where","What to look for"],
        ["The names of people and places","Lukashenka and Lukashenko, Belarus and the older “Byelorussia”: the spelling shows which language it comes from."],
        ["A wine label","“Product of Moldova” and a protected region such as Codru"],
        ["Election nights","Results that change late, when votes from abroad are counted"]
      ]}
    ]},
    {h:"Key terms", body:[{terms:["eura-union-state","eura-gagauzia","eura-transnistria","breakaway-state","diaspora","sanctions"]}]}
   ],
   try:[
    {id:"e4u29-l4-x1", after:1, type:"sort", q:"Does each fact describe Belarus or Moldova?", buckets:["Belarus","Moldova"], items:[
      {t:"The constitution says that the country is neutral.", b:1, why:"Moldova’s constitution of 1994 says this. Belarus has a military alliance with Russia."},
      {t:"The same president has been in office since 1994.", b:0, why:"Alyaksandr Lukashenka has been president of Belarus since 1994."},
      {t:"Governments have lost elections and left.", b:1, why:"In Moldova, this has happened several times."},
      {t:"It is linked to Russia in the Union State.", b:0, why:"Belarus and Russia are still separate states, but a treaty ties them together."},
      {t:"It has been an EU candidate since June 2022.", b:1, why:"Moldova became a candidate on the same day as Ukraine."},
      {t:"Large state companies make tractors and fertilizer.", b:0, why:"In Belarus, the state owns much of the industry."}
    ]},
    {id:"e4u29-l4-x2", after:2, type:"mcq", q:"What did people get, and what did they give, in the “unwritten bargain” between state and society that researchers describe in Belarus?", options:[
      {t:"They got free elections and gave up their pensions.", why:"The state offered pensions as part of the bargain, so people didn’t give them up. And the elections weren’t free."},
      {t:"They got EU membership and gave up their currency.", why:"Belarus isn’t a member of the EU."},
      {t:"They got steady jobs and pay, and stayed out of politics.", ok:true, why:"People accepted this as long as the state looked after them. When wages stopped growing and the state seemed careless in the pandemic, the bargain got weaker."},
      {t:"They got the right to private factories and in return paid no taxes at all to the state for ten years.", why:"The state kept control of the large factories, so this is nearly the opposite of what happened."}
    ]},
    {id:"e4u29-l4-x3", after:3, type:"order", q:"Put these events in Belarus in order.", items:[
      {t:"Lukashenka wins a free presidential election.", why:"Lukashenka won this election in July 1994."},
      {t:"A referendum ends the limit on terms.", why:"The referendum was in October 2004. After it, the president could run again and again."},
      {t:"Sviatlana Tsikhanouskaya runs in place of her husband.", why:"Tsikhanouskaya ran for president in the summer of 2020."},
      {t:"Russian troops enter Ukraine from Belarus.", why:"The troops crossed the border in February 2022."},
      {t:"Ales Bialiatski is freed.", why:"Bialiatski was freed in December 2025, after more than four years in prison."}
    ]},
    {id:"e4u29-l4-x4", after:4, type:"number", q:"In Moldova’s parliamentary election of 2025, PAS won 55 of 101 seats. How many seats more than the smallest possible majority is that?", answer:4, tol:0, unit:"seats", why:"The smallest majority of 101 seats is 51, and 55 − 51 = **4**.", wrongs:[
      {v:9, tol:0, why:"You compared PAS (55) with all the other parties together (46). Compare it with the smallest majority instead."},
      {v:5, tol:0, why:"You may have used 50 as the majority. Half of 101 is 50.5, so a majority needs 51 seats."}
    ], hint2:"More than half of 101 seats is 51."},
    {id:"e4u29-l4-x5", after:5, type:"match", q:"Match each group or place to the best description.", pairs:[
      ["The Gagauz","Orthodox Christians with a Turkic language and autonomy by law","The Gagauz have had this autonomy in Moldova since 1994."],
      ["Transnistria","A region that runs itself, with Russian troops and no recognition","Transnistria broke away from Moldova in the early 1990s."],
      ["Viasna","A human rights center that counts political prisoners","Ales Bialiatski founded Viasna."],
      ["PAS","A party that wants Moldova to join the EU","PAS won 55 seats in the election of 2025."]
    ]},
    {id:"e4u29-l4-x6", after:6, type:"spot", q:"Tap the parts of this post that are **wrong or unfair**.", ask:"wrong or unfair", parts:[
      {t:"Tiraspol is the main city of Transnistria.", flag:false, why:"Tiraspol really is the main city there, so this sentence is fine."}, " ",
      {t:"Russia recognizes Transnistria as a state.", flag:true, why:"Russia keeps troops in Transnistria, but it doesn’t recognize it as a state. No UN member does."}, " ",
      {t:"The people there are all trapped in the past.", flag:true, why:"The post judges hundreds of thousands of people at once. Many of them work, trade and travel in several countries."}, " ",
      {t:"The end of free gas in January 2025 meant weeks without central heating.", flag:false, why:"The free gas ended in January 2025, and many homes had no central heating for weeks."}, " ",
      {t:"Its best-known football club plays in Moldova’s league.", flag:false, why:"The club is Sheriff Tiraspol, and it plays in Moldova’s league."}
    ]},
    {id:"e4u29-l4-x7", after:4, type:"explain", q:"In 2024, voters abroad decided two votes in Moldova. Give one argument for letting people abroad vote, and one concern. Then suggest a rule that takes both seriously.", size:"4–5 sentences", hint:"Who sends money home? Who has to live with the result? How many polling stations open, and where?", model:"People who work abroad are citizens, and many send money home and plan to return, so they have a real interest in the result. On the other hand, people at home live with the consequences every day, and some feel that others decide for them. There is also a question of fairness between countries: many polling stations opened in the EU and only a few in Russia. One rule could be to publish, long before the vote, how the number of polling stations in each country is decided. Then every side can check it.", points:["Gives a good reason for voting from abroad","Gives a concern that people at home may have","Mentions equal access, for example the number of polling stations","Suggests a clear rule that others could check"]}
   ],
   apply:{intro:"Try the skill behind this lesson: placing two countries next to each other without making one of them the “good” one.", tasks:[
     {t:"Two neighbors in six rows", how:["Choose two countries that share a border, in any part of the world.","Make a table with six rows, like the one in this lesson: people, who governs, economy, foreign ties, languages, and one thing that people love.","Use one official source for each country.","Read your last row again. Would people from that country be happy with it?"], write:"Row by row… Sources… What surprised me…"},
     {t:"How close was it?", how:["Find a referendum in any country that was decided by less than two percentage points.","Work out how many people would have had to change their vote.","Write one sentence about the result that both sides could accept."], write:"Referendum… Yes and no… Number of people… My sentence…"}
   ], proof:"A table with two countries, or a short calculation with one fair sentence."},
   sources:[
     {t:"OSCE Rapporteur’s Report under the Moscow Mechanism on alleged human rights violations related to the presidential elections of 9 August 2020 in Belarus (W. Benedek, November 2020)", url:"https://www.osce.org/files/f/documents/2/b/469539.pdf"},
     {t:"Onuch, O. and Sasse, G. (2022), The Belarus crisis: people, protest, and political dispositions, Post-Soviet Affairs 38(1–2)", url:"https://doi.org/10.1080/1060586X.2022.2042138"},
     {t:"Euronews (December 10, 2026), on political prisoners in Belarus, with the numbers of the Viasna Human Rights Centre", url:"https://www.euronews.com/2026/12/10/belarus-is-releasing-political-prisoners-but-does-that-mean-its-human-rights-are-getting-b"},
     {t:"International IDEA, Democracy Tracker: Moldova, September 2025 (result and observers’ findings)", url:"https://www.idea.int/democracytracker/report/republic-moldova/september-2025"},
     {t:"Council of the EU, Moldova (accession talks)", url:"https://www.consilium.europa.eu/en/policies/moldova/"},
     {t:"O’Loughlin, J., Toal, G. and Chamberlain-Creangă, R. (2013), Divided space, divided attitudes? Comparing the Republics of Moldova and Pridnestrovie (Transnistria) using simultaneous surveys, Eurasian Geography and Economics 54(2): 227–258", url:"https://doi.org/10.1080/15387216.2013.816619"},
     {t:"UN General Assembly resolution 72/282, Complete and unconditional withdrawal of foreign military forces from the territory of the Republic of Moldova (June 22, 2018)", url:"https://docs.un.org/en/A/RES/72/282"},
     {t:"OSW, Centre for Eastern Studies (November 4, 2024), Moldova: diaspora votes propel Maia Sandu to re-election", url:"https://www.osw.waw.pl/en/publikacja/32752/pdf"}
   ]},
  /* ===================== LESSON 5 ===================== */
  {id:"e4u29-l5",
  read: [{book:"alstonhr", where:"Chapter 14, section 14.3 “C. The Accountability of Human Rights NGOs”", note:"Go to “‘Foreign Agent’ Designations”: the European Court’s judgment of 2022 on the Russian law. Legal text, C1 level."}], title:"Russia from the inside", minutes:65,
   hook:{q:"The train from Moscow to Vladivostok takes about six days and crosses eight time zones. Until August 2018, what time did the station clock in Vladivostok show?", options:["Local time","Moscow time","The time in the middle of the route","Two times, side by side"], answer:1, reveal:"**Moscow time.** A traveler could stand in the evening light of the Pacific coast and read on the wall that it was noon. Every ticket in the country was printed in Moscow time. In 2018, the railway changed to local time. This lesson looks at both clocks: Russia as Moscow sees it, and Russia as people live it every day."},
   goals:[
     "Describe Russia as a federation of many peoples and very unequal regions",
     "Compare how power is shared on paper and in practice",
     "Explain how laws on “foreign agents” and on the army limit speech, and how the government defends them",
     "Judge what a survey in Russia can and can’t tell you"
   ],
   learn:[
    {h:"Tea in a glass, somewhere after Omsk", body:[
      "On long-distance trains in Russia, the conductor brings tea in a glass with a metal holder. People share cucumbers, boiled eggs and long conversations. On the line from Moscow to Vladivostok, passengers can travel together for days: a nurse going home to Buryatia, a soldier, two students, a retired engineer with tomato plants for his *dacha*, his small summer house and garden.",
      "They are citizens of one state, but each knows a different Russia. One of them earns five times as much as another. One speaks a second language with her mother. With strangers, many people keep away from politics.",
      "*Life in the Soviet bloc, and what came after* tells how people here made and lost fortunes in the 1990s. *Understanding today’s wars* covers the war that Russia’s government began against Ukraine. This lesson asks how the country works on the inside."
    ]},
    {h:"One federation, many peoples", body:[
      "Russia’s official name is the Russian Federation. Its regions are called [[eura-federal-subject|federal subjects]]. Russian law counts 89. Six of them are Crimea, the city of Sevastopol and four other regions of Ukraine. The UN General Assembly has declared their annexation invalid, so most of the world counts 83.",
      "Some subjects are ordinary regions. Others are **republics**, such as Tatarstan, Bashkortostan, Sakha (Yakutia), Chechnya and Tuva. They are named after a people, and they may have their own state language beside Russian. The census of 2021 listed well over a hundred ethnic groups. After Russians, the largest are the Tatars, with several million people. Many Indigenous peoples of the North, among them Nenets and Sámi, number only a few thousand.",
      "In the 1990s, the republics gained a great deal of freedom. Since 2000, much of it has gone back to Moscow. Governors were appointed from 2004 to 2012. Tatarstan’s special treaty ran out in 2017. In 2018, a law made lessons in languages such as Tatar or Chuvash voluntary. The government said that no child should be forced to study a language that isn’t their own. Teachers and parents in several republics answered that Russian stays compulsory, so their languages lose hours and, slowly, speakers.",
      "Still, these cultures don’t only belong to museums. In 2025, “Homay”, a song in Bashkir by the group Ay Yola, was heard by millions far beyond Russia. It tells of a bird-woman from an old Bashkir poem, over a modern beat."
    ]},
    {h:"Four Russias", body:[
      "In an article of 2012, the geographer Natalia Zubarevich described four Russias. Her map doesn’t follow regional borders. It shows ways of life.",
      {table:[
        ["Which Russia?","Where people live","What life depends on"],
        ["The first","Moscow, St. Petersburg and other very large cities","Services, universities, offices, contacts abroad"],
        ["The second","Middle-sized industrial cities","One or two big factories and state orders"],
        ["The third","Villages and small towns","Pensions, gardens, work in the public sector"],
        ["The fourth","Poorer republics, mainly in the North Caucasus and southern Siberia","Money from the federal budget, family networks"]
      ]},
      "The first Russia protested in 2011 and 2012 after an election that observers criticized. There were far fewer protests in the other three. Since 2022, the war has touched the four unequally as well. Many soldiers come from smaller towns and poorer regions, where the payment for signing a contract can be worth several years’ wages. Several hundred thousand people left the country, many of them young and from the large cities."
    ]},
    {h:"On paper and in practice", body:[
      {table:[
        ["Institution","On paper","In practice"],
        ["President","Elected for six years; at most two terms","Vladimir Putin has been president since 2012, and also from 2000 to 2008. In 2020, a change to the constitution set his earlier terms to zero, so he may stay until 2036."],
        ["State Duma, the lower house","450 members, several parties","In September 2026, United Russia won 349 seats, officially with a record result. Independent analysts found signs of large-scale fraud. The vote was also held in occupied parts of Ukraine. The other parties in the chamber support the main lines of the president’s policy."],
        ["Governors","Elected by voters since 2012","Candidates need signatures from local councils, which the ruling party usually controls."],
        ["Courts","Independent","In political cases, judges rarely decide against the state."]
      ]},
      "The changes of 2020 were put to a national vote, and officials reported 78% in favor. The Venice Commission criticized them, among other things for the exception made for people who had already been president. Critics say that a limit on terms makes no sense with an exception for the person in office. The government’s view is that voters decided, and that a huge country needs stability.",
      "Real opponents can’t take part. Alexei Navalny, the best known of them, was poisoned in 2020, returned to Russia, was jailed and died in an Arctic prison in February 2024. Officials say that he died of natural causes. His family and many governments hold the state responsible."
    ]},
    {h:"What can be said", body:[
      "In 2012, a law told organizations with foreign money and “political activity” to register as **foreign agents**. In Russian, many people hear the word “spy” in it, though the government says that this isn’t meant. Later laws added media, and then single people. Since 2022, the state only has to say that someone is under foreign influence. The label must stand above every article and post. It closes the door to teaching, public money and more. Musicians, scientists and environmental groups are on the list.",
      "Officials say that other countries have such laws, too, and point to a US law of 1938. In October 2024, the European Court of Human Rights ruled on the complaints of 107 organizations and people. The Russian law, it found, went far beyond openness about money, and broke the rights to free speech, association and private life. Russia had left the Council of Europe in 2022 and does not carry out these judgments.",
      "In March 2022, new laws made it a crime to spread “false information” about the army, with up to 15 years in prison. In practice, “false” can mean anything that differs from official reports. Memorial, which had collected the names of Stalin’s victims for thirty years, had been closed by court order just over two months earlier. It shared the Nobel Peace Prize that autumn.",
      "Dmitry Muratov, the editor of the newspaper *Novaya Gazeta*, had won the prize a year before. In June 2022, he sold his gold medal at an auction for more than $100 million. The money went to UNICEF, for children who had fled from Ukraine."
    ]},
    {h:"Can you believe a poll in Russia?", body:[
      "For years, polls have reported that a large majority of Russians approve of the president. Are the answers honest? Political scientists have a clever tool, the [[eura-list-experiment|list experiment]]. Nobody has to say what they think about the difficult question.",
      {fig:'<svg viewBox="0 0 340 396"><text x="170" y="18" text-anchor="middle">“How many are true for you?</text><text x="170" y="36" text-anchor="middle">Don’t say which ones.”</text><rect class="d-soft" x="8" y="50" width="156" height="186" rx="8" stroke-width="2"/><text x="86" y="74" text-anchor="middle">Group A</text><text class="s" x="20" y="102">1 I drink tea every</text><text class="s" x="32" y="118">day.</text><text class="s" x="20" y="142">2 I have a dacha.</text><text class="s" x="20" y="166">3 I’ve seen Lake</text><text class="s" x="32" y="182">Baikal.</text><rect class="d-gold" x="176" y="50" width="156" height="186" rx="8" stroke-width="2"/><text x="254" y="74" text-anchor="middle">Group B</text><text class="s" x="188" y="102">1 I drink tea every</text><text class="s" x="200" y="118">day.</text><text class="s" x="188" y="142">2 I have a dacha.</text><text class="s" x="188" y="166">3 I’ve seen Lake</text><text class="s" x="200" y="182">Baikal.</text><text class="s" x="188" y="206">4 I support the</text><text class="s" x="200" y="222">president.</text><path class="d-ink" d="M86 236 L86 262 M254 236 L254 262" stroke-width="2"/><rect class="d-soft" x="28" y="262" width="116" height="40" rx="8" stroke-width="2"/><text x="86" y="287" text-anchor="middle">average 1.8</text><rect class="d-gold" x="196" y="262" width="116" height="40" rx="8" stroke-width="2"/><text x="254" y="287" text-anchor="middle">average 2.4</text><path class="d-ink" d="M86 302 L150 330 M254 302 L190 330" stroke-width="2"/><rect class="d-sage" x="50" y="330" width="240" height="58" rx="8" stroke-width="2"/><text x="170" y="354" text-anchor="middle">2.4 − 1.8 = 0.6</text><text class="s" x="170" y="374" text-anchor="middle">about 60% support the president</text></svg>', alt:"How a list experiment works. People are asked how many statements are true for them, without saying which ones. Group A sees three harmless statements: I drink tea every day; I have a dacha; I’ve seen Lake Baikal. Group B sees the same three and a fourth: I support the president. Group A’s average is 1.8 and group B’s is 2.4. The difference, 0.6, means that about 60 percent support the president.", cap:"The numbers here are for practice. Chance decides who is in which group."},
      "In 2015, Timothy Frye, Scott Gehlbach, Kyle Marquardt and Ora John Reuter used this method in Russia. They found that most of the president’s high approval at that time was real. In 2022, Philipp Chapkovski and Max Schaub asked about the war. They asked 3,000 people online. When the question was direct, 71% said that they supported it. In the list experiment, it was 61%.",
      "So some people hide their opinion, but not all. And in 2023, Frye’s team gave a warning about its own tool: such lists can push answers down by themselves. A gap doesn’t prove fear.",
      {h:"Your turn"},
      "A headline says, “82% of Russians love their president, new poll shows.”",
      {ol:[
        "Write three questions that you would ask before you believe it.",
        "What does “approve” mean, and why is “love” wrong?",
        "Rewrite the headline in one careful sentence."
      ]}
    ]},
    {h:"How scholars explain it", body:[
      {table:[
        ["Idea","In short","Author"],
        ["Informational autocracy","Modern strongmen rule less by terror than by controlling the news, so that people think they are competent.","Sergei Guriev and Daniel Treisman (2019)"],
        ["Weak strongman","A leader with few institutions must keep the elite and the public content at once. That limits him.","Timothy Frye (2021)"],
        ["Dual state","Real laws and institutions exist beside a zone where officials act outside them.","Richard Sakwa (2010)"],
        ["*Sistema*","Informal networks make things work, and they also stop reforms.","Alena Ledeneva (2013)"]
      ]},
      "Guriev and Ledeneva grew up in the Soviet Union, and Guriev left Russia in 2013. He and Treisman wrote later that since 2022, the state has moved back toward open fear. So check when a theory was written, too."
    ]},
    {h:"Check Your turn, and common misconceptions", body:[
      {ex:"1. Who asked, and how: by phone or at the door? What exactly was the question? How many people refused to answer?\n2. “Approve” means that somebody says the president is doing his job. It can come from trust, habit, fear or the lack of any other choice. “Love” is the writer’s word.\n3. “In a poll in [month and year], 82% of those who agreed to answer told [name of the pollster] that they approve of the president’s work.”", label:"One possible answer"},
      {table:[
        ["Misconception","Closer to the truth"],
        ["Everybody in Russia is Russian by ethnicity.","Citizens belong to well over a hundred groups. Russian has two words: *russkiy* for the people and language, *rossiyskiy* for the state."],
        ["All polls in Russia are worthless.","They carry information about what people are willing to say. That needs careful reading."],
        ["No one in Russia disagrees with the government.","The rights group OVD-Info counted more than 19,000 detentions in 2022 alone for speaking out against the war. Others have left, or keep silent."]
      ]}
    ]},
    {h:"Where you’ll see this", body:[
      {table:[
        ["Where","What to look for"],
        ["News in translation","“Moscow says” means the government, not 13 million people in a city."],
        ["Labels in capital letters above a Russian article","The “foreign agent” notice that the law demands"],
        ["Survey charts","A note on who was asked, and how many refused"]
      ]}
    ]},
    {h:"Key terms", body:[{terms:["eura-federal-subject","federalism","eura-foreign-agent-law","eura-list-experiment","social-desirability-bias","eura-informational-autocracy"]}]}
   ],
   try:[
    {id:"e4u29-l5-x1", after:1, type:"mcq", q:"Why does Russian law give a different number of Russia’s federal subjects (its regions and republics) than most other states do?", options:[
      {t:"Russia counts its time zones as subjects.", why:"Time zones have nothing to do with the number of federal subjects."},
      {t:"Russia has closed six of its poorer republics since 2018.", why:"No republic was closed. Russia’s list got longer."},
      {t:"Russia counts six regions of Ukraine that it has annexed.", ok:true, why:"The six are Crimea, Sevastopol and four other regions. The UN General Assembly calls these annexations invalid, so most states don’t count them."},
      {t:"Other states count only regions where most people speak Russian.", why:"The difference has nothing to do with the language that people speak."}
    ]},
    {id:"e4u29-l5-x2", after:2, type:"match", q:"Match each person to one of Zubarevich’s four Russias.", pairs:[
      ["A designer in Moscow who works for clients in three countries","The first Russia","The first Russia is made up of large cities with many services and contacts abroad."],
      ["A steelworker in a city with one enormous plant","The second Russia","The second Russia is made up of middle-sized industrial cities."],
      ["A retired teacher in a village, who grows potatoes and has a pension","The third Russia","The third Russia is made up of villages and small towns."],
      ["A clerk in Tuva whose office is paid for by the federal budget","The fourth Russia","The fourth Russia is made up of poorer republics that depend on federal money."]
    ]},
    {id:"e4u29-l5-x3", after:3, type:"sort", q:"Is each sentence about Russia the rule **on paper**, or how things work **in practice**?", buckets:["On paper","In practice"], items:[
      {t:"The courts are independent.", b:0, why:"The constitution says this. But in political cases, judges almost never go against the state."},
      {t:"Candidates for governor need signatures that the ruling party can refuse.", b:1, why:"The ruling party can refuse to sign, and that keeps many opponents off the ballot."},
      {t:"A president may serve two terms.", b:0, why:"The constitution has this limit. But in 2020, the earlier terms of the man in office were set to zero."},
      {t:"Parties in the Duma rarely oppose the president’s main policies.", b:1, why:"There are several parties in the Duma, but they don’t form a real opposition."},
      {t:"Governors are chosen by voters.", b:0, why:"The law says that voters choose. But the choice is already limited before the vote."}
    ]},
    {id:"e4u29-l5-x4", after:4, type:"spot", q:"Tap the sentences about Russia and its “foreign agent” law that are **not accurate**.", ask:"not accurate", parts:[
      {t:"Only organizations, never single people, can be called foreign agents in Russia.", flag:true, why:"Later laws also covered media and single people."}, " ",
      {t:"Officials compare the law with one in the United States.", flag:false, why:"Officials point to a US law of 1938."}, " ",
      {t:"The European Court of Human Rights ruled against the law in 2024.", flag:false, why:"The Court made this ruling in October 2024."}, " ",
      {t:"Memorial collected information about Stalin’s victims.", flag:false, why:"Memorial did this work until a court closed it in December 2021."}, " ",
      {t:"Russia is still a member of the Council of Europe.", flag:true, why:"Russia left the Council of Europe in March 2022, when it was also being expelled."}
    ]},
    {id:"e4u29-l5-x5", after:5, type:"number", q:"In a list experiment, people say how many statements are true for them. Group A (three harmless statements) averages 1.6. Group B (the same three and one sensitive statement) averages 2.0. About what percent agree with the sensitive one?", answer:40, tol:0.5, unit:"%", why:"Subtract the averages: 2.0 − 1.6 = 0.4, and 0.4 is **40%**.", wrongs:[
      {v:20, tol:1, why:"You divided the difference by two. The difference between the averages is already the share, so you can use it as it is."},
      {v:50, tol:1, why:"You may have divided 2.0 by the four statements. Compare the two averages instead."}
    ], hint2:"Subtract the averages. The fourth statement is the only difference between the groups."},
    {id:"e4u29-l5-x6", after:5, type:"mcq", q:"In a 2022 study in Russia, 71% said directly that they supported the war in Ukraine. A list experiment, which asks indirectly, gave 61%. Which conclusion is most careful?", options:[
      {t:"Some people probably hid their real view, but many did support the war.", ok:true, why:"The gap of 10 points suggests that some people hid their doubts. But 61% is still more than half, and the method has its limits, too."},
      {t:"Nobody supported the war.", why:"Even in the list experiment, more than half supported the war."},
      {t:"Exactly 10% of all Russians were afraid of the police on that day.", why:"The gap of 10 points can have several causes. It doesn’t measure how many people were afraid."},
      {t:"The direct question was right, because more people answered yes to it.", why:"A higher number isn’t necessarily closer to the truth."}
    ]},
    {id:"e4u29-l5-x7", after:6, type:"explain", q:"“Russia is ruled by one strong man, so institutions there don’t matter.” Use one or two ideas from the table of scholars to improve this sentence.", size:"4–5 sentences", hint:"What does Frye say about limits? What does Sakwa say about laws that exist beside informal power?", model:"One man does hold great power in Russia. But Timothy Frye argues that this makes him weak in one way: he has few institutions to rely on, so he must keep both the elite and the public content. Richard Sakwa describes a “dual state”: ordinary courts and laws handle many everyday cases, while officials step outside the rules when politics is involved. So institutions matter in some areas and are bent in others. A better sentence would be: “Power in Russia is concentrated in one leader, but he depends on others, and institutions work differently in political and ordinary cases.”", points:["Accepts that power is concentrated","Uses at least one named scholar correctly","Explains a limit on the leader or a place where institutions work","Ends with a better sentence"]}
   ],
   apply:{intro:"Practice two habits: looking past the capital, and reading a survey.", tasks:[
     {t:"A region that you had never heard of", how:["Choose one republic or region of Russia: for example Karelia, Udmurtia, Buryatia, Sakha or Dagestan.","Find out who lives there, which languages have official status, and what people work in.","Listen to one song in a language of the region.","Decide which of the “four Russias” it is closest to, and say what doesn’t fit."], write:"Region… People and languages… Work… Song… Closest to… What doesn’t fit…"},
     {t:"Read a poll like a scientist", how:["Find a survey result about politics from any country in which criticism can be risky.","Note who asked, how, how many people, and the exact question.","Write what the number shows and what it can’t show."], write:"Survey… Question… It shows… It can’t show…"}
   ], proof:"Six lines about a region, or a careful note on one survey."},
   sources:[
     {t:"Frye, T., Gehlbach, S., Marquardt, K. L. and Reuter, O. J. (2023), Is Putin’s popularity (still) real? A cautionary note on using list experiments, Post-Soviet Affairs 39(3): 213–222", url:"https://doi.org/10.1080/1060586X.2023.2187195"},
     {t:"Chapkovski, P. and Schaub, M. (2022), Solid support or secret dissent? A list experiment on preference falsification during the Russian war against Ukraine, Research & Politics 9(2)", url:"https://doi.org/10.1177/20531680221108328"},
     {t:"Guriev, S. and Treisman, D. (2019), Informational Autocrats, Journal of Economic Perspectives 33(4): 100–127", url:"https://doi.org/10.1257/jep.33.4.100"},
     {t:"Sakwa, R. (2010), The Dual State in Russia, Post-Soviet Affairs 26(3): 185–206", url:"https://doi.org/10.2747/1060-586X.26.3.185"},
     {t:"European Court of Human Rights, Kobaliya and Others v. Russia (October 22, 2024), case summary by Columbia Global Freedom of Expression", url:"https://globalfreedomofexpression.columbia.edu/cases/kobaliya-v-russia/"},
     {t:"Venice Commission, Interim opinion on constitutional amendments in the Russian Federation, CDL-AD(2021)005", url:"https://www.coe.int/en/web/venice-commission/-/cdl-ad-2021-005-e"},
     {t:"Zubarevich, N. (2012), Four Russias: rethinking the post-Soviet map, openDemocracy (the geographer’s own summary)", url:"https://www.opendemocracy.net/en/odr/four-russias-rethinking-post-soviet-map/"},
     {t:"European Parliament Research Service (September 30, 2026), September 2026 Russian State Duma elections: Everything under control?", url:"https://research.europarl.europa.eu/EPRS_BRI(2026)791526?locale=EN"}
   ]},
  /* ===================== LESSON 6 ===================== */
  {id:"e4u29-l6",
  read: [{book:"alstonhr", where:"Chapter 7, section 7.2 “3. Dress and Symbols, Migration and Multiculturalism”", note:"Look for “Leyla Şahin v. Turkey” (2005), about headscarves at university. Legal text, C1 level. The ban has ended since then."}], title:"Türkiye: a republic and its arguments", minutes:65,
   hook:{q:"In what year did women in Türkiye win the right to vote and stand in national elections?", options:["1918","1934","1950","1961"], answer:1, reveal:"**1934**: ten years before women in France. After the election of 1935, more than a dozen women sat in parliament. The young republic was proud of modern women, and it had strong opinions about how they should dress. That argument about clothes, faith and freedom went on for the rest of the century. This lesson follows it, and two others."},
   goals:[
     "Outline the history of the republic since 1923 in about ten steps",
     "Explain three long arguments: about religion and the state, about Kurdish citizens and about the power of the president",
     "Give the strongest version of each side’s view",
     "Tell a court decision, a government’s claim and a scholar’s judgment apart"
   ],
   learn:[
    {h:"One door, two days", body:[
      "In May 1999, Merve Kavakçı walked into the parliament in Ankara. She was a computer engineer, and voters in Istanbul had just elected her. She wore a headscarf. Other members booed until she left without taking her oath. She never took her seat, and soon afterward she lost her Turkish citizenship.",
      "On October 31, 2013, four women walked through the same door. They wore headscarves, too. They sat down in their seats. Some members of the opposition gave critical speeches, but nobody shouted them out.",
      "What changed in those fourteen years? For some people in Türkiye, a wall between citizens came down. For others, a wall that protected them began to crack. To understand both, we need the whole republic."
    ]},
    {h:"A century in ten steps", body:[
      {fig:'<svg viewBox="0 0 340 520"><path class="d-ink" d="M72 20 L72 500" stroke-width="2"/><circle class="d-inkf" cx="72" cy="26" r="5"/><text x="62" y="30" text-anchor="end">1923</text><text class="s" x="86" y="30">The republic is declared.</text><circle class="d-inkf" cx="72" cy="76" r="5"/><text x="62" y="80" text-anchor="end">1924–34</text><text class="s" x="86" y="72">End of the caliphate, a new alphabet,</text><text class="s" x="86" y="88">votes for women</text><circle class="d-inkf" cx="72" cy="128" r="5"/><text x="62" y="132" text-anchor="end">1950</text><text class="s" x="86" y="124">The ruling party loses an election</text><text class="s" x="86" y="140">and leaves.</text><circle class="d-inkf" cx="72" cy="180" r="5"/><text x="62" y="184" text-anchor="end">1960–97</text><text class="s" x="86" y="176">The army removes governments</text><text class="s" x="86" y="192">in 1960, 1971, 1980 and 1997.</text><circle class="d-inkf" cx="72" cy="232" r="5"/><text x="62" y="236" text-anchor="end">1984</text><text class="s" x="86" y="228">The PKK begins an armed fight</text><text class="s" x="86" y="244">against the state.</text><circle class="d-inkf" cx="72" cy="284" r="5"/><text x="62" y="288" text-anchor="end">2002</text><text class="s" x="86" y="280">The AK Party wins its first election.</text><circle class="d-inkf" cx="72" cy="330" r="5"/><text x="62" y="334" text-anchor="end">2016</text><text class="s" x="86" y="326">Part of the army tries to take power</text><text class="s" x="86" y="342">and fails.</text><circle class="d-inkf" cx="72" cy="382" r="5"/><text x="62" y="386" text-anchor="end">2017–18</text><text class="s" x="86" y="378">A referendum creates a strong</text><text class="s" x="86" y="394">presidency.</text><circle class="d-inkf" cx="72" cy="434" r="5"/><text x="62" y="438" text-anchor="end">2024</text><text class="s" x="86" y="430">The opposition wins the local</text><text class="s" x="86" y="446">elections.</text><circle class="d-inkf" cx="72" cy="486" r="5"/><text x="62" y="490" text-anchor="end">2025</text><text class="s" x="86" y="482">Istanbul’s mayor is arrested;</text><text class="s" x="86" y="498">the PKK says that it will dissolve.</text></svg>', alt:"A timeline of the Turkish republic in ten steps. 1923: the republic is declared. 1924 to 1934: end of the caliphate, a new alphabet, votes for women. 1950: the ruling party loses an election and leaves. 1960 to 1997: the army removes governments in 1960, 1971, 1980 and 1997. 1984: the PKK begins an armed fight against the state. 2002: the AK Party wins its first election. 2016: part of the army tries to take power and fails. 2017 to 2018: a referendum creates a strong presidency. 2024: the opposition wins the local elections. 2025: Istanbul’s mayor is arrested, and the PKK says that it will dissolve.", cap:"The Ottoman Empire is covered in the Social Science Primers. This line starts where it ended."},
      "Mustafa Kemal, later called Atatürk, led the war of independence after the First World War and became the first president. His Republican People’s Party, the **CHP**, ruled alone until 1950. Recep Tayyip Erdoğan’s Justice and Development Party, the **AK Party** (often AKP in English), has governed since 2002. He was prime minister until 2014 and has been president since then."
    ]},
    {h:"First argument: who decides about religion?", body:[
      "The constitution calls the state [[eura-laiklik|*laik*]], or secular. But this doesn’t mean that the state keeps away from religion. Since the early years of the republic, a state office, the Diyanet, has paid the imams and looked after the mosques. [[secularism|Secularism]] in Türkiye has meant that the state controls religion, and keeps it out of politics.",
      "From the 1980s, women with headscarves were shut out of many universities and public jobs. Supporters of the ban said that it protected women from pressure and the state from religious parties. The women asked why a secular state should choose their clothes. The AK Party ended most of these bans between 2010 and 2014. Its supporters remember this as freedom. Many secular citizens now worry about something else: more religion in schools, and pressure on their own way of life.",
      "A third voice is easily missed. [[eura-alevis|Alevis]] are the country’s largest religious minority. Estimates run from 10 to 25 million people. Their faith has its own prayers, music and gathering houses, the *cemevi*, where men and women take part together. The Diyanet serves Sunni Islam. In 2016, the European Court of Human Rights ruled that the state treated Alevis unequally. In 2022, the government created an office for *cemevis* in the Ministry of Culture and offered to pay some costs. The president called it a democratic reform, and in 2024 the Council of Europe welcomed its effects. Several Alevi groups protested. They want to be recognized as a faith, not as culture."
    ]},
    {h:"Second argument: who is an equal citizen?", body:[
      "The treaty of 1923 protected non-Muslim minorities: Armenians, Greeks and Jews. Their communities had once been large. Historians broadly agree that the mass deportation and killing of Armenians from 1915 was genocide, and many states say so; Türkiye’s government rejects the word. The journalist Hrant Dink, an Armenian citizen of Türkiye, spent his life asking both peoples to talk to each other. He was murdered in Istanbul in 2007, and a huge crowd walked behind his coffin.",
      "The treaty did not name the [[eura-kurds|Kurds]], who are Muslims and, by most estimates, 15–20% of the population. For decades, officials denied that they were a separate people. For years, a law banned publishing in Kurdish. The **Kurdish question** is about language, equality and local power.",
      "It became a war in 1984. Officials call it a fight against terrorism. The Kurdistan Workers’ Party, or PKK, first fought for a separate state, and later for autonomy. Türkiye, the United States and the EU list it as a terrorist organization. Tens of thousands of people were killed: soldiers, fighters and many civilians, most of them Kurds. Hundreds of thousands had to leave their villages in the 1990s.",
      "There were also some steps forward. A state channel in Kurdish started in 2009, and Kurdish became an elective course in 2012. But elected mayors in Kurdish cities were often replaced by a [[eura-kayyum|*kayyum*]], a trustee chosen by the government. In February 2025, the PKK’s jailed founder, Abdullah Öcalan, asked it to lay down its arms. In May, it announced its end. In August 2026, parliament passed a law on how its members can return to civilian life, by 468 votes to 88. It sets conditions and is not a general amnesty. Many people hope that the weapons are gone for good. Families of dead soldiers ask about justice, and Kurdish politicians say that rights must follow."
    ]},
    {h:"Third argument: how strong should one president be?", body:[
      "On the night of July 15, 2016, part of the army tried to take power. More than 250 people were killed as citizens and police stopped it. The government blamed the followers of the preacher Fethullah Gülen, who denied it. Under a state of emergency, more than 100,000 public workers lost their jobs.",
      "In April 2017, voters accepted a new system by 51.4% to 48.6%. There is no longer a prime minister. The president leads the government, names ministers and can issue decrees.",
      {table:[
        ["For the new system","Against it"],
        ["Voters choose the person who governs, directly.","One person holds powers that used to be shared."],
        ["No more weak coalitions, as in the 1990s","Parliament can control the government much less."],
        ["Fast decisions in a difficult region","The president can lead a party and also choose many judges."],
        ["The people approved it.","The vote was held in a state of emergency. ODIHR said that the two sides did not have equal chances."]
      ]},
      "The Venice Commission called the plan a “dangerous step backwards”. The government called that opinion political. In 2016, Berk Esen and Şebnem Gümüşçü argued that Türkiye had already become a case of [[competitive-authoritarianism]]. Scholars close to the government reply that it wins because it delivers, and that voters can remove it.",
      "In the local elections of March 2024, voters did send a message. The CHP came first for the first time in 47 years. Its best-known politician was Istanbul’s mayor, Ekrem İmamoğlu."
    ]},
    {h:"The arguments today", body:[
      "On March 19, 2025, police arrested İmamoğlu, days before his party named him as its candidate for president. He has been in prison ever since. Prosecutors accuse him of leading a corrupt network, among other things. He denies everything. Crowds came out in many cities, the largest protests in years.",
      "On May 21, 2026, a court canceled the CHP congress of 2023 because of claims that votes had been bought. It removed the party’s leader, Özgür Özel, and brought back the former one, Kemal Kılıçdaroğlu. In July, Özel and 90 other members of parliament left and founded the **New Party** (*Yeni Parti*). As of December 2026, it is the largest opposition group in parliament, and İmamoğlu has joined it.",
      "In November 2026, a court sentenced İmamoğlu to two years and one month and a political ban, in a case about the same congress. He can appeal. In the main trial, prosecutors asked in December for up to 377 years in prison. The trial was due to go on in January 2027, without a verdict so far.",
      {list:[
        "**The government says:** courts are independent, and nobody is above the law.",
        "**The opposition says:** the courts are being used to remove a rival who could win.",
        "**What you can check:** the dates, the charges, the rulings, and who appoints judges."
      ]},
      "Everyday life goes on beside all this, and much of it is shared. Tea comes in small tulip-shaped glasses, all day, in every kind of office. In 2023, the women’s volleyball team, the “Sultans of the Net”, became European champion, and in September 2026 it won the title again, at home in Istanbul. Readers argue about Orhan Pamuk, who won the Nobel Prize in Literature in 2006, and love Yaşar Kemal, whose novels carry the Kurdish and Turkish stories of the southern plains.",
      {h:"Your turn"},
      "Read three statements. **A:** “The Constitutional Court rejected the complaint.” **B:** “The case is purely political.” **C:** “The country is a competitive authoritarian regime.”",
      {ol:[
        "Which one is a report of a decision, which is a party’s claim, and which is a scholar’s judgment?",
        "What would you need to see to check each one?"
      ]}
    ]},
    {h:"Check Your turn, and common misconceptions", body:[
      {ex:"1. A reports a decision. B is a claim, here by the opposition. C is a judgment by political scientists, based on a definition.\n2. For A: the court’s own text and its date. For B: the evidence in the case, how similar cases against other politicians were treated, and who appointed the judges. For C: the definition, and the evidence on elections, media and courts. Scholars who disagree should be on the list, too.", label:"One possible answer"},
      {table:[
        ["Misconception","Closer to the truth"],
        ["Secular means that the state has nothing to do with religion.","In Türkiye, the state runs mosques and pays imams."],
        ["Kurds are the PKK.","Most Kurds never joined it. They vote for many parties, the AK Party among them."],
        ["Religious people are for the government and secular people against it.","Many voters cross these lines. In 2024, wages and prices mattered most to many."]
      ]}
    ]},
    {h:"Where you’ll see this", body:[
      {table:[
        ["Where","What to look for"],
        ["The country’s name","Türkiye has been the official name at the UN since June 2022, at the government’s request."],
        ["Portraits","Atatürk’s picture in offices, shops and barbershops, under every government"],
        ["News in English","AK Party or AKP? The party prefers the first."]
      ]}
    ]},
    {h:"Key terms", body:[{terms:["eura-laiklik","secularism","eura-alevis","eura-kurds","eura-kayyum","competitive-authoritarianism"]}]}
   ],
   try:[
    {id:"e4u29-l6-x1", after:1, type:"order", q:"Put these steps in the history of the Turkish Republic in order.", items:[
      {t:"The caliphate is abolished.", why:"The caliphate was abolished in the 1920s, soon after the republic began."},
      {t:"Women win the right to vote in national elections.", why:"Women won this right in December 1934."},
      {t:"The party of the republic’s founders loses an election and leaves office.", why:"The founders’ party lost the election in May 1950."},
      {t:"The AK Party wins its first national election.", why:"The AK Party won this election in November 2002."},
      {t:"Part of the army tries to take power and fails.", why:"The attempt to take power failed on July 15, 2016."},
      {t:"Voters accept a presidential system.", why:"The referendum took place on April 16, 2017."}
    ]},
    {id:"e4u29-l6-x2", after:2, type:"match", q:"Match each Turkish word to its meaning.", pairs:[
      ["*Laik*","Secular, in the constitution’s sense","Turkish took the word from the French *laïc*."],
      ["Diyanet","The state office that pays imams","The Diyanet serves Sunni Islam."],
      ["*Cemevi*","A gathering house of the Alevis","At a *cemevi*, men and women take part in the ceremony together."],
      ["*Kayyum*","A trustee whom the state puts in place of a mayor","The state has often used this in Kurdish cities."]
    ]},
    {id:"e4u29-l6-x3", after:2, type:"mcq", q:"In 2016, the European Court of Human Rights ruled in favor of Alevis from Türkiye. What was the main point?", options:[
      {t:"The state must close the Diyanet.", why:"The Court didn’t ask Türkiye to close the Diyanet."},
      {t:"Alevis have to be registered as Christians.", why:"Alevis have a faith of their own, and nobody asked for this."},
      {t:"The state gave public religious services to one group and not to the other.", ok:true, why:"Sunni Muslims got public religious services from the state, and Alevis didn’t. The Court found that this was unequal treatment."},
      {t:"Women and men may not pray together in a public building in any member state.", why:"The Court didn’t say anything about men and women praying together."}
    ]},
    {id:"e4u29-l6-x4", after:3, type:"spot", q:"Tap the sentences that are **wrong or unfair**.", ask:"wrong or unfair", parts:[
      {t:"Kurds are perhaps 15–20% of Türkiye’s population.", flag:false, why:"Most estimates are in this range. The census doesn’t ask, so nobody has an exact number."}, " ",
      {t:"All Kurds supported the PKK.", flag:true, why:"Most Kurds never joined the PKK, and they vote for many different parties."}, " ",
      {t:"The PKK is listed as a terrorist organization by Türkiye, the US and the EU.", flag:false, why:"All three have the PKK on their lists of terrorist organizations."}, " ",
      {t:"The treaty of 1923 protected the Kurds as a minority.", flag:true, why:"The treaty of 1923 named only non-Muslim minorities, so the Kurds weren’t included."}, " ",
      {t:"In 2025, the PKK announced that it would dissolve.", flag:false, why:"The PKK announced this in May 2025, after Abdullah Öcalan had called for it."}
    ]},
    {id:"e4u29-l6-x5", after:4, type:"number", q:"In Türkiye’s referendum of April 2017, 51.4% voted yes and 48.6% voted no. By how many percentage points did “yes” win?", answer:2.8, tol:0.05, unit:"percentage points", why:"The gap is 51.4 − 48.6 = **2.8** percentage points.", wrongs:[
      {v:1.4, tol:0.05, why:"You measured the distance from 50%. The question asks for the gap between yes and no."},
      {v:100, tol:0.1, why:"You added the two numbers. Subtract them instead."}
    ], hint2:"Subtract the smaller share from the larger one."},
    {id:"e4u29-l6-x6", after:5, type:"sort", q:"Each statement is about politics in Türkiye. What kind of statement is it?", buckets:["A decision or fact on record","A side’s claim","A scholar’s judgment"], items:[
      {t:"“Voters accepted the new system in April 2017.”", b:0, why:"You can look up the official result of the referendum."},
      {t:"“The courts are being used to remove a rival.”", b:1, why:"The opposition says this about the case. The government sees it differently."},
      {t:"“Türkiye fits the definition of competitive authoritarianism.”", b:2, why:"Esen and Gümüşçü argued this. They started from a definition and checked whether Türkiye fits it."},
      {t:"“Our courts are independent, and nobody is above the law.”", b:1, why:"The government says this about the courts. The opposition disagrees."},
      {t:"“A court canceled the main opposition party’s congress of 2023.”", b:0, why:"The ruling of May 2026 is on record. People can still disagree about whether it was right."}
    ]},
    {id:"e4u29-l6-x7", after:4, type:"explain", q:"Choose one of the three arguments. Write the strongest version of **both** sides so that a reader can’t tell which one you prefer.", size:"4–6 sentences", hint:"Use about the same number of words for each side. Avoid words such as “claim” for one side and “show” for the other.", model:"Supporters of the presidential system say that voters now choose directly who governs. They remember the 1990s, when weak coalitions fell one after another, and they say that a country with difficult neighbors must decide quickly. They add that the people approved the system. Opponents say that powers that used to be shared are now held by one person. They point out that parliament can control the government less, and that the president can lead a party and choose many judges. They also say that a vote held in a state of emergency wasn’t fair.", points:["Gives at least two reasons for each side","Uses similar space for both","Uses equal verbs, such as “say” for both","Adds no verdict of your own"]}
   ],
   apply:{intro:"Practice fairness on something that people really disagree about.", tasks:[
     {t:"Two reports, one event", how:["Choose one event from this lesson after 2023.","Find one article from a news source close to the government, such as Anadolu Agency or Daily Sabah. Find one from a critical source, such as Bianet or Turkish Minute.","Make two lists: the facts in both articles, and the words that only one of them uses."], write:"Event… Facts in both… Only in the first… Only in the second… My two neutral sentences…"},
     {t:"A novel, a song or a match", how:["Choose one: a page by Orhan Pamuk or Yaşar Kemal in translation, a song by Aynur Doğan in Kurdish, or the highlights of a match by the women’s volleyball team.","Write four sentences about it for a friend. Don’t explain the whole country with it."], write:"What I chose… What I noticed… What I’d ask someone from there…"}
   ], proof:"Two short lists and two neutral sentences, or four sentences for a friend."},
   sources:[
     {t:"Esen, B. and Gümüşçü, Ş. (2016), Rising competitive authoritarianism in Turkey, Third World Quarterly 37(9): 1581–1606", url:"https://doi.org/10.1080/01436597.2015.1135732"},
     {t:"Esen, B. and Gümüşçü, Ş. (2017), A small yes for presidentialism: the Turkish constitutional referendum of April 2017, South European Society and Politics 22(3)", url:"https://repository.bilkent.edu.tr/items/cfa73b0a-6b87-4540-abca-a4bf7066dcaf/full"},
     {t:"Council of Europe (March 10, 2017), the Venice Commission’s opinion on the proposed constitutional amendments in Turkey", url:"https://www.coe.int/en/web/portal/-/venice-commission-proposed-constitutional-amendments-in-turkey-would-be-a-dangerous-step-backwards-for-democracy"},
     {t:"European Court of Human Rights, İzzettin Doğan and Others v. Turkey, Grand Chamber (April 26, 2016)", url:"https://mansfield.bailii.org/eu/cases/ECHR/2016/387.html"},
     {t:"Council of Europe, Committee of Ministers welcomes practical impact on the Alevi community of the authorities’ measures", url:"https://coe.int/en/web/execution/-/t%C3%BCrkiye-the-committee-of-ministers-welcomes-practical-impact-on-the-alevi-community-of-the-authorities-measures"},
     {t:"Turkish Minute (December 9, 2026), Turkey’s top appeals court rejects challenge to opposition leader’s ouster as CHP chief", url:"https://www.turkishminute.com/2026/12/09/turkeys-top-appeals-court-rejects-challenge-to-opposition-leaders-ouster-as-chp-chief/"},
     {t:"Hürriyet Daily News (November 19, 2026), Court hands prison term, political ban on İmamoğlu over CHP 2023 congress", url:"https://www.hurriyetdailynews.com/court-hands-prison-term-political-ban-on-imamoglu-over-chp-2023-congress-229598"},
     {t:"Hürriyet Daily News (December 2026), Prosecutor delivers final opinion, seeks 377 years for İmamoğlu", url:"https://www.hurriyetdailynews.com/prosecutor-delivers-final-opinion-seeks-377-years-for-imamoglu-230870"}
   ]},
  /* ===================== LESSON 7 ===================== */
  {id:"e4u29-l7",
  read: [{book:"pilmpa", where:"Chapter 15, section 15.3 “C. Maritime Zones”", note:"The general law of the sea, C1 level. Türkiye hasn’t joined this treaty, and Montreux has its own rules, so compare them."}], title:"Türkiye between its neighbors", minutes:65,
   hook:{q:"Two countries on the Black Sea are at war. Türkiye is not. According to a treaty from 1936, what must Türkiye do about their warships in its Straits?", options:["Let all of them pass","Stop all ships, merchant ships too","Stop them, except ships that are going home to their base","Ask NATO to decide"], answer:2, reveal:"**Stop them, except ships that are going home to their base.** This rule is in the Montreux Convention. Türkiye applied it four days after Russia’s full-scale invasion of Ukraine began in February 2022. In this lesson, you’ll read the treaty yourself, and then look at the neighborhood around it."},
   goals:[
     "Read the main rules of the Montreux Convention and apply them to cases",
     "Explain how Türkiye can be a NATO member and still work closely with Russia",
     "Describe the ties and the disputes with the EU, Greece and Cyprus from more than one side",
     "Discuss the idea of strategic autonomy, with its gains and its costs"
   ],
   learn:[
    {h:"The ferry waits", body:[
      "At eight in the morning, a white ferry leaves Üsküdar, on the Asian side of Istanbul. People stand at the rail with a glass of tea and a *simit*, a ring of bread with sesame seeds. Some throw pieces to the gulls. Twenty minutes later they’ll be at work in Europe. Then the captain slows down. A tanker almost as long as three football fields is coming through the middle of the city, from the Black Sea, with oil for somewhere far away. The ferry waits. The tanker passes.",
      "More than 41,000 ships went through the Bosphorus in 2024. At its narrowest point, it is less than a kilometer wide. Grain from Ukraine, oil from Kazakhstan and Russia, and steel from Romania take this road. It is the only way by sea from the Black Sea to the rest of the world. The Bosphorus, the Sea of Marmara and the Dardanelles together are called the [[eura-turkish-straits|Turkish Straits]].",
      "Who may pass? And who decides? One document, 90 years old, still answers these questions."
    ]},
    {h:"Reading the Montreux Convention", body:[
      "The [[eura-montreux-convention|Montreux Convention]] was signed in Switzerland on July 20, 1936. It gave Türkiye control of the Straits, and it promised rules for everyone else. Read it like a lawyer: which **ship**, whose **flag**, and in what **situation**?",
      {table:[
        ["Article","In plain words"],
        ["2 and 4","Merchant ships pass freely in peace. When others are at war and Türkiye isn’t, they still pass."],
        ["13","A state must tell Türkiye before a warship passes: eight days ahead, or better fifteen for states outside the Black Sea."],
        ["14","Foreign warships in the Straits at one time may weigh no more than 15,000 tons together, with some exceptions for Black Sea states."],
        ["18","States without a Black Sea coast may keep only 30,000 tons of warships in that sea, or 45,000 in some cases. No ship may stay longer than 21 days."],
        ["19","In a war in which Türkiye isn’t fighting, warships of the states at war may not pass, except to return to their base."],
        ["20 and 21","If Türkiye is at war, or feels in close danger of war, it decides about warships itself."]
      ]},
      {fig:'<svg viewBox="0 0 340 470"><defs><marker id="e4u29l7a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><text x="170" y="18" text-anchor="middle">A warship wants to pass</text><rect class="d-soft" x="8" y="30" width="196" height="60" rx="8" stroke-width="2"/><text class="s" x="106" y="55" text-anchor="middle">Is Türkiye at war, or in</text><text class="s" x="106" y="73" text-anchor="middle">close danger of war?</text><path class="d-ink" d="M204 60 L234 60" stroke-width="2" marker-end="url(#e4u29l7a)"/><text class="s" x="207" y="52">yes</text><rect class="d-gold" x="236" y="30" width="96" height="60" rx="8" stroke-width="2"/><text class="s" x="284" y="55" text-anchor="middle">Türkiye</text><text class="s" x="284" y="73" text-anchor="middle">decides</text><path class="d-ink" d="M106 90 L106 126" stroke-width="2" marker-end="url(#e4u29l7a)"/><text class="s" x="114" y="112">no</text><rect class="d-soft" x="8" y="128" width="196" height="60" rx="8" stroke-width="2"/><text class="s" x="106" y="153" text-anchor="middle">Is the ship’s state</text><text class="s" x="106" y="171" text-anchor="middle">at war with someone?</text><path class="d-ink" d="M204 158 L234 158" stroke-width="2" marker-end="url(#e4u29l7a)"/><text class="s" x="211" y="150">no</text><rect class="d-sage" x="236" y="128" width="96" height="60" rx="8" stroke-width="2"/><text class="s" x="284" y="146" text-anchor="middle">may pass,</text><text class="s" x="284" y="162" text-anchor="middle">within the</text><text class="s" x="284" y="178" text-anchor="middle">normal limits</text><path class="d-ink" d="M106 188 L106 224" stroke-width="2" marker-end="url(#e4u29l7a)"/><text class="s" x="114" y="210">yes</text><rect class="d-soft" x="8" y="226" width="196" height="60" rx="8" stroke-width="2"/><text class="s" x="106" y="251" text-anchor="middle">Is it on its way back</text><text class="s" x="106" y="269" text-anchor="middle">to its own base?</text><path class="d-ink" d="M204 256 L234 256" stroke-width="2" marker-end="url(#e4u29l7a)"/><text class="s" x="207" y="248">yes</text><rect class="d-sage" x="236" y="226" width="96" height="60" rx="8" stroke-width="2"/><text class="s" x="284" y="261" text-anchor="middle">may pass</text><path class="d-ink" d="M106 286 L106 322" stroke-width="2" marker-end="url(#e4u29l7a)"/><text class="s" x="114" y="308">no</text><rect class="d-rose" x="8" y="324" width="196" height="46" rx="8" stroke-width="2"/><text x="106" y="352" text-anchor="middle">may not pass</text><rect class="d-panel" x="8" y="392" width="324" height="68" rx="8" stroke-width="2"/><text class="s" x="170" y="414" text-anchor="middle">Normal limits: tell Türkiye in advance,</text><text class="s" x="170" y="432" text-anchor="middle">stay under the tonnage, and leave the</text><text class="s" x="170" y="450" text-anchor="middle">Black Sea within 21 days if you’re a visitor.</text></svg>', alt:"A decision path for a warship that wants to pass the Turkish Straits. First question: is Türkiye at war, or in close danger of war? If yes, Türkiye decides. If no, second question: is the ship’s state at war with someone? If no, the ship may pass within the normal limits. If yes, third question: is it on its way back to its own base? If yes, it may pass. If no, it may not pass. Normal limits: tell Türkiye in advance, stay under the tonnage, and leave the Black Sea within 21 days if you’re a visitor.", cap:"Articles 13 to 21 as three questions. Merchant ships follow a different, easier path."},
      "On February 28, 2022, four days after Russia’s full-scale invasion of Ukraine began, Türkiye’s government said that Article 19 applied. It also asked **all** countries, NATO members too, to send no warships. Some lawyers noted that the treaty doesn’t demand this last step. Officials answered that it kept the Black Sea from becoming more dangerous."
    ]},
    {h:"A NATO member that buys from Russia", body:[
      "Türkiye joined NATO in 1952 and has one of its largest armies. In 2019, it also received S-400 air defense missiles from Russia. The United States said that these could spy on NATO’s newest plane, the F-35. It removed Türkiye from the F-35 program and later added sanctions. At a NATO summit in Ankara in July 2026, the US president, Donald Trump, said that he would lift them. In December, he said that Türkiye had agreed to give up the missiles. Türkiye had not confirmed this by December 15, and US law asks for several more steps.",
      "During the war in Ukraine, the pattern became even clearer. Türkiye sold drones to Ukraine, supported its borders and closed the Straits to warships. It didn’t join the sanctions against Russia. It bought Russian gas and oil, and a Russian state company is building its first nuclear power plant. In July 2022, Türkiye and the UN helped both sides to agree on safe grain exports. More than 32 million tons left Ukraine’s ports before the deal ended a year later, when Russia withdrew.",
      "Officials call this an “enterprising and humanitarian” foreign policy. Scholars often say [[strategic-autonomy]]: staying free to choose by working with rivals at the same time.",
      {table:[
        ["What Türkiye gains","What it can cost"],
        ["Everyone needs to talk to Ankara.","Some allies trust it less."],
        ["Cheaper energy and more trade","Dependence on Russia in energy"],
        ["A role as a mediator","Conflicts with allies, and sanctions"]
      ]},
      "Mustafa Kutlay and Ziya Öniş (2021) ask a sharp question about this. Is it autonomy, or a new form of dependence? They argue that working more with non-Western powers helped the government to win voters at home. Abroad, in their view, it left the country more alone and dependent in new ways."
    ]},
    {h:"Europe: a door that is neither open nor closed", body:[
      "In 1963, Türkiye signed an agreement that spoke of joining the European Community one day. In 1996, a [[customs-union|customs union]] for industrial goods began, and that’s why cars and refrigerators made in Türkiye are everywhere in Europe. Talks about membership began in October 2005. Of 35 chapters, 16 were opened and one was closed. Since 2018, EU governments have said that the talks are at a standstill.",
      {list:[
        "**Many in the EU say:** courts, media and elections must become freer first. Cyprus is a member, and Türkiye doesn’t recognize its government.",
        "**Many in Türkiye say:** the EU changed its rules when a large Muslim country came to the door. Some leaders in the EU said openly that Türkiye had no place in it.",
        "**Both sides use:** trade, visas and migration deals, one topic at a time."
      ]},
      "Millions of Syrians are part of this story. Türkiye took in more refugees than any other country in the world for years, at times well over three million Syrians, under [[temporary-protection|temporary protection]]. In March 2016, the EU promised up to €6 billion to support them, and Türkiye agreed to take back people who had crossed to Greece. After the Assad government fell in December 2024, many began to go home. By September 2026, about 2.2 million were still registered. Many of the children have never seen Syria, and they speak Turkish with the accent of Gaziantep."
    ]},
    {h:"Greece and Cyprus: two memories of one island", body:[
      "Greece and Türkiye are neighbors, NATO allies and rivals. They disagree about the sea and the air around the Aegean islands. Greece relies on the law of the sea convention. Türkiye never joined that treaty, and says that a fair line can’t shut it into its own coast.",
      "Cyprus became independent in 1960, with power shared between Greek Cypriots and Turkish Cypriots. The sharing broke down in violence in December 1963, and many Turkish Cypriots fled into protected areas. In July 1974, officers backed by the military government in Athens seized power, to join the island to Greece. Five days later, Turkish troops landed. They stayed, and hold the north. Well over 100,000 Greek Cypriots lost their homes there, and tens of thousands of Turkish Cypriots left theirs in the south.",
      {table:[
        ["Question","Many Greek Cypriots, and Greece","Many Turkish Cypriots, and Türkiye"],
        ["What was 1974?","An invasion, and an occupation that goes on","An operation that a treaty of 1960 allowed, and that saved a threatened community"],
        ["When did the problem begin?","In 1974","In 1963"],
        ["What should come?","One federal state without foreign troops or guarantors","Equal status first. Some want a federation, others two states"]
      ]},
      "The UN Security Council called the northern state, declared in 1983, legally invalid. Only Türkiye recognizes it. In April 2004, a UN plan to reunite the island went to two votes on one day. In the north, 65% said yes. In the south, 76% said no. A week later, Cyprus joined the EU, still divided. In December 2026, the two leaders agreed on two more crossing points, but they set no date for formal talks.",
      "Something ordinary has carried both languages into the shops. In 2021, the EU gave the island’s cheese a protected name, or rather two: *halloumi* and *hellim*."
    ]},
    {h:"A neighbor on the screen", body:[
      "Influence doesn’t only travel on ships. Turkish television series, called *dizi*, are watched in many countries, from Chile to Pakistan. Viewers visit Istanbul to see the houses on the Bosphorus where the families in the stories quarrel. In Greece and the Balkans, some fans have even started to learn Turkish.",
      {h:"Your turn"},
      "It is spring, and two countries on the Black Sea are at war. Türkiye is not in the war and not in danger. Four ships want to pass the Straits.",
      {ol:[
        "A cargo ship with corn from one of the two countries",
        "A warship of a country at war. Its base is in the Black Sea, and it is coming home from the Mediterranean.",
        "A warship of the same country. Its base is in the Baltic Sea.",
        "A small warship of a country far away that isn’t in the war. It wants to visit a Black Sea port for 30 days."
      ]},
      "Which may pass? Name the article each time."
    ]},
    {h:"Check Your turn, and common misconceptions", body:[
      {ex:"1. Yes. Merchant ships still pass (Article 4).\n2. Yes. It’s returning to its base (Article 19).\n3. No. It belongs to a state at war, and it isn’t going home (Article 19).\n4. It may pass if Türkiye was told in time and the tonnage is within the limits, but it must leave within 21 days, not 30 (Articles 13, 14 and 18). Türkiye may still ask it not to come, as it did in 2022.", label:"Answers"},
      {table:[
        ["Misconception","Closer to the truth"],
        ["Türkiye can close the Straits to anyone, at any time.","Only in the situations that the treaty names. Merchant ships are almost always free to pass."],
        ["Türkiye is leaving NATO.","It disagrees often, but it hosted the summit of 2026 and has never asked to leave."],
        ["Cyprus is only a quarrel between Greece and Türkiye.","Cypriots have their own parties, hopes and memories, and they vote."]
      ]},
      "You’ve now traveled from a polling station in Wrocław to a ferry in Istanbul. In almost every place, somebody was asking the same thing: who makes the rules, and can we change them without a war? Unit 29, *The Caucasus and Central Asia*, starts on the other side of the Black Sea."
    ]},
    {h:"Where you’ll see this", body:[
      {table:[
        ["Where","What to look for"],
        ["Ship-tracking websites","A line of ships waiting at both ends of the Bosphorus"],
        ["The supermarket","A cheese label with *halloumi* or *hellim*, and the EU’s red and yellow seal"],
        ["Labels on household machines","“Made in Türkiye” in shops across the EU"]
      ]}
    ]},
    {h:"Key terms", body:[{terms:["eura-montreux-convention","eura-turkish-straits","strategic-autonomy","customs-union","temporary-protection","sanctions"]}]}
   ],
   try:[
    {id:"e4u29-l7-x1", after:1, type:"match", q:"Match each article to a case.", pairs:[
      ["Article 2","A container ship passes on a normal day in peacetime","In peacetime, merchant ships can pass freely."],
      ["Article 13","A navy sends Türkiye a message a week or more before its ship arrives","A state has to tell Türkiye in advance when it wants to send a warship."],
      ["Article 18","A visiting warship leaves the Black Sea after 20 days","Warships of states without a coast on the Black Sea can stay there for 21 days at most, so this ship leaves in time."],
      ["Article 19","A warship of a country at war is turned back","Türkiye isn’t in the war, and the ship isn’t going home to its base. So it can’t pass."]
    ]},
    {id:"e4u29-l7-x2", after:1, type:"number", q:"A country without a Black Sea coast wants to send warships of 6,000 tons each. Foreign warships in the Turkish Straits at the same time may weigh no more than 15,000 tons together. How many of these ships can be there at once?", answer:2, tol:0, unit:"ships", why:"Two ships weigh 12,000 tons, which is under 15,000. Three ships would weigh 18,000 tons, which is too much. So the answer is **2**.", wrongs:[
      {v:2.5, tol:0.01, why:"You divided 15,000 by 6,000 and got 2.5, but there are no half ships. Round down."},
      {v:3, tol:0, why:"Three ships would weigh 3 × 6,000 = 18,000 tons, and that’s over the limit."},
      {v:5, tol:0, why:"You used 30,000 tons, which is the limit for the Black Sea itself (Article 18). The question is about the Straits."}
    ], hint2:"Divide the limit by the weight of one ship, and round down."},
    {id:"e4u29-l7-x3", after:2, type:"sort", q:"During the war in Ukraine, did each of these steps by Türkiye bring it closer to Ukraine and NATO, or closer to Russia?", buckets:["Closer to Ukraine and NATO","Closer to Russia"], items:[
      {t:"Selling drones to Ukraine", b:0, why:"The drones helped Ukraine’s army from the first weeks of the war."},
      {t:"Not joining the sanctions", b:1, why:"Türkiye kept trading with Russia, and that trade grew."},
      {t:"Supporting Ukraine’s borders at the UN, Crimea included", b:0, why:"Türkiye has never recognized Russia’s annexation of Crimea."},
      {t:"Letting a Russian state company build a nuclear power plant", b:1, why:"The power plant ties Türkiye and Russia together for decades."},
      {t:"Voting to accept Sweden into NATO, after a long delay", b:0, why:"Sweden wanted to join NATO, and Türkiye’s parliament approved it in January 2024."}
    ]},
    {id:"e4u29-l7-x4", after:2, type:"mcq", q:"What do Kutlay and Öniş add to the idea of strategic autonomy?", options:[
      {t:"They prove that Türkiye has no allies left.", why:"Kutlay and Öniş don’t say this, and Türkiye is still in NATO."},
      {t:"They show that treaties such as Montreux no longer matter in the Black Sea.", why:"Their article isn’t about the Montreux treaty."},
      {t:"They argue that foreign trade is always bad for a country.", why:"They ask about dependence. They don’t say that trade itself is bad."},
      {t:"They ask whether it can become a new kind of dependence.", ok:true, why:"A country that wants to be free from one partner may end up needing another one more. Kutlay and Öniş ask whether this is happening to Türkiye."}
    ]},
    {id:"e4u29-l7-x5", after:4, type:"order", q:"Put these events in the story of Cyprus in order.", items:[
      {t:"Cyprus becomes independent, with shared power.", why:"Cyprus became independent in 1960."},
      {t:"Shared government breaks down in violence.", why:"The violence began in December 1963, only three years after independence."},
      {t:"Officers backed by Athens seize power, and Turkish troops land.", why:"Both of these events happened in July 1974."},
      {t:"A state is declared in the north, and only Türkiye recognizes it.", why:"The state in the north was declared in November 1983."},
      {t:"Voters in the north accept a UN plan, and voters in the south reject it.", why:"Both sides voted on April 24, 2004."},
      {t:"The EU protects one cheese with two names, halloumi and hellim.", why:"The EU protected the cheese under both of its names in April 2021."}
    ]},
    {id:"e4u29-l7-x6", after:4, type:"spot", q:"A travel guide about Cyprus wants to be neutral. Tap the sentences that take a side or are **wrong**.", ask:"takes a side or is wrong", parts:[
      {t:"Cyprus has been divided since 1974, and the UN keeps a buffer zone between the two sides.", flag:false, why:"The sentence gives only facts, and both sides can accept them."}, " ",
      {t:"The Turkish army saved the island, as everyone knows.", flag:true, why:"The guide takes one side’s view here. With “as everyone knows”, it also claims that everybody shares this view."}, " ",
      {t:"Turkish Cypriots had no problems before 1974.", flag:true, why:"After the violence of 1963, many Turkish Cypriots had to flee into protected areas."}, " ",
      {t:"In 2004, a UN plan was accepted in the north and rejected in the south.", flag:false, why:"The sentence gives the results of the vote and doesn’t judge them."}, " ",
      {t:"The state declared in the north is recognized only by Türkiye.", flag:false, why:"No other state recognizes the one in the north, and it’s useful for travelers to know this."}
    ]},
    {id:"e4u29-l7-x7", after:2, type:"explain", q:"A classmate says, “Türkiye must finally choose: NATO or Russia.” Explain why its government may not want to choose, and what the policy may cost.", size:"4–5 sentences", hint:"Think of energy, the Straits, the grain deal, sanctions and trust.", model:"Türkiye’s government gains from working with both sides. It gets gas from Russia and security from NATO, and it could help to arrange the grain exports of 2022 because both sides talked to it. As the state that controls the Straits, it also wants to avoid a wider war in the Black Sea. But the policy has a price. After it bought Russian missiles, the United States removed it from the F-35 program and added sanctions, and allies trust it less. Kutlay and Öniş also warn that freedom from one partner can become dependence on another.", points:["Gives at least one gain, such as energy or a role as a mediator","Links the Straits or the Black Sea to the policy","Gives at least one cost, such as sanctions or lost trust","Doesn’t say that the choice is simple"]}
   ],
   apply:{intro:"One task about a document, and one about a neighbor’s point of view.", tasks:[
     {t:"Read Article 19 yourself", how:["Search for “Montreux Convention 1936 text” and open a copy from a university or a law library.","Find Article 19. It has several paragraphs.","Write the main rule in one sentence of at most 25 words.","Write down one exception that this lesson didn’t explain, and what you think it’s for."], write:"Article 19 in my words… Another exception… What it’s for…"},
     {t:"One place, two texts", how:["Choose a shared or disputed place between two neighbors anywhere in the world: an island, a river, a food, a hero.","Find one short official text from each side.","Write two sentences that both sides could sign, like the two names on the cheese."], write:"Place… Side one… Side two… Our two sentences…"}
   ], proof:"Article 19 in 25 words, or two sentences for two neighbors."},
   sources:[
     {t:"Convention regarding the Regime of the Straits, Montreux, July 20, 1936 (National University of Singapore, Centre for International Law)", url:"https://cil.nus.edu.sg/databasecil/1936-convention-regarding-the-regime-of-the-straits/"},
     {t:"Lieber Institute, West Point (2022), Closing the Turkish Straits in Times of War", url:"https://lieber.westpoint.edu/closing-turkish-straits-war/"},
     {t:"Council of the EU, Türkiye: membership talks, customs union and migration", url:"https://www.consilium.europa.eu/en/policies/turkiye/"},
     {t:"Kutlay, M. and Öniş, Z. (2021), Turkish foreign policy in a post-western order: strategic autonomy or new forms of dependence?, International Affairs 97(4): 1085–1104", url:"https://doi.org/10.1093/ia/iiab094"},
     {t:"Al Jazeera (December 15, 2026), on the S-400 missiles, the F-35 and US sanctions", url:"https://www.aljazeera.com/news/2026/12/15/trump-says-erdogans-turkiye-to-finally-get-f-35s-what-changed-at-g20"},
     {t:"United Nations, Joint Coordination Centre for the Black Sea Grain Initiative", url:"https://www.un.org/en/node/185720"},
     {t:"UNHCR, Republic of Türkiye: fact sheet (September 2026)", url:"https://www.ecoi.net/en/file/local/2145858/1.%20Bi-annual-fact-sheet-T%C3%83%C2%BCrkiye_%20September%202026.pdf"},
     {t:"Euronews (December 11, 2026), Guterres secures deal on two new Cyprus crossing points before leaving the UN", url:"https://www.euronews.com/2026/12/11/guterres-secures-deal-on-two-new-cyprus-crossing-points-before-leaving-the-un"}
   ]}
  ],
  checkpoint:["e4u29-q02","e4u29-q06","e4u29-q10","e4u29-q12","e4u29-q17","e4u29-q20","e4u29-q25","e4u29-q27","e4u29-q31","e4u29-q41","e4u29-q45","e4u29-q48"],

  codex:[
   {id:"eura-repairing-democracy", title:"Weakening and repairing democracy in Central Europe", aka:["democratic backsliding in Hungary and Poland","restoration dilemma","illiberal democracy"], tags:["Europe","politics","democracy"],
    summary:"How elected governments in Hungary and Poland weakened the checks on their power, how voters removed them, and why repair is hard.",
    levels:{
     starter:[
      "Imagine a football team that wins a match and then changes the rules, chooses the referee and buys the stadium. Matches still take place. But it’s much harder for others to win.",
      "Something like this happened in **Hungary** after 2010. The party Fidesz won two thirds of the seats. It wrote a new constitution alone, replaced judges and gained influence over most of the media. In **Poland**, the party Law and Justice (PiS) changed the courts between 2015 and 2023.",
      "In both countries, elections were still real. In October 2023, Polish voters took away PiS’s majority. In April 2026, Hungarian voters ended 16 years of Fidesz government.",
      "Then the second problem began. Judges and officials chosen under the old rules are still there. If a new government ignores the law to remove them, it repeats the mistake.",
      {key:"Winning an election is one step. Repairing fair rules in a fair way is another, and it takes longer."}
     ],
     builder:[
      "**The steps.** Weakening usually follows an order: first the courts that could say no, then the media, then the election rules. Each step can be legal. This is why judges, not soldiers, are often at the center of the story.",
      "**Hungary.** In 2010, about 53% of the list vote became 68% of the seats, enough to change the constitution. A new one took effect in January 2012. In the same year, the EU’s Court of Justice ruled against the lower retirement age for judges. From late 2018, hundreds of news outlets went to one foundation close to the government.",
      "**Poland.** PiS never had two thirds. It used ordinary laws and appointments. In 2021, the EU’s Court of Justice ruled against its system for disciplining judges and ordered payments of €1 million a day.",
      "**The other side’s case.** Both governments said that they carried out the will of voters. They said that judges, the media and EU officials had been closed groups that nobody had elected.",
      "**Repair.** Hungary’s new government has two thirds of the seats, so it can change anything. Its test is self-control. Poland’s government since December 2023 has only a simple majority, and presidents close to PiS have used the veto. Its test is patience.",
      "**How to use this.** For any country, ask three questions. Who can say no to the government? Who appoints those people? Can the opposition still win?"
     ],
     pro:[
      "**Concepts.** Bermeo’s *executive aggrandizement* names the process. Levitsky and Way’s *competitive authoritarianism* names one possible result. Bánkuti, Halmai and Scheppele (2012) described Hungary’s early phase from inside constitutional law.",
      "**Explanations.** Vachudova (2020) puts party strategy first: ethnopopulism presents opponents as enemies of the nation and so justifies concentrating power. Kelemen (2020) looks at the EU: funds, protection by party families and the exit of unhappy citizens can keep an “authoritarian equilibrium” stable. Buštíková and Guasti (2017) separate lasting “turns” from less permanent “swerves”. Among four Central European countries, they saw only Hungary close to a turn. Cianetti, Dawson and Hanley (2018) warn against using two countries as the model for a whole region.",
      "**Before and after entry.** Levitz and Pop-Eleches (2010) found slower reform after accession but no general reversal. Their data end before Hungary’s change, which makes the article a good test of how far one can predict.",
      "**The law of repair.** Appointments made under disputed rules affect large numbers of ordinary judgments. Removing every judge at once would threaten independence again. Checking each case takes years. European courts have mostly asked whether a particular court was properly established, not whether a whole generation of judges must go.",
      "**Emergency brakes.** Romania in December 2024 shows a different risk. The Venice Commission (January 2025) accepts that a court may cancel an election, but only in exceptional cases, with reasons and evidence that the public can examine.",
      {warn:"A score that rises after an election shows a change of government. It doesn’t yet show that institutions have been repaired."}
     ]},
    related:["rule-of-law-concept","eura-dayton-system","eura-turkiye-republic"],
    sources:[{t:"Buštíková and Guasti (2017), The Illiberal Turn or Swerve in Central Europe?, Politics and Governance 5(4)", url:"https://doi.org/10.17645/pag.v5i4.1156"},{t:"Kelemen (2020), The European Union’s authoritarian equilibrium, Journal of European Public Policy 27(3)", url:"https://doi.org/10.1080/13501763.2020.1712455"},{t:"Cianetti, Dawson and Hanley (2018), Rethinking “democratic backsliding” in Central and Eastern Europe, East European Politics 34(3)", url:"https://doi.org/10.1080/21599165.2018.1491401"}], checked:"2026-12"},

   {id:"eura-dayton-system", title:"How Bosnia and Herzegovina is governed", aka:["Dayton system","Dayton constitution","tripartite presidency"], tags:["Balkans","politics","peace agreements"],
    summary:"The power-sharing system created by the Dayton agreement of 1995: its parts, its gains and its critics.",
    levels:{
     starter:[
      "Three families have fought over a house. They agree to share it, but only if nobody can decide alone. So each has a key, a floor and a veto. The fighting stops. But fixing the roof takes years.",
      "**Bosnia and Herzegovina** works a little like this. The Dayton agreement ended a war in December 1995, and one part of it became the constitution. There is one state with two large parts, called **entities**: the Federation of Bosnia and Herzegovina and Republika Srpska.",
      "The presidency has three members at the same time: a Bosniak, a Croat and a Serb. They take turns as chair, eight months each.",
      "Above it all stands the High Representative, a diplomat from abroad who can impose or cancel laws.",
      {key:"The system kept the peace. It also ties people to a group, and it shuts out those who belong to none of the three."}
     ],
     builder:[
      "**The levels.** One state, two entities, ten cantons inside the Federation, and Brčko District. Together that makes fourteen governments for a country of about three million people.",
      "**The vetoes.** Each of the three groups can say that a decision harms its “vital interest” and stop it. In parliament, each entity can also block laws. This protects groups. It also makes blocking easier than building.",
      "**The High Representative.** The office watches over the civilian part of the agreement. Since a meeting in Bonn in 1997, it can remove officials and impose laws. Christian Schmidt left in 2026, and Louis Crishock followed him as acting High Representative.",
      "**The people outside the three groups.** The constitution speaks of “Others”: Roma, Jews, people from mixed families, and anyone who doesn’t want to choose. In *Sejdić and Finci* (2009), the European Court of Human Rights ruled that they face discrimination. The rule was still in place in December 2026.",
      {table:[["Wish","Usually from"],["Keep or widen the entities’ powers","Leaders of Republika Srpska"],["A stronger common state","Many Bosniak parties"],["Croats choose the Croat member","The largest Croat parties"],["Citizens before groups","Civic parties"]]},
      "**How to use this.** When you read about a crisis in the country, ask first: which level, whose veto, and which article?"
     ],
     pro:[
      "**Type.** The constitution (Annex 4 of the General Framework Agreement) is a textbook case of consociationalism: a grand coalition, proportional shares, group autonomy and mutual vetoes. It was drafted in English as part of a peace settlement, and it was never put to a vote.",
      "**The theory debate.** Supporters of Lijphart’s model say that groups will not accept a common state without guarantees. Critics say that it freezes the identities of wartime, because parties win by speaking to one group only. A middle position treats such rules as a bridge that should have an end date. Bosnia’s have none.",
      "**Courts and settlements.** *Sejdić and Finci v. Bosnia and Herzegovina* (Grand Chamber, December 22, 2009) used the general ban on discrimination in Protocol No. 12 for the first time. Some lawyers praised it as overdue. Others argued that judges far away should be careful with a bargain that ended a war. Later cases, such as *Zornić* (2014), concerned citizens who refuse to declare any group.",
      "**The question of outside power.** The High Representative’s “Bonn powers” helped to create a common currency, border police and license plates that don’t show where a driver comes from. They also mean that an unelected foreigner can overrule elected bodies. The Peace Implementation Council has set conditions for closing the office, but not a date.",
      "**The entity boundary and return.** Annex 7 promised that refugees could go home. Many got their property back, but fewer stayed, and many towns are now mostly of one group.",
      {warn:"Don’t write “the Bosnian Serbs want” or “the Croats want”. Parties and leaders hold positions, and voters in every group disagree with them."}
     ]},
    related:["eura-kosovo-status","peacekeeping","eura-repairing-democracy"],
    sources:[{t:"OSCE, Dayton Peace Agreement: full text with Annex 4", url:"https://www.osce.org/bih/126173"},{t:"Sejdić and Finci v. Bosnia and Herzegovina, note in the American Journal of International Law", url:"https://www.cambridge.org/core/journals/american-journal-of-international-law/article/sejdic-finci-v-bosnia-and-herzegovina/E23CF13D5E961276C3E44D91E223261F"}], checked:"2026-12"},

   {id:"eura-kosovo-status", title:"Kosovo’s status and the dialogue with Serbia", aka:["Kosovo independence","Belgrade–Pristina dialogue","Ohrid agreement"], tags:["Balkans","recognition","diplomacy"],
    summary:"What Kosovo and Serbia each claim, what the World Court said, and what has been agreed in the EU-led talks.",
    levels:{
     starter:[
      "Kosovo has a parliament, a flag, passports and an Olympic team. Many countries treat it as a state. Many others don’t, and it isn’t a member of the United Nations. Both facts are true at once.",
      "Kosovo was a province of Serbia inside Yugoslavia. Most people there are Albanians. After a war in 1998–1999, the UN ran it. On February 17, 2008, its parliament declared independence.",
      "**Serbia’s government** says that Kosovo is still part of Serbia. **Kosovo’s government** says that its people chose a state after years of oppression and war.",
      "Since 2011, the EU has led talks between them. Some practical things have been solved, such as a telephone code. The main question is open.",
      {key:"When you write about Kosovo, mention its status once, in one neutral sentence, and then write about the people and the topic."}
     ],
     builder:[
      "**The documents.** Security Council Resolution 1244 (June 1999) put Kosovo under UN administration. Its text confirms the territory of Yugoslavia at that time and also asks for substantial autonomy. Serbia relies on the first part. Kosovo’s government says that the resolution did not decide the final status.",
      "**The court.** In July 2010, the International Court of Justice said that the declaration of 2008 did not violate international law. It didn’t decide whether Kosovo is a state, or whether others must recognize it.",
      "**Who recognizes it?** The United States, most EU members and many others. Kosovo’s government counts more than 100 states. Other counts are lower: a briefing for the British parliament in 2024 gave 90. Five EU members don’t: Cyprus, Greece, Romania, Slovakia and Spain. Russia and China don’t, either.",
      {table:[["Agreement","What it says","What happened"],["Brussels, April 2013","Serbs in the north join Kosovo’s police and courts; towns with a Serb majority form an association","Partly carried out. In late 2022, Serbs left the institutions, and the association hadn’t been created"],["Ohrid, March 2023","Each side accepts the other’s documents and symbols; Serbia won’t block Kosovo in international organizations","Accepted by both, signed by neither"]]},
      "**Safety.** NATO’s force, KFOR, has been there since June 1999.",
      "**How to use this.** Look for verbs. “Accepted”, “agreed” and “signed” are three different things here."
     ],
     pro:[
      "**Statehood and recognition.** Under the declaratory view, a state exists when it has people, territory, a government and foreign relations. Under the constitutive view, recognition by others matters. Kosovo is a classic case for this debate. Many lawyers say that it meets much of the first test, Serbia disputes this, and other states are divided about recognition.",
      "**What the ICJ avoided.** The question from the General Assembly asked only whether the declaration was “in accordance with international law”. The majority answered this narrow question. It said that it didn’t need to decide about a right to separate. Several judges criticized this limit.",
      "**Precedent.** Governments that recognized Kosovo called it a special case because of the violence of 1998–1999 and the UN administration. Russia’s government criticized this and later used the case to defend its own actions in Crimea. Most states rejected the comparison: in Crimea, foreign troops took control, and the UN General Assembly called the vote invalid.",
      "**The association of municipalities.** In 2015, Kosovo’s Constitutional Court found that the principles for the association were not fully in line with the constitution, and asked for changes. So one side points to an international promise, and the other to its own highest court.",
      "**Why talks stall.** Both governments gain at home from firmness. The reward, EU membership, is distant, and five members of the EU don’t recognize one of the two parties. A mediator who is divided has less to offer.",
      {warn:"Numbers of recognitions are disputed. Kosovo’s government counts more than Serbia’s, which says that several states have withdrawn. Say whose number it is, and give a date."}
     ]},
    related:["eura-dayton-system","international-courts","eura-straits-regime"],
    sources:[{t:"International Court of Justice, advisory opinion on Kosovo (2010)", url:"https://www.icj-cij.org/case/141"},{t:"UN Security Council resolution 1244 (1999)", url:"https://digitallibrary.un.org/record/274488"}], checked:"2026-12"},

   {id:"eura-ukraine-reforms", title:"Ukraine’s politics and reforms since 1991", aka:["Ukraine decentralization","Orange Revolution","Euromaidan","Revolution of Dignity"], tags:["Ukraine","politics","reform"],
    summary:"Independent Ukraine through its votes, its protests and its reforms, from the referendum of 1991 to the talks with the EU.",
    levels:{
     starter:[
      "On December 1, 1991, more than 90% of voters in Ukraine said yes to independence. There was a majority in every region, Crimea included.",
      "Since then, people have stood up for their votes and rights several times. In 2004, huge protests against a false result led to a new election: the **Orange Revolution**. In the winter of 2013–2014, protests began when the government stopped an agreement with the EU. They ended with the president’s departure: the **Euromaidan**, or Revolution of Dignity.",
      "In 2014, Russia took Crimea, and fighting began in the east. In February 2022, Russia began a full-scale invasion.",
      "Reforms went on beside all this. Towns and villages joined together and kept more of their own taxes. Public contracts moved to an open website.",
      {key:"Ukraine’s story is about more than war. It’s also about people who changed governments, and about villages that got their own budget."}
     ],
     builder:[
      "**Changes of power.** Presidents lost elections and left in 1994, 2010 and 2019. That makes Ukraine different from Russia and Belarus.",
      {table:[["Year","Event"],["1994","Ukraine gives up nuclear weapons; Russia, the US and the UK promise to respect its borders"],["2004","The Supreme Court orders a new presidential vote"],["2014","The president leaves after the protests; Russia takes Crimea"],["2015–2020","Local communities (*hromadas*) are formed, about 1,470 in all"],["2019","Volodymyr Zelenskyy is elected president"],["2022","Russia’s full-scale invasion; Ukraine becomes an EU candidate"]]},
      "**Local power.** Since 2015, 60% of the income tax paid in a community has stayed there. Researchers found that trust in local government grew, probably because neighbors had to decide things together.",
      "**Corruption.** Ukraine created a special investigation office (NABU), a prosecutor and a court. In July 2025, parliament cut their independence. After protests and warnings from the EU, it restored it within days.",
      "**Language.** Since 2019, Ukrainian has been required in most of public life. The Venice Commission supported the aim and asked for more care for minority languages.",
      "**How to use this.** Before you read a claim about “the east” or “the Russian speakers”, look for a vote or a survey, and check its date."
     ],
     pro:[
      "**Identity.** Onuch and Hale (*The Zelensky Effect*, 2022) argue that a civic national identity had been growing long before the invasion, across languages and regions. Kulyk’s surveys show a clear move toward Ukrainian in everyday use after 2022. His title reminds readers that these are reports by the people themselves.",
      "**Decentralization as a test case.** Communities joined voluntarily between 2015 and 2019, and the rest were joined in 2020. This timing lets researchers compare early and late joiners. Arends, Brik, Herrmann and Roesel (2023) found gains in trust in local authorities. Rabinovych and others (2024) link the reform to resilience after February 2022. The same reform leaves open questions: military administrations now replace some elected councils, and part of the soldiers’ income tax was moved back to the center.",
      "**Law and February 2014.** Yanukovych had left Kyiv, and parliament removed him by 328 votes. The constitution’s formal procedure for impeachment was not followed. Supporters answer that there was no procedure for a president who disappears. The early election of May 2014 gave the new authorities a mandate.",
      "**Crimea before the courts.** In June 2024, the European Court of Human Rights found a pattern of violations in Crimea from February 2014. It examined Russia’s responsibility because Russia controlled the territory. The question of sovereignty was not the subject of the case.",
      "**Elections and martial law.** Ukrainian law forbids national elections under martial law, and the constitution extends parliament’s term. Critics ask for a clear plan for the first vote afterward, with soldiers, refugees and people in damaged towns included.",
      {warn:"For anything about territory, casualties or talks, give the date in the same sentence."}
     ]},
    related:["eura-russia-politics","eura-repairing-democracy","cold-war-in-asia"],
    sources:[{t:"Rabinovych and others (2024), Explaining Ukraine’s resilience to Russia’s invasion: The role of local governance, Governance 37(4)", url:"https://doi.org/10.1111/gove.12827"},{t:"Arends, Brik, Herrmann and Roesel, Ukraine’s resilience: how administrative reform boosted social capital and trust (CEPR)", url:"https://cepr.org/voxeu/columns/ukraines-resilience-how-administrative-reform-boosted-social-capital-and-trust"},{t:"European Court of Human Rights, Ukraine v. Russia (re Crimea), 2024", url:"https://www.echr.coe.int/w/grand-chamber-judgment-in-an-inter-state-case"}], checked:"2026-12"},

   {id:"eura-russia-politics", title:"Russia’s political system", aka:["Russian politics","Putin’s Russia","Russian Federation"], tags:["Russia","politics","authoritarianism"],
    summary:"The institutions of the Russian Federation on paper and in practice, the laws that limit speech, and how scholars explain the system.",
    levels:{
     starter:[
      "Think of a theater where the stage, the actors and the posters are all in place, but one director has the last word.",
      "Russia has a president, a parliament with several parties, courts, governors and elections. **On paper**, power is shared. **In practice**, most of it belongs to the president. Vladimir Putin has led the country since 2000, as president or, from 2008 to 2012, as prime minister.",
      "Real opponents can’t run. Independent media have been closed or have left. Since March 2022, people can go to prison for what they say about the war against Ukraine.",
      "Russia is also a federation of many peoples. Republics such as Tatarstan and Sakha have languages of their own, but much less freedom than in the 1990s.",
      {key:"Keep three things apart: the state, its government, and more than 140 million people with different lives and opinions."}
     ],
     builder:[
      "**The president.** The constitution of 1993 already gave the office great power. In 2020, a change set the president’s earlier terms to zero, so he may run again until 2036.",
      "**Parliament.** In September 2026, United Russia officially won 349 of 450 seats in the Duma. Independent analysts estimate that, without fraud, its share of the vote would have been closer to 35% than to the official 58%. There were no OSCE observers, and the vote was also held in occupied parts of Ukraine, against international law. The other parties in the chamber support the main lines of policy.",
      "**The regions.** Russian law counts 89 federal subjects. Six are Ukrainian territory whose annexation the UN General Assembly calls invalid. Governors are elected, but local councils can keep opponents off the ballot.",
      "**Speech.** The laws on “foreign agents” began in 2012 with organizations and now reach single people. In 2024, the European Court of Human Rights ruled against them. The government says that they protect the country from interference.",
      {table:[["Tool","How it limits people"],["A label","Nobody wants to print, hire or invite a “foreign agent”"],["Vague crimes","“False information” can mean many things, so people stop themselves"],["Rewards","Loyal officials, companies and artists get contracts and stages"]]},
      "**Polls.** Surveys show high approval. List experiments suggest that some people hide doubts, but also that support is real for many.",
      "**How to use this.** Write “Russia’s government” when you mean the government."
     ],
     pro:[
      "**Labels.** Scholars speak of electoral authoritarianism, personalist rule or, for the years before 2022, *informational autocracy* (Guriev and Treisman, 2019). In that type, the ruler depends on seeming competent, and repression is hidden. The same authors see a move back to open fear since 2022.",
      "**Limits of a strongman.** Frye (*Weak Strongman*, 2021) compares Russia with other personalist regimes rather than with its own past. He finds the usual problems: weak institutions, trade-offs between the elite and the public, and poor information for the leader.",
      "**Two orders.** Sakwa (2010) describes a dual state: a constitutional order and an administrative regime that acts beside it. Ledeneva (2013) describes *sistema*, the informal networks that make government possible and reform difficult. Critics of both say that such ideas can make the system look timeless.",
      "**Federalism.** The number of republics is written into the constitution, but bilateral treaties ended with Tatarstan’s in 2017. In 2018, lessons in the republics’ state languages became voluntary. Taxes are collected at the center and handed back. This rewards loyalty.",
      "**Measuring opinion.** The list experiment of 2015 (Frye and others, 2017) suggested that most approval was sincere. In 2022, Chapkovski and Schaub found 71% support for the war with a direct question and 61% with a list, in an online sample of 3,000 people. The gap was largest among people who get their news from television. In 2023, Frye’s team showed that a list can lower answers for technical reasons. High refusal rates are a further problem.",
      {warn:"Census and election figures from Russia need care. In 2021, millions of people were counted without any answer about ethnic group, and independent observers have been pushed out of polling stations."}
     ]},
    related:["eura-ukraine-reforms","eura-turkiye-republic","survey-design"],
    sources:[{t:"Guriev and Treisman (2019), Informational Autocrats, Journal of Economic Perspectives 33(4)", url:"https://doi.org/10.1257/jep.33.4.100"},{t:"Frye, Gehlbach, Marquardt and Reuter (2023), Is Putin’s popularity (still) real?, Post-Soviet Affairs 39(3)", url:"https://doi.org/10.1080/1060586X.2023.2187195"},{t:"Kobaliya and Others v. Russia (2024), case summary, Columbia Global Freedom of Expression", url:"https://globalfreedomofexpression.columbia.edu/cases/kobaliya-v-russia/"}], checked:"2026-12"},

   {id:"eura-turkiye-republic", title:"Türkiye’s republic and its arguments", aka:["Turkey","Turkish politics","Kurdish question","presidential system of 2017"], tags:["Türkiye","politics","religion and politics"],
    summary:"The Turkish republic since 1923 and three long arguments: religion and the state, Kurdish citizens, and the power of the president.",
    levels:{
     starter:[
      "Türkiye has been a republic since October 29, 1923. Its founder, Mustafa Kemal Atatürk, wanted a modern, secular nation-state. Three questions have never gone away.",
      {list:["**Who decides about religion?** The state is called secular, but it pays imams and runs mosques. People have argued about headscarves, schools and the rights of Alevis.","**Who is a citizen like me?** Kurds are perhaps 15–20% of the population. For a long time, the state denied that they were a separate people. A war with the armed group PKK began in 1984. In 2025, the PKK said that it would dissolve.","**How strong should one president be?** Since a referendum in 2017, the president has led the government without a prime minister."]},
      "Recep Tayyip Erdoğan’s AK Party has governed since 2002. In 2024, the opposition CHP won the local elections. In March 2025, its best-known politician, Istanbul’s mayor, Ekrem İmamoğlu, was arrested. In 2026, after a court had changed the CHP’s leadership, most of its members of parliament founded the New Party.",
      {key:"There isn’t one “real Türkiye”. The arguments are part of the country."}
     ],
     builder:[
      "**Laiklik.** Turkish secularism means control as much as separation. A state office, the Diyanet, runs Sunni mosques. From the 1980s, many universities and offices shut out women with headscarves. Most bans ended between 2010 and 2014.",
      "**Alevis.** They are the largest religious minority, with estimates from 10 to 25 million people. In 2016, the European Court of Human Rights ruled that the state treated them unequally. A new office for *cemevis* followed in 2022. The Council of Europe welcomed its effects, and several Alevi groups protested against it.",
      "**The Kurdish question.** It’s about language, equality and local power. For years, a law banned publishing in Kurdish. A state channel in Kurdish came in 2009. Elected mayors have often been replaced by trustees (*kayyum*). In August 2026, parliament passed a law on the return of PKK members to civilian life.",
      "**The army.** It removed governments in 1960, 1971, 1980 and 1997. In 2016, a part of it failed.",
      {table:[["Date","Vote or event"],["April 2017","51.4% accept the presidential system"],["May 2023","Erdoğan wins again, with 52% in the second round"],["March 2024","The CHP comes first in local elections"],["March 2025","İmamoğlu is arrested"],["July 2026","Özgür Özel and 90 other members of parliament leave the CHP and found the New Party"]]},
      "**How to use this.** Sort each sentence that you read: is it a ruling, a claim or a judgment? Then look for the voice that’s missing."
     ],
     pro:[
      "**Regime type.** Esen and Gümüşçü (2016) argue that unfair access to media, money and courts moved Türkiye into competitive authoritarianism. Later work asks whether it is moving toward full authoritarianism. Others point to high turnout and to real defeats of the government, in 2019 and 2024. The two findings fit the definition: the elections are real, and the field is uneven.",
      "**The system of 2017.** The president appoints ministers and vice-presidents, issues decrees in some areas, can lead a party, and together with parliament chooses the members of the council that appoints judges. The Venice Commission (2017) warned that the checks known from other presidential systems were missing. The government answered that stable leadership had been the voters’ wish since the 1990s.",
      "**Party law.** Turkish courts have closed several parties in the past, among them Islamist and Kurdish ones. The ruling of May 2026 against the CHP’s congress of 2023 belongs in this longer history of judges deciding about parties. In December 2026, the top appeals court rejected an appeal on formal grounds, without looking at the arguments. By then, most of the CHP’s members of parliament had founded the New Party.",
      "**Minorities and memory.** The Treaty of Lausanne (1923) protects non-Muslims, in practice Armenians, Greeks and Jews. Kurds and Alevis are not named. This shapes today’s debate, because many Kurds and Alevis ask for equal citizenship rather than for minority status.",
      "**Terms in translation.** *Laiklik* isn’t the same as US “separation of church and state”. *Millet* once meant a religious community and now means “nation”. *Kürt sorunu* is the “Kurdish question” or “Kurdish problem”, and the choice of word matters.",
      {warn:"Cases against politicians change from week to week. Write “accused of” before a verdict, name the court after one, and always give the date."}
     ]},
    related:["eura-straits-regime","eura-repairing-democracy","secularization"],
    sources:[{t:"Esen and Gümüşçü (2016), Rising competitive authoritarianism in Turkey, Third World Quarterly 37(9)", url:"https://doi.org/10.1080/01436597.2015.1135732"},{t:"Venice Commission, opinion on the constitutional amendments of 2017", url:"https://www.venice.coe.int/webforms/documents/?pdf=CDL-AD(2017)005-e"},{t:"European Court of Human Rights, İzzettin Doğan and Others v. Turkey (2016)", url:"https://mansfield.bailii.org/eu/cases/ECHR/2016/387.html"}], checked:"2026-12"},

   {id:"eura-straits-regime", title:"The Turkish Straits and the Montreux Convention", aka:["Montreux Convention","Bosphorus","Bosporus","Dardanelles"], tags:["Türkiye","law of the sea","Black Sea"],
    summary:"The waterway between the Black Sea and the Mediterranean, and the treaty of 1936 that says which ships may use it.",
    levels:{
     starter:[
      "Ships from the Black Sea have only one road to the open ocean. It goes through the **Bosphorus**, right through the city of Istanbul, then the Sea of Marmara, then the **Dardanelles**. Together, these waters are the Turkish Straits.",
      "In 1936, ten states agreed on rules in Montreux, Switzerland. The agreement is still in force.",
      {list:["**Merchant ships** may pass freely.","**Warships** must follow limits on size, number and time, and states must tell Türkiye in advance.","**In a war without Türkiye**, warships of the states at war may not pass, except to go home to their base."]},
      "Türkiye used the last rule on February 28, 2022, after Russia had begun its full-scale invasion of Ukraine.",
      {key:"It’s an old compromise. Türkiye controls the door, and everyone knows the rules for it."}
     ],
     builder:[
      "**Read by situation.** The treaty asks three things: What kind of ship is it? Does its state have a Black Sea coast? Is there a war, and is Türkiye part of it?",
      {table:[["Rule","Black Sea states","Other states"],["Notice for warships","8 days","15 days are recommended"],["Large warships","Allowed one at a time, under conditions","Too heavy for the limits"],["Total in the Black Sea","No treaty limit","30,000 tons, in some cases 45,000"],["Time in the Black Sea","No limit","21 days"]]},
      "**In wartime.** If Türkiye is neutral, Article 19 stops warships of the states at war, except those that return to their base. If Türkiye is at war, or feels in close danger of war, Articles 20 and 21 let it decide.",
      "**In February 2022**, Türkiye applied Article 19 and asked all other states to stay away as well. Russia could not bring in more warships from its other fleets. NATO’s ships from outside the region stayed out, too.",
      "**How to use this.** When a headline says that Türkiye “closed the Straits”, ask: to which ships, under which article, and since when?"
     ],
     pro:[
      "**Background.** After the First World War, an international commission controlled the Straits. In 1936, with new tension in Europe, Türkiye asked for a revision and received the right to station troops there again. Bulgaria, France, Greece, Japan, Romania, the Soviet Union, Türkiye, the United Kingdom and Yugoslavia took part, and Australia signed as well. The United States has never been a party, but it follows the rules in practice.",
      "**Relation to the law of the sea.** The UN Convention on the Law of the Sea has its own rules for straits. Article 35(c) leaves in place older treaties for particular straits. So Montreux continues as a special regime.",
      "**Interpretation in 2022.** Three questions were debated. Did Article 19 apply without a declaration of war? Most authors say yes, because the facts count. Can a ship change its base to use the exception? Türkiye asked Russia not to try. May Türkiye keep out states that are not at war, without Article 21? Officials made a request, not a formal ban, and states accepted it.",
      "**Tonnage.** The limits were written for the ships of the 1930s. They still matter for visiting navies, because one modern destroyer can weigh more than 9,000 tons and the limit for ships in transit at one time is 15,000.",
      "**New questions.** A planned canal west of Istanbul would run beside the Bosphorus. Supporters speak of safety and income, and critics of water, cost and the environment. Ships would still have to pass the Dardanelles, so most lawyers think that the treaty’s rules could not simply be avoided.",
      {warn:"Tonnage in the treaty is measured in its own way (Annex II). Don’t use the full-load figure from a website as if it were exact."}
     ]},
    related:["eura-turkiye-republic","eura-ukraine-reforms","international-courts"],
    sources:[{t:"Convention regarding the Regime of the Straits (1936), Centre for International Law, Singapore", url:"https://cil.nus.edu.sg/databasecil/1936-convention-regarding-the-regime-of-the-straits/"},{t:"Lieber Institute, West Point, Closing the Turkish Straits in Times of War (2022)", url:"https://lieber.westpoint.edu/closing-turkish-straits-war/"},{t:"EJIL: Talk!, Can Turkey Close the Turkish Straits to Russian Warships? (2022)", url:"https://www.ejiltalk.org/can-turkey-close-the-turkish-straits-to-russian-warships/"}], checked:"2026-12"}
  ],
  cpBank:[
   {id:"e4u29-cp01", lesson:"e4u29-l1", level:2, q:"A new EU member stops a reform that it had promised before joining. Which idea explains best why the EU has less influence now?", options:[
     {t:"The two-thirds rule for changing constitutions", why:"The two-thirds rule is about parliaments at home. It doesn’t affect the EU’s influence."},
     {t:"Conditionality is weaker once the reward has been given", ok:true, why:"Membership was the main reward. The country has it now, so it has less reason to do what the EU asks."},
     {t:"The country is now outside EU law", why:"EU law applies fully to every member, so the country isn’t outside it."},
     {t:"The swerve that Buštíková and Guasti describe", why:"Buštíková and Guasti write about changes at home that get interrupted. Their idea isn’t about pressure from the EU."}]},
   {id:"e4u29-cp02", lesson:"e4u29-l1", level:3, q:"A party wins 45% of the votes and 67% of the seats. It then writes a new election law without other parties. An observer calls the next election “competitive, but not on a level playing field”. What does the observer mean?", options:[
     {t:"The votes were counted wrongly on election day", why:"The observer didn’t say this. The votes may have been counted correctly."},
     {t:"Only one party was allowed to take part", why:"If only one party could take part, the election wouldn’t be “competitive”."},
     {t:"There was a real choice, but one side had unfair advantages", ok:true, why:"People still had a choice. But rules, media or money can help one side, and that makes the competition unfair."},
     {t:"The result must be canceled by a court", why:"Observers criticize unfair conditions in a report. That alone doesn’t cancel a result."}]},
   {id:"e4u29-cp03", lesson:"e4u29-l2", level:1, q:"A foreign diplomat in Sarajevo cancels a law passed by an entity’s parliament. Which office does the diplomat hold?", options:[
     {t:"Chair of the presidency", why:"The chair is one of the three elected members, and they come from the country itself."},
     {t:"Judge at the European Court of Human Rights", why:"That court is in Strasbourg, and it rules on cases about people’s rights."},
     {t:"High Representative", ok:true, why:"Since 1997, the High Representative has been able to impose or cancel laws."},
     {t:"Commander of NATO’s force in Kosovo", why:"The commander has a military job, and it’s in Kosovo."}]},
   {id:"e4u29-cp04", lesson:"e4u29-l2", level:2, q:"Two governments accept a plan at a meeting, but neither signs it. One year later, each says that the other has broken it. Which case from the unit is this most like?", options:[
     {t:"The Dayton agreement of 1995", why:"The Dayton agreement was signed, and it became the basis of a state."},
     {t:"The Prespa Agreement of 2018", why:"Both governments signed the Prespa Agreement and carried it out."},
     {t:"Montenegro’s referendum of 2006", why:"In Montenegro, people voted, and the result was accepted."},
     {t:"The Ohrid plan of 2023", ok:true, why:"Kosovo and Serbia both accepted the Ohrid plan, but neither of them signed it."}]},
   {id:"e4u29-cp05", lesson:"e4u29-l3", level:2, q:"A small town joins with its neighbors, keeps most of its income tax and repairs its own school. Two years later, more residents say that they trust the council. Which reform in this unit does this describe?", options:[
     {t:"The Dayton agreement", why:"The Dayton agreement divided power between ethnic groups after a war."},
     {t:"Ukraine’s decentralization", ok:true, why:"In Ukraine, *hromadas* kept 60% of the income tax, and people’s trust grew."},
     {t:"Hungary’s new constitution", why:"Hungary’s new constitution was about national institutions, not small towns."},
     {t:"The Prespa Agreement", why:"The Prespa Agreement settled the name of a country."}]},
   {id:"e4u29-cp06", lesson:"e4u29-l3", level:1, q:"Which people did Stalin’s government deport from Crimea in 1944?", options:[
     {t:"The Gagauz", why:"The Gagauz live mainly in the south of Moldova."},
     {t:"The Bosniaks", why:"The Bosniaks live mainly in Bosnia and Herzegovina."},
     {t:"The Crimean Tatars", ok:true, why:"Stalin’s government deported the whole people. Many could return only from the late 1980s."},
     {t:"The Alevis", why:"The Alevis are a religious community in Türkiye."}]},
   {id:"e4u29-cp07", lesson:"e4u29-l4", level:2, q:"A family has Moldovan and Russian passports, uses money that banks abroad won’t exchange, and watches its local club play in Moldova’s league. Where is its home most likely to be?", options:[
     {t:"Gagauzia", why:"People in Gagauzia use the leu, Moldova’s own money."},
     {t:"Minsk", why:"Football clubs from Minsk play in the league of Belarus."},
     {t:"Tiraspol", ok:true, why:"Many people in Transnistria live like this, and Tiraspol is its main city."},
     {t:"Kryvyi Rih", why:"Kryvyi Rih is a city in Ukraine."}]},
   {id:"e4u29-cp08", lesson:"e4u29-l4", level:3, q:"A government keeps factories open and pensions safe, and expects silence in return. Then wages stop growing. According to Lesson 4, what is the risk for this government?", options:[
     {t:"People may feel that the bargain is broken and speak up", ok:true, why:"People stay silent because they get something for it. When they no longer do, they may protest, and this helps to explain the summer of 2020 in Belarus."},
     {t:"The EU will offer it membership", why:"The bargain is between a government and its own people. It doesn’t lead to EU membership."},
     {t:"Its constitution will become invalid", why:"The bargain is unwritten. It isn’t a law, so the constitution stays the same."},
     {t:"People will ask for longer working hours and lower pensions", why:"People who trust the government less have no reason to ask for worse conditions."}]},
   {id:"e4u29-cp09", lesson:"e4u29-l5", level:3, q:"In a country where criticism is risky, 75% say in a direct question that they trust the leader. In a list experiment, group A has an average of 2.1 and group B 2.7. What do the two results suggest?", options:[
     {t:"About 60% trust the leader, so some people may hide doubts", ok:true, why:"Subtract the averages: 2.7 − 2.1 = 0.6, or about 60%. That’s less than 75%, so some people may be hiding doubts, but the method has its limits."},
     {t:"About 27% trust the leader, so almost everyone who answered was lying", why:"The 2.7 is an average number of statements. It isn’t a percentage."},
     {t:"Exactly 75% trust the leader, because direct questions are always better", why:"When people are asked directly, fear or politeness can change their answers."},
     {t:"Nothing at all, because both groups saw different lists", why:"The two groups get different lists on purpose. The method works by comparing them."}]},
   {id:"e4u29-cp10", lesson:"e4u29-l6", level:2, q:"A city elects a mayor from a Kurdish party. A few months later, the interior ministry puts an official in the mayor’s place. What is this official called?", options:[
     {t:"An imam", why:"An imam leads prayers in a mosque."},
     {t:"A High Representative", why:"The High Representative works in Bosnia and Herzegovina."},
     {t:"A *kayyum*", ok:true, why:"A *kayyum* is a trustee. The government gives security as the reason, and critics say that the voters are ignored."},
     {t:"A *hromada*", why:"A *hromada* is a local community in Ukraine."}]},
   {id:"e4u29-cp11", lesson:"e4u29-l7", level:1, q:"A cargo ship with sunflower oil leaves Odesa while Russia and Ukraine are at war. Türkiye isn’t in the war. What do the rules for the Straits say?", options:[
     {t:"It may pass, because merchant ships stay free to pass", ok:true, why:"Article 4 allows merchant ships to pass when Türkiye isn’t in the war. The trip can still be dangerous, but the treaty can’t change that."},
     {t:"It must wait until the war has ended", why:"The treaty doesn’t say that merchant ships have to wait."},
     {t:"It may pass only within 21 days after it has asked Türkiye", why:"The 21 days are the limit for visiting warships in the Black Sea."},
     {t:"It must first return to its base", why:"The rule about returning to a base is for warships of states at war."}]},
   {id:"e4u29-cp12", lesson:"e4u29-l7", level:3, q:"Compare Lessons 1 and 7. Hungary under Orbán and Türkiye both had reasons to disagree with “Brussels”. Which difference matters most for the EU’s influence?", options:[
     {t:"Hungary was already a member; Türkiye had been told to wait", ok:true, why:"The EU can use courts and money with a member, but to a country outside it can only offer a promise. In both cases, the money or the promise lost some of its power."},
     {t:"Hungary has a sea, and Türkiye doesn’t", why:"It’s the other way around: Türkiye has a sea and Hungary doesn’t. That isn’t what matters for the EU’s influence, either."},
     {t:"Türkiye belongs to the euro area, and Hungary doesn’t", why:"Neither country uses the euro."},
     {t:"Türkiye has never signed any agreement with European countries", why:"Türkiye signed an agreement in 1963 and has had a customs union with the EU since 1996."}]}
  ],
  terms:[
   {id:"eura-disproportional-win", term:"Disproportional win", def:"An election result in which a party’s share of the seats is much larger than its share of the votes. In Hungary in 2010, about 53% of the list vote brought 68% of the seats.", codex:"eura-repairing-democracy"},
   {id:"eura-restoration-dilemma", term:"Restoration dilemma", def:"The problem of repairing courts and other institutions after a government has bent the rules. Obeying the bent rules changes little, and ignoring them repeats the harm.", codex:"eura-repairing-democracy"},
   {id:"eura-dayton-agreement", term:"Dayton agreement", def:"The peace agreement of December 1995 that ended the war in Bosnia and Herzegovina. Its Annex 4 is the country’s constitution.", codex:"eura-dayton-system"},
   {id:"eura-high-representative", term:"High Representative", def:"The international official who watches over the civilian part of the Dayton agreement in Bosnia and Herzegovina, with the power to impose or cancel laws.", codex:"eura-dayton-system"},
   {id:"eura-prespa-agreement", term:"Prespa Agreement", def:"The agreement of June 2018 between Greece and its northern neighbor, which took the name North Macedonia."},
   {id:"eura-orange-revolution", term:"Orange Revolution", def:"The mass protests in Ukraine from November 2004 against a falsified presidential result. The Supreme Court ordered a new vote.", codex:"eura-ukraine-reforms"},
   {id:"eura-euromaidan", term:"Euromaidan (Revolution of Dignity)", def:"The protests in Ukraine from November 2013 to February 2014. They began over an agreement with the EU and ended when President Yanukovych left and parliament removed him.", codex:"eura-ukraine-reforms"},
   {id:"eura-hromada", term:"Hromada", def:"A local community in Ukraine with its own council and budget. About 1,470 were formed from smaller councils between 2015 and 2020.", codex:"eura-ukraine-reforms"},
   {id:"eura-crimean-tatars", term:"Crimean Tatars", def:"A Muslim people with a Turkic language whose homeland is Crimea. Stalin’s government deported them in 1944, and many returned from the late 1980s.", codex:"eura-ukraine-reforms"},
   {id:"eura-union-state", term:"Union State", def:"The political and economic union of Russia and Belarus, based on a treaty between them. Both remain separate states."},
   {id:"eura-gagauzia", term:"Gagauzia", def:"An autonomous region in southern Moldova, created by a law of 1994. Most Gagauz are Orthodox Christians with a Turkic language."},
   {id:"eura-transnistria", term:"Transnistria", def:"A region between the Dniester and Ukraine that broke away from Moldova in the early 1990s. It runs itself, with Russian troops present, and no UN member recognizes it."},
   {id:"eura-foreign-agent-law", term:"Foreign agent law", def:"In Russia since 2012, laws that make organizations, media and people register and carry a label because of foreign money or “foreign influence”. In 2024, the European Court of Human Rights ruled against them.", codex:"eura-russia-politics"},
   {id:"eura-list-experiment", term:"List experiment", def:"A survey method for sensitive questions. Two groups say only how many statements on a list are true for them. One group’s list has the sensitive statement added, and the difference between the averages shows its share.", codex:"eura-russia-politics"},
   {id:"eura-federal-subject", term:"Federal subject", def:"Any of the regions that make up the Russian Federation: republics, regions, territories, districts and a few cities.", codex:"eura-russia-politics"},
   {id:"eura-informational-autocracy", term:"Informational autocracy", def:"Guriev and Treisman’s term for rule that depends mainly on controlling information, so that people believe the leader is competent, and less on open terror.", codex:"eura-russia-politics"},
   {id:"eura-laiklik", term:"Laiklik", def:"Türkiye’s form of secularism. The state keeps religion out of politics but also organizes it, for example by paying imams.", codex:"eura-turkiye-republic"},
   {id:"eura-alevis", term:"Alevis", def:"A religious community in Türkiye with its own prayers, music and gathering houses (*cemevi*). It is the country’s largest religious minority.", codex:"eura-turkiye-republic"},
   {id:"eura-kurds", term:"Kurds", def:"A people of Türkiye, Iraq, Iran and Syria with their own languages, such as Kurmanji. They are estimated at 15–20% of Türkiye’s population.", codex:"eura-turkiye-republic"},
   {id:"eura-kayyum", term:"Kayyum", def:"In Türkiye, a trustee appointed by the state to run something in the place of its owners or elected leaders, for example a city whose mayor has been removed.", codex:"eura-turkiye-republic"},
   {id:"eura-montreux-convention", term:"Montreux Convention", def:"The treaty of July 1936 that gives Türkiye control of the Turkish Straits and sets the rules for merchant ships and warships.", codex:"eura-straits-regime"},
   {id:"eura-turkish-straits", term:"Turkish Straits", def:"The waterway from the Black Sea to the Mediterranean: the Bosphorus, the Sea of Marmara and the Dardanelles.", codex:"eura-straits-regime"}
  ],
  bank:[
   {id:"e4u29-q01", lesson:"e4u29-l1", level:1, q:"Which EU country’s Constitutional Court canceled a presidential election in December 2024?", options:[
     {t:"Bulgaria", why:"Bulgaria held many elections in these years, but no court canceled a presidential vote there."},
     {t:"Romania", ok:true, why:"Romania’s court canceled the election two days before the second round."},
     {t:"Hungary", why:"Hungary’s parliament chooses the president, so there’s no public vote to cancel."},
     {t:"Estonia", why:"In Estonia, members of parliament or a special assembly elect the president."}]},
   {id:"e4u29-q02", lesson:"e4u29-l1", level:1, q:"In Hungary’s election of 2010, Fidesz and its partner won about 53% of the party-list vote and 68% of the seats. Why was 68% so important?", options:[
     {t:"It let them join the euro without a referendum", why:"Hungary hasn’t joined the euro, and the share of seats doesn’t decide that."},
     {t:"It gave them the right to govern for 16 years", why:"Fidesz still had to win three more elections to govern that long."},
     {t:"It was enough to change the constitution alone", ok:true, why:"They needed two thirds of the seats to change the constitution, and 68% is a little more than that."},
     {t:"It meant that a majority of voters had stayed at home", why:"The share of seats doesn’t tell you how many people voted."}]},
   {id:"e4u29-q03", lesson:"e4u29-l1", level:2, q:"Poland and Hungary both changed governments after a long period under one party. Why is legal repair slower in Poland?", options:[
     {t:"Poland has already left the EU’s court system", why:"Poland is still a member of the EU, and the rulings of the EU’s court apply to it."},
     {t:"Polish voters rejected any change in 2023", why:"The opposition promised changes, and it won a majority in 2023."},
     {t:"Poland has no constitution, so every rule must be written again", why:"Poland has had a constitution since 1997."},
     {t:"The new majority can’t override the president’s veto", ok:true, why:"The new majority doesn’t have enough votes to override a veto or to change the constitution."}]},
   {id:"e4u29-q04", lesson:"e4u29-l1", level:2, q:"What did the Venice Commission say in January 2025 about canceling elections?", options:[
     {t:"It is possible in exceptional cases, with clear reasons and open evidence", ok:true, why:"The Commission also said that secret intelligence alone isn’t enough."},
     {t:"It is always wrong, because the count is the only thing that matters in a vote", why:"The Commission accepted that serious problems in a campaign can matter, too."},
     {t:"It should be decided by the secret services", why:"The Commission warned against relying only on secret intelligence."},
     {t:"It is the job of the EU’s Court of Justice", why:"The report is about the constitutional courts of the countries themselves."}]},
   {id:"e4u29-q05", lesson:"e4u29-l1", level:2, q:"Which finding did Levitz and Pop-Eleches publish in 2010 about the new EU members?", options:[
     {t:"Most of them had returned to one-party rule", why:"Levitz and Pop-Eleches didn’t find a return to one-party rule."},
     {t:"Reforms had slowed after entry, but they had not been reversed", ok:true, why:"EU money, trade and travel still gave people reasons to keep the reforms."},
     {t:"Joining the EU had made no difference at all", why:"They found that membership still had an effect."},
     {t:"Only the countries with the euro had kept their reforms", why:"Levitz and Pop-Eleches didn’t explain their results with the euro."}]},
   {id:"e4u29-q06", lesson:"e4u29-l1", level:3, q:"A minister says, “The last government filled the court unlawfully. So we’ll remove all its judges today, without a law.” What is the main problem with this plan?", options:[
     {t:"Judges can never lose their jobs in a democracy", why:"Judges can lose their jobs, but only through lawful procedures and for good reasons."},
     {t:"Only the EU may appoint judges in member states", why:"Member states appoint their own judges. They have to follow EU rules on independence when they do."},
     {t:"A court can work well without any judges for several years", why:"A court needs judges to work. But that isn’t the main problem with the minister’s plan."},
     {t:"It breaks the same rule that it is meant to defend", ok:true, why:"The minister wants to defend the law by ignoring it. This is the restoration dilemma: the next government could do the same."}]},
   {id:"e4u29-q07", lesson:"e4u29-l1", level:3, q:"Some scholars ask whether democratic backsliding is a lasting turn or only a swerve. Which evidence would best support “a swerve, not a turn”?", options:[
     {t:"A party that weakened the courts later loses an election and leaves office", ok:true, why:"If the party can lose and leave, the change wasn’t permanent. Buštíková and Guasti call that kind of change a swerve."},
     {t:"A party stays in power for twenty years and faces no real opponent in any election", why:"If a party stays that long without a real opponent, that supports the idea of a lasting turn."},
     {t:"A country’s economy grows faster than its neighbor’s", why:"A growing economy doesn’t tell you whether courts and other checks on power are working."},
     {t:"A government promises that it respects judges", why:"It’s easy to make a promise. What a government does is stronger evidence."}]},
   {id:"e4u29-q08", lesson:"e4u29-l2", level:1, q:"Where can you find the constitution of Bosnia and Herzegovina?", options:[
     {t:"In a law passed by the EU in 2009", why:"The EU didn’t write the constitution. In 2009, a European court ruled on part of it."},
     {t:"In the old constitution of Yugoslavia", why:"Yugoslavia ended in the early 1990s, and its constitution ended with it."},
     {t:"In Annex 4 of the Dayton agreement", ok:true, why:"The constitution was part of the peace agreement of 1995."},
     {t:"In a resolution of the UN General Assembly", why:"The UN General Assembly didn’t write this constitution."}]},
   {id:"e4u29-q09", lesson:"e4u29-l2", level:1, q:"What did the Prespa Agreement of 2018 settle?", options:[
     {t:"The name of North Macedonia", ok:true, why:"Greece and its northern neighbor agreed on the new name, North Macedonia."},
     {t:"The border between Serbia and Kosovo", why:"Serbia and Kosovo still disagree about the border."},
     {t:"The number of entities in Bosnia and Herzegovina, and their powers", why:"The Dayton agreement settled this in 1995."},
     {t:"Croatia’s entry into the euro", why:"The EU decided this, and Croatia got the euro in 2023."}]},
   {id:"e4u29-q10", lesson:"e4u29-l2", level:2, q:"Which sentence about the International Court of Justice and Kosovo is accurate?", options:[
     {t:"The Court ordered Serbia to recognize Kosovo", why:"The Court gave an advisory opinion, and an advisory opinion can’t order anything. The Court didn’t suggest this, either."},
     {t:"The Court said that the declaration of 2008 did not violate international law", ok:true, why:"The Court looked only at the declaration. It didn’t decide whether Kosovo is a state."},
     {t:"The Court decided that Kosovo is a province of Serbia and must return to its rule", why:"The Court didn’t say that Kosovo must return to Serbian rule."},
     {t:"The Court refused to answer the question", why:"The Court did answer the question, in July 2010."}]},
   {id:"e4u29-q11", lesson:"e4u29-l2", level:2, q:"In 2009, a European court ruled in favor of Dervo Sejdić and Jakob Finci of Bosnia and Herzegovina. What was unfair, according to the court?", options:[
     {t:"They weren’t allowed to vote in local elections", why:"Voting wasn’t the problem. The case was about who could be elected to the top offices."},
     {t:"Their school taught only one of three languages", why:"Divided schools are a real problem in the country, but this case was about something else."},
     {t:"They had lost their homes during the war", why:"The case wasn’t about homes or property."},
     {t:"Only members of three groups could be elected president", ok:true, why:"Sejdić is Roma and Finci is Jewish, so neither of them could run for these offices."}]},
   {id:"e4u29-q12", lesson:"e4u29-l2", level:2, q:"What does power-sharing in Bosnia and Herzegovina make easier, and what does it make harder?", options:[
     {t:"Easier: quick reforms. Harder: protecting each group from the others", why:"It’s the other way around. Each group can block decisions, so reforms are slow."},
     {t:"Easier: joining NATO. Harder: holding elections", why:"Elections are held regularly, and people at home disagree about joining NATO."},
     {t:"Easier: protecting groups. Harder: changing anything", ok:true, why:"No group can take over the state, but each one can block decisions."},
     {t:"Easier: having one government. Harder: having cantons", why:"The country has fourteen governments, and ten of them are in cantons."}]},
   {id:"e4u29-q13", lesson:"e4u29-l2", level:3, q:"Bulgaria’s government and most Macedonians disagree about the Macedonian language. Which sentence reports the dispute fairly?", options:[
     {t:"Bulgaria’s governments link it to Bulgarian; most Macedonians call it their own", ok:true, why:"The sentence names both sides and says what each one thinks. It doesn’t decide who’s right."},
     {t:"Macedonian is a real language, so Bulgaria’s view needs no mention", why:"A fair report also says what the other side claims."},
     {t:"Macedonian is a dialect, and scholars everywhere have agreed on this for many years", why:"The sentence presents one side’s claim as a fact. It also isn’t true that all scholars agree."},
     {t:"Balkan nations always argue about language", why:"The sentence judges whole peoples, and it doesn’t explain what the dispute is about."}]},
   {id:"e4u29-q14", lesson:"e4u29-l2", level:3, q:"A country has held elections for twenty years, but its courts are weak and joining the EU looks far away. What would Florian Bieber’s 2018 article on the Western Balkans lead you to expect?", options:[
     {t:"That the elections will soon be abolished by law", why:"Bieber writes about systems that keep holding elections, but not on fair terms."},
     {t:"That a government may find it easier to bend the rules", ok:true, why:"Bieber gives two reasons: weak institutions at home and an EU with less influence. So watch the courts, the media and the elections."},
     {t:"That democracy is safe, because the country has voted so often", why:"Voting often isn’t enough when the institutions are weak."},
     {t:"That a new war can’t be avoided", why:"Bieber doesn’t say that a war has to come."}]},
   {id:"e4u29-q15", lesson:"e4u29-l3", level:1, q:"What is a *hromada* in Ukraine today?", options:[
     {t:"A regional court for election cases", why:"A *hromada* isn’t a court. The Supreme Court dealt with the election case in 2004."},
     {t:"A local community with its own council and budget", ok:true, why:"There have been about 1,470 *hromadas* in Ukraine since 2020."},
     {t:"A protest camp that stays on the main square for weeks", why:"The word *maidan* has taken on this newer meaning."},
     {t:"A school built underground", why:"Kharkiv does have schools underground, but that isn’t what the word means."}]},
   {id:"e4u29-q16", lesson:"e4u29-l3", level:1, q:"Which body ordered a new presidential vote during the Orange Revolution?", options:[
     {t:"The Supreme Court of Ukraine", ok:true, why:"The court ordered the new vote in December 2004, after reports of serious fraud."},
     {t:"The European Court of Human Rights", why:"The European Court of Human Rights ruled on Crimea in 2024. It didn’t rule on this election."},
     {t:"The UN General Assembly", why:"The UN General Assembly voted on Crimea in 2014."},
     {t:"The outgoing president’s own party leaders", why:"Judges made this decision, not the leaders of the president’s party."}]},
   {id:"e4u29-q17", lesson:"e4u29-l3", level:2, q:"Which description of Crimea’s status is accurate?", options:[
     {t:"It has been an independent state since 2014", why:"Ukraine, Russia and the UN all disagree with this description."},
     {t:"Its status was settled by the vote of March 2014, which the UN accepted", why:"The UN didn’t accept the vote. The General Assembly said that it had no validity."},
     {t:"It is occupied by Russia and recognized as part of Ukraine", ok:true, why:"Russia has occupied Crimea since 2014, and its government claims the region as its own."},
     {t:"It is governed by the United Nations", why:"The UN voted about Crimea, but it doesn’t govern it."}]},
   {id:"e4u29-q18", lesson:"e4u29-l3", level:2, q:"Onuch and Hale write about a “civic” identity in Ukraine. Who fits it best?", options:[
     {t:"Someone who has only Ukrainian ancestors", why:"If only ancestry matters, that’s an ethnic idea of the nation."},
     {t:"Someone who has never spoken Russian at home, at work or with friends", why:"A civic identity doesn’t depend on someone’s first language."},
     {t:"Someone who was born in Kyiv", why:"It doesn’t matter which city someone was born in."},
     {t:"Someone who feels part of the country, whatever their language", ok:true, why:"In a civic identity, what matters is that people feel they belong to the country."}]},
   {id:"e4u29-q19", lesson:"e4u29-l3", level:2, q:"Why did people protest with cardboard signs in Ukraine in July 2025?", options:[
     {t:"A law had taken away the independence of anti-corruption bodies", ok:true, why:"The bodies that fight corruption had lost their independence. After the protests, parliament gave it back nine days later."},
     {t:"The government had stopped an agreement with the EU at the last minute", why:"The government stopped the agreement with the EU in November 2013."},
     {t:"The village councils had been closed", why:"Communities had been joined together years before these protests."},
     {t:"An election result had been changed", why:"The protests about a changed election result were in 2004."}]},
   {id:"e4u29-q20", lesson:"e4u29-l3", level:3, q:"Researchers compared communities that joined together early with others that joined later. Why was this better than only asking whether trust rose in the whole country?", options:[
     {t:"It cost less than a survey", why:"The researchers still needed survey answers, and the cost wasn’t the reason."},
     {t:"It made sure that everyone gave the same answer in every community", why:"No study can make everyone give the same answer."},
     {t:"Other changes touched both groups, so the difference points to the reform", ok:true, why:"If something else had changed people’s trust, it would have affected both groups. So a difference between the groups points to the reform."},
     {t:"It showed that national politics doesn’t matter", why:"The study doesn’t show this. National politics can still matter."}]},
   {id:"e4u29-q21", lesson:"e4u29-l3", level:3, q:"Which sentence about February 2014 keeps facts and claims apart best?", options:[
     {t:"The Ukrainian people finally removed a dictator", why:"The words “dictator” and “the people” are judgments, so this sentence mixes them with facts."},
     {t:"An illegal coup took place in Kyiv, and everyone knows who was behind it", why:"People disagree about this claim, but the sentence states it as a fact."},
     {t:"Nobody can know what happened in Kyiv", why:"Many facts about these days are well documented."},
     {t:"Parliament voted to remove the president; Russia’s government calls it a coup", ok:true, why:"The vote is a fact. The word “coup” is a claim, and the sentence says who makes it."}]},
   {id:"e4u29-q22", lesson:"e4u29-l4", level:1, q:"Which statement about Transnistria is correct, as of December 2026?", options:[
     {t:"It joined Russia after a vote in 2024", why:"Transnistria hasn’t joined Russia."},
     {t:"No UN member recognizes it as a state", ok:true, why:"Under the law it’s part of Moldova, but in practice it runs itself."},
     {t:"It is an EU candidate of its own", why:"Moldova is the EU candidate."},
     {t:"Romania has governed it since the war of 1992, together with Ukraine", why:"Romania and Ukraine don’t govern Transnistria."}]},
   {id:"e4u29-q23", lesson:"e4u29-l4", level:1, q:"What is Gagauzia?", options:[
     {t:"An autonomous region in the south of Moldova", ok:true, why:"A law of 1994 gave the region its autonomy."},
     {t:"A protest courtyard in Minsk", why:"The courtyard in Minsk was called the Square of Changes."},
     {t:"A military alliance between Russia and Belarus", why:"Russia and Belarus are linked by the Union State and a wider alliance."},
     {t:"A wine region that was closed by Russia", why:"Russia stopped importing wine from Moldova, but it didn’t close a region."}]},
   {id:"e4u29-q24", lesson:"e4u29-l4", level:2, q:"The OSCE report of November 2020 on Belarus was written by one independent expert. The government didn’t cooperate and denied abuses. How should you use the report?", options:[
     {t:"Ignore it, because one side did not take part", why:"If we did that, a government could stop any report by staying silent."},
     {t:"Treat it as a court judgment that ends every question about that year", why:"One expert investigated and wrote the report. A court didn’t make a judgment here."},
     {t:"Use only the parts that the government accepted", why:"The government didn’t take part in the report at all."},
     {t:"Use its findings, name the author, and add that the government didn’t cooperate", ok:true, why:"Your readers then know what was found, who found it and who disagrees."}]},
   {id:"e4u29-q25", lesson:"e4u29-l4", level:2, q:"Why did the votes of Moldovans abroad matter so much in the 2024 referendum on joining the EU?", options:[
     {t:"Each vote from abroad was counted twice", why:"Every vote was counted once."},
     {t:"Only people abroad were allowed to vote", why:"Most of the votes came from inside the country."},
     {t:"Inside the country, “no” was slightly ahead", ok:true, why:"“Yes” won by only about 10,000 votes in all, so the votes from abroad made the difference."},
     {t:"People at home had already voted on the same question in 2020", why:"In 2020, Moldovans voted for a president. The question about the EU came later."}]},
   {id:"e4u29-q26", lesson:"e4u29-l4", level:2, q:"In the 2019 census, more than half of the people in Belarus called Belarusian their native language, but about a quarter spoke it at home. What can explain this?", options:[
     {t:"The census asked only people in Minsk", why:"A census covers the whole country."},
     {t:"“Native language” can express identity as well as daily use", ok:true, why:"Some people name the language that they feel is theirs, even if they speak another one every day."},
     {t:"Belarusian and Russian are the same language with two names", why:"Belarusian and Russian are related, but they’re different languages."},
     {t:"People aren’t allowed to speak Belarusian at home", why:"There’s no such ban, although Russian dominates public life."}]},
   {id:"e4u29-q27", lesson:"e4u29-l4", level:3, q:"Belarus and Moldova were both Soviet republics that depended on Russian energy. Their politics are now very different. What does this comparison suggest?", options:[
     {t:"Energy never influences politics", why:"The gas crisis of 2025 shows that energy can influence politics."},
     {t:"Small countries always become democracies, and larger ones almost never do", why:"Two cases aren’t enough to show a rule like that. Belarus and Moldova also differ in more than size."},
     {t:"Soviet history explains everything", why:"If Soviet history explained everything, the two countries would look the same today."},
     {t:"A shared past leaves room for different institutions and choices", ok:true, why:"Belarus and Moldova started from a similar point, but their institutions and choices took them in different directions."}]},
   {id:"e4u29-q28", lesson:"e4u29-l4", level:3, q:"Which sentence about Belarus’s political prisoners is written most carefully?", options:[
     {t:"Rights groups count hundreds of political prisoners; officials say there are none", ok:true, why:"The sentence tells you who counts the prisoners and who disagrees."},
     {t:"There are no political prisoners, as officials in Minsk have explained many times", why:"The sentence repeats what one side claims as if it were a fact."},
     {t:"Everybody in Belarus is a prisoner", why:"A sentence like this is a slogan. It doesn’t give you any information."},
     {t:"All political prisoners were freed in 2025", why:"Many were freed in 2025 and 2026, but not all of them."}]},
   {id:"e4u29-q29", lesson:"e4u29-l5", level:1, q:"What are Tatarstan, Sakha and Tuva?", options:[
     {t:"Political parties in the State Duma", why:"Tatarstan, Sakha and Tuva are places, not parties."},
     {t:"Independent states since 1991", why:"All three are part of the Russian Federation."},
     {t:"Republics within the Russian Federation", ok:true, why:"Each republic may have a state language of its own beside Russian."},
     {t:"Regions of Ukraine that were annexed by Russia’s government in 2022", why:"Russia’s government annexed other regions in 2022. These three are in Russia."}]},
   {id:"e4u29-q30", lesson:"e4u29-l5", level:1, q:"What did the change to Russia’s constitution in 2020 do about the president’s terms?", options:[
     {t:"It allowed only one term", why:"The constitution allows two terms."},
     {t:"It set the earlier terms of the president in office to zero", ok:true, why:"Vladimir Putin’s earlier terms no longer count, so he may stay until 2036."},
     {t:"It ended elections for president", why:"Russia still holds presidential elections."},
     {t:"It gave the choice of president to the governors of all the regions", why:"Voters still elect the president, although real opponents can’t run."}]},
   {id:"e4u29-q31", lesson:"e4u29-l5", level:2, q:"In a list experiment, why does nobody have to reveal their view on the sensitive statement?", options:[
     {t:"They give only the number of true statements, not which ones", ok:true, why:"The researcher sees only a number, so nobody knows what one person thinks. The averages still show something about the whole group."},
     {t:"The interviewer promises to destroy all of the answers after one week", why:"The design of the experiment protects people. They don’t need a promise."},
     {t:"Only people without political views are asked", why:"The people who take part are chosen at random."},
     {t:"The sensitive statement is written in another language", why:"All the statements are in the same language."}]},
   {id:"e4u29-q32", lesson:"e4u29-l5", level:2, q:"What is the Russian government’s argument for making lessons in languages such as Tatar voluntary, and what do critics answer?", options:[
     {t:"Lessons cost too much; critics say that they are free", why:"The government’s argument wasn’t about what the lessons cost."},
     {t:"The languages have no alphabets; critics say that they do", why:"These languages have long written traditions, and that isn’t part of the dispute."},
     {t:"Republics no longer exist; critics say that they do", why:"The republics still exist, and neither side of this dispute says that they don’t."},
     {t:"No child should be forced; critics say that hours and speakers are lost", ok:true, why:"Russian stays compulsory, so critics worry that the other language is the one that loses."}]},
   {id:"e4u29-q33", lesson:"e4u29-l5", level:2, q:"Which statement about Russia’s “foreign agent” laws is accurate?", options:[
     {t:"They have applied only to spies who were convicted in court", why:"Nobody has to be convicted first. The list includes musicians and scientists."},
     {t:"They began with organizations and later reached single people", ok:true, why:"The first law came in 2012, and later laws covered more and more people."},
     {t:"They were approved by the European Court of Human Rights", why:"The European Court of Human Rights ruled against these laws in 2024."},
     {t:"They were written in 1938 and copied by the United States", why:"The US law is from 1938. Russia’s first one is from 2012."}]},
   {id:"e4u29-q34", lesson:"e4u29-l5", level:3, q:"Guriev and Treisman describe “informational autocrats”. Which step fits their idea best?", options:[
     {t:"Mass executions are shown on public squares", why:"Guriev and Treisman call that rule by terror, and they contrast it with the newer style."},
     {t:"The leader gives up control of the television channels", why:"Informational autocrats want to control information, so they wouldn’t give up the television channels."},
     {t:"A government buys the main TV channel and shows how well the leader works", ok:true, why:"An informational autocrat wants people to believe that the leader is competent, and television is a good way to do that."},
     {t:"All elections are canceled, and the leader says openly that he rules by force", why:"Informational autocrats usually keep elections and hide the force that they use."}]},
   {id:"e4u29-q35", lesson:"e4u29-l5", level:3, q:"Why did Frye and his colleagues warn in 2023 about their own method, the list experiment?", options:[
     {t:"A longer list can lower the answers by itself, even without fear", ok:true, why:"The longer list alone may cause a gap. So when researchers find one, they can’t be sure that people are hiding something."},
     {t:"Their first study had asked only members of the government", why:"The first study used samples of the population."},
     {t:"List experiments are illegal in most countries of the world", why:"List experiments are a normal research tool."},
     {t:"They had found that nobody in Russia ever tells the truth in surveys", why:"They didn’t find that. In 2015, most answers looked honest."}]},
   {id:"e4u29-q36", lesson:"e4u29-l6", level:1, q:"What does the Diyanet do?", options:[
     {t:"It runs the national elections", why:"An election board runs the elections."},
     {t:"It represents the Alevis in parliament", why:"The Diyanet doesn’t speak for the Alevis. Many of them complain that it serves only Sunni Islam."},
     {t:"It chooses trustees for cities whose mayors have been removed from office", why:"The interior ministry chooses these trustees."},
     {t:"It pays imams and looks after mosques for the state", ok:true, why:"The Diyanet is a state office, and it serves Sunni Islam."}]},
   {id:"e4u29-q37", lesson:"e4u29-l6", level:1, q:"What changed in Türkiye after the referendum of April 2017?", options:[
     {t:"Parliament was closed for good", why:"Parliament still exists, but it has less control over the government."},
     {t:"The office of prime minister ended, and the president leads the government", ok:true, why:"The new system took full effect in 2018."},
     {t:"The country became a kingdom again", why:"Türkiye is still a republic."},
     {t:"Voters lost the right to elect a president, who is now chosen by a group of judges", why:"Voters still elect the president directly."}]},
   {id:"e4u29-q38", lesson:"e4u29-l6", level:2, q:"Why did the AK Party’s end to headscarf bans please some citizens and worry others?", options:[
     {t:"Some saw equal access; others feared pressure on secular life", ok:true, why:"Both groups were talking about freedom, but each of them feared something different."},
     {t:"Some wanted higher taxes; others wanted lower ones", why:"The debate about headscarves had nothing to do with taxes."},
     {t:"Some wanted to join the EU; others wanted to leave NATO and start a new alliance", why:"People do argue about foreign policy, but that’s another debate."},
     {t:"Some had never heard of the bans", why:"Almost everybody knew about the bans, and people debated them for decades."}]},
   {id:"e4u29-q39", lesson:"e4u29-l6", level:2, q:"Which sentence about the Kurdish question is fair and accurate?", options:[
     {t:"It’s only a problem of terrorism", why:"There was a long war, but the question is also about language, equality and local power."},
     {t:"It ended on the day when the PKK announced that it would dissolve, in May 2025", why:"The end of the PKK would settle only the question of weapons. People are still debating rights and justice."},
     {t:"It’s about language, equality and local power, and it included a long war", ok:true, why:"The sentence doesn’t treat all Kurds as if they were part of the armed group."},
     {t:"It’s about a religion that the state has banned", why:"Most Kurds are Muslims, like most citizens of Türkiye."}]},
   {id:"e4u29-q40", lesson:"e4u29-l6", level:2, q:"In 2022, the government opened an office for *cemevis* in the Ministry of Culture. Why did several Alevi groups protest against it?", options:[
     {t:"They wanted to be recognized as a faith, not as culture", ok:true, why:"An office in the Ministry of Culture treats their faith as culture, so even the ministry’s name was part of the problem."},
     {t:"They wanted the Ministry of Defense to be responsible", why:"Nobody asked for the Ministry of Defense."},
     {t:"They had asked the state to close all *cemevis*", why:"The Alevi groups want the state to recognize *cemevis*, not close them."},
     {t:"They said that Alevis no longer exist as a group in modern Türkiye", why:"The Alevi groups speak for a community that’s very much alive."}]},
   {id:"e4u29-q41", lesson:"e4u29-l6", level:3, q:"Esen and Gümüşçü called Türkiye a case of competitive authoritarianism in 2016. In 2024, the opposition won the local elections. Does this prove them wrong?", options:[
     {t:"Yes: in such a regime, the opposition can never win anything", why:"The word “competitive” means that the opposition can win."},
     {t:"No: the opposition didn’t really win", why:"The opposition did win. The CHP came first across the country."},
     {t:"Yes: political science articles are valid for only five years", why:"An argument isn’t wrong just because it’s a few years old."},
     {t:"No: the idea is that elections are real but the field is unfair", ok:true, why:"The opposition can win a real election even when the conditions are unfair. What happens after such a win is also evidence."}]},
   {id:"e4u29-q42", lesson:"e4u29-l6", level:3, q:"A reporter in Türkiye writes, “The mayor was convicted, so the case was fair.” What is wrong with the reasoning?", options:[
     {t:"Nothing: courts are fair by definition", why:"We can’t take this for granted. People disagree about whether the courts are independent."},
     {t:"A conviction shows the result, not whether the court was independent", ok:true, why:"To judge whether the court was independent, you’d have to look at the evidence, the process and the judges."},
     {t:"Mayors can’t be convicted in Türkiye", why:"Mayors can be convicted in Türkiye. The question is whether the court worked fairly."},
     {t:"Only a referendum of all citizens could ever decide whether a case was fair", why:"Legal standards tell us whether a case was fair. A vote can’t decide that."}]},
   {id:"e4u29-q43", lesson:"e4u29-l7", level:1, q:"What does the Montreux Convention of 1936 regulate?", options:[
     {t:"Who may pass the Turkish Straits, and under which conditions", ok:true, why:"The treaty has different rules for merchant ships and warships."},
     {t:"The border between Greece and Türkiye on land and in the Aegean Sea", why:"Other treaties deal with this border, and parts of it are disputed."},
     {t:"The return of Syrian refugees to their homes", why:"The treaty is from 1936, so it’s much older than this problem, and it’s about ships."},
     {t:"Türkiye’s membership in NATO", why:"NATO didn’t exist in 1936. It was founded in 1949."}]},
   {id:"e4u29-q44", lesson:"e4u29-l7", level:1, q:"Which event of 2019 led to Türkiye’s removal from the F-35 program?", options:[
     {t:"It closed the Straits to Russian and Ukrainian warships", why:"Türkiye closed the Straits to these warships in 2022."},
     {t:"It stopped the membership talks with the EU", why:"The EU did say that the talks were at a standstill, but that had nothing to do with the planes."},
     {t:"It received S-400 missiles from Russia", ok:true, why:"The US said that the Russian missiles could put the plane’s secrets at risk."},
     {t:"It accepted Sweden into NATO", why:"Türkiye accepted Sweden into NATO in January 2024."}]},
   {id:"e4u29-q45", lesson:"e4u29-l7", level:2, q:"A war begins between two Black Sea states. Türkiye isn’t in it. A warship of one of them is in the Atlantic, and its base is in the Black Sea. Under the Montreux Convention, may it pass the Turkish Straits?", options:[
     {t:"No, because all warships are stopped in any war", why:"Article 19 has an exception, so not every warship is stopped."},
     {t:"Yes, because it’s returning to its base", ok:true, why:"Article 19 allows a warship to pass if it’s returning to its base."},
     {t:"Only if NATO’s members all agree in a vote", why:"NATO doesn’t decide anything under this treaty."},
     {t:"Yes, but only if it carries grain", why:"The ship is a warship, so its cargo doesn’t matter."}]},
   {id:"e4u29-q46", lesson:"e4u29-l7", level:2, q:"In April 2004, Cypriots voted on a UN plan to reunite the island. What happened?", options:[
     {t:"Both sides said no, so Cyprus couldn’t join the EU", why:"The north said yes, and Cyprus joined the EU a week later."},
     {t:"Both sides said yes, but Greece and Türkiye stopped the plan", why:"The plan failed because the south rejected it."},
     {t:"The south said yes and the north said no", why:"It was the other way around."},
     {t:"The north said yes, and the south said no", ok:true, why:"In the north, 65% voted for the plan. In the south, 76% voted against it."}]},
   {id:"e4u29-q47", lesson:"e4u29-l7", level:2, q:"What does the EU–Türkiye customs union of 1996 explain best?", options:[
     {t:"Why Turkish-made cars and machines are common in EU shops", ok:true, why:"In the customs union, industrial goods cross the border without customs duties."},
     {t:"Why Turkish citizens can move to any EU country without a visa or a job", why:"The customs union is about goods. It doesn’t give people the right to move."},
     {t:"Why Türkiye uses the euro", why:"Türkiye uses the lira."},
     {t:"Why Türkiye votes in the EU’s Council", why:"Only EU members can vote in the Council."}]},
   {id:"e4u29-q48", lesson:"e4u29-l7", level:3, q:"A state works with two rival powers. It buys energy from one and gets security from the other. Which question would Kutlay and Öniş ask first?", options:[
     {t:"Which of the two powers has the longer history?", why:"Kutlay and Öniş aren’t mainly interested in history."},
     {t:"How many ships does the state own?", why:"The number of ships doesn’t tell you how much the state depends on others."},
     {t:"Has freedom from one partner become dependence on the other?", ok:true, why:"A state may think that it has become more independent, when it only depends on somebody new."},
     {t:"Why doesn’t the state end all trade with both powers at once?", why:"Kutlay and Öniş don’t suggest ending all trade."}]},
   {id:"e4u29-q49", lesson:"e4u29-l7", level:3, q:"In February 2022, Türkiye asked all states, even those not at war, to send no warships through the Straits. Why did lawyers discuss this?", options:[
     {t:"The treaty has no rules at all for wartime", why:"Articles 19 to 21 are about wartime."},
     {t:"Article 19 stops only the states at war, so the wider request goes further", ok:true, why:"Türkiye also asked states that weren’t in the war, and Article 19 doesn’t cover them. Officials said that the request helped to keep the sea calm."},
     {t:"Türkiye had left the treaty a week earlier", why:"Türkiye has never left the treaty."},
     {t:"Only the United States may close the Straits, because it wrote the treaty", why:"The United States isn’t a party to the treaty, so it can’t close the Straits."}]}
  ]
});
