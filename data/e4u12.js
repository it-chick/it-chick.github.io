/* International Studies · Unit 12 · Security, conflict and peacebuilding */
ICA.addUnit({
  id:"e4u12", track:"e4", n:12, title:"Security, conflict and peacebuilding", icon:"🛡️",
  blurb:"This unit covers security studies at seminar level. It asks what “security” means and for whom, from traditional strategic studies to critical and human security. It asks why civil wars start, last and end. It asks whether peacekeeping works and what critics of the liberal peace say. It covers nuclear, conventional and autonomous weapons and the treaties that try to govern them. It ends with the Asia-Pacific security architecture, from hub-and-spoke alliances to ASEAN forums, told neutrally.",
  goals:[
    "Compare traditional, critical and human security approaches, and say what each one counts as a threat and whose security it puts first",
    "Explain the main research programs on civil war onset, duration, termination and recurrence, with the key works and their critics",
    "Weigh the evidence on whether peacekeeping works. Cover the debate between defenders and critics of the liberal peace, including the local turn and Women, Peace and Security",
    "Describe the nuclear non-proliferation regime, the ban treaty, conventional arms treaties and the autonomous weapons talks. Be accurate and use November 2026 as the date",
    "Map the Asia-Pacific security architecture. Describe the Korean Peninsula, cross-Strait relations and the South China Sea neutrally, and attribute each position",
    "Use the unit’s vocabulary and works to argue a position in a seminar, with a counter-argument"
  ],
  read:[
    {book:"eir", where:"Chapter 11 “Protecting People” (Alex J. Bellamy), Chapter 14 “Transnational Terrorism” (Katherine Brown) and Chapter 17 “Managing Global Security Beyond ‘Pax Americana’” (Harvey M. Sapolsky)", note:"Short, free background chapters. The lessons go further than they do; read them as a second voice."},
    {book:"eirt", where:"Chapter 14 “Securitisation Theory” (Clara Eroukhmanoff) and Chapter 8 “Feminism”", note:"For Lesson 1: two of the critical approaches to security in a theory textbook."},
    {book:"sipri26", where:"The free summary, and the free full Chapter 8 “World nuclear forces”", note:"The standard annual reference on armed conflict, peace operations, arms and arms control. Summaries are free in many languages, including Chinese, Japanese and Korean."}
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"e4u12-l1", title:"Rethinking security: traditional, critical and human", minutes:60,
   hook:{q:"In December 2021 the UN Security Council voted on a draft resolution that would have treated climate change as a risk to international peace and security. What happened?", options:["It was adopted unanimously by all 15 members","It was vetoed by Russia, with India also voting against","It was withdrawn before any vote","It was adopted, but only with China’s support"], answer:1, reveal:"**Russia vetoed it, India voted against and China abstained**, while 12 members voted in favor. Supporters argued that climate change multiplies threats such as hunger and displacement. Opponents argued that the Council was the wrong body and that framing climate as security could justify outside interference. That is an ongoing argument about what “security” covers and who decides, which is what this lesson is about."},
   goals:[
     "Use Baldwin’s questions to pin down what any security claim means",
     "Explain why traditional security studies kept a narrow, military focus, and what its defenders argue",
     "Distinguish the main critical approaches: Copenhagen, Welsh (Aberystwyth), Paris, feminist and postcolonial",
     "Compare the “freedom from fear” and “freedom from want” versions of human security, and the roles of Canada and Japan",
     "Weigh the critiques of human security",
     "Apply regional security complex theory to a region"
   ],
   learn:[
    {h:"Security: a contested concept", body:[
      {lead:"A border guard, a farmer in a drought and a woman walking home at night can all say “I don’t feel secure”. Are they talking about the same thing?"},
      "The IR primer showed that [[security-studies|security studies]] began with the safety of the state from military attack. It then **widened** to new threats and **deepened** to new referents such as people and the planet (see {{security-studies}}). This lesson takes that argument to seminar level.",
      "Start with a tool. In “The Concept of Security” (*Review of International Studies*, 1997), David Baldwin argued that a security claim is empty until it answers seven questions:",
      {ol:["Security **for whom**?","Security **for which values**?","**How much** security?","From **what threats**?","By **what means**?","At **what cost**?","In **what time period**?"]},
      "Two people can both be “for security” and disagree on every one of these. That is why scholars call security an **essentially contested concept**: its meaning is part of the political argument, not settled before it.",
      {tip:"In a seminar, when someone says “X is a security issue”, ask Baldwin’s first two questions out loud. It usually reveals which school they belong to."},
      {ex:"**Task:** in the Boe Declaration (2018), Pacific Islands Forum leaders reaffirmed that climate change is “the single greatest threat to the livelihoods, security and wellbeing of the peoples of the Pacific”. Analyze the claim with Baldwin’s seven questions.\n1. First I ask **security for whom**, because the referent tells me the school. The text names “peoples” as well as states: a deepened referent.\n2. Next, **which values**: livelihoods, wellbeing and, for low-lying atolls, the survival of land and communities. That is wider than territorial integrity.\n3. Then **from what threats**: sea-level rise, storms, drought. These are not military, so the claim widens security.\n4. Then **by what means**: emissions cuts by others, adaptation finance, regional cooperation. Few of these are military tools, which answers Walt’s worry that widening invites military solutions.\n5. Then **how much, at what cost and over what time**: the declaration sets priorities but no targets; its time horizon is decades, much longer than most defense planning.\n6. Finally I name the lens. The claim fits human security and a broad, Copenhagen-style sectoral view. A securitization analyst would add a further question: did naming climate an existential threat change what governments were allowed to do?\n**Result:** “The Boe Declaration widens security to a non-military threat and deepens it to peoples and their livelihoods. By Baldwin’s questions, it is clear on referent, values and threat, but leaves cost and level of security open, which is typical of human security claims.”\n**Common mistake:** treating “is it really a security issue?” as a yes-or-no question. Baldwin’s point is that every security claim answers these questions somehow; the analyst’s job is to make the answers visible.", label:"Example: Baldwin’s questions on a real claim"}
    ]},
    {h:"Traditional security studies and its defenders", body:[
      "[[traditional-security-studies|Traditional security studies]] grew out of Cold War **strategic studies**. This was the study of deterrence, arms races and the use of force: the world of Brodie and Schelling that Unit 1 introduced. Its referent is the state; its threats are mainly military; its theory is mostly [[realism]].",
      "The classic defense of this focus is Stephen Walt’s “The Renaissance of Security Studies” (*International Studies Quarterly*, 1991). Walt defined the field as “the study of the threat, use, and control of military force”. He warned that adding pollution, disease and poverty would destroy the field’s “intellectual coherence” and make solutions harder to find.",
      "Barry Buzan’s *People, States and Fear* (1983; second edition 1991) was a bridge. It kept the state central but argued that security has military, political, economic, societal and environmental sectors, the seed of the later Copenhagen School.",
      {key:"Traditionalists accept that other harms matter. Their case is that calling them all “security” blurs analysis and invites military solutions to non-military problems."},
      "Traditionalists also point to the data. In 2025, the Uppsala Conflict Data Program (UCDP) recorded eight interstate conflicts, the highest number since its records begin in 1946. Wars between states have not disappeared."
    ]},
    {h:"Critical security studies: the schools", body:[
      "From the 1990s, scholars who rejected the state-and-military focus came to be grouped as [[critical-security-studies|critical security studies]]. The label was made popular by Keith Krause and Michael Williams’s edited book *Critical Security Studies* (1997). It is a family, not one theory:",
      {table:[
        ["School","Key works","Core claim"],
        ["[[copenhagen-school|Copenhagen]]","Buzan, Wæver & de Wilde (1998)","Security is a speech act; study how issues are securitized"],
        ["[[welsh-school|Welsh (Aberystwyth)]]","Booth, “Security and Emancipation” (1991); Wyn Jones (1999)","Real security means **emancipation**: freeing people from constraints such as war, poverty and oppression"],
        ["[[paris-school|Paris]]","Bigo and others","Security is made by the everyday routines of police, border and intelligence professionals"],
        ["[[feminist-security-studies|Feminist]]","Tickner (1992); Enloe; Hansen (2000)","Ask where women and gender are; the state can be a source of insecurity"],
        ["Postcolonial","Ayoob, *The Third World Security Predicament* (1995)","For many postcolonial states, the main threats are internal, born of unfinished state-building"]
      ]},
      "Unit 2 covered securitization in depth ({{securitization-theory}}). Ken Booth’s Welsh School is different, because it is openly normative (it takes a moral side). Booth followed Frankfurt School [[critical-theory-ir|Critical Theory]]. He defined security as [[emancipation-ir|emancipation]] and asked scholars to take the side of the insecure. Copenhagen scholars, by contrast, often prefer [[desecuritization|desecuritization]]. Securitizing an issue can suspend normal politics.",
      "Mohammed Ayoob’s point matters for Asia and Africa. He argued that Western theories assumed states secure at home and threatened from outside. Many states in the [[global-south|Global South]], he pointed out, face insurgency, contested borders and weak institutions. Unit 2 called related ideas [[subaltern-realism|subaltern realism]].",
      {fig:'<svg viewBox="0 0 340 330"><path class="d-ink" d="M30,292 V22" stroke-width="2"/><path class="d-ink" d="M30,292 H332" stroke-width="2"/><path class="d-inkf" d="M30,14 L24,26 H36 Z"/><path class="d-inkf" d="M338,292 L326,286 V298 Z"/><rect class="d-rose" x="40" y="30" width="138" height="122" rx="8" stroke-width="2"/><text x="109" y="62" text-anchor="middle">Welsh School,</text><text x="109" y="80" text-anchor="middle">feminist</text><text class="s" x="109" y="104" text-anchor="middle">people facing war</text><text class="s" x="109" y="120" text-anchor="middle">and state violence</text><rect class="d-sage" x="188" y="30" width="142" height="122" rx="8" stroke-width="2"/><text x="259" y="62" text-anchor="middle">Human security</text><text class="s" x="259" y="86" text-anchor="middle">UNDP 1994: fear</text><text class="s" x="259" y="102" text-anchor="middle">and want, people</text><text class="s" x="259" y="118" text-anchor="middle">first</text><rect class="d-soft" x="40" y="162" width="138" height="122" rx="8" stroke-width="2"/><text x="109" y="194" text-anchor="middle">Traditional</text><text x="109" y="212" text-anchor="middle">security studies</text><text class="s" x="109" y="236" text-anchor="middle">Walt 1991: threat,</text><text class="s" x="109" y="252" text-anchor="middle">use, control of force</text><rect class="d-gold" x="188" y="162" width="142" height="122" rx="8" stroke-width="2"/><text x="259" y="194" text-anchor="middle">Copenhagen</text><text x="259" y="212" text-anchor="middle">School</text><text class="s" x="259" y="236" text-anchor="middle">five sectors; states</text><text class="s" x="259" y="252" text-anchor="middle">and societies</text><text class="s" x="109" y="312" text-anchor="middle">Military threats</text><text class="s" x="259" y="312" text-anchor="middle">Many kinds of threat</text><text class="s" x="20" y="230" text-anchor="middle" transform="rotate(-90 20 230)">State</text><text class="s" x="20" y="90" text-anchor="middle" transform="rotate(-90 20 90)">People</text></svg>', alt:"A two-by-two grid. The horizontal axis runs from military threats to many kinds of threat; the vertical axis from the state at the bottom to people at the top. Bottom left: traditional security studies, Walt 1991, the threat, use and control of force. Bottom right: the Copenhagen School, five sectors, states and societies. Top left: the Welsh School and feminist approaches, people facing war and state violence. Top right: human security, UNDP 1994, fear and want, people first.", cap:"Widening (what counts as a threat) and deepening (whose security). The placements are a simplification: each school argues about its own box."}
    ]},
    {h:"Human security: two versions, two champions", body:[
      "The primer introduced [[human-security|human security]] from the UNDP’s 1994 *Human Development Report*. It covered the report’s seven areas and the slogan of [[freedom-from-fear|freedom from fear]] and [[freedom-from-want|freedom from want]] (see {{human-security}}). In practice, governments took up the two freedoms differently.",
      {table:[
        ["","Narrow: freedom from fear","Broad: freedom from want"],
        ["Champion","Canada (Foreign Minister Lloyd Axworthy) with Norway","Japan (Prime Minister Obuchi Keizō)"],
        ["Focus","Violence against civilians: landmines, child soldiers, small arms, mass atrocities","Poverty, disease, disasters, livelihoods, as well as violence"],
        ["Landmarks","Mine Ban Convention (1997); Lysøen Declaration (1998) and the Human Security Network; ICISS report on the responsibility to protect (2001)","UN Trust Fund for Human Security (1999); Commission on Human Security, co-chaired by {{sadako-ogata|Ogata Sadako}} and Amartya Sen; report *Human Security Now* (2003)"]
      ]},
      "Japan’s Foreign Ministry records that Obuchi spoke on human security in December 1998. In Hanoi he announced a contribution of about 500 million yen for a UN trust fund, which was set up in March 1999. Japan has kept human security as a guiding idea of its aid ([[development-cooperation-charter|Development Cooperation Charter]]). Scholars note that it has generally avoided the interventionist side of the Canadian version.",
      "UN Secretary-General Kofi Annan’s report *In Larger Freedom* (2005) added a third freedom, to live in dignity. In 2012 the General Assembly agreed a common understanding (resolution 66/290). It holds that human security does **not** entail the threat or use of force and does not replace state security. In 2022 the UNDP returned to the idea in a special report, *New Threats to Human Security in the Anthropocene*."
    ]},
    {h:"Is human security useful? The debate", body:[
      "Roland Paris’s article “Human Security: Paradigm Shift or Hot Air?” (*International Security*, 2001) is the standard critique. He argued that the concept is so broad it gives no guide to priorities or research: if everything is a threat, nothing can be tested. Its vagueness, he noted, was also why so many governments and NGOs could sign on to it. Yuen Foong Khong (2001) added that labeling every misery “security” cannot tell policymakers what to do first.",
      "Defenders reply that the concept is a **political agenda** and was never meant as a hypothesis. They add that it changed practice. Examples are the landmine ban, child-soldier protocols and the protection of civilians in peacekeeping. Shahrbanou Tadjbakhsh and Anuradha Chenoy wrote *Human Security: Concepts and Implications* (2007). They argued that the broad version reflects how insecurity is lived in much of the Global South.",
      "Critics from other directions add two points. Some governments, in Asia and elsewhere, welcomed “freedom from want” but distrusted “freedom from fear”, fearing it could justify intervention and erode [[non-interference]]. Some critical theorists warn that human security can be absorbed by states as a label for business as usual."
    ]},
    {h:"Regional security complexes", body:[
      "Most threats travel more easily over short distances than long ones. From this simple point Barry Buzan and Ole Wæver built {{regional-security-complex-theory|regional security complex theory}} in *Regions and Powers* (2003).",
      "A [[regional-security-complex|regional security complex]] is a group of states whose security concerns are so linked that they cannot be analyzed apart from each other. Examples are South Asia around India and Pakistan, the Gulf, and East Asia. In East Asia, Buzan and Wæver argued, Northeast and Southeast Asia were merging into one complex. Each complex has patterns of **amity and enmity**, and great powers can **penetrate** it from outside. Between complexes are **insulator** states, such as Afghanistan, which in their account separates South Asia from the Middle East and Central Asia.",
      "The theory is useful because it stops two errors. One is treating every regional crisis as just a side effect of great-power rivalry. The other is treating a region as if outsiders did not matter. Critics say its regional borders can be arbitrary and that it pays too little attention to transnational threats such as pandemics and climate change."
    ]},
    {h:"Example: one river, four lenses", body:[
      {ex:"The Mekong rises in China (where it is called the Lancang) and flows through Myanmar, Laos, Thailand, Cambodia and Vietnam. Dams upstream and downstream have changed its flow.\n\n• **Traditional:** is water a source of interstate conflict? So far it has led to diplomacy, not war.\n• **Human security:** fisheries, rice farming and the river’s sediment support the livelihoods of millions of people downstream.\n• **Securitization:** who calls the river’s changes a “threat”, to which audience, and with what measures?\n• **Regional security complex:** two bodies coexist, the Mekong River Commission (1995: Cambodia, Laos, Thailand, Vietnam) and the China-led Lancang–Mekong Cooperation (2016).", label:"Example"},
      "Positions differ and should be attributed. China’s government says its dams generate clean power and can release water in dry seasons. Some downstream researchers and communities argue that upstream dams alter flows and fisheries. A seminar paper says who argues what, and what evidence each side uses.",
      {terms:["traditional-security-studies","critical-security-studies","copenhagen-school","welsh-school","paris-school","feminist-security-studies","freedom-from-fear","freedom-from-want","non-traditional-security","regional-security-complex"]}
    ]}
   ],
   try:[
    {id:"e4u12-l1-x1", type:"sort", q:"Would a **traditional** security scholar such as Walt accept each topic as security studies? Or is it a **widened** agenda?", buckets:["Traditional security studies","Widened agenda"], items:[
      {t:"How missile defenses affect a rival’s willingness to attack first", b:0, why:"Missile defenses are about the threat and use of military force between states, which is the core of Walt’s field."},
      {t:"Whether alliances deter invasion", b:0, why:"Alliances and deterrence are classic topics in strategic studies."},
      {t:"How drought threatens farmers’ livelihoods in a river basin", b:1, why:"Drought threatens people, but not by military means. Human security includes such threats, and Walt warned against widening the field this way."},
      {t:"How a government framed migration as an existential threat to national identity", b:1, why:"The question is about societal security and securitization, which belong to the Copenhagen School’s widened agenda."},
      {t:"How arms control agreements reduce the risk of accidental war", b:0, why:"Walt’s definition includes the control of military force, and arms control is part of that."},
      {t:"How women experience insecurity in refugee camps", b:1, why:"The question asks about the security of people, and of women in particular, rather than of the state. That focus is central to feminist security studies."}
    ]},
    {id:"e4u12-l1-x2", type:"match", q:"Match each approach to its core claim.", pairs:[
      ["Copenhagen School","Security is a speech act: issues are securitized when an audience accepts a claim of existential threat","Buzan, Wæver and de Wilde set out this approach in 1998."],
      ["Welsh (Aberystwyth) School","Security means emancipation: freeing people from war, poverty and oppression","Booth made this argument in 1991, drawing on Critical Theory."],
      ["Paris School","Security is produced by the routine practices of police, border and intelligence agencies","Bigo and others look at what security professionals do every day, and not only at speeches."],
      ["Postcolonial approaches","Many states’ main threats are internal, from incomplete state-building","Ayoob called this the Third World security predicament (1995)."],
      ["Traditional security studies","The field studies the threat, use and control of military force","Walt defined the field this way in 1991."]
    ]},
    {id:"e4u12-l1-x3", type:"mcq", q:"A minister says: “Food is now a national security priority.” Which of Baldwin’s questions would best expose what the minister means?", options:[
      {t:"Security for whom, and for which values?", ok:true, why:"Baldwin’s first two questions ask who is to be secure and which values are protected. It could be the state’s stability, farmers’ incomes or poor households’ access to food, and each would lead to a different policy."},
      {t:"Whether food is more important than military power", why:"This question ranks two goals, but it doesn’t show what the minister means. Baldwin’s point is that the claim is empty until its terms are specified."},
      {t:"Whether the minister belongs to a realist party", why:"A party label tells you little. Baldwin’s questions are about what the claim itself says."},
      {t:"How much the defense budget is", why:"It matters later what means are used and what they cost. First, you need to know whose security it is, and from what."}
    ]},
    {id:"e4u12-l1-x4", type:"sort", q:"Which version of human security does each initiative fit best?", buckets:["Freedom from fear (narrow)","Freedom from want (broad)"], items:[
      {t:"A treaty banning anti-personnel landmines", b:0, why:"The ban protects people from violence. It was part of the Canadian-led agenda that produced the 1997 Mine Ban Convention."},
      {t:"A fund for community health and livelihoods after a disaster", b:1, why:"Livelihoods and health belong to the broad approach that Japan backed through the Trust Fund for Human Security."},
      {t:"A campaign to end the recruitment of child soldiers", b:0, why:"Such a campaign protects civilians from violence, so it fits the narrow version."},
      {t:"A report linking human security to poverty, education and migration", b:1, why:"*Human Security Now* (2003) is a report that took this broad view."},
      {t:"A principle that states and the world have a responsibility to protect people from mass atrocities", b:0, why:"The ICISS report (2001) grew from the freedom-from-fear agenda."}
    ]},
    {id:"e4u12-l1-x5", type:"mcq", q:"What was Roland Paris’s main criticism of human security in 2001?", options:[
      {t:"It is too broad to guide priorities or research", ok:true, why:"In “Paradigm shift or hot air?”, Paris argued that the idea is so broad that it gives no guide to priorities or testable research. This breadth made it politically strong, but analytically weak."},
      {t:"It is a Japanese idea that does not travel", why:"Paris didn’t argue this, and the idea had several champions, including Canada and the UNDP."},
      {t:"It ignores violence against civilians", why:"The narrow version is all about violence against civilians. Paris complained that the idea covers too much, not that it leaves this out."},
      {t:"It requires military intervention", why:"Paris’s criticism was about the concept. The UN’s 2012 understanding also says that human security doesn’t entail the threat or use of force."}
    ]},
    {id:"e4u12-l1-x6", type:"spot", q:"A student essay summarizes the debate. Tap each sentence that **gets it wrong**.", ask:"gets it wrong", parts:[
      {t:"The 1994 Human Development Report popularized human security as freedom from fear and freedom from want.", flag:false, why:"The report did frame human security in these two ways."},
      " ",
      {t:"Critical security studies is a single theory founded by Barry Buzan.", flag:true, why:"Critical security studies is a family of approaches (Copenhagen, Welsh, Paris, feminist, postcolonial). Buzan is linked to the Copenhagen School, and Booth to the Welsh School."},
      " ",
      {t:"Walt argued that widening security to every harm would cost the field its coherence.", flag:false, why:"The sentence sums up “The Renaissance of Security Studies” (1991) well."},
      " ",
      {t:"The UN General Assembly agreed in 2012 that human security justifies the use of force to protect people.", flag:true, why:"Resolution 66/290 says the opposite: human security doesn’t entail the threat or use of force."},
      " ",
      {t:"Ayoob argued that for many postcolonial states the main threats are internal.", flag:false, why:"Ayoob did argue this, and he called it the Third World security predicament."}
    ]},
    {id:"e4u12-l1-x7", type:"mcq", q:"Hana is writing about India–Pakistan rivalry and asks why China and Afghanistan keep appearing in her sources. Which idea from regional security complex theory helps most?", options:[
      {t:"Outside powers penetrate complexes, and insulators lie at their edges", ok:true, why:"With this idea, Hana can explain why neighbors matter without being core members. Buzan and Wæver treat South Asia as a complex centered on India and Pakistan. In their account, outside powers penetrate it, and Afghanistan is an insulator."},
      {t:"Regions don’t matter much; only global polarity and the great powers do", why:"Buzan and Wæver built their theory to correct this very mistake."},
      {t:"All security is a speech act", why:"You’re thinking of securitization theory, which is a related but separate idea."},
      {t:"Every state in Asia belongs to one complex", why:"Buzan and Wæver treat South Asia and East Asia as different complexes."}
    ]},
    {id:"e4u12-l1-x8", type:"explain", q:"A government says a long drought is now a “national security issue”. Explain how a traditionalist such as Walt and a supporter of human security would each react, and use one of Baldwin’s questions to show where they differ.", size:"3–4 sentences", hint:"Start with Baldwin’s first question: security for whom?", model:"Walt, a traditionalist, would worry that calling drought a security issue blurs the field, which he defines as the study of military force, and could invite military solutions to a non-military problem. A supporter of human security would welcome the claim, because drought threatens people’s livelihoods, their “freedom from want”. Baldwin’s question “security for whom?” shows the gap: the traditionalist puts the state first, while human security puts people first. Neither answer is settled in advance, which is why scholars call security an essentially contested concept.", points:["Gives Walt’s worry: it blurs the field or invites military solutions", "Gives the human security view: people and their livelihoods are the referent", "Uses a Baldwin question, such as “security for whom?”, to locate the difference", "Explains why security is called an essentially contested concept"]}
   ],
   apply:{
    intro:"Turn the concepts into analysis. You need only a browser and a notebook.",
    tasks:[
     {t:"Baldwin’s seven questions on a real claim", how:[
       "Find a recent speech, strategy or news story in which a government calls something a security issue. Topics can be energy, food, water, technology, migration or disease.",
       "Answer Baldwin’s seven questions as far as the text allows, and mark which ones it leaves unanswered.",
       "Note which school of thought the claim fits best, and why."
     ], write:"The claim and source… For whom… Which values… From what threat… By what means… At what cost… Which questions go unanswered… Which school…"},
     {t:"Two versions of human security", how:[
       "Look up the UN Trust Fund for Human Security’s list of projects, or the human security section of Japan’s Diplomatic Bluebook. Also find one source on the Canadian-led Mine Ban Convention.",
       "Write three sentences on how each uses the term, and one on what each leaves out."
     ], write:"How the trust fund or Bluebook uses it… How the landmine campaign used it… What each leaves out…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. Is widening security an analytical gain or a political risk?",
       "2. Should scholars ever recommend securitizing an issue, or always desecuritizing?",
       "3. Does regional security complex theory fit your own region? Draw its core, penetrating powers and insulators."
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"Notes applying Baldwin’s questions to one real security claim, a short comparison of the two versions of human security, and a seminar paragraph with a counter-argument."
   },
   read:[
    {book:"eirt", where:"Chapter 14 “Securitisation Theory” (Clara Eroukhmanoff)", note:"Read after this lesson for an example of the Copenhagen School."},
    {book:"eirt", where:"Chapter 8 “Feminism”", note:"Background on the feminist questions that feminist security studies asks."},
    {book:"eir", where:"Chapter 11 “Protecting People” (Alex J. Bellamy)", note:"How protecting people inside states became an international concern."}
   ]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"e4u12-l2", title:"Why civil wars happen, last and end", minutes:60,
   hook:{q:"Mary Kaldor’s influential idea of “new wars” (1999) grew above all from her observation of one conflict. Which?", options:["The war in Bosnia and Herzegovina in the early 1990s","The Korean War","The Iran–Iraq War","The Vietnam War"], answer:0, reveal:"**Bosnia and Herzegovina**, which she observed closely in the early 1990s. Kaldor saw a war fought by militias and criminal networks and waged mostly against civilians in the name of identity. In her account, it was paid for through a globalized war economy. Critics soon asked how new these features really were. This lesson follows the main research debates on why civil wars start, why they last, and how they end."},
   goals:[
     "Separate the four research questions about civil war: onset, duration, termination and recurrence",
     "Explain the greed, grievance and feasibility arguments, with the measurement problems behind them",
     "Summarize the “new wars” argument and the main critiques, including Kalyvas on violence",
     "Explain commitment problems, spoilers and the debate over victories versus settlements",
     "Analyze a real peace process (Nepal) using these ideas",
     "Choose the right dataset for a civil war question"
   ],
   learn:[
    {h:"Four questions, not one", body:[
      {lead:"“Why do civil wars happen?” is really four questions, and the answers differ."},
      "The primer set out three explanations of [[civil-war|civil war]] onset: opportunity, state weakness and grievance (see {{causes-of-war}}). Research since the 1990s splits the life of a civil war into stages. The reason is that something that starts a war may not be what keeps it going:",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="u12a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 Z"/></marker></defs><rect class="d-rose" x="100" y="14" width="140" height="56" rx="10" stroke-width="2"/><text x="170" y="38" text-anchor="middle">Onset</text><text class="s" x="170" y="56" text-anchor="middle">why does it start?</text><rect class="d-gold" x="196" y="122" width="136" height="56" rx="10" stroke-width="2"/><text x="264" y="146" text-anchor="middle">Duration</text><text class="s" x="264" y="164" text-anchor="middle">why does it last?</text><rect class="d-sage" x="100" y="230" width="140" height="56" rx="10" stroke-width="2"/><text x="170" y="254" text-anchor="middle">Termination</text><text class="s" x="170" y="272" text-anchor="middle">how does it end?</text><rect class="d-lup" x="8" y="122" width="136" height="56" rx="10" stroke-width="2"/><text x="76" y="146" text-anchor="middle">Recurrence</text><text class="s" x="76" y="164" text-anchor="middle">why does it return?</text><path class="d-ink" d="M226,72 Q262,92 264,118" fill="none" stroke-width="2" marker-end="url(#u12a)"/><path class="d-ink" d="M264,182 Q262,212 230,230" fill="none" stroke-width="2" marker-end="url(#u12a)"/><path class="d-ink" d="M110,230 Q78,212 76,182" fill="none" stroke-width="2" marker-end="url(#u12a)"/><path class="d-ink" d="M76,118 Q78,92 112,72" fill="none" stroke-width="2" marker-end="url(#u12a)"/></svg>', alt:"A cycle of four boxes joined by arrows: onset (why does it start?), duration (why does it last?), termination (how does it end?) and recurrence (why does it return?), which leads back to onset.", cap:"The civil war cycle. Many wars since 1990 have been recurrences of earlier ones."},
      "Each stage has its own literature, its own datasets and its own policy debates. Keep them apart in a seminar: a finding about onset is not a finding about how to end a war."
    ]},
    {h:"Greed, grievance and feasibility", body:[
      "Paul Collier and Anke Hoeffler’s “Greed and Grievance in Civil War” (*Oxford Economic Papers*, 2004) became the most cited and most criticized paper in the field. Using civil wars from 1960 to 1999, they found that measures of **opportunity** predicted onset better than measures of **grievance** such as inequality or political repression.",
      "Their key measure was a country’s dependence on **primary commodity exports** (oil, minerals, crops) as a share of GDP. They read it as a sign of “lootable” money for rebels. They also used low school enrollment of young men and slow economic growth, read as cheap recruits.",
      "The problem is that each proxy can mean several things. James Fearon (2005) showed that commodity dependence also signals a **weak state**: one that depends on resource rents instead of taxing and governing its people. That was his and David Laitin’s explanation (2003). Michael Ross (2004) reviewed the evidence. He found that oil was linked to the outbreak of war, and lootable resources such as gemstones and drugs to its length. Most other commodities, he found, showed no clear link. The wider [[resource-curse|resource curse]] literature asks why resource wealth so often goes with weak institutions.",
      "In 2009 Collier, Hoeffler and Dominic Rohner moved to a [[feasibility-hypothesis|feasibility hypothesis]]. It says that where rebellion is financially and militarily feasible, it will happen, whatever its motive. Critics replied that “feasibility” is hard to falsify (to prove wrong). They also said the original [[greed-and-grievance|greed versus grievance]] framing had cast rebels as criminals and ignored politics.",
      {key:"The variables were never the whole argument. The fight was over what a number stands for: rebels’ greed, a weak state, or both."}
    ]},
    {h:"Grievance returns", body:[
      "From the late 2000s, new data brought grievance back. Unit 6 showed how the Ethnic Power Relations dataset linked **political exclusion** of ethnic groups to rebellion. It also showed how [[horizontal-inequality|horizontal inequality]] between groups raises the risk of war (see {{ethnic-conflict}}). Lars-Erik Cederman, Kristian Skrede Gleditsch and Halvard Buhaug summed up the case in *Inequality, Grievances, and Civil War* (2013).",
      "The lesson for research design: grievance had looked weak partly because it had been measured badly. It had been measured as inequality between **individuals** across a whole country, rather than as inequality and exclusion between **groups**."
    ]},
    {h:"“New wars” and their critics", body:[
      "In *New and Old Wars* (1999; third edition 2012), {{mary-kaldor|Mary Kaldor}} argued that wars after the Cold War differed from “old” wars between states in four ways. The first is their **goals**: identity politics rather than ideology or territory. The second is their **methods**: displacement and terror against civilians rather than battles. The third is their **actors**: militias, warlords, mercenaries and criminal networks alongside armies. The fourth is their **finance**: a globalized [[war-economy|war economy]] of looting, smuggling, diaspora money and aid diversion.",
      "Stathis Kalyvas’s reply, “‘New’ and ‘Old’ Civil Wars: A Valid Distinction?” (*World Politics*, 2001), argued that most of these features were present in older civil wars too. In his view, the end of the Cold War had changed how wars were **described** more than how they were fought. Others questioned the data behind the claim that civilians had become a far larger share of the dead.",
      "Kalyvas’s own book, *The Logic of Violence in Civil War* (2006), changed the field. Drawing on fieldwork in Greece, he argued that violence against civilians is not mindless. In his account, armed groups use [[selective-violence|selective violence]] to control territory and deter defection. It is often based, he found, on denunciations by neighbors settling local scores.",
      "Kaldor defended the idea in “In Defence of New Wars” (2013): “new wars” is a lens for policy, she argued, and doesn’t claim that every feature is unprecedented. The debate taught the field to ask how wars are fought and financed as well as why they start.",
      {terms:["greed-and-grievance","feasibility-hypothesis","resource-curse","new-wars","war-economy","selective-violence"]}
    ]},
    {h:"Ending civil wars: commitment problems and spoilers", body:[
      "Wars between states often end with each army going home. Civil wars are harder: both sides must live in one country afterwards, and one of them must usually disarm. {{barbara-walter|Barbara F. Walter}} called this “The Critical Barrier to Civil War Settlement” (*International Organization*, 1997) and developed it in *Committing to Peace* (2002).",
      {ex:"The rebels’ dilemma:\n1. A deal asks rebels to hand in their weapons.\n2. Once disarmed, they cannot punish a government that breaks the deal.\n3. Knowing this, they doubt the government’s promises today.\n4. So they refuse, or sign and keep weapons hidden.\nThe fix: a third party that guarantees the deal while trust is built, and power-sharing that gives rebels a stake.", label:"The commitment problem"},
      "This is the [[commitment-problem|commitment problem]] you met in Fearon’s bargaining model, now applied inside a state. Walter found that settlements were far more likely to be carried out when an outside power guaranteed them. Caroline Hartzell and Matthew Hoddie published in the *American Journal of Political Science* (2003). They found that settlements sharing power along several dimensions (political, military, territorial, economic) lasted longer.",
      "Stephen Stedman (“Spoiler Problems in Peace Processes”, *International Security*, 1997) added the [[spoiler|spoiler]]. This is a leader or group that uses violence to undermine a peace that threatens its power. He distinguished **limited**, **greedy** and **total** spoilers, each needing a different strategy.",
      "Not everyone favors negotiation. Monica Duffy Toft (*Securing the Peace*, 2010) argued that civil wars ended by military victory, especially rebel victory, recurred less often than negotiated ones. She also argued that settlements last best when they reform the security sector. Critics answer that victories can mean repression, and that the cases are hard to compare.",
      "Recurrence is common. A World Bank team led by Collier called it the [[conflict-trap|conflict trap]] (*Breaking the Conflict Trap*, 2003). In their account, war leaves poverty, armed groups and grievances that raise the risk of new war. Walter (2004) found that [[conflict-recurrence|recurrence]] is more likely where living conditions are poor and people have little access to politics."
    ]},
    {h:"Example: Nepal, 1996–2006", body:[
      "In February 1996 the Communist Party of Nepal (Maoist) launched an armed insurgency against the monarchy and the state. By commonly cited estimates, more than 13,000 people were killed. The war ended with the Comprehensive Peace Agreement of November 21, 2006, after a mass movement in April 2006 forced the king to restore parliament.",
      {table:[
        ["Problem","How the process handled it"],
        ["Commitment: who disarms first?","Maoist fighters went into cantonments and the national army to barracks; weapons were stored under UN monitoring (UN Mission in Nepal, UNMIN, 2007–2011)"],
        ["Political stake","An interim constitution and an elected Constituent Assembly (2008), in which the Maoists became the largest party. The monarchy was abolished in 2008"],
        ["Reintegration","Former combatants could join the army or take a cash or rehabilitation package; most took cash, and the process was largely complete by 2012–13"]
      ]},
      "Analysts debate the lessons. Some credit inclusion and outside monitoring; others note slow transitional justice and years of political instability. Both views can be held at once."
    ]},
    {h:"Choosing the right data", body:[
      "Unit 3 introduced the major datasets ({{ir-datasets}}). For civil wars, match the dataset to the stage:",
      {table:[
        ["Question","Dataset","Unit of observation"],
        ["Onset and duration","UCDP/PRIO Armed Conflict Dataset","Conflict-year, with the 25 [[battle-related-deaths|battle-related deaths]] threshold"],
        ["Where and when violence happens","UCDP Georeferenced Event Dataset; ACLED (Armed Conflict Location & Event Data)","Single events, with place and date"],
        ["How wars end","UCDP Peace Agreement and Conflict Termination datasets","Agreements; conflict episodes"],
        ["Exclusion and grievance","Ethnic Power Relations (EPR)","Ethnic group-year"]
      ]},
      {warn:"Datasets define violence differently. ACLED also records protests and riots, and needs a free account; UCDP counts only deaths in organized armed violence. Two “counts of conflict” can differ for good reasons, so cite the dataset, its version and its definitions."},
      {ex:"**Task:** design the data side of a study asking: “Did political exclusion of ethnic groups raise the risk of civil war onset in South and Southeast Asia after 1990?”\n1. First I name the **stage**, because each stage has its own data. The question is about **onset**, not duration or termination.\n2. Next I choose the **outcome variable**: the onset of a conflict between a government and a rebel group. I take it from the UCDP/PRIO Armed Conflict Dataset, which records conflicts reaching 25 [[battle-related-deaths|battle-related deaths]] in a year.\n3. Then I choose the **explanatory variable**: political exclusion of ethnic groups from central power, taken from Ethnic Power Relations (EPR). Its unit is the **ethnic group-year**, so I must link conflicts to groups. EPR’s companion data on ethnic armed conflict are built for this.\n4. Then the **unit of observation**: group-years for every politically relevant group in the region, so that excluded and included groups can be compared.\n5. Then **controls** suggested by rival theories: group size, terrain, national income, past conflict. These help rule out the feasibility explanation.\n6. Finally I write down the limits: EPR is coded by experts, so “exclusion” reflects their judgments; the region has a small number of onsets, so estimates will be uncertain.\n**Result:** a one-paragraph data plan: “Outcome: conflict onset (UCDP/PRIO, version and year cited). Predictor: exclusion status (EPR). Unit: ethnic group-year, 1990 onward, South and Southeast Asia. Controls: group size, terrain, GDP per capita, previous conflict.”\n**Common mistake:** using ACLED event counts for an onset question. ACLED records protests and riots as well as fighting, and counts events instead of the start of wars.", label:"Example: matching data to a question step by step"},
      {terms:["commitment-problem","spoiler","conflict-trap","conflict-recurrence"]}
    ]}
    ,{h:"Common misconceptions", body:[
      {list:[
        "**“Civil wars are caused by ethnic diversity.”** Diversity alone predicts war poorly; exclusion, inequality between groups and weak states matter more.",
        "**“Greed means rebels are criminals.”** Collier and Hoeffler measured opportunity, not motives, and later moved to feasibility. Governments and their allies can profit from war economies too.",
        "**“A signed agreement means the war is over.”** Many wars recur. Implementation, guarantees and inclusion decide whether a signature becomes peace.",
        "**“New wars are an accepted fact.”** Kaldor’s argument remains contested; use it as a lens and test it against your case."
      ]}
    ]}
   ],
   try:[
    {id:"e4u12-l2-x1", type:"sort", q:"Which stage of the civil war cycle does each research question address?", buckets:["Onset","Duration","Termination","Recurrence"], items:[
      {t:"Do countries that depend on oil exports see more rebellions break out?", b:0, why:"The question asks whether a war starts, and scholars call that onset."},
      {t:"Do rebels who control gemstone mines keep fighting longer?", b:1, why:"The question asks how long a war lasts. Ross (2004) linked lootable resources to duration."},
      {t:"Are settlements guaranteed by an outside power more likely to be implemented?", b:2, why:"The question asks how wars end, and Walter asked this too."},
      {t:"Why did fighting restart five years after a peace agreement?", b:3, why:"Here, a war comes back after it had ended, and scholars call that recurrence."},
      {t:"Which kinds of mediation help the parties reach a signed agreement?", b:2, why:"Mediation helps the parties to move from fighting to a settlement, so this is research on termination."}
    ]},
    {id:"e4u12-l2-x2", type:"mcq", q:"Collier and Hoeffler read high primary commodity exports as a sign of rebels’ opportunity to loot. What was Fearon’s alternative reading?", options:[
      {t:"Commodity dependence signals a weak, rent-based state", ok:true, why:"Fearon meant a state that lives on resource rents rather than governing and taxing its people. The same number can show rebel opportunity or state weakness, and the measurement debate is about this problem."},
      {t:"Commodity exports have nothing to do with civil war", why:"Fearon found that oil in particular mattered. He disagreed about how the link works, not that there is one."},
      {t:"Commodity exports measure ethnic grievance", why:"Neither side read the exports this way. Grievance was measured with other indicators."},
      {t:"Commodity exports mean rebels are motivated by ideology", why:"The debate was about greed and state weakness. Ideology wasn’t part of it."}
    ]},
    {id:"e4u12-l2-x3", type:"match", q:"Match each work to its main argument.", pairs:[
      ["Kaldor, *New and Old Wars* (1999)","Post-Cold War wars are fought over identity and against civilians. They are financed by a globalized war economy","This is Kaldor’s well-known “new wars” argument."],
      ["Kalyvas, “‘New’ and ‘Old’ Civil Wars” (2001)","Most supposedly new features existed in older civil wars too","Kalyvas wrote the main critique of the “new wars” argument."],
      ["Kalyvas, *The Logic of Violence in Civil War* (2006)","Armed groups use selective violence to control territory and deter defection","In this book, Kalyvas presents his theory of violence against civilians."],
      ["Stedman, “Spoiler Problems” (1997)","Peace processes are threatened by limited, greedy and total spoilers","In this article, Stedman sorted spoilers into these three types."],
      ["Toft, *Securing the Peace* (2010)","Wars ended by victory, especially rebel victory, recur less often than wars ended by negotiation","Toft challenged the common view that a negotiated settlement is the best way to end a war."]
    ]},
    {id:"e4u12-l2-x4", type:"order", q:"Put the steps of the rebels’ commitment problem in order.", items:[
      {t:"A peace deal asks the rebels to disarm.", why:"The problem starts here, because civil war settlements usually ask the rebels to disarm."},
      {t:"Once disarmed, the rebels could not punish the government for breaking the deal.", why:"Weapons are the only guarantee that the rebels have, and they lose it when they disarm."},
      {t:"So the rebels doubt the government’s promises today.", why:"The rebels can see that they’ll be weak later, so they don’t trust promises made now."},
      {t:"They refuse to sign, or sign and hide weapons.", why:"As long as nobody solves the commitment problem, it’s rational for them to act this way."},
      {t:"A third-party guarantee and power-sharing can break the deadlock.", why:"Walter suggested third-party guarantees, and Hartzell and Hoddie suggested power-sharing."}
    ]},
    {id:"e4u12-l2-x5", type:"mcq", q:"After a peace agreement, an armed faction that profits from smuggling sets off bombs to derail elections. Its demands rise when the peace looks weak and shrink when fighting becomes costly. In Stedman’s terms it is closest to:", options:[
      {t:"A greedy spoiler, whose demands grow or shrink with costs and opportunities", ok:true, why:"You can manage greedy spoilers with a mix of inducements and costs. With total spoilers, this doesn’t work."},
      {t:"A total spoiler, who rejects any deal and seeks total power", why:"This faction asks for less when costs rise, so it would accept some deal. A total spoiler wouldn’t."},
      {t:"A limited spoiler, with narrow demands such as recognition", why:"A limited spoiler has fixed, narrow demands. This faction’s demands grow and shrink with costs and opportunities, which makes it Stedman’s greedy spoiler."},
      {t:"Not a spoiler, because it signed nothing", why:"Spoilers can be inside or outside a peace process. What makes them spoilers is that they use violence to undermine peace."}
    ]},
    {id:"e4u12-l2-x6", type:"mcq", q:"Tomás wants to study whether violence clustered near mines in one province over five years. Which dataset fits best?", options:[
      {t:"An event dataset such as UCDP GED or ACLED", ok:true, why:"Tomás needs single events with places and dates, not totals for a country and year. GED stands for the UCDP’s Georeferenced Event Dataset."},
      {t:"The UCDP/PRIO Armed Conflict Dataset, from 1946", why:"This dataset counts conflict-years for whole countries, so it can’t show clusters within one province."},
      {t:"Ethnic Power Relations", why:"EPR records which groups have access to power. It doesn’t show where violence happened."},
      {t:"The UCDP Peace Agreement Dataset", why:"This dataset records agreements, but Tomás needs violent events."}
    ]},
    {id:"e4u12-l2-x7", type:"spot", q:"A policy note on Nepal’s peace process. Tap each claim that **is not supported** by the lesson’s account.", ask:"is not supported", parts:[
      {t:"The war ended with the Comprehensive Peace Agreement of November 2006.", flag:false, why:"The lesson gives the same date and the same agreement."},
      " ",
      {t:"UN monitoring of weapons and armies helped both sides trust that the other would not rearm.", flag:false, why:"This is a fair way to describe the commitment problem and what UNMIN did about it."},
      " ",
      {t:"The Maoists won the war militarily, which is why the peace held.", flag:true, why:"The war ended with a negotiated agreement after a mass movement. The Maoists didn’t win a military victory."},
      " ",
      {t:"Every scholar agrees that Nepal’s transitional justice was a complete success.", flag:true, why:"Analysts still debate the lessons from Nepal, and one of the criticisms is that transitional justice was slow."},
      " ",
      {t:"The Maoists entered politics through elections to a Constituent Assembly.", flag:false, why:"The Maoists did this, and they became the largest party in 2008."}
    ]},
    {id:"e4u12-l2-x8", type:"explain", q:"Explain why a civil war is usually harder to end with a deal than a war between states, using Walter’s idea of the commitment problem. Then say how a peace process can try to solve it, with Nepal as your example.", size:"3–5 sentences", prompt:"In a war between states each army can go home, but in a civil war…", hint:"Think about what happens to the rebels’ power once they hand in their weapons.", model:"In a war between states each army can go home, but in a civil war both sides must live in one country afterwards, and the rebels usually have to disarm. Once disarmed, they cannot punish a government that breaks the deal, so they doubt its promises today and refuse to sign, or keep weapons hidden. Walter found that deals were far more likely to be carried out when an outside power guaranteed them, and power-sharing gives rebels a stake. In Nepal, Maoist fighters went into cantonments with their weapons stored under UN monitoring, and the Maoists entered an elected Constituent Assembly.", points:["Says both sides must live together and the rebels must usually disarm", "Explains why disarmed rebels cannot trust the government’s promise", "Names an outside guarantee as one fix", "Names power-sharing or a political stake as another fix", "Uses Nepal’s cantonments, UN monitoring or the Constituent Assembly as the example"]}
   ],
   apply:{
    intro:"Practice thinking like a civil war researcher. Use free sources only.",
    tasks:[
     {t:"One war, four stages", how:[
       "Choose a civil war that has ended (for example Sierra Leone, Aceh, Mozambique, Sri Lanka, Nepal or Guatemala).",
       "Use UCDP’s free online encyclopedia (ucdp.uu.se) or a reputable overview. Note one factor for each stage: onset, duration, termination and any recurrence.",
       "Mark which factor each theory in this lesson would stress."
     ], write:"The war… Onset… Duration… Termination… Recurrence… Which theories fit…"},
     {t:"Proxy check", how:[
       "Pick one variable used in civil war research (oil exports, mountainous terrain, GDP per person, group exclusion).",
       "Write down two different things it might stand for, and one way to tell them apart in a case study."
     ], write:"Variable… Meaning 1… Meaning 2… How a case could tell them apart…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. Was the “new wars” debate about wars, or about how we describe them?",
       "2. Should outsiders prefer negotiated settlements to military victories?",
       "3. Is “greed versus grievance” a useful framing, or a misleading one?"
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"A four-stage analysis of one civil war, a note on what one variable might measure, and a seminar paragraph with a counter-argument."
   },
   read:[
    {book:"ospol", where:"Chapter 14 “International Relations”, section 14.4 “Using Levels of Analysis to Understand Conflict”", note:"A refresher on levels of analysis before the civil war literature."},
    {book:"eir", where:"Chapter 11 “Protecting People” (Alex J. Bellamy)", note:"Read after this lesson: why violence against civilians inside states became a central international concern."},
    {book:"sipri26", where:"The summary of Chapter 2 “Global trends in armed conflict” and Chapter 4 “Peace processes and multilateral peace operations”", note:"Current trends to set against the research debates."}
   ]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"e4u12-l3", title:"Peacekeeping and peacebuilding: evidence and critics", minutes:60,
   hook:{q:"UN Security Council resolution 1325 on Women, Peace and Security (2000) was adopted while one country held the Council presidency. That country had pushed for it. Which country was it?", options:["Namibia","The United States","France","Japan"], answer:0, reveal:"**Namibia**, which held the presidency in October 2000 and had hosted a meeting in Windhoek that May on women in peace operations. Bangladesh, as a Council member, had also championed the issue, alongside women’s organizations worldwide. The Women, Peace and Security agenda began with strong Global South leadership. This lesson covers how peace operations have changed, what the evidence says about whether they work, the critics of the “liberal peace”, and Women, Peace and Security."},
   goals:[
     "Describe the generations of peace operations and give an example of each",
     "Summarize the quantitative evidence on whether peacekeeping works, and its limits",
     "Explain the liberal peace, Paris’s critique and the defense, and the idea of hybrid peace",
     "Explain the local turn, with Autesserre’s and Mac Ginty’s work",
     "Describe the Women, Peace and Security agenda, its evidence and its critics",
     "Describe the state of UN peacekeeping as of 2026 without predicting its future"
   ],
   learn:[
    {h:"Generations of peace operations", body:[
      {lead:"A blue helmet watching a ceasefire line in Cyprus and a UN administrator running a whole territory are both doing “peacekeeping”. How did one word come to cover so much?"},
      "The primer set out the basics, from the first missions of 1948 and 1956 (see {{peacekeeping}}). The basics are consent, impartiality and the non-use of force except in self-defense and defense of the mandate. Scholars often sort later [[peace-operation|peace operations]] into “generations”. The labels are a teaching device, and authors count them differently:",
      {fig:'<svg viewBox="0 0 340 330"><rect class="d-soft" x="10" y="10" width="320" height="66" rx="8" stroke-width="2"/><text x="20" y="34">1 · Traditional</text><text class="s" x="20" y="54">observe ceasefires, buffer zones</text><text class="s" x="20" y="68">UNTSO 1948; UNFICYP, Cyprus, 1964</text><rect class="d-sage" x="10" y="88" width="320" height="66" rx="8" stroke-width="2"/><text x="20" y="112">2 · Multidimensional</text><text class="s" x="20" y="132">elections, police, rights, returns</text><text class="s" x="20" y="146">UNTAG, Namibia, 1989–90</text><rect class="d-gold" x="10" y="166" width="320" height="66" rx="8" stroke-width="2"/><text x="20" y="190">3 · Robust and protection</text><text class="s" x="20" y="210">force to protect civilians, mandates</text><text class="s" x="20" y="224">UNAMSIL, Sierra Leone, 1999; MONUSCO</text><rect class="d-rose" x="10" y="244" width="320" height="76" rx="8" stroke-width="2"/><text x="20" y="268">4 · Transitional administration</text><text class="s" x="20" y="288">the UN governs a territory for a time</text><text class="s" x="20" y="304">UNMIK, Kosovo, 1999; UNTAET,</text><text class="s" x="20" y="316">East Timor, 1999–2002</text></svg>', alt:"Four stacked bands. 1, traditional: observe ceasefires and buffer zones, for example UNTSO 1948 and UNFICYP in Cyprus from 1964. 2, multidimensional: elections, police, rights and returns, for example UNTAG in Namibia, 1989–90. 3, robust and protection: force to protect civilians, for example UNAMSIL in Sierra Leone from 1999 and MONUSCO. 4, transitional administration: the UN governs a territory for a time, for example UNMIK in Kosovo from 1999 and UNTAET in East Timor, 1999–2002.", cap:"Later generations didn’t replace earlier ones. Traditional missions still run alongside newer types."},
      "[[multidimensional-peacekeeping|Multidimensional peacekeeping]] added civilian tasks such as elections and policing. [[robust-peacekeeping|Robust peacekeeping]] allowed force to defend the mandate, and [[protection-of-civilians|protection of civilians]] (PoC) became a core task. The furthest step was the [[transitional-administration|transitional administration]], in which the UN itself governed. In 2013 the Security Council created a Force Intervention Brigade inside the mission in the Democratic Republic of the Congo (MONUSCO). Its job was to carry out offensive operations against armed groups. Critics said this blurred the line between peacekeeper and party to the war.",
      "Two terms come up again and again in peacebuilding work. [[ddr|DDR]] means disarmament, demobilization and reintegration of fighters. [[security-sector-reform|Security sector reform]] means rebuilding the army, police and courts under civilian control."
    ]},
    {h:"Peacekeeping since 2000, and as of 2026", body:[
      "After the Brahimi Report (2000), a High-Level Independent Panel on Peace Operations (2015) urged “primacy of politics”. Chaired by José Ramos-Horta of Timor-Leste, the panel argued that missions should serve a political strategy, not replace one. Regional and ad hoc operations grew too, notably the African Union’s missions in Somalia since 2007.",
      "Since the early 2020s, UN peacekeeping has been shrinking. Host governments asked missions to leave, as Mali did with MINUSMA, which closed at the end of 2023. In August 2025 the Security Council extended the mission in Lebanon (UNIFIL) “for a final time”, to December 31, 2026, followed by a withdrawal within a year (resolution 2790). In October 2025 the UN faced unpaid contributions, above all from the United States. It said it would repatriate about a quarter of its troops and police across its 11 operations.",
      {warn:"Mission numbers and budgets change often. Check the UN peacekeeping website and SIPRI’s annual data, and give the date of any figure."}
    ]},
    {h:"Does peacekeeping work? The evidence", body:[
      "The hardest problem for researchers is [[selection-bias|selection]]: peacekeepers are not sent at random. Virginia Page Fortna’s *Does Peacekeeping Work?* (2008) showed that the UN tends to go to **harder** cases, which makes simple comparisons understate its effect. Once she accounted for that, peace lasted substantially longer where peacekeepers were present.",
      {ex:"**Task:** suppose 40 civil wars ended in a peace agreement. In 20 the UN sent peacekeepers; in 20 it did not. In each group, war returned in 7 cases. A blog concludes: “Peacekeeping makes no difference.” Check it.\n1. First I compute the raw rates: 7 ÷ 20 = **35%** with peacekeepers, 7 ÷ 20 = **35%** without. On the surface, no difference.\n2. Next I ask how missions were **selected**, because Fortna showed the UN goes to harder cases. I split the wars by difficulty (for example, long wars with many deaths and no clear victor).\n• Hard cases: 14 with peacekeepers (6 relapses, **43%**); 6 without (4 relapses, **67%**).\n• Easier cases: 6 with peacekeepers (1 relapse, **17%**); 14 without (3 relapses, **21%**).\n3. Then I compare **within** each group. In hard cases, relapse is 24 points lower with peacekeepers; in easier cases, 4 points lower. In both, peacekeeping is associated with less relapse.\n4. Then I explain the paradox. Peacekeepers were sent mostly to hard cases, which relapse more often anyway. Mixing the groups hides the difference.\n5. Finally I state the limits. Forty cases are few; and difficulty may not be the only way missions are selected.\n**Result:** “Raw relapse rates are identical, but once wars are grouped by difficulty, peace held more often where peacekeepers were deployed. The raw figure reflects where the UN chose to go, not what it achieved.”\n**Common mistake:** treating the raw comparison as a test. Without accounting for selection, the comparison measures which cases missions were sent to.", label:"Example: why raw comparisons mislead (practice figures)"},
      {table:[
        ["Study","Finding"],
        ["Doyle & Sambanis (2000; *Making War and Building Peace*, 2006)","Multidimensional UN missions are associated with more successful peacebuilding"],
        ["Hultman, Kathman & Shannon (2013)","More UN troops and police are associated with fewer civilian deaths"],
        ["Hultman, Kathman & Shannon (2014)","More troops also reduce battlefield deaths during active fighting"],
        ["Walter, Howard & Fortna (2021)","A review: across many studies, peacekeeping reduces violence; the open questions are how, when and why"]
      ]},
      "Lise Morjé Howard (*Power in Peacekeeping*, 2019) asks how unarmed or lightly armed missions influence anyone. She identifies three kinds of power: **persuasion**, **inducement** and limited **coercion**, and argues that missions work best through the first two.",
      {key:"The research consensus is that peacekeeping, on average, reduces violence and helps peace last. Averages hide failures, and the evidence is strongest for keeping a peace, weaker for building a state."},
      "Caveats matter. Abuse by some peacekeepers and harm to host communities are documented (the primer covers Haiti). And critics argue that numbers capture deaths avoided, not whether people experience the peace as just."
    ]},
    {h:"The liberal peace and its critics", body:[
      "The [[liberal-peace|liberal peace]] is the bundle of goals most post-Cold War missions pursued: elections, market economies, human rights and the rule of law. Roland Paris’s *At War’s End* (2004) studied 14 major peacebuilding operations launched between 1989 and 1999. Paris argued that pushing democracy and markets **too fast** in fragile societies could reignite conflict, as elections did in Angola in 1992. His remedy was “Institutionalization Before Liberalization”: build effective institutions first.",
      "A wider critique followed. Oliver Richmond, Mark Duffield, David Chandler and others argued that the liberal peace was a top-down project of outsiders. Sometimes it was a form of control over the [[global-south|Global South]]. They also argued that it ignored local ideas of justice and authority (see {{liberal-peace-debate}}). Roger Mac Ginty described what actually emerges as [[hybrid-peace|hybrid peace]] (*Security Dialogue*, 2010). It is a mix of international models and local practices, institutions and power.",
      "Paris answered in “Saving Liberal Peacebuilding” (*Review of International Studies*, 2010). The critics, he argued, often attack a caricature and offer no clear alternative; the real choice is between better and worse liberal peacebuilding.",
      {terms:["peace-operation","multidimensional-peacekeeping","robust-peacekeeping","protection-of-civilians","transitional-administration","ddr","security-sector-reform","liberal-peace","hybrid-peace"]}
    ]},
    {h:"The local turn", body:[
      "The [[local-turn|local turn]] asks what peace looks like from villages and neighborhoods. {{severine-autesserre|Séverine Autesserre}}, in *The Trouble with the Congo* (2010), argued that international actors in the eastern Democratic Republic of the Congo treated violence as a national problem. In her account, they neglected local conflicts over land and power that kept it going. In *Peaceland* (2014), an ethnography of interveners themselves, she showed how everyday habits (short postings, reliance on outside expertise, distance from locals) undermine missions. *The Frontlines of Peace* (2021) collects examples of local peacebuilding.",
      "Mac Ginty’s *Everyday Peace* (2021) studies the small acts by which people avoid or reduce violence in divided societies. Examples are whom they greet, which routes they take and what they choose not to say.",
      {ex:"Bougainville, Papua New Guinea: after a war from 1988 to 1998, talks hosted by New Zealand (1997) were followed by an **unarmed** Truce Monitoring Group led by New Zealand and then a Peace Monitoring Group led by Australia, with Fijian and ni-Vanuatu personnel. The Bougainville Peace Agreement (2001) promised autonomy and a deferred referendum. In 2019 an overwhelming majority, about 98%, voted for independence. The result is not binding on its own: it needs ratification by Papua New Guinea’s national parliament. As of late October 2026 MPs were debating it but had not voted, and the two governments disagreed over the process, including the size of the majority required.", label:"A Pacific case"},
      "Critics of the local turn warn against romanticizing “the local”, which also has elites, armed men and exclusions. They also warn against using “local ownership” to shift responsibility and cost away from international actors."
    ]},
    {h:"Women, Peace and Security", body:[
      "[[unscr-1325|Resolution 1325]] (October 31, 2000) was the first Security Council resolution to link women’s experiences of conflict to international peace and security. The [[women-peace-and-security|Women, Peace and Security]] (WPS) agenda now rests on ten Security Council resolutions, from 1325 to 2493 (2019). They are organized around four pillars: **participation**, **protection**, **prevention**, and **relief and recovery**. Resolution 1820 (2008) recognized sexual violence as a tactic of war. More than 100 countries have adopted [[wps-national-action-plan|national action plans]].",
      "The evidence on participation is encouraging but still new. Jana Krause, Werner Krause and Piia Bränfors (*International Interactions*, 2018) found that agreements signed by women delegates were associated with more durable peace and better implementation. The link was strongest, they found, where women signatories had ties to women’s civil society groups. In 2014 Miriam Coronel-Ferrer, chief negotiator for the government of the Philippines, signed the Comprehensive Agreement on the Bangsamoro. She was one of the first women to sign a final peace agreement with a rebel group. Yet in 2023, according to the UN Secretary-General, women made up fewer than one in ten negotiators in peace processes.",
      "Critics, including feminist scholars such as Laura Shepherd, raise three concerns. First, the agenda can cast women mainly as victims or as naturally peaceful (an [[essentialism|essentialist]] view). Second, states can use it to make militaries look progressive without changing what they do. Third, national action plans often lack money. A parallel Youth, Peace and Security agenda began with resolution 2250 (2015).",
      {terms:["local-turn","everyday-peace","women-peace-and-security","unscr-1325","wps-national-action-plan"]}
    ]}
    ,{h:"Common misconceptions", body:[
      {list:[
        "**“Peacekeepers are soldiers sent to win wars.”** UN peacekeeping rests on consent, impartiality and limited force. Enforcement is a different tool, and it is authorized separately.",
        "**“Research shows peacekeeping fails.”** Raw comparisons mislead because missions go to harder cases; careful studies find that peacekeeping, on average, reduces violence.",
        "**“Critics of the liberal peace oppose democracy.”** Most dispute the speed, sequencing and ownership of liberal reforms, not democracy as such.",
        "**“WPS is only about protecting women.”** Participation and prevention are pillars too; the agenda treats women as actors in making peace."
      ]}
    ]}
   ],
   try:[
    {id:"e4u12-l3-x1", type:"sort", q:"Which generation of peace operation does each mission description fit best?", buckets:["Traditional","Multidimensional","Robust and protection","Transitional administration"], items:[
      {t:"Unarmed observers report violations along a ceasefire line agreed by two states.", b:0, why:"In traditional peacekeeping, observers watch a ceasefire, and the parties have agreed to it."},
      {t:"A mission helps run elections, train police and resettle refugees after a peace deal.", b:1, why:"The mission adds civilian tasks to the military ones, so it’s multidimensional."},
      {t:"A mission is authorized to use force to stop armed groups attacking camps for displaced people.", b:2, why:"The mission may use force to protect civilians and its mandate, so this is robust peacekeeping."},
      {t:"The UN holds executive and legislative authority over a territory until the territory can govern itself.", b:3, why:"The UN itself governs the territory, as it did in Kosovo and East Timor."},
      {t:"A brigade inside a mission is mandated to carry out offensive operations against named armed groups.", b:2, why:"MONUSCO’s Force Intervention Brigade (2013) had a mandate like this, and it’s at the robust end of the spectrum."}
    ]},
    {id:"e4u12-l3-x2", type:"mcq", q:"A student compares places with and without peacekeepers and finds that war resumed **more** often where peacekeepers were present. Why might that **not** show that peacekeeping fails?", options:[
      {t:"Peacekeepers tend to be sent to harder cases", ok:true, why:"If so, the comparison mixes two things: what peacekeepers achieve and how hard the case is. Fortna called attention to this selection problem. Once she accounted for it, peacekeeping was associated with longer-lasting peace."},
      {t:"Peacekeepers always arrive after the war has already ended", why:"Peacekeepers arrive at different times. The problem is that the cases aren’t chosen at random."},
      {t:"Data on war recurrence don’t exist", why:"Such data do exist, for example from the UCDP. The difficulty is to compare the cases fairly."},
      {t:"Peacekeeping can only be studied qualitatively", why:"There are statistical studies of many cases. They just have to deal with selection."}
    ]},
    {id:"e4u12-l3-x3", type:"number", q:"In a **practice** dataset of 40 ceasefires, 24 had peacekeepers and 16 did not. Peace lasted five years in 15 of the cases with peacekeepers and 6 of the cases without. By how many **percentage points** was the five-year survival rate higher with peacekeepers?", answer:25, tol:0.5, unit:"percentage points", why:"With peacekeepers, peace lasted in 15 ÷ 24 = 62.5% of cases, and without them in 6 ÷ 16 = 37.5%. The difference is 62.5 − 37.5 = 25 percentage points. (Before you read this as an effect, ask how the cases were selected.)", wrongs:[
      {v:9, tol:0, why:"You subtracted the raw counts (15 − 6). The two groups have different sizes, so you need to compare rates."},
      {v:52.5, tol:0.5, why:"You calculated the share of all 40 cases in which peace lasted (21 ÷ 40). The question asks for the difference between the groups."},
      {v:66.7, tol:0.5, why:"You calculated the relative difference: (62.5 − 37.5) ÷ 37.5. That gives you a percentage increase, not percentage points."}
    ], hint2:"Work out each group’s survival rate first, then subtract."},
    {id:"e4u12-l3-x4", type:"match", q:"Match each scholar to the argument.", pairs:[
      ["Roland Paris","Build institutions before rushing elections and markets","Paris called this Institutionalization Before Liberalization in *At War’s End* (2004)."],
      ["Roger Mac Ginty","What emerges after intervention is a mix of international and local practices","Mac Ginty wrote about hybrid peace in 2010, and later published *Everyday Peace* (2021)."],
      ["Séverine Autesserre","Interveners’ everyday habits and neglect of local conflicts undermine peace","Autesserre makes this argument in *The Trouble with the Congo* (2010) and *Peaceland* (2014)."],
      ["Lise Morjé Howard","Missions influence parties through persuasion, inducement and limited coercion","Howard describes these three kinds of influence in *Power in Peacekeeping* (2019)."],
      ["Virginia Page Fortna","Peace lasts longer with peacekeepers, once selection into harder cases is accounted for","Fortna reports this finding in *Does Peacekeeping Work?* (2008)."]
    ]},
    {id:"e4u12-l3-x5", type:"mcq", q:"Which statement best represents Roland Paris’s reply to critics of the liberal peace (2010)?", options:[
      {t:"Critics attack a caricature; liberal peacebuilding should be done better", ok:true, why:"Paris argued that critics often attack a caricature and offer no clear alternative. In “Saving Liberal Peacebuilding”, he wanted to reform it, not to give it up."},
      {t:"The liberal peace has failed and should be replaced by local customary rule", why:"Some critics come close to this view, but Paris rejected it."},
      {t:"Elections should always be held as soon as the fighting stops", why:"In his 2004 book, Paris argued the opposite: build institutions before you liberalize quickly."},
      {t:"Peacebuilding should be left to the great powers acting alone", why:"Paris’s argument doesn’t say anything like this."}
    ]},
    {id:"e4u12-l3-x6", type:"spot", q:"A briefing on Women, Peace and Security. Tap each claim that **is inaccurate**.", ask:"is inaccurate", parts:[
      {t:"Resolution 1325 was adopted in October 2000.", flag:false, why:"The resolution was adopted on October 31, 2000."},
      " ",
      {t:"The agenda rests on a single resolution that has never been updated.", flag:true, why:"There are ten WPS resolutions, from 1325 (2000) to 2493 (2019)."},
      " ",
      {t:"Its four pillars are participation, protection, prevention, and relief and recovery.", flag:false, why:"These are the four pillars of the agenda."},
      " ",
      {t:"Research proves that women are naturally more peaceful than men.", flag:true, why:"Research links women’s **participation**, especially with ties to civil society, to more durable agreements. It doesn’t say anything about women’s nature, and feminist critics reject this view as essentialist."},
      " ",
      {t:"More than 100 countries have adopted national action plans.", flag:false, why:"This was correct as of 2025."}
    ]},
    {id:"e4u12-l3-x7", type:"mcq", q:"A seminar paper praises “local ownership” of a peace process. Which point would a critic of the local turn most likely raise?", options:[
      {t:"“The local” also has its own elites and exclusions", ok:true, why:"Outsiders can also use local ownership to give up responsibility and save costs. These are the two main warnings against romanticizing the local."},
      {t:"Local actors never matter to peace", why:"Everyone in this debate agrees that local actors matter. They disagree about how."},
      {t:"Only quantitative studies can show whether local peace works", why:"The local turn relies heavily on ethnography and fieldwork, so quantitative studies aren’t the only way to learn about local peace."},
      {t:"Local peace makes international law and outside donors irrelevant", why:"The critics of the local turn don’t make this claim."}
    ]},
    {id:"e4u12-l3-x8", type:"explain", q:"A friend says: “War came back just as often where the UN sent peacekeepers as where it didn’t, so peacekeeping is useless.” Explain what is wrong with this reasoning, and what careful studies have found.", size:"3–5 sentences", hint:"Ask how the UN chooses where to send missions.", model:"The comparison ignores selection: peacekeepers are not sent at random. Fortna showed that the UN tends to go to harder cases, such as long, deadly wars with no clear winner, which relapse more often anyway. So equal relapse rates can hide a real effect. When you compare like with like, for example hard cases with hard cases, peace lasts longer where peacekeepers are present. A 2021 review by Walter, Howard and Fortna found that, on average, peacekeeping reduces violence. But averages hide failures, and the evidence is stronger for keeping a peace than for building a state.", points:["Names the selection problem: missions are not sent at random", "Says the UN tends to go to harder cases", "Explains comparing like with like, for example grouping wars by difficulty", "States that careful studies find peacekeeping, on average, reduces violence", "Adds a limit, such as failures hidden by averages or weaker evidence on state-building"]}
   ],
   apply:{
    intro:"Look at real peace operations and peace agreements. All sources are free.",
    tasks:[
     {t:"Read a mandate", how:[
       "Pick one current or recent UN mission and find its latest mandate resolution in the UN Digital Library or on the mission’s website.",
       "List its main tasks. Sort them by generation: traditional, multidimensional, robust or protection, administration.",
       "Note one task that looks hard to achieve with the resources described."
     ], write:"Mission and resolution… Tasks by generation… One hard task and why…"},
     {t:"Women in a peace agreement", how:[
       "Use the PA-X Peace Agreements Database (University of Edinburgh, free online) to find one agreement with provisions on women, girls or gender.",
       "Copy one provision and say which WPS pillar it fits."
     ], write:"Agreement and year… The provision… Which pillar… What it leaves out…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. Is the liberal peace worth saving?",
       "2. Can quantitative evidence tell us whether a peace is just?",
       "3. Has the WPS agenda changed what states do, or only what they say?"
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"Notes sorting one mission’s mandate by generation, one gender provision from a real peace agreement matched to a WPS pillar, and a seminar paragraph with a counter-argument."
   },
   read:[
    {book:"eir", where:"Chapter 11 “Protecting People” (Alex J. Bellamy)", note:"Read after this lesson: how civilian protection and R2P connect."},
    {book:"sipri26", where:"The summary of Chapter 4 “Peace processes and multilateral peace operations”", note:"The latest annual data on peace operations worldwide, UN and non-UN."},
    {book:"eirt", where:"Chapter 8 “Feminism”", note:"Background for the WPS debates."}
   ]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"e4u12-l4", title:"Weapons and arms control: from the NPT to autonomous weapons", minutes:65,
   hook:{q:"The NPT’s parties review the treaty every five years. By May 2026, how many review conferences in a row had ended without an agreed final document?", options:["None: they always agree","One","Two","Three"], answer:3, reveal:"**Three**: 2015, 2022 and 2026. The 2026 conference in New York was presided over by Vietnam’s ambassador Do Hung Viet. It ended on May 22 without a consensus document, after disputes that included the United States and Iran. The treaty remains in force with almost every state in the world as a party. But its parties increasingly disagree about how to carry it out. This lesson explains the nuclear regime, the ban treaty, conventional arms treaties, autonomous weapons talks and counter-terrorism, as of November 2026."},
   goals:[
     "Explain the NPT’s three pillars and the record of its review conferences, including 2026",
     "Describe the TPNW and the humanitarian initiative. Give the supporters’ and opponents’ arguments",
     "Explain key deterrence concepts. These are extended deterrence, the stability–instability paradox and the nuclear taboo",
     "Describe the main conventional arms treaties, including 2025 withdrawals",
     "Report the state of autonomous weapons talks as of November 2026 accurately",
     "Outline the UN counter-terrorism architecture and what research says about how terrorist groups end"
   ],
   learn:[
    {h:"The NPT as a regime", body:[
      {lead:"Why would almost every country in the world sign a treaty that lets five of them keep nuclear weapons?"},
      "The primer covered the basics of the [[non-proliferation-treaty|NPT]]: opened for signature in 1968, in force since 1970, extended indefinitely in 1995, recognizing five [[nuclear-weapon-state|nuclear-weapon states]] (see {{nuclear-weapons}}). The answer to the puzzle is the bargain behind it:",
      {fig:'<svg viewBox="0 0 340 330"><rect class="d-soft" x="10" y="10" width="320" height="40" rx="8" stroke-width="2"/><text x="170" y="35" text-anchor="middle">The NPT bargain: three pillars</text><rect class="d-rose" x="10" y="62" width="320" height="66" rx="8" stroke-width="2"/><text x="20" y="86">Non-proliferation (Arts I–III)</text><text class="s" x="20" y="106">no transfer or acquisition of weapons;</text><text class="s" x="20" y="120">IAEA safeguards on nuclear material</text><rect class="d-gold" x="10" y="140" width="320" height="66" rx="8" stroke-width="2"/><text x="20" y="164">Disarmament (Art. VI)</text><text class="s" x="20" y="184">negotiate in good faith to end the arms</text><text class="s" x="20" y="198">race and toward disarmament</text><rect class="d-sage" x="10" y="218" width="320" height="66" rx="8" stroke-width="2"/><text x="20" y="242">Peaceful uses (Art. IV)</text><text class="s" x="20" y="262">the right to nuclear energy,</text><text class="s" x="20" y="276">with help to share technology</text><text class="s" x="170" y="304" text-anchor="middle">Review every five years (Art. VIII)</text><text class="s" x="170" y="320" text-anchor="middle">Withdrawal: 3 months’ notice (Art. X)</text></svg>', alt:"A heading, the NPT bargain: three pillars, above three bands. Non-proliferation (Articles I to III): no transfer or acquisition of weapons, IAEA safeguards on nuclear material. Disarmament (Article VI): negotiate in good faith to end the arms race and toward disarmament. Peaceful uses (Article IV): the right to nuclear energy, with help to share technology. A note below: review every five years (Article VIII); withdrawal on three months’ notice (Article X).", cap:"The NPT bargain. Disputes usually arise when one group says another isn’t keeping its side."},
      "Non-nuclear-weapon states accept International Atomic Energy Agency (IAEA) **safeguards** (inspections), and many have accepted the stricter Additional Protocol (1997). Four states with nuclear weapons are outside. India, Israel (which neither confirms nor denies its arsenal) and Pakistan never joined. North Korea announced its withdrawal in 2003, a status some states parties dispute."
    ]},
    {h:"Review conferences: fragile consensus", body:[
      "Each [[npt-review-conference|review conference]] tries to agree, by consensus, a final document assessing the treaty and setting goals:",
      {table:[
        ["Year","Outcome"],
        ["1995","Indefinite extension, with a resolution calling for a Middle East zone free of weapons of mass destruction"],
        ["2000","Final document with “13 practical steps” toward disarmament"],
        ["2005","No agreed final document"],
        ["2010","Action plan of 64 actions"],
        ["2015","No agreed document; a dispute over the Middle East zone"],
        ["2022","No agreed document; Russia objected to language on the Zaporizhzhia nuclear plant in Ukraine"],
        ["2026","No agreed document (May 22). The main dispute was between the United States and Iran over language on Iran. Russia again objected to text on Zaporizhzhia"]
      ]},
      "Delegates and analysts read the 2026 result differently. Some stressed that states still reaffirmed the treaty’s importance. Others warned of an erosion of trust as New START, the last treaty limiting US and Russian strategic forces, expired in February 2026 without a successor. The next review conference is planned for 2031.",
      {terms:["nuclear-weapon-state","npt-review-conference"]}
    ]},
    {h:"The ban treaty and the humanitarian initiative", body:[
      "Frustrated by slow disarmament, a group of states and NGOs reframed nuclear weapons around their **humanitarian consequences**. The [[humanitarian-initiative|humanitarian initiative]] held conferences in Oslo (2013), Nayarit, Mexico (2014) and Vienna (2014). It led to the [[tpnw|Treaty on the Prohibition of Nuclear Weapons]] (TPNW), adopted on July 7, 2017, by 122 votes and in force since January 22, 2021. It bans developing, possessing, using or threatening to use nuclear weapons. The International Campaign to Abolish Nuclear Weapons (ICAN) won the 2017 Nobel Peace Prize. Nihon Hidankyo, the Japanese organization of atomic bomb survivors (*hibakusha*), won it in 2024.",
      {table:[
        ["","Supporters argue","Opponents argue"],
        ["Who","More than 70 states parties by 2026, many from Latin America, Africa, Southeast Asia and the Pacific","All nine nuclear-armed states and most of their allies, including NATO members, Japan, South Korea and Australia"],
        ["Claim","It fulfills Article VI of the NPT and stigmatizes the weapons","It ignores the security environment, lacks verification and may weaken the NPT"]
      ]},
      "Japan’s government says it shares the goal of a world without nuclear weapons. But it says joining is not realistic while it relies on US [[extended-deterrence|extended deterrence]]. It has not attended TPNW meetings as an observer, which survivors’ groups have criticized. The TPNW’s first review conference met in New York from November 30 to December 4, 2026. It adopted a political declaration and set up a voluntary fund to help people harmed by nuclear testing.",
      {ex:"**Task:** write a seminar paragraph on whether the [[tpnw|TPNW]] strengthens or weakens the NPT, without taking a side until the end.\n1. First I state the **question precisely**, because “is the TPNW good?” is too vague. The question is its effect on the NPT regime.\n2. Next I set out the **supporters’ argument and evidence**. They argue that it gives legal form to the NPT’s Article VI disarmament promise, and that stigma has worked before: the mine and cluster munition bans changed behavior even among some non-parties. Evidence: entry into force in 2021 and more than 70 states parties by 2026.\n3. Then the **opponents’ argument and evidence**. All nine nuclear-armed states and most of their allies reject it. They argue that it ignores security threats, lacks verification and could create a rival forum that divides NPT members. Japan’s government says joining is not realistic while it relies on US extended deterrence.\n4. Then I look for **common ground and testable claims**. Both sides say they support the NPT. One test: have NPT review conferences become harder since 2017? They failed in 2022 and 2026, but the stated disputes were about Ukraine and Iran, not the TPNW.\n5. Finally I add my judgment, separately.\n**Result:** “Supporters argue that the TPNW fulfills Article VI; opponents, including all nuclear-armed states, argue that it undermines the NPT. The recent review conferences failed over other disputes, so evidence that the ban treaty has damaged the NPT is so far weak, though its effect on nuclear-armed states’ behavior is also unproven.”\n**Common mistake:** counting states as evidence. That 122 states adopted the treaty shows support, not effects.", label:"Example: a balanced paragraph on the ban treaty"}
    ]},
    {h:"Deterrence debates", body:[
      "Unit 1 introduced Brodie and Schelling, and Unit 2 the Waltz–Sagan debate. Graduate seminars add four concepts:",
      {list:[
        "**The nuclear revolution.** Robert Jervis (*The Meaning of the Nuclear Revolution*, 1989) argued that mutual vulnerability makes victory in a great-power war meaningless. That, in his view, changes how states compete.",
        "**[[extended-deterrence|Extended deterrence]].** A nuclear power threatens retaliation on behalf of allies, the “nuclear umbrella” over Japan, South Korea, Australia and NATO. It needs **assurance** as well: allies must believe the promise (Unit 4 described the fears of abandonment and entrapment).",
        "**The [[stability-instability-paradox|stability–instability paradox]].** Glenn Snyder (1965) argued that stability at the nuclear level can make lower-level violence more likely, because each side expects the other not to escalate. Scholars often apply it to India and Pakistan, for example the Kargil conflict of 1999.",
        "**The [[nuclear-taboo|nuclear taboo]].** Nina Tannenwald (*International Organization*, 1999; book 2007) argued that non-use since 1945 rests partly on a growing norm against use as well as on deterrence."
      ]},
      "Skeptics question how much credit deterrence deserves. Benoît Pelopidas (2017) argued that some crises, such as Cuba in 1962, were survived partly by **luck**, which people underrate afterwards. Supporters of deterrence answer that great powers have not fought each other directly since 1945. Seminars weigh these claims; neither side can test what would have happened otherwise.",
      {ex:"**Task:** does the Kargil conflict of 1999 support Snyder’s [[stability-instability-paradox|stability–instability paradox]]?\n1. First I state what the theory predicts, because a test needs a clear expectation. Mutual nuclear deterrence should make all-out war unlikely, and so make limited violence **more** tempting.\n2. Next I check the **conditions**. Did both sides have nuclear weapons? India and Pakistan both carried out nuclear tests in May 1998, a year before Kargil. Yes.\n3. Then I check the **behavior**. From May to July 1999 fighters from the Pakistani side occupied positions on the Indian side of the Line of Control near Kargil. Pakistan first called them Kashmiri militants; India said, and later evidence showed, that Pakistani army regulars were among them. India fought to retake them but did not cross the Line of Control. The fighting stayed limited. This fits both parts of the prediction.\n4. Then I look for **rival explanations**. Did the planners count on the nuclear shield, or did they misjudge India’s response for other reasons? Did India’s restraint come from fear of escalation, from diplomacy (including US pressure on Pakistan to withdraw), or from wanting to be seen as being in the right? Each needs evidence from memoirs, archives or interviews.\n5. Finally I state how far one case can go.\n**Result:** “Kargil fits the stability–instability paradox: it was the first armed conflict between India and Pakistan after both tested nuclear weapons, and it stayed limited. But the case alone cannot show that nuclear weapons caused the limited war rather than local military planning or diplomatic pressure; that requires process tracing.”\n**Common mistake:** treating fit as proof. A case that matches a prediction supports a theory only when you have also looked for, and weighed, the rival explanations.", label:"Example: testing the stability–instability paradox on Kargil"},
      {terms:["humanitarian-initiative","tpnw","extended-deterrence","stability-instability-paradox","nuclear-taboo"]}
    ]},
    {h:"Conventional weapons: mines, cluster munitions and the arms trade", body:[
      "Most people killed in wars are killed by conventional weapons. Four treaties matter most:",
      {table:[
        ["Treaty","What it does","Note"],
        ["Convention on Certain Conventional Weapons (CCW, 1980)","Framework with protocols on specific weapons, such as blinding lasers","Forum for the autonomous weapons talks"],
        ["Mine Ban Convention (Ottawa, 1997)","Bans anti-personnel landmines","Estonia, Latvia and Lithuania left in December 2025, and Finland and Poland in early 2026, citing the threat from Russia. Ukraine said in 2025 it would suspend the treaty; the other parties rejected this, as the treaty has no suspension clause"],
        ["Convention on Cluster Munitions (2008)","Bans cluster munitions","Lithuania withdrew in 2025"],
        ["[[arms-trade-treaty|Arms Trade Treaty]] (ATT; adopted 2013, in force 2014)","Bans transfers that would be used for genocide or war crimes, and requires exporters to assess risks","More than 110 states parties; the US signed in 2013 but said in 2019 it would not ratify; China joined in 2020"]
      ]},
      "For [[small-arms-light-weapons|small arms and light weapons]], the main instrument is a politically binding UN Programme of Action (2001). The debates mirror the nuclear ones. **Humanitarian disarmament** campaigners stress civilian harm, while some governments argue that the weapons they keep are needed for defense."
    ]},
    {h:"Autonomous weapons, as of November 2026", body:[
      "[[lethal-autonomous-weapons|Lethal autonomous weapons systems]] (LAWS) are weapons that, once activated, select and engage targets without further human intervention. Talks have been held under the CCW since 2014, and a Group of Governmental Experts (GGE) since 2017, which agreed eleven guiding principles in 2019. In 2023 the UN Secretary-General and the International Committee of the Red Cross jointly called for a legally binding instrument by 2026.",
      "On September 5, 2026, the GGE adopted by consensus a report on elements of a possible instrument, “without prejudging its nature”. It uses a **two-tier approach**: prohibit some systems and regulate the rest. It speaks of “context-appropriate human judgment and control”, wording chosen instead of the campaigners’ phrase [[meaningful-human-control|meaningful human control]]. The report went to the CCW’s Seventh Review Conference in Geneva in November 2026.",
      "Positions differ. The ICRC, the Stop Killer Robots campaign and many states want a binding treaty. Some major military powers have argued that existing [[international-humanitarian-law|international humanitarian law]] is sufficient or have preferred non-binding measures. The Review Conference did not agree to negotiate a binding treaty, because the United States and Russia opposed it. Instead it gave the GGE a two-year mandate (2027–2028) to develop an instrument, and left open whether that instrument will be binding."
    ]},
    {h:"Terrorism and counter-terrorism, in brief", body:[
      "The primer explained why [[terrorism]] lacks an agreed definition (see {{terrorism-ir}}). [[counter-terrorism|Counter-terrorism]] at the UN has three layers. The first is Security Council sanctions on named groups and individuals (the regime begun by resolution 1267 in 1999). The second is binding duties on all states after 9/11 (resolution 1373, 2001). The third is the General Assembly’s Global Counter-Terrorism Strategy (2006), whose four pillars include respect for human rights. From 2015 the UN added [[preventing-violent-extremism|preventing violent extremism]], which addresses conditions that drive recruitment.",
      "Research gives policymakers uncomfortable findings. A RAND study by Seth Jones and Martin Libicki (*How Terrorist Groups End*, 2008) covered 648 groups from 1968 to 2006. It found that most ended by joining politics or through policing and intelligence. Military force, it found, ended relatively few. Audrey Kurth Cronin (*How Terrorism Ends*, 2009) identified several paths to an end, from decapitation to negotiation to the group’s own failure. UN human rights experts have repeatedly warned that broad counter-terrorism laws can be used against journalists and peaceful opponents.",
      {terms:["arms-trade-treaty","small-arms-light-weapons","lethal-autonomous-weapons","meaningful-human-control","counter-terrorism","preventing-violent-extremism"]}
    ]}
    ,{h:"Common misconceptions", body:[
      {list:[
        "**“The NPT bans nuclear weapons.”** It bans their spread to more states and commits the five nuclear-weapon states to negotiate on disarmament. The TPNW is the treaty that bans them outright, for its parties.",
        "**“A failed review conference ends the treaty.”** The NPT stays in force; a review conference only tries to agree a final document.",
        "**“Arms control means disarmament.”** Arms control limits, verifies or stabilizes weapons between rivals; disarmament seeks to reduce or eliminate them.",
        "**“Autonomous weapons are already banned.”** As of November 2026 no treaty bans them; talks continue under the CCW."
      ]}
    ]}
   ],
   try:[
    {id:"e4u12-l4-x1", type:"sort", q:"Which NPT pillar does each issue mainly concern?", buckets:["Non-proliferation","Disarmament","Peaceful uses"], items:[
      {t:"IAEA inspectors verify that a reactor’s fuel is not diverted to weapons.", b:0, why:"IAEA safeguards are there to stop the spread of nuclear weapons (Article III)."},
      {t:"Non-nuclear states complain that the five nuclear-weapon states are not reducing their arsenals.", b:1, why:"In Article VI, the nuclear-weapon states promised to work toward disarmament in return."},
      {t:"A developing country seeks help to build its first nuclear power plant.", b:2, why:"Article IV gives states the right to peaceful nuclear energy."},
      {t:"States debate how to respond to a party that announces its withdrawal.", b:0, why:"The great fear about non-proliferation is that a state leaves the treaty to build weapons. Article X sets the rules for withdrawal."},
      {t:"A conference calls for a test ban and cuts in deployed warheads.", b:1, why:"A test ban and fewer warheads would both be steps toward disarmament."}
    ]},
    {id:"e4u12-l4-x2", type:"order", q:"Put these NPT milestones in chronological order.", items:[
      {t:"The treaty opens for signature.", why:"States could sign the treaty from 1968."},
      {t:"The treaty enters into force.", why:"The treaty has been in force since 1970."},
      {t:"The parties extend the treaty indefinitely.", why:"The parties decided this in 1995."},
      {t:"A review conference agrees an action plan of 64 actions.", why:"This conference took place in 2010."},
      {t:"A review conference fails over language on the Zaporizhzhia plant.", why:"This conference took place in 2022."},
      {t:"A review conference presided over by Vietnam ends without a final document.", why:"This conference ended in May 2026."}
    ]},
    {id:"e4u12-l4-x3", type:"match", q:"Match each deterrence concept to its meaning.", pairs:[
      ["Extended deterrence","A nuclear power threatens retaliation on behalf of its allies","People often call this the “nuclear umbrella”."],
      ["Stability–instability paradox","Nuclear stability can make lower-level conflict more likely","Snyder described the paradox in 1965, and scholars often apply it to South Asia."],
      ["Nuclear taboo","A norm against use helps explain non-use since 1945","Tannenwald developed this idea in works from 1999 and 2007."],
      ["Nuclear revolution","Mutual vulnerability makes great-power victory meaningless","Jervis made this argument in 1989."],
      ["Assurance","Convincing allies that a protector’s promise is credible","Extended deterrence needs this, too: the enemy has to believe the threat, and the allies have to believe the promise."]
    ]},
    {id:"e4u12-l4-x4", type:"mcq", q:"Which statement about the TPNW is accurate as of December 2026?", options:[
      {t:"It has been in force since 2021, but no nuclear-armed state has joined it", ok:true, why:"The treaty entered into force on January 22, 2021. All nine nuclear-armed states and most of their allies remain outside."},
      {t:"It replaced the NPT in 2021", why:"The NPT is still in force. Supporters of the TPNW say that the two treaties are complementary, and opponents say that the ban may weaken the NPT."},
      {t:"Japan joined it in 2024 after Nihon Hidankyo won the Nobel Prize", why:"Japan hasn’t joined the treaty. Its government says that it relies on US extended deterrence."},
      {t:"It was adopted unanimously by the UN General Assembly", why:"A UN negotiating conference adopted the treaty in 2017 by 122 votes, and many states didn’t take part."}
    ]},
    {id:"e4u12-l4-x5", type:"spot", q:"A practice news summary of the autonomous weapons talks. Tap each claim that **is inaccurate**.", ask:"is inaccurate", parts:[
      {t:"In September 2026 the CCW’s expert group adopted a report by consensus.", flag:false, why:"The group did this on September 5, 2026."},
      " ",
      {t:"The report is a binding treaty that bans all autonomous weapons.", flag:true, why:"The report sets out elements of a possible instrument “without prejudging its nature”. It has a two-tier approach of prohibitions and regulations."},
      " ",
      {t:"It went to the CCW Review Conference in Geneva in November 2026.", flag:false, why:"The Review Conference met on November 16–20, 2026."},
      " ",
      {t:"The report adopts the phrase “meaningful human control”.", flag:true, why:"The report speaks of “context-appropriate human judgment and control” instead."},
      " ",
      {t:"States differ on whether a binding instrument is needed.", flag:false, why:"The sentence is accurate, and it sums up the disagreement in a neutral way."}
    ]},
    {id:"e4u12-l4-x6", type:"mcq", q:"Several states left the Mine Ban Convention in 2025–26. Which description is the most accurate and neutral?", options:[
      {t:"Five states withdrew, citing a threat from Russia; ban supporters objected", ok:true, why:"Estonia, Latvia, Lithuania, Finland and Poland withdrew. The description says who acted, attributes their reasons to them and mentions the criticism, without taking a side."},
      {t:"The treaty collapsed and no longer exists", why:"About 160 states are still parties to the treaty."},
      {t:"These states were forced out by the other parties after breaking the treaty", why:"The states decided to withdraw themselves, under the treaty’s six-month rule."},
      {t:"The withdrawals prove that humanitarian disarmament has failed", why:"This sentence presents an opinion as fact. In a neutral summary, you’d say whose view it is."}
    ]},
    {id:"e4u12-l4-x7", type:"mcq", q:"According to the RAND study *How Terrorist Groups End* (2008), how did most of the groups it studied end?", options:[
      {t:"Mostly through politics or policing", ok:true, why:"Most groups ended because they joined the political process, or because of policing and intelligence. Military force ended relatively few, and this finding challenged the “war on terror” framing."},
      {t:"Mostly by military defeat by armed forces", why:"Of the main ways that the study identified, military defeat was the least common."},
      {t:"Mostly by winning their goals", why:"The study found that few groups achieved victory."},
      {t:"They never end", why:"The study shows that groups do end, in several ways."}
    ]},
    {id:"e4u12-l4-x8", type:"explain", q:"Explain the bargain behind the NPT, and how the TPNW differs from it. Then explain why Japan’s government, which says it shares the goal of a world without nuclear weapons, has not joined the TPNW.", size:"3–5 sentences", hint:"The NPT has three pillars. Which one did the ban treaty’s supporters feel was moving too slowly?", model:"The NPT is a bargain: non-nuclear-weapon states promise not to acquire nuclear weapons and accept IAEA inspections; in return, the parties, above all the five nuclear-weapon states, commit to negotiate in good faith on disarmament (Article VI), and all parties keep the right to peaceful nuclear energy. So it limits the spread of the weapons but does not ban them. The TPNW, in force since 2021, bans developing, possessing, using or threatening to use them, for its parties. Japan’s government says that joining is not realistic while it relies on US extended deterrence, the “nuclear umbrella”.", points:["Explains the NPT bargain: no new weapons and inspections, in return for disarmament talks and peaceful uses", "Says the NPT limits spread but does not ban nuclear weapons", "Says the TPNW bans them outright for its parties", "Attributes Japan’s reason to its government: reliance on US extended deterrence"]}
   ],
   apply:{
    intro:"Work with primary documents on arms control. Everything is free online.",
    tasks:[
     {t:"Read the treaty itself", how:[
       "Open the text of the NPT (UNODA’s treaty database or the IAEA’s INFCIRC/140) and read Articles I, II, IV, VI and X.",
       "Write one sentence summarizing each, in your own words.",
       "Note which article the 2026 review conference disputes involved."
     ], write:"Art. I… Art. II… Art. IV… Art. VI… Art. X… Which articles the 2026 disputes touched…"},
     {t:"Two positions on the ban treaty", how:[
       "Find one statement by a TPNW state party and one by a government that has not joined (for example in UN General Assembly First Committee records).",
       "List each side’s two strongest arguments without judging them."
     ], write:"State party’s arguments… Non-party’s arguments… What each side would say to the other…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. Does the TPNW strengthen or weaken the NPT?",
       "2. How much credit does deterrence deserve for non-use since 1945?",
       "3. Is “human control” a workable legal standard for autonomous weapons?"
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"Plain-language summaries of five NPT articles, two attributed positions on the ban treaty, and a seminar paragraph with a counter-argument."
   },
   read:[
    {book:"sipri26", where:"Chapter 8 “World nuclear forces” (free download) and the summary of Chapter 10 “Nuclear disarmament, arms control, non-proliferation and security”", note:"The standard figures on nuclear arsenals, and the year’s arms control developments."},
    {book:"sipri26", where:"The summaries of Chapter 13 “Conventional arms control and the regulation of inhumane weapons” and Chapter 14 “Artificial intelligence and international peace and security”", note:"For the conventional weapons and autonomous weapons sections."},
    {book:"eir", where:"Chapter 14 “Transnational Terrorism” (Katherine Brown)", note:"Read after this lesson for how terrorist groups organize and are countered."}
   ]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"e4u12-l5", title:"Asia-Pacific security architecture", minutes:65,
   hook:{q:"In 1954 the United States and seven other states created a NATO-like collective defense organization for Southeast Asia, SEATO. What became of it?", options:["It still exists and has grown","It was dissolved in 1977","It merged into ASEAN in 1967","It became the Quad"], answer:1, reveal:"**It was dissolved in 1977.** Only two of its members, Thailand and the Philippines, were in Southeast Asia, and it never acquired NATO’s integrated command. Asia’s security order grew instead from bilateral alliances and, later, ASEAN-centered forums. Scholars have long asked why there is no “Asian NATO”. This lesson maps the architecture and then describes three flashpoints neutrally, as of November 2026."},
   goals:[
     "Describe the layers of Asia-Pacific security architecture. Explain why the word “architecture” is debated as a metaphor",
     "Explain the hub-and-spoke alliance system and the main explanations for it",
     "Describe the ASEAN-centered forums (ARF, EAS, ADMM-Plus) and the debate about their effectiveness",
     "Describe the Quad and AUKUS and the main positions on them",
     "Describe the Korean Peninsula, cross-Strait relations and the South China Sea neutrally. Attribute each position, as of November 2026",
     "Analyze the architecture through several theoretical lenses"
   ],
   learn:[
    {h:"An architecture with many layers", body:[
      {lead:"Europe’s security order has a few big buildings: NATO, the EU, the OSCE. Asia’s looks more like a crowded neighborhood of houses, bridges and footpaths."},
      "Scholars and diplomats call the whole arrangement the regional **security architecture**. The metaphor is debated: some say an architecture needs a plan, while Asia’s grew piece by piece. Even the region’s name is political. “Asia-Pacific” and “Indo-Pacific” (see [[free-and-open-indo-pacific]]) draw different maps and are favored by different governments.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-rose" x="10" y="10" width="320" height="62" rx="8" stroke-width="2"/><text x="20" y="34">Bilateral alliances</text><text class="s" x="20" y="54">US hub and spokes (1951–53); China–DPRK (1961);</text><text class="s" x="20" y="68">Russia–DPRK (2024)</text><rect class="d-gold" x="10" y="82" width="320" height="62" rx="8" stroke-width="2"/><text x="20" y="106">Minilaterals</text><text class="s" x="20" y="126">Quad; AUKUS; US–Japan–South Korea;</text><text class="s" x="20" y="140">US–Japan–Philippines</text><rect class="d-sage" x="10" y="154" width="320" height="62" rx="8" stroke-width="2"/><text x="20" y="178">ASEAN-centered forums</text><text class="s" x="20" y="198">ARF (1994); East Asia Summit (2005);</text><text class="s" x="20" y="212">ADMM-Plus (2010)</text><rect class="d-lup" x="10" y="226" width="320" height="62" rx="8" stroke-width="2"/><text x="20" y="250">Track 1.5 and 2 dialogues</text><text class="s" x="20" y="270">Shangri-La Dialogue (2002); think-tank</text><text class="s" x="20" y="284">networks</text></svg>', alt:"Four stacked layers. Bilateral alliances: the US hub and spokes from 1951 to 1953, China and North Korea from 1961, Russia and North Korea from 2024. Minilaterals: the Quad, AUKUS, US–Japan–South Korea, US–Japan–Philippines. ASEAN-centered forums: the ARF from 1994, the East Asia Summit from 2005, ADMM-Plus from 2010. Track 1.5 and Track 2 dialogues: the Shangri-La Dialogue from 2002 and think-tank networks.", cap:"The layers overlap: many states belong to several at once."},
      "The bottom layer needs a word of explanation. Official talks between governments are called “Track 1”. “Track 2” dialogues bring together scholars, think tanks and former officials, and “Track 1.5” meetings mix serving officials, speaking informally, with these experts."
    ]},
    {h:"Hub and spoke: alliances", body:[
      "After 1945 the United States built separate treaties with Asian partners: the [[hub-and-spoke|hub-and-spoke]] system. The partners were the Philippines (August 1951), Australia and New Zealand (ANZUS, September 1951), Japan (September 1951, revised 1960; see {{us-japan-alliance}}) and South Korea (1953). Thailand was linked through the Manila Pact (1954). This was part of the [[san-francisco-system|San Francisco system]] Unit 1 described.",
      "Why bilateral instead of a NATO? Christopher Hemmer and Peter Katzenstein (“Why Is There No NATO in Asia?”, *International Organization*, 2002) pointed to identity. In their account, US policymakers saw European allies as fellow members of one community and Asian ones as different. Victor Cha (“Powerplay”, *International Security*, 2009–10; book 2016) argued that separate treaties gave Washington **control**. In his view, they let it restrain allies, such as South Korea’s and Taiwan’s leaders, from dragging it into wars.",
      "Other alignments exist. China and North Korea signed a treaty of friendship in 1961. Russia and North Korea signed a treaty with a mutual assistance clause in June 2024. Since the 2010s, US allies have also built ties with each other. The result is a “latticework” of trilateral meetings and defense agreements, such as Japan’s reciprocal access agreements with Australia and the Philippines. Many Southeast Asian states practice [[strategic-hedging|hedging]] instead of choosing sides."
    ]},
    {h:"ASEAN-centered multilateralism", body:[
      "ASEAN has convened the region’s inclusive forums and placed itself at the center. This idea is called [[asean-centrality|ASEAN centrality]] (Unit 9 discusses it):",
      {table:[
        ["Forum","Since","Members and purpose"],
        ["[[asean-regional-forum|ASEAN Regional Forum]] (ARF)","1994","27 participants; confidence-building, then preventive diplomacy"],
        ["[[east-asia-summit|East Asia Summit]] (EAS)","2005","ASEAN plus eight partners (the US and Russia joined in 2011); a leaders’ forum"],
        ["[[admm-plus|ADMM-Plus]]","2010","ASEAN defense ministers plus the same eight. They work together in practical ways, such as disaster relief and maritime security"]
      ]},
      "Do they work? David Martin Jones and Michael L. R. Smith (“Making Process, Not Progress”, *International Security*, 2007) argued that ASEAN-led forums produce talk, not results. Defenders reply that their aim is socialization, not enforcement. Alastair Iain Johnston (*Social States*, 2008) found that participation in the ARF and similar bodies changed how Chinese officials thought about multilateral security in the 1990s. Amitav Acharya, writing on the [[asean-way|ASEAN way]], argued that norms of consultation have helped keep the peace among ASEAN members themselves."
    ]},
    {h:"Minilaterals: the Quad and AUKUS", body:[
      "Unit 13 discusses [[minilateralism]] in general ({{clubs-and-minilateralism}}). This means cooperation in small groups of states. Two groupings dominate security debates:",
      {list:[
        "The [[quad|Quad]] (Australia, India, Japan, the United States) began as a core group coordinating relief after the 2004 Indian Ocean tsunami. It met in 2007, stopped meeting, was revived in 2017 and held its first leaders’ summit in 2021. Its stated agenda covers health, technology, infrastructure and maritime awareness. It is not an alliance.",
        "[[aukus|AUKUS]] (Australia, the United Kingdom, the United States) was announced on September 15, 2021. Its first pillar aims to give Australia nuclear-powered (not nuclear-armed) submarines, starting with US Virginia-class boats from the early 2030s. Its second pillar aims to develop advanced technologies. A Pentagon review completed in December 2025 said it had “identified opportunities to put AUKUS on the strongest possible footing”."
      ]},
      "Members describe both as supporting a stable, rules-based region. China’s government has criticized them as exclusive blocs reflecting a “Cold War mentality”, and called AUKUS a proliferation risk. In 2021 the governments of Indonesia and Malaysia expressed concern about an arms race. Supporters answer that the submarines will carry no nuclear weapons and that arrangements with the IAEA will cover the fuel.",
      {terms:["hub-and-spoke","asean-regional-forum","east-asia-summit","admm-plus","quad","aukus"]}
    ]},
    {h:"The Korean Peninsula, as of November 2026", body:[
      "The Korean War ended in the [[korean-armistice|Armistice Agreement]] of July 27, 1953. It was signed by the commanders of the UN Command, the Korean People’s Army and the Chinese People’s Volunteers. South Korea did not sign. There is still no peace treaty.",
      "North Korea conducted six nuclear tests between 2006 and 2017 and is subject to UN Security Council sanctions. The [[six-party-talks|Six-Party Talks]] (2003–2009) and the US–North Korea summits in Singapore (2018) and Hanoi (2019) produced statements but no lasting agreement. In 2024 a Russian veto ended the mandate of the UN panel of experts that monitored sanctions.",
      {table:[
        ["Government","Stated position (as of November 2026)"],
        ["North Korea","Says its nuclear weapons deter US hostility and are not negotiable. Since late 2023 it describes the two Koreas as two separate, hostile states. It has rejected Seoul’s offers of talks"],
        ["South Korea","President Lee Jae-myung (in office since June 2025) seeks to reduce military tensions and restore dialogue. In October 2026 he urged the North to resume talks, while pledging to strengthen defenses"],
        ["United States, Japan","State that their goal is the complete denuclearization of North Korea; Japan also stresses the abduction issue"],
        ["China","Calls for dialogue and stability, opposes war and chaos on the peninsula, and has argued that sanctions alone cannot solve the issue"]
      ]}
    ]},
    {h:"Cross-Strait relations, as of November 2026", body:[
      "In 1949 the government of the Republic of China (ROC) retreated to Taiwan after losing the civil war to the Communist Party. That year the Communist Party founded the People’s Republic of China (PRC). In 1971 UN General Assembly resolution 2758 recognized the PRC’s representatives as “the only legitimate representatives of China” at the UN. The resolution’s meaning for Taiwan is itself disputed. The PRC says it settled the question. Taiwan’s government and some others say it did not address Taiwan’s status.",
      {table:[
        ["Actor","Stated position"],
        ["PRC","Taiwan is part of China (the [[one-china-principle|one-China principle]]). It seeks peaceful reunification but has not renounced force (Anti-Secession Law, 2005)"],
        ["Taiwan (ROC)","President Lai Ching-te (since May 2024) says the ROC is sovereign and not subordinate to the PRC. He says Taiwan’s future must be decided by its people. Taiwan’s main political parties differ, for example over the “1992 Consensus”"],
        ["United States","A [[one-china-policy|one China policy]]. It recognizes the PRC and “acknowledges” its position. It keeps unofficial ties with Taiwan under the Taiwan Relations Act (1979). It opposes unilateral changes to the status quo"],
        ["Japan","In the 1972 Joint Communiqué, “fully understands and respects” the PRC’s position; keeps non-governmental working relations with Taiwan"]
      ]},
      "As of mid-2026, 12 states recognized the ROC diplomatically, according to Reuters. Note the vocabulary. “Reunification”, “unification”, “status quo” and “independence” each carry a position, so attribute them."
    ]},
    {h:"The South China Sea, as of November 2026", body:[
      "Six governments make overlapping claims to islands, reefs and waters. They are the PRC and Taiwan, Vietnam, the Philippines, Malaysia and Brunei. The PRC and Taiwan both claim on the basis of a dashed line first drawn in the 1940s, often called the [[nine-dash-line|nine-dash line]]. Indonesia does not claim any features but objects to the line where it overlaps its exclusive economic zone.",
      "In 2016 an arbitral tribunal in a case brought by the Philippines ruled that China had no legal basis to claim historic rights to resources within the line. The Philippines’ government calls the award final and binding. China’s government did not take part, and rejects it as null and void (Unit 10 covers the law of the sea and the award: {{south-china-sea-arbitration}}). Much of the friction since has been [[grey-zone|gray-zone]] activity, below the threshold of armed conflict. It involves coast guard and maritime militia vessels, water cannon and blockades, with each side accusing the other.",
      "ASEAN and China signed a non-binding Declaration on the Conduct of Parties in 2002 and have negotiated a binding [[code-of-conduct-scs|code of conduct]] for years. The Philippines, chairing ASEAN in 2026, aimed to conclude it that year. As of early November 2026 it had not been concluded. ASEAN leaders had renewed calls for self-restraint in May. Officials hoped to finalize the code at the ASEAN meetings in Manila in mid-November. They did not. On November 15 the Philippine foreign minister said there was “no conclusion yet”. About 80% of a draft was tentatively agreed, Al Jazeera reported, but key issues were still open, including whether the code would be legally binding. No new deadline was set (Al Jazeera, November 16, 2026).",
      {tip:"For any of these three issues, write: “X’s government states that…”, give the date, and use both or all names on first mention."},
      {ex:"**Task:** a draft says: “Taiwan’s pro-independence president provokes Beijing, while China threatens to invade.” Rewrite it for a seminar paper.\n1. First I mark every **loaded word**, because each one carries a position. “Pro-independence” is how the PRC government describes him; President Lai Ching-te says the ROC is already sovereign. “Provokes” and “threatens to invade” judge intentions.\n2. Next I replace labels with **stated positions, attributed and dated**. The PRC says Taiwan is part of China, seeks peaceful reunification and has not renounced force (Anti-Secession Law, 2005). Lai says the ROC is sovereign and not subordinate to the PRC, and that Taiwan’s future must be decided by its people.\n3. Then I separate **actions** from **interpretations**. Military exercises, statements and laws are facts with dates; whether they “provoke” or “deter” is an interpretation, and I give it to the people who hold it.\n4. Finally I check the **vocabulary list** from this section: “reunification”, “unification”, “status quo”, “independence”. If I use one, I attribute it.\n**Result:** “As of November 2026, the PRC government states that Taiwan is part of China and seeks peaceful reunification without renouncing the use of force; Taiwan’s President Lai Ching-te states that the Republic of China is sovereign and not subordinate to the PRC. Each side describes the other’s actions as the main threat to stability.”\n**Common mistake:** thinking neutrality means vagueness. The rewrite is more precise than the original: it names who said what and when.", label:"Example: rewriting a sentence on a disputed issue"},
      {terms:["korean-armistice","six-party-talks","one-china-policy","one-china-principle","code-of-conduct-scs","grey-zone"]}
    ]}
    ,{h:"Reading the architecture through theory", body:[
      "The same facts support different readings, and a seminar answer should weigh them. A [[realism|realist]] sees balancing: US allies drawing closer as China’s power grows, and smaller states hedging. A [[liberalism-ir|liberal]] sees institutions such as the ARF and ADMM-Plus reducing uncertainty and building habits of cooperation. A [[constructivism|constructivist]] sees norms of consultation (the ASEAN way) and identities shaping who counts as a partner or a threat.",
      {ex:"**Task:** explain the Japan–Philippines Reciprocal Access Agreement (signed July 8, 2024, in force since September 11, 2025), which eases the movement of each country’s forces for joint training, using three IR theories.\n1. First I state the facts neutrally, because every lens must explain the same thing. Two US allies, neither allied with each other, created a legal framework for their forces to train on each other’s territory.\n2. Next the **realist** reading: balancing. Both governments face pressure in nearby seas from China’s growing maritime power, so they pool capabilities. Evidence a realist would cite: the timing, as gray-zone incidents rose, and the emphasis on maritime exercises.\n3. Then the **liberal** reading: institutions reduce uncertainty. A standing legal framework makes cooperation routine, cheaper and more predictable, and links the two states into a wider “latticework” of US partners.\n4. Then the **constructivist** reading: identity. Both governments describe themselves as defenders of a “rules-based” maritime order, and the agreement expresses a shared identity as much as a calculation.\n5. Finally I ask what evidence would **separate** the readings. If cooperation grows only when tensions rise, realism gains; if it continues and widens to disaster relief whatever the tension, liberal and constructivist readings gain.\n**Result:** “The agreement fits a realist story of balancing against China’s maritime power, but its legal, routine form also fits liberal accounts of institution-building. After it was signed on July 8, 2024, China’s foreign ministry said the Asia-Pacific needs no military blocs; on July 10 the Philippine defense secretary replied that the pact was ‘none of China’s business’.”\n**Common mistake:** just listing three theories without choosing between them. A good answer says which reading the evidence supports best and what would change your mind.", label:"Example: three lenses on one agreement"},
      "Critical approaches ask whose security the architecture serves. Pacific Island leaders, for example, have called climate change the single greatest threat to their peoples (the Boe Declaration of 2018, which Lesson 1 analyzed). That priority is largely absent from the alliance agenda.",
      {key:"Describe the facts with dates and attributions first; then argue which lens explains them best, and what evidence would change your mind."}
    ]}
   ],
   try:[
    {id:"e4u12-l5-x1", type:"sort", q:"Security arrangements in Asia come in layers. Which layer does each of these belong to?", buckets:["Bilateral alliance","Minilateral","ASEAN-centered forum"], items:[
      {t:"The US–Philippines Mutual Defense Treaty (1951)", b:0, why:"Two states signed this treaty, and it’s one of the spokes in the hub-and-spoke system."},
      {t:"AUKUS", b:1, why:"In AUKUS, three states cooperate on submarines and technology, so it’s a minilateral."},
      {t:"The ASEAN Regional Forum", b:2, why:"ASEAN convenes this inclusive forum, which has 27 participants."},
      {t:"The Quad", b:1, why:"The Quad has four members and no treaty commitment, so it’s a minilateral."},
      {t:"ADMM-Plus", b:2, why:"In this forum, the defense ministers of ASEAN meet with those of eight partners."},
      {t:"The 1961 treaty of friendship between China and North Korea", b:0, why:"The treaty is between two states, although it’s outside the US system."}
    ]},
    {id:"e4u12-l5-x2", type:"match", q:"Match each explanation of the hub-and-spoke system to its author.", pairs:[
      ["US policymakers saw Asian partners as outside their own community, so no NATO-style alliance formed","Hemmer & Katzenstein (2002)","This explanation is about identity, or who US policymakers saw as part of their own group."],
      ["Separate treaties let Washington restrain allies from dragging it into wars","Victor Cha","Cha calls this the “powerplay” argument."],
      ["ASEAN-led forums produce process rather than progress","Jones & Smith (2007)","Jones and Smith are skeptical of what ASEAN forums achieve."],
      ["Participation in multilateral forums socialized Chinese officials","Alastair Iain Johnston (2008)","Johnston makes this argument in his book *Social States*."]
    ]},
    {id:"e4u12-l5-x3", type:"mcq", q:"Which sentence describes AUKUS most accurately and neutrally?", options:[
      {t:"AUKUS aims to give Australia nuclear-powered submarines. Its members praise it and China’s government criticizes it", ok:true, why:"The sentence is accurate, because the submarines are nuclear-powered, not nuclear-armed. It also says whose view is whose: members say that AUKUS supports regional stability, and China’s government calls it a proliferation risk."},
      {t:"AUKUS gives Australia nuclear weapons", why:"The submarines are to be nuclear-powered, not nuclear-armed."},
      {t:"AUKUS is a dangerous alliance that threatens Asia", why:"This sentence states an opinion as fact and doesn’t say whose view it is."},
      {t:"AUKUS is a formal military alliance whose three members are bound by treaty to defend each other if any one is attacked", why:"AUKUS is a partnership for technology and capabilities. It isn’t a mutual defense treaty."}
    ]},
    {id:"e4u12-l5-x4", type:"spot", q:"A draft paragraph on the Korean Peninsula. Tap each sentence that **takes a side** or **is inaccurate**.", ask:"takes a side or is inaccurate", parts:[
      {t:"The Korean War ended in an armistice in July 1953, and no peace treaty has been signed.", flag:false, why:"The sentence is accurate, and it doesn’t take a side."},
      " ",
      {t:"South Korea signed the armistice along with the UN Command.", flag:true, why:"South Korea didn’t sign the armistice. The commanders of the UN Command, the Korean People’s Army and the Chinese People’s Volunteers did."},
      " ",
      {t:"North Korea’s government says its nuclear weapons deter US hostility.", flag:false, why:"The sentence says whose position this is, so it stays neutral."},
      " ",
      {t:"Talks are obviously pointless, so sanctions are the only answer.", flag:true, why:"This sentence presents an opinion as fact. A neutral writer says who holds which position, for example “some governments argue…, while China has argued that sanctions alone cannot solve the issue”."},
      " ",
      {t:"North Korea conducted six nuclear tests between 2006 and 2017.", flag:false, why:"The number of tests and the years are both correct."}
    ]},
    {id:"e4u12-l5-x5", type:"mcq", q:"Ana writes: “The UN decided in 1971 that Taiwan is part of the People’s Republic of China.” How should she revise it?", options:[
      {t:"Report what resolution 2758 says about UN seating, and give each side’s view of what it means for Taiwan", ok:true, why:"Resolution 2758 recognized the PRC’s representatives as China’s only legitimate representatives at the UN. What it means for Taiwan’s status is disputed, so Ana should say who holds which view."},
      {t:"Say that the UN decided in 1971 that Taiwan is independent", why:"This is just as one-sided, and the resolution doesn’t say it."},
      {t:"Leave it as it is, since it states the official UN position and so is neutral by definition", why:"People disagree about what the resolution means. If Ana states one reading as fact, she isn’t neutral."},
      {t:"Delete all mention of the resolution, because any sentence about Taiwan’s status will end up taking one side", why:"The resolution is central to the history. Ana should describe it accurately and attribute the views, not leave it out."}
    ]},
    {id:"e4u12-l5-x6", type:"order", q:"Put these events in chronological order.", items:[
      {t:"The Korean War armistice is signed.", why:"The armistice was signed on July 27, 1953."},
      {t:"SEATO is dissolved.", why:"SEATO came to an end in 1977."},
      {t:"The ASEAN Regional Forum is founded.", why:"The forum was founded in 1994."},
      {t:"ASEAN and China sign the Declaration on the Conduct of Parties in the South China Sea.", why:"The two sides signed it in 2002."},
      {t:"An arbitral tribunal rules in the Philippines’ case on the South China Sea.", why:"The tribunal gave its ruling in July 2016."},
      {t:"AUKUS is announced.", why:"The three governments announced it in September 2021."}
    ]},
    {id:"e4u12-l5-x7", type:"sort", q:"Each sentence explains something about security in Asia. Is it a realist, liberal or constructivist explanation?", buckets:["Realist","Liberal","Constructivist"], items:[
      {t:"US allies are linking up with each other to balance a rising power.", b:0, why:"Realists expect states to balance against a rising power."},
      {t:"ASEAN forums reduce uncertainty. They share information and build habits of cooperation.", b:1, why:"Liberal institutionalists argue that institutions lower transaction costs and uncertainty."},
      {t:"Norms of consultation and consensus have shaped how ASEAN members see each other.", b:2, why:"This reading is about norms and identity, as in constructivist work on the ASEAN way."},
      {t:"Separate alliances gave the stronger power control over weaker partners.", b:0, why:"The scholar Victor Cha calls this “powerplay”. His argument is about power and control, so it’s close to realism."},
      {t:"No “Asian NATO” formed because US leaders did not see Asian partners as part of their community.", b:2, why:"Hemmer and Katzenstein explain this by identity, which is a constructivist idea."}
    ]},
    {id:"e4u12-l5-x8", type:"explain", q:"Apply two IR lenses to the Quad (Australia, India, Japan and the United States). How would a realist and a liberal each explain it, and what evidence would help you decide between them?", size:"3–5 sentences", hint:"The lesson did this for the Japan–Philippines agreement. Use the same steps, and attribute contested claims.", model:"A realist would read the Quad as balancing: four states drawing closer as China’s power grows. China’s government gives a similar reading when it calls such groups exclusive blocs with a “Cold War mentality”, while members say the Quad supports a stable, rules-based region. A liberal would point to its broad agenda (health, technology, infrastructure and maritime awareness) and see a forum that makes cooperation routine and reduces uncertainty. To decide, I would ask whether cooperation grows only when tensions with China rise, which favors realism, or keeps widening whatever the tension, which favors the liberal reading.", points:["Gives a realist reading: balancing against China’s growing power", "Gives a liberal reading: a forum that makes cooperation routine and reduces uncertainty", "Uses facts from the lesson, such as the Quad’s agenda or that it is not an alliance", "Attributes contested views (“China’s government says…”, “members say…”)", "Says what evidence would separate the two readings"]}
   ],
   apply:{
    intro:"Read primary sources from several sides. Everything is free online.",
    tasks:[
     {t:"One issue, three governments", how:[
       "Choose the Korean Peninsula, cross-Strait relations or the South China Sea.",
       "Find one official statement from each of three governments involved, issued in the last year (foreign ministry websites publish them in English).",
       "Summarize each position in one neutral sentence beginning “X’s government states that…”, with the date."
     ], write:"Issue… Government 1, date, position… Government 2… Government 3… Words each side uses that the others avoid…"},
     {t:"Map your own architecture", how:[
       "Pick one Asia-Pacific state (for example Indonesia, Vietnam, India, New Zealand or Fiji).",
       "List which layers of the architecture it belongs to: alliances, minilaterals, ASEAN-centered forums or dialogues.",
       "Write two sentences on whether it is balancing, bandwagoning or hedging, and what evidence would test your view."
     ], write:"State… Its alliances… Minilaterals… Forums… Balancing, bandwagoning or hedging?… Evidence…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. Is ASEAN centrality a source of stability or just a polite idea that isn’t really true?",
       "2. Do minilaterals such as the Quad and AUKUS complement or undermine ASEAN-led forums?",
       "3. Why is there still no “Asian NATO”, and does the answer from 2002 still hold?"
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"Three dated, attributed summaries of positions on one regional issue, a map of one state’s place in the architecture, and a seminar paragraph with a counter-argument."
   },
   read:[
    {book:"eir", where:"Chapter 17 “Managing Global Security Beyond ‘Pax Americana’” (Harvey M. Sapolsky)", note:"Read after this lesson: the US role in global security that underpins the hub-and-spoke system."},
    {book:"dbb", where:"Chapter 2, section 2 “Asia and Oceania”, and Chapter 3, section 1 “Efforts for Peace and Stability of Japan and the International Community”", note:"The Japanese government’s own account of its regional policy: read it as one government’s position, alongside other governments’ statements."},
    {book:"sipri26", where:"The summary of Chapter 3 “Regional security and conflict dynamics”", note:"Annual overview of regional security, including East and Southeast Asia."}
   ]
  }
  ],
  checkpoint:["e4u12-q02","e4u12-q06","e4u12-q09","e4u12-q12","e4u12-q16","e4u12-q20","e4u12-q24","e4u12-q28","e4u12-q31","e4u12-q36","e4u12-q40","e4u12-q44"],
  cpBank:[
   {id:"e4u12-cp01", lesson:"e4u12-l1", level:1, q:"Two ministers both say they “support border security”. Both name drug smuggling as the threat and citizens as the people to protect. One wants more patrol boats; the other wants scanners and customs officers at ports. Which of Baldwin’s questions shows where they disagree?", options:[
     {t:"Security for whom?", why:"Both ministers want to protect citizens, so they don’t disagree on this question."},
     {t:"From what threats?", why:"Both ministers name drug smuggling as the threat. They start to disagree only after that."},
     {t:"By what means?", ok:true, why:"The ministers agree on whom to protect and from what. But one wants to use boats at sea, and the other wants checks at ports."},
     {t:"In what time period?", why:"The scenario doesn’t say that they disagree about short-term or long-term security."}]},
   {id:"e4u12-cp02", lesson:"e4u12-l1", level:2, q:"Chidi interviews airport screening staff and database managers to learn how they decide, day to day, which travelers count as “risky”. Which school of critical security studies is his project closest to?", options:[
     {t:"The Copenhagen School, because it studies speeches that declare an existential threat to an audience", why:"The Copenhagen School looks at securitizing moves, which speakers make to an audience. Chidi studies routine professional work, not public speeches."},
     {t:"The Welsh School, because it defines security as emancipation", why:"The Welsh School openly takes a moral position and asks how people can be freed from constraints. Chidi describes everyday practice and doesn’t argue for emancipation."},
     {t:"Traditional security studies, because airports are part of national defense", why:"Traditional security studies is about the threat, use and control of military force. Screening routines aren’t part of that."},
     {t:"The Paris School, because it studies the everyday practices of security professionals", ok:true, why:"Bigo and others argue that police, border and intelligence professionals produce security through their routine work."}]},
   {id:"e4u12-cp03", lesson:"e4u12-l1", level:2, q:"In a seminar, a classmate says human security is “just hot air”. Which reply uses the defenders’ strongest point, drawing on both Lesson 1 and Lesson 3?", options:[
     {t:"Quantitative studies have tested human security many times and confirmed it as a scientific hypothesis", why:"Defenders don’t claim this. They say that human security is a political agenda, not a hypothesis. Paris’s point was that it’s hard to test."},
     {t:"It is a political agenda, not a hypothesis, and it changed practice, such as protection of civilians", ok:true, why:"Defenders can point to real changes: the landmine ban, child-soldier protocols and the protection of civilians, which became a core task of missions, as Lesson 3 shows."},
     {t:"UN resolution 66/290 made human security a legal basis for using force to protect people", why:"The 2012 common understanding says the reverse: human security doesn’t entail the threat or use of force."},
     {t:"Walt agreed that poverty and disease belong at the center of security studies", why:"Walt argued the opposite. He thought that widening the field would destroy its intellectual coherence."}]},
   {id:"e4u12-cp04", lesson:"e4u12-l2", level:1, q:"A policy brief uses research on why civil wars **start** to recommend how to **end** a war that has lasted ten years. What is the main problem?", options:[
     {t:"It mixes up research questions: a finding about onset is not a finding about termination", ok:true, why:"The lesson divides research on civil war into onset, duration, termination and recurrence. Each has its own literature and data."},
     {t:"Research on civil wars only studies onset, so nothing is known about endings", why:"There’s a large literature on termination, from Walter’s commitment problem to Toft’s work on victories and settlements."},
     {t:"Nothing: the causes of a war’s start are always the same as what keeps it going", why:"The lesson warns that a war may start for one reason and continue for another, so you need to keep the stages apart."},
     {t:"The brief should use recurrence research instead, because every long war is really a recurrence", why:"Recurrence is about a war that returns after it ended. This one has lasted ten years, so it raises questions of duration and termination."}]},
   {id:"e4u12-cp05", lesson:"e4u12-l2", level:2, q:"Two draft peace deals for an imaginary country. **Draft A** gives rebels cabinet seats only. **Draft B** gives cabinet seats, army posts for some fighters, regional autonomy and a share of mining revenue. What does Hartzell and Hoddie’s research suggest?", options:[
     {t:"Draft A should last longer, because simple deals are easier to implement", why:"Hartzell and Hoddie found the opposite pattern: settlements lasted longer when they shared power along more dimensions."},
     {t:"Neither will last, because research shows only clear military victories ever end civil wars for good", why:"This overstates Toft’s argument, and even that is debated. Hartzell and Hoddie studied which settlements last, and they found that some do."},
     {t:"Draft B should last longer, because it shares political, military, territorial and economic power", ok:true, why:"In Hartzell and Hoddie’s study, settlements that shared power along several dimensions lasted longer, because each side had more of a stake in them."},
     {t:"The drafts are equal, because power-sharing only matters in wars between states", why:"Power-sharing is a tool for civil wars, because both sides have to live in one country afterwards."}]},
   {id:"e4u12-cp06", lesson:"e4u12-l2", level:3, q:"Kofi writes: “Toft shows that military victories last longer, so the UN should stop deploying peacekeepers to support negotiated settlements.” Which critique is best?", options:[
     {t:"His conclusion is right, because Fortna found that peace ends sooner wherever UN peacekeepers are present", why:"Fortna found the reverse once she took selection into account: peace lasted substantially longer where peacekeepers were present."},
     {t:"Toft actually found that negotiated settlements recur less often than victories", why:"You have Toft’s argument the wrong way round. She argued that victories, especially rebel victories, recurred less often, and that settlements last best with security sector reform."},
     {t:"Toft studied only wars between states, so her work says nothing about civil wars", why:"Toft’s *Securing the Peace* is about how civil wars end, so this critique is wrong."},
     {t:"He goes too far: Toft’s comparisons are disputed, and careful studies find peacekeeping helps peace last", ok:true, why:"A victory can lead to repression, and the cases are hard to compare. Research on peacekeeping (Fortna; Walter, Howard and Fortna) also points the other way."}]},
   {id:"e4u12-cp07", lesson:"e4u12-l3", level:2, q:"A lightly armed mission mediates between leaders, pays for training for any group that disarms, and once arrests a commander who attacks a village. In Howard’s terms, which of these is **inducement**?", options:[
     {t:"Mediating between leaders", why:"A mediator changes minds through argument and information, and Howard calls that persuasion."},
     {t:"Paying for training for groups that disarm", ok:true, why:"With inducement, the mission offers a material reward for something that it wants, such as disarming."},
     {t:"Arresting the commander", why:"The arrest is limited coercion, the third kind of power in *Power in Peacekeeping*."},
     {t:"None of them, because peacekeepers have no power without large armies", why:"Howard argues that lightly armed missions do have power, mainly through persuasion and inducement."}]},
   {id:"e4u12-cp08", lesson:"e4u12-l3", level:2, q:"Years after a peace deal, a district has an elected council on paper. Land disputes are settled by elders’ councils, and a former commander controls the market. Which concept best describes this?", options:[
     {t:"A transitional administration", why:"In a transitional administration, the UN itself governs the territory. The question doesn’t say that the UN is in charge here."},
     {t:"A successful liberal peace", why:"In the liberal peace model, elected institutions and the rule of law should work as designed. Here, they exist alongside other powers."},
     {t:"Everyday peace", why:"In *Everyday Peace*, Mac Ginty studies how people avoid violence in small personal acts. The question describes a mix of institutions in a district."},
     {t:"Hybrid peace", ok:true, why:"Mac Ginty calls it hybrid peace when international models mix with local practices, institutions and power, and something new comes out of it."}]},
   {id:"e4u12-cp09", lesson:"e4u12-l4", level:1, q:"Two rival states agree to cap their missile numbers and allow each other’s inspectors in. Both keep their weapons. How should this agreement be described?", options:[
     {t:"Disarmament, because the two states signed a treaty about their weapons", why:"With disarmament, states reduce or eliminate weapons. Here, both sides keep their arsenals under agreed limits."},
     {t:"Arms control, because it limits and verifies weapons between rivals", ok:true, why:"Arms control limits, verifies or stabilizes weapons between rivals. The two states still keep them, so it isn’t the same as disarmament."},
     {t:"A ban treaty, like the TPNW", why:"In a ban treaty, the parties may not have the weapons at all. These two states agree only to a cap and inspections."},
     {t:"Extended deterrence, because each side can still retaliate", why:"With extended deterrence, a state makes a threat on behalf of its allies. This is an agreement between rivals."}]},
   {id:"e4u12-cp10", lesson:"e4u12-l4", level:3, q:"A government calls a small, peaceful protest movement “terrorists” and passes a broad law allowing detention without trial. Which pair of ideas from the unit fits best?", options:[
     {t:"Securitization, and UN experts’ warnings about broad counter-terrorism laws", ok:true, why:"The government presents the movement as an existential threat to justify extraordinary measures (Lesson 1). In Lesson 4, you read that UN experts are worried about the human rights effects of such broad laws."},
     {t:"The nuclear taboo, and the stability–instability paradox that Snyder described", why:"Both ideas are about nuclear weapons and escalation. They don’t explain how a government labels opponents at home."},
     {t:"The commitment problem, and power-sharing guaranteed by a third party", why:"These ideas explain how settlements end civil wars, but the question is about labels and emergency law."},
     {t:"Freedom from want, and the UN Trust Fund for Human Security", why:"These two belong to the broad version of human security, which is about development. They don’t deal with counter-terrorism law."}]},
   {id:"e4u12-cp11", lesson:"e4u12-l5", level:3, q:"Ravi wants to test the claim that ASEAN-led forums work by **socializing** officials, not by enforcing rules. Which evidence would test that claim most directly?", options:[
     {t:"A count of binding rules the forums have enforced against members that broke them", why:"Defenders say that the forums don’t aim to enforce rules. So even a low count wouldn’t test whether they socialize officials."},
     {t:"Changes in how officials think about multilateral security after years of taking part", ok:true, why:"Johnston used this kind of evidence in *Social States* to show that taking part in the ARF changed how Chinese officials thought."},
     {t:"The number of joint exercises among US allies", why:"This number tells you about cooperation between allies, which a realist reads as balancing. It doesn’t show whether officials are socialized in ASEAN forums."},
     {t:"Whether any two ASEAN members have gone to war with each other since 1994", why:"Peace could have many causes, so this alone can’t show that the forums socialized anyone."}]},
   {id:"e4u12-cp12", lesson:"e4u12-l5", level:3, q:"A student writes: “US alliances show that Asia has no security dynamics of its own.” Which reply uses regional security complex theory correctly?", options:[
     {t:"The student is right: the theory says outside great powers define every regional complex", why:"The theory warns against this mistake. You shouldn’t treat every regional crisis as a sideshow of great-power rivalry."},
     {t:"The theory ignores outside powers, so the US alliances should simply be left out of the analysis", why:"The theory doesn’t ignore them. It says that great powers can penetrate a complex from outside, so you need to include them."},
     {t:"Outside powers can penetrate a complex, but its own amity and enmity still need analyzing", ok:true, why:"Buzan and Wæver keep both in view. The US penetrates the East Asian complex, but the relationships within the region have their own logic."},
     {t:"East Asia is an insulator, so it has no regional dynamics to study", why:"An insulator is a state between complexes, such as Afghanistan in their account. Buzan and Wæver treated East Asia as a complex in its own right."}]}
  ],
  codex:[
   {id:"critical-security-studies", title:"Critical security studies", aka:["CSS","critical approaches to security","widening and deepening"], tags:["security","theory"],
    summary:"The family of approaches that question the traditional focus on states and military threats: Copenhagen, Welsh, Paris, feminist and postcolonial.",
    levels:{
     starter:[
      "Traditional security studies asks how states protect themselves from military attack. **Critical security studies** asks two further questions: whose security, and who decides what counts as a threat?",
      "Think of a city where the police say crime is falling, while people in one neighborhood still feel unsafe walking home. Both views are about security; they just start from different people.",
      "The label became popular with a 1997 book edited by Keith Krause and Michael Williams. It covers several schools that disagree with each other: the Copenhagen School (security as a speech act), the Welsh School (security as emancipation), the Paris School (security as everyday practice), feminist security studies and postcolonial approaches.",
      {key:"Critical security studies widens what counts as a threat and deepens whose security counts."}
     ],
     builder:[
      "**Copenhagen.** Buzan, Wæver and de Wilde (1998) study securitization: how an actor presents something as an existential threat and an audience accepts emergency measures (see {{securitization-theory}}).",
      "**Welsh (Aberystwyth).** Ken Booth’s “Security and Emancipation” (*Review of International Studies*, 1991) and Richard Wyn Jones’s *Security, Strategy, and Critical Theory* (1999) draw on Frankfurt School Critical Theory. Security means freeing people from constraints; the scholar should side with the insecure.",
      "**Paris.** Didier Bigo and others look at practices: databases, border checks, risk profiling. Security is what professionals do, not only what leaders say.",
      "**Feminist.** Tickner, Enloe and Hansen show how gender shapes who is protected and who is silenced, and how the state itself can be a source of insecurity.",
      "**Postcolonial.** Mohammed Ayoob (*The Third World Security Predicament*, 1995) argued that for many postcolonial states the main threats are internal, a result of late and incomplete state-building.",
      "**Using it.** In a paper, name the school you use; “critical security studies” alone is too vague."
     ],
     pro:[
      "**The traditionalist reply.** Stephen Walt (1991) warned that widening destroys coherence. Some critical scholars accept part of the point: Copenhagen scholars often recommend **desecuritization**, while the Welsh School wants to redefine security altogether. That disagreement inside the family is a good seminar topic.",
      "**Normative divides.** The Welsh School is explicitly emancipatory; the Copenhagen School claims analytical distance; the Paris School is sociological. Critics ask whether emancipation can be defined without imposing one group’s values.",
      "**Eurocentrism.** Several critics have argued that critical security studies grew from European debates and can pay too little attention to racial and colonial hierarchies; Ayoob’s subaltern realism and later postcolonial work push back.",
      "**Asia.** Scholars of “non-traditional security”, such as Mely Caballero-Anthony, have used securitization and human security to study disease, migration and disasters in Southeast Asia, often in partnership with governments, which some critics see as a loss of critical distance.",
      {tip:"Pair a school with a method: Copenhagen with discourse analysis, Paris with fieldwork on practices, feminist approaches with interviews and life histories."}
     ]
    },
    related:["securitization-theory","security-studies","human-security","feminism-ir","postcolonialism-ir","regional-security-complex-theory"],
    read:[{book:"eirt", where:"Chapter 14 “Securitisation Theory” and Chapter 8 “Feminism”"}],
    sources:[{t:"UCDP press release, 9 June 2026 (interstate conflicts at a record level)", url:"https://www.uu.se/en/press/press-releases/2026/2026-06-09-ucdp-record-number-of-conflicts-between-states"}],
    checked:"2026-11"},

   {id:"regional-security-complex-theory", title:"Regional security complex theory", aka:["RSCT","regional security complexes","Buzan and Wæver"], tags:["security","regions","theory"],
    summary:"Buzan and Wæver’s theory that security interdependence clusters in regions, each with its own patterns of amity and enmity.",
    levels:{
     starter:[
      "Most threats travel more easily over short distances than long ones. Neighbors worry about neighbors.",
      "From that simple idea, Barry Buzan and Ole Wæver built **regional security complex theory** in *Regions and Powers* (2003). A **regional security complex** is a group of states whose security problems are so tangled together that you can’t understand one without the others.",
      "Examples they gave include South Asia (centered on India and Pakistan), the Middle East and East Asia. Big powers can reach into a region from outside, and some states lie at the edges between complexes as **insulators**.",
      {key:"To understand a crisis, look first at the region’s own patterns of friendship and rivalry, then at the outside powers."}
     ],
     builder:[
      "**Structure.** Each complex has a boundary, an anarchic structure (two or more states), a distribution of power (unipolar, bipolar, multipolar within the region) and patterns of **amity and enmity**.",
      "**Penetration and overlay.** Outside great powers **penetrate** a complex when they ally with local states. In extreme cases they **overlay** it, suppressing local dynamics, as the Cold War did in Europe in Buzan and Wæver’s account.",
      "**Insulators.** States between complexes, such as Afghanistan (between South Asia, the Middle East and Central Asia) or Myanmar (between South and Southeast Asia) in their account, absorb or separate regional dynamics.",
      "**Asia.** Buzan and Wæver argued that Northeast and Southeast Asia were merging into one East Asian complex as China’s power grew, and that South Asia remained distinct.",
      "**In a paper.** Use RSCT to justify why you study a region, and to separate regional causes from global ones."
     ],
     pro:[
      "**Links to securitization.** RSCT is built on the Copenhagen School: complexes are defined by patterns of securitization, not only by geography. This makes it compatible with both realist and constructivist readings.",
      "**Critiques.** Regional boundaries can look arbitrary; transnational threats (pandemics, climate, terrorism networks) do not respect them; and the theory says less about non-state actors. Some argue the Indo-Pacific concept has redrawn the map in ways RSCT did not foresee.",
      "**Extensions.** Scholars have applied RSCT to the Gulf, the South Caucasus, Central Asia and the Pacific Islands, and debated whether the Arctic is becoming a complex.",
      {tip:"A good RSCT analysis draws a map: core states, the main rivalry, outside powers and insulators, with dates."}
     ]
    },
    related:["critical-security-studies","securitization-theory","asia-pacific-security-architecture","regional-organizations"],
    sources:[{t:"SIPRI Yearbook 2026: chapter list, including “Regional security and conflict dynamics”", url:"https://www.sipri.org/yearbook/2026"}],
    checked:"2026-11"},

   {id:"civil-war-onset", title:"Civil war onset: greed, grievance and feasibility", aka:["causes of civil war","greed versus grievance","resource curse and conflict"], tags:["conflict","civil war","research"],
    summary:"The research debate on why civil wars break out, from Collier and Hoeffler’s greed to Fearon and Laitin’s weak states and the return of group grievance.",
    levels:{
     starter:[
      "Why do some countries fall into civil war while others with similar problems don’t? Since the late 1990s, researchers have compared many countries over decades to find out.",
      "Three answers dominate. **Greed or opportunity**: rebellion happens where it can pay for itself, for example through diamonds or oil. **State weakness**: rebels succeed where governments are poor and distant. **Grievance**: groups shut out of power or much poorer than others are more likely to fight.",
      "Most researchers now combine them: grievances give reasons to fight, while weak states and money make fighting possible.",
      {key:"The same number can mean different things: an oil-rich country may have rich rebels, a weak state, or both."}
     ],
     builder:[
      "**Collier and Hoeffler (2004).** “Greed and Grievance in Civil War” found that opportunity measures (primary commodity exports, low male schooling, slow growth) predicted onset better than grievance measures such as inequality.",
      "**Fearon and Laitin (2003).** “Ethnicity, Insurgency, and Civil War” found that poverty (a sign of weak state capacity), large population, rough terrain and political instability predicted insurgency; ethnic diversity did not.",
      "**Resources.** Ross (2004) found oil linked to onset and lootable resources (gems, drugs) to duration. Fearon (2005) argued that commodity dependence signals a weak state that depends on resource rents, not only rebel loot.",
      "**Feasibility (2009).** Collier, Hoeffler and Rohner argued that where rebellion is feasible, it occurs, whatever the motive.",
      "**Grievance returns.** Ethnic Power Relations data showed that political exclusion of groups predicts conflict (Cederman, Gleditsch and Buhaug, 2013; see {{ethnic-conflict}})."
     ],
     pro:[
      "**Measurement.** The debate is largely about proxies. GDP per person can stand for state capacity, for what recruits give up by joining a rebellion, or for development in general. Strong designs use within-country variation, event data or natural experiments to separate mechanisms.",
      "**Politics of framing.** Critics such as David Keen argued that “greed” cast rebels as criminals and served governments; others noted that state actors also profit from war economies.",
      "**Climate and conflict.** A further debate asks whether climate shocks raise conflict risk. Studies differ by method and region; most researchers see climate as interacting with political factors, not as a direct cause.",
      "**Using the literature.** Specify the stage (onset, not duration), the dataset and the threshold (UCDP’s 25 or 1,000 battle-related deaths), and say which mechanism your variable is meant to capture.",
      {warn:"Avoid “ancient hatreds”. Ethnic diversity alone predicts civil war poorly."}
     ]
    },
    related:["causes-of-war","ethnic-conflict","civil-war-termination","new-wars-debate","ir-datasets","war-and-conflict"],
    sources:[{t:"UCDP press release, 9 June 2026: conflict figures for 2025", url:"https://www.uu.se/en/press/press-releases/2026/2026-06-09-ucdp-record-number-of-conflicts-between-states"}],
    checked:"2026-11"},

   {id:"new-wars-debate", title:"The “new wars” debate", aka:["new wars","Kaldor and Kalyvas","old and new wars"], tags:["conflict","civil war","theory"],
    summary:"Kaldor’s claim that post-Cold War wars were a new type, and the critics who argued that the novelty lay mainly in how wars were described.",
    levels:{
     starter:[
      "In *New and Old Wars* (1999), {{mary-kaldor|Mary Kaldor}} argued that many wars after the Cold War were a new kind of war.",
      "In her picture, “old wars” were fought by national armies over territory or ideology, with battles between soldiers. “New wars” are fought by militias and criminal networks in the name of identity, mostly against civilians, and paid for by looting, smuggling and outside money.",
      "Critics, above all Stathis Kalyvas (2001), replied that older civil wars had many of the same features, and that what changed was how outsiders described them.",
      {key:"The debate asks: did war change, or did our way of seeing it change?"}
     ],
     builder:[
      "**Kaldor’s four dimensions.** She compared wars by their goals (identity politics), methods (displacement and terror against civilians), actors (networks of state and non-state groups) and finance (a globalized war economy). Her main case was Bosnia and Herzegovina.",
      "**Kalyvas’s critique.** “‘New’ and ‘Old’ Civil Wars: A Valid Distinction?” (*World Politics*, 2001) argued that looting, atrocities and identity appeals were common in earlier civil wars, and that Cold War labels had hidden them behind ideology.",
      "**Kalyvas’s theory.** *The Logic of Violence in Civil War* (2006) argued that violence is often **selective**, used to control territory and deter defection, based on local information.",
      "**Policy.** Kaldor linked new wars to a **human security** response: protecting civilians and building legitimate authority rather than defeating an enemy army."
     ],
     pro:[
      "**Data disputes.** Claims that civilians had become the vast majority of war dead in new wars rested on weak data; later research questioned them.",
      "**Kaldor’s reply.** “In Defence of New Wars” (*Stability*, 2013) argued that “new wars” is a policy lens that highlights features neglected by state-centered thinking, not a claim that every feature is unprecedented.",
      "**Legacy.** The debate pushed researchers to study war economies, armed group behavior and violence against civilians with micro-level data, and influenced work on hybrid warfare and organized crime.",
      {tip:"In a seminar, use “new wars” as an ideal type and test which features fit your case."}
     ]
    },
    related:["mary-kaldor","civil-war-onset","war-and-conflict","human-security"],
    sources:[{t:"RUSI profile of Mary Kaldor", url:"https://www.rusi.org/people/kaldor"}],
    checked:"2026-11"},

   {id:"civil-war-termination", title:"How civil wars end: commitment problems, spoilers and recurrence", aka:["civil war termination","credible commitment","peace agreement durability"], tags:["conflict","peace","civil war"],
    summary:"Why civil wars are hard to settle, what makes agreements last, and why many wars recur.",
    levels:{
     starter:[
      "Ending a civil war is harder than ending a war between states, because the two sides must live in one country afterwards.",
      "Usually the rebels are asked to hand in their weapons. But once they disarm, what stops the government from breaking its promises? This is the **commitment problem**.",
      "Researchers found that peace deals work better when an outside party guarantees them, and when former enemies share power. They also found that groups called **spoilers** may use violence to wreck a peace process.",
      {key:"Peace agreements fail less often from bad wording than from fear that the other side will cheat."}
     ],
     builder:[
      "**Walter.** “The Critical Barrier to Civil War Settlement” (1997) and *Committing to Peace* (2002) showed that third-party security guarantees greatly raise the chance that settlements are implemented.",
      "**Power-sharing.** Hartzell and Hoddie (2003) found that agreements sharing power in several dimensions (political, military, territorial, economic) lasted longer.",
      "**Spoilers.** Stedman (1997) distinguished limited, greedy and total spoilers, each requiring a different strategy: inducement, socialization or coercion.",
      "**Victory or settlement?** Toft (2010) argued that military victories, especially by rebels, recur less often; critics stress the human cost and repression victories can bring.",
      "**Recurrence.** Collier and colleagues called it the conflict trap (2003); Walter (2004) linked recurrence to poor living conditions and political exclusion."
     ],
     pro:[
      "**Ripeness and mediation.** Zartman’s mutually hurting stalemate (in the primer) explains when talks start; commitment theory explains why they fail after signing. Combine both.",
      "**Peacekeeping as a guarantee.** Fortna and others argue that peacekeepers solve commitment problems by monitoring and raising the costs of cheating.",
      "**Data.** The UCDP Peace Agreement Dataset and Conflict Termination Dataset, and the PA-X database of peace agreements, let researchers compare provisions and outcomes.",
      "**Case.** Nepal’s 2006 Comprehensive Peace Agreement combined cantonment of fighters, UN monitoring (UNMIN, 2007–2011) and political inclusion through elections.",
      {tip:"When you evaluate an agreement, ask what each side fears the other will do after signing, and what in the agreement answers that fear."}
     ]
    },
    related:["barbara-walter","civil-war-onset","peace-operations","peacebuilding","causes-of-war"],
    sources:[{t:"Walter, Howard & Fortna, “The Extraordinary Relationship between Peacekeeping and Peace” (BJPolS, 2021): abstract", url:"https://ideas.repec.org/a/cup/bjposi/v51y2021i4p1705-1722_20.html"}],
    checked:"2026-11"},

   {id:"peace-operations", title:"Peace operations: generations and evidence", aka:["peacekeeping in depth","does peacekeeping work","UN peace operations"], tags:["peace","UN","peacekeeping"],
    summary:"How peace operations evolved from ceasefire observation to protection and administration, what the evidence says about their effects, and where UN peacekeeping stood in 2026.",
    levels:{
     starter:[
      "UN peacekeeping began in 1948 with unarmed observers. Since then it has grown into many kinds of mission, which scholars often sort into **generations**: traditional (watching ceasefires), multidimensional (adding elections, police and rights), robust (using force to protect civilians) and transitional administration (the UN governing a territory for a time).",
      "Does it work? Careful studies say yes, on average: wars are less likely to restart and fewer civilians die where peacekeepers are present. But averages hide serious failures and harms.",
      {key:"The evidence is strongest for keeping a peace; it is weaker for building a state."}
     ],
     builder:[
      "**Principles.** The UN peacekeeping website lists three: consent, impartiality, and non-use of force except in self-defense and defense of the mandate.",
      "**Evidence.** Fortna (2008) showed that the UN goes to harder cases and that peace lasts longer with peacekeepers once this is accounted for. Doyle and Sambanis (2000, 2006) linked multidimensional missions to peacebuilding success. Hultman, Kathman and Shannon (2013, 2014) linked larger troop numbers to fewer civilian and battle deaths. Walter, Howard and Fortna (2021) reviewed the literature.",
      "**How missions work.** Howard (2019) identifies persuasion, inducement and limited coercion.",
      "**Reform reports.** The Brahimi Report (2000) came first. The High-Level Independent Panel on Peace Operations (2015), chaired by José Ramos-Horta, stressed the primacy of politics."
     ],
     pro:[
      "**As of 2026.** Host-state consent has weakened in several places (MINUSMA in Mali closed at the end of 2023). In August 2025 resolution 2790 extended UNIFIL in Lebanon for a final time to December 31, 2026, with withdrawal within a year. In October 2025 the UN announced it would repatriate about a quarter of troops and police across 11 operations because of unpaid contributions.",
      "**Robust mandates.** MONUSCO’s Force Intervention Brigade (2013) raised the question of whether peacekeepers who fight remain impartial and protected.",
      "**Regional and ad hoc missions.** The AU’s missions in Somalia, and coalitions authorized by the Security Council, are a growing share of operations; SIPRI’s Yearbook tracks them.",
      "**Harms.** Sexual exploitation and abuse, and harms such as the cholera outbreak in Haiti, shape local legitimacy and are part of any evaluation.",
      {warn:"Mission counts and budgets change often; always date figures."}
     ]
    },
    related:["peacekeeping","peacebuilding","liberal-peace-debate","severine-autesserre","civil-war-termination","women-peace-and-security"],
    read:[{book:"sipri26", where:"The summary of Chapter 4 “Peace processes and multilateral peace operations”"}],
    sources:[{t:"UN Peacekeeping: Principles of peacekeeping", url:"https://peacekeeping.un.org/en/principles-of-peacekeeping"},{t:"UN Peacekeeping: Security Council extends UNIFIL’s mandate, resolution 2790 (2025)", url:"https://peacekeeping.un.org/en/security-council-extends-unifils-mandate-resolution-2790-2025"},{t:"The New Arab (from AFP), “UN to slash a quarter of peacekeepers globally over lack of funds”, 8 October 2025", url:"https://www.newarab.com/news/un-slash-quarter-peacekeepers-globally-over-lack-funds"}],
    checked:"2026-11"},

   {id:"liberal-peace-debate", title:"The liberal peace and its critics", aka:["liberal peacebuilding","hybrid peace","local turn"], tags:["peace","peacebuilding","theory"],
    summary:"The debate over exporting democracy and markets to war-torn societies: Paris’s critique and defense, the radical critics, hybrid peace and the local turn.",
    levels:{
     starter:[
      "After the Cold War, most international peacebuilding aimed at the same package: elections, a market economy, human rights and the rule of law. Scholars call this the **liberal peace**.",
      "Critics noticed that rushed elections sometimes reignited war, and that outsiders often ignored local ideas of justice and authority.",
      "Some critics want to reform the liberal peace; others want to replace it with approaches built from local practice. In between, many scholars describe what actually happens as a **hybrid** of the two.",
      {key:"The debate is less about whether peace should be democratic than about how fast, by whom, and on whose terms."}
     ],
     builder:[
      "**Paris (2004).** *At War’s End*, on 14 major operations from 1989 to 1999, argued for Institutionalization Before Liberalization; Angola’s 1992 elections are a classic warning.",
      "**Radical critics.** Oliver Richmond, Mark Duffield and David Chandler saw the liberal peace as top-down governance by outsiders, at times a form of control over the Global South.",
      "**Hybrid peace.** Roger Mac Ginty (2010) described the mix of international and local practices that emerges after intervention.",
      "**Local turn.** {{severine-autesserre|Séverine Autesserre}} and Mac Ginty’s *Everyday Peace* (2021) focus on local conflicts and everyday practices.",
      "**Defense.** Paris’s “Saving Liberal Peacebuilding” (2010) argued that critics attack a caricature and offer no clear alternative."
     ],
     pro:[
      "**Asian perspectives.** Some scholars discuss Chinese approaches to post-conflict reconstruction, which put development and state capacity before political liberalization; others question whether this amounts to an alternative model.",
      "**Local ownership.** The idea is widely endorsed in policy, but critics warn it can romanticize local elites or shift costs away from donors.",
      "**Evidence and normativity.** Quantitative studies measure durability (years without war); critics ask about justice, inclusion and who defines peace. A strong paper says which outcome it evaluates.",
      {tip:"Map any peacebuilding case on two axes: speed of liberalization, and degree of local ownership."}
     ]
    },
    related:["peacebuilding","peace-operations","severine-autesserre","liberalism-ir","postcolonialism-ir"],
    sources:[{t:"Barnard College profile of Séverine Autesserre", url:"https://barnard.edu/profiles/severine-autesserre"}],
    checked:"2026-11"},

   {id:"women-peace-and-security", title:"Women, Peace and Security", aka:["WPS","UNSCR 1325","resolution 1325"], tags:["peace","gender","UN"],
    summary:"The Security Council agenda launched by resolution 1325 (2000): ten resolutions, four pillars, national action plans, the evidence on participation and the critiques.",
    levels:{
     starter:[
      "Wars affect women and men differently, and women have long been left out of peace talks. In October 2000 the UN Security Council adopted **resolution 1325**, the first to link women’s experiences of conflict to international peace and security.",
      "The **Women, Peace and Security** (WPS) agenda now rests on ten Security Council resolutions and four pillars: participation, protection, prevention, and relief and recovery.",
      "Namibia, which held the Council presidency, and Bangladesh were key champions, alongside women’s organizations worldwide.",
      {key:"WPS treats women as participants in making peace, not only as victims of war."}
     ],
     builder:[
      "**Resolutions.** 1325 (2000), 1820 (2008: sexual violence as a tactic of war), 1888 and 1889 (2009), 1960 (2010), 2106 and 2122 (2013), 2242 (2015), 2467 and 2493 (2019).",
      "**Implementation.** More than 100 countries have national action plans. In 2023, according to the UN Secretary-General, women were fewer than one in ten negotiators in peace processes.",
      "**Evidence.** Krause, Krause and Bränfors (2018) found that agreements signed by women delegates were associated with more durable peace and better implementation, especially where signatories had ties to women’s civil society.",
      "**Cases.** Examples include Liberia’s women’s peace movement (2003) and the Philippines’ 2014 Comprehensive Agreement on the Bangsamoro, signed for the government by chief negotiator Miriam Coronel-Ferrer."
     ],
     pro:[
      "**Critiques.** Feminist scholars such as Laura Shepherd argue that WPS can cast women as victims or as naturally peaceful (essentialism), that states can use it to make militaries look progressive, and that action plans often lack funding and accountability.",
      "**Global South.** Some scholars stress that WPS was shaped by African and Asian diplomats and activists, against the view that it is a Western export; others note that implementation is often donor-driven.",
      "**Related agendas.** Youth, Peace and Security began with resolution 2250 (2015).",
      {tip:"When you study a peace process, check the PA-X database for gender provisions, and ask who was in the room as well as what the text says."}
     ]
    },
    related:["peacebuilding","peace-operations","feminism-ir","gender-stratification"],
    sources:[{t:"WILPF UK, “10 things you need to know about Women, Peace and Security” (2025)", url:"https://wilpf.org.uk/2025/10/13/10-things-you-need-to-know-about-women-peace-and-security/"}],
    checked:"2026-11"},

   {id:"npt-regime", title:"The NPT regime and its review conferences", aka:["nuclear non-proliferation regime","NPT review conference","Non-Proliferation Treaty in depth"], tags:["nuclear","arms control","treaties"],
    summary:"The NPT’s three-pillar bargain, IAEA safeguards, the states outside it, and the record of review conferences up to the failed 2026 conference.",
    levels:{
     starter:[
      "The Treaty on the Non-Proliferation of Nuclear Weapons (NPT) is a bargain. States without nuclear weapons promise not to get them; the five recognized nuclear-weapon states promise to negotiate toward disarmament; and everyone keeps the right to peaceful nuclear energy.",
      "Every five years the parties meet in a **review conference** to check how the treaty is working and to agree, by consensus, on next steps.",
      "In recent years they have often failed to agree. The 2015, 2022 and 2026 conferences all ended without a final document.",
      {key:"The NPT survives because almost every state still prefers it to a world without it, even when they disagree about how it is kept."}
     ],
     builder:[
      "**Pillars.** The three pillars are non-proliferation (Articles I–III, with IAEA safeguards), disarmament (Article VI) and peaceful uses (Article IV). Article X allows withdrawal on three months’ notice; Article VIII provides for review conferences.",
      "**Outside the treaty.** India, Israel and Pakistan never joined; North Korea announced its withdrawal in 2003.",
      "**Record.** In 1995 the parties extended the treaty indefinitely and adopted a Middle East resolution. The 2000 conference agreed 13 practical steps, and the 2010 conference a 64-point action plan. The 2005, 2015, 2022 and 2026 conferences ended without a final document; in 2015 the dispute was over the Middle East zone, and in 2022 Russia objected to language on Zaporizhzhia.",
      "**2026.** The conference was held in New York, April 28 to May 22, 2026, presided over by Do Hung Viet of Vietnam. According to the Arms Control Association, the main obstacle was a dispute between the United States and Iran over the draft’s language on Iran, while Russia objected to references to the Zaporizhzhia plant; the next conference is planned for 2031, with a preparatory meeting in 2028."
     ],
     pro:[
      "**Safeguards.** Non-nuclear-weapon states have comprehensive safeguards agreements with the IAEA. Many have also accepted the stricter Additional Protocol (1997), developed after Iraq’s secret program was discovered in 1991.",
      "**Disarmament gap.** Non-nuclear states argue that Article VI is unfulfilled; nuclear-weapon states point to large reductions since the Cold War and to the security environment. The expiry of New START in February 2026 sharpened the dispute.",
      "**Regime theory.** The NPT is a textbook international regime: principles, norms, rules and procedures around which expectations converge. Scholars debate whether it works through hegemonic enforcement, institutional benefits or a non-proliferation norm.",
      {tip:"Quote articles by number and check the official text (IAEA document INFCIRC/140)."}
     ]
    },
    related:["nuclear-weapons","tpnw","nuclear-deterrence-debate","conventional-arms-control"],
    read:[{book:"sipri26", where:"The summary of Chapter 10 “Nuclear disarmament, arms control, non-proliferation and security”"}],
    sources:[{t:"Arms Control Association, “2026 NPT Review Conference Stymied by Disputes”", url:"https://www.armscontrol.org/index%2Ephp/node/15343"}],
    checked:"2026-11"},

   {id:"tpnw", title:"The Treaty on the Prohibition of Nuclear Weapons", aka:["TPNW","nuclear ban treaty","humanitarian initiative"], tags:["nuclear","arms control","treaties"],
    summary:"The 2017 treaty that bans nuclear weapons outright, the humanitarian movement behind it, and the arguments of its supporters and opponents.",
    levels:{
     starter:[
      "The **Treaty on the Prohibition of Nuclear Weapons** (TPNW) bans developing, testing, possessing, using or threatening to use nuclear weapons. It was adopted on July 7, 2017, by 122 votes at a UN negotiating conference and entered into force on January 22, 2021.",
      "None of the nine nuclear-armed states has joined, nor have most of their allies. Supporters see it as a moral and legal milestone; opponents see it as unrealistic and possibly harmful to the NPT.",
      "The International Campaign to Abolish Nuclear Weapons (ICAN) won the 2017 Nobel Peace Prize for its work on the treaty.",
      {key:"The TPNW changes the law for its parties and tries to change the norm for everyone else."}
     ],
     builder:[
      "**Origins.** The humanitarian initiative’s conferences in Oslo (2013), Nayarit (2014) and Vienna (2014) shifted debate from strategy to the consequences of use.",
      "**Meetings.** States parties met in Vienna (2022) and New York (2023 and 2025). The first review conference met in New York from November 30 to December 4, 2026 (UNODA).",
      "**Supporters.** They include many states in Latin America, Africa, Southeast Asia and the Pacific, often with direct experience of testing or nuclear-weapon-free zones. They argue it implements Article VI of the NPT.",
      "**Opponents.** Nuclear-armed states and allies such as NATO members, Japan, South Korea and Australia argue it ignores security realities, lacks strong verification and may divide the NPT community."
     ],
     pro:[
      "**Japan’s position.** The government says it shares the goal but relies on US extended deterrence and seeks to bridge nuclear and non-nuclear states; it has not attended meetings as an observer. Survivors’ groups, including Nihon Hidankyo (Nobel Peace Prize 2024), have urged it to join.",
      "**Norm theory.** Supporters invoke norm dynamics: stigmatization preceded the bans on chemical weapons and landmines. Skeptics argue that weapons central to great-power security are different.",
      "**Positive obligations.** Articles 6 and 7 require help for victims of use and testing and environmental remediation, a feature valued by Pacific and Central Asian states affected by testing.",
      {warn:"Party numbers change; check the UN treaty database. More than 70 states were parties by 2026."}
     ]
    },
    related:["npt-regime","nuclear-weapons","nuclear-deterrence-debate","norm-dynamics"],
    sources:[{t:"UNODA, Treaty on the Prohibition of Nuclear Weapons: overview", url:"https://www.unoda.org/en/our-work/weapons-mass-destruction/nuclear-weapons/treaty-prohibition-nuclear-weapons"},{t:"NTI, Treaty on the Prohibition of Nuclear Weapons", url:"https://www.nti.org/education-center/treaties-and-regimes/treaty-on-the-prohibition-of-nuclear-weapons/"}],
    checked:"2026-11"},

   {id:"nuclear-deterrence-debate", title:"Nuclear deterrence debates", aka:["extended deterrence","stability–instability paradox","nuclear taboo"], tags:["nuclear","security","theory"],
    summary:"Seminar-level concepts in nuclear strategy and the debate about how much deterrence explains.",
    levels:{
     starter:[
      "Nuclear **deterrence** means preventing an attack by threatening unacceptable retaliation. The primer explained its basics and mutually assured destruction.",
      "Graduate seminars go further. Can one country’s nuclear weapons protect its allies? Can nuclear stability make smaller wars more likely? Is it deterrence, or a moral taboo, that has kept nuclear weapons unused since 1945?",
      {key:"No one can rerun history without nuclear weapons, so every claim about what deterrence achieved is an argument about a counterfactual."}
     ],
     builder:[
      "**Nuclear revolution.** Jervis (1989) argued that mutual vulnerability makes great-power victory meaningless.",
      "**Extended deterrence and assurance.** A nuclear power holds a “nuclear umbrella” over its allies. The allies must also be assured that the promise holds, which ties to their fears of abandonment and entrapment (Snyder, 1984).",
      "**Stability–instability paradox.** Glenn Snyder (1965) argued that stable mutual deterrence can make limited conflict more likely. The idea is often applied to India and Pakistan.",
      "**Nuclear taboo.** Tannenwald (1999; 2007) argued that non-use rests partly on a norm against use, which has grown stronger over time.",
      "**Luck.** Pelopidas (2017) argued that crises such as Cuba in 1962 were survived partly by luck, which observers underrate."
     ],
     pro:[
      "**Proliferation optimism and pessimism.** The Waltz–Sagan debate (1995) frames whether spread is stabilizing (rational deterrence) or dangerous (organizational failure).",
      "**Arms control erosion.** With the INF Treaty gone (2019) and New START expired (February 2026), scholars debate whether deterrence can stay stable without negotiated limits and transparency.",
      "**Asia.** Debates on extended deterrence in Japan and South Korea, China’s growing arsenal (SIPRI estimates), and North Korea’s program shape regional strategy; present each government’s stated view.",
      {tip:"State what your argument would predict if deterrence did not work, and look for evidence that could tell the stories apart."}
     ]
    },
    related:["nuclear-weapons","npt-regime","tpnw","security-dilemma","us-japan-alliance"],
    read:[{book:"sipri26", where:"Chapter 8 “World nuclear forces” (free download)"}],
    sources:[{t:"SIPRI Yearbook 2026: chapters and free downloads", url:"https://www.sipri.org/yearbook/2026"}],
    checked:"2026-11"},

   {id:"conventional-arms-control", title:"Conventional arms control: mines, cluster munitions and the arms trade", aka:["Arms Trade Treaty","Mine Ban Convention","humanitarian disarmament"], tags:["arms control","treaties","humanitarian"],
    summary:"The main treaties on conventional weapons, the humanitarian disarmament movement, and the 2025–26 withdrawals from the landmine ban.",
    levels:{
     starter:[
      "Most people killed in today’s wars are killed by conventional weapons: guns, shells, mines and bombs. Several treaties try to limit the worst of them.",
      "The **Mine Ban Convention** (Ottawa, 1997) bans anti-personnel landmines; the **Convention on Cluster Munitions** (2008) bans cluster bombs; the **Arms Trade Treaty** (2013) sets rules for selling weapons across borders.",
      "Campaigners call this **humanitarian disarmament**: putting civilian harm at the center. Some states argue that they need certain weapons for defense, and in 2025–26 several left the landmine ban.",
      {key:"Conventional arms treaties are built on the same tension as nuclear ones: humanitarian harm versus perceived security needs."}
     ],
     builder:[
      "**CCW (1980).** It is a framework convention with protocols on specific weapons (for example, blinding lasers, 1995), and it is the forum for the autonomous weapons talks.",
      "**Mine Ban Convention.** It was promoted by Canada and a coalition of NGOs (the International Campaign to Ban Landmines, Nobel Peace Prize 1997). Estonia, Latvia and Lithuania withdrew with effect from December 2025, and Finland and Poland in early 2026, citing the threat from Russia (Arms Control Association). About 160 states remain parties. Ukraine announced in 2025 that it would “suspend the operation” of the treaty; states parties replied that the treaty allows no suspension.",
      "**Cluster munitions.** The 2008 convention entered into force in 2010; Lithuania withdrew in 2025.",
      "**ATT.** It was adopted in 2013 and has been in force since December 24, 2014. It prohibits transfers that would breach embargoes or be used for genocide, crimes against humanity or certain war crimes, and requires risk assessments. The US signed but announced in 2019 that it would not ratify; China joined in 2020."
     ],
     pro:[
      "**Small arms.** The UN Programme of Action (2001) is politically, not legally, binding; small arms cause a large share of deaths in conflicts and crime.",
      "**Effectiveness.** Supporters point to stigmatization: even some non-parties have largely stopped using anti-personnel mines. Skeptics note that major producers and users remain outside some treaties.",
      "**Withdrawals.** The 2025–26 departures were the first from the Mine Ban Convention; campaigners and the ICRC criticized them, while the withdrawing governments said their security situation required it.",
      {tip:"For any treaty, separate adoption, entry into force, and each state’s ratification or withdrawal date."}
     ]
    },
    related:["autonomous-weapons-governance","npt-regime","human-security","nuclear-weapons"],
    read:[{book:"sipri26", where:"The summary of Chapter 13 “Conventional arms control and the regulation of inhumane weapons”"}],
    sources:[{t:"Arms Control Association, “Countries Leave Mine Ban Treaty”, January 2026", url:"https://armscontrol.org/act/2026-01/news/countries-leave-mine-ban-treaty"}],
    checked:"2026-11"},

   {id:"autonomous-weapons-governance", title:"Governing autonomous weapons (as of November 2026)", aka:["LAWS","killer robots","lethal autonomous weapons systems talks"], tags:["technology","arms control","AI"],
    summary:"The CCW talks on lethal autonomous weapons, the September 2026 expert report and the positions of states and campaigners.",
    levels:{
     starter:[
      "A **lethal autonomous weapon system** (LAWS) is a weapon that, once switched on, can select and attack targets without a human deciding each time.",
      "States have discussed how to govern them under the Convention on Certain Conventional Weapons (CCW) since 2014. Campaigners and the International Committee of the Red Cross want a treaty; some major military powers prefer to rely on existing law.",
      "In September 2026 a group of government experts agreed a report setting out elements of a possible instrument. In November 2026 the CCW’s Review Conference in Geneva did not agree to negotiate a binding treaty; it gave the experts two more years (2027–2028) to develop an instrument whose legal status is still open.",
      {key:"The core question is how much human judgment and control the law should require over the use of force."}
     ],
     builder:[
      "**Timeline.** Informal expert meetings were held in 2014–16, and a Group of Governmental Experts (GGE) has met since 2017. It agreed eleven guiding principles in 2019. In 2023 the UN Secretary-General and the ICRC jointly called for a legally binding instrument by 2026, and the UN General Assembly began adopting resolutions on the subject.",
      "**The 2026 report.** The GGE adopted it by consensus on September 5, 2026. It sets out elements of an instrument “without prejudging its nature”, using a two-tier approach of prohibitions and regulations, and speaks of “context-appropriate human judgment and control” rather than “meaningful human control”, according to an analysis on Opinio Juris.",
      "**Positions.** The ICRC, Stop Killer Robots and many states seek a binding treaty; others argue existing international humanitarian law suffices or favor non-binding measures."
     ],
     pro:[
      "**Legal questions.** Can systems comply with distinction, proportionality and precaution? Who is responsible when they fail? The report keeps the principle that responsibility cannot be transferred to machines.",
      "**Definitions.** Disputes over characterization (what counts as autonomous, what as lethal) shape what any ban would cover.",
      "**Forum choice.** The CCW works by consensus; some states and NGOs have pressed to take negotiations to the General Assembly if the CCW stalls. Avoid predicting the outcome.",
      {warn:"This is a fast-moving topic. Check the date of every source and the CCW Review Conference’s final document."}
     ]
    },
    related:["conventional-arms-control","international-law","terrorism-ir", "tas-ai-rules-compared"],
    sources:[{t:"Opinio Juris symposium, “Rolling Towards Consensus for the 2026 GGE LAWS Report”, 9 October 2026", url:"https://opiniojuris.org/2026/10/09/symposium-on-the-ccw-gge-laws-obstacles-avoided-rolling-towards-consensus-for-the-2026-gge-laws-report/"}],
    checked:"2026-11"},

   {id:"asia-pacific-security-architecture", title:"Asia-Pacific security architecture", aka:["hub and spoke","ASEAN-centered forums","Indo-Pacific security"], tags:["Asia","security","regions"],
    summary:"The layers of regional security: US bilateral alliances, other alignments, minilaterals such as the Quad and AUKUS, and ASEAN-centered forums.",
    levels:{
     starter:[
      "Asia has no single security organization like NATO. Instead it has layers: bilateral alliances (mostly with the United States), small groups of states (minilaterals), and wider forums convened by ASEAN.",
      "The US system of separate treaties with the Philippines, Australia and New Zealand, Japan, South Korea and Thailand is called **hub and spoke**. China and Russia each have treaties with North Korea.",
      "Forums such as the ASEAN Regional Forum (1994), the East Asia Summit (2005) and ADMM-Plus (2010) bring rivals to the same table.",
      {key:"Asia’s architecture is many overlapping arrangements, and most states belong to several."}
     ],
     builder:[
      "**Why no NATO?** Hemmer and Katzenstein (2002) point to identity; Cha (2009–10, 2016) points to Washington’s wish to control its allies.",
      "**Forums.** The ARF has 27 participants and aims at confidence-building and preventive diplomacy. The EAS brings together ASEAN and eight partners, and ADMM-Plus the defense ministers of the same group. The Shangri-La Dialogue (run by the IISS since 2002) is a Track 1.5 meeting, where officials and experts talk informally.",
      "**Debate.** Jones and Smith (2007) saw “process, not progress”. Johnston (2008) found that socialization in forums changed Chinese officials’ views. Acharya argued that the ASEAN way helped keep peace among members.",
      "**Minilaterals.** These include the Quad (revived in 2017, with leaders’ summits from 2021) and AUKUS (2021). Members describe them as supporting a rules-based region; China’s government calls them Cold War-style blocs."
     ],
     pro:[
      "**Latticework.** US allies increasingly cooperate with each other (US–Japan–South Korea, US–Japan–Philippines; Japan’s reciprocal access agreements with Australia and the Philippines).",
      "**Hedging.** Many Southeast Asian states avoid choosing sides (Kuik’s hedging; see {{security-dilemma}}).",
      "**Lenses.** Realists see balancing; liberals see institutions reducing uncertainty; constructivists see norms of consultation; critical scholars ask whose security, for example Pacific Island states that call climate change their greatest threat.",
      {tip:"Date every membership list: ASEAN admitted Timor-Leste in 2025, and groupings change."}
     ]
    },
    related:["us-japan-alliance","korean-peninsula-security","cross-strait-relations","south-china-sea-disputes","regional-security-complex-theory","regional-organizations"],
    read:[{book:"dbb", where:"Chapter 2, section 2 “Asia and Oceania”"}],
    sources:[{t:"RNZ (Reuters), “US says Pentagon review sees opportunities to strengthen AUKUS submarine deal”, 5 December 2025", url:"https://www.rnz.co.nz/news/world/580971/us-says-pentagon-review-sees-opportunities-to-strengthen-aukus-submarine-deal"},{t:"Philippine Department of Foreign Affairs, exchange of diplomatic notes on the entry into force of the Japan–Philippines Reciprocal Access Agreement (September 2025)", url:"https://dfa.gov.ph/dfa-news/dfa-releasesupdate/37027-philippines-japan-exchange-diplomatic-notes-on-entry-into-force-of-the-reciprocal-access-agreement"},{t:"CGTN, “Chinese Foreign Ministry: Asia-Pacific region needs no military bloc” (8 July 2024)", url:"https://news.cgtn.com/news/2024-07-08/Chinese-Foreign-Ministry-Asia-Pacific-region-needs-no-military-bloc-1v4plIVVQ8U/p.html"},{t:"ABS-CBN, “PH-Japan defense pact ‘none of China’s business’: Teodoro” (10 July 2024)", url:"https://abs-cbn.com/news/2024/7/10/ph-japan-defense-pact-none-of-china-s-business-teodoro-1646"}],
    checked:"2026-11"},

   {id:"korean-peninsula-security", title:"Korean Peninsula security (as of November 2026)", aka:["inter-Korean relations","North Korean nuclear issue","Korean armistice"], tags:["Asia","security","nuclear"],
    summary:"The armistice of 1953, North Korea’s nuclear program, the record of talks and sanctions, and the main governments’ positions as of November 2026.",
    levels:{
     starter:[
      "The Korean War (1950–53) stopped with an **armistice**, not a peace treaty. The two Koreas have been divided ever since.",
      "North Korea has developed nuclear weapons, carrying out six tests between 2006 and 2017, and is under UN sanctions. Several rounds of talks, including summits with the United States in 2018 and 2019, have not produced a lasting agreement.",
      "As of November 2026, North Korea describes the two Koreas as separate, hostile states, while South Korea’s government seeks to restore dialogue.",
      {key:"Describe each government’s position in its own terms, with the date."}
     ],
     builder:[
      "**Armistice.** It was signed on July 27, 1953, by the commanders of the UN Command, the Korean People’s Army and the Chinese People’s Volunteers; South Korea did not sign.",
      "**Talks.** The Six-Party Talks (2003–2009) brought together the two Koreas, China, Japan, Russia and the United States. US and North Korean leaders met at summits in Singapore (June 2018) and Hanoi (February 2019).",
      "**Sanctions.** Security Council sanctions have applied since resolution 1718 (2006). In 2024 a Russian veto ended the panel of experts’ mandate.",
      "**Positions.** North Korea says its nuclear weapons deter US hostility and are not negotiable. South Korea’s President Lee Jae-myung (since June 2025) seeks to reduce military tensions and restore dialogue; in October 2026 he urged the North to resume talks while pledging a stronger military. The United States and Japan state that their goal is complete denuclearization, and Japan also stresses the abductions. China calls for dialogue and stability and opposes war or chaos on the peninsula."
     ],
     pro:[
      "**Russia–North Korea.** A treaty with a mutual assistance clause was signed in June 2024; governments and analysts debate its effects on sanctions and regional security.",
      "**Theory.** Realists stress regime survival and deterrence; liberals ask why institutions and sanctions failed; constructivists examine identity and ontological security (a state’s need for a stable sense of who it is); critical scholars examine the humanitarian effects of sanctions.",
      "**Sources.** Use official statements (KCNA for North Korea, foreign ministry websites for others), UN documents and specialist trackers; read each as a position.",
      {warn:"Events move quickly; check the latest statements before writing."}
     ]
    },
    related:["asia-pacific-security-architecture","nuclear-weapons","npt-regime","japan-and-neighbours"],
    sources:[{t:"The Star (Reuters), “South Korea’s Lee urges North Korea to restore dialogue, pledges military buildup”, 1 October 2026", url:"https://www.thestar.com.my/news/world/2026/10/01/south-korea039s-lee-urges-north-korea-to-restore-dialogue-pledges-military-buildup"}],
    checked:"2026-11"},

   {id:"cross-strait-relations", title:"Cross-Strait relations (as of November 2026)", aka:["Taiwan Strait","China–Taiwan relations","one China"], tags:["Asia","security","sovereignty"],
    summary:"The history since 1949, resolution 2758, and the stated positions of the PRC, Taiwan, the United States and Japan, with the vocabulary to use neutrally.",
    levels:{
     starter:[
      "In 1949, after losing China’s civil war, the government of the Republic of China (ROC) moved to Taiwan. The Communist Party founded the People’s Republic of China (PRC) in Beijing.",
      "The PRC says Taiwan is part of China and seeks unification. Taiwan’s government says the ROC is a sovereign state not subordinate to the PRC. Most countries recognize the PRC and keep unofficial ties with Taiwan.",
      "Words carry positions here: “reunification”, “unification”, “independence” and “status quo” each tell you whose view is being expressed.",
      {key:"Attribute every claim to the government that makes it."}
     ],
     builder:[
      "**Resolution 2758 (1971).** It recognized the PRC’s representatives as China’s only legitimate representatives at the UN. The PRC says it settled Taiwan’s status; Taiwan’s government and some others say it did not address it.",
      "**PRC.** The PRC holds the one-China principle. Its stated aim is peaceful reunification, without renouncing force (Anti-Secession Law, 2005).",
      "**Taiwan.** President Lai Ching-te (since May 2024) says the ROC and PRC are not subordinate to each other. Taiwan’s parties differ: the Kuomintang (KMT) accepts the “1992 Consensus”, while Lai’s Democratic Progressive Party (DPP) does not.",
      "**United States.** The US has a one China policy based on the three joint communiqués and the Taiwan Relations Act (1979), and it opposes unilateral changes to the status quo.",
      "**Japan.** In the 1972 Joint Communiqué, Japan “fully understands and respects” the PRC’s position."
     ],
     pro:[
      "**Recognition.** As of mid-2026, 12 states recognized the ROC (Reuters factbox, May 2026): Belize, Guatemala, Paraguay, Haiti, Saint Kitts and Nevis, Saint Lucia, Saint Vincent and the Grenadines, the Marshall Islands, Palau, Tuvalu, Eswatini and the Holy See.",
      "**Analytical lenses.** Scholars study deterrence and the military balance, economic interdependence across the Strait, identity change in Taiwan (survey data on identity are often cited), and international law and recognition.",
      "**Policy vocabulary.** Distinguish the PRC’s “one-China **principle**” from the US and others’ “one China **policy**”: they are not the same.",
      {warn:"Do not predict; describe stated positions and verifiable events with dates."}
     ]
    },
    related:["asia-pacific-security-architecture","japan-and-neighbours","sovereignty"],
    sources:[{t:"ThePrint (Reuters), “Factbox: Taiwan’s 12 remaining diplomatic allies”, 2 May 2026", url:"https://theprint.in/world/factbox-taiwans-12-remaining-diplomatic-allies/2920395/"}],
    checked:"2026-11"},

   {id:"south-china-sea-disputes", title:"South China Sea disputes (as of November 2026)", aka:["South China Sea","Spratly and Paracel disputes","code of conduct"], tags:["Asia","security","maritime"],
    summary:"Who claims what, the 2016 arbitral award in brief, gray-zone incidents and the code of conduct negotiations.",
    levels:{
     starter:[
      "The South China Sea holds busy shipping lanes, fisheries and possible oil and gas. Six governments make overlapping claims to its islands, reefs and waters: the PRC, Taiwan, Vietnam, the Philippines, Malaysia and Brunei.",
      "The PRC and Taiwan base their claims on a dashed line first drawn in the 1940s. In 2016 an arbitral tribunal, in a case brought by the Philippines, ruled against China’s claim to historic rights within the line; China’s government rejected the ruling.",
      "Today most incidents involve coast guards and fishing fleets rather than navies: what analysts call **gray-zone** activity.",
      {key:"Use each side’s names for features and attribute each claim."}
     ],
     builder:[
      "**Claims.** The PRC and Taiwan claim on the basis of the dashed line. Vietnam claims the Paracels and Spratlys, and the Philippines claims parts of the Spratlys and Scarborough Shoal. Malaysia and Brunei claim features and waters off Borneo. Indonesia claims no features but objects where the line overlaps its EEZ.",
      "**Law.** UNCLOS and the 2016 award are covered in Unit 10.",
      "**Diplomacy.** ASEAN and China signed the non-binding Declaration on the Conduct of Parties (2002) and have negotiated a code of conduct for years. The Philippines aimed to conclude it during its 2026 ASEAN chairmanship; at the May 2026 summit leaders renewed calls for self-restraint (GMA News), and officials hoped to finalize the code at the Manila summit in November 2026, but on November 15 the talks ended without a conclusion: about 80% of a draft was tentatively agreed, whether the code would be binding was still disputed, and no new deadline was set (Al Jazeera).",
      "**Positions.** China’s government says it has sovereignty over the islands and adjacent waters and rejects the 2016 award; the Philippines’ government calls the award final and binding. The Philippines and Vietnam reject China’s claims and accuse China of coercion; China accuses them of provocation. The United States says it takes no position on sovereignty but supports freedom of navigation and the 2016 award."
     ],
     pro:[
      "**Gray zone.** Coast guard and maritime militia vessels, water cannon and blockades of resupply missions, for example at Second Thomas Shoal, stay below the threshold of armed conflict.",
      "**Theory.** Realists see a power transition at sea; liberals examine institutions and the code of conduct; constructivists study nationalism and maps; legal scholars debate compliance with the award.",
      "**Sources.** Use official statements, ASEAN chairman’s statements, and trackers such as CSIS’s Asia Maritime Transparency Initiative (read as one research center’s view).",
      {warn:"As of mid-November 2026 the code of conduct had not been concluded; check the latest ASEAN statements."}
     ]
    },
    related:["asia-pacific-security-architecture","international-law","japan-and-neighbours"],
    sources:[{t:"GMA News, “ASEAN leaders renew call for self-restraint in South China Sea”, 9 May 2026", url:"https://gmanetwork.com/news/topstories/nation/987051/asean-leaders-renew-call-for-self-restraint-in-south-china-sea/story"},{t:"VCCI (from FMT), “South China Sea code of conduct set for November ASEAN summit”, July 2026", url:"https://en.aecvcci.vn/tin-tuc-n15590/south-china-sea-code-of-conduct-set-for-november-asean-summit.htm"}],
    checked:"2026-11"},

   {id:"mary-kaldor", title:"Mary Kaldor", aka:["Kaldor"], tags:["thinker","conflict","human security"],
    summary:"British scholar of war and global civil society who proposed the idea of “new wars” and championed human security.",
    levels:{
     starter:[
      "**Mary Kaldor** is a British scholar of war, peace and global governance, Professor Emeritus of Global Governance at the London School of Economics, where she has directed its Conflict Research Programme.",
      "She is best known for *New and Old Wars* (1999), which argued that wars after the Cold War, such as the war in Bosnia and Herzegovina, were a new type: fought over identity, mostly against civilians, financed by a global war economy.",
      "She has also been an activist: a founding member of European Nuclear Disarmament in the 1980s and a founder of the Helsinki Citizens’ Assembly."
     ],
     builder:[
      "**Key works.** *The Baroque Arsenal* (1981), on military technology; *New and Old Wars* (1999; third edition 2012); *Global Civil Society: An Answer to War* (2003); *Human Security* (2007); *International Law and New Wars* (with Christine Chinkin, 2017); *Global Security Cultures* (2018).",
      "**Human security.** She convened the group that wrote *A Human Security Doctrine for Europe* (the Barcelona Report, 2004) for the EU’s Javier Solana.",
      "**How scholars use her.** “New wars” is cited as an ideal type for wars of identity and predation, and as a policy argument for protecting civilians rather than defeating armies."
     ],
     pro:[
      "**Critics.** Kalyvas (2001) and others argued that the features of new wars were not new; she replied (2013) that the concept is a lens, not a claim of total novelty.",
      "**Security cultures.** Her later work describes competing “security cultures” (geopolitical, new wars, liberal peace, war on terror) that shape how actors respond to violence.",
      {tip:"Cite the edition you use; later editions (2006, 2012) add material on Iraq and Afghanistan."}
     ]
    },
    related:["new-wars-debate","human-security","peacebuilding"],
    sources:[{t:"RUSI: Professor Mary Kaldor", url:"https://www.rusi.org/people/kaldor"}],
    checked:"2026-11"},

   {id:"barbara-walter", title:"Barbara F. Walter", aka:["Walter"], tags:["thinker","civil war","peace"],
    summary:"American political scientist whose work on credible commitment explains why civil wars are hard to settle.",
    levels:{
     starter:[
      "**Barbara F. Walter** is the Rohr Professor of International Affairs at the University of California, San Diego.",
      "Her big idea is the **commitment problem** in civil wars: rebels asked to disarm fear that the government will break its promises once they cannot fight back. Peace deals succeed far more often, she found, when an outside power guarantees them."
     ],
     builder:[
      "**Key works.** “The Critical Barrier to Civil War Settlement” (*International Organization*, 1997); *Committing to Peace: The Successful Settlement of Civil Wars* (2002); *Reputation and Civil War* (2009), on why governments fight separatists to deter others; *How Civil Wars Start* (2022).",
      "**Peacekeeping research.** With Lise Morjé Howard and Virginia Page Fortna she reviewed the evidence that peacekeeping reduces violence (2021).",
      "**Public scholarship.** She co-founded the blog *Political Violence @ a Glance*."
     ],
     pro:[
      "**Influence.** Her commitment argument is now standard in bargaining theories of war and in UN thinking about guarantees, power-sharing and peacekeeping.",
      "**Debate.** *How Civil Wars Start* applies civil war risk factors, such as partial democracy and ethnic factionalism, to established democracies, including the United States; some scholars dispute how far the comparison holds.",
      {tip:"Pair Walter (commitment) with Stedman (spoilers) and Toft (victories) for a balanced seminar on war termination."}
     ]
    },
    related:["civil-war-termination","peace-operations","causes-of-war"],
    sources:[{t:"Walter, Howard & Fortna (2021), abstract on IDEAS/RePEc", url:"https://ideas.repec.org/a/cup/bjposi/v51y2021i4p1705-1722_20.html"}],
    checked:"2026-11"},

   {id:"severine-autesserre", title:"Séverine Autesserre", aka:["Autesserre"], tags:["thinker","peacebuilding","ethnography"],
    summary:"Scholar of peacebuilding whose ethnographies of the Congo and of interveners launched much of the local turn.",
    levels:{
     starter:[
      "**Séverine Autesserre** is a professor of political science at Barnard College, Columbia University, who studies peacebuilding through long fieldwork, especially in the eastern Democratic Republic of the Congo, where she has traveled since 2001.",
      "Her argument in plain words: international peacebuilders often look at national politics and miss the local conflicts (over land, chiefs, local power) that keep violence going, and their own everyday habits get in the way."
     ],
     builder:[
      "**Key works.** *The Trouble with the Congo: Local Violence and the Failure of International Peacebuilding* (2010; Grawemeyer Award 2012); *Peaceland: Conflict Resolution and the Everyday Politics of International Intervention* (2014); *The Frontlines of Peace: An Insider’s Guide to Changing the World* (2021).",
      "**Method.** Ethnography of interveners as well as of local people, with comparative research in places such as Burundi, Cyprus, South Sudan and Timor-Leste."
     ],
     pro:[
      "**Influence.** Her work is central to the local turn and to debates on the culture of international organizations.",
      "**Critiques.** Some scholars warn that “local” approaches can idealize local actors; others ask how far ethnographic findings generalize. Pair her with quantitative studies of peacekeeping for a full picture.",
      {tip:"*Peaceland* is a model of how to study an organization’s everyday practices for a research paper."}
     ]
    },
    related:["liberal-peace-debate","peace-operations","ir-fieldwork"],
    sources:[{t:"Barnard College: Séverine Autesserre", url:"https://barnard.edu/profiles/severine-autesserre"}],
    checked:"2026-11"},

   {id:"sadako-ogata", title:"Ogata Sadako", aka:["Sadako Ogata","緒方貞子"], tags:["thinker","human security","refugees","Japan"],
    summary:"Japanese scholar and UN High Commissioner for Refugees (1991–2000) who co-chaired the Commission on Human Security.",
    levels:{
     starter:[
      "**Ogata Sadako** (1927–2019) was a Japanese scholar and international official. From 1991 to 2000 she was UN High Commissioner for Refugees, the first woman to lead the agency, during crises in Iraq, the Balkans, the Great Lakes region of Africa and East Timor.",
      "She later co-chaired, with the economist Amartya Sen, the Commission on Human Security, and became president of the Japan International Cooperation Agency (JICA), where she linked human security to development aid."
     ],
     builder:[
      "**Scholar.** Her doctoral research at the University of California, Berkeley became *Defiance in Manchuria* (1964), on Japanese foreign policy in 1931–32.",
      "**Human security.** The Commission’s report *Human Security Now* (2003) combined protection (from the top down) and empowerment (from the bottom up), and covered both freedom from fear and freedom from want.",
      "**Memoir.** *The Turbulent Decade* (2005) recounts her years at UNHCR."
     ],
     pro:[
      "**Practice.** At UNHCR she oversaw decisions such as assisting internally displaced people inside Iraq in 1991, extending the agency’s work beyond refugees who had crossed borders, a precedent debated by scholars of humanitarianism.",
      "**Japan’s diplomacy.** She is often cited as a figure who gave Japan’s human security policy international credibility.",
      {tip:"She is a good case for thinking about how individuals and norm entrepreneurs shape international organizations."}
     ]
    },
    related:["human-security","critical-security-studies","japan-development-cooperation","refugees-and-displacement"],
    sources:[{t:"UN News, “Tributes for ‘role model’ former UN refugee agency chief, Sadako Ogata”, October 2019", url:"https://news.un.org/en/story/2019/10/1050171"},{t:"MOFA Japan, Chronology of activities related to Human Security", url:"https://www.mofa.go.jp/policy/human_secu/chronology.html"}],
    checked:"2026-11"}
  ],
  terms:[
   {id:"traditional-security-studies", term:"Traditional security studies", def:"The approach that treats security as the protection of the state from mainly military threats. Walt (1991) defined the field as the study of the threat, use and control of military force.", codex:"critical-security-studies"},
   {id:"critical-security-studies", term:"Critical security studies", def:"A family of approaches (Copenhagen, Welsh, Paris, feminist, postcolonial) that question whose security counts and who decides what is a threat.", codex:"critical-security-studies"},
   {id:"copenhagen-school", term:"Copenhagen School", def:"The approach of Buzan, Wæver and others that studies security as a speech act (securitization) across several sectors.", codex:"securitization-theory"},
   {id:"welsh-school", term:"Welsh School (Aberystwyth School)", def:"The approach of Ken Booth and Richard Wyn Jones that defines security as emancipation, drawing on Frankfurt School Critical Theory.", codex:"critical-security-studies"},
   {id:"paris-school", term:"Paris School", def:"An approach associated with Didier Bigo that studies security as the everyday practices of police, border and intelligence professionals.", codex:"critical-security-studies"},
   {id:"feminist-security-studies", term:"Feminist security studies", def:"Research that asks how gender shapes who is protected, who is threatened and who is silenced, and treats the state itself as a possible source of insecurity.", codex:"critical-security-studies"},
   {id:"freedom-from-fear", term:"Freedom from fear", def:"The narrow version of human security, focused on protecting people from violence such as landmines, child soldiering and mass atrocities; championed by Canada and Norway.", codex:"human-security"},
   {id:"freedom-from-want", term:"Freedom from want", def:"The broad version of human security, which adds poverty, disease and disasters; championed by Japan.", codex:"human-security"},
   {id:"non-traditional-security", term:"Non-traditional security", def:"A term common in Asian scholarship and policy for non-military threats such as disease, disasters, migration and environmental change.", codex:"critical-security-studies"},
   {id:"regional-security-complex", term:"Regional security complex", def:"A group of states whose security concerns are so linked that they cannot be analyzed apart from each other (Buzan and Wæver, 2003).", codex:"regional-security-complex-theory"},
   {id:"greed-and-grievance", term:"Greed versus grievance", def:"The debate over whether civil wars are better explained by rebels’ opportunity to profit or by political and economic grievances.", codex:"civil-war-onset"},
   {id:"feasibility-hypothesis", term:"Feasibility hypothesis", def:"Collier, Hoeffler and Rohner’s argument (2009) that where rebellion is financially and militarily feasible it will occur, whatever its motive.", codex:"civil-war-onset"},
   {id:"resource-curse", term:"Resource curse", def:"The pattern in which countries rich in natural resources, especially oil, tend to have weaker institutions, more corruption or more conflict than expected.", codex:"civil-war-onset"},
   {id:"new-wars", term:"New wars", def:"Kaldor’s term (1999) for wars fought over identity by networks of state and non-state actors, mostly against civilians, financed by a globalized war economy.", codex:"new-wars-debate"},
   {id:"war-economy", term:"War economy", def:"The ways an armed conflict is financed and sustained, such as looting, smuggling, taxation of trade, diaspora remittances and diverted aid.", codex:"new-wars-debate"},
   {id:"selective-violence", term:"Selective violence", def:"Violence targeted at particular individuals, often on the basis of local information, used by armed groups to control territory and deter defection (Kalyvas).", codex:"new-wars-debate"},
   {id:"commitment-problem", term:"Commitment problem", def:"A situation in which a party cannot credibly promise to keep a deal in the future, for example when rebels fear a government will cheat once they have disarmed.", codex:"civil-war-termination"},
   {id:"spoiler", term:"Spoiler", def:"A leader or group that uses violence to undermine a peace process threatening its power or interests; Stedman distinguished limited, greedy and total spoilers.", codex:"civil-war-termination"},
   {id:"conflict-trap", term:"Conflict trap", def:"The cycle in which war leaves poverty, armed groups and grievances that make further war more likely.", codex:"civil-war-termination"},
   {id:"conflict-recurrence", term:"Conflict recurrence", def:"The return of armed conflict in a country after a previous war has ended.", codex:"civil-war-termination"},
   {id:"peace-operation", term:"Peace operation", def:"A broad term for missions that observe ceasefires, keep or build peace, protect civilians or administer territory, whether led by the UN, a regional body or a coalition.", codex:"peace-operations"},
   {id:"multidimensional-peacekeeping", term:"Multidimensional peacekeeping", def:"Peacekeeping that adds civilian tasks such as elections, policing, human rights and refugee return to military ones.", codex:"peace-operations"},
   {id:"robust-peacekeeping", term:"Robust peacekeeping", def:"Peacekeeping authorized to use force, beyond self-defense, to defend its mandate and protect civilians.", codex:"peace-operations"},
   {id:"protection-of-civilians", term:"Protection of civilians (PoC)", def:"A peacekeeping task, mandated since 1999, to protect civilians under threat of physical violence.", codex:"peace-operations"},
   {id:"transitional-administration", term:"Transitional administration", def:"A mission in which the UN temporarily exercises governmental authority over a territory, as in Kosovo and East Timor in 1999.", codex:"peace-operations"},
   {id:"ddr", term:"DDR (disarmament, demobilization and reintegration)", def:"The process of collecting fighters’ weapons, disbanding armed units and helping former combatants return to civilian life.", codex:"peacebuilding"},
   {id:"security-sector-reform", term:"Security sector reform (SSR)", def:"Rebuilding a country’s army, police, intelligence and courts so that they are effective and under civilian, accountable control.", codex:"peacebuilding"},
   {id:"liberal-peace", term:"Liberal peace", def:"The model of peacebuilding that promotes elections, market economies, human rights and the rule of law in war-torn societies.", codex:"liberal-peace-debate"},
   {id:"hybrid-peace", term:"Hybrid peace", def:"Mac Ginty’s term for the mix of international and local practices, institutions and power that emerges after intervention.", codex:"liberal-peace-debate"},
   {id:"local-turn", term:"Local turn", def:"The shift in peace research toward local actors, conflicts and everyday practices, rather than national elites and international templates.", codex:"liberal-peace-debate"},
   {id:"everyday-peace", term:"Everyday peace", def:"Mac Ginty’s term for the small, routine acts by which people avoid or reduce violence in divided societies.", codex:"liberal-peace-debate"},
   {id:"women-peace-and-security", term:"Women, Peace and Security (WPS)", def:"The UN Security Council agenda, begun with resolution 1325 (2000), on women’s participation and protection in conflict and peace processes.", codex:"women-peace-and-security"},
   {id:"unscr-1325", term:"Resolution 1325", def:"UN Security Council resolution of October 31, 2000, the first to link women’s experiences of conflict to international peace and security.", codex:"women-peace-and-security"},
   {id:"wps-national-action-plan", term:"National action plan (WPS)", def:"A government’s plan for implementing the Women, Peace and Security resolutions; more than 100 countries have one.", codex:"women-peace-and-security"},
   {id:"nuclear-weapon-state", term:"Nuclear-weapon state (NPT)", def:"In the NPT, a state that manufactured and exploded a nuclear device before January 1, 1967: the United States, Russia (as the Soviet Union’s successor), the United Kingdom, France and China.", codex:"npt-regime"},
   {id:"npt-review-conference", term:"NPT review conference", def:"The meeting held every five years by NPT parties to review the treaty and agree, by consensus, on a final document.", codex:"npt-regime"},
   {id:"humanitarian-initiative", term:"Humanitarian initiative", def:"The movement of states and NGOs that reframed nuclear weapons around their humanitarian consequences, leading to the TPNW.", codex:"tpnw"},
   {id:"tpnw", term:"TPNW", def:"The Treaty on the Prohibition of Nuclear Weapons: adopted 2017, in force 2021; bans nuclear weapons for its parties. No nuclear-armed state has joined.", codex:"tpnw"},
   {id:"extended-deterrence", term:"Extended deterrence", def:"A state’s threat to retaliate on behalf of its allies, often called a nuclear umbrella.", codex:"nuclear-deterrence-debate"},
   {id:"stability-instability-paradox", term:"Stability–instability paradox", def:"Snyder’s argument (1965) that stable nuclear deterrence can make limited, lower-level conflict more likely.", codex:"nuclear-deterrence-debate"},
   {id:"nuclear-taboo", term:"Nuclear taboo", def:"Tannenwald’s argument that a normative prohibition, together with deterrence, helps explain the non-use of nuclear weapons since 1945.", codex:"nuclear-deterrence-debate"},
   {id:"arms-trade-treaty", term:"Arms Trade Treaty (ATT)", def:"A treaty adopted in 2013 and in force since 2014 that regulates international transfers of conventional arms and bans transfers for use in genocide or war crimes.", codex:"conventional-arms-control"},
   {id:"small-arms-light-weapons", term:"Small arms and light weapons (SALW)", def:"Weapons that one or a few people can carry and use, such as rifles and machine guns; governed mainly by a UN Programme of Action (2001).", codex:"conventional-arms-control"},
   {id:"lethal-autonomous-weapons", term:"Lethal autonomous weapons systems (LAWS)", def:"Weapons that, once activated, select and engage targets without further human intervention; under discussion in the CCW since 2014.", codex:"autonomous-weapons-governance"},
   {id:"meaningful-human-control", term:"Meaningful human control", def:"A standard proposed by campaigners for how much human control the use of autonomous weapons should require. The 2026 CCW expert report instead speaks of context-appropriate human judgment and control.", codex:"autonomous-weapons-governance"},
   {id:"counter-terrorism", term:"Counter-terrorism", def:"Policies to prevent and respond to terrorism, from policing and sanctions to military force. At the UN it includes Security Council sanctions regimes and the General Assembly’s 2006 Global Strategy.", codex:"terrorism-ir"},
   {id:"preventing-violent-extremism", term:"Preventing violent extremism (PVE)", def:"An approach, promoted by the UN from 2015, that addresses the conditions that drive recruitment to violent groups rather than only security measures.", codex:"terrorism-ir"},
   {id:"hub-and-spoke", term:"Hub and spoke", def:"The US system of separate bilateral alliances in Asia (the hub in Washington, spokes to Japan, South Korea, the Philippines, Australia and Thailand).", codex:"asia-pacific-security-architecture"},
   {id:"asean-regional-forum", term:"ASEAN Regional Forum (ARF)", def:"A security dialogue convened by ASEAN since 1994, with 27 participants, aiming at confidence-building and preventive diplomacy.", codex:"asia-pacific-security-architecture"},
   {id:"east-asia-summit", term:"East Asia Summit (EAS)", def:"A leaders’ forum since 2005 of ASEAN members and eight partners, including China, India, Japan, Russia and the United States.", codex:"asia-pacific-security-architecture"},
   {id:"admm-plus", term:"ADMM-Plus", def:"The ASEAN Defence Ministers’ Meeting with eight partner countries, since 2010, for practical cooperation such as disaster relief and maritime security.", codex:"asia-pacific-security-architecture"},
   {id:"quad", term:"Quad", def:"The Quadrilateral Security Dialogue of Australia, India, Japan and the United States, revived in 2017; a grouping without a treaty of alliance.", codex:"asia-pacific-security-architecture"},
   {id:"aukus", term:"AUKUS", def:"A partnership of Australia, the United Kingdom and the United States, announced in 2021, to provide Australia with nuclear-powered submarines and develop advanced technologies.", codex:"asia-pacific-security-architecture"},
   {id:"korean-armistice", term:"Korean Armistice Agreement", def:"The agreement of July 27, 1953, that halted the Korean War, signed by the UN Command, the Korean People’s Army and the Chinese People’s Volunteers. No peace treaty has followed.", codex:"korean-peninsula-security"},
   {id:"six-party-talks", term:"Six-Party Talks", def:"Negotiations from 2003 to 2009 on North Korea’s nuclear program among the two Koreas, China, Japan, Russia and the United States.", codex:"korean-peninsula-security"},
   {id:"one-china-principle", term:"One-China principle", def:"The PRC’s position that there is one China, that Taiwan is part of it, and that the PRC government is China’s sole legitimate government.", codex:"cross-strait-relations"},
   {id:"one-china-policy", term:"One China policy", def:"The policy of the United States and others of recognizing the PRC while acknowledging or noting its position on Taiwan. It differs from country to country and from the PRC’s principle.", codex:"cross-strait-relations"},
   {id:"code-of-conduct-scs", term:"Code of conduct (South China Sea)", def:"A set of rules that ASEAN and China have negotiated for years to manage tensions in the South China Sea. It was still not concluded after the November 2026 Manila meetings, partly because they disagree on whether it should be legally binding.", codex:"south-china-sea-disputes"},
   {id:"grey-zone", term:"Gray-zone activity", def:"Coercive actions below the threshold of armed conflict, such as coast guard blockades, water cannon or maritime militia swarms.", codex:"south-china-sea-disputes"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"e4u12-q01", lesson:"e4u12-l1", level:1, q:"Who defined security studies as “the study of the threat, use, and control of military force”?", options:[
     {t:"Stephen Walt (1991)", ok:true, why:"Walt wrote this in “The Renaissance of Security Studies”, where he defended a narrow field."},
     {t:"Ken Booth (1991)", why:"Booth argued for the opposite, a wider view of security as emancipation."},
     {t:"Barry Buzan (1983)", why:"In *People, States and Fear*, Buzan widened security to several sectors."},
     {t:"Ole Wæver (1995)", why:"Wæver developed securitization theory, which widens the field."}]},
   {id:"e4u12-q02", lesson:"e4u12-l1", level:2, q:"A government calls water scarcity “an existential threat to the nation” and suspends environmental review of a dam. Which approach is best suited to analyzing this move?", options:[
     {t:"Securitization theory", ok:true, why:"The Copenhagen School calls this a securitizing move. An actor presents an issue as an existential threat, and this justifies extraordinary measures."},
     {t:"Traditional security studies", why:"A traditional scholar would mainly ask about military threats. They wouldn’t ask how a non-military issue is framed as security."},
     {t:"The democratic peace", why:"The democratic peace is about wars between democracies, and it doesn’t deal with framing."},
     {t:"Regime theory", why:"Regime theory studies how states cooperate through institutions. It doesn’t ask how threats are constructed."}]},
   {id:"e4u12-q03", lesson:"e4u12-l1", level:1, q:"Which school defines security as emancipation?", options:[
     {t:"The Welsh School", ok:true, why:"Booth (1991) and Wyn Jones (1999) belong to the Welsh (Aberystwyth) School, and they drew on Critical Theory."},
     {t:"The Paris School", why:"The Paris School studies what security professionals do in practice."},
     {t:"The Copenhagen School", why:"The Copenhagen School studies securitization, and it often prefers desecuritization."},
     {t:"Structural realism", why:"Structural realists look at how states survive in anarchy."}]},
   {id:"e4u12-q04", lesson:"e4u12-l1", level:2, q:"Priya argues that in her case study the main threats to the state come from insurgencies and contested borders inside the country rather than from foreign armies. Whose work supports this framing?", options:[
     {t:"Mohammed Ayoob’s security predicament", ok:true, why:"In *The Third World Security Predicament* (1995), Ayoob argued that many postcolonial states face mainly internal threats, because their state-building is incomplete."},
     {t:"Stephen Walt’s balance of threat", why:"Walt’s theory is about alliances against external threats."},
     {t:"Mahbub ul Haq’s Human Development Index", why:"The index measures development. It doesn’t explain why a state is insecure."},
     {t:"Nina Tannenwald’s nuclear taboo", why:"Tannenwald’s work is about why nuclear weapons haven’t been used."}]},
   {id:"e4u12-q05", lesson:"e4u12-l1", level:1, q:"Which country championed the “freedom from want” version of human security, including a UN trust fund set up in 1999?", options:[
     {t:"Japan", ok:true, why:"Prime Minister Obuchi announced the contribution in December 1998, and the trust fund was set up in March 1999."},
     {t:"Canada", why:"Canada championed the narrower version, freedom from fear."},
     {t:"Norway", why:"Norway worked with Canada on the narrower agenda."},
     {t:"The United States", why:"The US wasn’t one of the leading champions of human security."}]},
   {id:"e4u12-q06", lesson:"e4u12-l1", level:3, q:"A report argues that “everything from unemployment to obesity is a human security threat requiring urgent action.” Which critique would Roland Paris most likely make?", options:[
     {t:"The concept is too broad to set priorities or test claims", ok:true, why:"Paris (2001) argued that human security was politically attractive but too broad to be useful for analysis."},
     {t:"Human security is just a cover for keeping nuclear deterrence", why:"Paris didn’t make this argument."},
     {t:"Only states can be referent objects", why:"Paris didn’t defend a strictly state-centric view. He criticized how broad the idea was, and how useful."},
     {t:"Human security has never influenced any policy", why:"Paris acknowledged that the idea had political appeal. He was worried about its use in analysis."}]},
   {id:"e4u12-q07", lesson:"e4u12-l1", level:1, q:"What did UN General Assembly resolution 66/290 (2012) say about human security and force?", options:[
     {t:"Human security does not entail the threat or use of force", ok:true, why:"The common understanding keeps human security separate from coercive intervention."},
     {t:"Human security requires military intervention where necessary", why:"The resolution says the opposite."},
     {t:"Human security replaces state security", why:"The resolution says that human security doesn’t replace state security."},
     {t:"Human security applies only in wartime", why:"The resolution doesn’t say this. It covers widespread challenges to survival, livelihood and dignity."}]},
   {id:"e4u12-q08", lesson:"e4u12-l1", level:2, q:"In regional security complex theory, what is an “insulator”?", options:[
     {t:"A state between complexes that separates or absorbs their dynamics", ok:true, why:"In Buzan and Wæver’s account, Afghanistan is an insulator at the edge of South Asia."},
     {t:"A great power that suppresses a region’s dynamics", why:"When a great power does this, the theory calls it overlay."},
     {t:"An international organization that mediates disputes", why:"The theory doesn’t use the word in this way."},
     {t:"A neutral state with no armed forces", why:"A state is an insulator because of where it is, between complexes. It doesn’t have to be neutral."}]},
   {id:"e4u12-q09", lesson:"e4u12-l1", level:3, q:"Mei is writing about the Mekong. She wants to show both upstream and downstream views without taking sides. Which sentence best does this?", options:[
     {t:"“China’s government says its dams bring clean power and dry-season water; some downstream researchers and communities say they alter flows and fisheries.”", ok:true, why:"The sentence says who holds each position, and it doesn’t judge which one is right."},
     {t:"“China’s dams are destroying the Mekong’s fisheries, and downstream communities are paying the price.”", why:"This sentence states a contested claim as fact and doesn’t say who makes it."},
     {t:"“Both sides make claims, but the evidence clearly shows that the dams bring clean power and that downstream complaints about flows and fisheries are exaggerated.”", why:"The sentence mentions both sides, but then it decides for one of them, without evidence or attribution."},
     {t:"“The Mekong has no security dimension.”", why:"This leaves out livelihoods and regional diplomacy, and it’s a judgment, too."}]},
   /* ---- Lesson 2 ---- */
   {id:"e4u12-q10", lesson:"e4u12-l2", level:1, q:"Which variable was central to Collier and Hoeffler’s “greed” argument?", options:[
     {t:"Primary commodity exports", ok:true, why:"They argued that rebels could loot these goods to pay for a war, so countries that depend on them are more at risk."},
     {t:"Ethnic and religious diversity", why:"Collier and Hoeffler found that diversity was a weak predictor, and so did Fearon and Laitin."},
     {t:"Democracy scores", why:"Democracy scores weren’t central to the greed argument."},
     {t:"Number of international borders", why:"The number of borders wasn’t a key variable in their model."}]},
   {id:"e4u12-q11", lesson:"e4u12-l2", level:2, q:"Suppose a study finds that oil-rich countries have more civil wars. Which interpretation would Fearon stress?", options:[
     {t:"Oil rents leave states weak and low in capacity", ok:true, why:"Fearon (2005) argued that commodity dependence shows more than rebel opportunity. States that live on rents don’t build capacity, so they stay weak."},
     {t:"Oil makes people greedier and so more willing to rebel", why:"Neither side in the debate made such a psychological claim."},
     {t:"Oil proves grievances don’t matter", why:"The finding alone doesn’t tell us why oil and war are linked, so it can’t rule out grievances."},
     {t:"Oil causes ethnic hatred", why:"Nobody in this debate suggests that oil works in this way."}]},
   {id:"e4u12-q12", lesson:"e4u12-l2", level:3, q:"Fatima finds that grievance measures predicted civil war poorly in an old study that used inequality between individuals across whole countries. What does later research suggest?", options:[
     {t:"Inequality between groups, not individuals, does predict conflict", ok:true, why:"Grievance may have been measured badly. Ethnic Power Relations data and research on horizontal inequality showed that exclusion and inequality between groups predict conflict."},
     {t:"Grievance never matters", why:"Later research found that some kinds of grievance do matter."},
     {t:"Inequality between individuals is still the best measure, so the old result stands", why:"Later research measured inequality in another way, and this explained conflict better."},
     {t:"Only greed explains war", why:"Most scholars now combine several explanations."}]},
   {id:"e4u12-q13", lesson:"e4u12-l2", level:1, q:"Who wrote “‘New’ and ‘Old’ Civil Wars: A Valid Distinction?” (2001)?", options:[
     {t:"Stathis Kalyvas", ok:true, why:"His article is the main critique of Kaldor’s argument."},
     {t:"Mary Kaldor", why:"Kaldor proposed the “new wars” argument, and this article questions it."},
     {t:"Paul Collier", why:"Collier worked on the economics of civil war."},
     {t:"Barbara Walter", why:"Walter works on commitment problems and settlements."}]},
   {id:"e4u12-q14", lesson:"e4u12-l2", level:2, q:"In Kalyvas’s *The Logic of Violence in Civil War*, why do armed groups often use violence against civilians?", options:[
     {t:"Selectively, to control territory and deter defection", ok:true, why:"Kalyvas argued that such violence is strategic, not mindless, and that it often relies on local people who denounce others."},
     {t:"Randomly, because civil wars are irrational and chaotic", why:"Kalyvas argued against this view."},
     {t:"Only because of ancient ethnic hatreds", why:"Kalyvas’s theory is about control and information, not hatreds."},
     {t:"To win international recognition", why:"Kalyvas didn’t make this argument."}]},
   {id:"e4u12-q15", lesson:"e4u12-l2", level:1, q:"According to Barbara Walter, what most helps civil war settlements get implemented?", options:[
     {t:"Third-party security guarantees", ok:true, why:"Rebels are afraid to disarm, and a guarantee from outside makes this less risky for them."},
     {t:"Holding elections immediately", why:"Walter wrote mainly about guarantees, and Paris warned about rushed elections."},
     {t:"Excluding rebels from government", why:"If rebels are excluded, the commitment problem gets worse."},
     {t:"Cutting all foreign aid", why:"Walter’s argument isn’t about foreign aid."}]},
   {id:"e4u12-q16", lesson:"e4u12-l2", level:3, q:"A rebel commander says: “If we hand in our guns, who will stop them arresting us next year?” Which concept and remedy fit best?", options:[
     {t:"A commitment problem; remedies include outside guarantees and power-sharing", ok:true, why:"The commander is afraid that the government will break its promise later. Walter explained this problem, and Hartzell and Hoddie suggested power-sharing as a remedy."},
     {t:"A spoiler problem; the remedy is to defeat the commander", why:"The commander isn’t trying to sabotage a deal. They’re afraid that the other side will break it."},
     {t:"The resource curse; the remedy is to nationalize the mines", why:"The commander is afraid of being arrested, and this has nothing to do with mines."},
     {t:"The stability–instability paradox; the remedy is nuclear deterrence", why:"This idea is about nuclear weapons, so it doesn’t fit here."}]},
   {id:"e4u12-q17", lesson:"e4u12-l2", level:2, q:"What did Monica Duffy Toft argue in *Securing the Peace* (2010)?", options:[
     {t:"Wars ended by victory recur less often than negotiated ones", ok:true, why:"Toft found this especially for rebel victories, which challenged the usual preference for settlements. She also stressed security sector reform."},
     {t:"Negotiated settlements always last longer than military victories", why:"Toft challenged this view."},
     {t:"Peacekeeping never matters", why:"Toft didn’t make this argument."},
     {t:"Civil wars cannot end", why:"Toft’s book is about how civil wars end."}]},
   {id:"e4u12-q18", lesson:"e4u12-l2", level:3, q:"Kenji wants to know whether violence rose near new mining sites in one district month by month. Which choice and reason are best?", options:[
     {t:"An event dataset such as UCDP GED or ACLED, because it records places and dates", ok:true, why:"These datasets record single events. Data by country and year are too coarse for monthly patterns within one district."},
     {t:"The UCDP/PRIO Armed Conflict Dataset, because it covers every conflict since 1946", why:"This dataset counts conflict-years for a whole country, not events in a district."},
     {t:"Ethnic Power Relations, because mines create ethnic groups", why:"EPR records which groups have access to power, not violent events."},
     {t:"No data exist for this question", why:"There are event datasets for questions like this."}]},
   /* ---- Lesson 3 ---- */
   {id:"e4u12-q19", lesson:"e4u12-l3", level:1, q:"Which is an example of a transitional administration?", options:[
     {t:"UNTAET in East Timor, 1999–2002", ok:true, why:"In East Timor, the UN itself governed the territory."},
     {t:"UNTSO in the Middle East, 1948", why:"UNTSO is a traditional observer mission."},
     {t:"UNFICYP in Cyprus", why:"UNFICYP is a traditional mission that watches a buffer zone."},
     {t:"The Quad", why:"The Quad isn’t a peace operation."}]},
   {id:"e4u12-q20", lesson:"e4u12-l3", level:3, q:"A critic writes: “Peacekeeping fails: wars restart more often where the UN deploys.” What is the strongest methodological reply?", options:[
     {t:"The UN deploys to harder cases, so raw comparisons are biased", ok:true, why:"Fortna made this argument about selection. Studies that account for it find that peacekeeping helps."},
     {t:"Wars never restart where the UN deploys, so the claim is false", why:"Some wars do restart where the UN deploys, so this reply is false."},
     {t:"Peacekeeping cannot be studied", why:"Researchers have studied peacekeeping extensively."},
     {t:"The critic must be biased", why:"This reply attacks the person and doesn’t deal with the method."}]},
   {id:"e4u12-q21", lesson:"e4u12-l3", level:1, q:"What did Hultman, Kathman and Shannon (2013) find?", options:[
     {t:"More UN troops are associated with fewer civilian deaths", ok:true, why:"They reported this for troops, and for UN police too, in the *American Journal of Political Science* in 2013."},
     {t:"Peacekeepers increase civilian deaths", why:"They found the opposite."},
     {t:"Only police matter, not troops", why:"They found that both troops and police were associated with fewer civilian deaths. Observers weren’t."},
     {t:"Peacekeeping has no measurable effect", why:"They found clear associations."}]},
   {id:"e4u12-q22", lesson:"e4u12-l3", level:2, q:"Roland Paris recommended “Institutionalization Before Liberalization” for countries after a war. What policy follows?", options:[
     {t:"Build institutions first, and liberalize later", ok:true, why:"Paris wanted effective institutions before rapid elections and market reforms. In a fragile state, rushed liberalization could start the conflict again."},
     {t:"Never hold elections after war", why:"Paris wanted to delay and prepare elections, not to give them up."},
     {t:"Hold elections and open markets as soon as fighting stops", why:"Paris advised the opposite."},
     {t:"Let markets replace institutions", why:"Paris didn’t argue for this."}]},
   {id:"e4u12-q23", lesson:"e4u12-l3", level:1, q:"What is hybrid peace, in Mac Ginty’s sense?", options:[
     {t:"A mix of international and local practices after intervention", ok:true, why:"After an intervention, international and local practices, institutions and power mix, and a new kind of peace emerges (Mac Ginty, *Security Dialogue*, 2010)."},
     {t:"A peace imposed by two great powers", why:"Mac Ginty’s concept isn’t about great powers."},
     {t:"A peacekeeping mission run jointly by the UN and a regional body", why:"People sometimes call such joint missions “hybrid”. Mac Ginty means the mix of practices that emerges after an intervention."},
     {t:"Peace between two hybrid regimes", why:"Mac Ginty’s concept isn’t about types of regimes."}]},
   {id:"e4u12-q24", lesson:"e4u12-l3", level:3, q:"Lucía’s report praises a donor for handing a peace project to “local partners” and then cutting its funding. A critic of the local turn would most likely say:", options:[
     {t:"“Local ownership” can let outsiders avoid cost and blame, and “the local” has its own elites", ok:true, why:"The donor hands over the project and also the cost and the responsibility. The local partners have their own elites and exclusions, too. These are the main warnings against romanticizing the local."},
     {t:"Local partners should never be involved, because only outside experts can build lasting peace", why:"No critic in this debate argues this."},
     {t:"Funding is irrelevant to peace", why:"The critique is partly about funding, so critics don’t think that it’s irrelevant."},
     {t:"The local turn requires military force", why:"The local turn doesn’t argue for military force."}]},
   {id:"e4u12-q25", lesson:"e4u12-l3", level:1, q:"How many Security Council resolutions make up the Women, Peace and Security agenda?", options:[
     {t:"Ten", ok:true, why:"The first of the ten was 1325 (2000), and the last was 2493 (2019)."},
     {t:"One, resolution 1325", why:"Resolution 1325 was the first, and more followed."},
     {t:"Three", why:"There are more than three."},
     {t:"Twenty-five", why:"There aren’t that many."}]},
   {id:"e4u12-q26", lesson:"e4u12-l3", level:2, q:"Which finding did Krause, Krause and Bränfors (2018) report?", options:[
     {t:"Women signatories were linked to more durable peace", ok:true, why:"They reported this in *International Interactions* in 2018. The link was especially strong where the women who signed had ties to women’s civil society."},
     {t:"Women are naturally more peaceful than men", why:"The authors didn’t say anything about women’s nature. Critics call that view essentialist."},
     {t:"Women’s participation had no link to how long peace lasted", why:"They found the opposite."},
     {t:"Only women mediators matter", why:"The study looked mainly at women who signed agreements, and at their links to civil society."}]},
   {id:"e4u12-q27", lesson:"e4u12-l3", level:2, q:"As of 2026, which statement about UNIFIL in Lebanon is accurate?", options:[
     {t:"Its mandate was extended a final time, to December 31, 2026", ok:true, why:"Resolution 2790 (August 2025) extended the mandate for the last time, and the mission has to withdraw within a year after that."},
     {t:"It was expanded in 2025 into a transitional administration for the south", why:"The Security Council didn’t decide this. The mission is winding down."},
     {t:"It closed in 2023 at Lebanon’s request", why:"You’re thinking of MINUSMA in Mali."},
     {t:"It has no end date", why:"Resolution 2790 set an end date."}]},
   /* ---- Lesson 4 ---- */
   {id:"e4u12-q28", lesson:"e4u12-l4", level:2, q:"A non-nuclear state complains that the nuclear-weapon states have not done enough to reduce their arsenals. Which NPT article is it invoking?", options:[
     {t:"Article VI", ok:true, why:"In Article VI, the parties promise to negotiate in good faith on disarmament."},
     {t:"Article IV", why:"Article IV is about the right to peaceful uses."},
     {t:"Article X", why:"Article X is about withdrawal from the treaty."},
     {t:"Article III", why:"Article III is about safeguards."}]},
   {id:"e4u12-q29", lesson:"e4u12-l4", level:1, q:"Which states with nuclear weapons have never joined the NPT?", options:[
     {t:"India, Israel and Pakistan", ok:true, why:"North Korea also has nuclear weapons, but it did join. It announced its withdrawal in 2003."},
     {t:"China, France and the United Kingdom", why:"All three are in the NPT as recognized nuclear-weapon states."},
     {t:"Russia and the United States", why:"Both states are parties to the NPT."},
     {t:"Japan and South Korea", why:"Both states are parties to the NPT, and neither has nuclear weapons."}]},
   {id:"e4u12-q30", lesson:"e4u12-l4", level:1, q:"When did the TPNW enter into force?", options:[
     {t:"January 22, 2021", ok:true, why:"The treaty entered into force 90 days after the 50th ratification."},
     {t:"July 7, 2017", why:"On this day, the treaty was adopted."},
     {t:"1970", why:"The NPT entered into force in 1970."},
     {t:"It has not entered into force", why:"The treaty is already in force."}]},
   {id:"e4u12-q31", lesson:"e4u12-l4", level:3, q:"Dmitri writes: “The TPNW proves that nuclear deterrence is immoral.” How should he revise it for a neutral seminar paper?", options:[
     {t:"Attribute the views: supporters call the weapons inhumane; nuclear-armed states say deterrence keeps them safe", ok:true, why:"Supporters argue that the weapons are unacceptable on humanitarian grounds, and nuclear-armed states and their allies argue that deterrence keeps them secure. A treaty shows what states think, but it can’t prove a moral claim."},
     {t:"Keep it, since the treaty is now international law and so settles the moral question for every state", why:"The treaty binds only its parties, and it can’t settle a moral debate."},
     {t:"Replace it with “the TPNW is meaningless”", why:"This sentence is just as one-sided."},
     {t:"Delete all mention of the TPNW and of the moral debate, since a neutral paper should avoid all contested topics", why:"If you leave out a contested topic, your paper doesn’t become neutral."}]},
   {id:"e4u12-q32", lesson:"e4u12-l4", level:2, q:"India and Pakistan, both nuclear-armed, fought a limited conflict at Kargil in 1999. Which concept do scholars often use to discuss this?", options:[
     {t:"The stability–instability paradox", ok:true, why:"Because nuclear weapons make a big war unlikely, a limited conflict may seem more thinkable."},
     {t:"The nuclear taboo", why:"The taboo helps to explain why nuclear weapons aren’t used. It isn’t the usual explanation for a limited conventional conflict."},
     {t:"Hub and spoke", why:"Hub and spoke describes a system of alliances."},
     {t:"The resource curse", why:"The resource curse is about natural resources and civil war. It has nothing to do with two nuclear-armed rivals."}]},
   {id:"e4u12-q33", lesson:"e4u12-l4", level:1, q:"Which states withdrew from the Mine Ban Convention with effect in December 2025?", options:[
     {t:"Estonia, Latvia and Lithuania", ok:true, why:"Finland and Poland followed in early 2026."},
     {t:"Canada and Norway", why:"Canada and Norway both championed the ban."},
     {t:"Japan and South Korea", why:"Japan is a party and didn’t withdraw. South Korea hasn’t joined."},
     {t:"Brazil and Mexico", why:"Neither of these states withdrew."}]},
   {id:"e4u12-q34", lesson:"e4u12-l4", level:2, q:"What does the Arms Trade Treaty require of exporting states?", options:[
     {t:"Not to authorize transfers for genocide or certain war crimes", ok:true, why:"You can find this in Articles 6 and 7. Exporting states also have to assess the risks of each export."},
     {t:"To stop all arms exports", why:"The treaty regulates the arms trade, but it doesn’t ban it."},
     {t:"To export arms only to democracies with good human rights records", why:"The treaty has no such rule."},
     {t:"To register all civilian firearms", why:"The treaty doesn’t cover who owns weapons within a country."}]},
   {id:"e4u12-q35", lesson:"e4u12-l4", level:3, q:"Suppose a blogger in November 2026 writes: “The UN has banned killer robots.” What is accurate?", options:[
     {t:"No ban treaty exists; a CCW expert group adopted a report on a possible instrument in 2026", ok:true, why:"The report (September 2026) sets out a two-tier approach without prejudging its legal nature. In November 2026, the CCW Review Conference didn’t agree to negotiate a binding treaty. It gave the experts two more years to develop an instrument."},
     {t:"The General Assembly adopted a binding ban treaty in 2023, and it entered into force in 2026", why:"The General Assembly has passed resolutions on LAWS, but they aren’t binding bans."},
     {t:"The ICRC banned them", why:"The ICRC can’t make laws. It called for a treaty."},
     {t:"Autonomous weapons have never been discussed internationally", why:"States have held talks on this under the CCW since 2014."}]},
   {id:"e4u12-q36", lesson:"e4u12-l4", level:2, q:"According to Jones and Libicki’s RAND study (2008), what ended relatively few terrorist groups?", options:[
     {t:"Military force", ok:true, why:"Most groups ended because they entered politics, or because of policing and intelligence."},
     {t:"Policing and intelligence", why:"Policing and intelligence were behind many of the endings in the study."},
     {t:"Joining the political process", why:"Many groups in the study ended by joining the political process."},
     {t:"The study found no patterns", why:"The study found clear patterns."}]},
   /* ---- Lesson 5 ---- */
   {id:"e4u12-q37", lesson:"e4u12-l5", level:1, q:"Which arrangement is a “spoke” of the US hub-and-spoke system?", options:[
     {t:"The US–Philippines Mutual Defense Treaty (1951)", ok:true, why:"A spoke is a bilateral treaty with Washington, and this is one of them."},
     {t:"The ASEAN Regional Forum", why:"The ASEAN Regional Forum is an inclusive multilateral forum."},
     {t:"The East Asia Summit", why:"The East Asia Summit is a forum for leaders."},
     {t:"The China–North Korea treaty of 1961", why:"The US isn’t part of this treaty, so it’s outside the US system."}]},
   {id:"e4u12-q38", lesson:"e4u12-l5", level:2, q:"Cha’s “powerplay” explains bilateral US alliances in Asia mainly as:", options:[
     {t:"A way for Washington to control and restrain its allies", ok:true, why:"Cha argues that Washington wanted control over its allies, so that they couldn’t drag the US into wars."},
     {t:"A result of Asian states refusing all alliances", why:"Cha didn’t argue this."},
     {t:"A product of shared identity between the US and its Asian allies", why:"Hemmer and Katzenstein argued the reverse: there was no shared identity."},
     {t:"An accident of geography only", why:"Cha stressed that this was a deliberate strategy."}]},
   {id:"e4u12-q39", lesson:"e4u12-l5", level:1, q:"How many participants does the ASEAN Regional Forum have?", options:[
     {t:"27", ok:true, why:"The forum includes ASEAN’s members, its dialogue partners and others."},
     {t:"10", why:"ASEAN itself had 10 members before Timor-Leste joined in 2025."},
     {t:"18", why:"The East Asia Summit had 18 members before Timor-Leste joined ASEAN."},
     {t:"193", why:"The UN has 193 members."}]},
   {id:"e4u12-q40", lesson:"e4u12-l5", level:3, q:"Oluwaseun argues that ASEAN forums are “just talk”. Which response draws on research rather than opinion?", options:[
     {t:"Johnston (2008) found the ARF changed Chinese officials’ thinking; Jones and Smith (2007) disagreed", ok:true, why:"This reply gives evidence for both sides and names the authors. Johnston found that taking part in the ARF and similar bodies changed how Chinese officials thought about multilateral security. Jones and Smith argued that such forums make process, not progress."},
     {t:"ASEAN forums are obviously successful, since they meet every year and bring all the major powers together", why:"This is only an assertion. The forums meet often, but that doesn’t show that they have an effect."},
     {t:"ASEAN forums are obviously useless, since anyone can see that the region’s disputes have not been solved", why:"This is only an assertion, too, and it doesn’t use any research."},
     {t:"No one has studied ASEAN forums", why:"There’s a large literature on ASEAN forums, with arguments on both sides."}]},
   {id:"e4u12-q41", lesson:"e4u12-l5", level:1, q:"What does AUKUS aim to give Australia under its first pillar?", options:[
     {t:"Nuclear-powered, conventionally armed submarines", ok:true, why:"The submarines will run on nuclear power, but they won’t carry nuclear weapons."},
     {t:"Nuclear weapons", why:"AUKUS doesn’t provide any nuclear weapons."},
     {t:"Aircraft carriers", why:"Aircraft carriers aren’t part of AUKUS."},
     {t:"A seat on the Security Council", why:"AUKUS is about military capabilities and has nothing to do with the Security Council."}]},
   {id:"e4u12-q42", lesson:"e4u12-l5", level:2, q:"Which statement about the Korean Armistice Agreement is accurate?", options:[
     {t:"It was signed in July 1953; South Korea did not sign it", ok:true, why:"The UN Command, the Korean People’s Army and the Chinese People’s Volunteers signed it on July 27, 1953. It’s only an armistice, and there’s been no peace treaty since."},
     {t:"It was a full peace treaty", why:"The agreement is an armistice, and no peace treaty has followed."},
     {t:"South Korea and North Korea signed it alone, without outside powers", why:"South Korea didn’t sign the armistice."},
     {t:"It was signed in 1950", why:"The war began in 1950, and the armistice came in 1953."}]},
   {id:"e4u12-q43", lesson:"e4u12-l5", level:3, q:"Which sentence on cross-Strait relations is accurate and neutral?", options:[
     {t:"“The PRC says Taiwan is part of China; Taiwan’s government says the ROC is sovereign and not subordinate to the PRC.”", ok:true, why:"The sentence says who holds each position. The PRC also says that it seeks reunification."},
     {t:"“Taiwan is a province of China.”", why:"This sentence states one side’s position as fact."},
     {t:"“Taiwan is an independent country recognized by most states.”", why:"As of mid-2026, 12 states recognized the ROC, so “most states” is wrong. The claim about Taiwan’s status is also one side’s position."},
     {t:"“The United States formally recognizes Taiwan as a sovereign state and keeps official diplomatic relations with Taipei.”", why:"The US recognizes the PRC and keeps unofficial ties with Taiwan."}]},
   {id:"e4u12-q44", lesson:"e4u12-l5", level:2, q:"A coast guard vessel blocks a supply mission to a disputed reef using water cannon, without firing weapons. Analysts would most likely call this:", options:[
     {t:"Gray-zone activity", ok:true, why:"The coast guard uses coercion, but stays below the threshold of armed conflict."},
     {t:"An interstate war", why:"The two sides aren’t in an armed conflict at that level."},
     {t:"Peacekeeping", why:"The coast guard isn’t part of a peace operation."},
     {t:"A securitizing move", why:"A securitizing move is a speech act, but this is a physical action at sea."}]},
   {id:"e4u12-q45", lesson:"e4u12-l5", level:2, q:"As of mid-2026, what was the status of the ASEAN–China code of conduct for the South China Sea?", options:[
     {t:"Still under negotiation", ok:true, why:"The Philippines aimed to conclude it while it chaired ASEAN in 2026, as reported around the May 2026 summit. After the ASEAN meetings in Manila in mid-November 2026, it still wasn’t concluded."},
     {t:"Signed and in force since 2002", why:"In 2002, the two sides signed the Declaration on the Conduct of Parties, which isn’t binding."},
     {t:"Abandoned in 2016", why:"The talks went on after 2016."},
     {t:"Replaced by the Quad", why:"The Quad has nothing to do with the code."}]}
  ]
});
