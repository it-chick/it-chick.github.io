/* International Studies · Unit 27 (file e4u28) · Europe Today */
ICA.addUnit({
  id:"e4u28", track:"e4", n:27, title:"Europe Today", icon:"🏛️",
  blurb:"Europe since about 2004, through its institutions and the people who use them. The unit starts with a simple question that has no simple answer: where does Europe end? Then it follows one law from an idea to a phone shop, and three countries that joined, waited or left. It looks at one currency shared by many budgets, at welfare states with fewer children and more pensioners, and at the parties that have grown there. It ends with security after Russia’s full-scale invasion of Ukraine. Facts are dated as of December 2026.",
  goals:[
    "Tell Europe’s main memberships apart, and explain why “Europe” has no single edge",
    "Follow an EU law from proposal to daily life, and weigh the debate about how democratic the process is",
    "Explain how countries join the EU, why some wait for decades, and what leaving involved",
    "Explain what sharing a currency without sharing a large budget means for governments and households",
    "Compare European welfare states, and weigh the main explanations for new parties",
    "Compare neutrality, non-alignment and alliance, and read the two main defense promises in Europe"
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"e4u28-l1",
  read: [{book:"hgeog", where:"Chapter 1, section 1.5 “How Do I Describe Where I Am?”", note:"See “Regions”. The examples are from the United States, but the point is the same: people draw regions, and they disagree about the edges."}], title:"Where does Europe end?", minutes:60,
   hook:{q:"With which country does France share its longest land border?", options:["Spain","Belgium","Germany","Brazil"], answer:3, reveal:"**Brazil.** French Guiana, on the northeast coast of South America, is a part of France, and its border with Brazil is more than 730 km long. No other land border of France is longer. People there use the euro and vote in elections to the European Parliament. So the European Union reaches the Amazon rainforest. This lesson asks where Europe ends, and who decides."},
   goals:[
     "Explain why the line between Europe and Asia is a convention and not a fact of nature",
     "Tell the Council of Europe, the EU, Schengen and the euro area apart",
     "Compare two countries’ applications of 1987 and the answers they got",
     "Say what names such as “Eastern Europe” and “Central Europe” do, and choose careful words"
   ],
   learn:[
    {h:"A map in your wallet", body:[
      {lead:"Take out a euro banknote and turn it over. Next to the bridge there is a small map of Europe."},
      "The map has to stop somewhere, and the designers had to choose. In the east it runs off the paper inside Russia. It leaves out very small islands, because the printing presses can’t show them well. But near the edge there are tiny boxes. They show the Canary Islands, off the coast of Africa, and some overseas parts of France.",
      "The boxes are there because the euro is used in those places too. It’s the money of Cayenne, in French Guiana, as much as of Paris. French Guiana is one of the EU’s nine **[[eura-outermost-region|outermost regions]]**: places far from the continent that belong to a member state and to the EU. The others include the Azores (Portugal), the Canary Islands (Spain) and Réunion (France), in the Indian Ocean.",
      "Other places close to Europe’s story made the opposite choice. Greenland belongs to the Kingdom of Denmark, but its voters chose to leave the European Community, and it left in 1985. One map can’t answer this lesson’s question."
    ]},
    {h:"The line that moved east", body:[
      "Europe and Asia are one piece of land. No sea divides them in the north, so people had to choose a line.",
      "Ancient Greek geographers used the river Tanais, today’s Don. For many centuries, most European mapmakers copied them. In the 1700s the line moved to the Ural Mountains. Two names are linked with the change: Philip Johan von Strahlenberg, a Swedish officer who knew Siberia, and the Russian scholar and official Vasily Tatishchev.",
      "The geographer Mark Bassin (1991) explained why the new line was useful. Peter the Great had turned Russia toward European models and called his state an empire. European empires had a homeland and colonies. The Urals gave Russia both: a “European” center and an “Asian” Siberia.",
      "South of the Urals the line is still not settled. Some atlases put the Caucasus in Europe, others in Asia, and others draw the line along the mountain tops. The United Nations sorts countries for its statistics in yet another way. It counts all of Russia, as far as the Pacific, in Eastern Europe, and puts Cyprus in Western Asia. The UN says that these groups are only for statistical convenience.",
      {key:"The Urals are a fact. “Europe ends at the Urals” is a convention, and it’s about three hundred years old."},
      "Regions as [[mental-map|mental maps]] come up again in *South Asia, the Pacific islands and the Indo-Pacific* (Unit 26). Here we follow what happens when a mental map becomes a rule about who may join."
    ]},
    {h:"Four memberships, four different edges", body:[
      "Today the practical question is often not “Is it in Europe?” but “In which Europe?”",
      {fig:'<svg viewBox="0 0 340 372"><rect class="d-panel" x="6" y="6" width="328" height="360" rx="12" stroke-width="2"/><text x="18" y="30">Council of Europe: 46 members</text><text class="s" x="18" y="48">15 are only here: Türkiye, Ukraine,</text><text class="s" x="18" y="64">the UK, Serbia, Georgia, Armenia…</text><rect class="d-lup" x="20" y="80" width="226" height="236" rx="12" stroke-width="2"/><text x="32" y="102">EU: 27</text><rect class="d-sage" x="84" y="116" width="238" height="188" rx="12" stroke-width="2"/><text x="96" y="138">Schengen: 29</text><rect class="d-gold" x="32" y="176" width="184" height="114" rx="12" stroke-width="2"/><text x="96" y="200">Euro area: 21</text><text class="s" x="38" y="226">Ireland</text><text class="s" x="38" y="242">Cyprus</text><text class="s" x="96" y="226">France, Greece,</text><text class="s" x="96" y="242">Bulgaria and</text><text class="s" x="96" y="258">16 others</text><text class="s" x="96" y="160">Poland, Sweden</text><text class="s" x="252" y="204">Norway</text><text class="s" x="252" y="222">Iceland</text><text class="s" x="252" y="240">Switzerland</text><text class="s" x="252" y="258">Liechten-</text><text class="s" x="252" y="274">stein</text><text class="s" x="18" y="338">Schengen reaches outside the EU, and the euro</text><text class="s" x="18" y="354">reaches two EU members outside Schengen.</text></svg>', alt:"Four overlapping boxes. The largest is the Council of Europe with 46 members; 15 of them are in none of the other groups, such as Türkiye, Ukraine and the UK. Inside it is the EU with 27 members. The Schengen box, 29 members, overlaps the EU and also reaches outside it to Norway, Iceland, Switzerland and Liechtenstein. The euro area, 21 members, is inside the EU; Ireland and Cyprus are in it but not in Schengen.", cap:"Overlapping memberships, December 2026. The EU and its members are described in {{regional-organizations}}; border-free travel is in *Free movement between countries* (Unit 21)."},
      "The largest circle is the least known. The **[[eura-council-of-europe|Council of Europe]]** was founded in 1949, after the Second World War. It looks after human rights, democracy and the rule of law, and its [[european-court-of-human-rights|European Court of Human Rights]] can judge complaints from ordinary people. It isn’t an EU body, although both use the same flag of twelve gold stars. It shouldn’t be confused with the *European Council*, the meeting of EU leaders.",
      "Russia joined it in 1996. On March 16, 2022, three weeks after Russia’s full-scale invasion of Ukraine, the other members expelled it. Belarus has never been a member. Kosovo applied in 2022 and was still waiting in December 2026; more than 100 states recognize it as a country, but Serbia, Russia and five EU members do not.",
      {table:[
        ["Country","EU","Council of Europe","Schengen"],
        ["Norway","No","Yes","Yes"],
        ["Ireland","Yes","Yes","No"],
        ["Switzerland","No","Yes","Yes"],
        ["Türkiye","No (candidate)","Yes","No"],
        ["Georgia","No (candidate)","Yes, since 1999","No"],
        ["Kazakhstan","No","No","No"]
      ]},
      "A newer circle is wider still. Leaders from more than 40 countries first met as the **[[eura-european-political-community|European Political Community]]** in Prague in October 2022. It has no treaty and no staff. It is a place to talk, and Türkiye and the United Kingdom take part."
    ]},
    {h:"1987: two applications, two answers", body:[
      "The EU’s own treaty uses the word without explaining it. Article 49 says that “any European State” that respects the Union’s values may apply. It doesn’t say what “European” means. So let’s look at how the word has been used.",
      {ol:[
        "**April 1987.** Türkiye applied to join the European Communities, as the EU then was. It had been linked to them by an agreement of 1963.",
        "**July 1987.** Morocco applied too. At the narrowest point, only about 14 km of sea separates Morocco from Spain.",
        "**Soon after.** The ministers of the member states decided that Morocco’s application shouldn’t go any further. The reason usually given is that it wasn’t a European state.",
        "**1989.** The Commission gave its opinion on Türkiye. It said that talks shouldn’t start before 1993, for economic and political reasons. But it confirmed that Türkiye could become a member one day."
      ]},
      "Türkiye became a candidate in 1999 and began talks in 2005. By December 2026 those talks had stood still for years. People disagree about why. Turkish governments have often said that the EU applied a double standard, partly because most Turks are Muslims. EU institutions point to the courts, human rights and the dispute over Cyprus. *Türkiye: a republic and its arguments* (Unit 28) looks inside the country.",
      "The Council of Europe faced the same question. In 1994 its Parliamentary Assembly wrote that Armenia, Azerbaijan and Georgia could apply “in view of their cultural links with Europe”, if they said clearly that they wished to be part of Europe. Here a country’s own wish was part of the answer. All three joined, in 1999 and 2001.",
      {key:"Nobody measured a map in these cases. Geography opened or closed a door, and politics decided who came through it."}
    ]},
    {h:"Names that others give, and names that people choose", body:[
      "The words for parts of Europe have histories too.",
      "In *Inventing Eastern Europe* (1994), the historian Larry Wolff argued that “Eastern Europe” as one half of the continent was an idea of the 1700s. Travelers and writers from Paris and London described a less “civilized” east, and so made their own west look better. In *Imagining the Balkans* (1997), the Bulgarian-born historian Maria Todorova studied a similar story about the southeast. She showed how “Balkan” became an insult in Western writing. She also argued that the Balkans were not treated as Europe’s opposite, as the Orient was, but as its incomplete self.",
      "People in the region have answered with names of their own. In an essay of 1983, the Czech writer Milan Kundera wrote that Prague, Warsaw and Budapest belonged to the culture of the West and had been taken from it by Soviet power. He called these places **[[eura-central-europe|Central Europe]]**. The name spread, because it let people describe themselves. It also drew criticism: if *we* are Central, who is left in the East? Some Ukrainian and Balkan writers felt that the Czechs and Poles had gotten in and closed the door on everyone else.",
      {ex:"**A sentence from a travel site:** “Prague is one of the prettiest cities in Eastern Europe.”\n\n**What it does.** It uses a Cold War label for a city that is farther west than Vienna. Many Czechs would call the country Central European.\n\n**Three careful choices.** (1) Name the country: “in Czechia”. (2) Use the name that the people there use most: “in Central Europe”. (3) Keep “Eastern Europe” if you need it, and say what you mean: “the former communist states of Eastern Europe”.\n\n**Common mistake:** thinking that one of the names is the neutral, scientific one. Each has a history, so say which you use and why.", label:"Example: choosing a name for a region"}
    ]},
    {h:"A long flight to a football match", body:[
      "Sport draws the line in its own way. Kazakhstan’s football federation left the Asian confederation in 2001 and joined UEFA, the European one, in 2002. Its main argument was that a part of the country is in Europe. In September 2025, Kairat, a club from Almaty, played Real Madrid at home in the Champions League. Real Madrid flew more than 6,000 km to a “European” match, in a city not far from China.",
      "Israel is a member of UEFA too, although maps put it in Asia. A border can follow a river, a treaty or a match calendar.",
      {h:"Your turn"},
      "Read each statement and write in your notes which “Europe” it is about: the Council of Europe, the EU, Schengen, the euro area or UEFA.",
      {ol:[
        "A shopkeeper in Dublin counts the same coins as a shopkeeper in Athens.",
        "A woman in Tbilisi (Georgia) takes her case to the European Court of Human Rights.",
        "A driver from Norway enters Sweden without showing a passport.",
        "Voters in French Guiana choose members of the European Parliament.",
        "Football fans in Baku (Azerbaijan) buy tickets for a European qualifying match."
      ]}
    ]},
    {h:"Check Your turn", body:[
      {ol:[
        "**The euro area.** Ireland and Greece both use the euro. The EU has members with other money, such as Sweden, so “the EU” is less exact.",
        "**The Council of Europe.** Georgia isn’t in the EU, but the Court belongs to the Council of Europe.",
        "**Schengen.** Norway isn’t an EU member, but it is in Schengen.",
        "**The EU.** French Guiana is part of France and of the EU. It isn’t in the Schengen area.",
        "**UEFA.** Azerbaijan’s teams play in European competitions."
      ]},
      "How do people feel about it? The EU’s own survey, the Eurobarometer, regularly asks people if they feel they are citizens of the EU. Most say yes. But it asks mainly people inside the EU, so it can’t tell us what a student in Tbilisi or Belgrade would say."
    ]},
    {h:"Where you’ll see this", body:[
      {table:[
        ["Where","What to notice"],
        ["Drop-down menus on websites","“Europe” may mean the EU, a shipping zone or a time zone. Look at which countries are in the list."],
        ["News about “Europe”","A sentence such as “Europe has decided” usually means EU governments. Ask which body, and how many countries."],
        ["Charts with a “Europe” average","Check the note under the chart: EU-27, euro area, or all of Europe, with or without Russia."]
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[
        ["Misconception","Closer to the truth"],
        ["The European Court of Human Rights is an EU court.","It belongs to the Council of Europe. The EU’s own court is the Court of Justice, in Luxembourg."],
        ["Nature separates Europe from Asia.","People chose the line. It moved from the Don to the Urals in the 1700s."],
        ["If a country isn’t in the EU, it has no say in Europe.","Norway, Switzerland, Türkiye and Ukraine take part in many European bodies."]
      ]}
    ]},
    {h:"Key terms", body:[
      {terms:["eura-outermost-region","eura-council-of-europe","eura-european-political-community","eura-central-europe","european-union","schengen-area"]}
    ]}
   ],
   try:[
    {id:"e4u28-l1-x1", after:1, type:"mcq", q:"According to Mark Bassin, why did it suit Russia’s government in the 1700s to treat the Urals as the edge of Europe?", options:[
      {t:"They were the highest mountains in the world known at that time", why:"The Urals aren’t high, and nobody argued that they were."},
      {t:"They gave the empire a European center and an Asian Siberia, like other empires’ homelands and colonies", why:"With this line, Russia could be seen as a European empire. It had a homeland in Europe and a colony in Asia.", ok:true},
      {t:"Greek geographers had already put the border there, and Russian scholars wanted to respect that older tradition", why:"The Greeks drew the border at the river Tanais (the Don), far to the west of the Urals."},
      {t:"A treaty with Sweden fixed the border of Europe there", why:"No treaty fixed this border. Scholars proposed the line, and mapmakers copied it."}
    ]},
    {id:"e4u28-l1-x2", after:2, type:"sort", q:"Sort these countries by membership, as of December 2026.", buckets:["In the EU and in Schengen","In the EU, not in Schengen","In Schengen, not in the EU","In neither, but in the Council of Europe"], items:[
      {t:"Portugal", b:0, why:"Portugal is in both, and it uses the euro too."},
      {t:"Bulgaria", b:0, why:"Bulgaria joined the EU in 2007 and became a full Schengen member in January 2025."},
      {t:"Ireland", b:1, why:"Ireland is in the EU, but it kept its own border checks."},
      {t:"Cyprus", b:1, why:"Cyprus is in the EU, but in December 2026 the member states hadn’t yet decided on its entry to Schengen."},
      {t:"Iceland", b:2, why:"Iceland takes part in Schengen without being in the EU."},
      {t:"Switzerland", b:2, why:"Switzerland isn’t in the EU. It joined Schengen by its own agreement."},
      {t:"Serbia", b:3, why:"Serbia is a candidate for the EU and a member of the Council of Europe."},
      {t:"United Kingdom", b:3, why:"The UK left the EU in 2020 and was never in Schengen. It was one of the founders of the Council of Europe."}
    ]},
    {id:"e4u28-l1-x3", after:2, type:"number", q:"The Council of Europe has 46 members. All 27 EU states and all 4 non-EU Schengen states are among them. How many members are in neither the EU nor Schengen?", answer:15, tol:0, unit:"members", why:"46 − 27 − 4 = **15**. They include Türkiye, Ukraine, the United Kingdom, Serbia, Moldova, Georgia, Armenia and Azerbaijan.", wrongs:[
      {v:19, tol:0, why:"You subtracted only the 27 EU states. Norway, Iceland, Switzerland and Liechtenstein are in Schengen, so take away 4 more."},
      {v:17, tol:0, why:"You subtracted all 29 Schengen states. But then Ireland and Cyprus are still in your number, and they’re in the EU."}
    ], hint2:"Start with 46. Take away every EU state, then every Schengen state that isn’t in the EU."},
    {id:"e4u28-l1-x4", after:3, type:"order", q:"Put these steps in order, from the earliest to the latest.", items:[
      {t:"The Council of Europe is founded", why:"The Council of Europe was founded in 1949, so it’s the oldest step here."},
      {t:"Türkiye signs an agreement that links it to the European Communities", why:"Türkiye signed this agreement in 1963."},
      {t:"Greenland leaves the European Community after its voters choose to go", why:"Greenland left in 1985, after its voters had chosen to go."},
      {t:"Morocco applies to join the European Communities", why:"Morocco applied in July 1987. Türkiye had applied in April of the same year."},
      {t:"The Council of Europe’s Assembly says Armenia, Azerbaijan and Georgia can apply", why:"The Assembly said this in 1994. The three countries joined in 1999 and 2001."},
      {t:"The Council of Europe expels Russia", why:"Russia was expelled on March 16, 2022."}
    ]},
    {id:"e4u28-l1-x5", after:4, type:"match", q:"Match each writer to the argument.", pairs:[
      ["Mark Bassin","The Ural line helped Russia to see itself as a European empire","Bassin’s article of 1991 is about how this border was made."],
      ["Larry Wolff","“Eastern Europe” was largely an idea of Western writers in the 1700s","Wolff wrote the book *Inventing Eastern Europe* (1994)."],
      ["Maria Todorova","The Balkans were pictured as Europe’s incomplete self","Todorova wrote the book *Imagining the Balkans* (1997)."],
      ["Milan Kundera","Prague and Warsaw belonged to the culture of the West","Kundera’s essay of 1983 made the name “Central Europe” popular again."]
    ]},
    {id:"e4u28-l1-x6", after:6, type:"spot", q:"Read this short text for a student website. Tap the parts that are wrong.", ask:"is wrong", parts:[
      {t:"The Council of Europe has 46 members.", flag:false, why:"The number is right, as of December 2026."},
      " ",
      {t:"It is one of the main institutions of the EU.", flag:true, why:"The Council of Europe is a separate organization. It’s easy to confuse it with the *European Council*, where the EU’s leaders meet."},
      " ",
      {t:"Its court can hear a complaint from a person in Armenia.", flag:false, why:"People in Armenia can go to this court, because their country has been a member since 2001."},
      " ",
      {t:"Russia left it in 1991, when the Soviet Union ended.", flag:true, why:"Russia only joined in 1996. It was expelled in March 2022."},
      " ",
      {t:"The EU and the Council of Europe use the same flag.", flag:false, why:"They do share the flag. The Council of Europe used it first."}
    ]},
    {id:"e4u28-l1-x7", after:7, type:"explain", q:"A friend asks: “So, is Georgia in Europe or not?” Write a helpful answer that doesn’t just say yes or no.", size:"4–6 sentences", hint:"Which Europe? Who decided? What do Georgians’ own choices tell you?", model:"It depends on which Europe you mean. Atlases disagree, because the line between Europe and Asia in the Caucasus is a convention, and the UN’s statistics put Georgia in Western Asia. In politics, Georgia has been a member of the Council of Europe since 1999, so its citizens can use the European Court of Human Rights. It’s a candidate for the EU, but it isn’t a member, and it isn’t in Schengen. In 1994 the Council of Europe’s assembly said that the Caucasus countries could apply if they wished to be part of Europe, so their own choice mattered. I’d ask what the question is for: a map, a visa or a football ticket.", points:["Asks or explains which “Europe” is meant","Says that the map line is a convention","Gives at least two correct memberships","Mentions that a country’s own choice played a part"]}
   ],
   apply:{
    intro:"Both tasks use public pages. You don’t need to give any personal information.",
    tasks:[
     {t:"Find the hidden Europe in a list", how:[
       "Open a website that asks you to choose a country or a region: a shop, an airline or a statistics site.",
       "Find its list for “Europe”. Check four cases: Türkiye, Cyprus, Georgia and the United Kingdom.",
       "Write which of them are in the list, and what the site’s idea of Europe seems to be."
     ], write:"Site… in the list… not in the list… its Europe seems to mean…"},
     {t:"Rewrite one sentence", how:[
       "Find a headline or a sentence in a recent article that uses “Europe”, “Eastern Europe” or “the Balkans”.",
       "Decide which countries or which body it means.",
       "Rewrite it so that a reader could check it."
     ], write:"Original… it means… my version…"}
    ],
    proof:"Notes on one website’s “Europe” with four test cases. One sentence rewritten so that it can be checked."
   },
   sources:[
    {t:"European Central Bank, The design elements of the euro banknotes", url:"https://www.ecb.europa.eu/euro/banknotes/current/design/html/index.en.html"},
    {t:"European Parliament, Fact sheet: Outermost regions", url:"https://www.europarl.europa.eu/factsheets/en/sheet/100/outermost-regions-ors-"},
    {t:"Bassin, M. (2017), Eurasia, in European Regions and Boundaries (Berghahn; open access)", url:"https://mail.berghahnbooks.com/downloads/OpenAccess/MishkovaEuropean/MishkovaEuropean_10.pdf"},
    {t:"Bassin, M. (1991), Russia between Europe and Asia: The Ideological Construction of Geographical Space, Slavic Review 50(1): 1–17", url:"https://www.cambridge.org/core/journals/slavic-review/article/russia-between-europe-and-asia-the-ideological-construction-of-geographical-space/996348C69B46B1B5694E0D67DE2427EB"},
    {t:"Council of Europe, Member states (46)", url:"https://www.coe.int/en/web/portal/members-states"},
    {t:"Council of Europe, Parliamentary Assembly (1994), Recommendation 1247: Enlargement of the Council of Europe", url:"https://assembly.coe.int/nw/xml/XRef/Xref-XML2HTML-en.asp?fileid=15281&lang=en"},
    {t:"Todorova, M. (1994), The Balkans: From Discovery to Invention, Slavic Review 53(2): 453–482", url:"https://doi.org/10.2307/2501301"},
    {t:"United Nations Statistics Division, Standard country or area codes for statistical use (M49)", url:"https://unstats.un.org/unsd/methodology/m49/"},
    {t:"French Senate (2023), Report no. 846 on France in South America: the border with Brazil (in French)", url:"https://www.senat.fr/rap/r22-846/r22-84621.html"}
   ]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"e4u28-l2",
  read: [{book:"ospol", where:"Chapter 15, section 15.4 “How Do Regional IGOs Contribute to Global Governance?”", note:"See the part on the European Union, from 2022. One slip: the United Kingdom joined in 1973, so it wasn’t a founding member."}], title:"One law, from an idea to your phone", minutes:65,
   hook:{q:"In 2009, phone makers promised the EU that they would move to one kind of charger by themselves. How long did it take from that promise until one plug was required by law on new phones?", options:["About 2 years","About 5 years","About 10 years","About 15 years"], answer:3, reveal:"**About 15 years.** The voluntary promise came in 2009. The rule for new phones began on December 28, 2024. The formal law-making itself took only fourteen months. Most of the time went on hoping that companies would agree without a law. This lesson follows that one law from the drawer full of old cables to the shop."},
   goals:[
     "Follow an EU law through its main steps and say who acts at each one",
     "Explain the difference between a directive and a regulation, and read a law’s name",
     "Name four ways in which a citizen can take part",
     "Present both sides of the “democratic deficit” debate fairly"
   ],
   learn:[
    {h:"The drawer full of chargers", body:[
      {lead:"Many homes have a drawer full of old chargers. In 2009, more than thirty types were sold for mobile phones in Europe."},
      "That year, the big phone makers signed a voluntary agreement with the European Commission. By the end of the 2010s, three types were left. That was progress, but three isn’t one. People still bought a new cable when they changed brands, and still threw the old one away.",
      "In January 2020 the European Parliament lost patience. By 582 votes to 40 it asked the Commission for a real law. The Commission counted the costs. It estimated that thrown-away and unused chargers made about 11,000 tonnes of electronic waste a year.",
      "So this small object can show us the whole machine. Who may start a law? Who can change it? And who can stop it?"
    ]},
    {h:"The journey, step by step", body:[
      "The EU’s main institutions are introduced in {{regional-organizations}}. Here is what they did with one law.",
      {fig:'<svg viewBox="0 0 340 500"><defs><marker id="e4u28-l2-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-gold" x="40" y="8" width="260" height="52" rx="10" stroke-width="2"/><text x="170" y="30" text-anchor="middle">Commission proposes</text><text class="s" x="170" y="48" text-anchor="middle">September 23, 2021</text><path class="d-ink" d="M110,60 V88" stroke-width="2" marker-end="url(#e4u28-l2-a)"/><path class="d-ink" d="M230,60 V88" stroke-width="2" marker-end="url(#e4u28-l2-a)"/><rect class="d-lup" x="10" y="92" width="152" height="86" rx="10" stroke-width="2"/><text x="86" y="114" text-anchor="middle">Parliament</text><text class="s" x="86" y="134" text-anchor="middle">a committee edits,</text><text class="s" x="86" y="150" text-anchor="middle">then votes</text><text class="s" x="86" y="168" text-anchor="middle">April 2022</text><rect class="d-sage" x="178" y="92" width="152" height="86" rx="10" stroke-width="2"/><text x="254" y="114" text-anchor="middle">Council</text><text class="s" x="254" y="134" text-anchor="middle">27 governments</text><text class="s" x="254" y="150" text-anchor="middle">agree a position</text><text class="s" x="254" y="168" text-anchor="middle">January 2022</text><path class="d-ink" d="M86,178 V206" stroke-width="2" marker-end="url(#e4u28-l2-a)"/><path class="d-ink" d="M254,178 V206" stroke-width="2" marker-end="url(#e4u28-l2-a)"/><rect class="d-rose" x="40" y="210" width="260" height="52" rx="10" stroke-width="2"/><text x="170" y="232" text-anchor="middle">Trilogue: one shared text</text><text class="s" x="170" y="250" text-anchor="middle">deal on June 7, 2022</text><path class="d-ink" d="M170,262 V290" stroke-width="2" marker-end="url(#e4u28-l2-a)"/><rect class="d-panel" x="40" y="294" width="260" height="52" rx="10" stroke-width="2"/><text x="170" y="316" text-anchor="middle">Both vote again</text><text class="s" x="170" y="334" text-anchor="middle">October 4 and 24, 2022</text><path class="d-ink" d="M170,346 V374" stroke-width="2" marker-end="url(#e4u28-l2-a)"/><rect class="d-panel" x="40" y="378" width="260" height="52" rx="10" stroke-width="2"/><text x="170" y="400" text-anchor="middle">27 countries change their laws</text><text class="s" x="170" y="418" text-anchor="middle">by December 28, 2023</text><path class="d-ink" d="M170,430 V446" stroke-width="2" marker-end="url(#e4u28-l2-a)"/><rect class="d-gold" x="40" y="450" width="260" height="42" rx="10" stroke-width="2"/><text class="s" x="170" y="468" text-anchor="middle">In the shops: December 28, 2024</text><text class="s" x="170" y="484" text-anchor="middle">Laptops: April 28, 2026</text></svg>', alt:"A flow from top to bottom. The Commission proposes on September 23, 2021. Two arrows lead to the Parliament, where a committee edits and then votes in April 2022, and to the Council, where 27 governments agree a position in January 2022. Both lead to the trilogue, which reaches a deal on June 7, 2022. Both institutions vote again on October 4 and 24, 2022. The 27 countries change their laws by December 28, 2023. The rule applies in shops from December 28, 2024, and to laptops from April 28, 2026.", cap:"The path of the common charger law. The same steps, called the ordinary legislative procedure, are used for most EU laws."},
      {ol:[
        "**The Commission proposes.** It asked for comments, wrote an assessment of the effects and chose USB-C. National parliaments then had eight weeks to say if a rule at EU level went too far. This check protects [[subsidiarity]].",
        "**The Parliament edits.** One member leads the work on each law. Here it was Alex Agius Saliba, a Labour member from Malta, one of the EU’s smallest countries. The Parliament added more products, such as laptops and e-readers.",
        "**The Council edits.** Ministers from the member states agree on their own version.",
        "**They bargain.** Small teams from the three institutions meet in a **[[eura-trilogue|trilogue]]** and look for one text. This took place mostly behind closed doors.",
        "**Both vote.** The Parliament passed the final text by 602 votes to 13, with 8 abstentions. Then the Council approved it."
      ]},
      "If either the Parliament or the Council had said no, there would be no law. The rule for majorities in the Council is in *Regionalism compared* (Unit 9)."
    ]},
    {h:"How to read a law’s name", body:[
      "EU laws have long names, but the names follow a pattern. Two kinds matter most.",
      {table:[
        ["","Directive","Regulation"],
        ["What it does","Sets a goal that every member state must reach","Works directly, with the same words in every member state"],
        ["What happens next","Each parliament or government changes its own law","No national copy is needed"],
        ["Good for","Areas where national systems differ","Areas where one identical rule matters"],
        ["Example","The common charger","The [[gdpr|GDPR]]"]
      ]},
      {ex:"**Directive (EU) 2022/2380 of the European Parliament and of the Council**\n\n1. **Directive:** each country had to put it into its own law.\n2. **2022/2380:** the year comes first, then a number.\n3. **of the European Parliament and of the Council:** both institutions passed it. If only the Commission is named, it’s usually a detailed rule made under an older law.\n4. **What it changes:** the full title adds that it amends Directive 2014/53/EU, on radio equipment. So this famous law is an edit to an older one.\n\n**Common mistake:** saying that a directive “is only advice”. A directive is binding. Countries choose *how* to reach the goal, not *whether* to.", label:"Example: decoding the charger law"},
      "Every EU law is published in 24 official languages, from Bulgarian to Swedish, and each version is equally valid. In the Parliament, interpreters in glass booths turn one speech into the others while the speaker is still talking. A Maltese nurse and a Finnish farmer can both read the law that applies to them in their own language."
    ]},
    {h:"Not everyone was happy", body:[
      "Apple, whose phones used another plug, argued that one required plug would slow down invention. It also said that a sudden change would turn working cables into waste. Consumer groups answered that people had waited long enough. The lawmakers wrote in a way to update the rule, so that a better plug can replace USB-C later.",
      "In 2023, more than a year before the deadline, Apple changed its new iPhones to USB-C. It didn’t do this only for Europe. This is an example of how EU rules can spread outside the EU, a pattern described in *Governing technology* (Unit 13).",
      "Did the law cut waste? Buyers can now choose a phone without a charger in the box. But the old cables had to go somewhere, and by December 2026 there was still little independent research on the total effect. A careful sentence would be: “The law was designed to cut waste, and it’s too early to say by how much.”"
    ]},
    {h:"Is this democratic enough?", body:[
      "Scholars have argued about this for decades. They often use the term **[[eura-democratic-deficit|democratic deficit]]**: the idea that the EU has more power than its voters can control.",
      {table:[
        ["Question","Those who see a serious gap","Those who see less of a problem"],
        ["Can voters change the direction?","Andreas Follesdal and Simon Hix (2006): EU elections don’t offer a real contest over who leads and which policies win","Andrew Moravcsik (2002): elected governments, courts and national parliaments already control the EU tightly"],
        ["What does the EU decide?","Its rules affect jobs, prices and rights, so they need open political debate","It mostly deals with technical matters, such as product rules. Taxes, schools and pensions stay national"],
        ["What about trilogues?","Christine Reh and colleagues (2013) counted informal early deals behind 72% of the laws passed together in 2004–2009. Critics say that few people are in the room","Without small meetings, 27 governments and hundreds of members could hardly agree on a text"]
      ]},
      "Turnout is part of the debate. About 51% of voters took part in the 2024 European elections. Some see this as a sign of weak ties. Others answer that turnout alone can’t show if people accept a system.",
      {key:"Two questions help with any EU rule. Who voted for it? And who could have stopped it?"}
    ]},
    {h:"How citizens can take part", body:[
      {list:[
        "**Vote** for the European Parliament every five years, and for the national government that has a seat in the Council.",
        "**Comment.** The Commission’s “Have your say” website collects opinions on plans, in any official language.",
        "**Complain.** The European Ombudsman looks at unfair treatment by EU bodies. People can also send a petition to the Parliament.",
        "**Start an initiative.** With a [[eura-citizens-initiative|European Citizens’ Initiative]], one million people from at least seven countries can ask the Commission to propose a law. The Commission must answer, but it can say no."
      ]},
      "The first successful initiative was Right2Water. It asked for water to be treated as a public good and not as an ordinary product. The Commission didn’t promise all that they asked. But when the EU revised its drinking water law in 2020, it added a duty to improve access to water, especially for people who have the least."
    ]},
    {h:"Your turn", body:[
      "Look at a plastic drink bottle sold in the EU. Since July 2024, its cap has to stay attached after you open it. The rule comes from this law:",
      {ex:"Directive (EU) 2019/904 of the European Parliament and of the Council on the reduction of the impact of certain plastic products on the environment", mono:true},
      "Answer in your notes:",
      {ol:[
        "In which year was it passed?",
        "Who passed it?",
        "Did each country need to change its own law?",
        "Some people find the caps annoying. Name two bodies that could have stopped the law."
      ]}
    ]},
    {h:"Check Your turn", body:[
      {ol:[
        "**2019.** The rule about caps came five years later, to give factories time.",
        "**The European Parliament and the Council**, on a proposal from the Commission.",
        "**Yes**, because it’s a directive.",
        "**The Parliament and the Council.** Without enough votes in either one, there would be no law. (The Commission could also have chosen not to propose it.)"
      ]}
    ]},
    {h:"Where you’ll see this", body:[
      {table:[
        ["Where","What to notice"],
        ["Phone boxes","A small picture shows if a charger is inside, and how much power the phone needs."],
        ["Headlines such as “Brussels bans…”","Look for the step. Is it an idea, a proposal, a deal or a law in force? Many news stories are about step 1."],
        ["Law numbers in contracts and manuals","A number such as 2022/2380 leads you to the text on EUR-Lex, the EU’s free law website."]
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[
        ["Misconception","Closer to the truth"],
        ["The Commission makes the laws.","It proposes most of them. The Parliament and the Council decide."],
        ["National governments have no part in it.","Their ministers form the Council and vote on the law."],
        ["Once a proposal is announced, it will become law.","Proposals are changed, delayed and sometimes withdrawn."]
      ]}
    ]},
    {h:"Key terms", body:[
      {terms:["eura-directive","eura-eu-regulation","eura-trilogue","subsidiarity","eura-democratic-deficit","eura-citizens-initiative"]}
    ]}
   ],
   try:[
    {id:"e4u28-l2-x1", after:1, type:"order", q:"Put these steps in the making of the EU’s common phone charger law in order.", items:[
      {t:"Phone makers sign a voluntary agreement", why:"The phone makers signed this agreement in 2009."},
      {t:"The Parliament votes to ask for a law", why:"The Parliament voted in January 2020, by 582 votes to 40."},
      {t:"The Commission publishes its proposal", why:"The proposal came in September 2021. The formal procedure only starts at this point."},
      {t:"Teams from the institutions agree on one text", why:"The teams agreed in a trilogue on June 7, 2022."},
      {t:"The Parliament and the Council pass the final text", why:"Both passed the final text in October 2022."},
      {t:"The rule begins to apply to new phones", why:"The rule began to apply on December 28, 2024, after countries had changed their own laws."}
    ]},
    {id:"e4u28-l2-x2", after:1, type:"match", q:"Match each actor to its part in making an EU law.", pairs:[
      ["European Commission","Writes the proposal","The Commission has the near-exclusive right to start an EU law."],
      ["European Parliament","Edits and votes, for the voters who elected it","Voters elect the members of the Parliament every five years."],
      ["Council of the EU","Edits and votes, for the national governments","One minister from each member state sits in the Council."],
      ["National parliaments","Check whether the EU should act at all","National parliaments have eight weeks to object on grounds of subsidiarity."]
    ]},
    {id:"e4u28-l2-x3", after:2, type:"sort", q:"Does each statement describe a directive or a regulation?", buckets:["Directive","Regulation"], items:[
      {t:"Each country must pass or change its own law", b:0, why:"A directive only sets the goal, so each country needs its own law to reach it."},
      {t:"The same text applies in Lisbon and Riga on the same day", b:1, why:"A regulation works directly in every country, so nobody has to pass a national law first."},
      {t:"Countries may reach the goal in different ways", b:0, why:"A directive leaves the method to each country."},
      {t:"The GDPR", b:1, why:"The GDPR is one set of rules on personal data for the whole EU."},
      {t:"A state can be taken to court because its national law came late", b:0, why:"Only a directive needs a national law by a deadline, so only a directive can be late in this way."},
      {t:"A company can read the EU text itself to find its duties", b:1, why:"A regulation applies as it is, so the company doesn’t need a national version."}
    ]},
    {id:"e4u28-l2-x4", after:1, type:"number", q:"For most laws, the Council needs the support of at least 55% of the 27 member states (as well as 65% of the EU’s population). What is the smallest number of states that is enough?", answer:15, tol:0, unit:"states", why:"27 × 0.55 = 14.85. You can’t have part of a state, so round up to **15**.", wrongs:[
      {v:14, tol:0, why:"14 of 27 is only about 52%. When a rule says “at least”, round up, not down."},
      {v:14.85, tol:0.01, why:"The calculation is right, but the answer must be a whole number of states."},
      {v:18, tol:0, why:"You used 65%. That share is for the population, not for the number of states."}
    ], hint2:"Find 55% of 27, then think about which way to round."},
    {id:"e4u28-l2-x5", after:4, type:"mcq", q:"Which sentence reports the debate about democracy in the EU most fairly?", options:[
      {t:"“Experts have proved that the EU is undemocratic, so its laws have no real value.”", why:"The sentence presents one side’s view as proved. EU laws are also valid laws."},
      {t:"“Critics want a clearer contest over leaders and policies; others say elected governments already control the EU.”", ok:true, why:"Both sides could accept how their main argument is described here."},
      {t:"“Only people who dislike Europe talk about a democratic deficit, because the system is as good as any country’s.”", why:"Follesdal and Hix talk about this problem, and they aren’t against the EU. They want more political debate in it."},
      {t:"“Nobody votes in European elections.”", why:"About half of the voters took part in 2024."}
    ]},
    {id:"e4u28-l2-x6", after:6, type:"spot", q:"Read this post about a new EU plan. Tap the parts that are wrong or misleading.", ask:"is wrong or misleading", parts:[
      {t:"The Commission published a proposal for new rules on toys today.", flag:false, why:"The sentence is fine. It says who did something and which step it was."},
      " ",
      {t:"So the rules are now in force in all 27 countries.", flag:true, why:"A proposal is only the first step. The Parliament and the Council must still agree."},
      " ",
      {t:"The Parliament and the Council can both change the text.", flag:false, why:"Both of them can edit the proposal."},
      " ",
      {t:"National governments can’t influence it any more.", flag:true, why:"National governments still have a say, because their ministers make up the Council."},
      " ",
      {t:"You can send your own comments through the Commission’s website.", flag:false, why:"The Commission does open its plans and proposals for comments."}
    ]},
    {id:"e4u28-l2-x7", after:8, type:"explain", q:"A friend says: “Brussels just decided that I have to buy a new cable.” Explain, in a friendly way, who decided it, how, and what choice remained.", size:"4–6 sentences", model:"It was a longer story than that. The Commission proposed one plug in 2021, but it couldn’t decide alone. The European Parliament, which voters elect, passed the law by 602 votes to 13, and our own government’s minister had a vote in the Council. Because it’s a directive, each country then put it into national law. You don’t have to throw your old phone away: the rule is for new devices sold since December 2024. And if you dislike rules like this, you can say so on the Commission’s website or in the next European election.", points:["Separates the proposal from the decision","Names both the Parliament and the Council","Explains that the rule is for newly sold devices","Mentions a way for citizens to act"]}
   ],
   apply:{
    intro:"You only need a web browser. Everything here is public and free.",
    tasks:[
     {t:"Find out where a law is on its journey", how:[
       "Choose a subject that touches your daily life, such as food labels, train tickets, toys or AI.",
       "Search the European Parliament’s news pages for an EU law on it. Look for the words *proposal*, *agreement*, *adopted* or *in force*.",
       "Match it to a step in the lesson’s drawing, and note who has to act next."
     ], write:"Subject… name or number of the law… step… who acts next… my source and its date…"},
     {t:"Decode a name", how:[
       "Find one EU law number on a product, in a manual or in a privacy notice.",
       "Look it up on EUR-Lex. Write its type, its year and who passed it.",
       "Say in one sentence what it asks someone to do."
     ], write:"Number… type… year… passed by… in one sentence…"}
    ],
    proof:"One law placed on the right step, with a dated source. One law’s name decoded, with a plain sentence about what it does."
   },
   sources:[
    {t:"Directive (EU) 2022/2380 of the European Parliament and of the Council (common charger), EUR-Lex", url:"https://eur-lex.europa.eu/eli/dir/2022/2380/oj"},
    {t:"European Parliamentary Research Service (2022), A common charger for electronic devices, briefing 698.819", url:"https://www.europarl.europa.eu/RegData/etudes/BRIE/2021/698819/EPRS_BRI(2021)698819_EN.pdf"},
    {t:"European Parliament (October 4, 2022), Long-awaited common charger for mobile devices will be a reality in 2024", url:"https://www.europarl.europa.eu/news/en/press-room/20220930IPR41928/long-awaited-common-charger-for-mobile-devices-will-be-a-reality-in-2024"},
    {t:"Follesdal, A. and Hix, S. (2006), Why There Is a Democratic Deficit in the EU: A Response to Majone and Moravcsik, Journal of Common Market Studies 44(3): 533–562", url:"https://doi.org/10.1111/j.1468-5965.2006.00650.x"},
    {t:"Moravcsik, A. (2002), In Defence of the “Democratic Deficit”: Reassessing Legitimacy in the European Union, Journal of Common Market Studies 40(4): 603–624", url:"https://doi.org/10.1111/1468-5965.00390"},
    {t:"Reh, C., Héritier, A., Bressanelli, E. and Koop, C. (2013), The Informal Politics of Legislation: Explaining Secluded Decision Making in the European Union, Comparative Political Studies 46(9): 1112–1142", url:"https://doi.org/10.1177/0010414011426415"},
    {t:"Directive (EU) 2020/2184 on the quality of water intended for human consumption, EUR-Lex", url:"https://eur-lex.europa.eu/eli/dir/2020/2184/oj"},
    {t:"Directive (EU) 2019/904 on certain plastic products, EUR-Lex", url:"https://eur-lex.europa.eu/eli/dir/2019/904/oj"}
   ]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"e4u28-l3",
  read: [{book:"owh2", where:"Chapter 15, section 15.1 “A Global Economy”", note:"The first part tells how the community grew, how France’s president twice kept Britain out, and how Britain later left."}], title:"Joining, waiting and leaving", minutes:65,
   hook:{q:"North Macedonia became an official candidate to join the EU in December 2005. How long had it been waiting by December 2026?", options:["6 years","11 years","16 years","21 years"], answer:3, reveal:"**21 years**, and it still wasn’t a member. A child born in the week when it became a candidate was now old enough to finish a university degree. Croatia, another republic of the old Yugoslavia, was a candidate for nine years and then joined. This lesson compares three stories, one of joining, one of waiting and one of leaving, and asks what the EU’s promise can and can’t do."},
   goals:[
     "Describe the steps from application to membership, and the places where one state can stop them",
     "Compare how far the candidate countries had come by December 2026",
     "Explain what research says about when the promise of membership changes a country",
     "Describe Brexit’s vote, its process and what came after, with fair words for both sides"
   ],
   learn:[
    {h:"A new road sign", body:[
      {lead:"In February 2019, workers at a border crossing with Greece took down a large road sign and put up a new one. It now welcomed drivers to the Republic of *North* Macedonia."},
      "The extra word had taken more than twenty-five years of argument. Greece has a region called Macedonia, and its governments had said that the neighbor’s old name made a claim on Greek land and history. In 2018, the two governments signed an agreement on a new name. Many people in both countries were angry about it.",
      "In Skopje, supporters gave one main reason for accepting: the new name would open the door to NATO and the EU. The first door opened, in 2020. The second one didn’t. To see why, we need to know how the door works."
    ]},
    {h:"One road, many gates", body:[
      {fig:'<svg viewBox="0 0 340 452"><defs><marker id="e4u28-l3-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="10" y="8" width="200" height="44" rx="10" stroke-width="2"/><text x="110" y="35" text-anchor="middle">1. Apply</text><path class="d-ink" d="M110,52 V80" stroke-width="2" marker-end="url(#e4u28-l3-a)"/><rect class="d-gold" x="10" y="84" width="200" height="44" rx="10" stroke-width="2"/><text x="110" y="111" text-anchor="middle">2. Become a candidate</text><path class="d-ink" d="M110,128 V156" stroke-width="2" marker-end="url(#e4u28-l3-a)"/><rect class="d-lup" x="10" y="160" width="200" height="60" rx="10" stroke-width="2"/><text x="110" y="184" text-anchor="middle">3. Talks begin</text><text class="s" x="110" y="204" text-anchor="middle">33 chapters in 6 clusters</text><path class="d-ink" d="M110,220 V248" stroke-width="2" marker-end="url(#e4u28-l3-a)"/><rect class="d-lup" x="10" y="252" width="200" height="60" rx="10" stroke-width="2"/><text x="110" y="276" text-anchor="middle">4. Chapters close</text><text class="s" x="110" y="296" text-anchor="middle">laws and courts are checked</text><path class="d-ink" d="M110,312 V340" stroke-width="2" marker-end="url(#e4u28-l3-a)"/><rect class="d-gold" x="10" y="344" width="200" height="44" rx="10" stroke-width="2"/><text x="110" y="371" text-anchor="middle">5. Treaty is signed</text><path class="d-ink" d="M110,388 V404" stroke-width="2" marker-end="url(#e4u28-l3-a)"/><rect class="d-sage" x="10" y="408" width="200" height="36" rx="10" stroke-width="2"/><text x="110" y="431" text-anchor="middle">6. Member</text><text class="s" x="224" y="104">All 27 must</text><text class="s" x="224" y="120">agree</text><text class="s" x="224" y="186">All 27 must</text><text class="s" x="224" y="202">agree</text><text class="s" x="224" y="278">All 27 must</text><text class="s" x="224" y="294">agree</text><text class="s" x="224" y="362">Every member</text><text class="s" x="224" y="378">must ratify</text></svg>', alt:"Six steps from top to bottom: apply, become a candidate, talks begin with 33 chapters in 6 clusters, chapters close after laws and courts are checked, the treaty is signed, member. Beside steps 2, 3 and 4 it says that all 27 members must agree. Beside step 5 it says that every member must ratify the treaty.", cap:"The road to membership. At most gates, one government can say no."},
      "A country that wants to join must meet the **[[eura-copenhagen-criteria|Copenhagen criteria]]**, which EU leaders agreed on in 1993. It needs stable democratic institutions, a market economy that can face competition, and the ability to carry out EU law.",
      "That law is known as the **[[eura-acquis|acquis]]**. It’s divided into chapters, such as food safety, fisheries and the courts. Since 2020 most chapters have been grouped into six clusters. The cluster on courts and basic rights opens first and closes last. The word “negotiation” is a little misleading. The rules themselves are hardly open to change. The talks are mostly about when and how the candidate will apply them."
    ]},
    {h:"Joining: Croatia, 2003–2013", body:[
      "Croatia applied in 2003 and began talks in 2005. Two things slowed it down. First, the EU waited until Croatia was working fully with the UN’s war crimes tribunal. This included handing over people whom the tribunal wanted. Then Slovenia blocked the talks for months over a sea border in the Bay of Piran. The two governments sent that quarrel to judges, and the talks went on.",
      "In January 2012, 66% of those who voted said yes. Turnout was about 43%, lower than in any earlier vote on joining the EU. Croatia joined on July 1, 2013. As of December 2026, nobody has joined since. In January 2023 it also entered Schengen and the euro area. A summer worker could now go from Ljubljana to an island in the Adriatic with no passport check and no exchange office.",
      "Membership had costs too. Many young Croatians used their new right to work in Germany, Austria and Ireland, and some villages lost many of their young people."
    ]},
    {h:"Waiting: North Macedonia and the others", body:[
      "North Macedonia applied in 2004. After the change of name, its talks should have begun. In 2020 Bulgaria blocked them. Bulgarian governments wanted guarantees about shared history, about the language and about the rights of Bulgarians in North Macedonia. Many Macedonians heard this as a denial of their own language and identity.",
      "In 2022, France proposed a compromise. The talks would formally open, but North Macedonia must first add Bulgarians to the peoples named in its constitution. By December 2026 its parliament had not done so. The government, elected in 2024, wants a guarantee that no new demand will follow. The European Commission and Bulgaria say that the condition was agreed and must be met. So the first cluster remains closed.",
      {table:[
        ["Country","Where it stood in December 2026"],
        ["Montenegro","Talks since 2012. The most advanced: most chapters provisionally closed. Its government wants to join in 2028."],
        ["Albania","Talks since 2022. All clusters open, and the first chapters provisionally closed in 2026."],
        ["Ukraine and Moldova","Applied in 2022, within days of Russia’s full-scale invasion. The last of the six clusters opened in December 2026."],
        ["Serbia","Talks since 2014. No new cluster has opened since 2021. The EU asks for progress on the courts, the media, relations with Kosovo and a shared policy on Russia."],
        ["Bosnia and Herzegovina","A candidate since 2022. Leaders agreed to open talks in 2024, but they’ve moved slowly. See *The Balkans after Yugoslavia* (Unit 28)."],
        ["Türkiye and Georgia","Candidates since 1999 and 2023. Talks with Türkiye are frozen, and Georgia’s haven’t begun."],
        ["Kosovo","Applied in 2022. It isn’t a candidate; five EU members don’t recognize it."]
      ]},
      "Not everyone wants to join. Norwegians voted no in 1972 and in 1994. On August 29, 2026, Icelanders narrowly rejected a plan to restart talks that had stopped in 2013. Fishing grounds were a large part of the debate, as they had been in Norway and Greenland."
    ]},
    {h:"Does the promise change a country?", body:[
      "Frank Schimmelfennig and Ulrich Sedelmeier (2004) studied the countries that joined in 2004. They found that the EU’s conditions worked best when two things were true. The reward was clear and believable, and the changes didn’t cost leaders too much power.",
      "The countries that wait today test this idea. When the reward seems far away, leaders have less reason to take risks. The political scientist Florian Bieber (2018) described how some governments in the Western Balkans hold elections but make the contest unfair for their rivals. He gave two reasons. Earlier reformers hadn’t built strong, independent institutions. And the EU’s power to change countries had become weaker.",
      "So what should the EU do? The main positions in 2026 were these:",
      {list:[
        "**Move faster.** Many governments in the north and east say that delay leaves the neighbors open to pressure from Russia.",
        "**Reform first.** Others fear that a Union of more than 30 members, each with a veto, couldn’t decide. They want new voting rules first.",
        "**Let countries in step by step.** Candidates could join parts of the single market and some programs before full membership. Critics worry that this could become a second-class seat with no end."
      ]}
    ]},
    {h:"Leaving: the United Kingdom", body:[
      "A member may also go. **[[eura-article-50|Article 50]]** of the EU treaty gives two years to agree on the terms, and more time if everyone accepts it.",
      "On June 23, 2016, 51.9% of British voters chose to leave and 48.1% to stay, on a turnout of 72%. England and Wales voted to leave. Scotland and Northern Ireland voted to remain. Sara Hobolt (2016) found a divided country. People with less education, lower incomes and higher age voted to leave more often. Worries about immigration, and distrust of the political class, helped to explain the vote.",
      {table:[
        ["","What supporters of leaving said","What supporters of staying said"],
        ["Law","Parliament in London should have the last word","Sharing decisions gives a country more influence, not less"],
        ["Movement","The UK should decide who comes to live and work","Britons would lose the right to live and work in 27 countries"],
        ["Trade","The UK could make its own deals with the world","New barriers with the largest market would cost jobs and income"]
      ]},
      "The UK left on January 31, 2020, and its old rules ended eleven months later. The hardest question was the land border between Ireland, which stayed, and Northern Ireland. Since the peace agreement of 1998, people have crossed it without checks to shop, study and see a doctor. Nobody wanted checks there. So some goods from Great Britain are checked at Northern Irish ports, under rules made simpler by the Windsor Framework of 2023. Many unionists objected, because this treats Northern Ireland differently from the rest of the UK.",
      "What did it cost? Economists Swati Dhingra and Thomas Sampson (2022) reviewed the early evidence. In the first years after the vote, imports and shopping cost more, companies invested less, and wages and the economy grew more slowly. Trade itself changed little before 2021. Supporters answer that self-government was the point, and that it has no price.",
      "Relations have become warmer since. The UK takes part in the Erasmus+ student exchange program again from 2027. At a summit in November 2026, both sides welcomed a deal on a youth scheme. It will let 100,000 young people live, work or study for up to three years on the other side. The UK remained outside the single market and the customs union."
    ]},
    {h:"Your turn", body:[
      "Here are three imaginary news items about candidate countries. For each one, write in your notes which step of the drawing it belongs to, and who could still stop the process.",
      {ol:[
        "“All six clusters are open, and nine chapters have been provisionally closed.”",
        "“The treaty was signed in a palace last week. The Dutch parliament votes next month.”",
        "“Leaders agreed last night to give the country candidate status.”"
      ]}
    ]},
    {h:"Check Your turn", body:[
      {ol:[
        "**Step 4.** Many chapters are still to be closed, and any member state can block each one.",
        "**Step 5.** The treaty is signed, but every member state must ratify it. One parliament could still say no.",
        "**Step 2.** This is an early step. All 27 must agree again before talks open, and North Macedonia waited more than 16 years for that."
      ]},
      {key:"“Candidate” means that the door exists. It doesn’t say when it will open."}
    ]},
    {h:"Where you’ll see this", body:[
      {table:[
        ["Where","What to notice"],
        ["News about a “historic step”","Check which gate was passed. “Opened talks” and “joined” can be twenty years apart."],
        ["Two flags on a public building","In candidate countries the EU flag often hangs by the national one. In Georgia, protesters have carried it too."],
        ["Student exchange pages","Lists of partner countries change with these agreements. Check the year."]
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[
        ["Misconception","Closer to the truth"],
        ["A country can join when the Commission says it’s ready.","The Commission advises. Every member government must agree, and every one must ratify."],
        ["North Macedonia waits because it did nothing.","It changed its own name. Its longest stops came from disputes with two neighbors."],
        ["All of the UK voted to leave.","England and Wales did. Scotland and Northern Ireland voted to remain."]
      ]}
    ]},
    {h:"Key terms", body:[
      {terms:["eura-candidate-country","eura-copenhagen-criteria","eura-acquis","eura-article-50"]}
    ]}
   ],
   try:[
    {id:"e4u28-l3-x1", after:1, type:"order", q:"Put the steps to EU membership in order.", items:[
      {t:"The country sends an application", why:"Everything starts with an application. Any European state that respects the EU’s values may send one."},
      {t:"EU leaders give it candidate status", why:"All member governments must agree before a country becomes a candidate."},
      {t:"Talks open, cluster by cluster", why:"The cluster on courts and basic rights opens first."},
      {t:"The last chapters are provisionally closed", why:"A chapter is provisionally closed when all states accept that the laws are in place."},
      {t:"An accession treaty is signed", why:"The treaty sets the date and the conditions for joining."},
      {t:"Every member state ratifies the treaty", why:"The country can only join after all members have ratified the treaty."}
    ]},
    {id:"e4u28-l3-x2", after:3, type:"match", q:"Match each country to its EU membership story, as of December 2026.", pairs:[
      ["Croatia","The last country to join, in 2013","As of December 2026, nobody had joined after Croatia."],
      ["Montenegro","The most advanced candidate, with most chapters closed","Montenegro’s government wants to join in 2028."],
      ["North Macedonia","A candidate since 2005 whose first cluster hadn’t opened","North Macedonia must first change its constitution, under a compromise of 2022."],
      ["Iceland","A country whose voters refused to restart talks","Icelanders voted on August 29, 2026."],
      ["Moldova","It applied in 2022 and saw its last cluster open in December 2026","Ukraine’s last cluster opened at the same time."]
    ]},
    {id:"e4u28-l3-x3", after:4, type:"mcq", q:"According to Schimmelfennig and Sedelmeier, when do the EU’s conditions for candidate countries work best?", options:[
      {t:"When the EU gives as much money as possible in the first year", why:"Money can help, but the authors put more weight on a believable reward and on what the changes cost the leaders."},
      {t:"When the reward is believable and the changes don’t cost leaders too much power", ok:true, why:"If one of these two is missing, governments have less reason to change anything."},
      {t:"When the country is small, because small countries have fewer laws to change", why:"Size doesn’t explain it. North Macedonia is small and has waited for two decades."},
      {t:"When the people already agree with every EU rule", why:"No country has ever agreed with every rule, and several have joined."}
    ]},
    {id:"e4u28-l3-x4", after:3, type:"sort", q:"What was the main obstacle in each case: a dispute with one member state, or a choice by the country’s own voters?", buckets:["A dispute with a member state","A choice by its own voters"], items:[
      {t:"Croatia’s talks stopped for months over the Bay of Piran", b:0, why:"Slovenia blocked the talks until both sides asked judges to decide about the border."},
      {t:"Norway stayed out in 1994", b:1, why:"In the vote, 52% of Norwegian voters said no."},
      {t:"North Macedonia couldn’t open talks in 2020", b:0, why:"Bulgaria blocked the talks, although an earlier dispute with Greece had been settled."},
      {t:"Iceland’s talks weren’t restarted in 2026", b:1, why:"Icelanders narrowly voted no in August."},
      {t:"Greenland left the European Community", b:1, why:"Greenland’s voters chose this in 1982, and it took effect in 1985."},
      {t:"North Macedonia needed a new name before it could move forward", b:0, why:"Greece objected to the country’s old name."}
    ]},
    {id:"e4u28-l3-x5", after:5, type:"number", q:"In 2016, 51.9% of those who voted chose to leave the EU, and turnout was 72.2%. About what percent of all registered voters chose to leave? Round to a whole number.", answer:37, tol:1, unit:"%", why:"0.519 × 0.722 ≈ 0.375, so about **37%** of registered voters chose to leave. In the same way, about 35% chose to stay, and about 28% didn’t vote. The result was still valid: the rules counted votes cast.", wrongs:[
      {v:52, tol:0.5, why:"You gave the share of the people who voted. The question asks about all registered voters."},
      {v:72, tol:0.5, why:"You gave the turnout. It includes everyone who voted, for either side."},
      {v:20, tol:0.6, why:"You subtracted the two numbers. When you need a share of a share, multiply them."}
    ], hint2:"Change both percentages to decimals and multiply them."},
    {id:"e4u28-l3-x6", after:5, type:"spot", q:"Read this short text about Brexit. Tap the parts that are wrong or not neutral.", ask:"is wrong or not neutral", parts:[
      {t:"In June 2016, 51.9% of voters chose to leave the EU.", flag:false, why:"The number and the date are both right."},
      " ",
      {t:"Voters who wanted to leave simply didn’t understand the question.", flag:true, why:"The sentence insults a whole group. Researchers name reasons such as immigration and distrust of politicians."},
      " ",
      {t:"The UK left on January 31, 2020.", flag:false, why:"The date is right. The old rules then stayed in place for eleven more months."},
      " ",
      {t:"New passport checks began on the Irish land border.", flag:true, why:"The Irish land border stayed open. Some goods from Great Britain are checked at Northern Irish ports."},
      " ",
      {t:"Economists who reviewed the early evidence reported higher prices and lower investment.", flag:false, why:"The sentence is right, and it also tells you whose finding it is."}
    ]},
    {id:"e4u28-l3-x7", after:7, type:"explain", q:"Explain to a friend why North Macedonia was still waiting in December 2026. Be fair to the government in Skopje and to Bulgaria.", size:"4–6 sentences", model:"North Macedonia has been a candidate since 2005. First, a dispute with Greece about the country’s name blocked it, and that ended when the name changed in 2019. Then Bulgaria objected, because it wants guarantees about shared history and the rights of Bulgarians there. Under a compromise of 2022, North Macedonia must name Bulgarians in its constitution before the first cluster opens. The government in Skopje says that it has already given up a lot and wants a guarantee against new demands. Bulgaria and the European Commission say that the condition was agreed and should be met. Because all members must agree, one of them can hold up the process.", points:["Mentions the earlier dispute with Greece","States Bulgaria’s position in words it could accept","States Skopje’s position in words it could accept","Explains that every member state must agree"]}
   ],
   apply:{
    intro:"Choose public sources, and write down their dates, because this subject changes quickly.",
    tasks:[
     {t:"Update one row of the table", how:[
       "Choose one country from the table of candidates.",
       "Open its page on the website of the Council of the EU or of the European Commission’s enlargement department.",
       "Check the row. Correct it or add one sentence, with the date of your source."
     ], write:"Country… the lesson says… now… source and date…"},
     {t:"Hear both sides of one gate", how:[
       "Pick a dispute from this lesson: the Bay of Piran, the name of North Macedonia, the Bulgarian condition or the Irish border.",
       "Find one official statement from each side.",
       "Write one sentence for each that its author would accept as fair."
     ], write:"Dispute… side A says… side B says… what both agree on…"}
    ],
    proof:"One table row checked against a dated official page. Two fair sentences about one dispute."
   },
   sources:[
    {t:"Council of the EU (December 18, 2026), EU opens negotiations with Ukraine and Moldova on the final accession clusters", url:"https://www.consilium.europa.eu/en/press/news/20261218-moldova-and-ukraine-accession-conferences/"},
    {t:"European Commission (December 15, 2026), EU and Montenegro provisionally close accession negotiations on financial services and transport policy", url:"https://enlargement.ec.europa.eu/news/enlargement-eu-and-montenegro-provisionally-close-accession-negotiations-financial-services-and-2026-12-15_en"},
    {t:"Council of the EU (December 18, 2026), EU and Albania provisionally close negotiations on trans-European networks", url:"https://www.consilium.europa.eu/en/press/press-releases/2026/12/18/enlargement-eu-and-albania-provisionally-close-negotiations-on-trans-european-networks/"},
    {t:"Schimmelfennig, F. and Sedelmeier, U. (2004), Governance by Conditionality: EU Rule Transfer to the Candidate Countries of Central and Eastern Europe, Journal of European Public Policy 11(4): 661–679", url:"https://doi.org/10.1080/1350176042000248089"},
    {t:"Bieber, F. (2018), Patterns of Competitive Authoritarianism in the Western Balkans, East European Politics 34(3): 337–354", url:"https://doi.org/10.1080/21599165.2018.1490272"},
    {t:"Hobolt, S. B. (2016), The Brexit Vote: A Divided Nation, a Divided Continent, Journal of European Public Policy 23(9): 1259–1277", url:"https://doi.org/10.1080/13501763.2016.1225785"},
    {t:"Dhingra, S. and Sampson, T. (2022), Expecting Brexit, Annual Review of Economics 14: 495–519", url:"https://doi.org/10.1146/annurev-economics-051420-104231"},
    {t:"Council of the EU, EU–United Kingdom summit, November 20, 2026: main results", url:"https://www.consilium.europa.eu/en/meetings/international-summit/2026/11/20/"}
   ]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"e4u28-l4",
  read: [{book:"osecon", where:"Chapter 29, section 29.4 “Exchange Rate Policies”", note:"See “A Merged Currency”: what a country gives up when it shares its money with others."}], title:"One currency, many budgets", minutes:60,
   hook:{q:"On January 1, 2026, Bulgaria changed its lev into euros at 1.95583 to 1. Which country had already used exactly that rate for its old money?", options:["Germany","Finland","Croatia","Slovenia"], answer:0, reveal:"**Germany.** In 1999, one euro was fixed at 1.95583 German marks. Bulgaria had tied the lev to the mark, one to one, after its crisis of the 1990s. When the mark became the euro, the lev followed at the same rate. So Bulgaria had shared the euro’s ups and downs for 27 years before it had a say in the decisions. This lesson asks what a country gains and gives up when it shares its money."},
   goals:[
     "Describe a change of currency from a shopper’s side of the counter",
     "Explain why one interest rate can’t fit 21 economies equally well",
     "Explain the EU’s fiscal rules, and the difference between national budgets and the EU’s small one",
     "Present the main positions on common borrowing fairly"
   ],
   learn:[
    {h:"Two prices on one loaf", body:[
      {lead:"In the autumn of 2025, a loaf of bread in a Bulgarian bakery had two prices on its label: one in leva and one in euros."},
      "The law asked every shop to show both, from August 2025 to August 2026, so that people could compare. In January 2026 the two kinds of money were used side by side. You could pay for your *banitsa*, a warm cheese pastry, with leva and get your change in euros. From February, only the euro was accepted.",
      "The new coins had to say “Bulgaria”. The smaller ones show the Madara Rider, a horseman carved into a cliff in the early Middle Ages. The one-euro coin has Saint John of Rila, and the two-euro coin has Paisii of Hilendar, a monk who wrote a history of the Bulgarians.",
      "The country was divided about the change. Supporters expected easier trade and travel, cheaper loans and a voice in the decisions. Opponents feared higher prices and the loss of a national symbol. Some wanted a referendum. Before the change, the European Central Bank (ECB) looked at earlier cases. It expected only a small, one-time rise in prices.",
      {ex:"**A loaf costs 2.40 leva. What is the fair price in euros?**\n\n1. **Divide by the fixed rate:** 2.40 ÷ 1.95583 = 1.2271…\n2. **Round to the nearest cent:** €1.23.\n3. **Check:** half of 2.40 is 1.20. The rate is a little under 2, so the answer should be a little over 1.20. It is.\n\n**Common mistake:** rounding each time by feel. €1.30 looks close, but it would be a price rise of about 6%.", label:"Example: checking a price"}
    ]},
    {h:"One rate for 21 economies", body:[
      "With the euro, a country gives up its own exchange rate and its own interest rate. The ECB in Frankfurt sets one main rate for all ({{financial-crises-ipe}} tells how this was tested after 2010).",
      "The trouble is that countries don’t move together. Look at 2022, when energy and food prices jumped after Russia’s full-scale invasion of Ukraine.",
      {table:[
        ["Average price rise in 2022","What the country might have wanted"],
        ["Estonia: 19.4%","Higher rates, soon, to slow prices"],
        ["Euro area as a whole: 8.4%","The ECB sets its rate for this average"],
        ["France: 5.9%","A slower rise, to protect jobs and building work"]
      ]},
      "One rate was too low for Tallinn and perhaps too high for Lyon. In 1961, the economist Robert Mundell described when sharing money works well. He called such a place an **[[eura-optimum-currency-area|optimum currency area]]**. If one region has a slump, can its workers move to another region? Can money flow there? If so, the region doesn’t need its own currency to recover. Later economists added a third help: a shared budget that sends money to the region in trouble.",
      "In the United States, a slump in one state is softened by federal taxes and benefits. In the euro area, workers may move, but languages and pension rules make it harder. And the shared budget is small. That is the subject of the next section."
    ]},
    {h:"Who pays for what?", body:[
      "Most public money in Europe is national. Schools, hospitals, pensions and police are paid from 27 separate budgets. The EU’s own budget is only about 1% of the EU’s yearly income. For comparison, the US federal government spends more than a fifth of the US economy’s output.",
      "The countries share a currency, so one country’s debts can become everybody’s worry. That’s why they agreed on **[[eura-fiscal-rules|fiscal rules]]**: a yearly deficit of no more than 3% of GDP, and a debt of no more than 60%, or falling toward it. The numbers date from the Maastricht Treaty of 1992. They were a political compromise, not a law of economics.",
      {table:[
        ["The rule","The practice"],
        ["Deficit up to 3%","In 2025 the euro area as a whole was at about 3%. Some countries, including France, were well above it."],
        ["Debt up to 60%","In mid-2026 the euro area’s average was about 89%. Greece and Italy each owed about 140%, and Estonia about a quarter."],
        ["Fines for breaking the rules","They’re possible, but governments argue long before it comes to that."]
      ]},
      "In 2024 the rules were rewritten. Each country now plans its spending for four or five years, or for up to seven if it promises reforms and investment. In 2025 another exception was added. For some years, countries may spend up to 1.5% of GDP more on defense without breaking the rules.",
      "Germany changed even more. Since 2009 its constitution had limited new federal debt very strictly. In March 2025, a two-thirds majority in parliament loosened that limit for defense. It also created a fund of 500 billion euros for railways, bridges, energy and other public works."
    ]},
    {h:"The night they borrowed together", body:[
      "In July 2020, during the COVID-19 pandemic, EU leaders argued for four days and nights in Brussels. The southern countries had been hit first and hardest. Their question was old: when disaster strikes one member, should the others lend, give or do nothing?",
      "At dawn on July 21, they agreed on something new. The EU itself would borrow up to 750 billion euros (in 2018 prices) and share it out. A little more than half would be gifts to countries, and the rest would be loans. The plan, called NextGenerationEU, was the EU’s largest **[[eura-common-borrowing|common borrowing]]** so far. Italy and Spain were among the largest receivers. The money helped to pay for faster railways, nurseries, home insulation and digital public services. The last payments were due by the end of 2026, and the debt will be paid back until 2058.",
      {table:[
        ["Position","Main reason","Often heard from"],
        ["Do it again","Defense, climate and new technology help everyone, and big sums are cheaper to borrow together","France, Spain, Italy"],
        ["Once was enough","It was for an emergency. A country that spends should also decide and pay","The Netherlands, Austria, Sweden, Denmark"],
        ["Yes, but not at our cost","New priorities mustn’t cut the money for farmers and poorer regions","Poland and several countries in the east and south"]
      ]},
      "Caroline de la Porte and Mads Dagnis Jensen (2021) studied that summit. They showed that it wasn’t simply north against south. They found three lines of conflict: money, the rule of law, and goals such as climate and digital policy. Different groups of countries formed on each.",
      "The argument continues. In July 2025 the Commission proposed a budget of almost 2 trillion euros for 2028–2034. As of December 2026, leaders hadn’t agreed on it, and they planned to try again in January 2027."
    ]},
    {h:"In, out and halfway", body:[
      {list:[
        "**In:** 21 of the 27 EU members use the euro.",
        "**Out by a legal exception:** Denmark. Its voters said no in 2000. The krone is tied closely to the euro, so Danes follow the ECB without a vote in it.",
        "**Out in practice:** Sweden, Poland, Czechia, Hungary and Romania have promised in the treaties to join, but no date is fixed. Swedish voters said no in 2003.",
        "**Using it without being members of the EU:** Montenegro and Kosovo do so without a formal agreement. Andorra, Monaco, San Marino and the Vatican have agreements."
      ]},
      "Money is changing form too. In 2026, EU lawmakers reached a deal on a digital euro: public money on a phone or a card, beside cash. The ECB hopes to be ready in 2029. Supporters want a European choice next to the big card companies. Critics ask about privacy and the effect on banks.",
      {key:"The euro countries share one central bank and one interest rate. They don’t share one treasury. Most arguments about the euro begin there."}
    ]},
    {h:"Your turn", body:[
      "Imagine that you work at the finance ministry of a small euro country. Tourism has collapsed after a disaster, and people are losing jobs. Your neighbors are doing well. For each idea, write in your notes if your government can do it alone, can do it only within EU rules, or can’t do it at all.",
      {ol:[
        "Cut your country’s interest rate.",
        "Make your money cheaper, so that tourists return.",
        "Borrow and spend more on help for families.",
        "Ask for a share of a common EU fund.",
        "Pay for a training course for hotel workers from your own budget, and spend less on something else."
      ]}
    ]},
    {h:"Check Your turn", body:[
      {ol:[
        "**Can’t.** The ECB sets one rate for all the euro countries.",
        "**Can’t.** There is no national currency whose value could fall.",
        "**Within EU rules.** The deficit limit allows some room, and more in a serious crisis.",
        "**Within EU rules.** A fund must exist, and the other members must agree to it.",
        "**Alone.** Your parliament decides what your own budget pays for."
      ]},
      "The first two answers are the price of sharing a currency. What the country gets in return is money that people trust, no exchange costs, and usually lower interest than it would pay alone."
    ]},
    {h:"Where you’ll see this", body:[
      {table:[
        ["Where","What to notice"],
        ["The back of a coin","Each country chooses its own design. A coin from Bulgaria is good in Portugal."],
        ["Signs on trains, bridges and schools","“Funded by the European Union” means that some of the money came from the shared budget or shared borrowing."],
        ["News about “the 3% rule”","Check if the story gives the yearly deficit or the total debt. They are often mixed up."]
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[
        ["Misconception","Closer to the truth"],
        ["Brussels sets taxes in Europe.","Each country sets its own income tax and spends most of its own money. The EU agrees some shared rules, for example on VAT."],
        ["All EU countries must use the euro now.","Six didn’t in December 2026."],
        ["A country in the euro area can just print more money when it needs it.","Only the ECB and the national central banks together decide on money, for the whole area."]
      ]}
    ]},
    {h:"Key terms", body:[
      {terms:["monetary-union","eura-optimum-currency-area","eura-fiscal-rules","eura-common-borrowing"]}
    ]}
   ],
   try:[
    {id:"e4u28-l4-x1", after:0, type:"number", q:"A bus ticket in Sofia cost 1.60 leva. Use the fixed rate, 1.95583 leva to one euro. What is the price in euros, rounded to the nearest cent?", answer:0.82, tol:0.001, unit:"euros", why:"1.60 ÷ 1.95583 = 0.8181…, which rounds to **€0.82**.", wrongs:[
      {v:3.13, tol:0.01, why:"You multiplied. A euro is worth more than a lev, so the price in euros must be a smaller number. Divide."},
      {v:0.8, tol:0.001, why:"You divided by 2. That’s a good quick check, but the fixed rate is 1.95583."}
    ], hint2:"The number in euros must be a little more than half of the number in leva."},
    {id:"e4u28-l4-x2", after:1, type:"mcq", q:"In 2022, why was one ECB interest rate hard on both Estonia and France?", options:[
      {t:"Their prices were rising at very different speeds, but the rate is set for the average", ok:true, why:"Prices rose about 19% in Estonia and 6% in France, so the same rate couldn’t fit both."},
      {t:"Estonia wasn’t yet a member of the euro area in that year, so its needs weren’t counted", why:"Estonia has used the euro since 2011."},
      {t:"The ECB sets one rate for large countries and another for small ones", why:"The ECB has one main rate for all the countries, large or small."},
      {t:"France sets the rate for the others", why:"The ECB’s Governing Council decides, with people from all the euro countries."}
    ]},
    {id:"e4u28-l4-x3", after:2, type:"sort", q:"Who mostly decides or pays for each of these?", buckets:["The national budget","The EU budget or EU borrowing","The ECB"], items:[
      {t:"Teachers’ salaries in Portugal", b:0, why:"Each country pays for its own schools."},
      {t:"The main interest rate in Slovakia", b:2, why:"Slovakia uses the euro, so the ECB sets the rate."},
      {t:"NextGenerationEU grants of 2021–2026", b:1, why:"The EU borrowed this money for its member states."},
      {t:"State pensions in Italy", b:0, why:"Each country pays its own pensions."},
      {t:"The amount of new euro banknotes printed each year", b:2, why:"The ECB approves the amount, and then the national central banks have the notes printed."},
      {t:"Support for a new tram line under the EU’s regional funds", b:1, why:"The regional funds are a large part of the EU budget."}
    ]},
    {id:"e4u28-l4-x4", after:3, type:"match", q:"Match each position on common EU borrowing to its main reason.", pairs:[
      ["“Do it again”","Shared goals such as defense are cheaper to pay for together","You often hear this from France, Spain and Italy."],
      ["“Once was enough”","The people who decide on spending should also pay for it","You often hear this from the Netherlands, Austria and the Nordic members."],
      ["“Yes, but not at our cost”","New priorities mustn’t cut money for farms and poorer regions","You often hear this from Poland and several other countries."]
    ]},
    {id:"e4u28-l4-x5", after:4, type:"order", q:"Put the euro’s story in order.", items:[
      {t:"The Maastricht Treaty sets the 3% and 60% limits", why:"The treaty was signed in 1992."},
      {t:"The euro begins, and the German mark is fixed at 1.95583", why:"The euro began in 1999. Notes and coins followed in 2002."},
      {t:"Swedish voters say no", why:"Swedes voted in September 2003."},
      {t:"EU leaders agree to borrow together during the pandemic", why:"The leaders agreed on this in July 2020."},
      {t:"Croatia changes its kuna into euros", why:"Croatia changed its money in January 2023."},
      {t:"Bulgaria becomes the 21st member of the euro area", why:"Bulgaria joined the euro area in January 2026, so this step comes last."}
    ]},
    {id:"e4u28-l4-x6", after:2, type:"spot", q:"Read this comment about the euro. Tap the parts that are wrong.", ask:"is wrong", parts:[
      {t:"The EU’s fiscal rules set a limit of 3% of GDP for the yearly deficit.", flag:false, why:"The limit for the yearly deficit is 3% of GDP."},
      " ",
      {t:"The EU budget is much bigger than all national budgets together.", flag:true, why:"The EU budget is only about 1% of the EU’s income. National governments spend far more."},
      " ",
      {t:"Denmark has a legal exception and keeps the krone.", flag:false, why:"Denmark does have an exception. Danish voters rejected the euro in 2000."},
      " ",
      {t:"Montenegro uses the euro, so it must be an EU member.", flag:true, why:"Montenegro does use the euro, but it isn’t a member of the EU."},
      " ",
      {t:"In 2020 the EU agreed to borrow together on a large scale.", flag:false, why:"The EU did agree to this in 2020. The plan was called NextGenerationEU."}
    ]},
    {id:"e4u28-l4-x7", after:6, type:"explain", q:"Your cousin in Sweden asks: “Should I be glad that we still have the krona?” Don’t give your own verdict. Explain one advantage and one disadvantage of staying outside the euro area.", size:"4–5 sentences", model:"There are good arguments on both sides. An advantage is that Sweden’s own central bank can set a rate that fits Sweden, and the krona can lose value in a slump, which makes Swedish goods cheaper abroad. A disadvantage is that people and companies pay to exchange money, and the krona can also fall when you don’t want it to, so trips and imports cost more. Sweden also has no vote when the ECB decides, although those decisions affect its neighbors and its trade. Which side weighs more depends on what you think is most important.", points:["Gives a correct advantage, such as an own interest rate or exchange rate","Gives a correct disadvantage, such as exchange costs or no vote at the ECB","Doesn’t present one side as proved"]}
   ],
   apply:{
    intro:"Use official figures where you can. They are free, and they show the date.",
    tasks:[
     {t:"Check one country against the rules", how:[
       "Choose a euro country. On the website of Eurostat, the EU’s statistics office, find its latest yearly government deficit and debt, in percent of GDP.",
       "Compare them with 3% and 60%.",
       "Write two sentences: one with the figures and their year, and one with a possible reason that you would need to check."
     ], write:"Country and year… deficit… debt… compared with the rules… a reason to check…"},
     {t:"Read a coin or a sign", how:[
       "Look up the national side of a euro coin from a country that interests you, on the ECB’s website. Or find a photo of a sign that says “Funded by the European Union”.",
       "Find out who or what is shown, or what the money paid for.",
       "Write what it tells people about the country or about the EU."
     ], write:"I looked at… it shows… it tells people…"}
    ],
    proof:"Two dated figures compared with the rules. A short note on one coin or one sign."
   },
   sources:[
    {t:"European Central Bank, Bulgaria: joining the euro area on January 1, 2026", url:"https://ecb.europa.eu/euro/changeover/bulgaria/html/index.en.html"},
    {t:"European Council (July 21, 2020), Conclusions of the special meeting of July 17–21, 2020", url:"https://www.consilium.europa.eu/media/45109/210720-euco-final-conclusions-en.pdf"},
    {t:"Mundell, R. A. (1961), A Theory of Optimum Currency Areas, American Economic Review 51(4): 601–607", url:"https://www.jstor.org/stable/1812792"},
    {t:"Eurostat (March 9, 2023), Annual inflation more than tripled in the EU in 2022", url:"https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20230309-2"},
    {t:"Eurostat (July 21, 2026), Government debt at 88.9% of GDP in euro area", url:"https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/2-21072026-ap"},
    {t:"Regulation (EU) 2024/1263 on the effective coordination of economic policies and on multilateral budgetary surveillance, EUR-Lex", url:"https://eur-lex.europa.eu/eli/reg/2024/1263/oj"},
    {t:"de la Porte, C. and Jensen, M. D. (2021), The Next Generation EU: An Analysis of the Dimensions of Conflict Behind the Deal, Social Policy & Administration 55(2): 388–402", url:"https://doi.org/10.1111/spol.12709"},
    {t:"Council of the EU, Timeline: the EU’s long-term budget 2028–2034", url:"https://www.consilium.europa.eu/en/policies/the-eu-s-long-term-budget-2028-2034/timeline-eu-long-term-budget-2028-2034/"}
   ]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"e4u28-l5",
  read: [{book:"imis", where:"Chapter 23, section 23.3 “Politics of Immigration”", note:"A review of studies on parties and voters in Europe, up to about 2020. C1 level."}], title:"Welfare, aging and new parties", minutes:65,
   hook:{q:"In May 2025, one parliament decided that people born after 1970 will get their state pension only at 70. Which country was it?", options:["Greece","Italy","Denmark","Poland"], answer:2, reveal:"**Denmark**, a country known for its generous welfare state. The two facts belong together. Danes pay high taxes for services that nearly everyone uses, and a long working life is part of how they pay for them. This lesson compares how European countries share risks, asks what happens when there are fewer young people, and looks at the new parties that have grown in the same years."},
   goals:[
     "Compare the main types of welfare state in Europe, and say what the types hide",
     "Read a figure on social spending without jumping to a conclusion",
     "Compare four countries’ answers to an aging population",
     "Weigh the main explanations for the rise of new parties, in neutral words"
   ],
   learn:[
    {h:"A box for every baby", body:[
      {lead:"Families in Finland who are expecting a baby can choose a present from the state: a sum of money, or a large cardboard box."},
      "In the box there are tiny clothes, a snowsuit, a sleeping bag and a mattress. The box itself can be the baby’s first bed. The first boxes went to poorer mothers in 1938. Since 1949, every mother has been able to get one, rich or poor, if she visits a clinic during pregnancy. Most families having their first child choose the box and not the money. The colors change from year to year, so parents at a playground can recognize a child of the same age by the snowsuit.",
      "The box is small, but it shows a choice that every country has to make. Should help go only to people in need, or to everyone? Who pays? And what should families do for themselves?"
    ]},
    {h:"Three worlds, and then some", body:[
      "In 1990, the Danish sociologist Gøsta Esping-Andersen gave a famous answer in *The Three Worlds of Welfare Capitalism*. He asked how well people could live if they couldn’t sell their work, because they were ill, old or unemployed. He sorted countries into three **[[eura-welfare-regime|welfare regimes]]**. In 1996, Maurizio Ferrera argued that southern Europe was a type of its own.",
      {table:[
        ["Type","Who is protected, and how","Often-named examples"],
        ["Social democratic","Everyone who is resident. Many public services, high taxes","Denmark, Finland, Sweden"],
        ["Conservative","Workers and their families, through insurance linked to a job","Germany, France, Austria"],
        ["Liberal","Mostly people with low incomes, with small payments. Others buy private cover","The United Kingdom, Ireland"],
        ["Southern","Good pensions, less help for the young, and a large role for the family","Italy, Spain, Greece"]
      ]},
      "The types are useful for asking questions, but no country fits one perfectly. Britain’s health service treats everyone, without insurance. Critics pointed out that the first version said little about unpaid care, most of which is done by women. And the countries that joined the EU after 2004 don’t fit easily. Estonia has low taxes and a smaller welfare state, and Slovenia has a larger one.",
      "How large is the difference? In 2024, social benefits made up about 27% of the EU’s GDP. The share ran from about 12% in Ireland to about 32% in Finland and France. Pensions are the largest part nearly everywhere, and health care comes second.",
      {ex:"**The figure:** in 2024, Ireland spent about 12% of its GDP on social benefits, and Finland about 32%.\n\n**A quick conclusion:** “Ireland looks after its people about a third as well.”\n\n**Three checks.**\n\n1. **The bottom of the fraction.** Large foreign companies book profits in Ireland. This makes its GDP very big compared with what people there really earn, so every share of GDP looks small.\n2. **The age of the people.** Ireland has a young population, so it pays fewer pensions.\n3. **What is counted.** The figure shows spending, not results.\n\n**A careful sentence:** “Ireland spends a smaller share of GDP on benefits than Finland, partly because its population is younger and its GDP is unusually large.”", label:"Example: reading a spending figure"}
    ]},
    {h:"Three workers for one pensioner", body:[
      "Europe is getting older. In 2025, the median age in the EU was about 45: half of the people were older and half younger. There were about three people of working age for each person aged 65 or over ({{population-ageing-dependency}} explains how this is counted). Women have far fewer children, on average, than the 2.1 that keep a population the same size.",
      "The averages hide big differences. Some regions, such as those around Dublin and Stockholm, are growing. Others are getting old and empty: parts of eastern Germany, inland Spain, southern Italy, Latvia and Bulgaria. Young people move to the big cities or abroad. Then the school closes, then the bus stops coming, and the people who stay have a longer way to the doctor.",
      "Governments can ask people to work longer, pay more, have more children, or welcome more workers from abroad. Most do some of each. Here is how four of them have acted.",
      {table:[
        ["Country","What it did","What happened next"],
        ["Denmark","Since 2006, the pension age has followed life expectancy. In 2025, parliament set it at 70 from 2040.","Large parties agreed. Unions asked for a way out for people with hard physical jobs, and the prime minister said that the system should change in the future."],
        ["Poland","It began to raise the age to 67 in 2013.","A new government lowered it again in 2017: 60 for women and 65 for men."],
        ["France","In 2023, the government raised the age from 62 to 64 without a final vote in the National Assembly.","Huge protests followed. In late 2025, parliament stopped the reform until January 2028, after the next presidential election."],
        ["Germany","Since 2023, a new law has made it easier for skilled workers from outside the EU to come.","Hospitals and care homes recruit abroad. How much immigration is right remains a hot political question."]
      ]},
      {key:"The same number, three workers for one pensioner, can lead to very different politics. Trust between parties, unions and voters matters as much as the arithmetic."}
    ]},
    {h:"New parties on the ballot", body:[
      "In 1967, two scholars wrote that Europe’s party systems had been “frozen” for decades (*Political parties and party systems*, in the Elections unit). Since then they have melted. In 1980, most voters chose parties that their grandparents had known. Today, parliaments from Lisbon to Tallinn have members from parties younger than their voters.",
      "Researchers group parties into **[[eura-party-family|party families]]** that share ideas and origins. Three families have grown:",
      {list:[
        "**Greens** began with protests against nuclear power and pollution in the 1970s and 1980s. They are strongest in the cities of the north and west.",
        "**The radical left** is critical of capitalism. It grew in Greece and Spain after the euro crisis.",
        "**The [[eura-radical-right|radical right]]** wants much less immigration and strong national control. Researchers use *radical* for parties that accept elections and *extreme* for groups that reject democracy itself."
      ]},
      "Many parties reject these names. Brothers of Italy, whose leader Giorgia Meloni has been prime minister since 2022, calls itself conservative; many researchers place it in the radical right. A fair writer gives the party’s own word, the researchers’ word, and the source. *Populist* is a separate question, about how a party speaks of “the people” and “the elite” ({{populism-debates}}).",
      "How big is the change? After the European elections of June 2024, three groups to the right of the center-right had 187 of the 720 seats. They don’t vote as one block. They disagree about Russia, about money and about each other."
    ]},
    {h:"Why? Four explanations", body:[
      {table:[
        ["Explanation","The idea","A question that critics ask"],
        ["The economy","Dani Rodrik (2021): shocks from globalization push voters away from the old parties, often by sharpening divisions over culture and identity","Why do some rich regions, with little unemployment, vote this way too?"],
        ["Culture","Pippa Norris and Ronald Inglehart (2019): people with traditional values react against a long change toward more liberal ones","Why have some of these parties become popular among young men and women?"],
        ["Place","Andrés Rodríguez-Pose (2018): in regions in long decline, votes are a protest by “places that don’t matter”","Why do similar regions in Portugal or Ireland vote differently for years?"],
        ["The other parties","New parties grow when the old ones sound alike or ignore a question that voters care about","If old parties copy the new ones, do they win voters back, or make the new ideas normal?"]
      ]},
      "The explanations can work together. Yotam Margalit (2019) reviewed the research on economic insecurity. He concluded that it explains part of the vote, but a smaller part than many people think. Lewis Dijkstra, Hugo Poelman and Rodríguez-Pose (2020) mapped votes in more than 60,000 districts across the EU. Long economic decline, low education and few local jobs went together with votes for parties critical of the EU.",
      "What do such parties do with the welfare state once they are in power? Leonce Röth, Alexandre Afonso and Dennis Spies (2018) compared governments in Western Europe. When radical right parties took part, right-wing governments held back from cutting benefits. They were also less ready to loosen the rules on business and work. Many of these parties support good pensions and health care, but mainly for citizens. Researchers call that view **[[eura-welfare-chauvinism|welfare chauvinism]]**. Supporters say that a national system should put its own citizens first. Opponents say that people who work and pay taxes in a country deserve equal treatment."
    ]},
    {h:"Your turn", body:[
      "Read this short paragraph from a student’s first draft. In your notes, mark three problems and write a better version.",
      {ex:"“Old people in poor regions vote for extremists because they are afraid of foreigners. This always happens when the economy is bad. The only solution is to raise the pension age.”", label:"A first draft"}
    ]},
    {h:"Check Your turn", body:[
      {ol:[
        "**It judges voters and guesses their feelings.** It also calls the parties “extremists” without a source or a definition.",
        "**“Always” is false.** Portugal had a deep crisis after 2010, and for years no radical right party won seats there.",
        "**“The only solution” is an opinion**, and it answers a different question."
      ]},
      {ex:"“In many regions with long economic decline, parties critical of the EU have won more votes (Dijkstra, Poelman and Rodríguez-Pose, 2020). Researchers disagree about how much this comes from the economy and how much from cultural change. Governments have also chosen different answers to an aging population, such as a later pension age or more immigration.”", label:"A better version"}
    ]},
    {h:"Where you’ll see this", body:[
      {table:[
        ["Where","What to notice"],
        ["Election night graphics","Party colors aren’t the same in every country. Look for the party family, and who chose the label."],
        ["Job ads for nurses abroad","Hospitals in Germany and Ireland recruit in many countries. The ad is a small piece of the aging story."],
        ["Rankings of “best welfare states”","Check the year, the measure and whether it’s a share of GDP."]
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[
        ["Misconception","Closer to the truth"],
        ["Europe has one welfare model.","Countries differ in who is covered, who pays and what families must do."],
        ["The new parties all want a smaller state.","Many of them defend pensions and health care, mainly for citizens."],
        ["People who vote for them are all poor.","Income explains only part of it. Education, age, place and values matter too."]
      ]}
    ]},
    {h:"Key terms", body:[
      {terms:["welfare-state","eura-welfare-regime","old-age-dependency-ratio","eura-party-family","eura-radical-right","eura-welfare-chauvinism"]}
    ]}
   ],
   try:[
    {id:"e4u28-l5-x1", after:1, type:"sort", q:"Which principle does each rule follow?", buckets:["For everyone","Linked to a job","Only for low incomes"], items:[
      {t:"Every expecting mother can get a box of baby clothes", b:0, why:"Every expecting mother can get the box, so income doesn’t matter."},
      {t:"A sick worker gets 70% of the last salary from an insurance fund", b:1, why:"How much the worker gets depends on the job and the contributions."},
      {t:"A family gets help with rent after an income check", b:2, why:"The family has to show how much it earns. This is called a means test."},
      {t:"All residents can see a doctor without a bill", b:0, why:"You only have to be a resident, so it’s for everyone."},
      {t:"A carpenter’s pension depends on the years paid in", b:1, why:"The carpenter’s pension is a kind of insurance through work."},
      {t:"A free school meal for children whose parents earn little", b:2, why:"The meal is only free if the parents’ income is low enough."}
    ]},
    {id:"e4u28-l5-x2", after:2, type:"match", q:"Match each country to its recent pension or labor story.", pairs:[
      ["Denmark","The pension age follows life expectancy, up to 70","Denmark passed the step to 70 in May 2025."],
      ["Poland","The pension age was raised, then lowered again","Poland went back to the lower pension ages in 2017."],
      ["France","A reform led to huge protests and was later stopped for a time","France passed the reform in 2023 and stopped it in late 2025."],
      ["Germany","A new law made it easier to recruit skilled workers from abroad","The first parts of Germany’s law took effect in 2023."]
    ]},
    {id:"e4u28-l5-x3", after:1, type:"mcq", q:"A newspaper says: “Ireland spends the smallest share of GDP on social benefits, so it cares least.” What is the best reply?", options:[
      {t:"The figure must be wrong, because Ireland is a rich country", why:"The figure can be right. The conclusion about caring is the problem."},
      {t:"A share of GDP also depends on how large GDP is and how old people are", ok:true, why:"Ireland has an unusually large GDP and a young population, so the share looks small."},
      {t:"Social spending can never be compared between countries, so all such tables should be ignored", why:"You can compare social spending, as long as you check what’s counted and what it’s divided by."},
      {t:"Ireland cares least, but only about pensions", why:"The figure doesn’t measure how much a country cares at all."}
    ]},
    {id:"e4u28-l5-x4", after:3, type:"number", q:"After the European elections of 2024, three groups to the right of the center-right had 84, 78 and 25 of the Parliament’s 720 seats. What percent of all seats was that together? Round to a whole number.", answer:26, tol:0.5, unit:"%", why:"Add the seats first: 84 + 78 + 25 = 187. Then 187 ÷ 720 × 100 = 25.97, or about **26%**. This is roughly one seat in four.", wrongs:[
      {v:12, tol:0.5, why:"You only counted the largest of the three groups (84 ÷ 720). Add up all the seats first."},
      {v:35, tol:0.5, why:"You divided 187 by the seats of the other groups (533). Divide by all 720."}
    ], hint2:"Add the seats, divide by 720 and multiply by 100."},
    {id:"e4u28-l5-x5", after:4, type:"match", q:"Match each finding to the explanation for the rise of protest parties that it supports most directly.", pairs:[
      ["Votes for protest parties rose in areas where imports closed factories","The economy","Rodrik’s explanation starts with the shocks of globalization, such as imports that close factories."],
      ["Voters with traditional views on family and religion moved to a new party","Culture","Norris and Inglehart say that some voters are reacting to changing values."],
      ["Towns that had been losing people for decades voted differently from the growing capital","Place","Rodríguez-Pose stresses that some regions have been declining for a long time."],
      ["A new party grew after the two main parties had agreed on nearly everything","The other parties","This explanation is about what the old parties offer to voters."]
    ]},
    {id:"e4u28-l5-x6", after:3, type:"spot", q:"A student describes a party in a report. Tap the parts that aren’t neutral or can’t be checked.", ask:"isn’t neutral or can’t be checked", parts:[
      {t:"The party was founded in 2013 and calls itself conservative.", flag:false, why:"You can check the year, and “conservative” is the party’s own word."},
      " ",
      {t:"Several political scientists place it in the radical right family.", flag:false, why:"The sentence is fine if the student adds the source."},
      " ",
      {t:"Its voters are ignorant.", flag:true, why:"The sentence is an insult, not a finding. To describe a group, use data."},
      " ",
      {t:"It won 14% of the vote in the last election.", flag:false, why:"You can check this figure."},
      " ",
      {t:"Everybody knows what it really wants.", flag:true, why:"Nobody can check this. The student could quote the party’s program or a law that it supported."}
    ]},
    {id:"e4u28-l5-x7", after:6, type:"explain", q:"Someone says: “Europe is aging, so the welfare state is finished.” Write a careful reply with at least one example.", size:"4–6 sentences", model:"Aging does put pressure on welfare states, because there are now about three people of working age in the EU for each person of 65 or over. But the number doesn’t decide the result alone. Denmark has linked its pension age to life expectancy, and most large parties agreed. Germany has made it easier for skilled workers to come from abroad. Poland chose a lower pension age and will have to pay for it in other ways. So a better sentence is that welfare states are changing, and that voters and governments choose how.", points:["Accepts the real pressure and gives a figure or a reason","Gives at least one correct example of a policy","Explains that choices differ between countries","Avoids predicting the future as a certainty"]}
   ],
   apply:{
    intro:"You don’t need to say how you vote or what you earn. Use public sources.",
    tasks:[
     {t:"Compare one kind of help in two countries", how:[
       "Choose one kind of help: leave for new parents, a state pension, or help after losing a job.",
       "Look it up for two European countries. The European Commission’s pages on social security systems (MISSOC, or “Your rights country by country”) are free.",
       "For each, write who gets it, who pays and one condition."
     ], write:"Help… country A: who, who pays, condition… country B: … the biggest difference…"},
     {t:"Describe a party fairly", how:[
       "Choose a party in any European parliament that is less than 30 years old.",
       "Read its own description. Then look it up in The PopuList or another list made by researchers.",
       "Write three sentences: what it calls itself, how researchers class it, and one policy with a source."
     ], write:"Party and country… it calls itself… researchers say… one policy (source)…"}
    ],
    proof:"A comparison of one kind of help in two countries. Three neutral, sourced sentences about one party."
   },
   sources:[
    {t:"Esping-Andersen, G. (1990), The Three Worlds of Welfare Capitalism, Princeton University Press", url:"https://press.princeton.edu/books/paperback/9780691028576/the-three-worlds-of-welfare-capitalism"},
    {t:"Kela, Finland’s social insurance institution, History of the maternity grant", url:"https://www.kela.fi/maternity-grant-history"},
    {t:"Ferrera, M. (1996), The “Southern Model” of Welfare in Social Europe, Journal of European Social Policy 6(1): 17–37", url:"https://doi.org/10.1177/095892879600600102"},
    {t:"Eurostat (November 7, 2025), EU social benefits expenditure up 7% in 2024", url:"https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20251107-2"},
    {t:"Rodríguez-Pose, A. (2018), The Revenge of the Places That Don’t Matter (and What to Do about It), Cambridge Journal of Regions, Economy and Society 11(1): 189–209", url:"https://doi.org/10.1093/cjres/rsx024"},
    {t:"Dijkstra, L., Poelman, H. and Rodríguez-Pose, A. (2020), The Geography of EU Discontent, Regional Studies 54(6): 737–753", url:"https://doi.org/10.1080/00343404.2019.1654603"},
    {t:"Margalit, Y. (2019), Economic Insecurity and the Causes of Populism, Reconsidered, Journal of Economic Perspectives 33(4): 152–170", url:"https://doi.org/10.1257/jep.33.4.152"},
    {t:"Röth, L., Afonso, A. and Spies, D. C. (2018), The Impact of Populist Radical Right Parties on Socio-Economic Policies, European Political Science Review 10(3): 325–350", url:"https://www.cambridge.org/core/product/C3A8FCEDA5AB412CC1929770382537B4/core-reader"}
   ]
  },
  /* ===================== LESSON 6 ===================== */
  {id:"e4u28-l6",
  read: [{book:"pilmpa", where:"Chapter 13, section 13.5 “E. Exceptions to the Prohibition”", note:"See “Individual and Collective Self-Defence”: what counts as an armed attack in international law. C1 level."}], title:"Security after 2022", minutes:60,
   hook:{q:"Finland has about 5.6 million people. For how many of them does it have space in civil defense shelters?", options:["About 0.5 million","About 1.5 million","About 3 million","About 4.8 million"], answer:3, reveal:"**About 4.8 million**, in more than 50,000 shelters, according to Finland’s Ministry of the Interior. Many are used every day as parking garages, sports halls and playgrounds. Finland never stopped planning for a crisis, even in the years when most of Europe did. In 2022 it changed something else: after decades outside military alliances, it asked to join NATO. This lesson looks at that decision, at countries that decided differently, and at the promises behind Europe’s defense."},
   goals:[
     "Tell neutrality, military non-alignment and alliance apart, with a current example of each",
     "Explain how Finland and Sweden came to join NATO, and give arguments from both sides",
     "Compare the wording of NATO’s Article 5 and the EU’s Article 42.7",
     "Describe how Europe’s security choices reach ordinary lives, on more than one side of a border"
   ],
   learn:[
    {h:"A swimming pool under the rock", body:[
      {lead:"In the east of Helsinki, you can walk in from the street, go down into the rock and swim. The Itäkeskus swimming hall has pools, saunas and a gym, all underground."},
      "It’s also a shelter for thousands of people. If there were a crisis, people would come here for safety. Such places must be ready within 72 hours. On an ordinary Tuesday, nobody thinks about this much. Children learn to swim there, and older people meet in the sauna.",
      "The pool shows an old Finnish idea: safety is everyone’s business, and it should fit into daily life. Finland shares a border of about 1,340 km with Russia. It fought two wars against the Soviet Union between 1939 and 1944, lost land and stayed independent. After 1945, its leaders kept a strong army and careful relations with Moscow, and didn’t join an alliance."
    ]},
    {h:"Three words that are often mixed up", body:[
      {table:[
        ["Word","What it means","As of December 2026"],
        ["**[[eura-neutrality|Neutral]]**","The state promises, often in its law, to stay out of other states’ wars and of military alliances","Switzerland, Austria, Malta"],
        ["**[[eura-military-non-alignment|Militarily non-aligned]]**","The state belongs to no military alliance, but it may take sides in politics and cooperate closely","Ireland, which calls its own policy *military neutrality*"],
        ["**Allied**","The state has promised to help defend others, and they have promised to help it","The 32 members of NATO"]
      ]},
      "Finland and Sweden had moved from the first word to the second long before 2022. When they joined the EU in 1995, they agreed to share a foreign policy with the other members. After that, both preferred to say *non-aligned*.",
      "Neutral countries argue about the word too. On September 27, 2026, Swiss voters rejected a plan to write a stricter kind of neutrality into the constitution. In December 2026, Ireland’s parliament voted to end a rule known as the “triple lock”. Under that rule, larger groups of soldiers could go abroad only with a UN mandate. The government said that the rule gave a veto to Russia and the other permanent members of the Security Council. Opponents said that it protected Irish neutrality. On December 23, the president asked the Supreme Court to check part of the new law before it could take effect."
    ]},
    {h:"Two countries change their minds", body:[
      {fig:'<svg viewBox="0 0 340 430"><path class="d-ink" d="M58,20 V412" stroke-width="2"/><circle class="d-gold" cx="58" cy="34" r="7" stroke-width="2"/><text x="78" y="32">February 24, 2022</text><text class="s" x="78" y="50">Russia’s full-scale invasion of Ukraine</text><circle class="d-lup" cx="58" cy="96" r="7" stroke-width="2"/><text x="78" y="94">May 17, 2022</text><text class="s" x="78" y="112">Finland’s parliament votes in favor</text><circle class="d-lup" cx="58" cy="158" r="7" stroke-width="2"/><text x="78" y="156">May 18, 2022</text><text class="s" x="78" y="174">Both countries apply on the same day</text><circle class="d-rose" cx="58" cy="220" r="7" stroke-width="2"/><text x="78" y="218">2022 to early 2024</text><text class="s" x="78" y="236">Türkiye and Hungary delay their approval</text><circle class="d-sage" cx="58" cy="282" r="7" stroke-width="2"/><text x="78" y="280">April 4, 2023</text><text class="s" x="78" y="298">Finland becomes the 31st member</text><circle class="d-sage" cx="58" cy="344" r="7" stroke-width="2"/><text x="78" y="342">March 7, 2024</text><text class="s" x="78" y="360">Sweden becomes the 32nd member</text><text class="s" x="78" y="404">All 30 members had to say yes.</text></svg>', alt:"A timeline from top to bottom. February 24, 2022: Russia’s full-scale invasion of Ukraine. May 17, 2022: Finland’s parliament votes in favor of applying. May 18, 2022: both countries apply on the same day. 2022 to early 2024: Türkiye and Hungary delay their approval. April 4, 2023: Finland becomes the 31st member. March 7, 2024: Sweden becomes the 32nd member. All 30 members had to say yes.", cap:"From application to membership. Every NATO member must approve a new one."},
      "For years, most Finns didn’t want to join NATO. After the invasion, support jumped, and in a poll of May 2022 it reached 76%. In Sweden, the ruling Social Democrats had supported non-alignment for generations. They changed their policy in May 2022, after a hard debate inside the party.",
      "Türkiye’s government held up both applications. It said that they, and above all Sweden, gave space to groups that it regards as terrorists. Sweden passed a stricter law against terrorism. Hungary’s parliament was the last to approve Sweden.",
      {table:[
        ["What supporters said","What opponents said"],
        ["Russia had attacked a neighbor that was in no alliance. Promises of help are worth more in writing.","Two hundred years without war had served Sweden well. Membership could draw it into others’ conflicts."],
        ["Defense plans for the Baltic Sea work better if all the coasts are planned together.","A country outside alliances can mediate and speak for nuclear disarmament more freely."],
        ["Every state may choose its own allies.","The decision was made quickly, under pressure, and without a referendum."]
      ]},
      "Russia’s government called the enlargement a threat and warned against moving NATO troops to the two countries. The Finnish and Swedish governments answer that Russia’s own war changed their minds. The longer debate about NATO’s enlargement is in *Life in the Soviet bloc, and what came after*, and the war itself is in *Understanding today’s wars*."
    ]},
    {h:"Two promises, read closely", body:[
      "Europe has two written promises of defense. People often think that they know what they say. So let’s read them slowly.",
      {table:[
        ["","NATO, Article 5 (1949)","EU, Article 42.7 (in force since 2009)"],
        ["When?","An armed attack on a member in Europe or North America","Armed aggression on a member state’s territory"],
        ["What must the others do?","Each one takes the action that it *deems necessary*, which can include armed force","They owe aid and assistance *by all the means in their power*"],
        ["Any exceptions?","Each country follows its own constitution","It respects the special position of neutral members, and says that NATO remains the basis of defense for its members"],
        ["When has it been used?","After the attacks on the United States of September 11, 2001","By France, after the attacks in Paris of November 2015"]
      ]},
      "Two surprises come out of a slow reading. NATO’s promise is not automatic war: each government decides how it will help. And the EU’s words sound stronger than NATO’s, but the EU has no joint command of the same kind behind them. A [[eura-mutual-defense-clauses|mutual defense clause]] is more than its text. Troops, plans and trust give it weight. In April 2026, amid doubts about US support, EU leaders asked for a plan of how their own clause would work in practice.",
      "Of the 27 EU members, 23 are also in NATO. The other four are Austria, Cyprus, Ireland and Malta."
    ]},
    {h:"Who pays, and who leads?", body:[
      "In 2014, only three NATO members spent 2% of GDP or more on defense. By 2026, NATO estimated that nearly all of its members did. At a summit in The Hague in June 2025, the allies set a much higher goal: 5% by 2035. Of this, 3.5% is for the armed forces and up to 1.5% for things such as bridges, networks and cyber defense. Spain’s government said that it could meet its duties with less. The EU also created a loan program for its members’ defense, called SAFE.",
      "Behind the numbers there is a larger question. Since 1949, Europe has depended on the United States. Could it defend itself alone? This goal is often called **[[eura-strategic-autonomy|strategic autonomy]]**, and scholars disagree about it. Hugo Meijer and Stephen Brooks (2021) argued that Europe couldn’t replace the United States soon, because its armies lack key abilities and its governments see different dangers. A year earlier, Barry Posen (2020) had come to a different answer. In his analysis, Europeans were in a better position to defend themselves than many people think.",
      "Others question the goal itself. Peace groups and some economists say that 5% will take money from hospitals and climate work, and that more weapons can make neighbors more afraid. Governments near Russia reply that a war would cost far more."
    ]},
    {h:"What it means in daily life", body:[
      {list:[
        "**A closed road.** Finland closed all its road crossings to Russia in December 2023. Its government said that Russia was sending migrants to the border on purpose, which Russia denied. In December 2026 they were still closed. Many of Finland’s Russian speakers have parents or grandparents on the other side, and have protested. Lawyers have asked how people can now apply for asylum there.",
        "**A people in four states.** The Sámi live in Norway, Sweden, Finland and Russia. After the Cold War, groups from all four countries came together in the Saami Council. In April 2022, the Council put its work with the member groups in Russia on hold. People lost meetings that had united them for thirty years.",
        "**New neighbors.** In October 2026, 4.38 million people who had fled Ukraine had [[temporary-protection|temporary protection]] in the EU. The largest numbers were in Germany and Poland. They have the right to work, study and see a doctor. The EU has extended this protection until March 2028.",
        "**A letter from the state.** In late 2024, every household in Sweden received a booklet on what to do in a crisis or war. Much of it is about water, food that needs no cooking, a radio and checking on the neighbors.",
        "**Service.** Some countries have brought back military service or widened it. In Denmark, women have been called up on the same terms as men since July 2025."
      ]},
      {key:"Security is decided in parliaments and at summits. But families, schools and border towns feel the results, on every side of a border."}
    ]},
    {h:"Your turn", body:[
      "Read these three imaginary statements by governments. In your notes, write whether each state sounds neutral, non-aligned or allied, and underline the words that told you.",
      {ol:[
        "“Our constitution forbids us to join a military alliance or to allow foreign bases.”",
        "“An attack on our partners is an attack on us, and we have troops in their country to prove it.”",
        "“We belong to no alliance. But we train with our neighbors, and we have joined the sanctions.”"
      ]}
    ]},
    {h:"Check Your turn", body:[
      {ol:[
        "**Neutral.** The words “constitution forbids” and “foreign bases” are the clue. Austria’s neutrality law of 1955 says something close to this.",
        "**Allied.** There is a promise of help in both directions, with troops behind it.",
        "**Non-aligned.** The state has no alliance, but it isn’t neutral in politics. Finland and Sweden could have said this in 2021."
      ]},
      "If this lesson felt heavy, stop here for today and do something kind for yourself. A swim is a good choice."
    ]},
    {h:"Where you’ll see this", body:[
      {table:[
        ["Where","What to notice"],
        ["Headlines such as “Article 5 triggered?”","A drone over a border isn’t enough by itself. The allies must first agree that there has been an armed attack."],
        ["Charts of defense spending","Check if the figure is in money or in percent of GDP, and if it’s real spending or a plan."],
        ["Signs in Helsinki","A blue triangle in an orange square marks a shelter, often beside a parking garage."]
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[
        ["Misconception","Closer to the truth"],
        ["Article 5 means that all members must send soldiers.","Each member decides what action is necessary."],
        ["Finland and Sweden were neutral until 2022.","They had called themselves non-aligned since the 1990s, and they shared the EU’s foreign policy."],
        ["The EU and NATO have the same members.","23 states are in both. Austria, Cyprus, Ireland and Malta are only in the EU; Norway, Türkiye and the UK are only in NATO."]
      ]}
    ]},
    {h:"Key terms", body:[
      {terms:["eura-neutrality","eura-military-non-alignment","eura-mutual-defense-clauses","eura-strategic-autonomy","temporary-protection"]}
    ]}
   ],
   try:[
    {id:"e4u28-l6-x1", after:1, type:"sort", q:"Sort these European countries as of December 2026.", buckets:["In the EU and in NATO","In the EU, not in NATO","In NATO, not in the EU"], items:[
      {t:"Finland", b:0, why:"Finland has been in the EU since 1995 and in NATO since April 2023."},
      {t:"Sweden", b:0, why:"Sweden has been in the EU since 1995 and in NATO since March 2024."},
      {t:"Austria", b:1, why:"Austria is in the EU, but neutrality has been part of its law since 1955."},
      {t:"Ireland", b:1, why:"Ireland is one of four EU members outside NATO."},
      {t:"Norway", b:2, why:"Norway was a founder of NATO, but its voters rejected the EU twice."},
      {t:"Türkiye", b:2, why:"Türkiye has been in NATO since 1952. It’s only a candidate for the EU."},
      {t:"Estonia", b:0, why:"Estonia joined both in 2004."}
    ]},
    {id:"e4u28-l6-x2", after:2, type:"order", q:"Put these steps in order.", items:[
      {t:"Austria makes its neutrality law", why:"Austria made this law in 1955."},
      {t:"Finland and Sweden join the EU", why:"Both countries joined the EU in 1995."},
      {t:"NATO uses Article 5 for the first time", why:"NATO used it in 2001, after the attacks of September 11."},
      {t:"Finland and Sweden apply to join NATO", why:"Both countries applied in May 2022."},
      {t:"Finland joins NATO", why:"Finland joined on April 4, 2023."},
      {t:"Sweden joins NATO", why:"Sweden joined on March 7, 2024, after Türkiye and Hungary had approved."}
    ]},
    {id:"e4u28-l6-x3", after:3, type:"mcq", q:"What does NATO’s Article 5 ask of each member after an armed attack on another?", options:[
      {t:"To send troops at once, without a decision at home", why:"The text lets each member choose what kind of action to take."},
      {t:"To take the action that it deems necessary", ok:true, why:"The action can include armed force, but it doesn’t have to."},
      {t:"To ask the UN Security Council for permission first, and to wait for its answer", why:"Members must report their actions to the Security Council, but they don’t need permission to defend themselves."},
      {t:"To pay a fixed sum into a common war fund", why:"Article 5 doesn’t mention any payment."}
    ]},
    {id:"e4u28-l6-x4", after:3, type:"match", q:"Match each phrase or fact to the right promise or policy.", pairs:[
      ["“by all the means in their power”","The EU’s Article 42.7","Article 42.7 also respects the position of neutral members."],
      ["“deems necessary”","NATO’s Article 5","In NATO, each ally chooses its own action."],
      ["A law that forbids foreign bases","Austria’s neutrality","Austria’s law dates from 1955."],
      ["Loans to members for defense","The EU’s SAFE program","The EU created SAFE in 2025."]
    ]},
    {id:"e4u28-l6-x5", after:4, type:"number", q:"A country has a GDP of 300 billion euros and spends 2% of it on defense. Its goal is 3.5% for the armed forces. By how many billion euros a year must its spending rise, if GDP stays the same?", answer:4.5, tol:0.01, unit:"billion euros", why:"The country spends 2% of 300, which is 6. Its goal is 3.5% of 300, which is 10.5. The difference is 10.5 − 6 = **4.5 billion euros** a year.", wrongs:[
      {v:10.5, tol:0.01, why:"You found the whole new budget. The question asks how much it must rise."},
      {v:1.5, tol:0.01, why:"You found the difference in percentage points. Now take 1.5% of 300 billion."}
    ], hint2:"Find 1.5% of 300, or work out both budgets and subtract."},
    {id:"e4u28-l6-x6", after:5, type:"spot", q:"Read this post from December 2026. Tap the parts that are wrong or unfair.", ask:"is wrong or unfair", parts:[
      {t:"Finland joined NATO in April 2023, and Sweden in March 2024.", flag:false, why:"Both dates are right."},
      " ",
      {t:"All Russian speakers in Finland support the war.", flag:true, why:"The sentence is unfair and false. The language that people speak doesn’t tell you their politics, and a people isn’t the same as its government."},
      " ",
      {t:"More than four million people from Ukraine have temporary protection in the EU.", flag:false, why:"The number was 4.38 million in October 2026."},
      " ",
      {t:"Ireland left the EU to stay neutral.", flag:true, why:"Ireland is still an EU member. The EU treaty respects its policy of neutrality."},
      " ",
      {t:"Scholars disagree about whether Europe could defend itself without the United States.", flag:false, why:"Scholars do disagree. Meijer and Brooks give one answer, and Posen gives another."}
    ]},
    {id:"e4u28-l6-x7", after:7, type:"explain", q:"Explain to a friend why some Swedes supported joining NATO and others opposed it. Don’t say who was right.", size:"4–6 sentences", model:"Supporters pointed out that Russia had attacked Ukraine, a neighbor that was in no alliance. They thought that a written promise of help was safer than cooperation without one, and that defense in the Baltic Sea is easier to plan together. Opponents said that Sweden had stayed out of wars for about two hundred years without an alliance. They feared being drawn into other countries’ conflicts, and they thought that Sweden could work better for peace and nuclear disarmament from outside. Some also disliked that the decision was made quickly and without a referendum. Sweden applied in May 2022 and became a member in March 2024.", points:["Gives at least one reason that supporters used","Gives at least one reason that opponents used","Uses words that both sides could accept","Gives no verdict"]}
   ],
   apply:{
    intro:"Choose the task that suits you today. Neither one asks you to look at pictures of war.",
    tasks:[
     {t:"Read a promise in the original", how:[
       "Open the North Atlantic Treaty on NATO’s website and find Article 5. Then open Article 42 of the Treaty on European Union on EUR-Lex and find paragraph 7.",
       "For each, write one verb that shows what the others must do.",
       "Write one sentence on the difference that surprised you."
     ], write:"NATO’s verb… the EU’s verb… I was surprised that…"},
     {t:"Look at a calm kind of preparation", how:[
       "Find your own country’s or city’s official advice for power cuts, storms or other emergencies.",
       "Note three things that it says to keep at home.",
       "Note one thing that it says about helping neighbors, or write that it says nothing about this."
     ], write:"Three things… neighbors… source and date…"}
    ],
    proof:"Two verbs from two treaties and one comparison. Or a short, sourced list from official advice."
   },
   sources:[
    {t:"Finland’s Ministry for Foreign Affairs, thisisFINLAND: Helsinki underground, where the city plays, swims and shelters", url:"https://finland.fi/life-society/helsinki-underground-where-the-city-plays-swims-and-shelters/"},
    {t:"NATO, The North Atlantic Treaty (April 4, 1949)", url:"https://www.nato.int/en/about-us/official-texts-and-resources/official-texts/1949/04/04/the-north-atlantic-treaty"},
    {t:"European External Action Service (2022), Article 42(7) TEU: The EU’s mutual assistance clause, with the text", url:"https://www.eeas.europa.eu/eeas/article-427-teu-eus-mutual-assistance-clause_en"},
    {t:"Congressional Research Service (2024), NATO Enlargement to Sweden and Finland, IN11949", url:"https://www.everycrsreport.com/reports/IN11949.html"},
    {t:"Meijer, H. and Brooks, S. G. (2021), Illusions of Autonomy: Why Europe Cannot Provide for Its Security If the United States Pulls Back, International Security 45(4): 7–43", url:"https://doi.org/10.1162/isec_a_00405"},
    {t:"Posen, B. R. (2020), Europe Can Defend Itself, Survival 62(6): 7–34", url:"https://doi.org/10.1080/00396338.2020.1851080"},
    {t:"Eurostat (December 22, 2026), Temporary protection for 4.38 million in October 2026", url:"https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261222-3"},
    {t:"NATO (July 2026), Defence Expenditure of NATO Countries: tables", url:"https://www.nato.int/content/dam/nato/webready/documents/finance/def-exp-2026-en.pdf"}
   ]
  }
  ],
  checkpoint:["e4u28-q02","e4u28-q05","e4u28-q10","e4u28-q12","e4u28-q16","e4u28-q19","e4u28-q23","e4u28-q27","e4u28-q30","e4u28-q33","e4u28-q36","e4u28-q39"],
  cpBank:[
   {id:"e4u28-cp01", lesson:"e4u28-l1", level:1, q:"Lena lives in Zurich, in a country that isn’t in the EU. She takes a train to Milan, and nobody asks for her passport. Why not?", options:[
     {t:"Switzerland is a member of the euro area", why:"Switzerland has its own money, the franc."},
     {t:"Switzerland and Italy are both in Schengen", ok:true, why:"Some countries outside the EU are in Schengen too, and Switzerland is one of them."},
     {t:"Italy never checks trains from any country, because it’s an EU founder", why:"Italy was a founder of the EU, but this has nothing to do with border checks."},
     {t:"Both countries are in the Council of Europe", why:"Both countries are members, but the Council of Europe doesn’t remove border checks."}]},
   {id:"e4u28-cp02", lesson:"e4u28-l1", level:3, q:"A schoolbook says: “Nature has drawn the eastern border of Europe.” Which correction is best?", options:[
     {t:"“The border is the river Don, as the Greeks knew.”", why:"The sentence only replaces one old convention with another."},
     {t:"“Europe has no mountains in the east.”", why:"There are mountains in the east: the Urals."},
     {t:"“Scholars of the 1700s chose the Urals, and the choice suited the Russian empire.”", ok:true, why:"This correction says who chose the line, when they chose it and why it was useful."},
     {t:"“The border was fixed by a vote of all the member states of the European Union in 1957.”", why:"There was no such vote, and the EU didn’t exist yet in 1957."}]},
   {id:"e4u28-cp03", lesson:"e4u28-l2", level:1, q:"An EU law tells countries to cut food waste by a certain date, but each country may choose its own way. What kind of law is it?", options:[
     {t:"A regulation", why:"A regulation would work directly, with the same words in every country."},
     {t:"A directive", ok:true, why:"A directive sets the goal and lets each country choose the method."},
     {t:"A trilogue", why:"A trilogue is a meeting, not a law."},
     {t:"A citizens’ initiative that has been signed by at least one million people", why:"A citizens’ initiative only asks for a proposal. It isn’t a law."}]},
   {id:"e4u28-cp04", lesson:"e4u28-l2", level:2, q:"In the story of the charger law, which step took the longest?", options:[
     {t:"The vote in the Council in October 2022", why:"The vote only took a day."},
     {t:"The bargaining between the three institutions in the spring of 2022", why:"The bargaining took a few weeks."},
     {t:"The years of relying on a voluntary agreement", ok:true, why:"More than ten years passed between the promise of 2009 and the Parliament’s call for a law."},
     {t:"Printing the law in 24 languages", why:"The printing took weeks at most."}]},
   {id:"e4u28-cp05", lesson:"e4u28-l3", level:2, q:"Which pair of countries was slowed down on the way to the EU by a dispute with one member state?", options:[
     {t:"Croatia and North Macedonia", ok:true, why:"Slovenia blocked Croatia for months. Greece and Bulgaria blocked North Macedonia for years."},
     {t:"Norway and Iceland", why:"In Norway and Iceland, the countries’ own voters said no."},
     {t:"Greenland and the United Kingdom", why:"Greenland and the UK left. Nobody blocked their way in."},
     {t:"Switzerland and Liechtenstein, which have both been candidates since the early 1990s", why:"Neither of these two is a candidate."}]},
   {id:"e4u28-cp06", lesson:"e4u28-l3", level:3, q:"In December 2026, a friend writes: “Ukraine has opened all six clusters, so it has nearly finished.” What is the best answer?", options:[
     {t:"“Yes, only the signature is missing.”", why:"Ukraine still has to close the chapters, and every member must ratify the treaty."},
     {t:"“Opening is the start of the work: chapters must close, and all members must agree and ratify.”", ok:true, why:"When a cluster opens, the talks about it can begin. There’s still a lot to do after that."},
     {t:"“No, because clusters are opened only after a country has joined.”", why:"Clusters are opened during the talks, before a country joins."},
     {t:"“No, Ukraine never applied.”", why:"Ukraine applied in February 2022."}]},
   {id:"e4u28-cp07", lesson:"e4u28-l4", level:1, q:"Why does a euro country in a slump have fewer tools than Sweden?", options:[
     {t:"It can’t change its own interest rate or let its own currency fall", ok:true, why:"Sweden has both of these tools, because it has its own central bank and the krona."},
     {t:"It has no parliament", why:"Every euro country has a parliament, and it decides on the national budget."},
     {t:"It isn’t allowed to spend any public money until the slump is over", why:"A euro country may still spend money, as long as it keeps to the fiscal rules."},
     {t:"It must close its borders", why:"A country doesn’t have to close its borders because of a slump."}]},
   {id:"e4u28-cp08", lesson:"e4u28-l4", level:3, q:"A politician says: “Our EU neighbors get rich from our money. The EU takes most of our taxes.” Which fact helps most to check the second sentence?", options:[
     {t:"The euro has 21 members", why:"The number of euro members tells you nothing about taxes."},
     {t:"The EU budget is about 1% of the EU’s yearly income", ok:true, why:"The EU budget is so small that most taxes must stay in the national budgets."},
     {t:"NextGenerationEU was agreed after four days and nights of talks in Brussels in July 2020", why:"The talks did go like this, but it doesn’t tell you how much tax goes to the EU."},
     {t:"Greece and Italy have high debts", why:"Debts are a different question."}]},
   {id:"e4u28-cp09", lesson:"e4u28-l5", level:2, q:"Two countries have the same share of older people. In one, families do most of the care. In the other, public services do. What does this show?", options:[
     {t:"One of the two must have counted its older people wrongly", why:"Both countries could have counted correctly."},
     {t:"Aging brings a question, and countries answer it differently", ok:true, why:"Both countries are aging, but they’ve chosen different ways to deal with it. Welfare types help you to ask about such differences."},
     {t:"The country with public services will always have more children", why:"The number of children doesn’t follow from who cares for older people."},
     {t:"Families in the second country don’t care about their parents or grandparents at all", why:"You can’t know people’s feelings from this, so it’s an unfair guess."}]},
   {id:"e4u28-cp10", lesson:"e4u28-l5", level:3, q:"Which study plan would best test whether decline causes votes for protest parties?", options:[
     {t:"Interview one angry voter", why:"One voter can give you ideas, but you can’t test them with a single interview."},
     {t:"Compare many regions over time, including declining ones where protest parties stayed small", ok:true, why:"The regions that don’t fit the idea are the real test."},
     {t:"Read the protest parties’ own posters and count how often the word “decline” appears", why:"The posters show you what the parties say, not why people vote for them."},
     {t:"Study only regions where such a party won", why:"If you leave out the other regions, you have nothing to compare."}]},
   {id:"e4u28-cp11", lesson:"e4u28-l6", level:1, q:"What did Ireland’s parliament vote for in December 2026?", options:[
     {t:"To join NATO", why:"Ireland stayed outside military alliances."},
     {t:"To end the rule that larger groups of soldiers need a UN mandate to go abroad", ok:true, why:"This rule was one part of the “triple lock”."},
     {t:"To write strict neutrality into the constitution, as Swiss voters had done in September", why:"Swiss voters rejected a plan like this, and Ireland didn’t do it either."},
     {t:"To leave the EU’s foreign policy", why:"Ireland still takes part in the EU’s foreign policy."}]},
   {id:"e4u28-cp12", lesson:"e4u28-l6", level:2, q:"A government says: “If an ally is attacked, we will decide what help is necessary.” A journalist writes that it’s breaking Article 5. Is the journalist right?", options:[
     {t:"Yes, since Article 5 demands troops from everyone", why:"Article 5 doesn’t demand troops."},
     {t:"Yes, since only the United States may decide what is necessary in such a case", why:"Each member decides for itself what is necessary."},
     {t:"No: the treaty lets each member take the action that it deems necessary", ok:true, why:"An ally must help, but it can choose how."},
     {t:"No, since Article 5 isn’t part of a treaty", why:"Article 5 is part of the North Atlantic Treaty of 1949."}]}
  ],
  codex:[
   {id:"eura-european-memberships", title:"Europe’s overlapping memberships and borders", aka:["Council of Europe","Where does Europe end","European Political Community","Urals"], tags:["area studies","Europe","borders"],
    summary:"Why Europe has no single edge, and how the Council of Europe, the EU, Schengen and the euro area differ, as of December 2026.",
    levels:{
     starter:[
      "Europe and Asia share one piece of land, so people had to choose where one ends. Ancient Greek writers used the river Don. Since the 1700s, most maps have used the Ural Mountains. In the Caucasus, atlases still disagree.",
      "In daily life, memberships matter more than mountains. The **Council of Europe** (46 members) looks after human rights. The **EU** (27) makes shared laws. **Schengen** (29) removes border checks. The **euro area** (21) shares money.",
      "A country can be in one and not in another. Norway is in Schengen but not in the EU. Ireland is in the EU and uses the euro, but it isn’t in Schengen. Türkiye is in the Council of Europe, but in none of the other three.",
      {key:"Before you answer “Is it in Europe?”, ask “Which Europe?”"}
     ],
     builder:[
      "**The Council of Europe** was founded in 1949. Its best-known part is the [[european-court-of-human-rights|European Court of Human Rights]] in Strasbourg. Russia joined in 1996 and was expelled on March 16, 2022. It is easily confused with the *European Council* (EU leaders) and the *Council of the EU* (EU ministers).",
      "**The EU reaches beyond the continent.** Nine outermost regions, such as French Guiana, Réunion and the Canary Islands, belong to a member state and to the EU. Greenland, a part of the Kingdom of Denmark, left in 1985.",
      "**Who may apply?** Article 49 of the EU treaty says “any European State” that respects the Union’s values, without a definition. Morocco applied in 1987, and its application went no further. The reason usually given is that it wasn’t a European state. Türkiye’s right to apply wasn’t questioned, although its talks later stopped.",
      "**How to use this.** When you read a figure for “Europe”, find the list of countries. EU-27, euro area and Council of Europe give very different totals.",
      {tip:"Memberships change. Check each organization’s own page and write down the date."}
     ],
     pro:[
      "**The line as an idea.** Mark Bassin (1991) argued that the Ural boundary, a proposal of the 1700s linked with Strahlenberg and Tatishchev, served Russia’s new picture of itself as a European empire with an Asian colony. Russian writers later used the same line to argue the opposite: that Russia is a world of its own.",
      "**Names as politics.** Larry Wolff (1994) placed the invention of “Eastern Europe” in the Enlightenment. Maria Todorova (1997) separated *Balkanism* from Said’s Orientalism: the Balkans were pictured as an incomplete part of the self, not as an opposite. Milan Kundera’s essay on Central Europe (1983) helped to loosen Cold War labels. It was criticized for moving the border of “the East” instead of removing it.",
      "**Eligibility as practice.** In 1994 the Council of Europe’s Parliamentary Assembly (Recommendation 1247) opened the door to Armenia, Azerbaijan and Georgia, and linked it to their cultural ties and their own wish. Constructivists read such decisions as moments in which institutions make a region while claiming to describe it.",
      "**Overlap has effects.** Different circles bring different duties. A Georgian citizen can take a case to Strasbourg but has no EU free movement. Since 2022, the European Political Community has brought together leaders from inside and outside the EU, without a treaty. See also {{place-and-region}}."
     ]},
    related:["regional-organizations","place-and-region","eura-eu-enlargement","regional-human-rights-systems"],
    sources:[{t:"Council of Europe, Member states", url:"https://www.coe.int/en/web/portal/members-states"},{t:"Bassin, M. (1991), Russia between Europe and Asia, Slavic Review 50(1)", url:"https://www.cambridge.org/core/journals/slavic-review/article/russia-between-europe-and-asia-the-ideological-construction-of-geographical-space/996348C69B46B1B5694E0D67DE2427EB"},{t:"European Parliament, Fact sheet: Outermost regions", url:"https://www.europarl.europa.eu/factsheets/en/sheet/100/outermost-regions-ors-"}], checked:"2026-12"},
   {id:"eura-eu-lawmaking", title:"How an EU law is made", aka:["ordinary legislative procedure","directive","regulation","trilogue","common charger"], tags:["EU","law","institutions"],
    summary:"The steps from a proposal to a law in the shops, the difference between directives and regulations, and the debate about democracy in the EU.",
    levels:{
     starter:[
      "Most EU laws need three bodies. The **European Commission** writes a proposal. The **European Parliament**, elected by voters, changes it and votes. The **Council of the EU**, with one minister from each government, does the same. If the last two don’t agree on a text, there is no law.",
      "A **regulation** works directly in every country. A **directive** sets a goal, and each country changes its own law to reach it.",
      "The common charger is a good example. The Commission proposed it in 2021, the Parliament and the Council passed it in 2022, and new phones have had to follow it since December 28, 2024.",
      {key:"A proposal isn’t a law. Ask which step the news is about."}
     ],
     builder:[
      "**The steps.** (1) Ideas, comments and an impact assessment. (2) A proposal by the Commission. (3) National parliaments have eight weeks to object if the EU goes too far ([[subsidiarity]]). (4) The Parliament’s committee and the Council each agree on changes. (5) Small teams bargain in *trilogues*. (6) Both bodies vote on the shared text. (7) Publication in 24 languages. (8) For a directive, national laws by a deadline.",
      "**Reading a name.** In *Directive (EU) 2022/2380 of the European Parliament and of the Council*, you can see the type, the year, the number and who passed it. The full text is free on EUR-Lex.",
      "**Majorities.** In the Council, most laws need 55% of the states (15 of 27) with at least 65% of the EU’s population. Tax and most foreign policy decisions still need everyone.",
      "**Taking part.** People can vote, comment on the “Have your say” website, write to the Ombudsman, send a petition, or join a European Citizens’ Initiative with one million signatures from at least seven countries."
     ],
     pro:[
      "**The democratic deficit.** Andrew Moravcsik (2002) argued that the worry is exaggerated: the EU is tightly checked by governments, courts and national parliaments, and deals mostly with matters that many states also give to expert bodies. Andreas Follesdal and Simon Hix (2006) replied that democracy also needs open competition over leaders and policies, which European elections hardly offer.",
      "**Trilogues.** Many laws pass at an early stage after informal bargaining: 72% of the files that the two bodies decided together in 2004–2009. Christine Reh and colleagues (2013) found that lawmakers choose this path more often when many people take part, the workload is high or the file is complex. Critics worry about openness and about the influence of a few negotiators. Defenders point to speed, and to the public votes that follow.",
      "**After adoption.** Law on paper differs from law in use. The Commission can take a state to the Court of Justice if it copies a directive late or badly. Researchers on compliance ask whether a state can’t follow the rule, doesn’t want to, or was never clear about what it meant.",
      "**Effects outside.** Firms sometimes follow EU rules everywhere, because one product line is cheaper than two. The data and AI cases are compared in *Governing technology* (Unit 13)."
     ]},
    related:["regional-organizations","eura-european-memberships","executives-and-bureaucracies"],
    sources:[{t:"Directive (EU) 2022/2380, EUR-Lex", url:"https://eur-lex.europa.eu/eli/dir/2022/2380/oj"},{t:"Follesdal, A. and Hix, S. (2006), Why There Is a Democratic Deficit in the EU, JCMS 44(3)", url:"https://doi.org/10.1111/j.1468-5965.2006.00650.x"},{t:"Reh, C. and others (2013), The Informal Politics of Legislation, Comparative Political Studies 46(9)", url:"https://doi.org/10.1177/0010414011426415"}], checked:"2026-12"},
   {id:"eura-eu-enlargement", title:"Joining and leaving the EU", aka:["enlargement","accession","candidate countries","Copenhagen criteria","Brexit","Article 50"], tags:["EU","enlargement","Western Balkans","Brexit"],
    summary:"The road from application to membership, where each candidate stood in December 2026, and how the United Kingdom left.",
    levels:{
     starter:[
      "Any European state that respects the EU’s values may apply. Then come many gates: candidate status, talks in chapters, a treaty, and ratification in every member state. At most gates, one government can say no.",
      "Croatia was the last to join, in July 2013. North Macedonia has been a candidate since 2005. Montenegro was the most advanced candidate in December 2026.",
      "A member can also leave. The United Kingdom voted for this in June 2016 and left on January 31, 2020.",
      {key:"“Candidate” means that the door exists. It doesn’t say when it will open."}
     ],
     builder:[
      "**The tests.** The Copenhagen criteria of 1993 ask for stable democratic institutions, a working market economy and the ability to carry out EU law, the *acquis*. The cluster on courts and basic rights opens first and closes last.",
      "**December 2026.** Nine candidates: Montenegro and Albania were closing chapters. Ukraine and Moldova had just opened their last clusters. Serbia’s talks were slow. Neither Bosnia and Herzegovina nor North Macedonia had opened a cluster. Türkiye’s talks were frozen, and Georgia’s hadn’t begun. Kosovo had applied but wasn’t a candidate.",
      "**Disputes with one member** can stop everything: Croatia and Slovenia over a bay, North Macedonia and Greece over a name, and then North Macedonia and Bulgaria over history, language and minority rights.",
      "**Saying no.** Norwegian voters did so in 1972 and 1994, and Icelandic voters rejected new talks in August 2026.",
      {tip:"The Council of the EU publishes a dated page for each candidate. Use it before you cite a status."}
     ],
     pro:[
      "**Does conditionality work?** Schimmelfennig and Sedelmeier (2004) found that rules spread when the reward was believable and the cost for governments was low. When either is missing, laws may be passed on paper only. Bieber (2018) described “competitive authoritarianism” in the Western Balkans: elections are held, but the contest isn’t fair. He pointed to weak institutions and to the EU’s weaker influence.",
      "**The reform debate.** Supporters of fast enlargement stress security after 2022. Others want fewer vetoes before the Union grows beyond 30. Proposals for step-by-step entry offer parts of the single market early. Critics fear a permanent waiting room.",
      "**Brexit.** The result was 51.9% to 48.1%, on a turnout of 72%. Hobolt (2016) found strong divisions by education, income and age. Dhingra and Sampson (2022) reviewed studies of the early economic effects, such as higher prices, lower investment and slower growth. Northern Ireland follows some EU rules for goods, so that the land border can stay open (Windsor Framework, 2023).",
      "**Research design.** Compare candidates with similar starting points but different prospects of joining, and check whether change comes before or after a promise. *Case studies, comparison and process tracing* (Unit 3) shows how to choose cases."
     ]},
    related:["regional-organizations","after-the-soviet-union","eura-european-memberships"],
    sources:[{t:"Council of the EU (December 18, 2026), EU opens negotiations with Ukraine and Moldova on the final accession clusters", url:"https://www.consilium.europa.eu/en/press/news/20261218-moldova-and-ukraine-accession-conferences/"},{t:"Schimmelfennig, F. and Sedelmeier, U. (2004), Governance by Conditionality, Journal of European Public Policy 11(4)", url:"https://doi.org/10.1080/1350176042000248089"},{t:"Hobolt, S. B. (2016), The Brexit Vote, Journal of European Public Policy 23(9)", url:"https://doi.org/10.1080/13501763.2016.1225785"}], checked:"2026-12"},
   {id:"eura-euro-and-budgets", title:"One currency, many budgets", aka:["euro area","fiscal rules","Stability and Growth Pact","NextGenerationEU","optimum currency area"], tags:["EU","euro","economics"],
    summary:"What 21 countries share when they share the euro, what they still decide alone, and why common borrowing is debated.",
    levels:{
     starter:[
      "Twenty-one EU countries use the euro. Bulgaria joined them on January 1, 2026. They share one central bank, the ECB, and one main interest rate.",
      "They don’t share one budget. Each country raises its own taxes and pays for its own schools and pensions. The EU’s own budget is only about 1% of the EU’s yearly income.",
      "Because the money is shared, one country’s debts can worry the others. So there are limits: a deficit of 3% and a debt of 60% of GDP.",
      {key:"One interest rate, many budgets: most arguments about the euro begin here."}
     ],
     builder:[
      "**One rate for all.** In 2022, prices rose by 19.4% in Estonia and by 5.9% in France. The ECB had to set one rate for both.",
      "**The rules today.** Since 2024, each country has a spending plan for four or five years, or for up to seven. Since 2025, countries may spend more on defense for some years without breaking the limits. Many countries are above the 60% debt line. Fines are possible, but governments argue long before it comes to that.",
      "**Borrowing together.** In July 2020, EU leaders agreed to borrow up to 750 billion euros (2018 prices) after the pandemic. A little more than half went out as grants.",
      "**Outside the euro.** Denmark has a legal exception. Sweden, Poland, Czechia, Hungary and Romania have promised to join, without a date. Montenegro and Kosovo use the euro without being EU members."
     ],
     pro:[
      "**Theory.** Robert Mundell (1961) asked when regions do well with a single currency: when workers and capital can move between them. Later work added shared budgets and similar economies. The euro area has free movement on paper, but less movement in practice than the United States, and little common money.",
      "**The politics of transfers.** De la Porte and Jensen (2021) found three lines of conflict behind the deal of 2020: money, the rule of law, and goals such as climate and digital policy. It wasn’t simply north against south. The same lines run through the talks on the 2028–2034 budget, which leaders hadn’t settled by December 2026.",
      "**Rules or judgment?** Fixed limits are easy to understand and hard to apply. A deficit can grow because of a recession that no government chose. Critics of the reform of 2024 say that it’s too complex, or too soft. Supporters say that it leaves room for investment.",
      "For the crisis of 2010–2012 and the ECB’s part in it, see {{financial-crises-ipe}}."
     ]},
    related:["financial-crises-ipe","regional-organizations","eura-eu-enlargement"],
    sources:[{t:"European Central Bank, Bulgaria: joining the euro area", url:"https://ecb.europa.eu/euro/changeover/bulgaria/html/index.en.html"},{t:"Regulation (EU) 2024/1263, EUR-Lex", url:"https://eur-lex.europa.eu/eli/reg/2024/1263/oj"},{t:"de la Porte, C. and Jensen, M. D. (2021), The Next Generation EU, Social Policy & Administration 55(2)", url:"https://doi.org/10.1111/spol.12709"}], checked:"2026-12"},
   {id:"eura-european-welfare-states", title:"European welfare states and aging", aka:["welfare regimes","Esping-Andersen","three worlds of welfare","pension age"], tags:["Europe","welfare","aging","sociology"],
    summary:"The main types of welfare state in Europe, what the types hide, and how countries respond to older populations.",
    levels:{
     starter:[
      "Every European state protects people in old age, illness and unemployment. But countries do it differently.",
      "In the **Nordic** countries, most services are for everyone and taxes are high. In **Germany or France**, protection is mostly insurance linked to a job. In the **United Kingdom or Ireland**, many payments are for people with low incomes. In **southern Europe**, families do a lot, and pensions are a large part of spending.",
      "Populations are getting older. In 2025, the EU had about three people of working age for each person of 65 or over.",
      {key:"The types are a way to ask good questions. No country fits one perfectly."}
     ],
     builder:[
      "**The source.** Gøsta Esping-Andersen’s book of 1990 described three “worlds”: liberal, conservative and social democratic. Maurizio Ferrera (1996) added a southern model.",
      "**Spending.** In 2024, social benefits were about 27% of the EU’s GDP, from about 12% in Ireland to about 32% in Finland and France. Ireland’s share looks small partly because its GDP is unusually large and its people are young.",
      "**Responses to aging.** Denmark links its pension age to life expectancy and will reach 70 in 2040. Poland raised its pension age and lowered it again. France raised it in 2023, then stopped the reform for a time. Germany has made it easier to recruit skilled workers from abroad.",
      "**How to compare.** Ask who is covered, who pays, what families must do, and what happens to people with short or broken careers. See {{care-and-pensions}}."
     ],
     pro:[
      "**Decommodification** was Esping-Andersen’s main measure: how far people can live without selling their work. Feminist scholars replied that many women first needed *access* to paid work, and that unpaid care must be part of any measure. Later editions of the debate added services for children and older people.",
      "**The countries that joined after 2004** challenge the types. They combine old insurance systems, reforms of the 1990s and new market elements, and they differ from each other.",
      "**Politics matters.** The same demographic pressure produced agreement in Denmark and conflict in France. Researchers look at how unions and opposition parties are included, how many veto points a system has, and whether voters believe that a sacrifice will be shared.",
      "**Limits of the data.** Spending as a share of GDP depends on GDP, on age and on what is counted. Tax breaks and compulsory private insurance are often missing. Compare results too, such as poverty after transfers."
     ]},
    related:["care-and-pensions","population-ageing-dependency","eura-new-parties-europe"],
    sources:[{t:"Esping-Andersen, G. (1990), The Three Worlds of Welfare Capitalism", url:"https://press.princeton.edu/books/paperback/9780691028576/the-three-worlds-of-welfare-capitalism"},{t:"Ferrera, M. (1996), The “Southern Model” of Welfare in Social Europe, Journal of European Social Policy 6(1)", url:"https://doi.org/10.1177/095892879600600102"},{t:"Eurostat (November 7, 2025), EU social benefits expenditure up 7% in 2024", url:"https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20251107-2"}], checked:"2026-12"},
   {id:"eura-new-parties-europe", title:"New parties in Europe", aka:["radical right","party families","Greens","places that don’t matter","cultural backlash"], tags:["Europe","parties","elections"],
    summary:"Party families that have grown since the 1980s, careful words for them, and four explanations for their rise.",
    levels:{
     starter:[
      "In many European countries, old parties have lost votes and new ones have grown. Researchers sort parties into *families*. Greens, the radical left and the radical right are three that have grown.",
      "The words need care. **Radical** parties want deep change but accept elections. **Extreme** groups reject democracy itself. Many parties reject both labels, so say who uses which word.",
      "Why do people vote for them? Researchers point to the economy, to changing values, to places in decline, and to what the older parties offer.",
      {key:"Describe voters with evidence, not with insults."}
     ],
     builder:[
      "**The size of the change.** After the European elections of June 2024, three groups to the right of the center-right had 187 of 720 seats, about 26%. They disagree with each other on Russia, money and more.",
      "**Four explanations.** *Economy:* the shocks of globalization (Rodrik, 2021). *Culture:* a reaction to quick changes in values (Norris and Inglehart, 2019). *Place:* long decline in some regions (Rodríguez-Pose, 2018). *Supply:* old parties that sound alike or ignore a question.",
      "**In government.** Röth, Afonso and Spies (2018) found that right-wing governments with radical right parties held back from cutting benefits, and were also less ready to loosen the rules on business and work.",
      "**Writing about a party.** Give its own description, the researchers’ class with a source, and one policy that can be checked."
     ],
     pro:[
      "**Concepts.** Cas Mudde’s widely used definition of the *populist radical right* combines nativism (the state should belong to the native group), authoritarianism (strict order) and populism. The PopuList, a peer-reviewed dataset, classifies European parties since 1989 and names its experts. For populism itself, see {{populism-debates}}.",
      "**Weighing the evidence.** Margalit (2019) argued that economic insecurity explains a real but limited share of the vote. It may matter more in deciding close results. Dijkstra, Poelman and Rodríguez-Pose (2020) linked votes critical of the EU to long economic decline, low education and few local jobs. Such studies compare *areas*, so they can’t show what each voter thought.",
      "**Copying.** Do older parties win voters back by taking over tougher positions on immigration? Werner Krause, Denis Cohen and Tarik Abou-Chadi (2023) compared Western European elections and found no evidence that this works.",
      "**Design.** Include cases that don’t fit, such as declining regions with few protest votes. Watch for labels that change between datasets, and for parties that change over time."
     ]},
    related:["populism-debates","eura-european-welfare-states","after-the-soviet-union"],
    sources:[{t:"Rooduijn, M. and others (2024), The PopuList, British Journal of Political Science 54(3): 969–978", url:"https://ideas.repec.org/a/cup/bjposi/v54y2024i3p969-978_24.html"},{t:"Rodrik, D. (2021), Why Does Globalization Fuel Populism? Economics, Culture, and the Rise of Right-Wing Populism, Annual Review of Economics 13", url:"https://doi.org/10.1146/annurev-economics-070220-032416"},{t:"Norris, P. and Inglehart, R. (2019), Cultural Backlash: Trump, Brexit, and Authoritarian Populism, Cambridge University Press", url:"https://doi.org/10.1017/9781108595841"}], checked:"2026-12"},
   {id:"eura-european-security", title:"European security after 2022", aka:["Article 5","Article 42.7","neutrality","Finland and Sweden in NATO","strategic autonomy"], tags:["Europe","security","NATO","neutrality"],
    summary:"Neutral, non-aligned and allied states in Europe, the wording of the two defense promises, and the debate about defending Europe.",
    levels:{
     starter:[
      "A **neutral** state promises to stay out of others’ wars and of alliances. A **non-aligned** state has no military alliance, but may take sides in politics. An **allied** state has promised to help defend others.",
      "After Russia’s full-scale invasion of Ukraine in 2022, Finland and Sweden asked to join NATO. Finland became a member on April 4, 2023, and Sweden on March 7, 2024.",
      "Twenty-three EU states are now in NATO too. Austria, Cyprus, Ireland and Malta are not.",
      {key:"NATO’s Article 5 isn’t automatic war. Each member decides what help is necessary."}
     ],
     builder:[
      "**Two promises.** NATO’s Article 5 (1949) says that an armed attack on one is an attack on all, and each ally takes the action that it deems necessary. The EU’s Article 42.7 speaks of help “by all the means in their power”, and respects neutral members and NATO. The first was used after September 11, 2001, the second by France in 2015.",
      "**Money.** By 2026, NATO estimated that nearly all its members spent 2% of GDP or more. In The Hague in 2025 they set a goal of 5% by 2035: 3.5% for armed forces and up to 1.5% for related needs.",
      "**Changes in neutrality.** In September 2026, Swiss voters rejected a stricter neutrality article. In December 2026, Ireland’s parliament voted to end the rule that larger missions abroad need a UN mandate. The president then asked the Supreme Court to check the law.",
      "**People.** 4.38 million people from Ukraine had temporary protection in the EU in October 2026. Finland’s road border with Russia has been closed since December 2023, which separates families."
     ],
     pro:[
      "**Why did Finland and Sweden move?** Explanations stress the threat after February 2022, a quick change in public opinion, and close cooperation with NATO since the 1990s, which made the last step small. Elgin and Lanoszka (2023) ask what membership adds when partners already work together so closely.",
      "**Could Europe defend itself alone?** Meijer and Brooks (2021) say not soon: key abilities are missing, and governments see different dangers. Posen (2020) judged Europe’s position as better than many people think. Both wrote before the full-scale invasion, so test their arguments against later spending and events.",
      "**Security dilemma.** Steps that one side calls defensive can look threatening to the other. Russia’s government calls NATO’s growth a threat. Its neighbors point out that they asked to join because of Russia’s actions. Describe both claims, and state the documented facts: Russia invaded Ukraine.",
      "**Critical views.** Peace researchers ask what is lost when security means mostly weapons, and who pays. For the law on force, see {{use-of-force-law}}."
     ]},
    related:["use-of-force-law","eura-european-memberships","after-the-soviet-union"],
    sources:[{t:"NATO, The North Atlantic Treaty", url:"https://www.nato.int/en/about-us/official-texts-and-resources/official-texts/1949/04/04/the-north-atlantic-treaty"},{t:"Elgin, K. K. and Lanoszka, A. (2023), Sweden, Finland, and the Meaning of Alliance Membership, Texas National Security Review 6(2)", url:"https://tnsr.org/2023/05/sweden-finland-and-the-meaning-of-alliance-membership/"},{t:"Meijer, H. and Brooks, S. G. (2021), Illusions of Autonomy, International Security 45(4)", url:"https://doi.org/10.1162/isec_a_00405"}], checked:"2026-12"}
  ],
  terms:[
   {id:"eura-council-of-europe", term:"Council of Europe", def:"An organization of 46 European states, founded in 1949, that protects human rights, democracy and the rule of law. It’s separate from the EU.", codex:"eura-european-memberships"},
   {id:"eura-outermost-region", term:"Outermost region", def:"One of nine places far from the European continent, such as French Guiana or the Azores, that belong to an EU member state and to the EU.", codex:"eura-european-memberships"},
   {id:"eura-european-political-community", term:"European Political Community", def:"Regular meetings, since October 2022, of leaders from more than 40 European countries inside and outside the EU. It has no treaty and no staff.", codex:"eura-european-memberships"},
   {id:"eura-central-europe", term:"Central Europe", def:"A name that many people in Czechia, Poland, Hungary, Slovakia and nearby countries prefer to “Eastern Europe”. Its borders are a matter of opinion.", codex:"eura-european-memberships"},
   {id:"eura-directive", term:"Directive (EU)", def:"An EU law that sets a goal for all member states. Each state then changes its own law to reach the goal by a deadline.", codex:"eura-eu-lawmaking"},
   {id:"eura-eu-regulation", term:"Regulation (EU)", def:"An EU law that applies directly, with the same words, in every member state.", codex:"eura-eu-lawmaking"},
   {id:"eura-trilogue", term:"Trilogue", def:"A meeting in which small teams from the European Parliament, the Council and the Commission bargain over one shared text for a law.", codex:"eura-eu-lawmaking"},
   {id:"eura-democratic-deficit", term:"Democratic deficit", def:"The claim that an organization has more power than voters can control. Scholars disagree about how far it’s true of the EU.", codex:"eura-eu-lawmaking"},
   {id:"eura-citizens-initiative", term:"European Citizens’ Initiative", def:"A way for one million EU citizens from at least seven countries to ask the Commission to propose a law. The Commission must answer, but it may refuse.", codex:"eura-eu-lawmaking"},
   {id:"eura-candidate-country", term:"Candidate country", def:"A country whose application to join the EU has been officially accepted as a candidacy by all member states. It has no fixed date for joining.", codex:"eura-eu-enlargement"},
   {id:"eura-copenhagen-criteria", term:"Copenhagen criteria", def:"The tests for joining the EU, agreed on in 1993: stable democratic institutions, a working market economy, and the ability to carry out EU law.", codex:"eura-eu-enlargement"},
   {id:"eura-acquis", term:"Acquis", def:"The whole body of EU law that a new member must apply. For the talks, it’s divided into chapters, most of them grouped in six clusters.", codex:"eura-eu-enlargement"},
   {id:"eura-article-50", term:"Article 50", def:"The part of the Treaty on European Union that lets a member state leave. It gives two years for the talks, unless all agree to more time.", codex:"eura-eu-enlargement"},
   {id:"eura-optimum-currency-area", term:"Optimum currency area", def:"A group of regions that does well with one currency, for example because workers and money can move to where they are needed.", codex:"eura-euro-and-budgets"},
   {id:"eura-fiscal-rules", term:"Fiscal rules (EU)", def:"Shared limits on public finances in the EU: a yearly deficit of up to 3% of GDP, and a debt of up to 60% or falling toward it.", codex:"eura-euro-and-budgets"},
   {id:"eura-common-borrowing", term:"Common borrowing (EU)", def:"Borrowing by the EU itself, to be shared among its members. The largest case so far is NextGenerationEU, agreed on in July 2020.", codex:"eura-euro-and-budgets"},
   {id:"eura-welfare-regime", term:"Welfare regime", def:"The way in which the state, the market and the family share the job of protecting people from risks such as illness, old age and unemployment.", codex:"eura-european-welfare-states"},
   {id:"eura-party-family", term:"Party family", def:"A group of parties in different countries that share main ideas and origins, such as the Greens or the social democrats.", codex:"eura-new-parties-europe"},
   {id:"eura-radical-right", term:"Radical right", def:"Researchers’ name for a party family that wants much less immigration and strong national control, and accepts elections. Many of these parties reject the label.", codex:"eura-new-parties-europe"},
   {id:"eura-welfare-chauvinism", term:"Welfare chauvinism", def:"Researchers’ name for the view that welfare benefits should be mainly, or only, for a country’s own citizens.", codex:"eura-new-parties-europe"},
   {id:"eura-neutrality", term:"Neutrality (of a state)", def:"A state’s promise, often written in its law, to stay out of other states’ wars and of military alliances.", codex:"eura-european-security"},
   {id:"eura-military-non-alignment", term:"Military non-alignment", def:"A policy of belonging to no military alliance, while being free to take sides in politics and to cooperate with others.", codex:"eura-european-security"},
   {id:"eura-mutual-defense-clauses", term:"Mutual defense clause", def:"A part of a treaty that promises help to a member under attack, such as NATO’s Article 5 or the EU’s Article 42.7.", codex:"eura-european-security"},
   {id:"eura-strategic-autonomy", term:"Strategic autonomy", def:"The goal that Europe should be able to act and defend itself without depending on others, above all on the United States.", codex:"eura-european-security"}
  ],
  bank:[
   {id:"e4u28-q01", lesson:"e4u28-l1", level:1, q:"Which body does the European Court of Human Rights belong to?", options:[
     {t:"The European Union", why:"The EU has a different court, the Court of Justice in Luxembourg."},
     {t:"The Council of Europe", ok:true, why:"The Council of Europe has 46 members. All 27 EU countries are among them."},
     {t:"The United Nations", why:"The UN’s main court is the International Court of Justice."},
     {t:"The European Political Community", why:"The European Political Community is a meeting of leaders. It has no court or staff."}]},
   {id:"e4u28-q02", lesson:"e4u28-l1", level:1, q:"What is a small box near the edge of a euro banknote’s map likely to show?", options:[
     {t:"Greenland, because it’s part of Denmark", why:"Greenland left the European Community in 1985 and doesn’t use the euro."},
     {t:"A faraway place that uses the euro", ok:true, why:"The boxes show the Canary Islands and some overseas parts of France."},
     {t:"Iceland", why:"Iceland isn’t in the EU and has its own money."},
     {t:"The Ural Mountains", why:"The Urals aren’t in a box. The map just runs off the paper in the east."}]},
   {id:"e4u28-q03", lesson:"e4u28-l1", level:2, q:"How did the Ural Mountains become the usual edge of Europe on maps?", options:[
     {t:"Scholars of the 1700s proposed them, and mapmakers followed", ok:true, why:"Before that, most maps used the river Don."},
     {t:"The ancient Greeks chose them", why:"The Greeks used the river Tanais, which is called the Don today."},
     {t:"The European Commission drew them on a map when the first six countries joined together", why:"The line is about two hundred years older than the EU."},
     {t:"A measurement proved that the two continents are divided there", why:"There’s no sea or gap between the two continents there, so people had to choose a line."}]},
   {id:"e4u28-q04", lesson:"e4u28-l1", level:2, q:"Türkiye and Morocco both applied to the European Communities in 1987. What was the difference in the answers?", options:[
     {t:"Both were accepted as candidates in that same year", why:"Neither country became a candidate that year. Türkiye had to wait until 1999."},
     {t:"Morocco’s application went no further, but Türkiye’s right to apply wasn’t questioned", ok:true, why:"People usually say that Morocco was turned down because it wasn’t a European state. Türkiye was told that the time wasn’t right."},
     {t:"Türkiye was refused for being outside Europe, and Morocco was asked to wait for economic and political reasons", why:"You have the two countries the wrong way around."},
     {t:"Neither received an answer", why:"Both countries got an answer, and the two answers were very different."}]},
   {id:"e4u28-q05", lesson:"e4u28-l1", level:2, q:"A website says that a train ride needs “no passport check, because both countries are in the EU”. Which pair of countries shows that this reason is wrong?", options:[
     {t:"Germany and Austria", why:"Both countries are in the EU and in Schengen, so you can’t tell which one is the reason."},
     {t:"Norway and Sweden", ok:true, why:"Norway isn’t in the EU, but there’s still no passport check. The real reason is that both countries are in Schengen."},
     {t:"Spain and Portugal", why:"Spain and Portugal are both in the EU and in Schengen, so the reason could still seem right."},
     {t:"Italy and Slovenia", why:"Italy and Slovenia are both in the EU and in Schengen, so they don’t show that the reason is wrong."}]},
   {id:"e4u28-q06", lesson:"e4u28-l1", level:3, q:"Which sentence uses Todorova’s argument correctly?", options:[
     {t:"“The Balkans are Europe’s complete opposite, just as the Orient was for older writers.”", why:"Todorova argued against this. The Balkans were seen as incomplete, not as the opposite of Europe."},
     {t:"“Balkan people invented the word as an insult.”", why:"The insult came from Western writers."},
     {t:"“Western writers pictured the Balkans as an unfinished Europe.”", ok:true, why:"Todorova called this the idea of an incomplete self."},
     {t:"“The Balkans don’t exist on any map.”", why:"Todorova studied how the name was used, not whether the mountains and countries exist."}]},
   {id:"e4u28-q07", lesson:"e4u28-l1", level:3, q:"A report compares “incomes in Europe” but doesn’t define Europe. Why is this a problem?", options:[
     {t:"The average may change a lot if countries such as Ukraine, Türkiye or Russia are included", ok:true, why:"Without a list of countries, the reader can’t check the number or compare it with others."},
     {t:"Europe has an official border, and the report should print it at the top of every page", why:"Europe has no single official border, so the report must say which countries it counts."},
     {t:"Incomes can’t be compared between countries", why:"You can compare incomes if you’re careful about prices and years."},
     {t:"Reports should only use the euro area", why:"A report can use any group of countries, as long as it names them."}]},
   {id:"e4u28-q08", lesson:"e4u28-l2", level:1, q:"Which body has the near-exclusive right to propose an EU law?", options:[
     {t:"The European Parliament", why:"The Parliament can ask for a proposal, as it did in 2020, but it doesn’t write it."},
     {t:"The European Commission", ok:true, why:"The Commission proposed the charger law, for example, in September 2021."},
     {t:"The Council of Europe", why:"The Council of Europe isn’t part of the EU."},
     {t:"The European Ombudsman", why:"The Ombudsman looks at complaints about EU bodies."}]},
   {id:"e4u28-q09", lesson:"e4u28-l2", level:1, q:"What is a trilogue?", options:[
     {t:"A law that is published in three languages at the same time", why:"EU laws are published in 24 languages."},
     {t:"A court with three judges", why:"A trilogue has nothing to do with courts."},
     {t:"A meeting of small teams from the Parliament, the Council and the Commission", ok:true, why:"The teams look for one text that both law-makers can accept."},
     {t:"A vote in three rounds", why:"A trilogue is a negotiation, not a vote."}]},
   {id:"e4u28-q10", lesson:"e4u28-l2", level:2, q:"Which name belongs to a law that works directly in every member state, without national copies?", options:[
     {t:"Directive (EU) 2022/2380", why:"A directive must be put into national law."},
     {t:"Regulation (EU) 2016/679", ok:true, why:"This regulation is the GDPR. It applies directly in every member state."},
     {t:"Directive (EU) 2019/904 on the reduction of the impact of certain plastic products on the environment", why:"The name says that it’s a directive, so each country had to change its own law."},
     {t:"Directive 2014/53/EU", why:"This older law on radio equipment is a directive too."}]},
   {id:"e4u28-q11", lesson:"e4u28-l2", level:2, q:"The Parliament approves a text, but the Council doesn’t. What happens?", options:[
     {t:"The text becomes law, because the Parliament was elected", why:"For most laws, the Parliament and the Council must both agree."},
     {t:"The Commission decides which of them was right and publishes its own version", why:"The Commission can’t decide in place of the Parliament and the Council."},
     {t:"There is no law unless they agree on a text", ok:true, why:"A law needs both of them, so both can shape what’s in it."},
     {t:"The text becomes law only in countries that voted for it", why:"In the ordinary procedure, a law isn’t only for the countries that voted for it."}]},
   {id:"e4u28-q12", lesson:"e4u28-l2", level:2, q:"Maria, a nurse in Malta, wants the EU to propose a new law. What can she do with a European Citizens’ Initiative?", options:[
     {t:"Force the Commission to propose exactly the text that she wrote", why:"The Commission has to answer Maria, but it may say no."},
     {t:"Collect one million signatures with others, from at least seven countries", ok:true, why:"After that, the Commission must consider the request and reply."},
     {t:"Cancel a law that she dislikes", why:"An initiative asks for a proposal. It can’t cancel a law."},
     {t:"Vote in the Council", why:"Only ministers from the national governments vote in the Council."}]},
   {id:"e4u28-q13", lesson:"e4u28-l2", level:3, q:"Which argument did Andrew Moravcsik make in 2002?", options:[
     {t:"The EU is controlled by elected governments, courts and national parliaments, so the worry is exaggerated", ok:true, why:"Moravcsik looked at the controls that already exist."},
     {t:"European elections offer too little real contest", why:"Follesdal and Hix argued something like this when they answered Moravcsik in 2006."},
     {t:"The EU should be closed, because no organization above states can ever be democratic", why:"Moravcsik didn’t want to end the EU."},
     {t:"Trilogues should be shown live", why:"Moravcsik didn’t argue about showing trilogues live."}]},
   {id:"e4u28-q14", lesson:"e4u28-l2", level:3, q:"A headline says: “Brussels bans wood stoves.” In the article, the Commission is “asking for comments on an idea”. What should a careful reader write?", options:[
     {t:"“The EU has banned wood stoves”", why:"Nothing has been decided. There isn’t even a proposal yet."},
     {t:"“The Commission is considering rules; nothing has been proposed”", ok:true, why:"The sentence says who is acting and which step they’ve reached."},
     {t:"“Wood stoves will be banned next year in all 27 countries, unless a national parliament objects in time”", why:"There’s no date and no text yet, so this is a guess."},
     {t:"“The story is false”", why:"The Commission really does have this idea. Only the headline goes too far."}]},
   {id:"e4u28-q15", lesson:"e4u28-l3", level:1, q:"Which country was the last to join the EU, as of December 2026?", options:[
     {t:"Bulgaria", why:"Bulgaria joined in 2007."},
     {t:"Montenegro", why:"Montenegro was the most advanced candidate, but it wasn’t a member yet."},
     {t:"Croatia", ok:true, why:"Croatia joined on July 1, 2013."},
     {t:"Iceland", why:"Icelandic voters rejected new talks in August 2026."}]},
   {id:"e4u28-q16", lesson:"e4u28-l3", level:1, q:"What does the word *acquis* mean in EU enlargement?", options:[
     {t:"The body of EU law that a new member must apply", ok:true, why:"For the talks, the *acquis* is divided into chapters."},
     {t:"The money that a new member receives", why:"New members do receive money, but the word *acquis* means something else."},
     {t:"The vote in which a country’s people decide on joining", why:"A vote like this is called a referendum."},
     {t:"The list of countries that wait", why:"Countries on this list are called candidates."}]},
   {id:"e4u28-q17", lesson:"e4u28-l3", level:2, q:"Why were North Macedonia’s talks blocked again after the change of name in 2019?", options:[
     {t:"Greece asked for a second new name", why:"The dispute with Greece had already been settled."},
     {t:"Bulgaria objected, over history, language and the rights of Bulgarians", ok:true, why:"Under a compromise of 2022, North Macedonia was then asked to change its constitution."},
     {t:"Its voters rejected the EU in a referendum with a very high turnout", why:"There was no referendum like this."},
     {t:"The country had left NATO", why:"North Macedonia joined NATO in 2020."}]},
   {id:"e4u28-q18", lesson:"e4u28-l3", level:2, q:"Which statement about the Irish border after Brexit is correct?", options:[
     {t:"Passports are checked at every crossing", why:"There are no routine checks on the land border."},
     {t:"Northern Ireland left the United Kingdom", why:"Northern Ireland is still part of the UK."},
     {t:"Some goods from Great Britain are checked at Northern Irish ports, so the land border stays open", ok:true, why:"The Windsor Framework of 2023 changed the rules for these checks."},
     {t:"Ireland left the EU together with the UK so that the border could stay open", why:"Ireland is still an EU member."}]},
   {id:"e4u28-q19", lesson:"e4u28-l3", level:2, q:"A minister says: “We are a candidate, so we will be a member in two years.” What is the best comment?", options:[
     {t:"Correct, since candidates have a fixed date", why:"Candidate status doesn’t come with a date."},
     {t:"Impossible, since no candidate has ever joined", why:"Croatia and many other members were candidates first."},
     {t:"Too certain: all members must agree at several more steps", ok:true, why:"For some countries it took a few years to go from candidate to member, and for others more than twenty."},
     {t:"Correct, if the Commission has written a friendly report about the country’s progress this year", why:"The Commission only gives advice. The member states decide."}]},
   {id:"e4u28-q20", lesson:"e4u28-l3", level:3, q:"Which finding would weaken the idea that a believable reward changes candidate countries?", options:[
     {t:"A country reformed its courts soon after receiving a firm date", why:"The date made the reward more believable, and the reforms followed. So this supports the idea."},
     {t:"Several countries reformed just as fast when nobody believed that they would join", ok:true, why:"If nobody believed in the reward, it can’t be the reason for the reforms."},
     {t:"A country stopped its reforms after its talks had been blocked for years by a neighbor", why:"The reward became less believable, and the reforms stopped. So this supports the idea."},
     {t:"Leaders refused a reform that would have cost them power", why:"This fits the second part of the theory, which says that reforms are less likely when they cost leaders too much."}]},
   {id:"e4u28-q21", lesson:"e4u28-l3", level:3, q:"Which sentence about Brexit is fair to both sides?", options:[
     {t:"“Leavers wanted decisions made in London; remainers valued shared influence and free movement.”", ok:true, why:"Each side would accept these reasons as its own."},
     {t:"“Leavers were fooled, and remainers knew the facts.”", why:"The sentence insults one group and praises the other."},
     {t:"“Remainers didn’t love their country, while leavers wanted it to be free again after so many years.”", why:"The sentence questions whether one group is loyal to its country."},
     {t:"“Both sides were equally wrong.”", why:"The sentence judges both sides, but it doesn’t describe what they wanted."}]},
   {id:"e4u28-q22", lesson:"e4u28-l4", level:1, q:"Who sets the main interest rate for Bulgaria since January 2026?", options:[
     {t:"Bulgaria’s parliament", why:"Bulgaria’s parliament decides on the national budget, not on interest rates."},
     {t:"The European Central Bank", ok:true, why:"The ECB sets one rate for all 21 members of the euro area."},
     {t:"The European Commission", why:"The Commission watches budgets and proposes laws."},
     {t:"The German central bank", why:"Germany takes part in the ECB’s decisions, like the others, but it doesn’t set the rate alone."}]},
   {id:"e4u28-q23", lesson:"e4u28-l4", level:1, q:"What are the two best-known numbers in the EU’s fiscal rules?", options:[
     {t:"2% for defense and 1% for the EU budget", why:"The 2% was a NATO goal, and 1% is about the size of the EU budget."},
     {t:"A deficit of 3% and a debt of 60% of GDP", ok:true, why:"Both numbers go back to the Maastricht Treaty."},
     {t:"A deficit of 60% and a debt of 3%", why:"You have the right numbers, but they’re the wrong way around."},
     {t:"An inflation rate of 3% and an unemployment rate of 60%", why:"The rules limit public deficits and debts."}]},
   {id:"e4u28-q24", lesson:"e4u28-l4", level:2, q:"Prices rise by 9% in country A and by 1% in country B. Both use the euro. What is the central bank’s problem?", options:[
     {t:"It must close one of the two countries’ banks", why:"Different prices don’t mean that a country’s banks have to close."},
     {t:"It can set only one rate, which may be too low for A and too high for B", ok:true, why:"In 2022, for example, prices rose by about 19% in Estonia and 6% in France, under the same rate."},
     {t:"It has to choose which country’s flag to print on the notes", why:"Euro banknotes are the same in every country."},
     {t:"It must give B its own currency for as long as prices in A continue to rise so quickly", why:"Country B keeps the euro. The central bank looks at the average of all the members."}]},
   {id:"e4u28-q25", lesson:"e4u28-l4", level:2, q:"Which country stays outside the euro area because of a legal exception?", options:[
     {t:"Poland", why:"Poland has promised to join, but there’s no fixed date."},
     {t:"Sweden", why:"Sweden has no legal exception. Its voters said no in 2003."},
     {t:"Denmark", ok:true, why:"Denmark keeps the krone, which is tied to the euro."},
     {t:"Montenegro", why:"Montenegro uses the euro, although it isn’t an EU member."}]},
   {id:"e4u28-q26", lesson:"e4u28-l4", level:2, q:"What was new about NextGenerationEU?", options:[
     {t:"The EU borrowed on a large scale and gave part of the money as grants", ok:true, why:"EU leaders agreed on this in July 2020."},
     {t:"It replaced all national budgets for the years from 2021 to 2026", why:"The national budgets stayed much larger."},
     {t:"It was paid by the United States", why:"The EU borrowed the money itself."},
     {t:"It ended the euro in two countries", why:"No country left the euro area."}]},
   {id:"e4u28-q27", lesson:"e4u28-l4", level:3, q:"Mundell’s idea of an optimum currency area suggests which question about the euro?", options:[
     {t:"Do all the members have the same language, the same history and the same kind of government?", why:"Things like these may matter for trust, but they aren’t Mundell’s test."},
     {t:"Can workers and money move to where they are needed when one region has a slump?", ok:true, why:"If workers and money can move, a region can recover even without its own currency."},
     {t:"Is the largest member also the oldest?", why:"The age of a country isn’t part of Mundell’s idea."},
     {t:"Do the coins look alike?", why:"The design of the coins doesn’t matter."}]},
   {id:"e4u28-q28", lesson:"e4u28-l4", level:3, q:"“The Netherlands is against solidarity.” How can this sentence about the budget debate be made fairer?", options:[
     {t:"“The Dutch government says that countries which spend should also decide and pay.”", ok:true, why:"The new sentence names the government, not a whole people, and gives the government’s own reason."},
     {t:"“The Dutch are a careful people.”", why:"The sentence makes a claim about national character."},
     {t:"“The Netherlands is right, because the southern countries have always spent too much money.”", why:"The sentence is still unfair. It’s only unfair to the other side now."},
     {t:"“Nobody knows what the Netherlands thinks.”", why:"The Dutch government has often explained its position."}]},
   {id:"e4u28-q29", lesson:"e4u28-l5", level:1, q:"In Esping-Andersen’s types of welfare state, which countries are usually named as social democratic?", options:[
     {t:"Germany and Austria", why:"Germany and Austria are usually called conservative."},
     {t:"The United Kingdom and Ireland", why:"The UK and Ireland are usually called liberal."},
     {t:"Denmark and Sweden", ok:true, why:"In these countries, services are for all residents, and taxes are high."},
     {t:"Italy and Greece", why:"Ferrera put Italy and Greece in a southern type."}]},
   {id:"e4u28-q30", lesson:"e4u28-l5", level:1, q:"About how many people of working age were there in the EU in 2025 for each person of 65 or over?", options:[
     {t:"About one", why:"With only one worker for each older person, society would be much older than it is today."},
     {t:"About three", ok:true, why:"This number has been falling for decades."},
     {t:"About six", why:"Six was closer to the truth in the middle of the last century."},
     {t:"About ten", why:"No EU country is that young."}]},
   {id:"e4u28-q31", lesson:"e4u28-l5", level:2, q:"Why did Finland’s baby box become a well-known example of a universal benefit?", options:[
     {t:"Only poor families may ask for it", why:"Only poor families could get it at the start, in 1938. This changed in 1949."},
     {t:"Every expecting mother can get it, whatever the family’s income", ok:true, why:"The mother only has to visit a clinic during the pregnancy."},
     {t:"It’s sold in every supermarket at a price that the government has fixed by law", why:"The baby box is a benefit, so families don’t buy it."},
     {t:"It’s paid for by employers", why:"The state pays for the box."}]},
   {id:"e4u28-q32", lesson:"e4u28-l5", level:2, q:"What did researchers find when they studied governments that included radical right parties in Western Europe (Röth, Afonso and Spies, 2018)?", options:[
     {t:"They ended the welfare state", why:"These governments held back from cuts more than other right-wing governments did."},
     {t:"They held back from cutting benefits, and were less ready to loosen business rules", ok:true, why:"The study compared them with right-wing governments that had no such parties."},
     {t:"They raised benefits for all residents, including people who had arrived in the country very recently", why:"Many of these parties want benefits mainly for citizens, not for everyone."},
     {t:"They changed nothing at all", why:"The study did find clear differences."}]},
   {id:"e4u28-q33", lesson:"e4u28-l5", level:2, q:"How do many researchers separate *radical* from *extreme* parties?", options:[
     {t:"Radical parties are small, and extreme parties are large", why:"The size of a party doesn’t decide this."},
     {t:"Radical parties accept elections, and extreme groups reject democracy itself", ok:true, why:"A careful writer also says who gave a party this label."},
     {t:"Radical parties are on the left, while extreme parties are always on the right of the political scale", why:"People use both words for parties on the left and on the right."},
     {t:"The two words mean the same", why:"Researchers use the two words for different things."}]},
   {id:"e4u28-q34", lesson:"e4u28-l5", level:3, q:"Region X has lost factories and young people for thirty years. In its latest election, a protest party won. What can you conclude?", options:[
     {t:"The decline caused the result", why:"The decline may have helped, but you can’t prove it with one case."},
     {t:"It fits the idea that long decline fuels protest, but check other causes", ok:true, why:"To check other causes, you could look at similar regions that voted differently."},
     {t:"The voters were too old to understand the program", why:"The sentence insults the voters and doesn’t explain anything."},
     {t:"Every region that loses people will vote in this way at the next election, and at the one after that", why:"Portugal and Ireland show that similar regions don’t always vote the same way."}]},
   {id:"e4u28-q35", lesson:"e4u28-l5", level:3, q:"Denmark and France both raised the pension age, but only France had huge protests. Which question helps most to explain it?", options:[
     {t:"How were parties and unions included in the decision?", ok:true, why:"The large Danish parties had agreed on the system. In France, the government passed its law without a final vote in the National Assembly."},
     {t:"Which country has the better food?", why:"Food has nothing to do with pension protests."},
     {t:"Do French people simply like to protest more than other people in Europe do?", why:"The question suggests that the French have a certain national character. This doesn’t explain anything."},
     {t:"Which country is larger?", why:"The size of a country doesn’t explain the protests."}]},
   {id:"e4u28-q36", lesson:"e4u28-l6", level:1, q:"Which of these EU countries was not in NATO in December 2026?", options:[
     {t:"Finland", why:"Finland joined NATO in April 2023."},
     {t:"Sweden", why:"Sweden joined NATO in March 2024."},
     {t:"Austria", ok:true, why:"Neutrality has been part of Austria’s law since 1955."},
     {t:"Estonia", why:"Estonia joined NATO in 2004."}]},
   {id:"e4u28-q37", lesson:"e4u28-l6", level:1, q:"In what way do Helsinki’s underground shelters serve people on an ordinary day?", options:[
     {t:"They’re closed to everyone until there is a war", why:"Many of the shelters are open, and people use them every day."},
     {t:"Many are pools, sports halls or parking garages", ok:true, why:"Under Finnish rules, there are 72 hours to turn them into shelters."},
     {t:"Only soldiers may enter them, and they need written permission from the ministry", why:"The shelters aren’t only for soldiers. In one of them, children learn to swim."},
     {t:"They are museums of the Cold War", why:"The shelters are still part of today’s planning."}]},
   {id:"e4u28-q38", lesson:"e4u28-l6", level:2, q:"Which state fits the term *militarily non-aligned*, but not *neutral*?", options:[
     {t:"One that has promised to help defend its allies", why:"A state that has made this promise is allied."},
     {t:"One whose law forbids it to take any side in wars or to let foreign troops use its land", why:"A law like this is close to neutrality."},
     {t:"One that is in no alliance but joins sanctions and trains with partners", ok:true, why:"Finland and Sweden described themselves this way before 2022."},
     {t:"One that has no army", why:"A state without an army isn’t automatically non-aligned."}]},
   {id:"e4u28-q39", lesson:"e4u28-l6", level:2, q:"What did Türkiye’s government say when it delayed Sweden’s entry to NATO?", options:[
     {t:"Sweden gave space to groups that Türkiye regards as terrorists", ok:true, why:"While Sweden was waiting, it passed a stricter law against terrorism."},
     {t:"Sweden was too far from the Black Sea", why:"Türkiye didn’t talk about the distance."},
     {t:"Sweden should first join the euro area and hold a referendum on its currency", why:"NATO has nothing to do with the euro."},
     {t:"Sweden had no army", why:"Sweden had an army, and an arms industry too."}]},
   {id:"e4u28-q40", lesson:"e4u28-l6", level:2, q:"Which statement about the EU’s Article 42.7 is correct?", options:[
     {t:"It replaces NATO for all EU members", why:"The article says that NATO is still the basis of defense for its members."},
     {t:"It was first used by France in November 2015", ok:true, why:"France used it after the attacks in Paris."},
     {t:"It forces neutral members to send troops to any country that has been attacked", why:"The article respects the special position of neutral members."},
     {t:"It’s only a speech, not a treaty text", why:"The article is part of the Treaty on European Union."}]},
   {id:"e4u28-q41", lesson:"e4u28-l6", level:3, q:"Meijer and Brooks (2021) and Posen (2020) disagree about Europe’s security. What exactly is the disagreement about?", options:[
     {t:"Whether Russia invaded Ukraine in 2022", why:"Both texts were written before the full-scale invasion."},
     {t:"Whether Europeans could defend themselves without the United States", ok:true, why:"The authors judge armies, money and unity differently."},
     {t:"Whether Finland should have built so many shelters under its cities after the Second World War", why:"The authors write about military power, not about shelters."},
     {t:"Whether NATO exists", why:"Nobody doubts that NATO exists."}]},
   {id:"e4u28-q42", lesson:"e4u28-l6", level:3, q:"A post says: “Country Z now spends 5% on defense.” The source says: “Z has agreed to reach 5% by 2035.” What is the mistake?", options:[
     {t:"It treats a promise as present spending", ok:true, why:"Z has a goal for 2035, but the post writes as if Z were already spending the money."},
     {t:"It uses percent instead of euros", why:"It’s normal to measure defense spending as a share of GDP."},
     {t:"It leaves out the names of all the generals who will be responsible for spending the money", why:"The post doesn’t need the names of the generals."},
     {t:"It should say 2%, because no country may promise more", why:"Countries may promise more than 2%. In 2025, all allies agreed on 5%."}]}
  ]
});
