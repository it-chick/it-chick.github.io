/* International Studies · Unit 8 · Soft power, public diplomacy and cultural diplomacy */
ICA.addUnit({
  id:"e4u8", track:"e4", n:8, title:"Soft power, public diplomacy and cultural diplomacy", icon:"🎌",
  blurb:"How states and others try to win hearts and minds abroad, and whether it works. Soft power in depth, with its critics and indices. Public diplomacy from broadcasting to exchanges. Nation branding and cultural industries from Cool Japan to the Korean Wave. The politics of mega-events, heritage and sport. And how to evaluate soft power and write a policy brief about it.",
  goals:[
    "Explain soft power precisely (co-optive power, the faces of power, sources and outcomes, smart power). Weigh its critiques, including sharp power and representational force",
    "Read soft power indices critically: what they measure, how, and what they cannot show",
    "Use Cull’s taxonomy of public diplomacy and the “new public diplomacy” to analyze what governments, broadcasters and exchange programs do",
    "Compare nation branding and cultural-industry policies in Japan, South Korea, China and India. Describe the debates around them neutrally",
    "Analyze mega-events, World Heritage nominations and sports diplomacy as tools and risks for a country’s image",
    "Evaluate claims that soft power “works”, compare cases across regions, and write a clear, balanced policy brief"
  ],
  read:[
    {book:"cullpd", where:"Sections 1 “Definitions” to 6 “PD in the Information Age”", note:"A short, free report by the historian who wrote the standard taxonomy of public diplomacy, with five cases of success and five of failure."},
    {book:"eir", where:"Chapter 2 “Diplomacy” (Stephen McGlinchey) and Chapter 9 “Religion and Culture”", note:"Background on how diplomacy works and how culture enters world politics."},
    {book:"ospol", where:"Chapter 14 “International Relations”, section 14.1 “What Is Power, and How Do We Measure It?”", note:"A gentle refresher on power before Lesson 1."}
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"e4u8-l1", title:"Power and attraction: soft power in depth", minutes:60,
   hook:{q:"Joseph Nye introduced the term “soft power” in a 1990 book. What was that book mainly arguing?", options:["That the United States was in steep decline","That the United States was not in decline, because power was changing shape","That China would soon become the leading soft power","That military force no longer mattered at all"], answer:1, reveal:"**That the United States was not in decline.** In the late 1980s many writers argued that the US was declining, as earlier empires had. Nye’s *Bound to Lead* (1990) answered that power itself was changing. In his view, attraction, which he called soft power, was a growing part of it. A concept now used by governments everywhere began as part of an American debate. This lesson asks what the concept really claims, how scholars criticize it, and how people try to measure it."},
   goals:[
     "Define soft power precisely and place it on Nye’s spectrum from command to co-optive power",
     "Connect soft power to the debate on the faces of power (Dahl, Bachrach and Baratz, Lukes)",
     "Distinguish the sources of soft power from its outcomes, and explain smart power",
     "Explain how the idea traveled, especially in China’s debates",
     "Weigh the main critiques, including Mattern’s representational force and the idea of sharp power",
     "Read soft power indices critically"
   ],
   learn:[
    {h:"From a primer definition to a research concept", body:[
      {lead:"Why do millions of people abroad learn Korean from television dramas, and does it matter to Seoul’s diplomats?"},
      "A one-line reminder from the IR primer: [[soft-power|soft power]] is Joseph Nye’s term for getting what you want through attraction rather than coercion or payment. He called coercion and payment [[hard-power|hard power]] (see {{joseph-nye}}). This lesson takes the concept apart the way a graduate seminar does.",
      "Nye first set out the idea in *Bound to Lead: The Changing Nature of American Power* (1990) and an article titled “Soft Power” in *Foreign Policy* the same year. He developed it fully in *Soft Power: The Means to Success in World Politics* (2004) and revised it in *The Future of Power* (2011). His early phrase was [[co-optive-power|co-optive power]]: “when one country gets other countries to want what it wants”. The contrast was **command power**, getting others to do what you want against their wishes.",
      "So soft power is not about culture as such. It is a claim about **how influence works**: by shaping what others want, so that you need fewer threats and payments."
    ]},
    {h:"A spectrum, and the faces of power", body:[
      "In *Soft Power* (2004) Nye drew power as a spectrum of behavior, not two boxes:",
      {fig:'<svg viewBox="0 0 340 320"><path class="d-ink" d="M70,24 H60 V138 H70" stroke-width="2"/><path class="d-ink" d="M70,156 H60 V270 H70" stroke-width="2"/><text x="32" y="80" text-anchor="middle">Hard</text><text class="s" x="32" y="96" text-anchor="middle">command</text><text x="32" y="212" text-anchor="middle">Soft</text><text class="s" x="32" y="228" text-anchor="middle">co-opt</text><rect class="d-rose" x="84" y="20" width="246" height="56" rx="8" stroke-width="2"/><text x="207" y="43" text-anchor="middle">Coercion</text><text class="s" x="207" y="62" text-anchor="middle">threats, force, sanctions</text><rect class="d-gold" x="84" y="86" width="246" height="56" rx="8" stroke-width="2"/><text x="207" y="109" text-anchor="middle">Inducement</text><text class="s" x="207" y="128" text-anchor="middle">payment, aid, trade deals</text><rect class="d-sage" x="84" y="152" width="246" height="56" rx="8" stroke-width="2"/><text x="207" y="175" text-anchor="middle">Agenda-setting</text><text class="s" x="207" y="194" text-anchor="middle">shaping what is on the table</text><rect class="d-lup" x="84" y="218" width="246" height="56" rx="8" stroke-width="2"/><text x="207" y="241" text-anchor="middle">Attraction</text><text class="s" x="207" y="260" text-anchor="middle">shaping what others want</text><text class="s" x="170" y="306" text-anchor="middle">Nye (2004): one spectrum of power behavior</text></svg>', alt:"Four stacked boxes. From top: coercion (threats, force, sanctions), inducement (payment, aid, trade deals), agenda-setting (shaping what is on the table) and attraction (shaping what others want). A bracket marks the top two as hard or command power and the bottom two as soft or co-optive power.", cap:"Soft power is at the co-optive end. Real policies often mix several kinds."},
      "This connects to an older debate in political science about the [[faces-of-power|faces of power]]:",
      {table:[
        ["Face","Who","The idea"],
        ["First","Robert Dahl, “The Concept of Power” (1957)","A gets B to do something B would not otherwise do"],
        ["Second","Peter Bachrach & Morton Baratz, “Two Faces of Power” (1962)","Power also works by keeping issues off the agenda"],
        ["Third","Steven Lukes, *Power: A Radical View* (1974)","Power can shape people’s very wants and beliefs"]
      ]},
      "Nye linked soft power especially to the second and third faces. But in *The Future of Power* (2011) he argued that each face can be used in harder or softer ways. Note a vocabulary trap. “Agenda-setting” here means shaping the options in a negotiation. It is not the [[agenda-setting|media effect]] of the same name you met in the sociology primer."
    ]},
    {h:"Sources, outcomes and smart power", body:[
      "Nye named three [[sources-of-soft-power|sources of soft power]]. One is a country’s **culture**, where it pleases others. Another is its **political values**, when it lives up to them at home and abroad. The third is its **foreign policies**, when others see them as legitimate.",
      "Two points matter for research. First, sources are **resources, not outcomes**. Having famous films is not the same as winning a vote at the UN. Nye calls the step from one to the other **power conversion**, and it can fail. Second, attraction depends on the **audience**: the same television series can charm one public and offend another.",
      "A third point limits governments: much soft power comes from civil society, companies and artists that no government controls. A state can fund a film festival; it cannot make people love a film.",
      "[[smart-power|Smart power]] means combining hard and soft tools in one strategy. Suzanne Nossel used the phrase in *Foreign Affairs* in 2004. Nye, who says he used it from 2003, co-chaired a Commission on Smart Power in 2007 with Richard Armitage. Military forces doing disaster relief, or aid that builds lasting goodwill, show how “hard” resources can produce attraction. After the earthquake and tsunami of March 2011, for example, US forces in Japan ran a large relief effort called Operation Tomodachi (“friend”). Many observers credited it with improving Japanese views of the alliance.",
      {ex:"Claim: “Country A’s soft power helped it win a port deal in Country B.”\n1. Actor: who exactly? (the government, a company, its film industry?)\n2. Audience: whose views matter? (B’s public, its elites, its port authority?)\n3. Resource: culture, values or policies?\n4. Mechanism: how is attraction supposed to change the decision?\n5. Evidence: what would show the mechanism at work, and what would show that money or pressure did the job instead?", label:"Example: making a soft power claim testable"},
      "Asked this way, many claims turn out to be about inducement (loans, contracts) rather than attraction. That is not a failure of the claim. It is the analysis doing its job."
    ]},
    {h:"How the idea traveled", body:[
      "Few academic concepts have been taken up so widely by governments. China’s debate is the best studied. Wang Huning was then a political scientist and later became a senior Communist Party leader. In a 1993 article he discussed culture as national power and soft power. In 2007 Hu Jintao’s report to the 17th Party Congress called for strengthening culture as part of China’s soft power (软实力, *ruǎn shílì*). From 2013 Xi Jinping urged officials to “tell China’s story well”. Chinese scholars have debated whether soft power rests mainly on culture or on political institutions and diplomacy (see {{chinese-ir-theory}}).",
      "Other governments built their own versions. Japan has its pop-culture diplomacy and Cool Japan (Lesson 3), and South Korea supports its cultural industries. India promotes yoga and its diaspora, and the Gulf states invest in sport and media. Russia’s Russkiy Mir Foundation (founded in 2007) works for the Russian language and Russian speakers abroad. Some states also draw on faith traditions ([[religious-soft-power|religious soft power]]).",
      "Joshua Kurlantzick’s *Charm Offensive* (2007) described China’s soft power in Southeast Asia, including aid and investment. This shows a recurring problem: many writers stretch “soft power” to mean everything that is not military."
    ]},
    {h:"Critiques: is soft power soft, and is it power?", body:[
      "**Too vague.** Todd Hall’s “An Unclear Attraction” (2010) argued that soft power is not a useful analytical category because it mixes very different mechanisms. He proposed studying narrower kinds instead, such as institutional, reputational and representational power.",
      "**Not so soft.** Janice Bially Mattern’s “Why ‘Soft Power’ Isn’t So Soft” (*Millennium*, 2005) argued that attraction is built through language. In her view, it can involve [[representational-force|representational force]]: a narrative that leaves the listener no acceptable way to refuse without threatening their own identity. Her example was the post-2001 framing “either you are with us, or you are with the terrorists”. Constructivists (see {{constructivism}}) found this a powerful reading.",
      "**Derivative or hegemonic.** Some realists see attraction as a by-product of wealth and military success. Some critical and postcolonial scholars see soft power as a nicer name for cultural [[hegemony]] (compare [[cultural-imperialism|cultural imperialism]]). They ask whose culture counts as “attractive”.",
      "**Sharp power.** In November 2017 Christopher Walker and Jessica Ludwig wrote “The Meaning of Sharp Power” in *Foreign Affairs*. Both were at the US-based National Endowment for Democracy, and a report followed in December 2017. They used [[sharp-power|sharp power]] for efforts by authoritarian states, with China and Russia as their main cases, to manipulate and censor rather than attract. Nye accepted the distinction: soft power works through openness, sharp power through deception or coercion. Chinese officials and state media rejected the term as an unfair attack. Some scholars warn that it can blur the line between ordinary public diplomacy and manipulation.",
      {warn:"In a seminar, attribute: “Walker and Ludwig argue…”, “Chinese officials reply…”. Whether a given campaign is soft or sharp power is a judgment that needs evidence about methods, not just about who runs it."}
    ]},
    {h:"Measuring soft power", body:[
      "Rankings make headlines, so read their methods first.",
      {table:[
        ["Index","What it measures","Watch out for"],
        ["Brand Finance Global Soft Power Index (annual since 2020)","A survey of perceptions of all 193 UN members: over 150,000 respondents in over 100 countries in the 2026 edition","Perceptions of the general public and specialists, not influence over policy"],
        ["Anholt-Ipsos Nation Brands Index","Survey of how people in about 20 countries rate 50 nations on six dimensions","A reputation measure, built for marketing"],
        ["Soft Power 30 (Portland, 2015–2019)","Objective data plus polling","Discontinued; weights chosen by the authors"],
        ["Lowy Institute Asia Power Index","Cultural influence as one of eight measures of power in Asia","Regional only; mixes resources and outcomes"]
      ]},
      "As of the 2026 Brand Finance index (released January 2026), the United States ranked first, China second, Japan third and the United Kingdom fourth. In the 2025 Nation Brands Index, Japan ranked first and Germany second, as reported. These figures change every year.",
      "Three problems recur. Indices mostly count **resources or reputations**, not influence. Weights and survey samples shape the result. And small changes in rank often fall within the margin of error. Ask of any index: attractive to whom, measured how, and leading to what?",
      {ex:"**Task:** Imagine a minister says: “Our country ranked third in the world for soft power this year, so our cultural diplomacy is working.” Check the claim, using the Brand Finance Global Soft Power Index 2026, in which Japan ranked third.\n1. First I find what the index measures, because the name doesn’t tell you: it surveys perceptions of all 193 UN members, with over 150,000 respondents in over 100 countries in the 2026 edition, mixing general publics and specialists.\n2. Next I fix the rank and the year, because rankings change every year: in the 2026 edition (released January 2026) the United States ranked first, China second, Japan third and the United Kingdom fourth.\n3. Then I ask what kind of thing the index captures, because Nye separates resources, reputations and outcomes: it measures reputation, not influence over any decision.\n4. Then I ask whether the policy could have caused the rank, because that is the minister’s claim. Perceptions also respond to news, trade, tourism and other states’ actions (the attribution problem of Lesson 5), and a small change in rank may lie within the survey’s margin of error.\n5. Finally I rewrite the claim so that it says only what the evidence supports.\n**Result:** “Japan ranked third in the Brand Finance Global Soft Power Index 2026, a survey of perceptions. That shows a strong reputation abroad; it doesn’t show that cultural diplomacy caused it, or that the reputation changed any foreign government’s decisions.”\n**Common mistake:** treating a rank as an outcome. A perception survey can be one link in a theory of change, not proof that the whole chain worked.", label:"Example: checking a claim built on an index"},
      {terms:["co-optive-power","faces-of-power","sources-of-soft-power","smart-power","representational-force","sharp-power","soft-power-index"]}
    ]}
   ],
   try:[
    {id:"e4u8-l1-x1", type:"sort", q:"Joseph Nye places kinds of power on a spectrum from hard to soft. Where on this spectrum does each action fall?", buckets:["Coercion","Inducement","Agenda-setting","Attraction"], items:[
      {t:"A government threatens tariffs unless a neighbor changes its fishing policy.", b:0, why:"The government threatens a punishment, so this is coercion, the hardest end of the spectrum."},
      {t:"A donor offers a large loan if a country signs a port agreement.", b:1, why:"The donor offers a reward for a decision, which is inducement. The country is paid, not attracted."},
      {t:"A chair of talks drafts the agenda so that a rival’s favorite proposal never comes up for discussion.", b:2, why:"The chair keeps an option off the table, which is agenda-setting. Bachrach and Baratz called this the second face of power."},
      {t:"Students abroad admire a country’s universities and later choose it as a partner.", b:3, why:"The students choose the country because they admire it. Nye sees this kind of attraction as the core of soft power."},
      {t:"A country’s films and music make its way of life look desirable to young people elsewhere.", b:3, why:"When people elsewhere enjoy a country’s culture, they often feel attracted to it. Culture is a classic source of attraction."},
      {t:"A navy blockades a port to force a change of policy.", b:0, why:"The navy uses force to change a policy, and force or the threat of force is coercion."}
    ]},
    {id:"e4u8-l1-x2", type:"match", q:"Match each idea to the scholar or writers who proposed it.", pairs:[
      ["Power as getting B to do what B would not otherwise do","Robert Dahl (1957)","Dahl’s definition is known as the first face of power."],
      ["Power by keeping issues off the agenda","Bachrach & Baratz (1962)","Bachrach and Baratz called this the second face of power."],
      ["Power shaping people’s very wants","Steven Lukes (1974)","Lukes described this third face in *Power: A Radical View*."],
      ["Getting others to want what you want","Joseph Nye (1990)","Nye called this co-optive or soft power in *Bound to Lead*."],
      ["Attraction built through representational force","Janice Bially Mattern (2005)","Mattern made this argument in her *Millennium* article “Why ‘Soft Power’ Isn’t So Soft”."],
      ["Authoritarian influence that manipulates rather than attracts","Walker & Ludwig (2017)","Walker and Ludwig called this sharp power, in *Foreign Affairs* and in a report."]
    ]},
    {id:"e4u8-l1-x3", type:"mcq", q:"Kenji notes that a country has the world’s most-watched streaming dramas, yet it lost an important UN vote. Which idea best explains the gap?", options:[
      {t:"Resources are not outcomes; conversion can fail.", ok:true, why:"Popular dramas are a resource, and winning a vote is an outcome. Nye calls the step between them power conversion, and it can fail."},
      {t:"Soft power does not exist, so the dramas are irrelevant.", why:"This goes too far. The gap shows that resources don’t automatically produce outcomes, but attraction can still matter."},
      {t:"The country must have used sharp power.", why:"The case doesn’t mention any manipulation or censorship. If you want to claim sharp power, you need separate evidence for it."},
      {t:"Popular dramas are hard power.", why:"Popular culture is a soft power resource. Hard power means coercion or payment."}
    ]},
    {id:"e4u8-l1-x4", type:"mcq", q:"Which statement is the best summary of Mattern’s critique of soft power?", options:[
      {t:"Narratives can trap listeners, so attraction can coerce.", ok:true, why:"Mattern says that attraction is built through narratives. With representational force, a narrative threatens the listeners’ identity if they refuse. So soft power can be coercive in its own way, and it “isn’t so soft”."},
      {t:"Soft power is impossible to measure, so it should be dropped.", why:"Hall and others criticized how soft power is measured. Mattern writes about how attraction is produced."},
      {t:"Only authoritarian states use soft power.", why:"Mattern’s main example was a US framing after 2001, and her argument applies to any actor."},
      {t:"Soft power is simply economic power in disguise.", why:"Some realist critiques are closer to this. Mattern’s argument is about language."}
    ]},
    {id:"e4u8-l1-x5", type:"spot", q:"A practice news story reports a soft power ranking. Tap each claim that **goes beyond what such an index can show**.", ask:"goes beyond the evidence", parts:[
      {t:"The country rose from 9th to 7th place in this year’s index.", flag:false, why:"The story just reports the ranking, so this is fine. A small move like this may still be within the margin of error."},
      " ",
      {t:"The index surveyed respondents in more than 100 countries.", flag:false, why:"This sentence describes the method, and readers need to know that."},
      " ",
      {t:"The rise proves that the government’s new culture budget is working.", flag:true, why:"A ranking of perceptions can’t show what caused a change. Many other events could explain the rise."},
      " ",
      {t:"Neighboring governments will now follow its lead on trade.", flag:true, why:"An index of perceptions says nothing about what governments will decide in the future. You’d need separate evidence for that."},
      " ",
      {t:"The country scored highest on the culture and heritage pillar.", flag:false, why:"The story reports one of the index’s sub-scores as a fact, so this is fine."}
    ]},
    {id:"e4u8-l1-x6", type:"number", q:"Practice figures: in a survey, 42% of respondents in Country X had a favorable view of Country Y in 2024, and 51% in 2026. By how many **percentage points** did favorable views rise?", answer:9, tol:0, unit:"percentage points", why:"Subtract the two figures: 51 − 42 = 9 percentage points. You measure a change between two percentages in percentage points.", wrongs:[
      {v:21.4, tol:0.3, why:"You found the relative change, which is a percentage increase: (51 − 42) ÷ 42 ≈ 21%. The question asks for percentage points."},
      {v:93, tol:0, why:"You added the two figures. To find the change, subtract them."}
    ], hint2:"Subtract the earlier percentage from the later one."},
    {id:"e4u8-l1-x7", type:"mcq", q:"A ministry argues that its embassy’s new cultural center is “pure soft power”, while a critic calls it “sharp power”. What would best help you judge between them?", options:[
      {t:"Evidence about its methods: openness or pressure.", ok:true, why:"Is the center open about who runs it, and does it try to censor or pressure anyone? Nye and Walker and Ludwig agree that openness separates soft power from manipulation, so you need evidence about that."},
      {t:"Which country runs it: centers run by some countries are sharp power by definition.", why:"If you judge only by the owner, you’ve already assumed the answer. The two concepts are about methods, so you need evidence about them."},
      {t:"How popular the center’s events are.", why:"Popular events can show you that people are attracted. They can’t tell you whether manipulation is also happening."},
      {t:"Whether the center’s budget is large.", why:"A large budget can pay for attraction or for manipulation, so its size doesn’t help you decide."}
    ]},
    {id:"e4u8-l1-x8", type:"explain", q:"Some accounts of a state’s “soft power” count its aid and investment abroad. Using Nye’s spectrum of power and Todd Hall’s critique, explain why critics say this stretches the concept too far.", size:"3–5 sentences", hint:"Where do payment and aid fall on Nye’s spectrum, and what does soft power claim about how influence works?", model:"Nye drew power as a spectrum. Coercion and inducement (payment, aid, trade deals) are hard or command power; agenda-setting and attraction are soft or co-optive power. Soft power is a claim about how influence works: by shaping what others want. Aid and investment are usually inducements, so calling them soft power stretches the term to mean everything that isn’t military, and hides which mechanism did the work. Aid can sometimes build goodwill, but then you must show that attraction, not payment, changed minds. Todd Hall made a related point: soft power mixes very different mechanisms, so he proposed studying narrower kinds, such as institutional, reputational and representational power.", points:["Places aid and investment on Nye’s spectrum as inducement, a form of hard power", "Explains soft power as influence by shaping what others want", "Explains that stretching the term hides which mechanism did the work", "Gives Hall’s critique and his narrower kinds of power"]}
   ],
   apply:{
    intro:"Test the concept on real material. You need only a browser; no accounts or purchases.",
    tasks:[
     {t:"Two indices, one country", how:[
       "Choose any country. Find its place in the latest Brand Finance Global Soft Power Index and the latest Anholt-Ipsos Nation Brands Index (both publish free summaries).",
       "Note what each index measures and who was surveyed.",
       "Write down one reason the two ranks might differ, and one thing neither can tell you."
     ], write:"Country… Rank in each index and year… What each measures… Why they differ… What neither shows…"},
     {t:"Attraction, to whom?", how:[
       "Pick a film, series, song, food or sport from another country that you enjoy.",
       "Ask yourself: has it changed your view of that country’s government or its foreign policy? Of its people?",
       "Note where the attraction stops, and why. This is power conversion seen from the inside."
     ], write:"The product… What I like… Did it change my view of the government? Of the people?… Where it stops…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. Is soft power an analytical concept or a policy slogan?",
       "2. Does the idea of sharp power clarify the debate or politicize it?",
       "3. Can a state that lacks democratic political values still have strong soft power?"
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"Three things in your notes. A comparison of one country in two indices. A reflection on where your own attraction to a foreign product stops. A seminar paragraph with a counter-argument."
   },
   read:[
    {book:"ospol", where:"Chapter 14 “International Relations”, section 14.1 “What Is Power, and How Do We Measure It?”", note:"Read before or after this lesson to refresh the wider debate on power."},
    {book:"cullpd", where:"Section 1.3 “Soft Power”", note:"How soft power relates to public diplomacy, from a historian of the field."},
    {book:"eir", where:"Chapter 9 “Religion and Culture”", note:"Background on how culture and identity enter world politics."}
   ]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"e4u8-l2", title:"Public diplomacy: talking with the world’s publics", minutes:60,
   hook:{q:"The modern meaning of “public diplomacy” dates from 1965. Who first applied the term to a government’s information and cultural work abroad?", options:["Joseph Nye, the inventor of soft power","Edmund Gullion, a retired US diplomat","The founders of the BBC World Service","The United Nations Educational, Scientific and Cultural Organization"], answer:1, reveal:"**Edmund Gullion**, a retired American diplomat, in 1965, according to the historian Nicholas Cull. The term gave practitioners a respectable name for work that had often been called propaganda. Soft power came 25 years later. This lesson uses Cull’s map of public diplomacy, the “new public diplomacy” debate, and real cases of broadcasting and exchange."},
   goals:[
     "Explain what public diplomacy is and how it differs from traditional diplomacy and from propaganda",
     "Use Cull’s five elements to classify real activities. The elements are listening, advocacy, cultural diplomacy, exchange and international broadcasting",
     "Explain the “new public diplomacy” and digital diplomacy, and the debates about them",
     "Compare major international broadcasters neutrally: ownership, funding and the controversies around them",
     "Assess what exchanges can and cannot do, with evidence"
   ],
   learn:[
    {h:"Diplomacy with publics, not only governments", body:[
      {lead:"Traditional diplomacy is a conversation between governments. Public diplomacy is a government talking with, and ideally listening to, other countries’ people."},
      "A reminder: [[public-diplomacy|public diplomacy]] was introduced in Japan studies as a government’s effort to communicate with foreign publics. Here we go deeper. Nicholas Cull is a historian of the field (see {{nicholas-cull}}). He defines it as an international actor’s attempt to manage the international environment through engagement with a foreign public.",
      "The history is long. France founded the Alliance Française in 1883 to spread the French language. The BBC started its Empire Service, now the World Service, in 1932. Both sides in the Cold War ran information agencies, such as the United States Information Agency (1953–1999). According to Cull, the term “public diplomacy” in its modern sense was first used in 1965 by Edmund Gullion, a retired US diplomat.",
      "Is it propaganda? Critics say public diplomacy is propaganda with better manners. Practitioners answer that it depends on **credibility** and two-way contact: a message known to be false destroys the trust it needs. Cull notes that any hint of a link to psychological warfare is so damaging that practitioners keep the two strictly apart."
    ]},
    {h:"Cull’s taxonomy", body:[
      "Cull’s “Public Diplomacy: Taxonomies and Histories” (2008) sorted the field into five elements. Each has its own institutions, time scale and ethics.",
      {fig:'<svg viewBox="0 0 340 330"><polygon class="d-panel" points="170,10 330,62 10,62" stroke-width="2"/><text x="170" y="50" text-anchor="middle">Public diplomacy</text><rect class="d-rose" x="10" y="72" width="155" height="70" rx="8" stroke-width="2"/><text x="87" y="102" text-anchor="middle">Advocacy</text><text class="s" x="87" y="122" text-anchor="middle">argue a policy abroad</text><rect class="d-gold" x="175" y="72" width="155" height="70" rx="8" stroke-width="2"/><text x="252" y="102" text-anchor="middle">Cultural diplomacy</text><text class="s" x="252" y="122" text-anchor="middle">share arts, language</text><rect class="d-sage" x="10" y="152" width="155" height="70" rx="8" stroke-width="2"/><text x="87" y="182" text-anchor="middle">Exchange</text><text class="s" x="87" y="202" text-anchor="middle">send and host people</text><rect class="d-lup" x="175" y="152" width="155" height="70" rx="8" stroke-width="2"/><text x="252" y="182" text-anchor="middle">Broadcasting</text><text class="s" x="252" y="202" text-anchor="middle">news for publics abroad</text><rect class="d-soft" x="10" y="232" width="320" height="58" rx="8" stroke-width="2"/><text x="170" y="256" text-anchor="middle">Listening</text><text class="s" x="170" y="276" text-anchor="middle">find out what publics think, then adjust</text><text class="s" x="170" y="316" text-anchor="middle">Cull (2008). Psychological warfare falls outside.</text></svg>', alt:"A house-shaped diagram. The roof says public diplomacy. Four boxes form the walls: advocacy (argue a policy abroad), cultural diplomacy (share arts and language), exchange (send and host people) and international broadcasting (news for publics abroad). Listening, finding out what publics think and adjusting, is the foundation.", cap:"Cull puts listening first: without it, the other four become a monologue."},
      {table:[
        ["Element","What it is","Example"],
        ["[[listening-public-diplomacy|Listening]]","Collecting and using foreign opinion","Polling abroad before a campaign; Switzerland’s image work, one of Cull’s cases"],
        ["[[advocacy-public-diplomacy|Advocacy]]","Promoting a policy to foreign publics","An ambassador’s op-ed or press briefing"],
        ["[[cultural-diplomacy|Cultural diplomacy]]","Making culture known abroad","Japan Foundation, Goethe-Institut (1951), Instituto Cervantes (1991)"],
        ["[[exchange-diplomacy|Exchange]]","Sending and receiving people","The Franco-German Youth Office, created in 1963"],
        ["[[international-broadcasting|International broadcasting]]","News and programs for foreign audiences","BBC World Service, NHK World-Japan, Al Jazeera"]
      ]},
      "The elements pull in different directions. Advocacy wants quick results; cultural diplomacy and exchange work over decades. Broadcasters need editorial independence to be believed, which can embarrass the government that pays for them.",
      {ex:"**Task:** Place one real program in Cull’s taxonomy and judge its time scale: Australia’s New Colombo Plan, piloted in 2014 in Indonesia, Japan, Singapore and Hong Kong and rolled out more widely from 2015.\n1. First I describe what it does, from the government’s own page, because classification starts from activities: it funds Australian undergraduates to study and do work placements in the Indo-Pacific, through short mobility grants and longer scholarships.\n2. Next I place it among Cull’s five elements, because each has its own logic: it is mainly **exchange**, but unusual in direction, since it sends the country’s own students out rather than bringing foreigners in.\n3. Then I ask whom it is meant to influence, because public diplomacy needs an audience: partly host societies, through personal contact, and partly Australia itself, by building knowledge of the region at home. That fits the “new public diplomacy”, where home and foreign audiences overlap.\n4. Then I judge the time scale, because exchange works over decades: effects would show in alumni careers and networks years later, not in this year’s polls.\n5. Then I list the evidence that would test it, using Atkinson’s conditions (below): depth of contact abroad, a sense of community with hosts, and alumni reaching positions of influence.\n**Result:** “The New Colombo Plan is outbound exchange diplomacy aimed at both Indo-Pacific hosts and Australian society. Its effects will be slow and should be judged by alumni networks and careers, not short-term opinion.”\n**Common mistake:** classifying a program by its name or its funding ministry. Classify by what it does and for which audience; many programs mix two or more elements.", label:"Example: sorting a real program with Cull’s taxonomy"}
    ]},
    {h:"The “new public diplomacy”", body:[
      "In 2005 Jan Melissen edited *The New Public Diplomacy: Soft Power in International Relations*. His chapter argued that public diplomacy was shifting from one-way messaging to dialogue, and from governments alone to networks.",
      {table:[
        ["Old public diplomacy","New public diplomacy"],
        ["Monologue: tell foreigners about us","Dialogue: listen and engage"],
        ["Governments and their agencies","Also cities, NGOs, companies, diasporas, celebrities"],
        ["Mass media","Networks and social media"],
        ["Clear line between home and abroad","Domestic and foreign audiences overlap"]
      ]},
      "Later work built on this. Eytan Gilboa (2008) complained that the field lacked theory. R. S. Zaharna’s *Battles to Bridges* (2010) contrasted an information model with a relational, network model. [[digital-diplomacy|Digital diplomacy]] is the use of social media and digital tools by foreign ministries and diplomats. Corneliu Bjola and Marcus Holmes mapped it in their edited volume *Digital Diplomacy* (2015).",
      "Digital tools work for both sides. Foreign ministries can now reach millions directly, but so can their rivals, and posts aimed at a home audience reach foreigners too. From about 2019, foreign media used the label “wolf warrior diplomacy”, after a Chinese action film, for some Chinese diplomats’ combative posts online. Chinese officials rejected the label and described their style as answering unfair criticism. Treat it as a contested label, not a neutral term."
    ]},
    {h:"Middle powers, small states and networks", body:[
      "Great powers are not the only ones that use public diplomacy. Smaller states often pick a niche where they can be seen as useful and credible. In the 1990s Australia’s foreign minister Gareth Evans spoke of **niche diplomacy**. Andrew Cooper’s edited book *Niche Diplomacy* (1997) studied how middle powers concentrate on a few issues.",
      "A famous case shows the new public diplomacy at work. In 1996–97 Canada’s government joined forces with the International Campaign to Ban Landmines, a coalition of NGOs, in what became known as the Ottawa Process. The Mine Ban Treaty was signed in Ottawa in December 1997. The campaign and its coordinator Jody Williams received the Nobel Peace Prize that year. Governments and civil society shared the message, the platform and the credit.",
      "Other actors now practice public diplomacy too:",
      {list:[
        "**Diasporas**, courted by their countries of origin: India has held a Pravasi Bharatiya Divas (Overseas Indian Day) since 2003 (see [[diaspora]]).",
        "**Cities and regions**, through twinning, city networks and their own trade and culture offices abroad.",
        "**Companies, universities, artists and athletes**, whose reputations attach to their countries whether or not they wish it."
      ]},
      "The lesson for analysis is this. When you study a country’s public diplomacy, ask who else is speaking for it, and whether they agree with the government."
    ]},
    {h:"International broadcasters, compared", body:[
      "International broadcasting is the oldest mass tool of public diplomacy. Compare broadcasters by **ownership, funding and editorial rules**, and by what critics and defenders say.",
      {table:[
        ["Broadcaster","Founded and funded","Debates"],
        ["BBC World Service (UK)","1932; license fee plus a government grant","Praised for credibility; arguments over funding cuts and independence"],
        ["NHK World-Japan","NHK’s overseas service since 1935; public broadcaster","Seen as reliable but cautious; debate on how far it should present government views"],
        ["Deutsche Welle (Germany)","1953; federal budget, independent by law","Language services cut and opened as priorities change"],
        ["Al Jazeera (Qatar)","1996, funded by Qatar; English channel from 2006","Praised for giving Arab and Global South views; accused by some governments of bias"],
        ["CGTN (China)","Launched 2016 by state broadcaster CCTV","Expanding fast. The UK regulator Ofcom revoked its UK license in 2021. China’s government said this was driven by political prejudice"]
      ]},
      "Governments also restrict rivals’ broadcasters. The European Union suspended Russia’s RT in March 2022 after the invasion of Ukraine, calling it a tool of war propaganda. Russia called the ban censorship. Funding changes too. From March 2025 the US administration moved to shut down or sharply cut Voice of America and other US-funded broadcasters. In March 2026 a federal judge ruled that steps to dismantle Voice of America were unlawful. The administration said it would appeal. Check the current status before you cite it.",
      {tip:"Media systems and [[state-media|state media]] are analyzed in more depth in the unit on media and world politics. Here, the question is narrower: when does a broadcaster’s credibility help its funder, and when does the funder’s control hurt its credibility?"}
    ]},
    {h:"Exchanges: slow, deep and hard to control", body:[
      "Exchanges send and receive students, scholars, artists, young leaders and professionals. Governments fund scholarships for foreign students, short visitor programs for future leaders, youth exchanges and regional university mobility schemes. The effect is slow to appear. People who have lived somewhere carry personal ties and first-hand knowledge home, sometimes into positions of power.",
      "Is there evidence? Carol Atkinson studied US-hosted exchanges between 1980 and 2006 (*Foreign Policy Analysis*, 2010). She found that they were associated with the spread of liberal values into authoritarian states. The link was strongest when participants had deep social contact abroad and later reached influential positions. Her three conditions matter because they turn a vague hope into testable claims. They are the **depth and extent of social interaction** while abroad, a **shared sense of community** with hosts, and the participant’s later **position of political influence** at home.",
      "Design matters too. The two governments created the Franco-German Youth Office in 1963, after the Élysée Treaty. It has supported exchanges for generations of young people from two countries that had fought three wars between 1870 and 1945. Cull counts it among public diplomacy’s clearest successes, because it was long-term, reciprocal and built on a real political reconciliation.",
      "But exchange is not a guarantee. Cull’s cases include Sayyid Qutb, an Egyptian educator who studied in the United States from 1948 to 1950. He returned deeply hostile to American society and became a leading Islamist thinker. Researchers also warn of [[selection-bias|selection bias]]. People who choose to go abroad may already be open to the host country. So exchanges may get credit for attitudes that were there before.",
      {ex:"**Task:** Test a practice claim with Atkinson’s conditions and the selection-bias warning: “Our scholarship alumni are much more favorable to our country than their peers, so the scholarships create goodwill.”\n1. First I restate the claim as a comparison, because that is what it is: alumni versus peers who didn’t take part.\n2. Next I check selection bias, because people who apply may already like the host country: I would compare alumni with applicants who were short-listed but not chosen, or measure attitudes before departure.\n3. Then I check Atkinson’s first condition, depth of social interaction, because it is the mechanism: did alumni live with local families and make friends, or stay in a bubble of fellow scholars?\n4. Then her second, a shared sense of community, because contact can also breed resentment: do alumni describe their hosts as “people like us”?\n5. Then her third, a later position of influence, because favorable attitudes matter for policy only if alumni reach posts where they decide or advise.\n6. Finally I write what the evidence would need to show.\n**Result:** “The claim holds only if alumni are more favorable than similar applicants who didn’t go (ruling out selection), if the gap is larger for those with deep local contact (the mechanism), and if favorable alumni reached influential posts (the policy link). A comparison with all peers can show none of these.”\n**Common mistake:** counting satisfied alumni as proof. Satisfaction is an output; attitudes changed by the program, and their effects on policy, are what the claim is about.", label:"Example: testing an exchange claim"},
      {terms:["public-diplomacy","new-public-diplomacy","listening-public-diplomacy","advocacy-public-diplomacy","cultural-diplomacy","exchange-diplomacy","international-broadcasting","digital-diplomacy"]}
    ]}
   ],
   try:[
    {id:"e4u8-l2-x1", type:"order", q:"Put these milestones of public diplomacy in time order.", items:[
      {t:"The Alliance Française is founded", why:"The Alliance Française dates from 1883. It’s one of the oldest institutions for promoting a language abroad."},
      {t:"The BBC begins its Empire Service, later the World Service", why:"The Empire Service began in 1932."},
      {t:"The Goethe-Institut is founded", why:"The Goethe-Institut was founded in West Germany in 1951."},
      {t:"The United States Information Agency is created", why:"The agency was created in 1953, and it was folded into the State Department in 1999."},
      {t:"Edmund Gullion gives “public diplomacy” its modern meaning", why:"According to Cull, Gullion did this in 1965."},
      {t:"The Japan Foundation is set up", why:"The Japan Foundation was set up in 1972."},
      {t:"Al Jazeera begins broadcasting", why:"Al Jazeera began in 1996 with funding from Qatar."},
      {t:"CGTN is launched", why:"China’s state broadcaster CCTV launched CGTN at the end of 2016."}
    ]},
    {id:"e4u8-l2-x2", type:"sort", q:"Which of Cull’s five elements does each activity belong to?", buckets:["Listening","Advocacy","Cultural diplomacy","Exchange","Broadcasting"], items:[
      {t:"An embassy commissions a poll on how local people see its country before planning a campaign.", b:0, why:"The embassy collects foreign opinion before it acts, which is listening."},
      {t:"An ambassador writes a newspaper article defending a new trade policy.", b:1, why:"The ambassador promotes a specific policy to a foreign public, which is advocacy."},
      {t:"A cultural institute tours a dance company and offers language classes.", b:2, why:"The institute makes its country’s culture known abroad, which is cultural diplomacy."},
      {t:"A government funds two-year study places for young professionals from abroad.", b:3, why:"The government brings foreign citizens into the country to study, which is exchange."},
      {t:"A public broadcaster launches a news service in Swahili.", b:4, why:"The broadcaster makes news for people in other countries, which is international broadcasting."},
      {t:"A foreign ministry tracks social media in a partner country and adjusts its messages.", b:0, why:"The ministry follows what people say and adjusts its messages. This is listening, even when it’s done digitally."}
    ]},
    {id:"e4u8-l2-x3", type:"mcq", q:"Which feature best marks the “new public diplomacy” described by Melissen (2005)?", options:[
      {t:"A shift from one-way messaging to networked dialogue.", ok:true, why:"Melissen describes a public diplomacy built on dialogue and networks, with many different actors taking part."},
      {t:"A return to Cold War information agencies with larger budgets.", why:"State-run messaging like this belongs to the “old” model."},
      {t:"The replacement of public diplomacy by military power.", why:"Melissen writes about how public diplomacy is done, not about replacing it."},
      {t:"A rule that only foreign ministries may engage foreign publics.", why:"The new public diplomacy says the opposite. It also includes cities, NGOs, companies and diasporas."}
    ]},
    {id:"e4u8-l2-x4", type:"match", q:"Match each broadcaster to an accurate fact about it.", pairs:[
      ["BBC World Service","Began in 1932 as the Empire Service","The World Service is paid for by the license fee and a government grant."],
      ["Deutsche Welle","Founded in 1953 and funded from Germany’s federal budget","The law guarantees Deutsche Welle’s independence."],
      ["Al Jazeera","Launched in 1996 with funding from Qatar","Al Jazeera’s English channel followed in 2006."],
      ["CGTN","Lost its UK broadcasting license in 2021","The regulator Ofcom revoked the license. China’s government said that political prejudice was behind the decision."],
      ["NHK World-Japan","International service of Japan’s public broadcaster","NHK has broadcast to other countries since 1935."]
    ]},
    {id:"e4u8-l2-x5", type:"spot", q:"Tap each phrase in this student paragraph that is **not neutral or not supported**.", ask:"not neutral or not supported", parts:[
      {t:"Al Jazeera, funded by the government of Qatar, launched in 1996.", flag:false, why:"This sentence is accurate and neutral."},
      " ",
      {t:"It is obviously just a mouthpiece for Doha.", flag:true, why:"The writer states an opinion as a fact. It’s better to say who thinks so: some governments accuse Al Jazeera of bias, and others praise its coverage."},
      " ",
      {t:"Ofcom revoked CGTN’s UK license in 2021; China’s government said the decision was driven by political prejudice.", flag:false, why:"This is neutral, because it reports both the decision and the reply and says who each one comes from."},
      " ",
      {t:"Western broadcasters like the BBC are always objective.", flag:true, why:"The writer can’t support a generalization like this. Many people see the BBC as credible, but it has its own critics and debates."},
      " ",
      {t:"Comparing ownership, funding and editorial rules helps readers judge each source.", flag:false, why:"This is a good method for judging sources, and it treats all broadcasters the same way."}
    ]},
    {id:"e4u8-l2-x6", type:"mcq", q:"Suppose a ministry reports that 90% of its exchange alumni hold favorable views of the host country, and calls this proof that exchanges work. What is the strongest objection?", options:[
      {t:"Selection bias: people who chose to go may have been favorable before they went.", ok:true, why:"We don’t know what the alumni thought before the exchange, and nobody compared them with similar people who didn’t go. So the figure can’t show an effect."},
      {t:"90% is too high to be true.", why:"A figure this high is possible. The question is what it can show."},
      {t:"Exchanges are hard power.", why:"Exchanges are a soft power tool. The objection has to be about the evidence for their effect."},
      {t:"Favorable views never matter.", why:"This goes too far, and it isn’t about the method. Goldsmith and Horiuchi, for example, found that foreign opinion can affect cooperation."}
    ]},
    {id:"e4u8-l2-x7", type:"mcq", q:"The Egyptian writer Sayyid Qutb studied in the United States in 1948–50. Why does the historian Cull count this as a failure of public diplomacy?", options:[
      {t:"His exchange produced hostility, not attraction.", ok:true, why:"Qutb studied in the United States in 1948–50 and returned deeply hostile to American society. Contact can help people understand each other, but it can also make them reject each other."},
      {t:"He ran a broadcaster that spread false news.", why:"Qutb was an educator and writer. Cull uses his case to talk about exchange, not broadcasting."},
      {t:"He was the official who closed the US information agency.", why:"US legislation folded the agency into the State Department in 1999. Qutb had nothing to do with it."},
      {t:"He proved that exchanges always fail.", why:"One case can’t prove that. Cull also describes exchanges that worked, such as Franco-German reconciliation."}
    ]},
    {id:"e4u8-l2-x8", type:"explain", q:"Critics say public diplomacy is just “propaganda with better manners”. Explain how practitioners and Jan Melissen’s “new public diplomacy” answer this, and one way digital tools complicate the picture.", size:"3–5 sentences", hint:"Think about credibility, and about who is talking to whom.", model:"Public diplomacy is a government’s effort to engage foreign publics, not only foreign governments. Practitioners reply to critics that it depends on credibility. A message known to be false destroys the trust it needs, so they keep it strictly apart from psychological warfare. Melissen argued that it was shifting from one-way messaging to dialogue. This means listening and engagement through networks of cities, NGOs, companies and diasporas, not only governments. Digital tools work for both sides. Ministries can reach millions directly, but so can their rivals. Posts aimed at a home audience reach foreigners too, as the contested “wolf warrior” label shows.", points:["Defines public diplomacy as engaging foreign publics", "Gives the practitioners’ answer about credibility and two-way contact", "Explains Melissen’s shift from monologue to dialogue and networks", "Gives one way digital tools complicate it"]}
   ],
   apply:{
    intro:"Look at public diplomacy as it happens. Everything here is free and public.",
    tasks:[
     {t:"One story, two broadcasters", how:[
       "Choose a current international event. Find how two international broadcasters from different countries report it (for example, two of BBC World Service, NHK World-Japan, DW, Al Jazeera English, CGTN, France 24).",
       "Note the headline, the first sources quoted, and what is left out.",
       "Write which of Cull’s elements the coverage serves (broadcasting, advocacy, or both) and how the funder might benefit."
     ], write:"Event… Broadcaster 1: headline, sources, omissions… Broadcaster 2… What differs… Whose interests are served…"},
     {t:"Classify an embassy’s feed", how:[
       "Open the public social media account or news page of one country’s embassy in another country.",
       "Classify its last ten posts using Cull’s five elements.",
       "Is anyone listening? Look for replies, polls or questions."
     ], write:"Embassy… Count per element… Evidence of listening… What this says about old versus new public diplomacy…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. Where is the line between public diplomacy and propaganda?",
       "2. Can a government-funded broadcaster be both credible and useful to its funder?",
       "3. Has social media made public diplomacy more democratic or simply noisier?"
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"Three things in your notes. A comparison of two broadcasters’ coverage of one event. A classified list of an embassy’s posts. A seminar paragraph with a counter-argument."
   },
   read:[
    {book:"cullpd", where:"Sections 2 “The Evolution of PD as a Concept and its Core Approaches” and 3 “Three Taxonomies of PD”", note:"The taxonomy from its author, with history for each element."},
    {book:"cullpd", where:"Sections 4 “Lessons from Five Cases of Success” and 5 “Warnings from Five Cases of Failure”", note:"Ten short cases, including the Franco-German exchanges and Sayyid Qutb."},
    {book:"eir", where:"Chapter 2 “Diplomacy” (Stephen McGlinchey)", note:"Background on traditional diplomacy, the baseline public diplomacy departs from."}
   ]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"e4u8-l3", title:"Nation branding and cultural industries", minutes:60,
   hook:{q:"In 2002 *The Economist* reported a target set by Thailand’s government for its “Global Thai” program. What was it?", options:["One Thai film in every major festival","8,000 Thai restaurants around the world by 2003","A Thai cultural center in every capital","Thai to become an official UN language"], answer:1, reveal:"**8,000 Thai restaurants worldwide**, up from about 5,500 at the time, according to *The Economist* (February 2002). The scheme offered loans, training and approved recipes to help Thai restaurants open abroad. Scholars now call this kind of policy **gastrodiplomacy**. Governments treat food, films and pop music as part of the national image. This lesson asks how nation branding and cultural-industry policy work, and why many scholars are wary of them."},
   goals:[
     "Explain nation branding, Anholt’s six dimensions and his later shift to “competitive identity”",
     "Analyze Cool Japan as a policy, with its results and critiques",
     "Explain the Korean Wave as both a market phenomenon and a policy, and its limits",
     "Describe China’s cultural diplomacy and the Confucius Institute debate neutrally",
     "Describe India’s cultural assets and policies, from cinema to yoga",
     "Summarize the main critiques of branding nations"
   ],
   learn:[
    {h:"From public diplomacy to nation branding", body:[
      {lead:"If companies have brands, do countries have them too?"},
      "In the late 1990s the British policy adviser Simon Anholt began writing about the [[nation-branding|nation brand]] (see {{simon-anholt}}). He meant the reputation a country has in the minds of people abroad. From 2005 he ran a survey, now the Anholt-Ipsos [[nation-brands-index|Nation Brands Index]], built around six dimensions of reputation.",
      {fig:'<svg viewBox="0 0 340 300"><polygon class="d-lup" points="170,70 239,110 239,190 170,230 101,190 101,110" stroke-width="2"/><text x="170" y="146" text-anchor="middle">Nation</text><text x="170" y="164" text-anchor="middle">brand</text><text x="170" y="56" text-anchor="middle">Exports</text><text x="249" y="106" text-anchor="start">Governance</text><text x="249" y="200" text-anchor="start">Culture</text><text x="170" y="252" text-anchor="middle">People</text><text x="91" y="200" text-anchor="end">Tourism</text><text class="s" x="91" y="100" text-anchor="end">Immigration,</text><text class="s" x="91" y="116" text-anchor="end">investment</text><text class="s" x="170" y="288" text-anchor="middle">Anholt’s hexagon of national reputation</text></svg>', alt:"A hexagon labeled nation brand. Its six corners are exports, governance, culture, people, tourism, and immigration and investment.", cap:"The six dimensions of the Nation Brands Index. Each is measured by asking people abroad what they think."},
      "Anholt later became one of branding’s sharpest critics. In *Competitive Identity* (2007) and later talks he argued that there is no evidence that advertising campaigns change a country’s image. In his view, reputations change when a country’s policies and behavior change. That idea is called [[competitive-identity|competitive identity]]. In 2014 he launched the Good Country Index, which ranks countries by what they contribute to humanity rather than how they are seen.",
      "Governments kept branding anyway: slogans such as “Incredible India” (from 2002), Germany’s “Land of Ideas” around the 2006 World Cup, and Britain’s “GREAT” campaign from 2011–12."
    ]},
    {h:"Cool Japan: policy meets pop culture", body:[
      "A reminder from Japan studies: Douglas McGray’s 2002 essay on Japan’s “gross national cool” helped inspire a policy called [[cool-japan|Cool Japan]]. Here is how the policy developed:",
      {table:[
        ["Year","Step"],
        ["2008","The foreign ministry names the cartoon robot cat Doraemon an “anime ambassador”, part of [[pop-culture-diplomacy|pop-culture diplomacy]]"],
        ["2010","The Ministry of Economy, Trade and Industry (METI) creates an office to promote creative industries abroad"],
        ["2013","The Cool Japan Fund, a public–private investment fund, is set up"],
        ["2026","After years of reported losses, Japanese media reported in August 2026 that METI planned to stop new funding. In December 2026 a METI expert panel recommended closing the fund quickly instead of waiting for its 2034 end date, and the minister said METI would go ahead with this"]
      ]},
      "Scholars are divided on what Cool Japan shows. Supporters say the state helped firms reach markets they could not reach alone. Critics say the fund picked weak investments. They add that the boom in anime and manga abroad came from fans, streaming platforms and companies, not from policy. Iwabuchi Kōichi (2015) called the approach **[[brand-nationalism|brand nationalism]]**. In his view, it turns popular culture into a national asset and narrows “Japan” to images that sell. In doing so, he argued, it leaves out the country’s diversity and its neighbors’ memories of war (see {{japan-and-neighbours}})."
    ]},
    {h:"The Korean Wave: market, state, or both?", body:[
      "The term [[hallyu|Hallyu]] (한류, “Korean Wave”) was coined by Chinese journalists. Its first known use was in the *Beijing Youth Daily* in November 1999, about Chinese viewers’ enthusiasm for Korean dramas and pop songs. The drama *Winter Sonata* carried the wave to Japan in 2003–04. Psy’s “Gangnam Style” became the first YouTube video to pass one billion views in December 2012. *Parasite* became the first film not in English to win the Oscar for Best Picture in 2020. BTS spoke at a UN event for young people in 2018.",
      "Was the wave planned? South Korea passed a basic law to promote cultural industries in 1999, after the Asian financial crisis. It later created the Korea Creative Content Agency (2009). Some scholars stress this state support. Others stress private entertainment companies, their training systems, global platforms and fans. Most now describe a mix in which the state followed and amplified a market success.",
      {tip:"A good seminar answer avoids “the state did it” and “the market did it”. Ask which actors did what, when, and with what evidence."},
      {ex:"**Task:** Test the claim “The South Korean state planned the Korean Wave” with a dated timeline.\n1. First I list the market events with dates, because order matters for causes: Korean dramas and pop songs were popular enough in China for the *Beijing Youth Daily* to use the term “Hallyu” in November 1999; *Winter Sonata* reached Japan in 2003–04; “Gangnam Style” passed a billion YouTube views in December 2012; *Parasite* won the Oscar for Best Picture in 2020.\n2. Next I list the state events, because the claim is about them: a 1994 report to the president urging that media production be treated as a strategic industry; a basic law to promote cultural industries in 1999, after the Asian financial crisis; the Korea Creative Content Agency in 2009.\n3. Then I compare the order, because a cause must come before its effect: the 1994 report came first, but it was advice, not a program; the 1999 law came in the same year Chinese journalists named the wave, too late to have built the first successes; the 2009 agency came after the boom in Japan.\n4. Then I ask what the state may still have done, because coming later doesn’t mean having no effect: support for exports and for firms entering new markets could have amplified a wave that companies and fans started.\n5. Finally I write a conclusion that fits the evidence.\n**Result:** “The timeline doesn’t support the claim that the state planned the Korean Wave: early successes in China and Japan came before, or together with, the main state measures. It fits the view, now common among scholars, that the state followed and amplified a market success.”\n**Common mistake:** reading later government promotion back into the origins. Ask what was in place when the first successes happened.", label:"Example: testing “the state planned it” with a timeline"},
      "The wave has limits. In 2016 South Korea agreed to deploy a US missile defense system (THAAD). Korean media and firms then reported informal Chinese restrictions on Korean dramas, concerts and group tours. China’s government did not acknowledge a formal ban. In Japan, a comic titled *Kenkanryū* (“Hating the Korean Wave”, 2005) sold widely. Popularity does not dissolve political disputes."
    ]},
    {h:"China’s cultural diplomacy and the Confucius Institutes", body:[
      "China’s government has invested heavily in cultural diplomacy: state media abroad (Lesson 2), scholarships, festivals and the [[confucius-institute|Confucius Institutes]] (see {{confucius-institutes}}). The first opened in Seoul in 2004. Most [[cultural-institute|cultural institutes]] run their own buildings. A Confucius Institute, by contrast, is usually a partnership placed inside a host university or school, with Chinese funding and teachers. Since 2020 the brand has been run by the Chinese International Education Foundation, which reported about 500 institutes at the end of 2023.",
      "The debate, attributed:",
      {list:[
        "**Critics** include the American Association of University Professors (in 2014), the anthropologist Marshall Sahlins and some governments. They argue that placing a foreign state’s program inside universities risks self-censorship on topics such as Taiwan, Tibet and Tiananmen, and lacks transparency. A 2019 review by the US Government Accountability Office found that most agreements were similar. In the same review, some school officials and researchers raised concerns about possible self-censorship. Many institutes in the United States and Europe have closed since 2018.",
        "**Defenders** include China’s government, many host institutions and some researchers. They say the institutes teach language and culture like the British Council or the Goethe-Institut. They add that hosts control academic matters and that the institutes meet real demand. Research in some African countries, such as Maria Repnikova’s work on Ethiopia, finds that many students value them for practical reasons such as scholarships and jobs."
      ]},
      {warn:"Describe the arrangements, the specific allegations and the specific replies, each attributed. Avoid both “propaganda centers” and “just language schools” as conclusions unless your evidence shows it."}
    ]},
    {h:"India: cinema, yoga and diaspora", body:[
      "India founded the Indian Council for Cultural Relations in 1950. Its best-known cultural export, popular cinema, owes little to the state. Raj Kapoor’s *Awaara* (1951) was a hit in the Soviet Union. Hindi films have long had audiences in northern Nigeria, the Middle East and Southeast Asia. Note that “Bollywood”, the Mumbai Hindi-language industry, is only part of Indian cinema. *RRR* (2022), whose song “Naatu Naatu” won an Oscar in 2023, is a Telugu film.",
      "The government also promotes yoga. Prime Minister Narendra Modi proposed it at the UN in 2014. On December 11, 2014, the General Assembly adopted resolution 69/131, with 177 co-sponsors, making June 21 the International Day of Yoga. Daya Kishan Thussu’s *Communicating India’s Soft Power: Buddha to Bollywood* (2013) surveys these assets and the Indian [[diaspora]]. He argues that they are not yet matched by a strategy for converting them into influence. The writer and politician Shashi Tharoor has long made a related point. In his view, India’s soft power lies mainly in its society (its films, music, food and cricket) rather than in government campaigns."
    ]},
    {h:"Why many scholars distrust branding", body:[
      "Nadia Kaneva (2011) reviewed the field and called for critical research. Melissa Aronczyk’s *Branding the Nation* (2013) studied the consultants behind national campaigns. Their main concerns:",
      {list:[
        "**Commodification:** national identity becomes a product designed for foreign buyers.",
        "**Depoliticization:** debates about who the nation is get settled by consultants and focus groups, not citizens.",
        "**Exclusion:** minorities, regions and uncomfortable histories drop out of the brand.",
        "**Weak evidence:** campaigns rarely show measurable effects, as Anholt himself argues."
      ]},
      "Defenders reply that every country is judged abroad anyway, so managing reputation is sensible. In their view this is especially true for small or poorer states that are otherwise known only through crises.",
      {ex:"Watch a two-minute national promotion video and note:\n• Who appears? (age, region, ethnicity, gender, city or countryside)\n• What is shown? (temples and food, or factories and parliaments?)\n• What is absent? (minorities, migrants, poverty, contested history)\n• Who is the imagined viewer? (tourist, investor, student, foreign government)\n• Which hexagon dimensions are targeted, and which are avoided?", label:"Example: reading a branding video"},
      "Applied to many campaigns, this checklist shows the same pattern. The campaigns sell heritage, food and landscapes to tourists and investors, and say little about governance. Governance is the dimension Anholt found hardest to change. This is the kind of close reading of images that the unit on culture and representation develops further. It works for food campaigns too. Others followed Thailand’s restaurant program. Examples are South Korea’s drive from the late 2000s to globalize Korean cuisine and Peru’s promotion of its food abroad. Each makes everyday consumption part of the nation’s image, and each raises the same question: whose dishes and whose regions stand for the nation?",
      {terms:["nation-branding","nation-brands-index","competitive-identity","pop-culture-diplomacy","brand-nationalism","hallyu","gastrodiplomacy","cultural-institute","confucius-institute"]}
    ]}
   ],
   try:[
    {id:"e4u8-l3-x1", type:"match", q:"Match each piece of evidence to the dimension of Anholt’s nation brand hexagon it mainly concerns.", pairs:[
      ["Foreign shoppers trust the country’s cars and electronics","Exports","Exports are about a country’s products and the image they have because of where they’re made."],
      ["Respondents abroad think its government is competent and fair","Governance","Governance is about how people see the government and its conduct."],
      ["Its films, music and heritage are admired","Culture","Culture includes a country’s heritage and its culture today."],
      ["Visitors say its people are welcoming","People","People is about how welcoming and friendly the residents seem."],
      ["Professionals would like to live and work there","Immigration and investment","Immigration and investment is about how attractive a country is for living, working, studying and investing."]
    ]},
    {id:"e4u8-l3-x2", type:"sort", q:"Does each factor in the Korean Wave’s rise come mainly from the state or from the market and society?", buckets:["Mainly state","Mainly market and society"], items:[
      {t:"A 1999 basic law promoting cultural industries", b:0, why:"The state passed this law, and it also provides public funding."},
      {t:"The Korea Creative Content Agency, created in 2009", b:0, why:"This is a public agency, and it supports the content industries."},
      {t:"Entertainment companies’ long training systems for idols", b:1, why:"Private companies built these training systems, and they run them too."},
      {t:"Fans translating and sharing videos online", b:1, why:"The fans do this on their own, so it’s part of civil society and not a policy."},
      {t:"Global streaming platforms buying Korean series", b:1, why:"The platforms are companies, and they made commercial decisions."},
      {t:"Cultural centers abroad run by the government", b:0, why:"The government runs these centers, so they’re part of the state’s cultural diplomacy."}
    ]},
    {id:"e4u8-l3-x3", type:"mcq", q:"Which sentence describes the Confucius Institute debate most neutrally?", options:[
      {t:"Critics see a self-censorship risk; China and many hosts disagree.", ok:true, why:"Critics say that institutes inside universities risk self-censorship. China’s government and many hosts say that they teach language and culture like other national institutes. This sentence gives both views and says who holds them."},
      {t:"Confucius Institutes are propaganda centers, as everyone now agrees.", why:"This isn’t neutral or accurate. The institutes have defenders, and the claim needs evidence."},
      {t:"Confucius Institutes are just language schools and all criticism is prejudice.", why:"This isn’t neutral either, because it dismisses documented concerns, such as those in the 2019 US review."},
      {t:"Confucius Institutes are identical to the British Council.", why:"This isn’t accurate. Most Confucius Institutes are partnerships inside host institutions, while the British Council has its own centers."}
    ]},
    {id:"e4u8-l3-x4", type:"order", q:"Put these steps of the Korean Wave in time order.", items:[
      {t:"Chinese media coin the term “Korean Wave”", why:"The *Beijing Youth Daily* used the term in November 1999."},
      {t:"*Winter Sonata* becomes a hit in Japan", why:"The series was a hit in Japan in 2003–04."},
      {t:"The Korea Creative Content Agency is created", why:"The agency was created in 2009, and it brought several public support bodies together."},
      {t:"“Gangnam Style” passes one billion YouTube views", why:"It passed one billion views in December 2012 and was the first video to do so."},
      {t:"Reports of informal Chinese limits after the THAAD missile defense decision", why:"These reports began in 2016."},
      {t:"*Parasite* wins the Oscar for Best Picture", why:"*Parasite* won in 2020, as the first film not in English to win this Oscar."}
    ]},
    {id:"e4u8-l3-x5", type:"mcq", q:"What does Iwabuchi mean by “brand nationalism” in Japan’s case?", options:[
      {t:"The state treats popular culture as a national asset to sell abroad, narrowing “Japan” to marketable images.", ok:true, why:"Iwabuchi criticizes this kind of branding because it packages culture for the nation’s image and leaves out diversity and history."},
      {t:"Japanese fans refuse to buy foreign brands.", why:"Refusing foreign brands would be consumer nationalism. Iwabuchi writes about cultural policy."},
      {t:"Anime companies are owned by the state.", why:"Anime companies are private. Iwabuchi criticizes how the state presents their products."},
      {t:"Japan bans foreign films.", why:"Japan imports many foreign films, and Iwabuchi isn’t writing about bans."}
    ]},
    {id:"e4u8-l3-x6", type:"spot", q:"Tap each claim in this draft that is **inaccurate or overstated**.", ask:"inaccurate or overstated", parts:[
      {t:"The UN General Assembly made June 21 the International Day of Yoga in December 2014.", flag:false, why:"This is accurate. The Assembly adopted resolution 69/131 on December 11, 2014."},
      " ",
      {t:"*RRR*, whose song won an Oscar in 2023, is a typical Bollywood film.", flag:true, why:"This isn’t accurate, because *RRR* is a Telugu-language film. Bollywood is the Hindi-language industry, which is one part of Indian cinema."},
      " ",
      {t:"Indian popular cinema has had audiences abroad for decades, from the Soviet Union to Nigeria.", flag:false, why:"This is accurate and well documented. *Awaara* (1951) was popular in the USSR, and Hindi films had audiences in northern Nigeria."},
      " ",
      {t:"These films prove that India’s government has mastered soft power.", flag:true, why:"This is overstated. Popular cinema is largely led by the market, and Thussu argues that India hasn’t yet converted its assets into influence."},
      " ",
      {t:"The Indian Council for Cultural Relations dates from 1950.", flag:false, why:"The date is accurate, so there’s no problem with this claim."}
    ]},
    {id:"e4u8-l3-x7", type:"mcq", q:"Fatima works for a small country’s tourism board. She proposes a glossy advertising campaign to change how the world sees her country. According to Anholt’s later view, what is the main problem?", options:[
      {t:"Reputations change mainly when a country’s policies and behavior change, not through advertising.", ok:true, why:"Anholt calls this idea “competitive identity”. A country has to earn its reputation and can’t buy it."},
      {t:"Small countries cannot have a reputation.", why:"Every country has some image abroad. Fatima’s question is how it changes."},
      {t:"Advertising is illegal for governments.", why:"Governments are allowed to advertise. Anholt says that it rarely works."},
      {t:"Only the Nation Brands Index can change a reputation.", why:"An index can measure a reputation, but it can’t create one."}
    ]},
    {id:"e4u8-l3-x8", type:"explain", q:"Explain why most scholars say the South Korean state “followed and amplified” the Korean Wave rather than planned it. Then explain what the dispute over THAAD shows about the limits of this kind of soft power.", size:"3–5 sentences", hint:"Put the market events and the state measures on one timeline.", model:"The early successes came before, or alongside, the main state measures. Chinese journalists named the wave in November 1999, the same year as the basic law to promote cultural industries. *Winter Sonata* reached Japan in 2003–04, before the Korea Creative Content Agency opened in 2009. Private entertainment companies, global platforms and fans drove much of it. State export support may have amplified it. After South Korea agreed in 2016 to deploy THAAD, Korean media and firms reported informal Chinese restrictions on dramas, concerts and tours. Beijing never acknowledged these as a ban. Popularity doesn’t dissolve political disputes.", points:["Uses dates to show early successes came before or with the main state measures", "Credits private companies, platforms or fans", "Allows that the state may have amplified the wave", "Uses THAAD to show that popularity doesn’t settle political disputes", "Attributes the reported restrictions and notes China didn’t acknowledge a formal ban"]}
   ],
   apply:{
    intro:"Examine branding and cultural policy from the outside. Use free official pages and your own experience.",
    tasks:[
     {t:"Deconstruct a national campaign", how:[
       "Find one national branding or tourism campaign online (a video, slogan or website) from any country.",
       "List the images it uses and the six hexagon dimensions it targets.",
       "Note who or what is missing: regions, minorities, histories, problems."
     ], write:"Campaign and country… Images used… Dimensions targeted… What is missing… Who decided?"},
     {t:"Follow a cultural product’s path", how:[
       "Choose one cultural product from Asia that you know (a K-drama, an anime, a Hindi or Telugu film, a dish).",
       "Trace how it reached you: platform, company, fan community, government program.",
       "Decide whether state or market played the bigger role, and what evidence you would need to be sure."
     ], write:"Product… Its path to me… State role… Market and fan role… Evidence I would need…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. Can a government create a cultural wave, or only ride one?",
       "2. Is nation branding a threat to democratic debate about national identity?",
       "3. How should a university decide whether to host a foreign government’s cultural institute?"
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"Three things in your notes. An analysis of one branding campaign. A traced path for one cultural product. A seminar paragraph with a counter-argument."
   },
   read:[
    {book:"cullpd", where:"Section 4.1 “Listening: Re-Branding Switzerland” and Section 6.3 “Cultural Diplomacy: Diasporas and the Potential of the Blog”", note:"A branding case and cultural diplomacy online."},
    {book:"dbb", where:"Chapter 3, section 4 “Efforts to Promote Understanding and Trust in Japan”, starting with subsection 1 “Strategic Communications” (including JAPAN HOUSE)", note:"Japan’s official view of its public and cultural diplomacy; read it as a primary source."},
    {book:"eir", where:"Chapter 9 “Religion and Culture”", note:"Culture and identity in world politics."}
   ]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"e4u8-l4", title:"Mega-events, heritage and sport", minutes:60,
   hook:{q:"At the PyeongChang Winter Olympics in 2018, athletes from North and South Korea did something for the first time in Olympic history. What?", options:["Marched together behind one flag at the opening ceremony","Competed as one unified team in an Olympic event","Shared a single national anthem on the podium","Held a joint press conference with the IOC"], answer:1, reveal:"**They competed as one unified team**, in women’s ice hockey. Marching together was not new: the two delegations had marched together at Sydney in 2000 and at several Games after. Sport can open doors that diplomacy keeps shut, as ping-pong did between the United States and China in 1971. This lesson looks at hosting mega-events, nominating World Heritage sites and sports diplomacy: what states hope to gain, and what can go wrong."},
   goals:[
     "Explain why states bid for sports mega-events and the gains and risks at each stage",
     "Compare Beijing 2008 and 2022, Tokyo 2020 (held in 2021) and Qatar 2022, giving each side’s view",
     "Use the concepts of soft disempowerment and sportswashing with care",
     "Explain how the World Heritage system works and why nominations become political",
     "Analyze sports diplomacy, from ping-pong in 1971 to the unified Korean team in 2018"
   ],
   learn:[
    {h:"Why host the world?", body:[
      {lead:"Hosting the Olympics or the World Cup is one of the most expensive things a government can do. Why do so many try?"},
      "A [[sports-mega-event|sports mega-event]] is a very large international sporting event, such as the Olympic Games or the FIFA World Cup. It has a global audience and heavy public spending. Hosts hope for several things at once: global attention, a new image, investment, tourism and national pride. Many Games have been read as a “coming-out party” for a country. Tokyo 1964, the first Olympics in Asia, displayed Japan’s recovery. Seoul 1988 coincided with South Korea’s democratization. The 2010 World Cup in South Africa was the first in Africa, and Rio de Janeiro hosted the first Olympics in South America in 2016.",
      "Jonathan Grix and Donna Lee (2013) argued that emerging states are especially drawn to mega-events as a way to seek attraction and status. The diagram shows gains and risks at each stage.",
      {fig:'<svg viewBox="0 0 340 340"><defs><marker id="e8a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="10" y="10" width="320" height="64" rx="8" stroke-width="2"/><text x="22" y="32">1 Bid</text><text class="s" x="22" y="50">+ signals ambition and capacity</text><text class="s" x="22" y="66">− costly; past bids hit by scandals</text><path class="d-ink" d="M170,76 V88" stroke-width="2" marker-end="url(#e8a)"/><rect class="d-panel" x="10" y="92" width="320" height="64" rx="8" stroke-width="2"/><text x="22" y="114">2 Build</text><text class="s" x="22" y="132">+ transport, venues, jobs</text><text class="s" x="22" y="148">− overruns, evictions, labor abuses</text><path class="d-ink" d="M170,158 V170" stroke-width="2" marker-end="url(#e8a)"/><rect class="d-panel" x="10" y="174" width="320" height="64" rx="8" stroke-width="2"/><text x="22" y="196">3 Host</text><text class="s" x="22" y="214">+ a global audience for the host</text><text class="s" x="22" y="230">− protests, boycotts, scrutiny</text><path class="d-ink" d="M170,240 V252" stroke-width="2" marker-end="url(#e8a)"/><rect class="d-panel" x="10" y="256" width="320" height="64" rx="8" stroke-width="2"/><text x="22" y="278">4 Legacy</text><text class="s" x="22" y="296">+ tourism, image, sport for all</text><text class="s" x="22" y="312">− unused venues, debt</text><text class="s" x="170" y="336" text-anchor="middle">Gains (+) and risks (−) at each stage</text></svg>', alt:"Four stacked boxes joined by arrows: bid, build, host and legacy. Each lists a gain and a risk. Bid: signals ambition, but is costly and past bids were hit by scandals. Build: transport, venues and jobs, but overruns, evictions and labor abuses. Host: a global audience, but protests, boycotts and scrutiny. Legacy: tourism, image and sport for all, but unused venues and debt.", cap:"Every stage can add to or subtract from a host’s image."}
    ]},
    {h:"Three hosts, many views", body:[
      "Each case below has supporters and critics. Learn to state both.",
      {table:[
        ["Event","What the host sought","What critics raised"],
        ["Beijing 2008 Summer and 2022 Winter Games","2008: “One World, One Dream”, a modern China; Beijing became the first city to host both Games","2008: protests during the torch relay over Tibet. 2022: a diplomatic boycott by the US, UK, Canada, Australia and others over human rights, which China called politicizing sport"],
        ["Tokyo 2020, held in 2021","Recovery after the 2011 disaster; a “safe” Games in a pandemic","Postponed in March 2020 and held largely without spectators. Public opinion was divided. A later bribery scandal over sponsorship deals led to criminal charges"],
        ["FIFA World Cup, Qatar 2022","The first World Cup in the Arab world; a global stage for a small state","Treatment of migrant workers under the [[kafala]] system and LGBT rights; Qatar pointed to labor reforms and said much criticism showed double standards"]
      ]},
      "Qatar’s case shows how disputes over facts become part of the story. Estimates of migrant worker deaths differ greatly, depending on which deaths are counted and whether they are linked to World Cup projects. Qatar introduced a minimum wage in 2021 and changed rules on changing jobs. Human rights groups said enforcement remained weak. Saudi Arabia, due to host the 2034 World Cup, faces similar debates.",
      "The map of hosts is shifting. The 2026 World Cup was shared by Canada, Mexico and the United States. The 2030 tournament is to be co-hosted by Morocco, Portugal and Spain, with opening matches in Argentina, Paraguay and Uruguay to mark the centenary. Brisbane will host the 2032 Olympics. Co-hosting spreads costs and also spreads the image effects, good and bad, across several countries.",
      {ex:"Event: a city in Country X hosts a regional games.\n• Message: what image does X’s government promote? (modern, welcoming, united)\n• Audiences: home voters, neighbors, global media, sponsors\n• Gains: which stage of the cycle produced them?\n• Risks: what did scrutiny reveal? (costs, evictions, labor, rights)\n• Verdict for each audience: attraction, soft disempowerment, or little change?", label:"Example: analyzing any mega-event"},
      {tip:"Here is a memorable media example to watch. At the Rio 2016 closing ceremony, Japan’s handover segment for Tokyo 2020 featured Prime Minister Abe Shinzō appearing as the video-game character Mario. Ask what image it projected, and to whom."}
    ]},
    {h:"Soft disempowerment and sportswashing", body:[
      "Paul Michael Brannagan and Richard Giulianotti (2015) studied Qatar and coined the term [[soft-disempowerment|soft disempowerment]]. It means losing attraction because of the scrutiny that a high-profile event brings. Hosting invites the world to look, and it may not like everything it sees.",
      "[[sportswashing|Sportswashing]] is a critics’ term for using sport to distract from or improve a reputation damaged by human rights abuses. Human rights groups use it often. Host governments reject it, saying that sport opens societies and that critics apply standards unevenly. In analysis, treat it as a **claim to be tested**, not a description. What exactly is being “washed”, and for which audience? And is there evidence that views changed?",
      {ex:"**Task:** Test a practice claim: “Country Z used hosting the 2030 regional games to sportswash its human rights record.”\n1. First I state what is supposedly being “washed”, because the term needs an object: reports by UN bodies and NGOs on Z’s detention of journalists.\n2. Next I name the audience, because reputations differ by audience: foreign publics, foreign governments or Z’s own citizens? I choose publics in three neighboring countries.\n3. Then I find before-and-after evidence, because the claim is about change: polls in the three countries in 2028 and 2031 asking about Z, and media coverage of Z’s human rights in the same years.\n4. Then I look for rival explanations, because opinion moves for many reasons: a trade deal, a border incident or a new leader in Z could explain the change better than the games.\n5. Then I look for soft disempowerment, because hosting can backfire: did coverage of the detained journalists rise during the games?\n6. Finally I write a verdict for each audience.\n**Result:** “In the practice data, favorable views of Z rose slightly in one neighbor and fell in two, while coverage of the detentions doubled during the games. For these audiences the evidence fits soft disempowerment better than successful sportswashing.”\n**Common mistake:** using “sportswashing” as a description rather than a claim. Name the object, the audience and the evidence of change, and test rival explanations.", label:"Example: testing a sportswashing claim (practice data)"},
      {key:"The same event can create soft power and soft disempowerment at once, for different audiences."}
    ]},
    {h:"Heritage as diplomacy", body:[
      "The UNESCO [[world-heritage-convention|World Heritage Convention]] was adopted in 1972. States nominate sites. Expert advisory bodies (ICOMOS for cultural sites, IUCN for natural ones) evaluate them. The 21-member World Heritage Committee, made up of states, decides. A site must have [[outstanding-universal-value|outstanding universal value]]. A listing brings prestige and tourists, which is why [[heritage-diplomacy|heritage diplomacy]] matters to governments.",
      "Because states decide, nominations can become political. Lynn Meskell’s *A Future in Ruins* (2018) argued that committee members increasingly vote on political lines, sometimes against expert advice. Two cases, told with both sides:",
      {list:[
        "**Sites of Japan’s Meiji Industrial Revolution (2015).** Japan presented the sites as the story of its industrial modernization from the 1850s to 1910. South Korea objected that Koreans were forced to work at some sites during the Second World War. At inscription, Japan’s delegation acknowledged that many Koreans and others were “brought against their will and forced to work under harsh conditions”. It promised to explain the full history. Japan’s government later said this did not mean forced labor in the legal sense. South Korea read it as an admission. The committee has since repeatedly asked Japan to improve how it explains this history. Japan says it has implemented its commitments. (See {{japan-and-neighbours}} and the [[history-problem|history problem]].)",
        "**Temple of Preah Vihear (2008).** Cambodia nominated the temple, which stands on its border with Thailand, and it was inscribed in 2008. The listing triggered protests in Thailand and armed clashes between the two countries’ forces. In 2013 the International Court of Justice, interpreting its own 1962 judgment, found that Cambodia had sovereignty over the whole promontory of the temple. Thailand’s government and Thai critics had argued that the listing should wait until the surrounding border area was settled, or be prepared jointly. Cambodia held that the temple was its own, as the Court had ruled in 1962. Border tensions have flared again since, including armed clashes in 2025."
      ]},
      "Heritage diplomacy can also be cooperative. In 2014 China, Kazakhstan and Kyrgyzstan jointly inscribed a stretch of the Silk Roads. The nomination crossed borders by design. UNESCO’s separate 2003 Convention on intangible cultural heritage lists living practices. In 2013, for example, it inscribed both *washoku*, Japan’s traditional dietary culture, and *kimjang*, the Korean practice of making and sharing kimchi. Such listings feed nation branding and gastrodiplomacy (Lesson 3). Sometimes they also feed rivalry over who “owns” a shared tradition.",
      "A later case shows the process can also produce compromise. The Sado Island Gold Mines were inscribed in 2024 with South Korea’s agreement. Japan had agreed to exhibit the history of Korean workers there and to hold an annual memorial. Disputes followed. South Korean critics said the exhibit avoided calling the work forced. South Korea stayed away from the first memorial in November 2024 over Japan’s choice of government representative. Japan says it has kept its commitments."
    ]},
    {h:"Sports diplomacy: when the ball opens doors", body:[
      "[[sports-diplomacy|Sports diplomacy]] uses sporting contacts to open or ease relations. The classic case is [[ping-pong-diplomacy|ping-pong diplomacy]]. At the 1971 World Table Tennis Championships in Nagoya, Japan, the American player Glenn Cowan had a chance encounter with the Chinese star Zhuang Zedong. China then invited the US team, an invitation Mao Zedong personally approved. The team visited China in April 1971. Henry Kissinger made a secret trip to Beijing that July, and President Nixon visited China in February 1972.",
      {table:[
        ["Case","What sport did"],
        ["India–Pakistan “cricket diplomacy”","Leaders used matches for informal talks, such as President Zia ul-Haq’s visit to a match in India in 1987"],
        ["Iran v USA, 1998 World Cup","Iranian players gave their opponents white roses before the match"],
        ["Unified Korea team, 2018","North and South fielded one women’s ice hockey team at PyeongChang"]
      ]},
      "Sport does not cause peace. The 1969 war between El Salvador and Honduras is often called the “Football War” because it broke out after World Cup qualifying matches. But historians trace its causes to land, migration and border tensions; the matches were a trigger. Ping-pong worked because both governments already wanted an opening. Sport is a signal and a channel, not a cause. It also works in reverse. Boycotts, such as those of the 1980 Moscow and 1984 Los Angeles Olympics, use sport to punish rather than to open doors. So do bans, such as the sporting isolation of apartheid South Africa.",
      {terms:["sports-mega-event","soft-disempowerment","sportswashing","world-heritage-convention","outstanding-universal-value","heritage-diplomacy","sports-diplomacy","ping-pong-diplomacy"]}
    ]}
   ],
   try:[
    {id:"e4u8-l4-x1", type:"order", q:"Put the steps of ping-pong diplomacy in time order.", items:[
      {t:"US and Chinese players meet at the World Table Tennis Championships in Nagoya", why:"The players met in Japan in spring 1971."},
      {t:"The US table tennis team visits China", why:"The team made a short tour in April 1971, straight after the championships. Mao had personally approved the invitation."},
      {t:"Henry Kissinger makes a secret trip to Beijing", why:"Kissinger made this secret trip in July 1971."},
      {t:"President Nixon visits China", why:"Nixon went to China in February 1972."}
    ]},
    {id:"e4u8-l4-x2", type:"sort", q:"Does each outcome add to the host’s attraction or show soft disempowerment?", buckets:["Adds attraction","Soft disempowerment"], items:[
      {t:"Visiting fans post enthusiastic videos about the host city’s friendliness.", b:0, why:"The fans had a good time themselves, and their videos spread that attraction to others."},
      {t:"Global media investigate working conditions on stadium sites.", b:1, why:"The event invites this kind of attention, and it can reduce attraction. Brannagan and Giulianotti made this point."},
      {t:"Several governments announce a diplomatic boycott of the opening ceremony.", b:1, why:"The whole world can see this rebuke, and it damages the host’s image for those audiences."},
      {t:"A memorable opening ceremony is widely praised.", b:0, why:"People liked the show, so it adds to the host’s image."},
      {t:"Reports of evictions to make room for venues spread online.", b:1, why:"This is negative coverage, and it’s linked to the event."},
      {t:"Tourism rises in the years after the event.", b:0, why:"This may be a lasting benefit of the event, but you’d have to rule out other causes."}
    ]},
    {id:"e4u8-l4-x3", type:"mcq", q:"Which sentence about the Meiji Industrial Revolution sites is most accurate and neutral?", options:[
      {t:"Japan and South Korea disagree over what Japan’s 2015 statement meant.", ok:true, why:"When the sites were inscribed in 2015, Japan acknowledged that Koreans were brought against their will to work at some of them. The two governments have since disagreed over what this means and how the history is shown."},
      {t:"UNESCO rejected the sites in 2015 because of South Korea’s objections.", why:"This isn’t accurate, because the sites were inscribed in 2015."},
      {t:"Japan has fully resolved the issue, as UNESCO confirmed.", why:"This isn’t accurate. The committee has repeatedly asked Japan to improve its interpretation, while Japan says that it has kept its commitments."},
      {t:"The sites concern only the 1940s.", why:"This isn’t accurate. The sites are presented as the story of industrialization from the 1850s to 1910, and the dispute is about the wartime period at some of them."}
    ]},
    {id:"e4u8-l4-x4", type:"spot", q:"Tap each claim in this op-ed paragraph that **is presented as fact but needs attribution or evidence**.", ask:"needs attribution or evidence", parts:[
      {t:"Qatar hosted the 2022 World Cup, the first in the Arab world.", flag:false, why:"This is an established fact, so it doesn’t need attribution."},
      " ",
      {t:"The whole tournament was nothing but sportswashing.", flag:true, why:"Critics use the word sportswashing. The writer should say who argues this and what evidence supports it, and also that Qatar rejects the label."},
      " ",
      {t:"Qatar introduced a minimum wage in 2021.", flag:false, why:"This reform is documented, so the writer can state it as a fact."},
      " ",
      {t:"All the criticism came from hypocritical Western governments.", flag:true, why:"The writer can’t support this generalization, because human rights groups, workers’ organizations and many others criticized Qatar too. The double-standards argument is Qatar’s view, and the writer should say so."},
      " ",
      {t:"Estimates of worker deaths vary widely depending on what is counted.", flag:false, why:"People really do disagree about how to count the deaths, and the writer describes this accurately."}
    ]},
    {id:"e4u8-l4-x5", type:"match", q:"Match each event to the “first” it is known for.", pairs:[
      ["Tokyo 1964","First Olympic Games held in Asia","The Games showed the world how Japan had recovered after the war."],
      ["South Africa 2010","First FIFA World Cup held in Africa","No African country had hosted the World Cup before 2010."],
      ["Rio de Janeiro 2016","First Olympic Games held in South America","Brazil also hosted the World Cup two years earlier, in 2014."],
      ["Beijing 2022","First city to have hosted both Summer and Winter Games","Beijing had already hosted the Summer Games in 2008."],
      ["Qatar 2022","First FIFA World Cup in the Arab world","It was also the first World Cup held in November and December."]
    ]},
    {id:"e4u8-l4-x6", type:"mcq", q:"Tomás writes: “The 1969 Football War shows that sport causes wars.” What is the best correction?", options:[
      {t:"The matches were a trigger, not the cause.", ok:true, why:"Historians trace the war’s causes to land, migration and border tensions between El Salvador and Honduras. The matches only set it off. In the same way, sport can send signals and open channels in diplomacy, but it’s rarely the cause."},
      {t:"The war never happened; the name is a myth.", why:"The war really happened, in July 1969. Its nickname exaggerates the role of football."},
      {t:"The war was caused by FIFA.", why:"FIFA organized the qualifiers, but no historian blames it for the war."},
      {t:"Sport is always a force for peace, so the case is irrelevant.", why:"This goes too far, because sport can inflame tensions too. Tomás needs to separate triggers from causes."}
    ]},
    {id:"e4u8-l4-x7", type:"mcq", q:"Why can World Heritage nominations become political?", options:[
      {t:"States nominate sites and a committee of states decides.", ok:true, why:"National stories and diplomatic alliances can shape the result. Expert bodies give advice, but states decide, and this is what worries Meskell most."},
      {t:"UNESCO staff choose sites at random.", why:"States nominate the sites, and expert advisory bodies evaluate them."},
      {t:"Only private companies can nominate sites.", why:"Nominations come from the states that are parties to the Convention."},
      {t:"Listing a site transfers its sovereignty to UNESCO in Paris.", why:"A listing doesn’t change who has sovereignty. The state is still responsible for the site."}
    ]},
    {id:"e4u8-l4-x8", type:"explain", q:"Using the 2022 World Cup in Qatar, explain what “soft disempowerment” means and how one mega-event can win a host attraction with some audiences and lose it with others. Why do disputes over the facts make the case hard to judge?", size:"3–5 sentences", hint:"Set what Qatar sought beside what critics raised, and ask who was watching.", model:"Brannagan and Giulianotti coined soft disempowerment from their study of Qatar. Hosting invites the world to look, and the scrutiny can cost a state attraction. Qatar sought to stage the first World Cup in the Arab world and to present a small state to the world. Critics raised the treatment of migrant workers under the kafala system and LGBT rights. Qatar pointed to labor reforms, such as a minimum wage in 2021, and said much criticism showed double standards. So the same event can win attraction with one audience and lose it with another. Facts are disputed too. Estimates of migrant worker deaths differ greatly, so a verdict needs evidence audience by audience.", points:["Defines soft disempowerment as lost attraction caused by scrutiny (Brannagan and Giulianotti)", "Gives what Qatar sought and what critics raised", "Gives Qatar’s reply: labor reforms and the charge of double standards", "Explains that effects can differ by audience", "Notes that disputed facts, such as death estimates, mean each audience needs its own evidence"]}
   ],
   apply:{
    intro:"Watch and read how events and heritage are presented. Use free official pages and videos.",
    tasks:[
     {t:"Read a host’s story and its critics", how:[
       "Choose one mega-event (Beijing 2008 or 2022, Tokyo 2020, Qatar 2022, or another).",
       "Find the official opening-ceremony summary or highlights. Also find one report from a human rights organization or a newspaper from another region.",
       "Write the host’s intended message in one sentence and the main criticism in one sentence. Then name one audience for whom each would be convincing."
     ], write:"Event… Host’s message… Main criticism… Audience convinced by each… Soft power, soft disempowerment, or both?"},
     {t:"Look up a World Heritage decision", how:[
       "Open the UNESCO World Heritage Centre website and find the page for one site in your region.",
       "Note why it was inscribed (the criteria) and whether the committee has asked the state for anything since.",
       "Ask whether any neighbor or group tells the site’s history differently."
     ], write:"Site… Criteria… Later committee requests… Other narratives…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. Is “sportswashing” an analytical concept or a political accusation?",
       "2. Should the World Heritage Committee follow its expert advisers more closely?",
       "3. Did ping-pong diplomacy change history, or was it only a nice show for a decision already made?"
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"Three things in your notes. One mega-event’s message and criticism. One World Heritage site’s record. A seminar paragraph with a counter-argument."
   },
   read:[
    {book:"cullpd", where:"Section 4.3 “Cultural Diplomacy: The Family of Man Exhibit” and Section 5.3 “Cultural Diplomacy: The Image of the Soviet Union”", note:"How a single event or exhibition can succeed or backfire."},
    {book:"eir", where:"Chapter 13 “Voices of the People”", note:"How publics and protest shape international politics."},
    {book:"dbb", where:"Chapter 2, section 2 “Asia and Oceania”, subsection 3 “Korean Peninsula” (the part on the Republic of Korea)", note:"Japan’s official account of its relations with South Korea; compare it with South Korean sources."}
   ]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"e4u8-l5", title:"Does soft power work? Evaluation, comparison and the policy brief", minutes:65,
   hook:{q:"A 2021 study used Gallup World Poll interviews held just before and just after 86 visits by leaders of nine countries to 38 host countries. On average, how did host publics’ approval of the visiting leader change?", options:["No measurable change","It rose by about 2 percentage points","It rose by about 20 percentage points","It fell, because visits draw protests"], answer:1, reveal:"**It rose by about 2.3 percentage points**, according to Goldsmith, Horiuchi and Matush (*American Political Science Review*, 2021). In their study, the effect lasted up to about three weeks and was larger when the media covered the visit. A small effect, but a real one, measured carefully. This lesson asks what counts as evidence that soft power works, compares country cases, and shows how to turn analysis into a policy brief."},
   goals:[
     "Explain why soft power is hard to evaluate: outputs, outcomes and impact, and the attribution problem",
     "Summarize the main empirical studies and what they can and cannot show",
     "Compare six country cases from different regions on assets, tools and limits",
     "Plan and write a short, balanced policy brief"
   ],
   learn:[
    {h:"Why evaluation is hard", body:[
      {lead:"A ministry spends a large sum on a cultural festival abroad. A year later, how would anyone know whether it worked?"},
      "Evaluators separate [[outputs-outcomes-impact|outputs, outcomes and impact]]. **Outputs** are what you did and who you reached (concerts held, viewers, alumni). **Outcomes** are changes in the audience (knowledge, attitudes, new contacts). **Impact** is the policy result you wanted (a partnership, a vote, a deal). Most reports count outputs, because they are easy. Impact is what matters, and hardest to show.",
      "A [[theory-of-change|theory of change]] spells out how each step is supposed to lead to the next, so that each link can be tested.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e8b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-sage" x="10" y="10" width="122" height="44" rx="8" stroke-width="2"/><text x="71" y="37" text-anchor="middle">Resources</text><text class="s" x="144" y="37">budget, artists, alumni</text><path class="d-ink" d="M71,56 V68" stroke-width="2" marker-end="url(#e8b)"/><rect class="d-sage" x="10" y="72" width="122" height="44" rx="8" stroke-width="2"/><text x="71" y="99" text-anchor="middle">Activities</text><text class="s" x="144" y="99">tours, broadcasts, exchanges</text><path class="d-ink" d="M71,118 V130" stroke-width="2" marker-end="url(#e8b)"/><rect class="d-gold" x="10" y="134" width="122" height="44" rx="8" stroke-width="2"/><text x="71" y="161" text-anchor="middle">Outputs</text><text class="s" x="144" y="161">audiences reached, alumni</text><path class="d-ink" d="M71,180 V192" stroke-width="2" marker-end="url(#e8b)"/><rect class="d-gold" x="10" y="196" width="122" height="44" rx="8" stroke-width="2"/><text x="71" y="223" text-anchor="middle">Outcomes</text><text class="s" x="144" y="223">views shift, ties formed</text><path class="d-ink" d="M71,242 V254" stroke-width="2" marker-end="url(#e8b)"/><rect class="d-rose" x="10" y="258" width="122" height="44" rx="8" stroke-width="2"/><text x="71" y="285" text-anchor="middle">Impact</text><text class="s" x="144" y="285">cooperation, policy change</text><text class="s" x="170" y="324" text-anchor="middle">Each step down is harder to measure and attribute</text></svg>', alt:"A vertical chain of five boxes joined by arrows. Resources: budget, artists, alumni. Activities: tours, broadcasts, exchanges. Outputs: audiences reached, alumni. Outcomes: views shift, ties formed. Impact: cooperation, policy change. A note says each step down is harder to measure and attribute.", cap:"A theory of change for public diplomacy. Most reporting stops at outputs."},
      "Then comes the [[attribution-problem|attribution problem]]. Even if attitudes improve, many things besides your festival could have caused it, such as news events, trade, migration or a rival’s mistakes. Effects are slow, and the audience may be small but important (future leaders) or large but unimportant for policy. This is why the research methods unit stresses causal inference (see {{regression-causal-inference}} and {{process-tracing}})."
    ]},
    {h:"What the evidence shows", body:[
      "A few careful studies give partial answers.",
      {table:[
        ["Study","Question","Finding"],
        ["Goldsmith & Horiuchi, *World Politics* (2012)","Does foreign opinion of US foreign policy affect cooperation with the US?","Surveys in 58 countries. Opinion had a large effect on troop commitments to the Iraq war in 2003. It had weaker effects on other issues, depending on how salient the issue was to the public"],
        ["Atkinson, *Foreign Policy Analysis* (2010)","Do US-hosted exchanges spread liberal values?","Yes, under conditions: deep social contact and later influence at home"],
        ["Goldsmith, Horiuchi & Matush, *APSR* (2021)","Do leaders’ visits change foreign opinion?","A small rise in approval lasting up to about three weeks, larger with media coverage"]
      ]},
      "Read these carefully. The first shows that public opinion abroad can constrain governments, a key step in Nye’s argument. But it says little about what *creates* favorable opinion. The second faces [[selection-bias|selection bias]], which the author addresses but cannot remove. The third measures short-term attitudes, not policy.",
      "Large surveys also show the limits of spending. China has invested heavily in cultural diplomacy. Yet international surveys such as the Pew Research Center’s have found mostly unfavorable views of China in many high-income countries. Surveys in Africa, such as Afrobarometer’s, have found more positive views of China’s influence. Audience and policy matter as much as budget. Scholars disagree about how much these patterns reflect public diplomacy, economic ties or reactions to foreign policy, which is itself an attribution problem."
    ]},
    {h:"Comparing cases", body:[
      "Comparison is the standard way to learn about soft power (see {{comparative-method}}). Here are six cases from four regions. Treat the cells as starting hypotheses to check, not settled facts.",
      {table:[
        ["Country","Main assets","Main tools","Limits and debates"],
        ["Japan","Anime, food, design, aid record, safety","Japan Foundation, Cool Japan, aid","History issues with neighbors; policy funds criticized"],
        ["South Korea","Dramas, K-pop, film, technology","Cultural-industry support, cultural centers","Political shocks (THAAD); backlash in some markets"],
        ["China","Economy, heritage, language, aid","State media, Confucius Institutes, scholarships","Credibility of state-run messages; views differ sharply by region"],
        ["India","Cinema, yoga, diaspora, democracy","ICCR, Yoga Day, diaspora outreach","Assets not converted into influence (Thussu)"],
        ["Germany","Reconciliation story, products, culture","Goethe-Institut, DW, exchanges, 2006 World Cup","Image swings with crises and policy debates"],
        ["Nigeria","Nollywood, Afrobeats, diaspora","Mostly market-led; limited state strategy","Global image shaped by security and governance news"]
      ]},
      "Nigeria is an instructive contrast. Its video-film industry is often dated to *Living in Bondage* (1992), and its music was recognized when Burna Boy won a Grammy in 2021. Both spread across Africa and the diaspora mainly through markets and fans, with little state planning. Brazil offers a Latin American parallel: football, music and two mega-events in 2014 and 2016, alongside protests in 2013 against their cost. To build a comparison, work in four steps. First, choose a clear question, for example: does state support explain how far a cultural wave spreads? Second, choose cases that vary on the factor you care about. Third, collect the same kinds of evidence for each case (budgets, audience surveys, export data, expert interviews). Fourth, look for the mechanism, not just the correlation. A [[most-similar-design|most-similar]] or [[most-different-design|most-different]] design (see {{case-study-research}}) helps. Comparing Japan and South Korea holds region and wealth roughly constant. Comparing South Korea and Nigeria asks whether market-led waves need the state at all."
    ]},
    {h:"What the cases suggest, and what they don’t", body:[
      "Comparisons like this generate hypotheses. Four come up often in the literature. Treat each as a claim to test, not a finding:",
      {ol:[
        "**Market-led waves travel further than state messaging.** Korean drama, Japanese anime and Nigerian film spread mainly through companies, platforms and fans. Governments helped some of them, but none was created by a ministry.",
        "**Policies and history set an upper limit.** Attraction to products does not erase disputes over history or foreign policy, as Japan’s relations with some neighbors and views of China in many high-income countries suggest. This is Nye’s own point that policies are a source of soft power, and they can hurt as well as help.",
        "**Events give short boosts, not lasting change.** Germany’s 2006 World Cup was widely reported to have improved its image abroad. Germany has ranked at or near the top of the Nation Brands Index in most years since. But separating the event’s effect from decades of reconciliation and exports is hard.",
        "**Credibility depends on distance.** Messages seen as coming straight from a government are trusted less; independent voices, from artists to alumni, carry more weight."
      ]},
      "Each hypothesis has counter-examples, which is what makes them good seminar material. A strong paper picks one, defines it, chooses cases that can test it, and says what evidence would prove it wrong."
    ]},
    {h:"Writing a policy brief", body:[
      "A [[policy-brief|policy brief]] is a short document, often two to four pages, that gives a busy decision-maker evidence and options on one problem. [[think-tank|Think tanks]], ministries and international organizations publish them, and many graduate programs set them as assignments. Unlike an essay, it puts the conclusion first.",
      {ol:[
        "**Title** that states the issue, ideally the main message.",
        "**Key messages or summary** in three to five bullet points.",
        "**The problem and why it matters now**, with the decision the reader faces.",
        "**Evidence**: what is known, from which sources, and how strong it is.",
        "**Options**, each with costs, benefits and risks.",
        "**Recommendations**, specific and feasible, linked to the evidence.",
        "**Sources**, short and reliable."
      ]},
      {ex:"Title: Fewer festivals, more listening: refocusing Country X’s cultural budget in Southeast Asia\nKey messages:\n• Most of the budget funds one-off festivals whose effects are not measured.\n• Studies suggest sustained contact (exchanges, language teaching) works better than events, though evidence is limited.\n• We recommend moving part of the budget to exchanges and a regional opinion survey, with a review in three years.", label:"Example: the opening of a brief"},
      {ex:"**Task:** Continue the brief above: write its evidence and options sections for Country X’s cultural budget in Southeast Asia.\n1. First I sort the evidence by strength, because a brief must say how much you can rely on it. Stronger: Atkinson (2010) found US-hosted exchanges associated with the spread of liberal values, under conditions of deep contact and later influence. Relevant but limited: Goldsmith, Horiuchi and Matush (2021) found that leaders’ visits raise approval only for a few weeks. Missing: any evaluation of X’s own festivals.\n2. Next I write the evidence in plain words with honest hedges, because the reader is busy and the evidence is partial: “Studies suggest… though evidence is limited and comes mostly from US programs.”\n3. Then I set out options with costs and risks, because the reader must choose. A: keep the current mix (no change costs; still no evidence of results). B: move 30 percent of the budget to exchanges and a regional opinion survey (slower results; partners may miss canceled festivals). C: move everything to exchanges (largest possible effect; loses visibility and is politically risky).\n4. Then I answer the strongest objection before recommending, because readers will raise it: “Festivals give ministers visible results.” Reply: keep a few flagship events, and evaluate them.\n5. Finally I recommend, keeping evidence and values visibly separate.\n**Result:** “Recommendation: Option B, reviewed after three years using the survey. This rests on limited evidence and on a judgment that long-term contact matters more than visibility; a reader who values visibility more may prefer Option A.”\n**Common mistake:** offering one real option and two weak ones that nobody would choose. Each option should be one that a reasonable official might choose.", label:"Example: writing the evidence and options sections"},
      "Know your reader. A minister wants the decision, the cost and the risk. A technical official wants more evidence. A parliamentary committee wants options. Canada’s International Development Research Centre funds research for policy. It advises keeping a brief to about two pages or 1,500 words and writing the summary last. It also advises testing the draft on a colleague who does not know the issue.",
      "Briefs on soft power have their own traps:",
      {list:[
        "**Ranking worship:** using an index rise as proof of success.",
        "**Output inflation:** counting events and followers as if they were influence.",
        "**One-cause stories:** crediting a campaign for changes that trade, news or a rival’s mistakes could explain.",
        "**Hidden values:** presenting a preference (more culture spending, fewer broadcasters) as if the evidence required it.",
        "**Ignoring the audience:** treating “world opinion” as one public."
      ]},
      "Style rules: plain words, short paragraphs, headings that tell the story, numbers with sources and dates, and honest [[hedging]] where evidence is weak. Keep **evidence** and **recommendation** visibly separate, so readers who disagree with your values can still use your analysis. Address the strongest objection (a [[counterargument]]) before the recommendations (see {{building-an-argument}}).",
      {terms:["outputs-outcomes-impact","theory-of-change","attribution-problem","policy-brief"]}
    ]}
   ],
   try:[
    {id:"e4u8-l5-x1", type:"sort", q:"Is each item an output, an outcome or an impact of a public diplomacy program?", buckets:["Output","Outcome","Impact"], items:[
      {t:"12,000 people attended the touring exhibition.", b:0, why:"This number tells you how many people the program reached, so it’s an output."},
      {t:"Surveyed visitors knew more about the country afterwards than a comparison group.", b:1, why:"The visitors’ knowledge changed, and a change in the audience is an outcome."},
      {t:"The partner government signed a new research cooperation agreement.", b:2, why:"The agreement is a policy result, so it’s an impact. You’d need more evidence to say that the exhibition caused it."},
      {t:"The broadcaster published 300 news items in a new language.", b:0, why:"This number tells you what the broadcaster produced, so it’s an output."},
      {t:"Alumni of an exchange set up a joint business association.", b:1, why:"The alumni formed new ties, and a change like this in the audience is an outcome."},
      {t:"The country won the partner’s support in a UN vote.", b:2, why:"The partner’s vote is a policy result, so it’s an impact."}
    ]},
    {id:"e4u8-l5-x2", type:"mcq", q:"Favorable views of Country Y rose in Country Z after Y’s cultural festival there. What is the strongest reason to be cautious before crediting the festival?", options:[
      {t:"The attribution problem: other events in the same period, such as a trade deal or news coverage, could explain the rise.", ok:true, why:"Views were different before and after the festival, but that doesn’t show why. You need a comparison or a clear mechanism before you can credit one cause."},
      {t:"Festivals are hard power.", why:"Festivals are a soft power tool. The reason to be cautious has to do with the evidence for their effect."},
      {t:"Opinion surveys can never be trusted.", why:"This goes too far, because good surveys are useful. The problem is how you get from a survey to a cause."},
      {t:"The festival was too small to matter.", why:"The size of the festival doesn’t settle the question. You need evidence about the cause."}
    ]},
    {id:"e4u8-l5-x3", type:"mcq", q:"What did Goldsmith and Horiuchi (2012) find?", options:[
      {t:"Foreign opinion affected cooperation with the US.", ok:true, why:"Their surveys covered 58 countries. Opinion about US foreign policy mattered strongly for troop commitments to Iraq, but the effect depended on how important the issue was to the public."},
      {t:"Foreign opinion has no effect on governments.", why:"Goldsmith and Horiuchi found the opposite, with significant effects on some decisions."},
      {t:"Exchange programs spread liberal values.", why:"Atkinson (2010) studied exchange programs and liberal values."},
      {t:"Leaders’ visits raise approval by about 2 percentage points.", why:"This result comes from a later study by Goldsmith, Horiuchi and Matush (2021)."}
    ]},
    {id:"e4u8-l5-x4", type:"order", q:"Put the sections of a policy brief in the order this lesson recommends.", items:[
      {t:"Title stating the issue or main message", why:"The title comes first, so that the reader knows the main point at once."},
      {t:"Key messages in a few bullet points", why:"A brief gives its conclusion early, so the key messages follow the title."},
      {t:"The problem and why it matters now", why:"This section explains the decision that the reader has to make."},
      {t:"Evidence and how strong it is", why:"Here you say what is known, which sources it comes from and how strong it is."},
      {t:"Options with costs, benefits and risks", why:"With clear options, the person who decides has real choices."},
      {t:"Recommendations", why:"Good recommendations are specific, feasible and linked to the evidence."},
      {t:"Sources", why:"The list of sources comes at the end, and it should be short and reliable."}
    ]},
    {id:"e4u8-l5-x5", type:"spot", q:"A good policy brief is clear, specific and careful with evidence. Tap each sentence in this draft brief that breaks these rules.", ask:"breaks the style rules", parts:[
      {t:"Key message: exchanges are associated with lasting ties, but evidence of policy impact is limited.", flag:false, why:"This message is clear, and it says openly how limited the evidence is."},
      " ",
      {t:"Since time immemorial, humanity has sought to understand the Other through culture.", flag:true, why:"This is a vague opening from an essay. A brief starts with the main point and the decision."},
      " ",
      {t:"A 2021 study found that leaders’ visits raised approval by about 2.3 points (Goldsmith, Horiuchi & Matush).", flag:false, why:"The sentence gives a specific number and its source, as a brief should."},
      " ",
      {t:"Our values demand that we obviously spend more, so the evidence is clear.", flag:true, why:"The sentence mixes values with evidence and claims too much. Keep the recommendation and the evidence separate."},
      " ",
      {t:"Option B costs less but would take five years to show results.", flag:false, why:"The sentence tells the reader plainly what they’d gain and what they’d lose with Option B."}
    ]},
    {id:"e4u8-l5-x6", type:"match", q:"Match each country case to a limit or debate scholars raise about it.", pairs:[
      ["Japan","Unresolved history issues limit appeal among some neighbors","Japan’s culture can be popular while people still disagree about the past."],
      ["South Korea","Political shocks, like the THAAD missile dispute, can block cultural flows","After the THAAD decision, there were reports of informal restrictions in China from 2016."],
      ["China","Views of the country differ sharply between regions despite large investment","Surveys show a contrast between high-income countries and parts of Africa."],
      ["India","Rich assets not yet converted into influence","Thussu makes this argument about India."],
      ["Nigeria","Largely market-led success with little state strategy","Nollywood and Afrobeats grew mainly through markets and fans."]
    ]},
    {id:"e4u8-l5-x7", type:"number", q:"Practice data: in an evaluation, 300 exchange alumni were surveyed. 240 said they had kept professional contacts in the host country. What percentage is that?", answer:80, tol:0.5, unit:"%", why:"Divide the part by the whole: 240 ÷ 300 = 0.8 = 80%. This is an outcome measure, and without a comparison group it can’t show that the exchange caused the contacts.", wrongs:[
      {v:125, tol:0.5, why:"You divided 300 by 240. The part (240) goes on top."},
      {v:60, tol:0.5, why:"You subtracted 240 from 300 and used the difference as a percentage. Divide the part by the whole instead."}
    ], hint2:"Divide the part by the whole, then multiply by 100."},
    {id:"e4u8-l5-x8", type:"explain", q:"The lesson’s three studies each answer only part of the question “does public diplomacy work?”. Using the theory of change, explain which link each study tests and what it leaves open.", size:"3–5 sentences", hint:"Place each study somewhere on the chain from activities to outputs, outcomes and impact.", model:"A theory of change runs from activities to outputs, then outcomes (views shift) and impact (cooperation or policy change). Goldsmith and Horiuchi (2012) test the last link. Foreign opinion of US policy had a large effect on troop commitments to Iraq in 2003. But they say little about what creates favorable opinion. Atkinson (2010) tests whether exchanges change people. She finds that they spread liberal values under conditions. But she faces selection bias, which the study addresses but can’t remove. Goldsmith, Horiuchi and Matush (2021) found that leaders’ visits raised approval for about three weeks. That is a short-term outcome, not policy. Each tests one link, not the whole chain.", points:["Describes the chain from outputs to outcomes and impact", "Places Goldsmith and Horiuchi (2012) at the link from opinion to policy, and notes its limit", "Places Atkinson at outcomes and names selection bias", "Places the 2021 study of leaders’ visits at short-term attitudes, not policy", "Concludes that each study tests one link, not the whole chain"]}
   ],
   apply:{
    intro:"Bring the unit together: evaluate, compare and write. Use free public sources.",
    tasks:[
     {t:"Write a theory of change", how:[
       "Choose one real program: a cultural institute, an international broadcaster, a festival or an exchange scheme.",
       "Write its resources, activities, outputs, intended outcomes and intended impact.",
       "Mark the weakest link, and say what evidence would test it."
     ], write:"Program… Resources… Activities… Outputs… Outcomes… Impact… Weakest link and how to test it…"},
     {t:"Compare two cases", how:[
       "Choose two of the six cases in the lesson, or add your own from another region.",
       "For each, find one official source (a government or agency page) and one independent source (a study, survey or quality news report).",
       "Fill the four columns of the table for both and write two sentences on what the comparison suggests."
     ], write:"Cases… Assets… Tools… Limits… Official and independent sources… What the comparison suggests…"},
     {t:"Draft a one-page policy brief", how:[
       "Pick a decision-maker (for example a culture ministry, a city government or a broadcaster’s board) and one question about soft power.",
       "Write a title, three key messages, the problem, the evidence, two options and one recommendation.",
       "Check: is evidence separate from recommendation, is every number sourced and dated, and have you addressed the strongest objection?"
     ], write:"Reader and question… Title… Key messages… Problem… Evidence… Options… Recommendation… Strongest objection…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. If soft power cannot be measured well, should governments keep spending on it?",
       "2. Is market-led cultural success more credible than state-led promotion?",
       "3. Which is the better test of soft power: public opinion abroad or the behavior of foreign governments?"
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"A theory of change for one program, a two-case comparison with sources, a one-page policy brief and a seminar paragraph."
   },
   read:[
    {book:"cullpd", where:"Section 7 “Conclusion: The Future of Public Diplomacy”", note:"Cull’s own lessons for practitioners."},
    {book:"eir", where:"Chapter 12 “Connectivity, Communications and Technology”", note:"Background on how communication technology changes international politics."},
    {book:"ipsrm", where:"Chapter 7, section 7.5 “Case Studies”", note:"A reminder of case study design before you compare cases."}
   ]
  }
  ],
  checkpoint:["e4u8-q02","e4u8-q06","e4u8-q09","e4u8-q12","e4u8-q16","e4u8-q20","e4u8-q23","e4u8-q27","e4u8-q31","e4u8-q36","e4u8-q40","e4u8-q44"],
  cpBank:[
   {id:"e4u8-cp01", lesson:"e4u8-l1", level:1, q:"Country A’s plan for a region pairs naval patrols and arms sales with scholarships, film festivals and language classes, all run as one strategy. Which idea names this?", options:[
     {t:"Sharp power", why:"Sharp power means that a country manipulates, censors or deceives. Open scholarships and festivals don’t do that, and patrols are ordinary hard power."},
     {t:"Command power", why:"Command power means getting others to do what you want against their wishes. This plan deliberately adds attraction to the military tools."},
     {t:"Soft disempowerment", why:"Soft disempowerment means losing attraction because of the scrutiny that a big event brings. Country A isn’t losing any attraction here."},
     {t:"Smart power", ok:true, why:"Country A combines hard and soft tools in one strategy, and this is called smart power. Suzanne Nossel and Nye both used the phrase."}]},
   {id:"e4u8-cp02", lesson:"e4u8-l1", level:2, q:"Over decades, a powerful state’s universities, films and textbooks shape a neighbor’s elites, so that they come to want the same economic model. There is no pressure or payment. Which ideas fit best?", options:[
     {t:"Dahl’s first face: A gets B to do something B would not otherwise do", why:"In the first face, someone acts against what they prefer. Here, the elites’ preferences themselves have changed."},
     {t:"Lukes’s third face of power, shaping wants, and Nye’s “co-optive power”", ok:true, why:"Lukes’s third face is power that shapes people’s wants and beliefs. Nye’s early phrase was co-optive power, which means getting others to want what you want."},
     {t:"Bachrach and Baratz’s second face: keeping issues off the agenda", why:"In the second face, someone controls what gets discussed. In this case, nobody is keeping an issue off the agenda."},
     {t:"Hard power, because the state is far larger and richer than its neighbor", why:"Hard power works through coercion or payment, and the scenario says that there was no pressure and no payment."}]},
   {id:"e4u8-cp03", lesson:"e4u8-l1", level:3, q:"A think tank says Country A’s TV dramas won it a fishing treaty with Country B. Using the lesson’s checklist, which evidence would test this claim best?", options:[
     {t:"The dramas’ huge viewing figures in Country B during the years before the treaty was signed", why:"Viewing figures show that a resource reached an audience. They don’t show that attraction changed the decision, and they don’t rule out money or pressure."},
     {t:"Country A’s rise in a published soft power index in the year that the treaty was signed", why:"The rank measures resources or reputation, and resources aren’t outcomes. It doesn’t tell you how this decision was made."},
     {t:"Signs that B’s lawmakers warmed to A through the dramas, and that no money or pressure was used", ok:true, why:"The checklist asks you for the audience, the mechanism and the evidence that would show it at work. It also asks what would show inducement instead, because many such claims turn out to be about loans or contracts."},
     {t:"A statement from Country A’s culture ministry saying its drama program fully achieved its aims", why:"Country A’s own claim isn’t independent evidence. It doesn’t show the mechanism, and it doesn’t rule out inducement."}]},
   {id:"e4u8-cp04", lesson:"e4u8-l2", level:1, q:"A small island state focuses its diplomacy on ocean science and fisheries rules, where it is seen as expert and credible, rather than trying to be heard on every issue. What is this called?", options:[
     {t:"Niche diplomacy", ok:true, why:"Gareth Evans spoke of niche diplomacy. Andrew Cooper’s book studied how middle and smaller powers concentrate on a few issues where they’re useful and credible."},
     {t:"Advocacy", why:"Advocacy means promoting a policy to foreign publics. The island state is choosing which issues to focus on."},
     {t:"Nation branding", why:"Nation branding uses campaigns to manage a country’s image. The island state chose a special policy field, which is a diplomatic strategy."},
     {t:"Ping-pong diplomacy", why:"In ping-pong diplomacy, contact through sport helped to open US–China relations. It wasn’t about choosing a few policy issues."}]},
   {id:"e4u8-cp05", lesson:"e4u8-l2", level:2, q:"A ministry is designing a new exchange program. Which design best matches Carol Atkinson’s three conditions for exchanges that spread values?", options:[
     {t:"A two-day tour of monuments for as many visitors as possible", why:"On a short tour, visitors have little social contact and don’t feel that they belong to a community with their hosts. A large number of visitors can’t replace that."},
     {t:"An online lecture series watched by a million people", why:"People who watch lectures have no personal contact and no shared community, and both are central to Atkinson’s conditions."},
     {t:"A long stay in a separate compound with only fellow nationals, for applicants picked at random", why:"If the visitors live apart, they can’t have deep contact with their hosts. When you pick people at random, you also ignore the condition of later influence at home."},
     {t:"Year-long stays with host families, for young officials likely to rise to influential posts", ok:true, why:"Atkinson names three conditions: deep social interaction, a shared sense of community with the hosts, and a later position of political influence. This design meets all three."}]},
   {id:"e4u8-cp06", lesson:"e4u8-l2", level:2, q:"A ministry wants to reach a skeptical foreign public. Which messenger best fits both Cull’s point about broadcasters and the hypothesis that “credibility depends on distance”?", options:[
     {t:"Daily posts by the minister repeating the official line", why:"People discount messages that seem to come straight from a government, so this is the least credible choice."},
     {t:"Former exchange students and artists in their own voices, plus a broadcaster with real editorial independence", ok:true, why:"This choice combines two lessons. In Lesson 2, broadcasters need independence if people are to believe them. In Lesson 5, independent voices carry more weight than government messages."},
     {t:"A broadcaster told never to report the government’s failures", why:"Cull says that a broadcaster needs independence to be credible, which can mean reporting the failures of its funder. A ban like this destroys trust."},
     {t:"Accounts that praise the government without saying who pays them", why:"Hidden funding is deception, so it’s closer to sharp power. Once people find out, they lose their trust."}]},
   {id:"e4u8-cp07", lesson:"e4u8-l3", level:1, q:"A national promotion video shows only young people in the capital, old temples and famous dishes. Rural regions, minorities and migrants never appear. Which critique of branding does this illustrate?", options:[
     {t:"Soft disempowerment", why:"Soft disempowerment means losing attraction because of scrutiny, usually around a big event. The problem with this video is who is missing from the image."},
     {t:"Representational force", why:"Representational force is a narrative that gives listeners no acceptable way to refuse. This video only leaves people out."},
     {t:"Exclusion", ok:true, why:"Critics such as Kaneva and Aronczyk note that minorities, regions and uncomfortable histories drop out of national brands."},
     {t:"Listening", why:"Listening means collecting foreign opinion, and it’s one of Cull’s elements of public diplomacy. It isn’t a critique of branding."}]},
   {id:"e4u8-cp08", lesson:"e4u8-l3", level:3, q:"A ministry ran a two-year slogan campaign abroad. Its country then rose two places in the Nation Brands Index. The minister calls this proof that the campaign worked. What is the best response?", options:[
     {t:"Anholt found no evidence campaigns change images; a two-place rise may be noise or have other causes", ok:true, why:"This reply uses three lessons. Anholt’s competitive identity comes from Lesson 3, and the limits of indices and the attribution problem come from Lessons 1 and 5."},
     {t:"Agreed, because the Nation Brands Index measures influence over foreign governments", why:"The Nation Brands Index was built for marketing, and it measures reputation in surveys. It doesn’t measure influence over policy."},
     {t:"Agreed, as long as the higher rank lasts for more than a single year", why:"Even a rank that lasts doesn’t show that the campaign caused it. Trade, news or policy changes could explain it."},
     {t:"The rise proves that the campaign was a form of sharp power", why:"The case doesn’t mention deception or censorship. We don’t even know whether the campaign had any effect at all."}]},
   {id:"e4u8-cp09", lesson:"e4u8-l4", level:2, q:"Advisory experts recommend that a site should not be inscribed on the World Heritage List. After lobbying, Committee members vote to inscribe it anyway. Whose argument does this pattern support?", options:[
     {t:"Brannagan and Giulianotti’s", why:"Brannagan and Giulianotti coined “soft disempowerment” for losing attraction through scrutiny of mega-events. They weren’t writing about heritage votes."},
     {t:"Lynn Meskell’s", ok:true, why:"In *A Future in Ruins*, Meskell argued that Committee members increasingly vote on political lines, sometimes against expert advice."},
     {t:"Grix and Lee’s", why:"Grix and Lee argued that emerging states seek status through mega-events. They didn’t study heritage votes."},
     {t:"Simon Anholt’s", why:"Anholt wrote about nation brands and competitive identity, not about voting in the World Heritage Committee."}]},
   {id:"e4u8-cp10", lesson:"e4u8-l4", level:3, q:"Two neighboring countries each seek UNESCO recognition for a pickling tradition that people on both sides practice. Which reading draws best on the unit?", options:[
     {t:"It falls under the 1972 Convention’s “outstanding universal value”, as judged by IUCN experts", why:"UNESCO has a separate convention for living practices, the 2003 Convention on intangible heritage. IUCN advises on natural sites."},
     {t:"A shared tradition can never be recognized for more than one state at a time", why:"Several states can share a listing. China, Kazakhstan and Kyrgyzstan jointly inscribed a stretch of the Silk Roads in 2014. The two neighbors have a problem because they’re rivals, not because of a rule."},
     {t:"It is a form of sportswashing, since both states want to clean up their image", why:"Critics use the word sportswashing when they talk about sport and damaged reputations. It doesn’t describe heritage listings."},
     {t:"Listings can feed nation branding and spark rivalry over who “owns” a shared tradition", ok:true, why:"This reading combines Lesson 4, on heritage diplomacy and rivalry over shared traditions, with Lesson 3, on gastrodiplomacy and the question of whose dishes represent the nation."}]},
   {id:"e4u8-cp11", lesson:"e4u8-l5", level:2, q:"A ministry’s plan reads: “Step 1: fund a film week abroad. Step 2: ? Step 3: the partner government supports our trade proposal.” What should a theory of change put in the middle so it can be tested?", options:[
     {t:"The number of tickets sold and the amount of media coverage", why:"Ticket sales are an output. A theory of change must say how outputs lead to outcomes and then to impact."},
     {t:"Our country’s rise in a published soft power index afterwards", why:"An index rank measures reputation or resources. It doesn’t show how this film week is linked to a policy decision."},
     {t:"Which audience’s attitudes it should change, and how that audience can sway the partner government", ok:true, why:"A theory of change spells out every link, so that you can check each one. Here, the missing links are the outcome (changed attitudes in a named audience) and the route from there to the impact."},
     {t:"Nothing: if outputs are high enough, the impact can safely be assumed", why:"This skips the hardest part. Most reports count outputs, but the ministry has to show the impact and can’t assume it."}]},
   {id:"e4u8-cp12", lesson:"e4u8-l5", level:3, q:"Surveys show that foreign publics now view Country A more favorably. A’s minister says this will win support from those governments on any issue. Which reply best combines Nye’s ideas with the evidence?", options:[
     {t:"Conversion can fail: opinion swayed governments mainly on issues their publics cared about", ok:true, why:"In Lesson 1, you learned that resources aren’t outcomes and that conversion can fail. In Lesson 5, opinion had a large effect on troop commitments to Iraq and weaker effects on less salient issues."},
     {t:"Agreed: favorable foreign opinion always converts into support from governments", why:"Nye himself warns that a country may fail to convert its resources into outcomes."},
     {t:"Foreign opinion never affects governments, so the surveys are irrelevant", why:"Goldsmith and Horiuchi found that foreign opinion can matter, and strongly so on salient issues. “Never” goes too far."},
     {t:"Leaders’ visits make lasting changes in opinion, so the minister should simply travel abroad more", why:"Goldsmith, Horiuchi and Matush found that visits raised approval a little for about three weeks. The change didn’t last."}]},
  ],
  codex:[
   {id:"soft-power-theory", title:"Soft power: the concept and its debates", aka:["soft power in depth","co-optive power","attraction"], tags:["power","soft power","theory"],
    summary:"Nye’s idea of influence through attraction, placed in the wider debate on power, with its main refinements and critiques.",
    levels:{
     starter:[
      "**Soft power** is the ability to get what you want because others are attracted to you, rather than because you threaten or pay them. Joseph Nye introduced the term in 1990 (see {{joseph-nye}}).",
      "Think of a school. One student gets her way by threats, another by handing out candy, and a third because classmates admire her and want to follow. The third has soft power.",
      "For countries, Nye named three sources: **culture** that others like, **political values** that a country lives up to, and **foreign policies** that others see as legitimate.",
      {key:"Soft power is about shaping what others want, so that you need fewer threats and payments."},
      "It has limits: attraction depends on the audience, governments cannot control most of it, and having attractive films or universities does not guarantee any particular result."
     ],
     builder:[
      "**The spectrum.** In *Soft Power* (2004) Nye placed power behavior on a line from **command** (coercion, inducement) to **co-optive** (agenda-setting, attraction). Real policies mix them.",
      "**The faces of power.** Political scientists distinguish three faces: Dahl (1957) on getting others to act against their wishes; Bachrach and Baratz (1962) on keeping issues off the agenda; Lukes (1974) on shaping wants and beliefs. Nye linked soft power especially to the second and third.",
      "**Resources and outcomes.** Nye stresses that soft power resources (culture, values, policies) must be converted into outcomes, and that conversion can fail. This is the main reason scholars ask “attractive to whom, and leading to what?”",
      "**Smart power** combines hard and soft tools. Suzanne Nossel used the term in 2004; Nye and Richard Armitage co-chaired a Commission on Smart Power in 2007.",
      "**Using the concept in a paper.** Specify the actor, the audience, the resource, the mechanism (how attraction is supposed to change behavior) and the evidence. Without these, “soft power” becomes a label for anything non-military."
     ],
     pro:[
      "**Critiques.** Todd Hall (2010) argued that soft power is too broad to be an analytical category and proposed narrower kinds of power. Janice Bially Mattern (2005) argued that attraction is socially constructed through language and can involve representational force, making soft power less soft than it sounds. Some realists treat attraction as a by-product of material success; some critical and postcolonial scholars read soft power as cultural [[hegemony]].",
      "**Travel of the concept.** China’s debate began in the early 1990s (Wang Huning, 1993) and entered party documents in 2007; Chinese scholars debate whether culture or political institutions are the core. Japan, South Korea, India, the Gulf states, Russia and many others have built soft power strategies, often equating it with cultural promotion.",
      "**Sharp power.** Walker and Ludwig (2017) coined the term for manipulative influence by authoritarian states; Nye accepted the distinction, while Chinese officials rejected the term. See {{sharp-power}}.",
      "**Evidence.** Goldsmith and Horiuchi (2012) found that foreign public opinion about US foreign policy affected some countries’ cooperation, conditional on issue salience: a key link in Nye’s argument. Measuring soft power itself remains difficult (see {{measuring-soft-power}}).",
      {tip:"In seminars, the strongest uses of soft power are narrow: one actor, one audience, one mechanism, testable evidence."}
     ]
    },
    related:["joseph-nye","sharp-power","measuring-soft-power","public-diplomacy-practice","constructivism","realism"],
    read:[{book:"ospol", where:"Chapter 14, section 14.1 “What Is Power, and How Do We Measure It?”"}],
    sources:[{t:"Cull, Public Diplomacy: Lessons from the Past (CPD, 2009), section 1.3 “Soft Power”", url:"https://uscpublicdiplomacy.org/sites/uscpublicdiplomacy.org/files/useruploads/u35361/2009%20Paper%202.pdf"},{t:"Goldsmith & Horiuchi, “In Search of Soft Power” (working paper, 2011; published in World Politics, 2012): abstract", url:"https://econpapers.repec.org/RePEc:een:crwfrp:1108"}],
    checked:"2026-11"},

   {id:"sharp-power", title:"Sharp power", aka:["authoritarian influence","malign influence"], tags:["power","information","authoritarianism"],
    summary:"A 2017 term for influence that manipulates, distracts or censors rather than attracts, and the debate about whether it helps analysis.",
    levels:{
     starter:[
      "**Sharp power** is a term coined in 2017 by Christopher Walker and Jessica Ludwig of the US-based National Endowment for Democracy. They used it for efforts by authoritarian governments to influence other societies by manipulation and censorship rather than attraction.",
      "Picture two visitors to a town. One wins friends by being generous and interesting. The other secretly pays people to repeat his views and pressures the local newspaper not to criticize him. The first uses soft power; the second, in Walker and Ludwig’s terms, sharp power.",
      "Examples they discussed include pressure on publishers, academics and media abroad, and covert funding of commentary. Their main cases were China and Russia.",
      {warn:"The term is contested. Chinese officials and state media called it a smear; some scholars think it blurs the line between ordinary public diplomacy and manipulation."}
     ],
     builder:[
      "**Origins.** Walker and Ludwig published “The Meaning of Sharp Power” in *Foreign Affairs* on November 16, 2017; the National Endowment for Democracy released a report on authoritarian influence in the democratic world in December 2017, with case studies from Latin America and Central Europe.",
      "**The claim.** Democracies, they argued, had relied on the soft power paradigm and so failed to see influence that exploits their openness: it “pierces” their information environments rather than attracting them.",
      "**Nye’s response.** Nye (2018) agreed that the difference matters and placed it in methods: soft power relies on openness and voluntary attraction; sharp power on deception, coercion or covert action. Openness is the test, not who the actor is.",
      "**Critiques.** Some scholars argue that democracies also run covert influence operations, so a term aimed at authoritarian states risks a double standard; others say existing words (propaganda, influence operations, information warfare) already cover it. Chinese commentary rejected the term as part of a campaign against China.",
      "**How to use it.** Describe the method (covert funding, intimidation, censorship, disinformation), the target and the evidence. A cultural center that is open about its funding is not sharp power because of who funds it."
     ],
     pro:[
      "**Conceptual position.** Sharp power is less a new kind of power than a reclassification of old practices for the age of global media and platforms. It overlaps with research on [[influence-operation|influence operations]], [[information-disorder|information disorder]] and “united front” work, studied in the media unit of this track.",
      "**Measurement.** Evidence is usually case-based: investigative journalism, leaked documents, court cases and platform takedown reports. Generalizing from these to “a country’s sharp power” is risky; be clear about which incidents you rely on.",
      "**Normative stakes.** The term was coined by a democracy-promotion organization funded largely by the US Congress. That does not make it wrong, but it is part of the context a careful writer notes, as one would for terms coined by any government-linked body.",
      "**Seminar test.** Can the same activity be soft power to one audience and sharp power to another? For example, sponsored content that is labeled in one country and unlabeled in another. Method and transparency, not the funder alone, decide the classification."
     ]
    },
    related:["soft-power-theory","international-broadcasting","confucius-institutes","joseph-nye"],
    sources:[{t:"National Endowment for Democracy: The Meaning of Sharp Power", url:"https://ned.org/the-meaning-of-sharp-power-how-authoritarian-states-project-influence"},{t:"Xinhua: Who’s behind the term “sharp power”? (February 2018)", url:"https://www.xinhuanet.com/english/2018-02/13/c_136972986.htm"}],
    checked:"2026-11"},

   {id:"measuring-soft-power", title:"Measuring soft power: indices and their limits", aka:["soft power index","soft power rankings","nation brand rankings"], tags:["soft power","measurement","indices"],
    summary:"What the main soft power and nation brand indices measure, how they do it, and why rankings cannot show influence on their own.",
    levels:{
     starter:[
      "Every year, rankings announce which countries have the most soft power. They are useful starting points but they measure **perceptions and resources**, not influence.",
      "Two well-known ones: the **Brand Finance Global Soft Power Index**, a large survey about all 193 UN member states (as of its January 2026 edition, led by the United States, China, Japan and the United Kingdom), and the **Anholt-Ipsos Nation Brands Index**, which asks people in about 20 countries to rate 50 nations on six dimensions (Japan ranked first in the 2025 edition, as reported).",
      {key:"Before quoting a rank, ask: who was asked, about what, and does it show any change in behavior?"},
      "Ranks also move for reasons unrelated to policy, such as a war, a disaster or a sporting win."
     ],
     builder:[
      {table:[
        ["Index","Method","Limit"],
        ["Brand Finance GSPI (since 2020)","Survey: over 150,000 respondents in over 100 countries in 2026; key measures of familiarity, reputation and influence, plus eight pillars such as governance, international relations, and culture and heritage","Perceptions only; pillar weights chosen by the producer"],
        ["Anholt-Ipsos NBI (since 2005)","Online panels in about 20 countries rate 50 nations on exports, governance, culture, people, tourism, immigration and investment","Reputation, built for marketing"],
        ["Soft Power 30 (2015–2019)","Mix of objective data and polling","Discontinued"],
        ["Lowy Asia Power Index","Cultural influence as one of eight measures","Asia only"]
      ]},
      "**Resources versus outcomes.** Counting universities, museums or tourists measures resources. Polling favorability measures attitudes. Neither shows that a government changed its behavior because of attraction.",
      "**Weights and samples.** Each index chooses its weights and its respondents. Changing them can reorder the table. Rankings near each other often differ by less than the survey’s error."
     ],
     pro:[
      "**Validity problems.** Indices conflate size and attraction (big countries are more familiar), and familiarity with liking. Some include hard-power indicators. Commercial producers sell consulting services to governments, a potential conflict of interest.",
      "**Better designs.** Researchers test specific links: does opinion of a country’s policy affect cooperation (Goldsmith and Horiuchi 2012)? Do leaders’ visits shift approval (Goldsmith, Horiuchi and Matush 2021)? Survey experiments, panel data and comparisons over time can isolate effects in ways a league table cannot.",
      "**Using indices well.** Cite the edition and date (“as of the 2026 edition”), describe the method, use sub-scores rather than the overall rank, and pair the index with evidence about outcomes. Always say what an index cannot show.",
      {tip:"A rise from 9th to 7th is a news story; it is rarely a finding."}
     ]
    },
    related:["soft-power-theory","nation-branding","simon-anholt"],
    sources:[{t:"Brand Finance: Global Soft Power Index 2026 press release", url:"https://brandfinance.com/press-releases/brand-finance-global-soft-power-index-2026-the-uae-maintains-10th-place-as-western-nations-decline"},{t:"Ipsos: Anholt-Ipsos Nation Brands Index", url:"https://www.ipsos.com/en/topic/anholt-ipsos-nation-brands-index"}],
    checked:"2026-11"},

   {id:"public-diplomacy-practice", title:"Public diplomacy: taxonomy and the new public diplomacy", aka:["Cull’s taxonomy","new public diplomacy","digital diplomacy"], tags:["public diplomacy","diplomacy","communication"],
    summary:"How governments and others engage foreign publics: Cull’s five elements, the shift to dialogue and networks, and the debates.",
    levels:{
     starter:[
      "[[public-diplomacy|Public diplomacy]] is how a government, or another international actor, engages the people of other countries, not only their governments. It includes listening to them, explaining policies, sharing culture, exchanging people and broadcasting news.",
      "The modern term dates from 1965, when the retired US diplomat Edmund Gullion applied it to international information and cultural work, according to the historian Nicholas Cull.",
      "It differs from propaganda, practitioners argue, because it depends on credibility and two-way contact; critics reply that the line is often thin.",
      {key:"Cull’s first rule: listening comes before speaking."}
     ],
     builder:[
      "**Cull’s five elements** (2008): **listening** (collecting and using foreign opinion), **advocacy** (promoting a policy), **cultural diplomacy** (making culture known abroad), **exchange** (sending and receiving people) and **international broadcasting** (news for foreign audiences). He treats psychological warfare as a separate, related activity.",
      "Each has a different time scale and ethic: advocacy seeks quick results; culture and exchange work over decades; broadcasting needs editorial independence to be believed.",
      "**The new public diplomacy.** Jan Melissen’s edited book *The New Public Diplomacy* (2005) described a shift from monologue to dialogue and from governments to networks that include cities, NGOs, companies and diasporas. Zaharna (2010) contrasted information and relational models; Gilboa (2008) noted the field’s lack of theory.",
      "**Digital diplomacy.** Foreign ministries and diplomats now use social media directly (Bjola and Holmes, *Digital Diplomacy*, 2015). Messages for home audiences reach foreigners too, and rivals can answer instantly."
     ],
     pro:[
      "**Debates.** Is public diplomacy a branch of diplomacy, of communication, or of marketing? Scholars from each field define it differently, which affects what they measure. Critics in the propaganda-studies tradition argue that “dialogue” is often a style rather than a practice: who actually changes their mind?",
      "**Domestic dimension.** Many governments now run “public diplomacy” aimed partly at their own citizens and diasporas, blurring Cull’s definition. Combative online styles, such as those foreign media labeled “wolf warrior diplomacy” for some Chinese diplomats from about 2019, often play to domestic audiences; Chinese officials rejected the label.",
      "**Research methods.** Content and framing analysis of embassy messaging, network analysis of followers, surveys of audiences, and archives (for the Cold War) are standard; link to the methods unit (see {{discourse-analysis}}).",
      "**Cull’s lessons.** In his 2009 report Cull draws lessons such as: listening first, policy matters more than messaging, credibility needs distance from government, and the most credible voice is often not your own."
     ]
    },
    related:["nicholas-cull","international-broadcasting","cultural-diplomacy","soft-power-theory"],
    read:[{book:"cullpd", where:"Sections 1–3 and 6"}],
    sources:[{t:"Cull, “Public Diplomacy: Taxonomies and Histories”, Annals AAPSS 616 (2008)", url:"https://study.sagepub.com/sites/default/files/The%20ANNALS%20of%20the%20American%20Academy%20of%20Political%20and%20Social%20Science-2008-Cull-31-54.pdf"},{t:"Cull, Public Diplomacy: Lessons from the Past (CPD, 2009)", url:"https://uscpublicdiplomacy.org/sites/uscpublicdiplomacy.org/files/useruploads/u35361/2009%20Paper%202.pdf"},{t:"Department of Foreign Affairs and Trade (Australia): New Colombo Plan, pilot phase", url:"https://www.dfat.gov.au/people-to-people/new-colombo-plan/scholarship-program/Pages/pilot-phase"}],
    checked:"2026-11"},

   {id:"international-broadcasting", title:"International broadcasting", aka:["external broadcasting","state broadcasters abroad"], tags:["public diplomacy","media","broadcasting"],
    summary:"News and programs made for foreign audiences, from shortwave radio to streaming, and the tension between credibility and the funder’s interests.",
    levels:{
     starter:[
      "**International broadcasting** means radio, television and online services made for audiences in other countries, usually funded by a government. Examples include the BBC World Service (from 1932), NHK World-Japan, Deutsche Welle (1953), Al Jazeera (1996), France 24, CGTN (2016) and Voice of America (1942).",
      "Why would a government pay for news abroad? To be heard, to offer its view of events, and to build trust over time.",
      {key:"The paradox: a broadcaster helps its funder most when audiences believe it is not just the funder’s voice."}
     ],
     builder:[
      "**Compare by structure.** Ask who owns it, who funds it, what law or charter protects its editorial independence, and who appoints its leaders. Public-service broadcasters such as the BBC World Service and NHK World-Japan differ from broadcasters directly controlled by a state or party.",
      "**Recent disputes.** In February 2021 the UK regulator Ofcom revoked CGTN’s UK license, saying the license holder lacked editorial responsibility and was ultimately controlled by the Chinese Communist Party; China’s government objected. In March 2022 the EU suspended RT and Sputnik, calling them tools of war propaganda; Russia called it censorship. From 2025 the US government moved to shut or cut Voice of America and other US-funded broadcasters; in March 2026 a federal judge ruled steps to dismantle VOA unlawful, and the administration said it would appeal. Check the latest status before citing.",
      "**Audiences.** Broadcasters matter most where local media are weak, censored or distrusted, and in languages that commercial media ignore."
     ],
     pro:[
      "**Research questions.** Does international broadcasting change attitudes, or mainly reach people who already agree? Audience research is often commissioned by the broadcasters themselves, so read it critically. Comparative framing studies of the same event across broadcasters are a manageable design for a master’s research paper (see {{discourse-analysis}}).",
      "**Platform shift.** Shortwave radio has largely given way to satellite, websites, social media and streaming, where broadcasters compete with influencers and algorithms. Platform labeling of “state-affiliated media” has itself become a site of dispute.",
      "**Neutral practice.** Describe a broadcaster by its ownership, funding and editorial rules, and attribute praise and criticism. Avoid labeling one country’s broadcaster “propaganda” and another’s “news” without the same test for both."
     ]
    },
    related:["public-diplomacy-practice","sharp-power","reading-world-news"],
    sources:[{t:"Al Jazeera: UK broadcast regulator Ofcom revokes license of China’s CGTN (4 February 2021)", url:"https://www.aljazeera.com/news/2021/2/4/uk-broadcast-regulator-ofcom-revokes-licence-of-chinas-cgtn"},{t:"AP via WJXT: Federal judge rules actions to dismantle Voice of America are illegal (8 March 2026)", url:"https://www.news4jax.com/business/2026/03/08/federal-judge-rules-trump-administrations-actions-to-dismantle-voice-of-america-are-illegal/"}],
    checked:"2026-11"},

   {id:"cultural-diplomacy", title:"Cultural diplomacy and exchanges", aka:["cultural relations","exchange diplomacy","cultural institutes"], tags:["public diplomacy","culture","exchange"],
    summary:"Making a country’s culture known abroad and moving people between countries: institutes, festivals, language teaching and exchanges.",
    levels:{
     starter:[
      "**Cultural diplomacy** is a government’s effort to make its culture known abroad: art exhibitions, music tours, film festivals, food events and language classes. **Exchange** moves people: students, scholars, artists and young professionals.",
      "Many countries run **cultural institutes** abroad: the Alliance Française (France, 1883), the British Council, the Goethe-Institut (Germany, 1951), the Japan Foundation (1972), the Instituto Cervantes (Spain, 1991), Korean Cultural Centers and China’s Confucius Institutes (from 2004).",
      {key:"Cultural diplomacy and exchange work slowly: years or decades, not news cycles."}
     ],
     builder:[
      "**Arm’s length.** Many institutes keep some distance from government: they are funded by the state but run as independent bodies, because art and teaching seen as propaganda lose their appeal. Scholars sometimes distinguish **cultural diplomacy** (government-driven) from **cultural relations** (exchanges between societies).",
      "**Exchanges.** Governments fund scholarships for foreign students, short visitor programs for future leaders, youth exchanges and regional mobility schemes. The Franco-German Youth Office (1963), set up after the Élysée Treaty, is a classic case of exchange supporting reconciliation, one of Cull’s success stories.",
      "**Evidence.** Atkinson (2010) linked US-hosted exchanges to the spread of liberal values in authoritarian states under certain conditions. Selection bias and long time lags make such studies hard."
     ],
     pro:[
      "**Backfire.** Contact can produce rejection: Cull’s case of Sayyid Qutb, who studied in the US in 1948–50 and returned hostile, shows exchange has no guaranteed direction.",
      "**Gastrodiplomacy and pop culture.** Food programs such as Thailand’s “Global Thai” (reported in 2002) and pop-culture diplomacy (Japan’s anime ambassador, 2008) extend cultural diplomacy into everyday consumption.",
      "**Critiques.** Postcolonial scholars ask whose culture is presented as universal; others note that cultural diplomacy budgets often favor capitals and elites. The Confucius Institute debate (see {{confucius-institutes}}) raises questions about placing a foreign state’s program inside host universities.",
      "**Research design.** Tracing alumni careers, interviews, and archives of cultural agencies are standard sources; ethics matter when studying alumni in authoritarian settings (see {{fieldwork-ethics}})."
     ]
    },
    related:["public-diplomacy-practice","confucius-institutes","nation-branding","korean-wave"],
    sources:[{t:"Cull, “Public Diplomacy: Taxonomies and Histories” (2008)", url:"https://study.sagepub.com/sites/default/files/The%20ANNALS%20of%20the%20American%20Academy%20of%20Political%20and%20Social%20Science-2008-Cull-31-54.pdf"},{t:"Atkinson, “Does Soft Power Matter?” (summary)", url:"https://fsi.stanford.edu/node/26059"}],
    checked:"2026-11"},

   {id:"nation-branding", title:"Nation branding", aka:["nation brand","place branding","competitive identity"], tags:["branding","reputation","culture"],
    summary:"Managing a country’s reputation abroad like a brand: Anholt’s model, government campaigns, and the scholarly critique.",
    levels:{
     starter:[
      "A **nation brand** is the reputation a country has in the minds of people abroad. **Nation branding** is the attempt to shape it, with slogans, logos, campaigns and events, often designed by consultants.",
      "Simon Anholt popularized the idea from the late 1990s (see {{simon-anholt}}) and built a survey of national reputations around six dimensions: exports, governance, culture, people, tourism, and immigration and investment.",
      "Examples include “Incredible India” (from 2002) and Britain’s “GREAT” campaign (from 2011–12).",
      {warn:"Anholt himself later argued that advertising campaigns rarely change a country’s image; changes in policy and behavior do."}
     ],
     builder:[
      "**Competitive identity.** In his 2007 book of that name, Anholt argued that reputation is earned through what a country does: its policies, products, culture and people. Campaigns without substance are wasted money. In 2014 he launched the Good Country Index, measuring contributions to humanity.",
      "**Why governments brand.** For tourism, investment, exports and students, and, for small or poorer states, to be known for something other than crises. Branding overlaps with public diplomacy but speaks the language of markets.",
      "**Gastrodiplomacy** and **pop-culture diplomacy** are branding through food and popular culture: Thailand’s program to multiply Thai restaurants abroad (reported by *The Economist* in 2002), Japan’s Cool Japan, South Korea’s support for its cultural industries."
     ],
     pro:[
      "**Critiques.** Nadia Kaneva (2011) called for critical research on nation branding; Melissa Aronczyk’s *Branding the Nation* (2013) studied the consultants who sell it. Main concerns: commodifying identity, depoliticizing debates about who the nation is, excluding minorities and uncomfortable histories, and weak evidence of effect. Iwabuchi (2015) called Japan’s version **brand nationalism**.",
      "**Defense.** Supporters reply that reputations exist anyway and that coordinated communication, done honestly, helps small states and correct outdated stereotypes.",
      "**Research.** Analyze campaigns as texts (who is shown, who is missing), study the policy process (who commissions and approves), and test effects with surveys over time rather than rankings alone (see {{measuring-soft-power}})."
     ]
    },
    related:["simon-anholt","measuring-soft-power","korean-wave","cultural-diplomacy"],
    sources:[{t:"Ipsos: Anholt-Ipsos Nation Brands Index (Japan first in 2023, for the first time)", url:"https://www.ipsos.com/en/topic/anholt-ipsos-nation-brands-index"},{t:"The Economist: Food as ambassador (23 February 2002)", url:"https://econ.st/2pXryt0"}],
    checked:"2026-11"},

   {id:"korean-wave", title:"The Korean Wave (Hallyu)", aka:["Hallyu","한류","K-culture","K-pop and K-drama"], tags:["culture","korea","soft power"],
    summary:"The spread of South Korean popular culture since the late 1990s, as a market phenomenon, a policy, and a test of soft power’s limits.",
    levels:{
     starter:[
      "The **Korean Wave** or [[hallyu|Hallyu]] is the worldwide popularity of South Korean dramas, pop music (K-pop), films, games, food and beauty products.",
      "Chinese journalists coined the term; its first known use was in the *Beijing Youth Daily* in November 1999. *Winter Sonata* (2003–04) made Korean drama a phenomenon in Japan; “Gangnam Style” passed one billion YouTube views in December 2012; *Parasite* won the Oscar for Best Picture in 2020.",
      {key:"Hallyu began as a regional, market-led success and became a global one with streaming and social media."}
     ],
     builder:[
      "**The state’s role.** After the 1997 Asian financial crisis, South Korea passed a basic law to promote cultural industries (1999) and later created the Korea Creative Content Agency (2009). Supporters say targeted funding, export support and cultural centers amplified the wave. Others emphasize private entertainment companies, their training systems, global platforms and fan communities. Most scholars describe a mix.",
      "**Public diplomacy.** The government has used the wave in its public diplomacy, for example when BTS spoke at a UN event for young people in 2018.",
      "**Limits.** After the 2016 decision to deploy the US THAAD missile defense system, Korean media and firms reported informal Chinese restrictions on Korean content and tours; China’s government did not acknowledge a formal ban. In Japan, anti-Korean sentiment produced the comic *Kenkanryū* (2005)."
     ],
     pro:[
      "**Debates.** Does Hallyu change views of South Korea’s government and foreign policy, or only of its products? Studies of fans often find warmer views of the country, but separating cause from selection (people who like Korea watch more K-dramas) is difficult.",
      "**Hybridity.** K-pop blends US, Japanese and other influences, and many hits are written and produced by international teams. This complicates the idea of a “national” culture spreading abroad, a theme of the culture unit of this track.",
      "**Political economy.** Labor conditions for trainees and idols, platform dependence and concentration in a few agencies are active research areas. Compare Japan’s Cool Japan: similar ambitions, different results and debates."
     ]
    },
    related:["nation-branding","cultural-diplomacy","soft-power-theory"],
    sources:[{t:"Wikipedia: Korean Wave (history and dates; checked against cited sources)", url:"https://en.wikipedia.org/wiki/Korean_Wave"}],
    checked:"2026-11"},

   {id:"confucius-institutes", title:"Confucius Institutes", aka:["孔子学院","Confucius Classrooms","Kongzi Xueyuan"], tags:["china","cultural diplomacy","education","controversy"],
    summary:"China’s government-backed language and culture program placed in host universities abroad, and the debate it provokes, presented neutrally.",
    levels:{
     starter:[
      "**Confucius Institutes** teach Chinese language and culture abroad. The first opened in Seoul in 2004. Most are partnerships: a host university or school provides space and staff, and a Chinese partner provides funding, teachers and materials. Smaller **Confucius Classrooms** work in schools.",
      "Since 2020 the brand has been run by the Chinese International Education Foundation, which reported about 500 institutes at the end of 2023.",
      {warn:"The institutes are controversial. Describe the arrangements and the specific concerns and replies, each attributed."}
     ],
     builder:[
      "**Concerns.** Critics, including the American Association of University Professors (2014), the anthropologist Marshall Sahlins and some governments, argue that placing a foreign state’s program inside universities risks self-censorship on sensitive topics such as Taiwan, Tibet and Tiananmen, and that contracts lacked transparency. A 2019 review by the US Government Accountability Office found most agreements similar, while some school officials and researchers raised concerns about possible self-censorship.",
      "**Replies.** China’s government says the institutes do not interfere with academic freedom and compares them with the British Council, the Goethe-Institut and the Instituto Cervantes. Many hosts value the language teaching and cultural events, and some research, for example Maria Repnikova’s on Ethiopia, finds students valuing practical benefits such as scholarships and jobs.",
      "**Closures.** Many institutes in the United States and parts of Europe closed from 2018, after reviews, new rules on funding and political pressure; numbers elsewhere, especially in Africa, Asia and Latin America, have been more stable."
     ],
     pro:[
      "**Structural difference.** Most national institutes run their own premises; Confucius Institutes are embedded in host institutions. This design is central to both the concern (influence inside academia) and the defense (local control of academic matters).",
      "**Evidence quality.** Much of the debate rests on individual incidents, contracts and reports; systematic studies are fewer. A careful paper distinguishes documented incidents, plausible risks and unsupported claims.",
      "**Rebranding.** The 2020 shift from Hanban to a foundation was presented by China as a reform separating government from program management; critics saw a change of name more than of control. Attribute both readings.",
      "**Case design.** Comparisons across host countries (for example, contrasting closures in some places with expansion elsewhere) can test explanations based on politics, funding and demand."
     ]
    },
    related:["cultural-diplomacy","sharp-power","soft-power-theory","chinese-ir-theory"],
    sources:[{t:"Chinese International Education Foundation: 20th-anniversary release, with numbers at the end of 2023 (May 2024)", url:"https://www.ci.cn/en/xwzx/gg/10929b45-6376-4776-8d00-45f77b73c487"},{t:"Wikipedia: Confucius Institute (history and positions; checked against cited sources)", url:"https://en.wikipedia.org/wiki/Confucius_Institute"}],
    checked:"2026-11"},

   {id:"sports-mega-events", title:"Sports mega-events and soft power", aka:["mega-events","Olympics and World Cup politics","sportswashing"], tags:["sport","mega-events","soft power"],
    summary:"Why states host Olympics and World Cups, what they gain and risk, and the concepts of soft disempowerment and sportswashing.",
    levels:{
     starter:[
      "A [[sports-mega-event|sports mega-event]] is a huge international event such as the Olympic Games or the FIFA World Cup. Governments bid to host them for attention, prestige, investment, tourism and national pride.",
      "Many Games are remembered as “coming-out parties”: Tokyo 1964 (the first Olympics in Asia), Seoul 1988, Beijing 2008, South Africa 2010 (the first World Cup in Africa), Rio 2016 (the first Olympics in South America) and Qatar 2022 (the first World Cup in the Arab world).",
      {key:"Hosting invites the world to look, and it may not like everything it sees."}
     ],
     builder:[
      "**Emerging states.** Grix and Lee (2013) argued that emerging states use mega-events to seek attraction and status.",
      "**Soft disempowerment.** Brannagan and Giulianotti (2015), studying Qatar, showed that the scrutiny an event brings can reduce attraction: labor conditions, human rights and costs become global news.",
      "**Sportswashing** is critics’ term for using sport to improve a damaged reputation. Human rights groups use it; host governments reject it as unfair or hypocritical. Treat it as a claim to test.",
      "**Cases.** Beijing 2008 (torch relay protests) and 2022 (a diplomatic boycott by several governments); Tokyo 2020, postponed and held in 2021 largely without spectators; Qatar 2022, with debates over migrant workers and reforms."
     ],
     pro:[
      "**Audiences.** The same event can win admiration at home and in some regions while drawing criticism elsewhere. Analyze audiences separately.",
      "**Evidence.** Measuring image effects needs surveys before and after, in several countries, and controls for other events. Legacy claims (tourism, sport participation) are often made by organizers; independent evaluations are rarer.",
      "**Economics.** Many economists find that costs exceed measurable economic benefits for most hosts; supporters point to intangible gains. Keep economic and soft power arguments distinct.",
      "**Future hosts.** Saudi Arabia’s 2034 World Cup will revive the same debates; compare it with Qatar using the same questions."
     ]
    },
    related:["sports-diplomacy","heritage-politics","soft-power-theory"],
    sources:[{t:"Brannagan & Giulianotti, “Soft power and soft disempowerment” (Leisure Studies, 2015), repository record", url:"https://repository.lboro.ac.uk/articles/journal_contribution/Soft_power_and_soft_disempowerment_Qatar_global_sport_and_football_s_2022_World_Cup_finals/9621605"},{t:"Grix & Lee, “Soft Power, Sports Mega-Events and Emerging States” (Global Society, 2013), repository record", url:"https://e-space.mmu.ac.uk/617422/"}],
    checked:"2026-11"},

   {id:"heritage-politics", title:"World Heritage and heritage diplomacy", aka:["UNESCO World Heritage politics","heritage diplomacy"], tags:["heritage","unesco","diplomacy"],
    summary:"How the World Heritage system works, why nominations become political, and how to write about contested sites neutrally.",
    levels:{
     starter:[
      "The UNESCO [[world-heritage-convention|World Heritage Convention]] (1972) lets countries nominate places of [[outstanding-universal-value|outstanding universal value]] for the World Heritage List. A listing brings prestige, protection and tourists.",
      "States nominate; expert bodies (ICOMOS for cultural sites, IUCN for natural ones) evaluate; the 21-member World Heritage Committee, made up of states, decides.",
      {key:"Because states decide, heritage can become diplomacy, and sometimes dispute."}
     ],
     builder:[
      "**Politicization.** Lynn Meskell’s *A Future in Ruins* (2018) argued that committee members increasingly vote on political lines, sometimes overriding expert advice.",
      "**Meiji Industrial Revolution sites (2015).** Japan presented industrialization from the 1850s to 1910; South Korea raised wartime forced labor at some sites. Japan’s delegation acknowledged that many Koreans and others were “brought against their will and forced to work under harsh conditions” and promised to explain the full history; the two governments have since disagreed on what this means and whether it has been done, and the committee has repeatedly asked Japan to improve its interpretation.",
      "**Preah Vihear (2008).** Cambodia’s listing of a border temple led to protests in Thailand and armed clashes; in 2013 the International Court of Justice found that Cambodia had sovereignty over the whole promontory of the temple.",
      "**Sado Island Gold Mines (2024).** Inscribed with South Korea’s agreement after Japan agreed to exhibit the history of Korean workers and hold a memorial, followed by disputes over the exhibit’s wording and the first memorial ceremony; Japan says it has kept its commitments."
     ],
     pro:[
      "**Writing neutrally.** Use each side’s names, state who administers the site, quote official statements precisely, and separate what historians have established from how governments interpret it.",
      "**Intangible heritage.** The 2003 Convention on intangible cultural heritage (practices, foods, music) produces its own rivalries over who “owns” a shared tradition.",
      "**Research sources.** Committee decisions, nomination files, advisory body evaluations and mission reports are public on the World Heritage Centre website: excellent primary sources for a research paper on heritage diplomacy."
     ]
    },
    related:["japan-and-neighbours","sports-mega-events","cultural-diplomacy"],
    sources:[{t:"UNESCO World Heritage Centre: ICOMOS/UNESCO mission report on the Industrial Heritage Information Centre (2021)", url:"https://whc.unesco.org/document/188249"}],
    checked:"2026-11"},

   {id:"sports-diplomacy", title:"Sports diplomacy", aka:["ping-pong diplomacy","cricket diplomacy"], tags:["sport","diplomacy"],
    summary:"Using sporting contacts to open or ease relations, from ping-pong in 1971 to the unified Korean team in 2018, and the limits of sport.",
    levels:{
     starter:[
      "**Sports diplomacy** uses matches, tours and joint teams to send signals or open channels between countries.",
      "The classic case is [[ping-pong-diplomacy|ping-pong diplomacy]]. After the 1971 World Table Tennis Championships in Nagoya, Japan, China invited the US team to visit, which it did in April 1971. Kissinger’s secret trip followed in July 1971 and Nixon’s visit to China in February 1972.",
      {key:"Sport is a signal and a channel, rarely a cause."}
     ],
     builder:[
      "**Not spontaneous.** Historians note that Mao personally approved the invitation and that US and Chinese diplomats had met in ambassadorial talks since 1955. Sport gave a visible, low-risk signal to a move both leaderships already wanted.",
      "**Other cases.** India–Pakistan cricket diplomacy (for example President Zia ul-Haq attending a match in India in 1987); Iranian players giving white roses to the US team at the 1998 World Cup; the unified Korean women’s ice hockey team at PyeongChang 2018.",
      "**Limits.** The 1969 war between El Salvador and Honduras, nicknamed the “Football War”, broke out after World Cup qualifiers but had deeper causes in land, migration and borders."
     ],
     pro:[
      "**Analyzing a case.** Ask who initiated the contact, what each government wanted, what risk the sporting form reduced (deniability, symbolism), and what followed. Process tracing (see {{process-tracing}}) suits these questions.",
      "**Sport as sanction.** Boycotts and bans (the 1980 and 1984 Olympic boycotts, the sporting isolation of apartheid South Africa, bans on Russian teams after 2022) are the coercive side of sports diplomacy.",
      "**Non-state actors.** Federations, clubs and athletes act independently; their choices can help or embarrass governments."
     ]
    },
    related:["sports-mega-events","public-diplomacy-practice"],
    sources:[{t:"History Today: The Myths and Realities of Ping-Pong Diplomacy", url:"https://www.historytoday.com/miscellanies/myths-and-realities-ping-pong-diplomacy"}],
    checked:"2026-11"},

   {id:"writing-a-policy-brief", title:"Writing a policy brief", aka:["policy briefing","policy memo"], tags:["writing","policy","skills"],
    summary:"A short, evidence-based document that gives a decision-maker options and recommendations on one problem, conclusion first.",
    levels:{
     starter:[
      "A [[policy-brief|policy brief]] is a short document, usually no more than about two to four pages, that helps a busy decision-maker act on one problem. It puts the main message first.",
      "Think of it as the opposite of a mystery novel: the reader learns the ending on page one, then sees the evidence.",
      {key:"One problem, one reader, one clear purpose."}
     ],
     builder:[
      "**Typical structure:** title; key messages or executive summary; the problem and why it matters now; evidence; options with costs and risks; recommendations; sources.",
      "**Style:** plain language, active voice, headings that tell the story, bullets for key points, numbers with sources and dates. Write the summary last. Canada’s International Development Research Centre advises keeping briefs to about two pages or 1,500 words and tailoring them to the reader.",
      "**Balance:** state the limits of the evidence (honest [[hedging]]), present the strongest objection and keep evidence separate from recommendation."
     ],
     pro:[
      "**Audience.** A minister needs the decision and the risk; a technical official needs more evidence; a parliamentary committee needs options. Decide before you write.",
      "**Evidence hierarchy.** Prefer systematic studies and official data; use cases to illustrate; label expert opinion as such. For soft power, be explicit about the attribution problem.",
      "**Common errors.** Essay-style openings, too many recommendations, recommendations not linked to evidence, undefined jargon, and advocacy disguised as analysis.",
      "**Practice.** Rewrite the conclusion of a seminar paper as three key messages and one recommendation. If you cannot, the argument needs work (see {{building-an-argument}})."
     ]
    },
    related:["building-an-argument","grey-literature"],
    sources:[{t:"IDRC: How to write a policy brief", url:"https://idrc-crdi.ca/en/funding/resources-idrc-grantees/how-write-policy-brief"}],
    checked:"2026-11"},

   {id:"nicholas-cull", title:"Nicholas J. Cull", aka:["Nick Cull","Cull"], tags:["thinker","public diplomacy","history"],
    summary:"The British-born historian whose five-part taxonomy of public diplomacy is the standard starting point in the field.",
    levels:{
     starter:[
      "Nicholas J. Cull is a historian of propaganda and public diplomacy, born in Britain and working in the United States. He is best known for dividing public diplomacy into five elements: **listening, advocacy, cultural diplomacy, exchange and international broadcasting**.",
      "His big idea in plain words: public diplomacy starts with listening, and no message can rescue a policy that foreign publics see as wrong.",
      {key:"Cull’s golden rule: policy matters more than messaging."}
     ],
     builder:[
      "**Key works.** “Public Diplomacy: Taxonomies and Histories” (*The Annals of the American Academy of Political and Social Science*, 2008); *Public Diplomacy: Lessons from the Past* (2009, a free report with ten cases of success and failure); *The Cold War and the United States Information Agency* (2008); *Public Diplomacy: Foundations for Global Engagement in the Digital Age* (2019).",
      "**How scholars use him.** His taxonomy organizes courses, government reviews and dissertations; each element has its own institutions, time scales and ethics. He also argues that psychological warfare must stay separate from public diplomacy because the link destroys credibility."
     ],
     pro:[
      "**Context.** Cull writes as a historian, building categories from archives of Cold War agencies, which gives his taxonomy depth but a US- and Europe-centered starting point. Scholars of Chinese, Japanese, Indian or Gulf public diplomacy test whether the categories fit their cases.",
      "**Critiques.** Communication scholars argue that taxonomies of activities say little about effects, and relational approaches (Zaharna) put networks rather than state activities at the center.",
      "**Legacy.** His categories are now standard vocabulary, used here throughout Lessons 2–5."
     ]
    },
    related:["public-diplomacy-practice","international-broadcasting","cultural-diplomacy"],
    read:[{book:"cullpd", where:"The whole report"}],
    sources:[{t:"Cull, “Public Diplomacy: Taxonomies and Histories” (2008)", url:"https://study.sagepub.com/sites/default/files/The%20ANNALS%20of%20the%20American%20Academy%20of%20Political%20and%20Social%20Science-2008-Cull-31-54.pdf"},{t:"Cull, Public Diplomacy: Lessons from the Past (2009)", url:"https://uscpublicdiplomacy.org/sites/uscpublicdiplomacy.org/files/useruploads/u35361/2009%20Paper%202.pdf"}],
    checked:"2026-11"},

   {id:"simon-anholt", title:"Simon Anholt", aka:["Anholt"], tags:["thinker","nation branding"],
    summary:"The British policy adviser who popularized nation branding, created the Nation Brands Index, and later argued that reputations cannot be advertised.",
    levels:{
     starter:[
      "Simon Anholt is a British independent policy adviser who popularized the idea of the **nation brand** from the late 1990s: the image a country has in the minds of people abroad.",
      "He created a survey of national reputations, now the Anholt-Ipsos Nation Brands Index, built around six dimensions: exports, governance, culture, people, tourism, and immigration and investment.",
      {key:"His later message: you can’t buy a reputation; you have to earn it."}
     ],
     builder:[
      "**Key works.** *Competitive Identity: The New Brand Management for Nations, Cities and Regions* (2007) argued that reputation follows a country’s actual policies, products and behavior, so coordinated substance matters more than campaigns. *Places: Identity, Image and Reputation* (2010) developed the idea. In 2014 he launched the Good Country Index.",
      "**How scholars use him.** His hexagon is the most cited model of national reputation; his survey is used as data in research and by governments."
     ],
     pro:[
      "**Critiques.** Critical scholars (Kaneva 2011; Aronczyk 2013) argue that nation branding, including Anholt’s model, treats nations as products and depoliticizes identity; Anholt’s own later skepticism about campaigns is often cited in support.",
      "**Legacy.** He bridged marketing and international relations, and his shift from branding to “competitive identity” mirrors Nye’s point that policies are a source of soft power.",
      {tip:"Cite which edition of the Nation Brands Index you use; producers and methods have changed since 2005."}
     ]
    },
    related:["nation-branding","measuring-soft-power"],
    sources:[{t:"Ipsos: Anholt-Ipsos Nation Brands Index", url:"https://www.ipsos.com/en/topic/anholt-ipsos-nation-brands-index"}],
    checked:"2026-11"}
  ],
  terms:[
   {id:"co-optive-power", term:"Co-optive power", def:"Nye’s early name for soft power: getting others to want what you want, as opposed to command power, which makes them act against their wishes.", codex:"soft-power-theory"},
   {id:"faces-of-power", term:"Faces of power", def:"Three views of power: getting others to act against their wishes (Dahl), keeping issues off the agenda (Bachrach and Baratz), and shaping people’s wants (Lukes).", codex:"soft-power-theory"},
   {id:"sources-of-soft-power", term:"Sources of soft power", def:"Nye’s three sources: culture that others find attractive, political values a country lives up to, and foreign policies others see as legitimate.", codex:"soft-power-theory"},
   {id:"smart-power", term:"Smart power", def:"Combining hard and soft power tools in one strategy.", codex:"soft-power-theory"},
   {id:"representational-force", term:"Representational force", def:"Mattern’s term for a narrative that traps its audience: refusing it would threaten their own identity, so attraction is less voluntary than it looks.", codex:"soft-power-theory"},
   {id:"sharp-power", term:"Sharp power", def:"A term coined in 2017 for influence that manipulates, distracts or censors rather than attracts; contested by those it describes.", codex:"sharp-power"},
   {id:"soft-power-index", term:"Soft power index", def:"A ranking of countries’ soft power, usually built from surveys and indicators; it measures perceptions or resources, not influence itself.", codex:"measuring-soft-power"},
   {id:"new-public-diplomacy", term:"New public diplomacy", def:"The shift, described by Melissen (2005), from one-way government messaging to dialogue through networks that include non-state actors.", codex:"public-diplomacy-practice"},
   {id:"listening-public-diplomacy", term:"Listening (public diplomacy)", def:"Collecting and using information about foreign publics’ views to shape policy and communication; Cull’s first element.", codex:"public-diplomacy-practice"},
   {id:"advocacy-public-diplomacy", term:"Advocacy (public diplomacy)", def:"Actively promoting a particular policy or idea to foreign publics, for example through press briefings or op-eds.", codex:"public-diplomacy-practice"},
   {id:"cultural-diplomacy", term:"Cultural diplomacy", def:"A government’s effort to make its culture known abroad through arts, language teaching and festivals.", codex:"cultural-diplomacy"},
   {id:"exchange-diplomacy", term:"Exchange diplomacy", def:"Sending citizens abroad and receiving foreign citizens for study, work or visits, to build lasting ties.", codex:"cultural-diplomacy"},
   {id:"international-broadcasting", term:"International broadcasting", def:"Radio, television and online news and programs made for foreign audiences, usually funded by a government.", codex:"international-broadcasting"},
   {id:"digital-diplomacy", term:"Digital diplomacy", def:"The use of social media and other digital tools by foreign ministries and diplomats to engage publics and each other.", codex:"public-diplomacy-practice"},
   {id:"nation-branding", term:"Nation branding", def:"Managing a country’s reputation abroad as if it were a brand, through campaigns, slogans and coordinated communication.", codex:"nation-branding"},
   {id:"nation-brands-index", term:"Nation Brands Index", def:"An annual survey, created by Simon Anholt and now run with Ipsos, in which people in about 20 countries rate 50 nations on six dimensions.", codex:"measuring-soft-power"},
   {id:"competitive-identity", term:"Competitive identity", def:"Anholt’s later idea that a country’s reputation follows its real policies and behavior, not advertising.", codex:"simon-anholt"},
   {id:"pop-culture-diplomacy", term:"Pop-culture diplomacy", def:"Using popular culture such as anime, manga or pop music in a country’s official public diplomacy.", codex:"nation-branding"},
   {id:"brand-nationalism", term:"Brand nationalism", def:"Iwabuchi’s critical term for state branding that turns popular culture into a national asset and narrows the nation to marketable images.", codex:"nation-branding"},
   {id:"hallyu", term:"Hallyu (Korean Wave)", def:"The worldwide spread of South Korean popular culture since the late 1990s; the term was coined by Chinese media in 1999.", codex:"korean-wave"},
   {id:"gastrodiplomacy", term:"Gastrodiplomacy", def:"Promoting a country’s cuisine abroad as part of public or cultural diplomacy, for example by supporting restaurants overseas.", codex:"nation-branding"},
   {id:"cultural-institute", term:"Cultural institute", def:"A body that promotes a country’s language and culture abroad, such as the Alliance Française, the British Council or the Goethe-Institut.", codex:"cultural-diplomacy"},
   {id:"confucius-institute", term:"Confucius Institute", def:"A Chinese language and culture program, usually a partnership placed inside a host university, first opened in 2004; its role is debated.", codex:"confucius-institutes"},
   {id:"sports-mega-event", term:"Sports mega-event", def:"A very large international sporting event, such as the Olympics or the FIFA World Cup, with a global audience and heavy public investment.", codex:"sports-mega-events"},
   {id:"soft-disempowerment", term:"Soft disempowerment", def:"Losing attraction because of the scrutiny or offense a country’s actions cause, for example when a mega-event exposes problems.", codex:"sports-mega-events"},
   {id:"sportswashing", term:"Sportswashing", def:"A critics’ term for using sport to improve a reputation damaged by human rights concerns; host governments reject it.", codex:"sports-mega-events"},
   {id:"world-heritage-convention", term:"World Heritage Convention", def:"The UNESCO treaty of 1972 under which states nominate cultural and natural sites for the World Heritage List.", codex:"heritage-politics"},
   {id:"outstanding-universal-value", term:"Outstanding universal value", def:"The standard a site must meet to be inscribed on the World Heritage List: significance that transcends national borders.", codex:"heritage-politics"},
   {id:"heritage-diplomacy", term:"Heritage diplomacy", def:"Using cultural and natural heritage, including World Heritage nominations, to pursue foreign-policy goals or manage relations.", codex:"heritage-politics"},
   {id:"sports-diplomacy", term:"Sports diplomacy", def:"Using sporting contacts, tours and joint teams to send signals or open channels between countries.", codex:"sports-diplomacy"},
   {id:"ping-pong-diplomacy", term:"Ping-pong diplomacy", def:"The 1971 exchange of table tennis teams between the United States and China that came before their relations improved.", codex:"sports-diplomacy"},
   {id:"policy-brief", term:"Policy brief", def:"A short, evidence-based document that gives a decision-maker options and recommendations on one problem, with the conclusion first.", codex:"writing-a-policy-brief"},
   {id:"theory-of-change", term:"Theory of change", def:"A step-by-step account of how a program’s activities are supposed to lead to its intended results, so each link can be tested."},
   {id:"outputs-outcomes-impact", term:"Outputs, outcomes and impact", def:"Evaluation levels: what a program produced and whom it reached; changes in its audience; and the wider results it aimed for."},
   {id:"attribution-problem", term:"Attribution problem", def:"The difficulty of showing that an observed change was caused by a particular program rather than by other events."}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"e4u8-q01", lesson:"e4u8-l1", level:1, q:"In which book did Joseph Nye first introduce “soft power”?", options:[
     {t:"*Bound to Lead* (1990)", ok:true, why:"In *Bound to Lead*, Nye argued against claims of US decline and introduced soft power."},
     {t:"*Power and Interdependence* (1977)", why:"Keohane and Nye wrote this earlier book about complex interdependence, before Nye used the term."},
     {t:"*Soft Power: The Means to Success in World Politics* (2004)", why:"Nye developed the idea fully in this book, 14 years after he introduced it."},
     {t:"*The Future of Power* (2011)", why:"Nye revised the concept in this later book."}]},
   {id:"e4u8-q02", lesson:"e4u8-l1", level:2, q:"A chair of negotiations arranges the agenda so a rival’s proposal is never discussed. Which kind of power is this on Nye’s spectrum?", options:[
     {t:"Agenda-setting, the second face of power", ok:true, why:"The chair keeps an option off the table, which is Bachrach and Baratz’s second face. Nye places it on the co-optive side of the spectrum."},
     {t:"Coercion through threats", why:"The chair doesn’t threaten anyone. The rival just never gets the option."},
     {t:"Inducement through payment", why:"The chair doesn’t offer the rival any payment."},
     {t:"Attraction through persuasion", why:"Nobody has persuaded the rival to want something else. The rival’s option has been excluded."}]},
   {id:"e4u8-q03", lesson:"e4u8-l1", level:1, q:"Which is NOT one of Nye’s three sources of soft power?", options:[
     {t:"Military bases abroad", ok:true, why:"Military bases are hard power resources, even if they can sometimes produce goodwill."},
     {t:"Culture that others find attractive", why:"Attractive culture is one of Nye’s three sources."},
     {t:"Political values the country lives up to", why:"Nye does list political values among his three sources."},
     {t:"Foreign policies others see as legitimate", why:"Nye’s three sources include foreign policies that others see as legitimate."}]},
   {id:"e4u8-q04", lesson:"e4u8-l1", level:2, q:"Ana says: “Our country tops the culture rankings, so our soft power must be winning us allies.” What concept best explains the flaw?", options:[
     {t:"Resources are not outcomes.", ok:true, why:"Cultural resources don’t automatically turn into allies or votes. Nye calls this step power conversion, and it may fail."},
     {t:"Mattern’s representational force", why:"Mattern’s idea is about how narratives trap an audience, not about the gap between resources and results."},
     {t:"Sharp power", why:"Ana doesn’t say anything about manipulation, so sharp power isn’t the problem here."},
     {t:"The first face of power", why:"Dahl’s first face is about directly controlling what others do. It doesn’t explain Ana’s mistake about measurement."}]},
   {id:"e4u8-q05", lesson:"e4u8-l1", level:1, q:"Who argued that soft power “isn’t so soft” because attraction can be produced through representational force?", options:[
     {t:"Janice Bially Mattern (2005)", ok:true, why:"Mattern made this argument in the journal *Millennium*."},
     {t:"Todd Hall (2010)", why:"Hall made a different critique. He argued that soft power is too unclear as a category."},
     {t:"Suzanne Nossel (2004)", why:"Nossel wrote about smart power, not about representational force."},
     {t:"Steven Lukes (1974)", why:"Lukes wrote about the third face of power, before anyone used the term soft power."}]},
   {id:"e4u8-q06", lesson:"e4u8-l1", level:3, q:"A report says a government covertly funded commentators abroad to praise its policies without disclosing the payments. A student calls it “soft power”. What is the best reply?", options:[
     {t:"It is closer to what Walker and Ludwig call sharp power.", ok:true, why:"For Nye, soft power needs openness and voluntary attraction. This government paid people in secret and hid it, so the method doesn’t fit his definition."},
     {t:"It is soft power because no military force was used.", why:"Soft power doesn’t include everything that’s non-military. Payment and deception are excluded."},
     {t:"It is hard power because money is involved, and nothing more can be said.", why:"Payment is inducement, but the important part here is that the government hid it. Sharp power is the term for that."},
     {t:"It cannot be classified without knowing which country did it.", why:"You classify an action by its method, not by the country that did it."}]},
   {id:"e4u8-q07", lesson:"e4u8-l1", level:2, q:"Two indices rank Country Q 5th and 14th in the same year. What is the most likely explanation?", options:[
     {t:"Different methods, samples and weights.", ok:true, why:"The two indices survey different people about different things, so their ranks differ. That doesn’t make one of them “right”."},
     {t:"One index must contain a typing error.", why:"Large gaps are normal between indices that are designed differently."},
     {t:"Country Q’s soft power changed during the year.", why:"Both ranks are for the same year, so a change over time can’t explain the difference."},
     {t:"Soft power cannot be measured, so both are random.", why:"This goes too far. Indices do measure something, such as perceptions or resources, even if they don’t measure influence itself."}]},
   {id:"e4u8-q08", lesson:"e4u8-l1", level:1, q:"In 2007 Hu Jintao’s report to China’s 17th Party Congress called for what?", options:[
     {t:"Strengthening culture as part of China’s soft power", ok:true, why:"With this report, soft power (ruǎn shílì) entered the language of the party’s top level."},
     {t:"Closing all Confucius Institutes", why:"The opposite was happening, because the institutes were expanding at the time."},
     {t:"Joining the Soft Power 30 index", why:"Countries don’t join indices, and this one began only in 2015."},
     {t:"Replacing the term “soft power” with “sharp power”", why:"US-based authors coined “sharp power” in 2017, ten years after this report, and Chinese officials rejected it."}]},
   {id:"e4u8-q09", lesson:"e4u8-l1", level:3, q:"Priya’s research paper argues that a country’s rise in a soft power index caused its partners to support it in a vote. Which addition would most strengthen her design?", options:[
     {t:"Evidence of a mechanism and a comparison", ok:true, why:"Priya has only a correlation between a rank and a vote. She could use statements and timing to link specific audiences’ views to the partners’ decision, and compare partners whose publics didn’t change their views."},
     {t:"A second index showing the same rise", why:"A second index would confirm the rise, but it wouldn’t show that the rise caused the vote."},
     {t:"A longer quotation from Nye defining soft power", why:"A definition can’t show that one thing caused another."},
     {t:"Photographs of cultural events in the partner countries", why:"The photographs would show that there were events, not that the events affected the vote."}]},
   /* ---- Lesson 2 ---- */
   {id:"e4u8-q10", lesson:"e4u8-l2", level:1, q:"Cull divides public diplomacy into several elements. Which one does he see as the foundation of the others?", options:[
     {t:"Listening", ok:true, why:"Cull puts listening first, because without it the other elements become a monologue."},
     {t:"Advocacy", why:"Advocacy is one of the elements, but Cull puts a different one first."},
     {t:"International broadcasting", why:"Broadcasting is an important element, but in Cull’s scheme it isn’t the foundation."},
     {t:"Psychological warfare", why:"Cull doesn’t count psychological warfare as public diplomacy."}]},
   {id:"e4u8-q11", lesson:"e4u8-l2", level:1, q:"According to Cull, who first applied “public diplomacy” in its modern sense, and when?", options:[
     {t:"Edmund Gullion, a retired US diplomat, in 1965", ok:true, why:"Gullion used the term for international information and cultural relations."},
     {t:"Joseph Nye, in 1990", why:"In 1990, Nye introduced soft power, not public diplomacy."},
     {t:"Jan Melissen, in 2005", why:"In 2005, Melissen wrote about the **new** public diplomacy."},
     {t:"The BBC, in 1932", why:"The BBC started its Empire Service in 1932, but it didn’t coin the term."}]},
   {id:"e4u8-q12", lesson:"e4u8-l2", level:2, q:"A city government in Japan twins with a city in Brazil, and local schools run student exchanges. Which idea does this illustrate best?", options:[
     {t:"The new public diplomacy of sub-state actors", ok:true, why:"Cities and schools are reaching out to a foreign public here. In Melissen’s model, they’re among the many actors who take part."},
     {t:"Sharp power", why:"The city and the schools do this openly, and they don’t manipulate anyone."},
     {t:"Hard power", why:"The city doesn’t use coercion, and it doesn’t pay for a policy."},
     {t:"International broadcasting to foreign audiences", why:"The city and the schools don’t broadcast anything."}]},
   {id:"e4u8-q13", lesson:"e4u8-l2", level:2, q:"Why might a government-funded broadcaster deliberately report its own government’s failures?", options:[
     {t:"Credibility, which helps the funder in the long run.", ok:true, why:"Audiences trust a broadcaster more if it isn’t just the voice of its funder. This is the central paradox of international broadcasting."},
     {t:"Because broadcasters have no editorial rules.", why:"Most broadcasters have detailed editorial rules, so this can’t be the reason."},
     {t:"To reduce its audience.", why:"Broadcasters who report credibly usually want more trust and a larger audience."},
     {t:"Because the law requires every broadcaster to criticize its government.", why:"There’s no general law like this. The rules about independence vary."}]},
   {id:"e4u8-q14", lesson:"e4u8-l2", level:1, q:"What did the UK regulator Ofcom do in February 2021?", options:[
     {t:"Revoked CGTN’s license to broadcast in the UK", ok:true, why:"Ofcom said that the license holder lacked editorial responsibility and was ultimately controlled by the Chinese Communist Party. China objected to the decision."},
     {t:"Banned the BBC World Service", why:"Ofcom regulates broadcasters in the UK, but it didn’t ban the World Service."},
     {t:"Suspended RT across the European Union", why:"The EU suspended RT in March 2022, but Ofcom is a UK body."},
     {t:"Created NHK World-Japan", why:"NHK World-Japan belongs to NHK, Japan’s public broadcaster."}]},
   {id:"e4u8-q15", lesson:"e4u8-l2", level:3, q:"Oluwaseun studies an embassy’s social media and finds that 95% of posts announce events and policies, almost none reply to comments, and no surveys are run. How would Cull and Melissen describe this practice?", options:[
     {t:"Mostly old, one-way public diplomacy", ok:true, why:"The embassy talks but doesn’t listen, so its posts are a monologue on a new platform. Cull stresses listening, and Melissen stresses dialogue."},
     {t:"A model of the new public diplomacy", why:"It isn’t enough to use social media. Melissen’s new model is about dialogue and networks."},
     {t:"Sharp power", why:"The embassy isn’t deceiving or manipulating anyone in this example."},
     {t:"Exchange diplomacy through social media", why:"Exchange means that people are sent or received, but the embassy only writes posts."}]},
   {id:"e4u8-q16", lesson:"e4u8-l2", level:3, q:"A ministry reports that alumni of its exchange program are far more favorable to it than the general population. Which design would best test whether the program caused this?", options:[
     {t:"Compare accepted with rejected applicants", ok:true, why:"The rejected applicants are similar to the alumni, so you compare like with like, before and after the exchange. This helps you deal with selection bias."},
     {t:"Survey more alumni", why:"If you survey more people from the same group, you still have selection bias."},
     {t:"Ask alumni whether the program changed their views", why:"It’s useful to hear what alumni say about themselves, but it’s weak evidence of a cause."},
     {t:"Count how many alumni there are", why:"The number of alumni is an output. It doesn’t show any effect."}]},
   {id:"e4u8-q17", lesson:"e4u8-l2", level:2, q:"Which example is cultural diplomacy rather than advocacy?", options:[
     {t:"A national institute offers language classes.", ok:true, why:"Language classes make a culture known abroad, and they don’t argue for a specific policy."},
     {t:"An ambassador gives interviews defending a trade policy.", why:"The ambassador defends a specific policy, so this is advocacy."},
     {t:"An embassy rebuts a newspaper report about its military.", why:"The embassy argues its government’s position, so this is advocacy."},
     {t:"A minister writes an op-ed on a border dispute.", why:"The minister argues for a position in a dispute, so this is advocacy."}]},
   {id:"e4u8-q18", lesson:"e4u8-l2", level:1, q:"In Cull’s cases, what does Sayyid Qutb’s period of study in the United States (1948–50) illustrate?", options:[
     {t:"That exchange can produce rejection", ok:true, why:"Qutb returned hostile to American society, so an exchange can make people reject a country as well as like it."},
     {t:"That broadcasting is the most effective tool", why:"Qutb’s case is about exchange, not broadcasting."},
     {t:"That listening always works", why:"Qutb’s case is about exchange, so it tells you nothing about listening."},
     {t:"That cultural institutes should be closed", why:"Cull doesn’t draw this conclusion from the case."}]},
   /* ---- Lesson 3 ---- */
   {id:"e4u8-q19", lesson:"e4u8-l3", level:1, q:"Which is one of the six dimensions of Anholt’s hexagon?", options:[
     {t:"Governance", ok:true, why:"The other five dimensions are exports, culture, people, tourism, and immigration and investment."},
     {t:"Military strength", why:"The hexagon measures reputation, not hard power, so military strength isn’t in it."},
     {t:"Population size", why:"Anholt’s hexagon doesn’t include population size."},
     {t:"Climate", why:"Anholt’s hexagon doesn’t include climate."}]},
   {id:"e4u8-q20", lesson:"e4u8-l3", level:2, q:"Sione advises a small Pacific state that wants a better image. Following Anholt’s later view, what should he recommend first?", options:[
     {t:"Improve real policies people abroad notice", ok:true, why:"Anholt calls this competitive identity. A country’s reputation follows what it does, so Sione should recommend actions that people abroad can notice and value."},
     {t:"Hire a firm to design a new logo and slogan", why:"Anholt argues that campaigns alone rarely change a reputation."},
     {t:"Buy a higher place in a well-known soft power index", why:"Nobody can buy a place in a ranking, and a rank isn’t the same as a reputation."},
     {t:"Avoid all international engagement", why:"Countries get a reputation because they engage with others."}]},
   {id:"e4u8-q21", lesson:"e4u8-l3", level:1, q:"Where was the term “Korean Wave” (Hallyu) first used, according to the best-known account?", options:[
     {t:"In Chinese media, in the *Beijing Youth Daily* in 1999", ok:true, why:"The newspaper wrote about how enthusiastic Chinese viewers were about Korean dramas and pop songs."},
     {t:"In a South Korean government law of 1999", why:"South Korea did pass a law on cultural industries in 1999, but the term came from Chinese journalists."},
     {t:"In a US magazine in 2012, after “Gangnam Style”", why:"By 2012, the term was already more than ten years old."},
     {t:"In Japan, after *Winter Sonata*", why:"*Winter Sonata* spread the term in Japan in 2003–04, but the term came from China."}]},
   {id:"e4u8-q22", lesson:"e4u8-l3", level:2, q:"Which statement about the Korean Wave is best supported by the evidence?", options:[
     {t:"Industry and fans led; the state supported it.", ok:true, why:"The wave grew from private companies, platforms and fans, and state policy supported and strengthened it. Most scholars describe a combination, not a wave that was led only by the state or only by the market."},
     {t:"It was entirely planned by the government from the start.", why:"This goes too far, because private companies and fans played central roles."},
     {t:"The government played no role at all.", why:"This goes too far. A 1999 law and later agencies supported the cultural industries."},
     {t:"It has removed all political tensions in the region.", why:"There’s evidence against this, such as anti-Korean sentiment in Japan and the reported restrictions in China after South Korea agreed to host the THAAD missile defense system."}]},
   {id:"e4u8-q23", lesson:"e4u8-l3", level:3, q:"Mei is writing about Confucius Institutes. Which sentence best fits academic neutrality?", options:[
     {t:"Critics see a risk of self-censorship; China rejects this.", ok:true, why:"In full, critics such as the AAUP argue that the institutes risk self-censorship inside universities. China’s government says that they don’t interfere with academic freedom, and many hosts value their teaching. Mei names each concern and reply and says whose it is."},
     {t:"Confucius Institutes are clearly espionage centers.", why:"This sentence states a conclusion as a fact without any support."},
     {t:"Concerns about Confucius Institutes are entirely invented.", why:"This sentence dismisses documented concerns, such as those in the 2019 US review."},
     {t:"Confucius Institutes work exactly like the Goethe-Institut.", why:"This isn’t accurate. Most Confucius Institutes are inside host institutions, while the Goethe-Institut has its own centers."}]},
   {id:"e4u8-q24", lesson:"e4u8-l3", level:1, q:"Which policy step belongs to Japan’s Cool Japan approach?", options:[
     {t:"Setting up the Cool Japan Fund in 2013 to invest in creative businesses abroad", ok:true, why:"The fund’s results were widely criticized, and in December 2026 a government panel recommended closing it."},
     {t:"Creating the Korea Creative Content Agency", why:"This agency belongs to South Korea, which created it in 2009."},
     {t:"Launching the International Day of Yoga", why:"India proposed this day at the UN in 2014."},
     {t:"Opening the first Confucius Institute", why:"The Confucius Institutes are China’s program, which began in 2004."}]},
   {id:"e4u8-q25", lesson:"e4u8-l3", level:2, q:"What is the main point of Iwabuchi’s critique of “brand nationalism”?", options:[
     {t:"Branding narrows the nation to marketable images", ok:true, why:"When the state brands popular culture as a national asset, diversity and difficult histories are left out."},
     {t:"Japanese companies should stop exporting anime", why:"Iwabuchi criticizes how the state presents culture, not exports as such."},
     {t:"Popular culture cannot cross borders", why:"Iwabuchi’s earlier work showed how Japanese culture travels in Asia, so he knows that it can."},
     {t:"Nation branding is the only effective form of public diplomacy", why:"Iwabuchi criticizes branding, so he wouldn’t say this."}]},
   {id:"e4u8-q26", lesson:"e4u8-l3", level:1, q:"How did the UN General Assembly create the International Day of Yoga?", options:[
     {t:"By resolution 69/131 in December 2014", ok:true, why:"The resolution was adopted on December 11, 2014, with 177 co-sponsors, and it made June 21 the International Day of Yoga."},
     {t:"By a Security Council decision in 2010", why:"The General Assembly creates days like this, not the Security Council. The date is wrong too."},
     {t:"By UNESCO’s World Heritage Committee", why:"The Committee puts sites on a list. It doesn’t create international days."},
     {t:"By a vote of the Indian Parliament alone", why:"India proposed the day, but the UN General Assembly adopted it."}]},
   {id:"e4u8-q27", lesson:"e4u8-l3", level:3, q:"Dmitri claims that the global success of *RRR*’s “Naatu Naatu” proves India’s government has a successful soft power strategy. What is the best response?", options:[
     {t:"It was a commercial film; assets aren’t yet a strategy.", ok:true, why:"*RRR* is a commercial Telugu production, not “Bollywood”. Its success shows India’s cultural assets, but Thussu argues that no strategy has turned them into influence yet."},
     {t:"The film was made by the Indian Council for Cultural Relations.", why:"This isn’t accurate, because a commercial company made the film."},
     {t:"Films have no relation to soft power.", why:"This goes too far, because culture is one of Nye’s sources of soft power."},
     {t:"It proves soft power is sharp power.", why:"Nobody is manipulating anyone in this case, so it isn’t sharp power."}]},
   /* ---- Lesson 4 ---- */
   {id:"e4u8-q28", lesson:"e4u8-l4", level:1, q:"Which city was the first to host both the Summer and Winter Olympic Games?", options:[
     {t:"Beijing (2008 and 2022)", ok:true, why:"Beijing hosted the Summer Games in 2008 and the Winter Games in 2022."},
     {t:"Tokyo (1964 and 2021)", why:"Tokyo has hosted only the Summer Games. Japan’s Winter Games were in Sapporo and Nagano."},
     {t:"Seoul (1988 and 2018)", why:"The 2018 Winter Games were in PyeongChang, not Seoul."},
     {t:"Rio de Janeiro (2016)", why:"Rio hosted only the Summer Games."}]},
   {id:"e4u8-q29", lesson:"e4u8-l4", level:1, q:"What does “soft disempowerment” mean, as used by Brannagan and Giulianotti?", options:[
     {t:"Losing attraction because of scrutiny", ok:true, why:"A country’s own actions can bring scrutiny or offend people. A mega-event invites this scrutiny, and it can reduce the host’s attraction."},
     {t:"Giving up hard power voluntarily to look peaceful", why:"Brannagan and Giulianotti use the term for something else. It isn’t about giving up hard power."},
     {t:"Banning foreign broadcasters", why:"A ban like this restricts the media. The concept is about losing attraction."},
     {t:"Hosting a smaller event", why:"The concept has nothing to do with the size of an event."}]},
   {id:"e4u8-q30", lesson:"e4u8-l4", level:2, q:"A government says criticism of its World Cup is unfair and shows double standards; a human rights group calls the tournament sportswashing. How should a seminar paper treat “sportswashing”?", options:[
     {t:"As a contested claim to be tested", ok:true, why:"The paper should say who makes the claim, what is supposedly being washed and for which audience. Then it can test whether the evidence shows that views changed, and report both sides."},
     {t:"As a neutral technical term everyone accepts", why:"Host governments reject the term, so it isn’t neutral."},
     {t:"As meaningless, so it should be ignored", why:"The word names a real debate, and scholars study it."},
     {t:"As proven whenever an authoritarian state hosts an event", why:"This assumes the conclusion from the start. You need evidence for each case."}]},
   {id:"e4u8-q31", lesson:"e4u8-l4", level:2, q:"Who decides whether a site is inscribed on the World Heritage List?", options:[
     {t:"The 21-member World Heritage Committee of states", ok:true, why:"ICOMOS and IUCN give advice, but the states on the Committee decide."},
     {t:"ICOMOS alone", why:"ICOMOS evaluates cultural sites and gives advice, but it doesn’t decide."},
     {t:"The UN Security Council", why:"The Security Council has no role in World Heritage listing."},
     {t:"The government of the country that owns the site", why:"A government can nominate its site, but it can’t decide on the listing."}]},
   {id:"e4u8-q32", lesson:"e4u8-l4", level:3, q:"Hana writes about the 2015 inscription of the Sites of Japan’s Meiji Industrial Revolution. Which sentence is most accurate and balanced?", options:[
     {t:"Japan and South Korea disagree over Japan’s 2015 statement.", ok:true, why:"At the inscription, Japan acknowledged that Koreans were brought against their will to work at some sites. Since then, the two governments have disagreed about what that meant and how the history is presented."},
     {t:"South Korea blocked the inscription.", why:"This isn’t accurate, because the sites were inscribed."},
     {t:"The dispute is about the sites’ 19th-century architecture.", why:"This isn’t accurate. The dispute is about wartime labor at some of the sites."},
     {t:"UNESCO confirmed that the matter is closed.", why:"This isn’t accurate. The committee has continued to ask Japan to improve its interpretation."}]},
   {id:"e4u8-q33", lesson:"e4u8-l4", level:1, q:"Which sequence is correct for ping-pong diplomacy?", options:[
     {t:"The Nagoya championships, the US team’s visit, Kissinger’s trip, Nixon’s visit", ok:true, why:"After the Nagoya championships, the US team visited China in April 1971. Kissinger’s secret trip followed in July 1971, and Nixon went in February 1972."},
     {t:"Nixon’s visit to China, then the US team’s visit, then Kissinger’s secret trip", why:"Nixon’s visit came last, in 1972."},
     {t:"Kissinger’s secret trip, then the Nagoya championships, and finally Nixon’s visit to China", why:"The championships came first, in spring 1971."},
     {t:"The US team’s visit to China (1969), then the Nagoya championships (1971)", why:"The visit followed the 1971 championships."}]},
   {id:"e4u8-q34", lesson:"e4u8-l4", level:2, q:"Why do historians call the 1969 Football War’s matches a trigger rather than a cause?", options:[
     {t:"Its causes lay in older tensions.", ok:true, why:"The war had its roots in land, migration and border tensions between El Salvador and Honduras. The matches set off a conflict that already existed."},
     {t:"No matches were actually played that year.", why:"World Cup qualifiers were played in 1969."},
     {t:"FIFA declared the war after the matches.", why:"FIFA didn’t declare any war."},
     {t:"The war lasted only one hour.", why:"The war lasted about 100 hours, and its length doesn’t explain why the matches were only a trigger."}]},
   {id:"e4u8-q35", lesson:"e4u8-l4", level:2, q:"Why did Grix and Lee argue that emerging states are especially drawn to mega-events?", options:[
     {t:"They see them as a way to seek attraction and international status", ok:true, why:"Grix and Lee called this “the lure of the politics of attraction”."},
     {t:"Mega-events are always profitable", why:"Many studies find that the costs are higher than the economic benefits you can measure."},
     {t:"Only emerging states are allowed to bid", why:"Every state is allowed to bid."},
     {t:"They want to avoid international attention", why:"Emerging states want the opposite, because they’re looking for attention."}]},
   {id:"e4u8-q36", lesson:"e4u8-l4", level:3, q:"Lucía compares Tokyo 2020 and Qatar 2022 for a paper on soft power. Which comparison question would best use both cases?", options:[
     {t:"How did scrutiny shape each host’s image?", ok:true, why:"In Tokyo, the scrutiny was about the pandemic and opinion at home. In Qatar, it was about labor and rights, and the audiences were different too. This question lets Lucía compare one mechanism in both cases."},
     {t:"Which host had the better weather?", why:"The weather has nothing to do with soft power."},
     {t:"Which host is morally superior to the other overall?", why:"This question asks for a moral judgment, not an analytical comparison. It also invites bias."},
     {t:"Which event sold more souvenirs and tickets abroad?", why:"Sales are an output, and they have no clear link to image or influence."}]},
   /* ---- Lesson 5 ---- */
   {id:"e4u8-q37", lesson:"e4u8-l5", level:1, q:"In evaluation terms, “10,000 people attended our festival” is…", options:[
     {t:"An output", ok:true, why:"This number tells you what was done and how many people it reached, so it’s an output."},
     {t:"An outcome", why:"An outcome would be a change in the audience, for example in their knowledge or attitudes."},
     {t:"An impact", why:"An impact would be a policy result."},
     {t:"A theory of change", why:"A theory of change explains how the steps are linked. This is only a number."}]},
   {id:"e4u8-q38", lesson:"e4u8-l5", level:2, q:"Why do most public diplomacy reports focus on outputs?", options:[
     {t:"Outputs are easy to count, while outcomes and impact are harder to measure and attribute", ok:true, why:"It’s hard to evaluate soft power because the easy numbers don’t show the results."},
     {t:"Outputs are the only thing that matters", why:"Governments want impact. Outputs are just easier to count."},
     {t:"Outcomes are illegal to measure", why:"Nobody forbids it. You can measure outcomes with surveys and interviews."},
     {t:"Impact cannot exist in public diplomacy", why:"Public diplomacy can have an impact, but it’s hard to show."}]},
   {id:"e4u8-q39", lesson:"e4u8-l5", level:1, q:"What did Goldsmith, Horiuchi and Matush (2021) find about leaders’ visits abroad?", options:[
     {t:"A small, short rise in approval of the visitor", ok:true, why:"Approval among the host public rose by about 2 percentage points for up to about three weeks, and more with media coverage. The study used Gallup World Poll interviews around 86 visits."},
     {t:"They had no effect at all", why:"They did find an effect. It was small and lasted up to about three weeks."},
     {t:"They raised approval of the visitor by about 20 points", why:"The effect that they found was much smaller."},
     {t:"They always reduced approval", why:"On average, approval rose after a visit."}]},
   {id:"e4u8-q40", lesson:"e4u8-l5", level:3, q:"Kenji notes that surveys find mostly unfavorable views of China in many high-income countries but more positive views of China’s influence in parts of Africa. What is the most careful conclusion?", options:[
     {t:"Audience matters, and several causes need separating", ok:true, why:"Economic ties, foreign policy and public diplomacy may all play a part. This is the attribution problem again, now in real survey patterns."},
     {t:"China’s public diplomacy works in Africa and fails elsewhere", why:"Kenji would be jumping to one cause here, but other factors may explain the pattern."},
     {t:"The surveys must be wrong", why:"It’s plausible and well documented that views differ between regions."},
     {t:"Soft power does not exist", why:"This goes too far. The surveys show that attraction depends on the audience."}]},
   {id:"e4u8-q41", lesson:"e4u8-l5", level:2, q:"What should come first in a policy brief?", options:[
     {t:"The key messages or summary", ok:true, why:"Readers of a brief are busy, so you give them the conclusion first."},
     {t:"A literature review", why:"A brief isn’t a chapter of a research paper. It sums up the evidence later, and only briefly."},
     {t:"A detailed methods section", why:"The methods section should be short, and it often goes in a box or an annex."},
     {t:"A historical introduction from ancient times", why:"An opening like this belongs in an essay, and it wastes the reader’s time."}]},
   {id:"e4u8-q42", lesson:"e4u8-l5", level:2, q:"In a brief, why keep evidence and recommendations visibly separate?", options:[
     {t:"So readers who disagree with your values can still use your analysis", ok:true, why:"Readers can see what the evidence shows and what you recommend, so the brief is useful even if they disagree with you."},
     {t:"Because recommendations should not use evidence", why:"You should link your recommendations to the evidence, but readers must see that they’re recommendations."},
     {t:"To make the brief longer", why:"Writers of briefs try to keep them short."},
     {t:"Because evidence is optional", why:"A brief can’t do without evidence, because it’s the core of the text."}]},
   {id:"e4u8-q43", lesson:"e4u8-l5", level:2, q:"For a most-similar comparison of soft power strategies, which pair is the best choice?", options:[
     {t:"Japan and South Korea", ok:true, why:"The two countries have a similar region, similar wealth and similar alliances, but different strategies and histories. This makes it easier to isolate the differences."},
     {t:"Nigeria and Germany", why:"Nigeria and Germany differ in many ways at once, so this pair suits a most-different design."},
     {t:"India and a small island state", why:"India and a small island state differ greatly in size and resources, so they aren’t most-similar."},
     {t:"China and a city government", why:"A country and a city government are different kinds of actors, so you wouldn’t compare like with like."}]},
   {id:"e4u8-q44", lesson:"e4u8-l5", level:3, q:"Amara drafts a brief recommending that a ministry double its festival budget, citing only rising attendance. What is the strongest improvement?", options:[
     {t:"Add evidence on outcomes and compare options", ok:true, why:"Attendance is an output, so Amara needs evidence that’s closer to results. She should also mention the attribution problem and compare options such as exchanges or surveys."},
     {t:"Add more attendance figures", why:"More attendance figures are only more outputs, and they don’t show any effect."},
     {t:"Remove the recommendation", why:"A brief needs a recommendation. Amara has to support hers better."},
     {t:"Write a longer historical introduction to the festival", why:"A brief should be short and focused, so a longer introduction would make it worse."}]},
   {id:"e4u8-q45", lesson:"e4u8-l5", level:1, q:"Which case is best described as largely market-led, with limited state strategy?", options:[
     {t:"Nigeria’s Nollywood and Afrobeats", ok:true, why:"Nollywood and Afrobeats spread mainly through markets, fans and the diaspora."},
     {t:"China’s Confucius Institutes", why:"China’s state backs this program, so it isn’t led by the market."},
     {t:"Japan’s Cool Japan Fund", why:"The government created this fund, which uses public and private money."},
     {t:"India’s International Day of Yoga", why:"India’s government started this initiative, and the UN adopted it."}]}
  ]
});
