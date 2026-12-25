/* Technology and Society · Unit 2 · Who runs the internet? */
ICA.addUnit({
 id:"t7u2",
 track:"t7",
 n:2,
 title:"Who runs the internet?",
 icon:"🕸️",
 blurb:"No one owns the internet, and yet it works every day. Meet the engineers who agree by humming, the companies and countries that pay for cables, and the judges who check if a shutdown is legal. You’ll hear both sides of the big disputes: who pays, who may block, and if the net is splitting. At the end, you help four countries and a company agree on one rule.",
 goals:[
  "Say who looks after standards, names, cables and content, and whom to ask when something goes wrong",
  "Explain peering, open standards and net neutrality in plain words",
  "Give the strongest case for each side in disputes about free offers, network fees and shutdowns",
  "Test a shutdown or a block with four questions that courts use",
  "Write one rule that sides with different goals can accept"
 ],
 read:[
  {
   book:"ospol",
   where:"Chapter 15, Section 15.1 “The Problem of Global Governance”",
   note:"The best start for this unit: shared problems without a world government."
  },
  {
   book:"osecon",
   where:"Chapter 11, Section 11.3 “Regulating Natural Monopolies”",
   note:"The economics behind networks that few companies can build."
  },
  {book:"dighum", where:"Chapter 36 “Sovereignty in the Digital Age”", note:"More advanced, for Lesson 6."}
 ],
 checkpoint:["t7u2-q01", "t7u2-q04", "t7u2-q08", "t7u2-q10", "t7u2-q14", "t7u2-q15", "t7u2-q19", "t7u2-q22", "t7u2-q26", "t7u2-q29", "t7u2-q33", "t7u2-q36"],
 cpBank:[
  {
   id:"t7u2-cp01",
   lesson:"t7u2-l1",
   level:1,
   q:"A village radio station wants a web address that ends in its country’s code. Who looks after that ending?",
   options:[
    {t:"The IETF, because it writes standards", why:"The IETF writes rules for machines. It doesn’t keep lists of names."},
    {t:"The nearest internet exchange point", why:"Networks swap data at an exchange point, but nobody sells names there."},
    {t:"The registry for that country’s code", ok:true, why:"Every country code has an organization, called a registry, that keeps the list of names under it."},
    {t:"The company that owns the ocean cable", why:"The owner of a cable carries data and has no role in giving out names."}
   ]
  },
  {
   id:"t7u2-cp02",
   lesson:"t7u2-l2",
   level:1,
   q:"Two hospitals in one city use different internet companies, and pictures between them travel through another country. What could shorten the trip?",
   options:[
    {t:"Both companies join a local exchange point", ok:true, why:"If both companies meet at a local exchange point, the pictures can stay in the city."},
    {t:"Both hospitals choose the same web ending", why:"The ending of a web address doesn’t change the route of the data."},
    {t:"One hospital buys larger screens", why:"A larger screen doesn’t change the route that the data takes."},
    {t:"The city orders a longer undersea cable", why:"The two hospitals are on land in the same city, so an undersea cable wouldn’t help."}
   ]
  },
  {
   id:"t7u2-cp03",
   lesson:"t7u2-l5",
   level:1,
   q:"In a province, the net works, but by order it is so slow that no picture opens. What is the right word?",
   options:[
    {t:"Shutdown", why:"The net still works a little, so it hasn’t been switched off completely."},
    {t:"Removal", why:"Removal means that one item, such as a post, is taken down. Here the whole connection is affected."},
    {t:"Zero rating", why:"Zero rating means that some data isn’t counted. It doesn’t make the connection slow."},
    {t:"Throttling", ok:true, why:"Throttling means that somebody makes the connection slow on purpose."}
   ]
  },
  {
   id:"t7u2-cp04",
   lesson:"t7u2-l3",
   level:2,
   q:"A bus company publishes its timetable in a free, public format. The program that makes it is secret. What does this mean for a student who writes an app?",
   options:[
    {t:"The student must buy the secret program first", why:"The format of the timetable is public, so the student’s own app can read it."},
    {t:"The student can use the timetable without seeing the program", ok:true, why:"The student only needs to know the format, and that’s public. Then the two programs can work together."},
    {t:"The student can change the company’s program", why:"The program’s code is secret, and it belongs to the bus company."},
    {t:"The student must wait until the company’s program is open source", why:"The timetable has an open format, and that’s enough for the app. The program itself doesn’t have to be open source."}
   ]
  },
  {
   id:"t7u2-cp05",
   lesson:"t7u2-l4",
   level:2,
   q:"A phone company offers free data for one shoe shop’s app. The shop pays for this. Which words describe the offer best?",
   options:[
    {t:"Blocking of all the other shoe shops", why:"The other shoe shops still work, but customers pay for the data they use there."},
    {t:"Zero rating, paid by a content company", ok:true, why:"The shoe shop pays, so the app’s data isn’t counted for the customer."},
    {t:"Neutral management of heavy traffic for all", why:"The offer has nothing to do with too much traffic, and it doesn’t treat all shops the same."},
    {t:"Peering between two equal networks", why:"A shoe shop isn’t a network that swaps data with another network."}
   ]
  },
  {
   id:"t7u2-cp06",
   lesson:"t7u2-l1",
   level:2,
   q:"In a standards group, a tired leader says, “Nobody has spoken for a minute, so we all agree.” What would RFC 7282’s idea suggest?",
   options:[
    {t:"Count the people in the room and divide by two", why:"These groups don’t decide by counting people."},
    {t:"Let the oldest member of the group decide", why:"The oldest member has no more rights than the others."},
    {t:"Send the question to the United Nations", why:"The group has to work on the objections itself."},
    {t:"Ask directly whether anyone sees a problem", ok:true, why:"If nobody speaks, you still don’t know whether all objections were heard and answered. So the leader should ask."}
   ]
  },
  {
   id:"t7u2-cp07",
   lesson:"t7u2-l6",
   level:2,
   q:"A museum’s virtual tour shows “not available in your region”. The museum explains that its picture licenses cover only two countries. What kind of split is this?",
   options:[
    {t:"By an organization’s own contracts", ok:true, why:"The museum is following its own picture licenses. No government ordered this."},
    {t:"By a government’s order", why:"The museum talks about licenses. It doesn’t mention a law or a government order."},
    {t:"Technical, in the address system", why:"The page loads, so the names and addresses are working."},
    {t:"None, because museums aren’t companies", why:"A museum isn’t a company, but its private decision still divides what people can see."}
   ]
  },
  {
   id:"t7u2-cp08",
   lesson:"t7u2-l5",
   level:2,
   q:"A court in an imagined case says, “The aim is serious and the law is clear. But closing two pages would have been enough.” Which question did the government fail?",
   options:[
    {t:"Is it in a law?", why:"The court says that the law is clear, so the government passed this question."},
    {t:"Is the aim serious?", why:"The court says that the aim is serious, so the government passed this question."},
    {t:"Was it needed?", ok:true, why:"The government closed more than it had to. Closing two pages would have reached the aim."},
    {t:"Is the internet popular?", why:"The test doesn’t ask how popular the internet is."}
   ]
  },
  {
   id:"t7u2-cp09",
   lesson:"t7u2-l4",
   level:3,
   q:"A minister says: “Platforms cause 60 percent of traffic. So it is only fair that they pay for the networks.” What does this argument need most?",
   options:[
    {t:"A larger figure, such as 80 or even 90 percent", why:"Even a larger number wouldn’t explain why platforms have a duty to pay."},
    {t:"A list of the most popular videos", why:"The titles of the videos make no difference to this argument."},
    {t:"The date when the internet was invented", why:"The minister goes from a figure to a duty, and a date from history doesn’t explain that step."},
    {
     t:"A reason why causing traffic creates a duty to pay",
     ok:true,
     why:"The minister gives a figure and then says what’s “fair”, which is a value. The reason that connects the two is missing."
    }
   ]
  },
  {
   id:"t7u2-cp10",
   lesson:"t7u2-l6",
   level:3,
   q:"Two countries block each other’s news sites. Both still use the same names and addresses. An editor wants the headline “The internet is dead.” Which headline is the most accurate?",
   options:[
    {t:"“Two countries block each other’s news”", ok:true, why:"This headline says who did what, and it doesn’t claim that the net has split technically."},
    {t:"“The internet’s addresses have stopped working”", why:"Both countries still use the same addresses, and they work."},
    {t:"“Cables between two countries were cut”", why:"The story doesn’t say that anybody cut a cable."},
    {t:"“Two countries end all contact by internet”", why:"The two countries block only news sites, so other contact is still possible."}
   ]
  },
  {
   id:"t7u2-cp11",
   lesson:"t7u2-l2",
   level:3,
   q:"A regional group offers an island a cable that every local network may use, and it requires that repair orders come from one named office, in writing. Which two problems does this offer try to avoid?",
   options:[
    {t:"Slow light in the long fiber, and the large number of languages on the web", why:"The offer can’t change how fast light travels, and it can’t change which languages people use on the web."},
    {
     t:"High prices from a single seller, and unclear responsibility",
     ok:true,
     why:"If every network may use the cable, sellers have to compete. And if one named office gives the orders, everyone knows who’s responsible."
    },
    {t:"Too many exchange points, and free documents", why:"The offer doesn’t mention either of these as a problem."},
    {t:"Rough consensus, and the island’s country code", why:"The offer is about a cable. It has nothing to do with standards or names."}
   ]
  },
  {
   id:"t7u2-cp12",
   lesson:"t7u2-l3",
   level:3,
   q:"A ministry wants to require one file format in all public offices. Which plan learns most from OSI’s failure **and** from the USB-C rule?",
   options:[
    {t:"Design a perfect new format first, with every wish of every office included", why:"OSI became slow in this way, and meanwhile a rival that already worked spread."},
    {t:"Let each office invent its own format, and compare in ten years", why:"The offices couldn’t share their files, and that was the problem in the first place."},
    {
     t:"Choose a free format that already works, and review it on fixed dates",
     ok:true,
     why:"OSI came late and was too heavy, so it’s better to start with something that works. The fixed reviews help against the fear that a law stops progress."
    },
    {t:"Choose the format of one company, and keep its rules secret", why:"The offices would depend on one company, and nobody could check the format."}
   ]
  }
 ],
 lessons:[
  {
   id:"t7u2-l1",
   title:"Nobody and everybody: standards and names",
   minutes:55,
   hook:{
    q:"On February 28, 2022, days after Russia’s full-scale invasion, Ukraine’s government asked ICANN, a nonprofit in California, to remove Russia’s web endings, such as `.ru`, from the internet. What happened?",
    options:["The endings were gone within a day", "ICANN refused", "The United Nations Security Council voted on it", "The US government decided"],
    answer:1,
    reveal:"**ICANN refused.** It answered that its job is to keep the shared list of names working, for everyone, and that it has no power to punish a country. That short letter shows something surprising: the people who look after the internet’s most important list can say no to a government, and they see themselves as caretakers, not judges. So who decides what? This lesson gives you a map."
   },
   goals:[
    "Name the three kinds of work that keep the internet together, and who does each one",
    "Explain how engineers agree on a standard without a vote",
    "Describe a dispute about a name from both sides",
    "Send a complaint or question to the body that can act on it"
   ],
   learn:[
    {
     h:"A request that was refused",
     body:[
      {lead:"The request came from Ukraine’s minister for digital transformation, Mykhailo Fedorov."},
      "Ukraine’s army was defending the country, and its government was looking for every possible kind of pressure. The minister asked for Russia’s endings to be taken out of the shared list of names. In his view, this would limit propaganda and help people find reliable information elsewhere.",
      "On March 2, 2022, ICANN’s president answered. ICANN is the Internet Corporation for Assigned Names and Numbers. He expressed sympathy, and he said no. ICANN, he wrote in effect, was built so that the internet works. It has no power to punish anyone, and it must stay neutral. If one country could ask for changes to another country’s names, nobody could trust the list any longer. He also said that people need open access to find different views.",
      "The organization that hands out internet addresses in Europe and the Middle East, RIPE NCC, received a request too, and it also refused.",
      "You may think that the answer was right or wrong. For this lesson, notice **who was asked**. The minister didn’t write to a world government of the internet, because there isn’t one. He wrote to the keepers of two lists."
     ]
    },
    {
     h:"Three jobs, many hands",
     body:[
      "The internet is tens of thousands of separate networks that agree to work together ({{how-the-internet-works}}). Three jobs hold them together, and different people do each one.",
      {
       table:[
        ["The job", "Who does it", "What they can’t do"],
        [
         "**Standards:** how machines talk to each other",
         "The Internet Engineering Task Force ([[tas-ietf|IETF]]) for the basic rules; the World Wide Web Consortium (W3C) for the web",
         "Force anyone to use a standard"
        ],
        [
         "**Names and numbers:** no name or address is used twice",
         "[[icann|ICANN]] for names; five regional registries for addresses",
         "Read, change or delete what a site says"
        ],
        [
         "**Networks:** cables, antennas and connections",
         "Telecom companies, universities, large platforms and governments, each for its own part",
         "Decide for the other networks"
        ]
       ]
      },
      "Governments aren’t missing from this table. Every network, company and cable station is in some country, and that country’s laws apply there. So governments are strong **at home** and have only one voice among many in the shared parts.",
      {
       fig:"<svg viewBox='0 0 340 330'><defs><marker id='t7u2-m1' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-gold' x='20' y='8' width='300' height='34' rx='8' stroke-width='2'/><text x='170' y='29.5' text-anchor='middle'>You open a page from another country</text><path class='d-ink' d='M170 44V60' fill='none' stroke-width='2' marker-end='url(#t7u2-m1)'/><rect class='d-lup' x='20' y='64' width='300' height='50' rx='8' stroke-width='2'/><text x='170' y='85' text-anchor='middle'>Its name leads to one address</text><text class='s' x='170' y='102' text-anchor='middle'>Names and numbers: ICANN, registries</text><path class='d-ink' d='M170 116V132' fill='none' stroke-width='2' marker-end='url(#t7u2-m1)'/><rect class='d-sage' x='20' y='136' width='300' height='50' rx='8' stroke-width='2'/><text x='170' y='157' text-anchor='middle'>Machines use the same rules</text><text class='s' x='170' y='174' text-anchor='middle'>Standards: IETF, W3C</text><path class='d-ink' d='M170 188V204' fill='none' stroke-width='2' marker-end='url(#t7u2-m1)'/><rect class='d-rose' x='20' y='208' width='300' height='50' rx='8' stroke-width='2'/><text x='170' y='229' text-anchor='middle'>Data crosses several networks</text><text class='s' x='170' y='246' text-anchor='middle'>Networks: companies, universities, states</text><path class='d-ink' d='M170 260V276' fill='none' stroke-width='2' marker-end='url(#t7u2-m1)'/><rect class='d-panel' x='20' y='280' width='300' height='42' rx='8' stroke-width='2'/><text x='170' y='305.5' text-anchor='middle'>National law applies at each place</text></svg>",
       alt:"Five steps from top to bottom. You open a page from another country. Its name leads to one address, which is the work of ICANN and the registries. Machines use the same rules, which come from the IETF and the W3C. Data crosses several networks, which belong to companies, universities and states. National law applies at each place.",
       cap:"One page, three kinds of work, and no single boss."
      }
     ]
    },
    {
     h:"How engineers agree without voting",
     body:[
      "Imagine that you want to change how email works. There is no office to ask. You write a proposal, publish it, and join an IETF working group. **Anyone may join**, and nobody represents a country. The final documents, called RFCs, are free for everyone to read.",
      "The groups don’t count votes. If they did, one large company could send 100 people. Instead they look for **[[tas-rough-consensus|rough consensus]]**. An IETF guide from 2014, RFC 7282, explains it. It is fine if some people still disagree. But every serious objection must have been heard and answered. One person with a good technical reason can stop a proposal that 100 people like.",
      "In some meetings, the leader asks people to hum if they agree. A loud hum isn’t a decision. It shows where the discussion is needed.",
      "Engineers also like **running code**: a proposal is much stronger when somebody has built it and it works.",
      {h:"Your turn 1"},
      "Imagine a group of 40 people that discusses a new rule for sending large files. Has it reached rough consensus? Decide for each case, and give a reason.",
      {
       ol:[
        "39 people like the proposal. One shows that it fails on slow connections. Nobody has an answer.",
        "32 people like it. Eight prefer another design. The group has discussed their reasons and explained why it chose this one.",
        "Everyone hums loudly at the end of a long day. No objections were asked for."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Case", "Rough consensus?", "Reason"],
        ["1", "No", "A serious technical problem has no answer yet. The number 39 doesn’t change that"],
        ["2", "Yes", "Eight people still disagree, but their reasons were heard and answered"],
        ["3", "Not yet", "Silence and tired people prove little. Someone must ask, “Who sees a problem?”"]
       ]
      },
      "This way of working has critics as well. The work is slow, it is in English, and it takes many unpaid hours. People from rich companies and rich countries find it easier to take part. The IETF’s defenders answer that anyone can join by email, that the documents are free, and that a better idea can win without money behind it. Both points can be true together."
     ]
    },
    {
     h:"Names that are worth something",
     body:[
      "A list of names sounds boring until someone wants one. Two short stories show why.",
      "**Tuvalu’s two letters.** Each country has a [[tas-country-code|country code]] of two letters, such as `.br` for Brazil or `.ke` for Kenya. ICANN doesn’t choose them. They come from an international standard, ISO 3166, so nobody has to decide on the internet’s behalf what a country is. Tuvalu, a Pacific island country with about 10,000 people, received `.tv`. Video services around the world wanted it. Tuvalu lets a company sell the names and earns millions of dollars a year, an important part of the government’s income.",
      "**One river, one company.** In 2012, the online shop Amazon asked for the ending `.amazon`. The eight countries of the Amazon region, among them Brazil and Peru, objected. After years of talks, ICANN’s board let the company’s request go forward in 2019.",
      {
       table:[
        ["The countries’ case", "The company’s case"],
        [
         "Amazon was the name of a river, a forest and a region long before it was a brand",
         "The company has used the name for its business for many years, in many countries"
        ],
        [
         "A name that belongs to millions of people shouldn’t be controlled by one firm",
         "It followed the published rules for new endings, and rules should count equally for all"
        ],
        ["Governments must be able to protect their heritage", "It offered to protect words that matter to the region’s culture"]
       ]
      },
      "Look at what kind of question this is. No engineer can calculate the answer. **Even a technical list contains choices about values.** That is why people argue about who should be in the room."
     ]
    },
    {
     h:"When a list keeper is in trouble",
     body:[
      "Until 2016, the US government had a contract with ICANN for the most basic work on names and numbers. It ended on October 1, 2016 ([[iana-stewardship-transition]]). Supporters said that no single government should hold this role. Critics feared that other governments could now gain too much influence. The larger debate is in {{internet-governance}}.",
      "Independence brings its own risks. **AFRINIC**, in Mauritius, looks after internet addresses for Africa. A long legal fight with one of its members led a court to put it under an outside manager, called a receiver. For a long time it had no working board. Members elected a new board in September 2025, and that vote was challenged in court. On December 14, 2026, the Supreme Court of Mauritius accepted the election and ended the receiver’s role. Two days later, AFRINIC reported an appeal by the other side, Cloud Innovation. Until the appeal is decided, it said, the judgment is on hold and the receiver stays. So as of December 2026, the case is still open.",
      "Two lessons follow. A global list depends on ordinary things such as company law, a judge and a well-run election. And members matter: according to one report of the judgment, 484 of more than 2,000 members had voted.",
      {h:"Your turn 2"},
      "Who can act? Choose a body for each problem: the **network** or website owner, a **national** court or regulator, **ICANN** or a registry, or the **IETF**.",
      {
       ol:[
        "A shop’s website cheats customers in your country.",
        "Two organizations claim the same new web ending.",
        "A rule for secure connections has a weakness.",
        "Your home connection stops every evening."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ol:[
        "**A national regulator or court.** You can also tell the company that hosts the site. ICANN can’t judge a shop.",
        "**ICANN.** New endings are its job, and it has rules for disputes.",
        "**The IETF.** It can repair the standard. Then each company must update its own programs.",
        "**Your network**, and then the national telecom regulator if the company doesn’t help."
       ]
      },
      "The skill is to ask, “Which of the three jobs is this about?” A complaint sent to the wrong place can wait forever."
     ]
    },
    {
     h:"Where you’ll see this, and common misconceptions",
     body:[
      {
       list:[
        "**On an app’s “About” page:** letters such as “RFC 9110” are IETF documents.",
        "**In the news:** “The UN wants to take over the internet” or “America controls the internet.” Ask: which job, and which body?",
        "**At work:** when you choose a web address, you are renting an entry in a shared list ({{domains-urls}})."
       ]
      },
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["The internet has no rules", "It has many: technical standards, contracts, and the laws of each country"],
        ["ICANN can switch a website off because of what it says", "It coordinates names. Hosts, registrars and national courts deal with content"],
        ["A standard is a law", "It works because people choose to use it. A government can make one a law at home"],
        ["Rough consensus means that everyone agrees", "It means that serious objections were heard and answered"]
       ]
      },
      {h:"Key terms"},
      {terms:["tas-ietf", "tas-rough-consensus", "tas-country-code", "icann", "iana-stewardship-transition"]}
     ]
    }
   ],
   try:[
    {
     id:"t7u2-l1-x1",
     after:0,
     type:"mcq",
     q:"Why did ICANN say that it couldn’t do what Ukraine’s minister asked?",
     options:[
      {t:"It said that the request came too late in the year", why:"ICANN didn’t talk about the date. It answered within days."},
      {
       t:"It first needed written permission from Russia’s government",
       why:"ICANN didn’t ask any government. It said that the action was outside its role."
      },
      {t:"Its role is to keep the shared names working for all", ok:true, why:"ICANN described itself as a neutral technical coordinator."},
      {
       t:"It had no list that contains the ending `.ru`",
       why:"ICANN does look after the top list of endings. It said that this list isn’t a tool for sanctions."
      }
     ]
    },
    {
     id:"t7u2-l1-x2",
     after:1,
     type:"match",
     q:"Different jobs keep the internet running. Match each event with the job it belongs to.",
     pairs:[
      ["A group improves the rules for video calls in browsers", "Standards", "These rules are about how machines talk to each other, so they’re standards."],
      ["A registry gives a new university a block of addresses", "Names and numbers", "An address may be used only once, so somebody has to keep a list of who has which numbers."],
      ["A phone company builds ten new antennas", "Networks", "Every network owns its own part of the internet and builds it itself."],
      ["A court orders a local host to remove a page", "National law", "The host is in that country, so the country’s courts can give it orders."]
     ]
    },
    {
     id:"t7u2-l1-x3",
     after:2,
     type:"mcq",
     q:"A company sends 60 employees to an IETF group to support its idea. One student shows that the idea breaks older phones. What should happen?",
     options:[
      {
       t:"The group must answer the student’s point before it goes on",
       ok:true,
       why:"For rough consensus, the reasons matter. Even 60 supporters can’t cancel one real problem."
      },
      {t:"The idea passes, because 60 people are more than one", why:"This would be a vote. The groups avoid votes so that a big number of people can’t win against a good reason."},
      {t:"The idea is dead, because one person said no", why:"One “no” isn’t enough to stop an idea. There has to be a serious reason behind it that nobody can answer."},
      {
       t:"The group waits and asks the student’s government for its opinion",
       why:"People take part as individuals, and governments don’t approve the standards."
      }
     ]
    },
    {
     id:"t7u2-l1-x4",
     after:5,
     type:"spot",
     q:"Tap the sentences in this practice text that claim something the lesson shows to be wrong.",
     ask:"is wrong",
     parts:[
      {t:"The internet consists of many separate networks.", flag:false, why:"This is true. The internet consists of many networks that agree on common rules."},
      " ",
      {
       t:"ICANN decides which countries get a two-letter code.",
       flag:true,
       why:"The codes come from the ISO 3166 standard, so ICANN doesn’t have to decide this."
      },
      " ",
      {t:"Tuvalu earns money from its ending.", flag:false, why:"This is true. The ending `.tv` brings in millions of dollars a year."},
      " ",
      {t:"Any person can take part in the IETF’s work.", flag:false, why:"This is true, although time, language and money make it harder for some people."},
      " ",
      {t:"Its standards are laws in every country.", flag:true, why:"People choose to use these standards. A government can require one, but only inside its own country."},
      " ",
      {
       t:"Since 2016, ICANN has worked without a US government contract for these tasks.",
       flag:false,
       why:"This is true. The contract ended on October 1, 2016."
      }
     ]
    },
    {
     id:"t7u2-l1-x5",
     after:4,
     type:"sort",
     q:"The company Amazon and the countries of the Amazon region both wanted the web ending `.amazon`. Whose argument is each one?",
     buckets:["The countries", "The company"],
     items:[
      {t:"The name belonged to a region before it was a brand.", b:0, why:"The countries said that the name is part of a shared heritage."},
      {t:"We met every condition in the published rules.", b:1, why:"The company argued that the same rules should apply to everyone, and it had followed them."},
      {t:"One firm shouldn’t control a word that millions of people use for their home.", b:0, why:"This argument asks who may own a public name, and the countries were worried about that."},
      {t:"Our customers have known us by this name for years.", b:1, why:"The company argued that it had used the name in business for a long time."},
      {t:"States must be able to speak for the culture of their people.", b:0, why:"The governments said that it was their duty to speak for their people’s culture."},
      {t:"If rules change after we apply, nobody can plan.", b:1, why:"The company wanted a fair procedure with rules that stay the same."}
     ]
    },
    {
     id:"t7u2-l1-x6",
     after:5,
     type:"mcq",
     q:"What does the story of AFRINIC show best?",
     options:[
      {
       t:"African networks would work better without a registry of their own",
       why:"The story shows why a working registry matters. It doesn’t show that Africa could do without one."
      },
      {
       t:"Courts should never judge a technical organization",
       why:"The registry is a legal body in Mauritius, so the law there applies to it. The courts are also where this dispute can be settled."
      },
      {t:"The US government took over the registry in 2025", why:"The US government didn’t do this. In this story, a court in Mauritius decided."},
      {
       t:"A technical body also needs sound rules, elections and courts",
       ok:true,
       why:"The addresses were still there, but the organization that looked after them was in trouble."
      }
     ]
    },
    {
     id:"t7u2-l1-x7",
     after:6,
     type:"explain",
     q:"A friend says, “Someone should call the boss of the internet and get that lie removed.” Explain kindly why this is difficult, and say whom your friend could contact.",
     size:"3–5 sentences",
     model:"There is no boss of the internet. Groups like ICANN look after the list of names, but they don’t check what pages say. The page is stored by a company in some country. So first use the site’s own report button or contact address. If the page breaks a law, for example because it harms someone’s good name, a court or regulator in that country can act.",
     points:[
      "Says that no single body controls content",
      "Explains what ICANN does, or doesn’t do",
      "Names a contact that can act, such as the site, its host or a national authority",
      "Is kind and clear"
     ]
    }
   ],
   apply:{
    intro:"Find out who stands behind one web address that you use often, such as your library, school or favorite newspaper. You need only a browser. You can also do it with the example `bbc.co.uk`.",
    tasks:[
     {
      t:"A map of one address",
      how:[
       "Write the address and its ending. Is the ending a country code or a general one, such as `.org`?",
       "Search for “registry” and the ending, for example “.ke registry”. Write down which organization looks after it.",
       "Write one line for each job: which standard do you see (`https`), who gives the name, and which company is your own network?",
       "Imagine that the page shows something false about you. Whom would you contact first, second and third?"
      ],
      write:"Address and ending… Who looks after the ending… My network… First, second and third contact…"
     }
    ],
    proof:"Four short lines, and a list of three contacts in a sensible order."
   },
   read:[
    {
     book:"ospol",
     where:"Section 15.1 “The Problem of Global Governance”",
     note:"How states and others solve shared problems when there is no world government. Read it with the three jobs in mind."
    }
   ],
   sources:[
    {
     t:"Ministry of Digital Transformation of Ukraine (February 28, 2022), letter from Mykhailo Fedorov to ICANN",
     url:"https://itp.cdn.icann.org/en/files/correspondence/fedorov-to-marby-28feb22-en.pdf"
    },
    {
     t:"ICANN (March 2, 2022), letter from Göran Marby to Mykhailo Fedorov",
     url:"https://www.icann.org/en/system/files/correspondence/marby-to-fedorov-02mar22-en.pdf"
    },
    {t:"RIPE NCC (March 10, 2022), response to the Ukrainian government", url:"https://www.ripe.net/documents/3101/Response_to_UA_Gov_-_10March.pdf"},
    {t:"IETF, RFC 7282: On Consensus and Humming in the IETF (2014)", url:"https://www.rfc-editor.org/info/rfc7282"},
    {
     t:"ICANN (October 1, 2016), Stewardship of IANA Functions Transitions to Global Internet Community as Contract with U.S. Government Ends",
     url:"https://www.icann.org/news/announcement-2016-10-01-en"
    },
    {
     t:"ICANN Board (March 10, 2019), resolutions on the .AMAZON applications",
     url:"https://www.icann.org/en/board-activities-and-meetings/materials/approved-resolutions-regular-meeting-of-the-icann-board-10-03-2019-en"
    },
    {
     t:"The World (January 24, 2022), Tuvalu cashes in on its coveted internet domain name",
     url:"https://theworld.org/stories/2022/01/24/tuvalu-cashes-coveted-internet-domain-twitch-tv"
    },
    {t:"AFRINIC (December 16, 2026), communiqué on the appeal against the judgment of December 14", url:"https://www.afrinic.net/afrinic-communique-16122026"},
    {
     t:"News Ghana (December 2026), AFRINIC board vote drew 484 of over 2,000 members, judgment says",
     url:"https://newsghana.com.gh/afrinic-board-vote-drew-484-of-over-2000-members-judgment-says/"
    }
   ]
  },
  {
   id:"t7u2-l2",
   title:"Cables, companies and countries",
   minutes:55,
   hook:{
    q:"Around 2010, someone in Nairobi opened a page that was stored in Nairobi too, at another internet company. Which way did data like this often travel?",
    options:["Straight across the city", "Through Europe", "By satellite to a station in Australia", "Through a computer at the United Nations"],
    answer:1,
    reveal:"**Through Europe.** According to the Internet Society, about 70 percent of Kenya’s internet traffic was still taking routes like this at that time. The two companies in Nairobi exchanged data with each other far from home. The fix wasn’t a new invention. It was a room, a switch, and an agreement between competitors. In this lesson you’ll see who joins networks together, who pays for the ocean cables, and what they get for it."
   },
   goals:[
    "Explain peering, transit and internet exchange points in plain words",
    "Calculate what a local connection can save",
    "Compare three ways to pay for an undersea cable",
    "Ask five good questions before a community accepts an offer of a cable"
   ],
   learn:[
    {
     h:"Across the street, by way of another continent",
     body:[
      {lead:"Kenya’s internet companies founded an exchange point, KIXP, in Nairobi in 2000. It began with six members."},
      "An **[[tas-internet-exchange|internet exchange point]]** is a place where many networks meet and pass data to each other directly. Without one, two companies in the same city may have to use a large foreign network between them. That is slower, and each company pays for the long trip.",
      "Growth took years. The Internet Society, a nonprofit that supports exchange points, studied Kenya in 2020. In 2012, about 30 percent of the country’s traffic was exchanged locally. In 2019, it was about 70 percent. The peak traffic at the exchange grew from 1 to nearly 20 gigabits per second. The study put the saving at about 6 million US dollars a year.",
      "The exchange wasn’t the only reason. Large content companies placed copies of popular material in Kenya, and new cables arrived. But the companies needed a place to meet. The group had 56 members in 2020.",
      "One more detail: these companies compete for the same customers. They built the room together because everyone gained."
     ]
    },
    {
     h:"Two ways to reach the rest of the world",
     body:[
      "No network reaches everyone alone. It has two ways to reach others.",
      {
       table:[
        ["", "Transit", "Peering"],
        ["What it is", "You pay a larger network to carry your data anywhere", "Two networks exchange data between their **own** customers"],
        ["Who pays", "The smaller one pays the larger one", "Often nobody pays the other"],
        ["Good for", "Reaching the whole world", "Reaching a network you exchange a lot with"],
        ["Weak point", "You pay for each trip, even a short one", "You need to meet somewhere, and both must want it"]
       ]
      },
      "Think of a town with two post offices. [[tas-transit|Transit]] is like paying a national service to carry every letter, even one for the next street. [[tas-peering|Peering]] is like walking across the street once a day to swap bags.",
      {
       fig:"<svg viewBox='0 0 340 302'><defs><marker id='t7u2-m2' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><text class='s' x='170' y='18' text-anchor='middle'>Without a local exchange</text><rect class='d-lup' x='12' y='86' width='140' height='44' rx='8' stroke-width='2'/><text x='82' y='104' text-anchor='middle'>Network A</text><text class='s' x='82' y='121' text-anchor='middle'>your city</text><rect class='d-lup' x='188' y='86' width='140' height='44' rx='8' stroke-width='2'/><text x='258' y='104' text-anchor='middle'>Network B</text><text class='s' x='258' y='121' text-anchor='middle'>your city</text><rect class='d-rose' x='90' y='28' width='160' height='34' rx='8' stroke-width='2'/><text x='170' y='49.5' text-anchor='middle'>Network abroad</text><path class='d-ink' d='M70 84V45H86' fill='none' stroke-width='2' marker-end='url(#t7u2-m2)'/><path class='d-ink' d='M252 45H268V82' fill='none' stroke-width='2' marker-end='url(#t7u2-m2)'/><path class='d-ink' d='M12 148H328' fill='none' stroke-width='2' stroke-dasharray='5 4'/><text class='s' x='170' y='170' text-anchor='middle'>With a local exchange</text><rect class='d-lup' x='12' y='184' width='140' height='44' rx='8' stroke-width='2'/><text x='82' y='202' text-anchor='middle'>Network A</text><text class='s' x='82' y='219' text-anchor='middle'>your city</text><rect class='d-lup' x='188' y='184' width='140' height='44' rx='8' stroke-width='2'/><text x='258' y='202' text-anchor='middle'>Network B</text><text class='s' x='258' y='219' text-anchor='middle'>your city</text><rect class='d-sage' x='80' y='250' width='180' height='44' rx='8' stroke-width='2'/><text x='170' y='268' text-anchor='middle'>Exchange point</text><text class='s' x='170' y='285' text-anchor='middle'>your city</text><path class='d-ink' d='M50 230V272H76' fill='none' stroke-width='2' marker-end='url(#t7u2-m2)'/><path class='d-ink' d='M262 272H290V232' fill='none' stroke-width='2' marker-end='url(#t7u2-m2)'/></svg>",
       alt:"Two pictures. Without a local exchange, data from Network A goes up to a network abroad and then down to Network B, although A and B are in the same city. With a local exchange, the data goes from Network A to an exchange point in the city and on to Network B.",
       cap:"Same two networks, same city, two very different trips."
      },
      "Exchange points can grow large. The one in São Paulo is part of IX.br, a system run for Brazil by a nonprofit organization. A trade newspaper reported a record of 50 terabits per second, about 2,500 times the peak in Kenya in 2019. That makes the Brazilian system one of the largest in the world."
     ]
    },
    {
     h:"Your turn 1: what does the room save?",
     body:[
      {h:"Your turn 1"},
      "Imagine a small internet company with 800 units of traffic a month. Transit costs $5 for each unit. The company joins a local exchange for $600 a month. After that, 40 percent of its traffic goes through the exchange, and it pays transit only for the rest.",
      {
       ol:[
        "What did the company pay each month before?",
        "What does it pay now, with the exchange fee?",
        "Suppose that only 10 percent of the traffic could go through the exchange. Is it still worth $600?",
        "Name one thing that customers would notice."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Question", "Working", "Result"],
        ["1", "800 × $5", "$4,000"],
        ["2", "60% of 800 is 480. 480 × $5 = $2,400, plus $600", "$3,000. It saves $1,000"],
        ["3", "10% of 800 is 80. 80 × $5 = $400 saved, but the fee is $600", "No, not for the money alone"],
        ["4", "Shorter trips", "Local pages and calls react faster"]
       ]
      },
      "Question 3 explains why an empty exchange stays empty. The room is worth more with each network that joins, so the first members take a risk for the others. In several countries, a university, a regulator or a nonprofit helped with the first steps."
     ]
    },
    {
     h:"Who pays for a cable under the sea?",
     body:[
      "How the cables work is explained in {{cables-data-centres}}. Here we ask who pays. There are three common answers.",
      {
       table:[
        ["Model", "A real case", "What the payers get"],
        [
         "**A group** (consortium)",
         "2Africa, around the African continent. Partners include Meta, China Mobile International, MTN, Orange, stc, Telecom Egypt, Vodafone and WIOCC. Its core was finished in November 2025",
         "Each partner gets part of the capacity"
        ],
        [
         "**One company**",
         "Large platforms pay for some cables alone, to join their own data centers",
         "Full control, and capacity to share or sell"
        ],
        [
         "**Public money**",
         "The East Micronesia Cable, for Kosrae (Micronesia), Nauru and Tarawa (Kiribati). Australia, Japan and the United States paid",
         "Service for small places, and influence for the governments that pay"
        ]
       ]
      },
      "The names in the first row show something. Phone companies from Africa, Asia and Europe work beside a US platform. They are partners in the water and rivals on land.",
      "The Pacific case shows a different need. Tarawa and Kosrae are small and far away, so a cable there can’t earn back its price. The three governments speak of development and reliable connections. Researchers add another motive: rich states also compete for influence in the region. The island governments have goals of their own, such as online schooling, health care and work. All of these can be true at once."
     ]
    },
    {
     h:"Is it a problem when platforms own the cables?",
     body:[
      "Telecom companies once paid for most ocean cables. Now a few very large internet companies are among the biggest investors. People judge this differently.",
      {
       table:[
        ["“This is good news”", "“This is a risk”"],
        [
         "They have the money, and they build quickly where the need grows",
         "A few firms then own the apps, the data centers **and** the road between them"
        ],
        ["Local companies in a group get capacity that they couldn’t pay for alone", "The largest partner can shape the route and the conditions"],
        ["More cables mean lower prices and more ways around a break", "A firm may invest where its own business is, and pass by smaller places"],
        ["Each country can set conditions before a cable comes ashore", "A poor country has little power to say no to the only offer"]
       ]
      },
      "What could change a careful person’s mind? Prices before and after a cable arrives. A list of who may buy capacity, and for how much. How often small places are connected. You can look for such figures. Only then should you call it “good” or “bad”.",
      "And a country isn’t helpless. A cable needs permits, land for a station, and rules about who may connect to it. **The rules for bringing a cable ashore can matter more than the thousands of kilometers of cable in the sea.**"
     ]
    },
    {
     h:"Your turn 2: two offers",
     body:[
      {h:"Your turn 2"},
      "Imagine an island country with 60,000 people and one old satellite link. It has two offers.",
      {
       list:[
        "**Offer A:** A large platform builds a cable for free. For 15 years, only one local phone company may use it.",
        "**Offer B:** Three governments pay half. The island borrows the rest for 20 years. Any local network may connect at a published price."
       ]
      },
      "Use these five questions. Which answers are missing? Which offer would you like to improve, and how?",
      {
       ol:[
        "Who owns it, and who repairs it?",
        "Who may connect, and at what price?",
        "What does it cost in total, including the loan?",
        "What happens if the owner leaves?",
        "Is there a second way out if it breaks?"
       ]
      }
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       table:[
        ["Question", "Offer A", "Offer B"],
        ["1. Owner and repairs", "The platform. Repairs: not said", "Not clear. Ask"],
        ["2. Who may connect", "One company, so it can set a high price", "Everyone, at a published price"],
        ["3. Total cost", "Free to build. People may pay later in their phone bills", "A loan for 20 years"],
        ["4. If the owner leaves", "Not said", "Not said"],
        ["5. Second way out", "Keep the satellite link", "Keep the satellite link"]
       ]
      },
      "There is no single right choice here. You could ask for a better A: “The cable is welcome, if every network may connect.” Or for a better B: “Lower the loan, and train local repair staff.” A good answer names the missing facts first. Did you notice that “free” didn’t tell you what the service will cost?"
     ]
    },
    {
     h:"Where you’ll see this, and common misconceptions",
     body:[
      {
       list:[
        "**A slow local website:** the path may leave your country and come back.",
        "**News about a new cable:** look for the owners, and for the words “open access”.",
        "**A map of exchange points:** the website `peeringdb.com` lists them by country. Is there one near you?"
       ]
      },
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["The internet has a center", "It is made of networks that meet in many places"],
        ["Data takes the shortest way on the map", "It takes the way that contracts and connections allow"],
        ["Governments own the ocean cables", "Most belong to companies or groups of companies. Some have public money"],
        ["A new cable makes the internet cheap at once", "Prices also depend on who may use it, and on competition on land"]
       ]
      },
      {h:"Key terms"},
      {terms:["tas-internet-exchange", "tas-peering", "tas-transit", "undersea-cable"]}
     ]
    }
   ],
   try:[
    {
     id:"t7u2-l2-x1",
     after:1,
     type:"mcq",
     q:"A university and a local internet company exchange a lot of data. They connect directly, and neither pays the other. What is this?",
     options:[
      {t:"Peering", ok:true, why:"In peering, each network carries the data for its own users and swaps data with the other one."},
      {t:"Transit", why:"In transit, one side pays the other so that it can reach the whole internet. Here, nobody pays."},
      {t:"A consortium", why:"A consortium is a group that shares the cost of something, such as an ocean cable."},
      {t:"Roaming", why:"Roaming means that a phone uses a foreign network."}
     ]
    },
    {
     id:"t7u2-l2-x2",
     after:3,
     type:"number",
     q:"Imagine a company with 500 units of traffic. Transit costs $4 a unit. An internet exchange costs $300 a month and takes 30 percent of the traffic. How much does the company save each month?",
     answer:300,
     tol:0,
     unit:"dollars",
     why:"30% of 500 is 150 units. The company pays 150 × $4 = $600 less for transit. Take away the $300 fee, and it saves **$300**.",
     wrongs:[
      {v:600, tol:0, why:"The company does save this much on transit, but you still have to subtract the fee for the exchange."},
      {v:1700, tol:0, why:"This is what the company pays now: $1,400 for transit plus $300. The question asks how much it saves."},
      {v:1400, tol:0, why:"This is only the new bill for transit."}
     ]
    },
    {
     id:"t7u2-l2-x3",
     after:1,
     type:"order",
     q:"Your city has **no** internet exchange. You use Network A, and your neighbor uses Network B. Put the trip of your message to the neighbor in order.",
     items:[
      {t:"Your phone sends it to Network A", why:"Your message starts at your own provider, Network A."},
      {t:"Network A gives it to a larger network that it pays", why:"There’s no local place where the networks meet, so Network A has to use transit."},
      {t:"The larger network passes it on in another country", why:"The networks meet far away, so your message has to leave the country."},
      {t:"Network B receives it and brings it to your neighbor", why:"Network B is your neighbor’s provider, so it brings the message back, a few meters from you."}
     ]
    },
    {
     id:"t7u2-l2-x4",
     after:5,
     type:"sort",
     q:"Platforms pay for more and more ocean cables. Which side does each argument support?",
     buckets:["Good news", "A risk"],
     items:[
      {t:"A break hurts less when there are more routes.", b:0, why:"When there are more cables, the data can take another way if one breaks."},
      {t:"The same firm could own the app and the road to it.", b:1, why:"One company could get too much power this way."},
      {t:"Local companies share a cable that none could pay for alone.", b:0, why:"As a group, the companies can afford a cable that each one couldn’t pay for alone."},
      {t:"Places without big business may be left out.", b:1, why:"The investor builds where it needs a cable itself, not where people need one most."},
      {t:"A government with one offer can’t bargain.", b:1, why:"If there’s only one offer, the government is in a weak position when they talk about the terms."},
      {t:"The money is there today, without new taxes.", b:0, why:"Private companies can invest quickly, and nobody has to wait for tax money."}
     ]
    },
    {
     id:"t7u2-l2-x5",
     after:4,
     type:"match",
     q:"Who mainly pays in each case?",
     pairs:[
      ["Eight telecom companies and a platform each pay a part", "A group (consortium)", "These companies share the cost, and they share the capacity too."],
      ["A search company builds a cable between its two data centers", "One company", "The search company pays for the cable alone, so it also controls it alone."],
      ["Three governments pay for a cable to small islands", "Public money", "The cable can’t earn enough to pay for itself, so the governments pay."]
     ]
    },
    {
     id:"t7u2-l2-x6",
     after:0,
     type:"mcq",
     q:"Why was the exchange in Nairobi useful for companies that compete with each other?",
     options:[
      {t:"It lets them agree on one common price for all customers", why:"An exchange only passes data on. If the companies agreed on prices, that could even be illegal."},
      {t:"Each one saves money and gets faster local connections", ok:true, why:"The companies compete for customers, but all of them gain when they connect in one shared room."},
      {t:"It gives the government control over each company", why:"The companies founded the exchange themselves."},
      {t:"It replaces the cables to other continents", why:"Data for other countries still has to travel through long cables."}
     ]
    },
    {
     id:"t7u2-l2-x7",
     after:5,
     type:"explain",
     q:"Your town’s newspaper writes, “A tech giant gives our country a free cable!” Write a short comment with one good point and two questions.",
     size:"3–5 sentences",
     model:"A new cable could make our connection faster and give us a second way out if the old one breaks. That is good news. But I’d like to know who may use it. If only one phone company can connect, our bills may stay high. And who pays for repairs after the first few years?",
     points:[
      "Names one real advantage",
      "Asks who may connect, or at what price",
      "Asks a second question, for example about repairs, ownership or time",
      "Stays fair to the company"
     ]
    }
   ],
   apply:{
    intro:"Look at how your own country, or one that interests you, is connected. Use a public map such as `submarinecablemap.com`, a search, or your own knowledge. If the country has no coast, look for the neighbors that its cables cross.",
    tasks:[
     {
      t:"Our ways out",
      how:[
       "Write how many international cables you find, and the names of two.",
       "Find the owners of one. Is it a group, one company, or public money?",
       "Search for the country’s name and “internet exchange point”. Is there one, and who runs it?",
       "Choose the most important of the five questions for your country, and write why."
      ],
      write:"Cables… Owners of one… Exchange point… My most important question, because…"
     }
    ],
    proof:"Four short notes, and one question you could ask a local journalist or official."
   },
   read:[
    {
     book:"eir",
     where:"Chapter 12 “Connectivity, Communications and Technology”",
     note:"How communication networks changed relations between countries."
    }
   ],
   sources:[
    {
     t:"Internet Society (September 2020), How Peering and Infrastructure Development Improved Connectivity in Kenya, Speeding Economic Growth",
     url:"https://www.internetsociety.org/blog/2020/09/how-peering-and-infrastructure-development-improved-connectivity-in-kenya-speeding-economic-growth/"
    },
    {
     t:"Internet Society (2020), Anchoring the African Internet Ecosystem: Lessons from Kenya and Nigeria",
     url:"https://www.internetsociety.org/resources/doc/2020/ixp-report-2020/"
    },
    {
     t:"Telecom Egypt (2025), The Completion of 2Africa: A Consortium Milestone for Global Connectivity",
     url:"https://ir.te.eg/en/CorporateNews/PressRelease/232/The-Completion-of-2Africa-A-Consortium-Milestone-for-Global-Connectivity"
    },
    {
     t:"US Department of State (2023), Work to Start on East Micronesia Cable Following Contract Signing",
     url:"https://2021-2025.state.gov/work-to-start-on-east-micronesia-cable-following-contract-signing/"
    },
    {
     t:"Australian Infrastructure Financing Facility for the Pacific (2025), East Micronesia Cable lands in third and final Pacific location of Kosrae, FSM",
     url:"https://www.aiffp.gov.au/news/east-micronesia-cable-lands-third-and-final-pacific-location-kosrae-fsm"
    },
    {
     t:"Telecompaper, Brazilian Internet Exchange hits 50 Tbps traffic record",
     url:"https://www.telecompaper.com/news/brazilian-internet-exchange-hits-50-tbps-traffic-record--1566160"
    }
   ]
  },
  {
   id:"t7u2-l3",
   title:"Open standards and open source",
   minutes:55,
   hook:{
    q:"In 1988, the US government decided which family of network rules its offices should ask for when they bought computers. Which one did it choose?",
    options:["The rules that the internet uses today", "A rival called OSI", "A secret military standard", "The rules of one large computer maker"],
    answer:1,
    reveal:"**OSI, the rival.** Governments, phone companies and large computer makers supported it. The internet’s rules, TCP/IP, won in the end. Official support, many experts and good plans weren’t enough. Today’s lesson asks why some shared rules win, what makes a rule “open”, and when a government should require one."
   },
   goals:[
    "Tell apart a standard, a piece of open source software and a product",
    "Check how open a standard is with four questions",
    "Explain why TCP/IP won over OSI, with more than one reason",
    "Give the best arguments for and against a standard that is required by law"
   ],
   learn:[
    {
     h:"The official winner that lost",
     body:[
      {lead:"In the 1970s, computers from different makers could hardly talk to each other. Two answers grew side by side."},
      "**OSI** (Open Systems Interconnection) began in 1977 and 1978 at the International Organization for Standardization. Experts from 10 countries came to its first large meeting. The idea was generous: everyone affected should help to write the rules. In 1988, the US government told its agencies to ask for OSI in the computers they bought after August 1990. European governments supported it too.",
      "**TCP/IP** came from research paid for by the US Defense Department. On January 1, 1983, the ARPANET, an early network of US universities and research centers, had to change to it. The same money helped to put TCP/IP into a popular university version of the Unix system.",
      "Andrew Russell, a historian of technology, describes what happened next. In OSI’s meetings, computer makers and phone companies fought for different designs. To keep the peace, the committees added options for both, and the standard became large and slow. Its paper documents had to be bought. TCP/IP was simpler, its documents were free, and it was **already running**. In 1989, a speaker asked, “Is OSI Too Late?” By the middle of the 1990s, the question had been answered.",
      "Russell warns against drawing a simple lesson from this. OSI was open to more groups than TCP/IP was, and this openness slowed it down. TCP/IP wasn’t simply “the people’s choice” either: it had years of military money behind it. OSI also left something useful. Its seven layers are still in many textbooks."
     ]
    },
    {
     h:"Three things that sound the same",
     body:[
      "People mix up three words. Separate them, and many arguments become clear.",
      {
       table:[
        ["", "What it is", "Kitchen comparison", "Internet example"],
        [
         "**[[tas-open-standard|Open standard]]**",
         "A shared rule that anyone can read and use",
         "“One cup is 250 milliliters”",
         "The rules for web pages"
        ],
        [
         "**[[it-open-source|Open source]]**",
         "Software whose code anyone may use and change",
         "A recipe that you may copy and improve",
         "The Linux system"
        ],
        ["**Product**", "A thing that you use or buy", "A cake from the shop", "A browser on your phone"]
       ]
      },
      "All combinations exist. A closed product can follow an open standard: several browsers with secret parts show the same open web pages. And open source software can use a format that nobody else understands.",
      {
       fig:"<svg viewBox='0 0 340 268'><defs><marker id='t7u2-m3' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-gold' x='90' y='104' width='160' height='56' rx='8' stroke-width='2'/><text x='170' y='128' text-anchor='middle'>Open standard</text><text class='s' x='170' y='145' text-anchor='middle'>the shared rule</text><rect class='d-sage' x='8' y='8' width='150' height='50' rx='8' stroke-width='2'/><text x='83' y='29' text-anchor='middle'>Browser 1</text><text class='s' x='83' y='46' text-anchor='middle'>open source</text><rect class='d-rose' x='182' y='8' width='150' height='50' rx='8' stroke-width='2'/><text x='257' y='29' text-anchor='middle'>Browser 2</text><text class='s' x='257' y='46' text-anchor='middle'>closed product</text><rect class='d-rose' x='8' y='206' width='150' height='50' rx='8' stroke-width='2'/><text x='83' y='227' text-anchor='middle'>School website</text><text class='s' x='83' y='244' text-anchor='middle'>made by a company</text><rect class='d-sage' x='182' y='206' width='150' height='50' rx='8' stroke-width='2'/><text x='257' y='227' text-anchor='middle'>Screen reader</text><text class='s' x='257' y='244' text-anchor='middle'>made by volunteers</text><path class='d-ink' d='M83 58L130 104' fill='none' stroke-width='2'/><path class='d-ink' d='M257 58L210 104' fill='none' stroke-width='2'/><path class='d-ink' d='M130 160L83 206' fill='none' stroke-width='2'/><path class='d-ink' d='M210 160L257 206' fill='none' stroke-width='2'/></svg>",
       alt:"An open standard is in the center. Four different things are connected to it: an open source browser, a browser that is a closed product, a school website made by a company, and a screen reader made by volunteers.",
       cap:"Four makers never met. They work together because they follow the same rule."
      },
      "The people who look after open source software have their own lesson elsewhere ({{it-open-source-care}}). Here we stay with the rules."
     ]
    },
    {
     h:"How open is it? Four questions",
     body:[
      {
       ol:[
        "**Can I read it?** Is the full text public, and free or cheap?",
        "**Can I use it?** May anyone build with it, without asking for permission or paying a high fee?",
        "**Can I help to change it?** Is there a process that others can join?",
        "**Is there more than one maker?** If one company disappears, does the rule live on in other products?"
       ]
      },
      "Openness has degrees. Two real cases show it.",
      "**The web.** On April 30, 1993, CERN, the European physics laboratory, put the software of the World Wide Web in the public domain. Anyone could use it without a fee. The rules are now developed at open organizations with many members.",
      "**The QR code.** A Japanese company, Denso Wave, presented it in 1994, for car parts. The company held a patent, and it announced that it wouldn’t use its rights against people who followed the standard. Later the code became an international standard. So the QR code began in **one company** and became open by its owner’s decision. Decades later, shops, buses and restaurants around the world use it.",
      "People disagree about question 2. Some standards contain patented ideas, and users pay a fee that should be “fair and reasonable”. Phone networks work like this. Its defenders say that the fee pays for years of research. Critics say that a standard with a fee isn’t open, because small makers and volunteers can’t pay."
     ]
    },
    {
     h:"Your turn 1: open, partly open or closed?",
     body:[
      {h:"Your turn 1"},
      "Use the four questions. Decide for each case: **open**, **partly open** or **closed**? Give the question that helped you most.",
      {
       ol:[
        "Imagine a note app that saves files in its own format. The company doesn’t publish how the format works.",
        "A video standard is described in a public document. Makers of devices pay a small fee for each device.",
        "Imagine a rule for bus timetables. The text is free, twelve programs use it, and changes are discussed on a public list.",
        "Imagine a free, open source game that saves its results in a form that only this game can read. The code shows how."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Case", "Answer", "Why"],
        ["1", "Closed", "Question 1: nobody outside can read the rule"],
        ["2", "Partly open", "Questions 1 and 2 give different answers: public, but not free to use"],
        ["3", "Open", "Yes to all four"],
        ["4", "Partly open", "Anyone can study the code, but there is one maker and no shared rule"]
       ]
      },
      "Case 4 is the interesting one. The software is as open as it can be, and you still couldn’t move your results to another game easily. **Open source helps you to look inside. An open standard helps you to leave.** When leaving is hard, people speak of [[vendor-lock-in]]."
     ]
    },
    {
     h:"Should the law choose a standard?",
     body:[
      "OSI shows that a government can choose a standard and lose. Sometimes a law works differently. In the European Union, new phones, tablets and many other small devices sold since December 28, 2024 must be able to charge with the same connector, USB-C.",
      {
       table:[
        ["Require it by law", "Leave it to makers and users"],
        ["When every maker keeps its own system, buyers pay for it again and again", "The market often finds one standard by itself, and cheaper"],
        ["Less waste: one charger for several devices", "A law can freeze today’s solution and make a better one arrive later"],
        [
         "Small makers can join, because the rule is known and equal for all",
         "Officials can’t know which technology will win. OSI is the famous example"
        ],
        [
         "A public office can require open formats, so that its files can be read in 30 years",
         "Buyers can choose open products themselves, without a law"
        ]
       ]
      },
      "Supporters of the USB-C rule add that the law can be updated. Its critics answer that updating a law takes longer than updating a cable. Which facts would help? The number of chargers thrown away before and after the rule. Prices. And, some years later, whether new charging ideas came to Europe later than to other places."
     ]
    },
    {
     h:"Your turn 2: advise a library",
     body:[
      {h:"Your turn 2"},
      "Imagine that a public library will scan 20,000 old local photos. A company offers a beautiful, cheap system. It saves the pictures in the company’s own format.",
      "Write three questions for the company, and one sentence of advice for the library."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ex:"1. Can we save all the pictures and their descriptions in a common, public format?\n2. Which other programs can open these files today?\n3. What does it cost to take everything with us if we leave?\nAdvice: Buy the system only if the library also keeps a full copy in an open format, and test the copy once a year.",
       label:"Model answer"
      },
      "The advice doesn’t say “never buy a closed product”. The library may need its good search and its support. It says: **keep the exit open.**"
     ]
    },
    {
     h:"Where you’ll see this, and common misconceptions",
     body:[
      {
       list:[
        "**“Save as…”:** the list of formats shows which ones other programs can open.",
        "**“Export my data”** in an app: into which format?",
        "**A public job offer or contract:** many public offices ask for open formats."
       ]
      },
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["The best technology always wins", "Timing, price, free documents and working software matter as well"],
        ["An open standard means open source", "Closed products can follow open standards, and many do"],
        ["Open means that nobody earns money", "Companies earn a lot with products that follow open rules"],
        ["Official support is enough", "OSI had it. People also need something that works now"]
       ]
      },
      {h:"Key terms"},
      {terms:["tas-open-standard", "it-open-source", "vendor-lock-in", "protocol", "web-standard"]}
     ]
    }
   ],
   try:[
    {
     id:"t7u2-l3-x1",
     after:0,
     type:"mcq",
     q:"Which reason did **not** help TCP/IP to win, according to this lesson?",
     options:[
      {t:"Its documents were free for everyone who wanted them", why:"Free documents did help TCP/IP. People had to buy OSI’s documents on paper."},
      {t:"It was already working in many places", why:"This helped TCP/IP a lot, because people could use it right away."},
      {t:"Public money had paid for its development", why:"Public money did help TCP/IP. The US Defense Department paid for the research."},
      {t:"More kinds of groups were allowed to write it", ok:true, why:"It was OSI that invited more groups, and this slowed it down."}
     ]
    },
    {
     id:"t7u2-l3-x2",
     after:1,
     type:"sort",
     q:"Standard, open source software or product?",
     buckets:["Open standard", "Open source software", "Closed product"],
     items:[
      {t:"The public rule for how an email address is written", b:0, why:"This is a rule, and every program can follow it."},
      {t:"A calendar program whose code anyone may change", b:1, why:"This is a program, not a rule, and anyone may change its code."},
      {t:"A phone app with secret code that you buy", b:2, why:"You can use the app, but you can’t see its code or change it."},
      {t:"The published form of a QR code", b:0, why:"The form is published, so any maker can build a printer or a reader for it."},
      {t:"The Linux system, which many people improve", b:1, why:"Linux is software. Its code is public, and people may change it."},
      {t:"A paid photo program that opens common picture files", b:2, why:"The program can open files in an open format, but the program itself is closed."}
     ]
    },
    {
     id:"t7u2-l3-x3",
     after:2,
     type:"match",
     q:"Match each statement with the question it answers.",
     pairs:[
      ["“The full text is on a public website.”", "Can I read it?", "If the text is public, you can read it."],
      ["“You can build it into your device without a contract.”", "Can I use it?", "This sentence is about permission and fees, so it tells you whether you can use the standard."],
      ["“Suggestions are discussed on an open list.”", "Can I help to change it?", "The list is open, so other people can take part in the discussion."],
      ["“Seven companies sell programs for it.”", "Is there more than one maker?", "With seven makers, the standard survives even if one of them stops."]
     ]
    },
    {
     id:"t7u2-l3-x4",
     after:2,
     type:"mcq",
     q:"What made the QR code useful for everyone?",
     options:[
      {
       t:"Its owner chose not to use its patent against users of the standard",
       ok:true,
       why:"Denso Wave kept its rights, but it let people use the code freely."
      },
      {t:"It was invented by a large group of governments that shared the costs equally", why:"One Japanese company presented the QR code in 1994."},
      {t:"It has never had an owner or a patent", why:"There was a patent, and the company decided how to use it."},
      {t:"A law forced all shops in the world to print it", why:"No law forced the shops. They chose the QR code because it’s easy and cheap."}
     ]
    },
    {
     id:"t7u2-l3-x5",
     after:5,
     type:"spot",
     q:"This is a practice speech about a required charger. Tap the sentences that are **not** real arguments, only attacks or empty claims.",
     ask:"isn’t an argument",
     parts:[
      {t:"One charger for five devices means less waste.", flag:false, why:"This is a real argument, because it gives a reason that you can check with figures."},
      " ",
      {t:"Only idiots like many different cables.", flag:true, why:"This sentence insults people and gives no reason."},
      " ",
      {t:"A law may slow down a better connector.", flag:false, why:"Critics use this reason. Time will show how strong it is."},
      " ",
      {t:"Everybody knows that the rule is perfect.", flag:true, why:"The speaker says “everybody knows” but gives no reason."},
      " ",
      {t:"Small makers gain when the rule is the same for all.", flag:false, why:"You can test this argument: do more small makers sell devices now?"}
     ]
    },
    {
     id:"t7u2-l3-x6",
     after:5,
     type:"number",
     q:"Imagine a school that pays $30 a year for each of 40 licenses of a closed program. It wants to leave. Moving its files costs $2,500 once, and the new program is free. After how many full years has the school saved money? Count whole years.",
     answer:3,
     tol:0,
     unit:"years",
     why:"The school pays 40 × $30 = $1,200 a year. After 2 years it has saved $2,400, but moving cost $2,500. After **3** years it has saved $3,600.",
     wrongs:[
      {v:2, tol:0, why:"After 2 years the school has saved $2,400, but the move cost $2,500."},
      {v:1, tol:0, why:"In one year the school saves $1,200. That’s less than half of what the move cost."},
      {v:83, tol:0, why:"You divided $2,500 by $30, but the school pays for 40 licenses, not for one."}
     ]
    },
    {
     id:"t7u2-l3-x7",
     after:4,
     type:"explain",
     q:"A colleague says, “This app is open source, so our data is safe if we want to leave.” Explain what is right and what is missing.",
     size:"3–5 sentences",
     model:"You’re right that we can look into the code, and that others could continue the app if its makers stop. But that doesn’t mean that another program can read our files. For that, the app should save our data in an open format. Let’s test it: export ten files today and open them in a different program.",
     points:["Says what open source does give", "Explains that a common format is a separate question", "Suggests a test or a check", "Is respectful"]
    }
   ],
   apply:{
    intro:"Choose one kind of file that matters to you: photos, notes, music, contacts or a school project. Look at one program that you use for it. You don’t need to change anything.",
    tasks:[
     {
      t:"Can I leave?",
      how:[
       "Find “Export”, “Download” or “Save as” in the program. Write down the formats it offers.",
       "Search for one format’s name. Can other programs open it? Name two.",
       "Answer the four questions about this format with yes, no or partly.",
       "Write one sentence: “If this program closed tomorrow, I would…”"
      ],
      write:"Kind of file… Formats… Two other programs… Four answers… If it closed tomorrow, I would…"
     }
    ],
    proof:"Four answers, and a plan in one sentence."
   },
   read:[
    {
     book:"osecon",
     where:"Section 13.3 “Public Goods”",
     note:"Why useful things that everyone can share are hard to pay for. An open standard has much in common with them."
    }
   ],
   sources:[
    {
     t:"Russell, A. L. (2013), OSI: The Internet That Wasn’t. IEEE Spectrum",
     url:"https://spectrum.ieee.org/computing/networks/osi-the-internet-that-wasnt"
    },
    {
     t:"NIST (1988 and 1991), Government Open Systems Interconnection Profile (GOSIP), FIPS PUB 146",
     url:"https://nvlpubs.nist.gov/nistpubs/Legacy/FIPS/fipspub146-1.pdf"
    },
    {t:"CERN, Licensing the web", url:"https://home.cern/science/computing/the-birth-of-the-web/licensing-web/"},
    {
     t:"IEEE and Engineering and Technology History Wiki, Milestones: QR (Quick Response) Code, 1994",
     url:"https://ethw.org/Milestones:QR_(Quick_Response)_Code,_1994"
    },
    {t:"Japan Patent Office, page on the QR code", url:"https://www.jpo.go.jp/e/news/koho/innovation/01_qrcode_e.html"},
    {
     t:"European Commission (December 28, 2024), EU common charger rules: Power all your devices with a single charger",
     url:"https://commission.europa.eu/news/eu-common-charger-rules-power-all-your-devices-single-charger-2024-12-28_en"
    }
   ]
  },
  {
   id:"t7u2-l4",
   title:"Net neutrality, and who pays",
   minutes:60,
   hook:{
    q:"In 2015, Facebook offered people in India a few dozen websites and services on their phones, free of data costs. In February 2016, India’s telecom regulator made a decision. What was it?",
    options:[
     "Every company had to copy the offer",
     "Data prices could no longer depend on the content",
     "The offer was allowed for poor families only",
     "Facebook had to pay for all data in India"
    ],
    answer:1,
    reveal:"**Prices could no longer depend on the content.** The free offer had to end. Some people cheered: one company shouldn’t choose the internet for the poor. Others were disappointed: something free was taken away from people who had nothing. Both had serious reasons. This lesson teaches you those reasons, so that you can explain the dispute to someone on either side."
   },
   goals:[
    "Explain net neutrality with four ways to treat data",
    "Say what zero rating is, and give the best case for and against it",
    "Explain the dispute about network fees between telecom and content companies",
    "Separate facts, forecasts and values in an argument about the internet"
   ],
   learn:[
    {
     h:"Free, but only these sites",
     body:[
      {lead:"In February 2016, hundreds of millions of people in India weren’t online yet. The question was how to change that."},
      "Facebook’s answer was **Free Basics**. Together with a phone company, it offered simple versions of some services at no cost: news, weather, health information, and Facebook. When a phone company doesn’t count certain services toward your data, we speak of **[[tas-zero-rating|zero rating]]**.",
      "India’s regulator, TRAI, asked the public. On February 8, 2016, it decided: a provider may not charge different prices for data **because of its content**. There is an exception for emergencies. A company that breaks the rule can be fined 50,000 rupees a day.",
      "TRAI’s paper reports the arguments fairly. **For** such offers: they bring people online for the first time, who may pay for the full internet later. **Against** them: the provider becomes a gatekeeper, and new or small websites lose. The regulator also wrote that people who have never been online can’t easily judge what is missing. And it noted that other places had decided differently."
     ]
    },
    {
     h:"The idea: carry everything equally",
     body:[
      "**[[tas-net-neutrality|Net neutrality]]** is the principle that your internet provider treats all legal data in the same way. It doesn’t matter who sent it, what it says, or which app it belongs to. Compare it with the electricity company: it doesn’t ask which brand of refrigerator you use.",
      "Without the principle, a provider could do four things.",
      {
       fig:"<svg viewBox='0 0 340 312'><defs><marker id='t7u2-m4' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-gold' x='8' y='8' width='152' height='40' rx='8' stroke-width='2'/><text x='84' y='32.5' text-anchor='middle'>What you ask for</text><rect class='d-gold' x='180' y='8' width='152' height='40' rx='8' stroke-width='2'/><text x='256' y='32.5' text-anchor='middle'>What reaches you</text><rect class='d-panel' x='8' y='60' width='76' height='36' rx='8' stroke-width='2'/><text x='46' y='82.5' text-anchor='middle'>Video A</text><rect class='d-rose' x='216' y='60' width='116' height='36' rx='8' stroke-width='2'/><text class='s' x='274' y='82.5' text-anchor='middle'>nothing</text><text class='s' x='150' y='73' text-anchor='middle'>blocked</text><path class='d-ink' d='M86 82H190' fill='none' stroke-width='2' stroke-dasharray='5 4'/><rect class='d-panel' x='8' y='110' width='76' height='36' rx='8' stroke-width='2'/><text x='46' y='132.5' text-anchor='middle'>Video B</text><rect class='d-rose' x='216' y='110' width='116' height='36' rx='8' stroke-width='2'/><text class='s' x='274' y='132.5' text-anchor='middle'>late, in pieces</text><text class='s' x='150' y='123' text-anchor='middle'>slowed</text><path class='d-ink' d='M86 132H212' fill='none' stroke-width='2' stroke-dasharray='5 4' marker-end='url(#t7u2-m4)'/><rect class='d-panel' x='8' y='160' width='76' height='36' rx='8' stroke-width='2'/><text x='46' y='182.5' text-anchor='middle'>Video C</text><rect class='d-lup' x='216' y='160' width='116' height='36' rx='8' stroke-width='2'/><text class='s' x='274' y='182.5' text-anchor='middle'>first in line</text><text class='s' x='150' y='173' text-anchor='middle'>paid fast lane</text><path class='d-ink' d='M86 182H212' fill='none' stroke-width='2' marker-end='url(#t7u2-m4)'/><rect class='d-panel' x='8' y='210' width='76' height='36' rx='8' stroke-width='2'/><text x='46' y='232.5' text-anchor='middle'>Video D</text><rect class='d-lup' x='216' y='210' width='116' height='36' rx='8' stroke-width='2'/><text class='s' x='274' y='232.5' text-anchor='middle'>same, not counted</text><text class='s' x='150' y='223' text-anchor='middle'>zero rating</text><path class='d-ink' d='M86 232H212' fill='none' stroke-width='2' marker-end='url(#t7u2-m4)'/><rect class='d-panel' x='8' y='260' width='76' height='36' rx='8' stroke-width='2'/><text x='46' y='282.5' text-anchor='middle'>Video E</text><rect class='d-sage' x='216' y='260' width='116' height='36' rx='8' stroke-width='2'/><text class='s' x='274' y='282.5' text-anchor='middle'>same as all</text><text class='s' x='150' y='273' text-anchor='middle'>equal treatment</text><path class='d-ink' d='M86 282H212' fill='none' stroke-width='2' marker-end='url(#t7u2-m4)'/></svg>",
       alt:"Five videos on their way to you. Video A is blocked and nothing reaches you. Video B is slowed and arrives late, in pieces. Video C has a paid fast lane and is first in line. Video D has zero rating: it arrives the same way but is not counted. Video E gets equal treatment, the same as the others.",
       cap:"Four special treatments, and the neutral one at the bottom."
      },
      "Neutral doesn’t mean “no management at all”. When too many people are online, a provider may have to slow traffic for a while. It may also stop an attack. Most rules allow this if the reason is technical, and if it doesn’t depend on who pays."
     ]
    },
    {
     h:"Your turn 1: neutral or not?",
     body:[
      {h:"Your turn 1"},
      "Decide for each case. Is it neutral, or special treatment? Which kind?",
      {
       ol:[
        "A network is overloaded during a storm. For an hour, everyone’s videos come in lower quality.",
        "A provider sells television. It slows down a competing video service, and doesn’t tell anyone.",
        "A plan has 5 gigabytes. One music app isn’t counted.",
        "A more expensive plan is faster for everything."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Case", "Answer", "Why"],
        ["1", "Neutral management", "A technical reason, for a short time, and the same for all videos"],
        ["2", "Slowing", "One service is treated worse because of who it is"],
        ["3", "Zero rating", "The app arrives normally. Its **price** is special"],
        ["4", "Neutral", "You pay for speed. The content makes no difference"]
       ]
      },
      "Case 4 surprises many people. Net neutrality isn’t about equal speed for all customers. It is about equal treatment of what they choose."
     ]
    },
    {
     h:"The best case on each side",
     body:[
      "Should the law require it? Here is what careful people on each side say.",
      {
       table:[
        ["Rules are needed", "Rules do harm, or aren’t needed"],
        [
         "Many homes have only one or two providers. If one misbehaves, people can’t simply change",
         "Where companies compete, a provider that blocks things loses customers"
        ],
        [
         "A new service must reach people without asking a phone company first",
         "Strict rules can lower investment, and some new services need special treatment, such as remote medicine"
        ],
        [
         "Citizens should choose what they read. Providers shouldn’t choose for them",
         "Free access to a few useful services can be better than no access"
        ],
        ["It is easier to prevent harm than to repair it years later", "Regulators can act case by case when a real harm appears"]
       ]
      },
      "Now look at what countries did. The same question got different answers, and some of them changed.",
      {
       table:[
        ["Place", "What happened"],
        ["Chile, 2010", "Among the first countries with a net neutrality law. In 2014, its regulator stopped free social media offers"],
        [
         "United States",
         "National rules came in 2015, were removed in a decision of 2017, and returned in 2024. On January 2, 2025, a federal appeals court struck them down: under the law, it said, the agency lacks this power. States such as California have rules of their own"
        ],
        ["South Africa, 2020", "During the pandemic, the government told phone companies to make education and health websites free of data costs"],
        ["Colombia, 2025", "The Constitutional Court decided against a legal rule that let companies offer only chosen apps for free"]
       ]
      },
      "South Africa and Colombia aren’t simple opposites. In one case, a government chose public websites in an emergency. In the other, companies chose popular apps for business. Ask each time: **who chooses, for what purpose, and for how long?**"
     ]
    },
    {
     h:"Who should pay for the road?",
     body:[
      "The second dispute is about money. Video fills a large part of the networks. Should the companies that send it pay the networks that carry it? Such a payment is called a **[[tas-network-fee|network fee]]**.",
      "South Korea has argued about this longer than most countries. SK Broadband, a provider, said that traffic from Netflix had grown enormously, and that Netflix should pay for it. Netflix went to court. In June 2021, a court in Seoul decided against Netflix. In September 2023, the two companies ended the fight and announced a partnership. A few months later, the video service Twitch left the country and called its network costs there too high.",
      {
       table:[
        ["The telecom companies’ case", "The content companies’ case"],
        [
         "A few services cause much of the traffic, and we must build for it",
         "Our customers’ requests cause the traffic, and they already pay you for internet access"
        ],
        ["We can’t refuse their traffic, so we can’t bargain", "We spend a lot on cables and local copies that lower your costs"],
        [
         "Without new money, better networks come later, first of all in the countryside",
         "A fee would reach users in the end, and small services couldn’t pay it"
        ]
       ]
      },
      "The European Union is discussing a similar question. In January 2026, the European Commission proposed a new telecom law, the Digital Networks Act. As of December 2026, the European Parliament and the member states are still working on it. The Commission suggested voluntary talks for such disputes. A draft report in the Parliament goes further: companies that send at least 2 percent of the traffic at the busiest times would have to negotiate, and a regulator would decide if they can’t agree. Large telecom companies have asked for rules of this kind for years. Critics, among them the Internet Society, call it a fee by another name.",
      "What evidence could change a fair person’s mind? The real cost of carrying more video on a network that is already built. Prices and quality in South Korea compared with similar countries. And what networks do with extra money."
     ]
    },
    {
     h:"Your turn 2: fact, forecast or value?",
     body:[
      {h:"Your turn 2"},
      "People often shout because they mix three kinds of sentences. A **fact** can be checked today. A **forecast** can be checked later. A **value** says what matters most. Sort these.",
      {
       ol:[
        "“India’s regulator decided on February 8, 2016.”",
        "“If platforms pay, villages will get faster internet.”",
        "“Equal access matters more than a free app.”",
        "“Netflix and SK Broadband ended their dispute in 2023.”",
        "“People should decide for themselves which free offer they take.”"
       ]
      }
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      "**Facts:** 1 and 4. **Forecast:** 2. Ask for examples from places that tried it. **Values:** 3 and 5. You can’t measure these two against each other. Notice that both sound good. Many people hold **both** values, and the dispute is about which one comes first in this case.",
      {
       ex:"“We agree that the decision was in 2016. We don’t agree about what would have happened later, so let’s look for data. And I care most about free choice, while you care most about equal access.”",
       label:"Example: how to say it in a conversation"
      },
      "This sentence doesn’t end the disagreement. It makes the next ten minutes useful."
     ]
    },
    {
     h:"Where you’ll see this, and common misconceptions",
     body:[
      {
       list:[
        "**Phone plans:** “Unlimited chat with app X” is zero rating.",
        "**Small print:** look for “may reduce speed after…” and see if it is for everything or only for video.",
        "**The news:** “Big Tech must pay its fair share” and “Internet tax” describe the same proposal with different feelings."
       ]
      },
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["Net neutrality means free internet", "It is about equal treatment. You still pay for access"],
        ["It means that everyone has the same speed", "Faster plans are fine. Choosing between contents is the question"],
        ["It forbids removing illegal content", "Most rules speak about legal content. Illegal content has other laws"],
        ["The dispute is young people against companies", "Companies, regulators and rights groups are on both sides"]
       ]
      },
      {h:"Key terms"},
      {terms:["tas-net-neutrality", "tas-zero-rating", "tas-network-fee"]}
     ]
    }
   ],
   try:[
    {
     id:"t7u2-l4-x1",
     after:0,
     type:"mcq",
     q:"Facebook’s Free Basics offered some phone services at no cost. In 2016, India made a net neutrality rule. Which part of Free Basics broke that rule?",
     options:[
      {t:"Its price depended on which services people used", ok:true, why:"People could use the chosen services for free, but they had to pay for all the others."},
      {t:"It was offered by a company from another country, not India", why:"The rule doesn’t ask which country a company comes from."},
      {t:"It gave people access to news and weather", why:"The rule wasn’t about the kind of information that people could read."},
      {t:"It worked on simple mobile phones", why:"The rule doesn’t look at which device people use."}
     ]
    },
    {
     id:"t7u2-l4-x2",
     after:1,
     type:"match",
     q:"Match each case with the way the provider treats the data.",
     pairs:[
      ["A chat app doesn’t work at all in one network, and works in every other one", "Blocking", "In this network, the app’s data doesn’t get through at all."],
      ["One company’s films start faster because it pays the provider", "Paid fast lane", "The company pays, so the provider moves its data to the front."],
      ["Radio by internet doesn’t use up your monthly data", "Zero rating", "The radio’s data arrives as usual, but it isn’t counted."],
      [
       "A rival’s video calls are always poor in the evening, and other data is fine",
       "Slowing",
       "Only the rival’s service is slower. With normal congestion, the other data would be slower too."
      ]
     ]
    },
    {
     id:"t7u2-l4-x3",
     after:4,
     type:"sort",
     q:"Which side would use each argument?",
     buckets:["Rules are needed", "Rules do harm, or aren’t needed"],
     items:[
      {t:"In my village there is one provider. I can’t punish it by leaving.", b:0, why:"This person has no other provider to choose, so they want rules to protect them."},
      {t:"Investors build more when they can try new kinds of offers.", b:1, why:"This side says that strict rules make companies invest less."},
      {t:"A student’s new website should load like a famous one.", b:0, why:"This side wants newcomers to have the same chance as famous websites."},
      {t:"Punish real abuse. Don’t forbid offers before any harm.", b:1, why:"This side wants to look at each case and punish real abuse, without general rules in advance."},
      {t:"Some free pages are better than an empty screen.", b:1, why:"This side cares most about giving people some access today."},
      {t:"Damage to a free press is hard to repair afterward.", b:0, why:"This side wants rules early, because some damage can’t easily be repaired."}
     ]
    },
    {
     id:"t7u2-l4-x4",
     after:5,
     type:"mcq",
     q:"“Our customers asked for those videos, and they already pay you.” Who says this in the dispute about network fees?",
     options:[
      {t:"A telecom company", why:"A telecom company would talk about how much it has to build for all this traffic."},
      {t:"A regulator that supports a fee", why:"This regulator would talk about costs, bargaining or fairness between companies."},
      {t:"A customer who wants a cheaper phone", why:"The speaker says “our customers”, so a company must be talking."},
      {t:"A content company", ok:true, why:"This side says that the traffic starts when a paying customer asks for a video."}
     ]
    },
    {
     id:"t7u2-l4-x5",
     after:7,
     type:"spot",
     q:"This is a practice letter to a newspaper. Tap the sentences that express a **value**, not a fact or a forecast.",
     ask:"is a value",
     parts:[
      {t:"The appeals court gave its decision on January 2, 2025.", flag:false, why:"This is a fact, and it has a date that you can check."},
      " ",
      {t:"Freedom of choice should come before low prices.", flag:true, why:"“Should come before” puts one good thing above another, so this is a value."},
      " ",
      {t:"In five years, half of the small video services will be gone.", flag:false, why:"This is a forecast. We can check in five years whether it was right."},
      " ",
      {t:"Some states have rules of their own.", flag:false, why:"You can look this up, so it’s a fact."},
      " ",
      {t:"It is wrong that one company picks the news for poor families.", flag:true, why:"“It is wrong” shows that the writer is judging what matters."}
     ]
    },
    {
     id:"t7u2-l4-x6",
     after:1,
     type:"number",
     q:"Imagine a plan with 5 gigabytes a month. In one month, you use 3 GB for video, 1.5 GB for web pages, and 2 GB for a music app with zero rating. How many gigabytes of your plan are left?",
     answer:0.5,
     tol:0,
     unit:"GB",
     why:"The music isn’t counted. You used 3 + 1.5 = 4.5 GB of your plan, so 5 − 4.5 = **0.5 GB** are left.",
     wrongs:[
      {v:-1.5, tol:0, why:"You counted the music too. With zero rating, it doesn’t use up the plan."},
      {v:2, tol:0, why:"You left out the web pages, but they count toward the plan."},
      {v:4.5, tol:0, why:"This is how much of the plan you’ve used. The question asks how much is left."}
     ]
    },
    {
     id:"t7u2-l4-x7",
     after:5,
     type:"explain",
     q:"Explain the dispute between telecom companies and video companies to someone who hasn’t heard of it. Give each side its best reason, and don’t say who is right.",
     size:"4–6 sentences",
     model:"Video services send a lot of data, and telecom companies carry it to our homes. The telecom companies say that a few services cause much of the traffic, so they should help to pay for the networks. The video companies say that we, the customers, ask for the videos and already pay for our connection. A fee could make their services more expensive. It would help to know how much extra traffic really costs.",
     points:[
      "Explains what the fee is for",
      "Gives the telecom side a serious reason",
      "Gives the content side a serious reason, in about equal length",
      "Doesn’t name a winner"
     ]
    }
   ],
   apply:{
    intro:"Read one phone or internet plan like a regulator. Use your own plan or any offer on a public website. You don’t need to write down prices or personal details.",
    tasks:[
     {
      t:"A neutral plan?",
      how:[
       "Look for services that are “free”, “unlimited” or “not counted”. Write down which kind they are.",
       "Look for a sentence about slower speed. Is it for all data or for some?",
       "Who chose the special services: the customer, the provider or the government?",
       "Write one sentence for the offer and one against it, each as a supporter would say it."
      ],
      write:"Special services… Slower speed… Who chooses… For… Against…"
     }
    ],
    proof:"Two fair sentences about the same offer, one from each side."
   },
   read:[
    {
     book:"osecon",
     where:"Section 11.3 “Regulating Natural Monopolies”",
     note:"Why it can be hard to have many companies that each build a network, and what regulators do then."
    }
   ],
   sources:[
    {
     t:"Telecom Regulatory Authority of India (February 8, 2016), Prohibition of Discriminatory Tariffs for Data Services Regulations, 2016, with explanatory memorandum",
     url:"https://www.trai.gov.in/sites/default/files/2024-09/Regulation_Data_Service.pdf"
    },
    {
     t:"Davis Wright Tremaine (January 2025), 6th Circuit Invalidates FCC’s 2024 Network Neutrality Order (a law firm’s summary of Ohio Telecom Association v. FCC)",
     url:"https://www.dwt.com/blogs/broadband-advisor/2025/01/6th-circuit-fcc-net-neutrality-order"
    },
    {t:"Library of Congress of Chile, Law 20.453 on net neutrality (2010, in Spanish)", url:"https://www.bcn.cl/leychile/navegar?idNorma=1016570"},
    {
     t:"Government of South Africa (June 5, 2020), Directions on Zero-rating of Content and Websites for Education and Health",
     url:"https://lawlibrary.org.za/akn/za/act/gn/2020/651/eng@2020-06-05"
    },
    {
     t:"Infobae (June 25, 2025), report on the Constitutional Court of Colombia and zero rating (in Spanish)",
     url:"https://www.infobae.com/colombia/2025/06/25/corte-constitucional-declaro-inconstitucional-el-internet-gratis-para-ciertas-apps-que-cambia-para-los-usuarios-y-operadores-en-colombia/"
    },
    {
     t:"The Korea Herald (September 2023), SK, Netflix settle yearslong legal battle over net usage fees",
     url:"https://www.koreaherald.com/article/3217447"
    },
    {
     t:"The European Post (November 4, 2026), Digital Networks Act Draft Report Sets Up Fight Over Traffic Fees",
     url:"https://theeuropeanpost.eu/european-affairs/digital-networks-act-draft-report-sets-up-fight-over-traffic-fees/"
    },
    {
     t:"Internet Society (November 2026), Digital Networks Act: The European Parliament Must Correct Course (an opponent’s view that describes the draft)",
     url:"https://www.internetsociety.org/blog/2026/11/digital-networks-act-the-european-parliament-must-correct-course/"
    }
   ]
  },
  {
   id:"t7u2-l5",
   title:"Shutdowns, filtering and censorship",
   minutes:60,
   hook:{
    q:"In September 2017, Togo’s government cut the internet during protests. Seven organizations and a journalist went to a West African court. The government said that national security was in danger. What did the court look at first?",
    options:[
     "Whether the protests were peaceful",
     "Whether a law allowed the shutdown",
     "Whether the internet company lost money",
     "Whether other countries do the same"
    ],
    answer:1,
    reveal:"**Whether a law allowed it.** The court accepted that national security can be a serious reason. But Togo had no law that permitted a shutdown, so the court found it unlawful. In this lesson you’ll meet the reasons that governments give, the reasons of their critics, and a test with four questions that judges on several continents use."
   },
   goals:[
    "Tell apart a shutdown, slowing, blocking and removal",
    "Give the strongest reasons for and against a shutdown",
    "Use a four-question test on a real or an imagined case",
    "Read a count of shutdowns with care"
   ],
   learn:[
    {
     h:"A court in West Africa",
     body:[
      {lead:"Togo was without internet from September 5 to 10, 2017, and again from September 19 to 21."},
      "Many people were on the streets to demand political change. Amnesty International Togo, six other organizations and a journalist who writes a blog went to the court of ECOWAS, a community of West African states.",
      "The government didn’t deny the shutdown. It said that hate and calls for violence were spreading online, and that the country could slide into civil war. It wanted to protect national security.",
      "On June 25, 2020, the court decided. Access to the internet, it said, helps people to use their [[freedom-of-expression|freedom of expression]]. A state may limit this freedom for national security, but **only if a law provides for it**. Togo had no such law. The court ordered the state to prevent a repetition, to make proper laws, and to pay each of the eight applicants 2 million CFA francs, about $3,500."
     ]
    },
    {
     h:"Four things a state can do, and one word that carries a judgment",
     body:[
      {
       table:[
        ["Word", "What happens", "Example"],
        [
         "**[[internet-shutdown|Shutdown]]**",
         "The internet, or a large part such as mobile data, is switched off on purpose in an area",
         "Togo, 2017"
        ],
        [
         "**[[tas-throttling|Slowing]]** (throttling)",
         "It works, but so slowly that pictures and calls fail",
         "Parts of Indonesia’s Papua region, 2019, before a full cut"
        ],
        ["**[[tas-blocking|Blocking]]** or filtering", "Some sites or apps can’t be reached", "Nepal blocked 26 platforms in September 2025"],
        ["**Removal**", "One post or page is taken down where it is stored", "A court orders a site to delete a threat"]
       ]
      },
      "What about **censorship**? The word means control of what people may say or read. It is also a judgment, and most people hear it as “wrong”. Almost every state restricts something, for example pictures of child abuse, and few people call that censorship. So in a fair text, first describe the action. Then say who calls it censorship, and why.",
      "Access Now, an organization that campaigns against shutdowns, counted at least **313 shutdowns in 52 countries in 2025**. The number was 304 in 2024. Myanmar had the most, at least 95. Conflicts were the main background: 125 cases in 14 countries. Three questions belong to such a count. Who counts? What is counted as one case? And are more cases happening, or are more being found?"
     ]
    },
    {
     h:"The reasons on each side",
     body:[
      "Governments rarely say, “We want to silence people.” Here are reasons they gave in public.",
      {
       list:[
        "**Iraq** has cut the internet for a short time on mornings of national exams, also in 2026. The reason: questions were leaked and sold online.",
        "**India** cut connections in Kashmir in August 2019. The reason: messages could be used to organize violence.",
        "**Russia** has switched off mobile internet in many places, in March 2026 in central Moscow too. The Kremlin spoke of security, and officials point to Ukrainian drones.",
        "**Nepal’s** government said that the 26 platforms hadn’t registered as the law demanded. Large protests followed, against the block and also against corruption. At least 19 people were killed on September 8, and more in the days after. The block was lifted within days."
       ]
      },
      "Now the two sides, each in its strongest form.",
      {
       table:[
        ["“Sometimes a state must do this”", "“A shutdown is the wrong tool”"],
        [
         "A state must protect lives. A false story can start a killing within an hour",
         "People also need the net to call a doctor, find family and check that story"
        ],
        [
         "When there is no time, one strong step can be better than a thousand small ones",
         "It hits everyone, and almost all of them did nothing wrong"
        ],
        [
         "A short and announced pause can protect the fair result of an exam for a whole generation",
         "Other ways exist: printing exams late, mixing questions, stopping phones at the door"
        ],
        ["Foreign platforms often react slowly to a small country’s requests", "Without the net, nobody can report abuse by the state or by others"]
       ]
      },
      "Each side has a hard question to answer. For the critics: what should a state do tonight, if a rumor is already leading to deaths? For the defenders: does a shutdown work? The researcher Jan Rydzak studied protests in India (2019). He found that shutdowns were linked much more strongly with a rise in violent protest than with peaceful protest. It is one study, and a researcher can’t switch the net off by lottery to test it. Shutdowns may also happen where people already expect violence. For a different case, see {{digital-activism}}."
     ]
    },
    {
     h:"A test with four questions",
     body:[
      "How can a judge decide? International human rights law, in the International Covenant on Civil and Political Rights, allows limits on expression under conditions. Many courts use them in a form like this.",
      {
       fig:"<svg viewBox='0 0 340 372'><defs><marker id='t7u2-m5' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-gold' x='10' y='8' width='320' height='46' rx='8' stroke-width='2'/><text x='170' y='27' text-anchor='middle'>1. Is it in a public law?</text><text class='s' x='170' y='44' text-anchor='middle'>written before, and clear</text><path class='d-ink' d='M170 56V72' fill='none' stroke-width='2' marker-end='url(#t7u2-m5)'/><rect class='d-gold' x='10' y='76' width='320' height='46' rx='8' stroke-width='2'/><text x='170' y='95' text-anchor='middle'>2. Is the aim a serious one?</text><text class='s' x='170' y='112' text-anchor='middle'>lives, security, the rights of others</text><path class='d-ink' d='M170 124V140' fill='none' stroke-width='2' marker-end='url(#t7u2-m5)'/><rect class='d-gold' x='10' y='144' width='320' height='46' rx='8' stroke-width='2'/><text x='170' y='163' text-anchor='middle'>3. Is it needed?</text><text class='s' x='170' y='180' text-anchor='middle'>would a smaller step be enough?</text><path class='d-ink' d='M170 192V208' fill='none' stroke-width='2' marker-end='url(#t7u2-m5)'/><rect class='d-gold' x='10' y='212' width='320' height='46' rx='8' stroke-width='2'/><text x='170' y='231' text-anchor='middle'>4. Is the harm in proportion?</text><text class='s' x='170' y='248' text-anchor='middle'>area, time, and who suffers</text><path class='d-ink' d='M170 260V276' fill='none' stroke-width='2' marker-end='url(#t7u2-m5)'/><rect class='d-sage' x='10' y='280' width='320' height='36' rx='8' stroke-width='2'/><text x='170' y='302.5' text-anchor='middle'>Four times yes: it can be lawful</text><rect class='d-rose' x='10' y='328' width='320' height='36' rx='8' stroke-width='2'/><text x='170' y='350.5' text-anchor='middle'>One no: it fails the test</text></svg>",
       alt:"Four questions from top to bottom. One: is it in a public law, written before and clear? Two: is the aim a serious one, such as lives, security or the rights of others? Three: is it needed, or would a smaller step be enough? Four: is the harm in proportion, in area, time and who suffers? Four times yes: it can be lawful. One no: it fails the test.",
       cap:"The order matters. Togo failed at question 1."
      },
      "The fourth question is called [[proportionality]]. Three more judgments show how the test works.",
      {
       list:[
        "**India, January 10, 2020.** The Supreme Court said that a shutdown without a time limit isn’t allowed, and that orders must be published so that people can challenge them. It didn’t order the internet in Kashmir to be switched on at once.",
        "**Indonesia, June 3, 2020.** A court in Jakarta found that the government’s limits in Papua had broken the law.",
        "**European Union, July 27, 2022.** The EU had banned the Russian state broadcaster RT, also online, after the full-scale invasion of Ukraine. RT France said that this violated freedom of expression. The EU’s General Court rejected its case: the ban had a legal basis and a time limit, and was in proportion to a war near the EU’s border. Some journalists’ groups and lawyers disagreed."
       ]
      },
      "The test doesn’t give the same answer each time. It makes everybody answer the same questions."
     ]
    },
    {
     h:"Your turn: exam week",
     body:[
      {h:"Your turn"},
      "Imagine a country with 20 million internet users. A law from last year allows short shutdowns “to protect national exams”. The ministry plans to switch off all internet, everywhere, for 2 hours on each of 10 mornings. Last year, questions from 2 of 10 exams were leaked before the start. 300,000 students take part.",
      {
       ol:[
        "How many hours of internet do all users lose together?",
        "Answer the four questions with yes, no or not sure, and a reason.",
        "Write one smaller step that could reach the same aim.",
        "Write one question for the ministry that its supporters would also find fair."
       ]
      }
     ]
    },
    {
     h:"Check Your turn",
     body:[
      {
       table:[
        ["Question", "A careful answer"],
        ["Hours", "20 million × 2 × 10 = **400 million** hours of connection"],
        ["1. Law", "Yes. It is public and was written before"],
        ["2. Aim", "Yes. A fair exam protects the rights of the students"],
        ["3. Needed", "Not sure. Were other steps tried first?"],
        [
         "4. Proportion",
         "Doubtful. All users lose the net, and hospitals and shops aren’t excepted. A defender could answer that it is short and announced"
        ]
       ]
      },
      "**A smaller step:** print the exams at each school one hour before the start, or have several versions. **A fair question:** “After last year’s shutdowns, did fewer exams leak than in years without them?” Supporters would want to know that as well.",
      "Did you find a different answer to question 4? That is fine if you named the area, the time and the people who suffer."
     ]
    },
    {
     h:"Reading a report of a shutdown",
     body:[
      "In the first hours, nobody knows much. A broken cable, a power cut and a government order can look the same from outside. Before you share a story, look for three things.",
      {
       ol:[
        "**Measurements:** groups such as Cloudflare Radar, NetBlocks and the Internet Society’s Pulse publish data on lost traffic.",
        "**A cause:** is there an order, a statement by a company, or a repair notice?",
        "**Both voices:** what does the government say, and what do people there say?"
       ]
      },
      {
       ex:"“Traffic from the region fell by most of its normal level at 6 a.m., according to a measuring service. The ministry says that it ordered the cut for security. A lawyers’ group says that no order was published.”",
       label:"Example: a fair first report (practice text)"
      }
     ]
    },
    {
     h:"Where you’ll see this, and common misconceptions",
     body:[
      {
       list:[
        "**A “not available in your country” page:** it can come from a law, a court, or a company’s own decision.",
        "**Company transparency reports:** large platforms publish how many removals each government asked for.",
        "**At election time:** groups write to governments in advance and ask them to keep the net on."
       ]
      },
      {
       table:[
        ["Misconception", "Closer to the truth"],
        [
         "Only dictatorships restrict the internet",
         "Democracies block and remove content too. The questions are what, by which law, and who can appeal"
        ],
        ["National security makes every step legal", "It can be a valid aim. The other three questions remain"],
        ["A shutdown stops protests", "The evidence is mixed. In some cases protests grew or became more violent"],
        ["A court that finds a shutdown unlawful turns the net back on", "Judgments often come years later. They shape the next decision"]
       ]
      },
      {h:"Key terms"},
      {terms:["internet-shutdown", "tas-throttling", "tas-blocking", "proportionality", "freedom-of-expression"]}
     ]
    }
   ],
   try:[
    {
     id:"t7u2-l5-x1",
     after:1,
     type:"match",
     q:"Match each situation with the right word.",
     pairs:[
      ["Nobody in a province has mobile data for three days, by order", "Shutdown", "A large part of the net has been switched off on purpose."],
      ["Messages arrive, but no photo ever loads, by order", "Slowing", "The net still works, but only small things get through."],
      ["One news site can’t be opened in a country", "Blocking", "The site still exists, but people in this country can’t reach it."],
      ["A platform deletes a post after a court order", "Removal", "The platform takes this one post away at its source."]
     ]
    },
    {
     id:"t7u2-l5-x2",
     after:0,
     type:"mcq",
     q:"Why did Togo lose the case?",
     options:[
      {t:"No law allowed a shutdown", ok:true, why:"A limit like this must be provided for by law, and the court found no such law. So it didn’t have to go any further."},
      {t:"National security is never a valid reason", why:"The court accepted that national security can be a valid reason."},
      {t:"The shutdown lasted longer than a month", why:"The shutdown lasted several days, in two parts."},
      {t:"The government refused to admit the shutdown", why:"The government didn’t deny the shutdown. It gave a reason for it."}
     ]
    },
    {
     id:"t7u2-l5-x3",
     after:3,
     type:"sort",
     q:"To judge an internet shutdown, you can ask about law, aim, need and proportion. Which question does each point belong to?",
     buckets:["1. Law", "2. Aim", "3. Needed", "4. Proportion"],
     items:[
      {t:"The order was secret, and no rule mentions it.", b:0, why:"People must be able to know the rule, so a secret order fails the question about law."},
      {t:"The minister wanted to avoid jokes about his speech.", b:1, why:"The minister only wants to avoid embarrassment, and that isn’t a serious aim."},
      {t:"Closing three pages would have been enough.", b:2, why:"There was a smaller step that would have worked, so the big one wasn’t needed."},
      {t:"The whole country was cut because of one town.", b:3, why:"One town had a problem, but the whole country lost its connection. That’s far too much."},
      {t:"The cut was meant to stop calls for killings.", b:1, why:"The government wanted to protect lives, and that’s a serious aim."},
      {t:"Hospitals lost contact with patients for a week.", b:3, why:"The shutdown did heavy harm to people who had nothing to do with the conflict."}
     ]
    },
    {
     id:"t7u2-l5-x4",
     after:1,
     type:"number",
     q:"The group Access Now counted 313 internet shutdowns in 2025. 125 of them were connected with conflicts. What percentage is this? Round to a whole number.",
     answer:40,
     tol:0,
     unit:"percent",
     why:"125 ÷ 313 = 0.399…, which is about **40 percent**.",
     wrongs:[
      {v:60, tol:0, why:"This is the percentage for all the **other** cases."},
      {v:125, tol:0, why:"This is the number of cases, not a percentage. Divide it by 313."},
      {v:3, tol:0, why:"You divided 313 by 125, but it has to be the other way around."}
     ]
    },
    {
     id:"t7u2-l5-x5",
     after:2,
     type:"mcq",
     q:"Which argument **for** a shutdown would a thoughtful defender use?",
     options:[
      {t:"Everyone who uses the internet has something to hide", why:"This insults everyone who uses the internet, and it gives no reason."},
      {t:"A false story can lead to killings before anyone can correct it", ok:true, why:"This argument names a serious aim, and it explains why there’s so little time."},
      {t:"The internet is only for entertainment", why:"People also use the internet for health, work and money, and a thoughtful defender knows that."},
      {
       t:"Citizens have no right to ask questions about decisions of their state",
       why:"A thoughtful defender can accept questions and still argue for a short shutdown."
      }
     ]
    },
    {
     id:"t7u2-l5-x6",
     after:6,
     type:"spot",
     q:"This is a practice post. Tap the parts that you should check before you share it.",
     ask:"needs checking",
     parts:[
      {
       t:"Our region has had no internet since this morning,",
       flag:false,
       why:"The writer describes what they see, and other people there can confirm it."
      },
      " ",
      {t:"and the government did it.", flag:true, why:"A broken cable or a power problem can look the same. Is there an order or a measurement?"},
      " ",
      {t:"The electricity works in my street,", flag:false, why:"The writer has seen this with their own eyes. It helps a little."},
      " ",
      {t:"so 5 million people are cut off.", flag:true, why:"Where does this number come from? The writer can’t know it from one street."},
      " ",
      {t:"I’m writing this from a friend’s office across the border.", flag:false, why:"This explains how the writer can post without internet at home."},
      " ",
      {t:"It will stay like this until the election.", flag:true, why:"This is a forecast, and the writer doesn’t give a source for it."}
     ]
    },
    {
     id:"t7u2-l5-x7",
     after:5,
     type:"explain",
     q:"A relative says, “If they switch off the net for exams, that’s fine. It’s only two hours.” Answer in a fair way. Accept one good point, and raise one question from the test.",
     size:"3–5 sentences",
     model:"I understand the point: a leaked exam is unfair to every student who worked for it. But two hours without internet hits millions of people, also in hospitals and shops. I’d like to know if smaller steps were tried, for example printing the exams on the same morning. If those don’t work, a short, announced pause is easier to defend.",
     points:["Takes the aim seriously", "Names who else is affected", "Asks about a smaller step or proportion", "Stays polite and open"]
    }
   ],
   apply:{
    intro:"Use the test on one real case. Choose one from this lesson, or find another on a news site that you trust. Read about past events in any country. If a topic could bring you into danger where you live, choose a case that is far away or long ago.",
    tasks:[
     {
      t:"Four questions, one case",
      how:[
       "Write what happened in one neutral sentence: where, when, what was cut.",
       "Write the reason that the government gave, in its own terms.",
       "Answer the four questions with yes, no or not known, and say where you found it.",
       "Write what the critics said. Then write what you still don’t know."
      ],
      write:"What happened… The reason given… 1 Law… 2 Aim… 3 Needed… 4 Proportion… Critics… Not known…"
     }
    ],
    proof:"A half page in which a supporter and a critic would both find their view described fairly."
   },
   read:[
    {
     book:"alstonhr",
     where:"Chapter 7, Section 7.2.4 “Freedom of Speech”",
     note:"An advanced text. It shows how differently legal systems draw the line."
    },
    {book:"ospol", where:"Section 4.1 “The Freedom of the Individual”", note:"A shorter and easier start."}
   ],
   sources:[
    {
     t:"Columbia Global Freedom of Expression, Amnesty International Togo and Ors v. The Togolese Republic (ECOWAS Court, June 25, 2020)",
     url:"https://globalfreedomofexpression.columbia.edu/cases/amnesty-international-togo-and-ors-v-the-togolese-republic/"
    },
    {
     t:"Access Now (March 31, 2026), Rising and resisting in the darkness: internet shutdowns in 2025",
     url:"https://www.accessnow.org/press-release/rising-and-resisting-in-the-darkness-internet-shutdowns-in-2025/"
    },
    {t:"Supreme Court of India (January 10, 2020), Anuradha Bhasin v. Union of India", url:"https://indiankanoon.org/doc/82461587/"},
    {
     t:"Columbia Global Freedom of Expression, Alliance of Independent Journalists v. Minister of Communication (Indonesia, 2020)",
     url:"https://globalfreedomofexpression.columbia.edu/cases/alliance-of-independent-journalists-v-minister-of-communication/"
    },
    {
     t:"Court of Justice of the European Union (July 27, 2022), press release 132/22 on RT France v. Council",
     url:"https://curia.europa.eu/jcms/upload/docs/application/pdf/2022-07/cp220132en.pdf"
    },
    {
     t:"Internet Society Pulse, record of an exam shutdown in Iraq, June 11, 2026",
     url:"https://pulse.internetsociety.org/en/shutdowns/exams-shutdown-iraq-11-june-2026/"
    },
    {
     t:"Rydzak, J. (2019), Of Blackouts and Bandhs: The Strategy and Structure of Disconnected Protest in India (working paper, SSRN)",
     url:"https://papers.ssrn.com/abstract=3330413"
    }
   ]
  },
  {
   id:"t7u2-l6",
   title:"One internet, or several?",
   minutes:70,
   hook:{
    q:"A traveler opens the same laptop in Shanghai, Nairobi and Madrid. Some apps work in one city and not in another. Which part is the same in all three?",
    options:["The list of apps that are allowed", "The basic rules for addresses and data", "The laws about personal data", "The search results"],
    answer:1,
    reveal:"**The basic rules for addresses and data.** A message can still cross the world because all these networks speak the same technical language. What people may see, and what companies offer, is different. So is it one internet, or several? Serious experts disagree. You’ll hear both, and then take a seat at a table where four countries and a company must agree on one rule."
   },
   goals:[
    "Say on which level the internet is splitting: technical, government or business",
    "Give the best case that the internet is breaking apart, and the best case that it isn’t",
    "Read a role with a goal and a limit, and find what it can accept",
    "Write one shared rule that five different sides can sign"
   ],
   learn:[
    {
     h:"Same cables, different screens",
     body:[
      {lead:"In 2026, people in three places saw three different limits on the internet."},
      "**Russia.** In February, the messaging service WhatsApp was blocked after months of slowing and warnings. The regulator said that foreign messengers didn’t follow Russian law and were used for fraud. The company said that the state wanted to push people to a messenger under its control.",
      "**Iran.** In January, during protests, the country was cut off from the world for weeks, while some services inside it still worked. A second cut lasted for months. It began to end in late May, and many social media platforms stayed blocked.",
      "**China.** Many large foreign platforms have been blocked for years, and Chinese ones serve about a billion people. The government’s white paper of 2022 says that each state should choose its own way to manage the net, without interference. It calls for a “community with a shared future in cyberspace”.",
      "And something quieter happens in many countries: a company doesn’t offer its service because the rules are strict, or because it has no license for a film. The screen says “not available in your region.”"
     ]
    },
    {
     h:"Three ways to split",
     body:[
      "In 2016, three experts wrote a report for the World Economic Forum: William Drake, Wolfgang Kleinwächter, and Vint Cerf, one of the two authors of TCP/IP. They separated three kinds of **[[tas-fragmentation|fragmentation]]**, or splitting into pieces.",
      {
       fig:"<svg viewBox='0 0 340 236'><defs><marker id='t7u2-m6' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-rose' x='10' y='8' width='320' height='62' rx='8' stroke-width='2'/><text x='170' y='26.5' text-anchor='middle'>By companies</text><text class='s' x='170' y='43.5' text-anchor='middle'>closed apps, licenses,</text><text class='s' x='170' y='60.5' text-anchor='middle'>“not available in your region”</text><rect class='d-lup' x='10' y='84' width='320' height='62' rx='8' stroke-width='2'/><text x='170' y='102.5' text-anchor='middle'>By governments</text><text class='s' x='170' y='119.5' text-anchor='middle'>blocking, data laws,</text><text class='s' x='170' y='136.5' text-anchor='middle'>shutdowns, sovereign networks</text><rect class='d-sage' x='10' y='160' width='320' height='68' rx='8' stroke-width='2'/><text x='170' y='181.5' text-anchor='middle'>Technical</text><text class='s' x='170' y='198.5' text-anchor='middle'>different addresses, names</text><text class='s' x='170' y='215.5' text-anchor='middle'>or rules for sending data</text></svg>",
       alt:"Three layers. On top, splitting by companies: closed apps, licenses, and pages that are not available in your region. In the middle, splitting by governments: blocking, data laws, shutdowns and sovereign networks. At the bottom, technical splitting: different addresses, names or rules for sending data.",
       cap:"The top two layers differ from place to place. The bottom one is still largely shared."
      },
      "The difference matters. If the top layers split, a determined change of law or contract can join them again. If the bottom splits, machines no longer understand each other.",
      "It came up once as a serious question. Around 2019 and 2020, the Chinese company Huawei and partners brought ideas called **New IP** to a UN agency, the ITU. They said that future uses, such as remote surgery and holograms, need a new basic design. The Internet Society and many engineers answered that today’s rules can grow step by step, and that a second system could split the net. The proposal didn’t become a standard."
     ]
    },
    {
     h:"Two readings of the same facts",
     body:[
      "The popular word for the fear is [[splinternet]]. But is it happening?",
      {
       table:[
        ["“It is breaking apart”", "“It is one internet with borders on top”"],
        [
         "More countries block platforms, and they do it more completely than ten years ago",
         "Blocking works on top of the shared rules. The networks underneath still connect"
        ],
        [
         "Russia and Iran have built ways to keep a national net running alone",
         "Even they have reconnected after cuts. Banks, shops and scientists need the world"
        ],
        [
         "People in different countries no longer share the same news and apps",
         "People never shared one newspaper either. Languages and laws have always differed"
        ],
        ["Each step makes the next one easier", "The number of connected networks and people still grows"]
       ]
      },
      "Milton Mueller, a scholar of internet governance, belongs to the second group. In his book *Will the Internet Fragment?* (2017), he argues that the technical net holds together well. In his view, the word hides the real issue: **states try to bring the net inside their borders**.",
      "And should they? Some governments and many citizens say yes: laws are made at home, and foreign companies must follow them. Others answer that the net’s value comes from being open to everyone. {{internet-governance}} explains these models. Our question here is smaller: which level are people talking about?",
      "**What could change a mind?** Networks that stop using the shared names and addresses would be strong evidence for the first reading. Blocks that are lifted again, and growing traffic between countries, would support the second."
     ]
    },
    {
     h:"Your turn 1: which level?",
     body:[
      {h:"Your turn 1"},
      "Write **company**, **government** or **technical** for each case.",
      {
       ol:[
        "A football game can’t be watched abroad because the TV rights were sold for one country.",
        "A law says that health data must stay on servers inside the country.",
        "Imagine that a group of countries starts its own list of web endings, and the same name leads to two different sites.",
        "A court orders providers to block a betting site."
       ]
      },
      {h:"Check Your turn 1"},
      "**1** Company. **2** Government. **3** Technical: this one would break the “one name, one address” idea from Lesson 1. **4** Government. Only case 3 touches the bottom level. If a headline says “The internet is splitting,” find out if it means case 1 or case 3."
     ]
    },
    {
     h:"Practice: the roundtable",
     body:[
      "Imagine a meeting about one question: **When may a country cut its connection to the rest of the internet?** Four countries and a company are at the table. The places are imaginary, and no real country is meant. Each side has a goal, and a limit that it can’t cross.",
      {
       table:[
        ["Who", "Goal", "Limit"],
        ["**A**, an island that earns its money online", "Never to be surprised by a neighbor’s cut", "Won’t sign without a warning to neighbors"],
        ["**B**, a large country with recent attacks", "To act quickly in an emergency", "Won’t sign “never”, or a duty to warn **before** it acts"],
        ["**C**, a poorer country with few experts", "A real voice, and help", "Won’t sign duties without support to fulfill them"],
        ["**D**, a country that sells digital services", "Stable connections for trade", "Won’t sign “for any reason” or “without a time limit”"],
        ["**The company**, which runs cables in all four", "One clear procedure", "Won’t act on a phone call, or on orders from several offices"]
       ]
      },
      "The table has five parts to fill. Choose **one option in each line**.",
      {
       table:[
        ["Part", "Option 1", "Option 2", "Option 3"],
        ["Reason", "Any reason", "Danger to lives or vital services, written in a law", "Never"],
        ["Time", "No limit", "72 hours, then a new decision by an independent body", "As long as the danger lasts"],
        ["Warning", "None", "Neighbors are told within 2 hours after the cut", "Neighbors are told a day before"],
        ["Order", "By phone, to save time", "In writing, from one named office", "Each office may give orders"],
        ["Help", "None", "A shared fund for training and repairs", "Each country pays for itself"]
       ]
      },
      {h:"Your turn 2"},
      "Read the limits again. Cross out each option that somebody can’t sign. Which options remain? Then write the rule in three or four sentences that all five could read aloud."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       table:[
        ["Part", "What remains", "Who ruled out the other options"],
        ["Reason", "Danger to lives or vital services, in a law", "D stops “any reason”. B stops “never”"],
        ["Time", "72 hours, then an independent decision", "D stops “no limit” and also “as long as”, which has no fixed end"],
        ["Warning", "Within 2 hours after the cut", "A stops “none”. B stops “a day before”"],
        ["Order", "In writing, from one named office", "The company stops the phone call and the many offices"],
        ["Help", "A shared fund", "C stops the other two"]
       ]
      },
      {
       ex:"A country may cut its international connection only when lives or vital services are in danger, and only under a public law. The cut ends after 72 hours unless an independent body decides again. Neighbors are told within 2 hours. The order comes in writing from one named office. A shared fund pays for training and repairs in countries that need it.",
       label:"Model rule"
      },
      "Nobody got everything. B accepted a time limit. A accepted a warning that comes after the event. C got its fund, but the rule doesn’t say that it will have a voice in later decisions. D accepted that cuts are possible at all. This is also the weak point: people who want no shutdowns ever would say that the rule makes them look normal. People in B would say that 72 hours can be too short. **A deal isn’t proof of what is right. It shows what these five can live with.**",
      "Who was missing at the table? Ordinary users, for example, and small companies. Would the rule look different with them?"
     ]
    },
    {
     h:"How to negotiate a rule like this",
     body:[
      {
       ol:[
        "**Ask for reasons.** “Why do you need that?” B doesn’t love cuts. It fears an attack at night.",
        "**Look for limits early.** They show what isn’t possible, and save hours.",
        "**Trade across parts.** A gets a warning, C gets a fund.",
        "**Write it down in plain words.** If two sides read a sentence differently, it isn’t finished."
       ]
      },
      "This works in a family, a school council or a team, too."
     ]
    },
    {
     h:"Where you’ll see this, and common misconceptions",
     body:[
      {
       list:[
        "**While traveling:** some of your usual apps may not work. Check before a trip how you’ll reach people, and follow the local law.",
        "**At work:** customer data may have to stay in one country.",
        "**In headlines:** “the end of the internet” is almost always about the top two levels."
       ]
      },
      {
       table:[
        ["Misconception", "Closer to the truth"],
        [
         "There is a separate Chinese internet with its own cables and rules",
         "Networks in China use the same basic rules and connect to the world. What passes is filtered"
        ],
        ["Only governments split the net", "Companies do it every day with licenses and closed apps"],
        ["The internet was once the same for everyone", "Access, language and price have always differed"],
        ["Compromise means that everybody is happy", "It means that everybody can sign"]
       ]
      },
      {h:"Key terms"},
      {terms:["tas-fragmentation", "splinternet", "cyber-sovereignty", "internet-governance"]}
     ]
    }
   ],
   try:[
    {
     id:"t7u2-l6-x1",
     after:1,
     type:"sort",
     q:"The internet can split on three levels. On which level is each split?",
     buckets:["Company", "Government", "Technical"],
     items:[
      {t:"A streaming service has no license for a series in your country.", b:0, why:"The company’s contract decides where it may show the series."},
      {t:"A regulator orders providers to block an app.", b:1, why:"The regulator is part of the state, so this split comes from the government."},
      {t:"Two networks use the same address for different machines.", b:2, why:"An address should belong to only one machine, so the shared system of numbers no longer works here."},
      {t:"A chat app can’t send messages to other chat apps.", b:0, why:"The company decided to build a closed app."},
      {t:"A law demands that school data stays inside the country.", b:1, why:"The government made this law about data, so the split is on its level."},
      {t:"A region stops using the common list of names.", b:2, why:"Without a common list, the same name could lead to different places."}
     ]
    },
    {
     id:"t7u2-l6-x2",
     after:2,
     type:"mcq",
     q:"What is Milton Mueller’s main point about the internet “breaking apart”?",
     options:[
      {t:"The internet has already broken into many separate technical pieces", why:"Mueller argues against this view."},
      {t:"Governments have no interest in the internet", why:"Mueller says that states try hard to control the internet."},
      {t:"Companies should write all the laws", why:"Mueller doesn’t argue for this."},
      {
       t:"The technical net holds; the dispute is about state control",
       ok:true,
       why:"Mueller says that the word “fragmentation” hides the real question, which is about borders and power."
      }
     ]
    },
    {
     id:"t7u2-l6-x3",
     after:2,
     type:"mcq",
     q:"Which event would give the strongest support to the claim “The internet is breaking apart”?",
     options:[
      {
       t:"Several countries leave the shared system of names and addresses",
       ok:true,
       why:"This would split the technical base of the internet, and machines would stop understanding each other."
      },
      {t:"A popular app adds a new language", why:"With a new language, the app connects more people."},
      {t:"One film is shown by a streaming service in only two countries", why:"This is common. It’s only a company’s decision about its film, and the networks stay connected."},
      {t:"A country repairs an old cable", why:"A repaired cable connects networks again."}
     ]
    },
    {
     id:"t7u2-l6-x4",
     after:4,
     type:"match",
     q:"The roundtable: match each side with the sentence it would say.",
     pairs:[
      ["A, the island", "“Tell us when you cut the line. Our shops depend on it.”", "A can’t accept a cut that comes without a warning."],
      ["B, after attacks", "“At three in the morning, we can’t wait for a meeting.”", "B must be able to act first and inform the others later."],
      ["C, the poorer country", "“We’ll sign if someone helps us to train people.”", "C can’t take on new duties without support."],
      ["The company", "“Send it on paper, with a name and an office.”", "The company needs a clear order in writing."]
     ]
    },
    {
     id:"t7u2-l6-x5",
     after:5,
     type:"mcq",
     q:"Someone proposes: “A cut ends after 72 hours, unless the **same minister** extends it.” Which side has the best reason to object?",
     options:[
      {t:"The company, because the text is too long", why:"The company wants a clear written order. It doesn’t mind a long text."},
      {t:"C, because it doesn’t have any ministers", why:"The role doesn’t say anything like this about C."},
      {
       t:"D, because the time limit could become empty",
       ok:true,
       why:"If the minister who ordered the cut can always make it longer, the time limit means nothing."
      },
      {t:"B, because it wants to be warned before each cut", why:"B doesn’t want a duty to warn others in advance."}
     ]
    },
    {
     id:"t7u2-l6-x6",
     after:6,
     type:"order",
     q:"Put the steps of a fair negotiation in a useful order.",
     items:[
      {t:"Each side says what it needs, and why", why:"When people hear each other’s reasons first, they understand each other better."},
      {t:"The group collects the limits that nobody can cross", why:"Now everyone can see what isn’t possible."},
      {t:"The sides trade: one point for another", why:"The sides know each other’s limits now, so they can see where a trade is possible."},
      {t:"Someone writes the rule in plain words", why:"When the rule is written in plain words, people notice whether they all mean the same thing."},
      {t:"All sides read it aloud and check it", why:"This last check shows whether somebody reads the rule differently, before anyone signs."}
     ]
    },
    {
     id:"t7u2-l6-x7",
     after:5,
     type:"explain",
     q:"You represent country B or country D. Tell people at home, in a fair way, what you won and what you gave up.",
     size:"4–6 sentences",
     model:"I speak for B. We can still act at once when lives are in danger, and nobody can forbid that. In return, we accept a time limit. After 72 hours, an independent body must decide again, and we tell our neighbors within two hours. Some of you wanted us to act without any limits. But other countries can now trust our word, and they must follow the same rule if they cut us off.",
     points:["Names one gain", "Names one thing that was given up", "Gives a reason for the trade", "Speaks about the other sides with respect"]
    }
   ],
   apply:{
    intro:"Hold a small roundtable, alone or with others. If you are alone, write one or two sentences for each role. With a group, each person takes a role and may not cross its limit.",
    tasks:[
     {
      t:"Change one role, change the rule",
      how:[
       "Choose one change: country A now has **no** online business, **or** a sixth seat goes to a group of ordinary users. Write the new goal and limit.",
       "Go through the five parts. Which option changes?",
       "Write the new rule in three or four plain sentences.",
       "Add one sentence about who gained and one about who lost."
      ],
      write:"My change… New limit… Parts that change… The new rule… Who gained… Who lost…"
     }
    ],
    proof:"A rule in plain words, and two sentences that show what it cost."
   },
   read:[
    {
     book:"ospol",
     where:"Section 14.3 “Sovereignty and Anarchy”",
     note:"What it means that each state makes its own rules and no one stands above them."
    },
    {book:"dighum", where:"Chapter 36 “Sovereignty in the Digital Age”", note:"A longer, more advanced text about states and technology."}
   ],
   sources:[
    {
     t:"Drake, W. J., Cerf, V. G. and Kleinwächter, W. (2016), Internet Fragmentation: An Overview. World Economic Forum",
     url:"https://www.weforum.org/media/keeping-the-web-worldwide-report-highlights-risk-of-internet-fragmentation/"
    },
    {
     t:"Mueller, M. (2017), Will the Internet Fragment? Sovereignty, Globalization and Cyberspace. Polity",
     url:"https://www.wiley-vch.de/en/areas-interest/humanities-social-sciences/will-the-internet-fragment-978-1-5095-0121-2"
    },
    {
     t:"State Council of China (November 7, 2022), white paper: Jointly Build a Community with a Shared Future in Cyberspace",
     url:"https://english.www.gov.cn/archive/whitepaper/202211/07/content_WS636894aac6d0a757729e2973.html"
    },
    {
     t:"Mediazona (April 7, 2026), Russia’s internet censorship in 2026",
     url:"https://en.zona.media/article/2026/04/07/russian_internet_censorship_2026"
    },
    {
     t:"CNBC (February 12, 2026), Russia blocks WhatsApp as messaging app crackdown gathers pace",
     url:"https://www.cnbc.com/2026/02/12/russia-whatsapp-meta-max.html"
    },
    {
     t:"CNN (May 26, 2026), Iranians emerge online with skepticism and defiance after months of blackout",
     url:"https://www.cnn.com/2026/05/26/middleeast/iranians-emerge-online-with-skepticism-defiance-after-months-of-blackout-intl-latam"
    },
    {
     t:"CNN (January 30, 2026), report on Iran’s internet as the weeks-long blackout began to lift",
     url:"https://www.cnn.com/2026/01/30/middleeast/iran-internet-blackout-censorship-intl"
    },
    {
     t:"Internet Society (2022), Huawei’s “New IP” proposal: frequently asked questions",
     url:"https://www.internetsociety.org/resources/doc/2022/huaweis-new-ip-proposal-faq/"
    }
   ]
  }
 ],
 bank:[
  {
   id:"t7u2-q01",
   lesson:"t7u2-l1",
   level:1,
   q:"Which body looks after the shared list of internet names?",
   options:[
    {t:"The IETF", why:"The IETF writes technical standards, for example for email."},
    {t:"ICANN", ok:true, why:"ICANN coordinates the names, so that no name is used twice."},
    {t:"The United Nations", why:"The United Nations hosts debates about the internet, but it doesn’t run the list."},
    {t:"Each phone company", why:"Phone companies run only their own networks."}
   ]
  },
  {
   id:"t7u2-q02",
   lesson:"t7u2-l1",
   level:1,
   q:"What is an RFC?",
   options:[
    {t:"A license that every website must buy before it can go online", why:"You don’t need a license like this to open a website."},
    {t:"A free public document, for example with an internet standard", ok:true, why:"The IETF publishes its standards as RFCs."},
    {t:"A list of websites that were removed", why:"RFCs don’t list websites. They describe technical rules and practices."},
    {t:"A court that decides about web addresses", why:"An RFC is a document. Courts belong to countries."}
   ]
  },
  {
   id:"t7u2-q03",
   lesson:"t7u2-l1",
   level:2,
   q:"A shop in your country takes money online and sends nothing. Who is the best first contact among these?",
   options:[
    {t:"ICANN", why:"ICANN looks after names, and it can’t judge a sale."},
    {t:"The IETF", why:"The IETF writes standards for machines, so it can’t help you with a shop."},
    {t:"The registry for internet addresses", why:"This registry gives out numbers. It doesn’t protect customers."},
    {t:"Your country’s consumer authority", ok:true, why:"The shop is in your country, so the consumer authority can use national law against it."}
   ]
  },
  {
   id:"t7u2-q04",
   lesson:"t7u2-l1",
   level:2,
   q:"Imagine a working group in which 25 people agree and three don’t. When is there rough consensus?",
   options:[
    {
     t:"When the three people’s reasons were discussed and answered",
     ok:true,
     why:"The three people may still disagree, but the group must have dealt with their serious points."
    },
    {t:"As soon as more than half of the people raise a hand", why:"This would be a majority vote, and these groups avoid voting."},
    {t:"Only when the three people have changed their minds and agree", why:"If everyone had to agree, it would be full agreement. Rough consensus asks for less."},
    {t:"When the largest company in the room is satisfied", why:"A large company has no more rights than anyone else in the room."}
   ]
  },
  {
   id:"t7u2-q05",
   lesson:"t7u2-l1",
   level:3,
   q:"Why is it useful that the country codes in web addresses, such as `.tv`, come from an outside standard?",
   options:[
    {t:"Every country then receives the same number of websites and names", why:"A country code doesn’t say how many sites or names a country gets."},
    {t:"Countries can never sell names under their code", why:"Countries can do this. Tuvalu lets a company sell names under `.tv`."},
    {
     t:"ICANN doesn’t have to judge what counts as a country",
     ok:true,
     why:"ICANN can follow a list that somebody else keeps, so it avoids a political decision."
    },
    {t:"It stops companies from asking for endings of their own", why:"Companies can still apply for other endings, as Amazon did."}
   ]
  },
  {
   id:"t7u2-q06",
   lesson:"t7u2-l1",
   level:3,
   q:"“Technical lists have nothing to do with values.” Which case is the best answer to this claim?",
   options:[
    {t:"A mistake in a video standard that engineers repaired", why:"This was technical work, and it doesn’t tell us much about values."},
    {t:"A cable that broke in a storm", why:"A storm broke the cable, so this is a physical problem."},
    {t:"A home router that needs an update", why:"This is ordinary maintenance, and nobody’s values are in conflict."},
    {t:"The dispute over `.amazon`", ok:true, why:"One side had the name of a region and the other had the name of a brand. No calculation could decide between them."}
   ]
  },
  {
   id:"t7u2-q07",
   lesson:"t7u2-l2",
   level:1,
   q:"What happens at an internet exchange point?",
   options:[
    {t:"Customers change their phone contracts", why:"An exchange point is a place for networks, not for their customers."},
    {t:"Engineers repair undersea cables", why:"Engineers repair these cables at sea, from ships."},
    {t:"Networks pass data to each other directly", ok:true, why:"The networks meet in one place, so their data doesn’t have to take a long trip."},
    {t:"Governments check every message before it leaves the country", why:"An exchange point passes data on. Nobody checks messages there."}
   ]
  },
  {
   id:"t7u2-q08",
   lesson:"t7u2-l2",
   level:1,
   q:"What does a network buy when it buys transit?",
   options:[
    {t:"A share of the cables of its neighbor", why:"A network that buys transit pays for a service. It doesn’t own part of a cable."},
    {t:"The right to use one web address for a whole year", why:"Addresses come from registries."},
    {t:"Delivery of its data to the whole internet", ok:true, why:"The network pays a larger one to carry its data anywhere on the internet."},
    {t:"Free exchange with one other network", why:"This describes peering, and often nobody pays for that."}
   ]
  },
  {
   id:"t7u2-q09",
   lesson:"t7u2-l2",
   level:2,
   q:"An exchange point in a small country has only two members after three years. What is the best explanation?",
   options:[
    {t:"With few members, joining brings each network little", ok:true, why:"An exchange becomes more useful with every new member, so the beginning is hard."},
    {t:"Exchange points work only in large countries", why:"Small countries have exchange points as well."},
    {t:"Two networks alone can never exchange any data directly", why:"Two networks can exchange data. It just helps them only a little if the others stay away."},
    {t:"The members must live in the same street", why:"The members need a connection to the room. They don’t have to live nearby."}
   ]
  },
  {
   id:"t7u2-q10",
   lesson:"t7u2-l2",
   level:2,
   q:"Which fact would best show whether a new cable helped the people of a country?",
   options:[
    {t:"The length of the cable in kilometers", why:"A cable can be long, and people can still pay high prices."},
    {t:"The number of guests at the opening party", why:"A big party tells you nothing about the service."},
    {t:"The highest speed that the cable could reach one day in the future", why:"People only notice the speed they get now, not the speed that may be possible one day."},
    {t:"The price of home internet before and after it arrived", ok:true, why:"This shows what people really pay, and lower prices are one main goal of a new cable."}
   ]
  },
  {
   id:"t7u2-q11",
   lesson:"t7u2-l2",
   level:3,
   q:"An offer says, “The cable is free for your country.” Which question is the most useful next step?",
   options:[
    {t:"“What color will the landing station have?”", why:"The color makes no difference to the service."},
    {t:"“Which networks may connect, and at what price?”", ok:true, why:"The answer tells you what people may have to pay later."},
    {t:"“Can we also have a second free cable next year?”", why:"First you should understand the conditions for this cable."},
    {t:"“Why don’t you build it in another country?”", why:"This question could end the talks, and you wouldn’t learn any facts from it."}
   ]
  },
  {
   id:"t7u2-q12",
   lesson:"t7u2-l2",
   level:3,
   q:"Two people disagree about platforms that own cables. Both accept that prices fell. What is their disagreement probably about?",
   options:[
    {t:"Whether prices can be measured in money at all", why:"Both people have accepted the price figures, so they don’t disagree about measuring prices."},
    {t:"How much power one company should have", ok:true, why:"They agree on the facts, but they don’t agree on how much power is too much."},
    {t:"Whether cables are placed under the sea", why:"Everyone knows that these cables are under the sea."},
    {t:"Whether the lower prices are real", why:"Both people accept that the prices fell. The question says so."}
   ]
  },
  {
   id:"t7u2-q13",
   lesson:"t7u2-l3",
   level:1,
   q:"What is an open standard?",
   options:[
    {t:"A program that costs nothing to download", why:"A program can be free and still use a secret format."},
    {t:"A product that is sold in almost every country", why:"A product can sell everywhere and still have secret rules."},
    {t:"A shared rule that anyone can read and use", ok:true, why:"Different makers can follow the same rule, so their products work together."},
    {t:"A quality mark on the box of a device", why:"The mark may say that a device follows a rule, but it isn’t the rule itself."}
   ]
  },
  {
   id:"t7u2-q14",
   lesson:"t7u2-l3",
   level:1,
   q:"What did CERN do on April 30, 1993?",
   options:[
    {t:"It sold the web to a group of large computer companies", why:"CERN didn’t sell the web, and nobody had to pay for it."},
    {t:"It closed the web to people outside science", why:"It was the other way around. CERN opened the web to everyone."},
    {t:"It chose OSI as the standard for the web", why:"The web doesn’t use OSI. It runs on the internet’s own rules."},
    {t:"It let anyone use the web’s software for free", ok:true, why:"CERN put the web’s software in the public domain."}
   ]
  },
  {
   id:"t7u2-q15",
   lesson:"t7u2-l3",
   level:2,
   q:"A clinic wants to change its patient software in five years. What should it ask for today?",
   options:[
    {t:"Export of all data in a common format", ok:true, why:"If the clinic can take its data with it, another program can read the data later."},
    {t:"A bigger screen for each reception desk", why:"A bigger screen won’t help the clinic to change its software."},
    {t:"The names of all the programmers who wrote the software", why:"Even if the clinic knows the names, it still can’t read the files."},
    {t:"A lower price for the first month", why:"A low price is nice, but it doesn’t make it easier to leave later."}
   ]
  },
  {
   id:"t7u2-q16",
   lesson:"t7u2-l3",
   level:2,
   q:"A browser with secret parts shows web pages that follow public rules. How would you describe it?",
   options:[
    {t:"Open source, because the web is open", why:"This browser has secret parts, so it isn’t open source."},
    {t:"A closed product that follows open standards", ok:true, why:"A product can be closed and still follow open standards. This browser does both."},
    {t:"Illegal, because the web must stay free", why:"Companies are allowed to build closed products on open rules."},
    {t:"A closed standard that uses open products", why:"It’s the other way around. The rules are open, and the product is closed."}
   ]
  },
  {
   id:"t7u2-q17",
   lesson:"t7u2-l3",
   level:3,
   q:"“The OSI network standards failed because governments always choose badly.” What does this claim leave out?",
   options:[
    {t:"The fact that no government ever supported OSI", why:"Governments in the US and Europe did support OSI."},
    {t:"The rule that all good standards must come from the military", why:"There’s no rule like that."},
    {
     t:"Committee fights, and a rival that already worked",
     ok:true,
     why:"OSI had several problems at once, and a lack of official support wasn’t one of them."
    },
    {t:"The date when the first QR code was printed", why:"The QR code has nothing to do with OSI."}
   ]
  },
  {
   id:"t7u2-q18",
   lesson:"t7u2-l3",
   level:3,
   q:"Which finding would most weaken the argument that a charger law slows down new ideas?",
   options:[
    {t:"Most people in Europe own more than one device", why:"The number of devices says nothing about new ideas."},
    {t:"The law has more pages than an older one", why:"A long law doesn’t have to slow down inventions."},
    {t:"Better chargers reached Europe as early as other regions", ok:true, why:"Critics feared a delay. If better chargers came just as early, the delay didn’t happen."},
    {t:"Many buyers like the color of their new cable", why:"The color of a cable doesn’t show whether new ideas came later."}
   ]
  },
  {
   id:"t7u2-q19",
   lesson:"t7u2-l4",
   level:1,
   q:"What does net neutrality ask of an internet provider?",
   options:[
    {t:"To give every customer exactly the same speed", why:"Customers may pay for different speeds, and that’s allowed."},
    {t:"To treat all legal data in the same way", ok:true, why:"It should make no difference who sent the data, what’s in it or which app it’s for."},
    {t:"To offer internet access for free", why:"Net neutrality doesn’t ask anyone to give internet access away for free."},
    {t:"To store a copy of every message", why:"This would be a question about privacy, not about neutrality."}
   ]
  },
  {
   id:"t7u2-q20",
   lesson:"t7u2-l4",
   level:1,
   q:"What is zero rating?",
   options:[
    {t:"Giving a website zero stars in a review", why:"The word “rating” is about charging money here, not about reviews."},
    {t:"Not counting certain services toward a data plan", ok:true, why:"The user doesn’t pay for the data that these services use."},
    {t:"A connection that has completely stopped working", why:"With zero rating, the service works normally."},
    {t:"Hiding a website from search results", why:"This decides whether people can find a site. Zero rating is about the price of data."}
   ]
  },
  {
   id:"t7u2-q21",
   lesson:"t7u2-l4",
   level:2,
   q:"A provider slows down all video by the same amount for two hours, because a cable broke. How would most neutrality rules see this?",
   options:[
    {t:"As forbidden, because nothing may ever be slowed", why:"Most rules allow a provider to manage its traffic in a reasonable way."},
    {t:"As zero rating, because the data arrives later", why:"Zero rating is about the price of data, not about its speed."},
    {t:"As a paid fast lane for the other services", why:"Nobody paid to be faster."},
    {t:"As allowed: technical, short and equal for all", ok:true, why:"The slowdown has a technical reason and ends soon. It’s the same for all video, so no company has an advantage."}
   ]
  },
  {
   id:"t7u2-q22",
   lesson:"t7u2-l4",
   level:2,
   q:"What did a US appeals court decide on January 2, 2025, about net neutrality rules?",
   options:[
    {t:"The agency lacks the power to make these rules", ok:true, why:"The court read the law in this way and struck down the rules of 2024."},
    {t:"Net neutrality is a bad idea for the whole country", why:"The court judged the agency’s power. It didn’t say whether net neutrality is a good idea."},
    {t:"States must remove all their own rules at once", why:"States such as California kept their own rules."},
    {t:"Phone companies must pay Netflix", why:"The case wasn’t about payments between companies."}
   ]
  },
  {
   id:"t7u2-q23",
   lesson:"t7u2-l4",
   level:3,
   q:"A person says, “Zero rating is bad in Colombia and good in South Africa? That makes no sense!” What is the best answer?",
   options:[
    {t:"Explain that rich countries always decide this better", why:"The countries’ wealth doesn’t explain the difference, and neither does the idea that one is “better”."},
    {t:"Agree, because two courts gave opposite judgments", why:"South Africa’s step wasn’t a judgment. It was a direction from the government."},
    {
     t:"Ask who chose the sites, why, and for how long",
     ok:true,
     why:"In one case, companies chose apps for business. In the other, a state chose public sites in an emergency."
    },
    {t:"Say that both cases were about the same free app", why:"The two cases were about different kinds of services."}
   ]
  },
  {
   id:"t7u2-q24",
   lesson:"t7u2-l4",
   level:3,
   q:"Which study would help most to judge the claim “Network fees bring better networks to villages”?",
   options:[
    {t:"A survey on how many people in villages and cities like watching films online", why:"This tells you what people like to watch, but not how good their networks are."},
    {t:"The profits of one video company in a single year", why:"You’d see how much one company earned, but you’d learn nothing about villages."},
    {t:"A count of articles in which the claim appears", why:"A claim can be repeated many times and still be unproved."},
    {
     t:"Village networks before and after a fee, next to places without one",
     ok:true,
     why:"This study compares similar places, and it shows what changed over time."
    }
   ]
  },
  {
   id:"t7u2-q25",
   lesson:"t7u2-l5",
   level:1,
   q:"What does “throttling” mean?",
   options:[
    {t:"Deleting one post at its source", why:"This is called removal."},
    {t:"Closing the way to one website or app", why:"This is called blocking."},
    {t:"Making a connection slow on purpose", ok:true, why:"Small messages may still get through, but pictures and calls fail."},
    {t:"Repairing a cable under the sea", why:"A repair makes the connection better, and throttling makes it worse."}
   ]
  },
  {
   id:"t7u2-q26",
   lesson:"t7u2-l5",
   level:1,
   q:"What does “proportionality” ask about a restriction?",
   options:[
    {t:"Is the restriction popular with voters?", why:"Voters may like a step that still harms too many people."},
    {t:"Do other countries have about the same number of cases?", why:"The test looks at this case and the reasons for it, not at other countries."},
    {t:"Is the harm in balance with the aim?", ok:true, why:"To answer this, you look at the area, the time and the people who are affected."},
    {t:"Does the restriction cost less than last year’s?", why:"The test isn’t mainly about money."}
   ]
  },
  {
   id:"t7u2-q27",
   lesson:"t7u2-l5",
   level:2,
   q:"A government blocks one site after a judge’s public order under a clear law. The owner can appeal. Which statement is the most careful?",
   options:[
    {t:"It has a legal basis; now check aim, need and proportion", ok:true, why:"A clear law is a good start, but there are still three questions to answer."},
    {t:"It is lawful, because a judge signed the order in public", why:"A judge’s order isn’t enough. You still have to ask about the aim, the need and the proportion."},
    {t:"It is censorship, so there is nothing else to check", why:"“Censorship” is already a judgment. Questions about aim, need and proportion help you to give reasons for it."},
    {t:"It is a shutdown of the country’s internet", why:"The government blocked only one site, so this isn’t a shutdown."}
   ]
  },
  {
   id:"t7u2-q28",
   lesson:"t7u2-l5",
   level:2,
   q:"A report says, “Shutdowns rose from 304 to 313.” Which question is the most useful?",
   options:[
    {t:"Who designed the cover of the report?", why:"The cover has nothing to do with the count."},
    {t:"Why isn’t the number exactly 310?", why:"A round number wouldn’t be better evidence."},
    {t:"Is 313 an even or an odd number?", why:"It makes no difference to the topic whether the number is even or odd."},
    {t:"Did the way of counting stay the same?", ok:true, why:"If people get better at finding shutdowns, the number can go up without more shutdowns."}
   ]
  },
  {
   id:"t7u2-q29",
   lesson:"t7u2-l5",
   level:3,
   q:"Protests in a city become violent during a shutdown. Someone concludes, “The shutdown caused the violence.” What is the best comment?",
   options:[
    {
     t:"Yes, because the violence and the shutdown happened in the same city at the same time",
     why:"Two things can happen together without one causing the other."
    },
    {
     t:"Perhaps, but the state may have cut the net because it expected violence",
     ok:true,
     why:"It could be the other way around, so we need comparisons to find out."
    },
    {t:"No, because the internet has no influence on people", why:"This goes too far, because the internet can influence events in several ways."},
    {t:"This can be decided only by the government’s own report", why:"We also need evidence that doesn’t come from the government."}
   ]
  },
  {
   id:"t7u2-q30",
   lesson:"t7u2-l5",
   level:3,
   q:"Courts judged an internet shutdown in Togo (2020) and an EU ban on the broadcaster RT France (2022). What do the two judgments have in common?",
   options:[
    {t:"Both courts ended the restriction on the same day", why:"The EU ban stayed in place, and Togo’s shutdown was already over."},
    {t:"Both courts asked if a legal basis existed", ok:true, why:"In Togo there was no legal basis. The EU court found one and went on to the next questions."},
    {t:"Both courts said that security is never a good reason for a limit", why:"Both courts accepted security as a possible aim."},
    {t:"Both courts found for the media organizations", why:"RT France is a media organization, and it lost its case."}
   ]
  },
  {
   id:"t7u2-q31",
   lesson:"t7u2-l6",
   level:1,
   q:"What does “internet fragmentation” mean?",
   options:[
    {t:"A large file is sent in many small pieces", why:"Data normally travels in small pieces. That doesn’t split the net."},
    {t:"A cable breaks and must be repaired", why:"A broken cable is repaired in days or weeks, so the problem ends."},
    {t:"Old websites are deleted to save space", why:"Deleting old websites doesn’t split any networks."},
    {t:"The net splits into parts that connect less well", ok:true, why:"Companies, governments or changes in the technical rules can cause this."}
   ]
  },
  {
   id:"t7u2-q32",
   lesson:"t7u2-l6",
   level:1,
   q:"Which of these is a split by a **company**?",
   options:[
    {t:"A film is missing in your country for lack of a license", ok:true, why:"The company has no license, so its contract decides this, not the state."},
    {t:"A court orders providers to block a site", why:"A court is part of the state, so this isn’t a company’s decision."},
    {t:"Two regions of the world use different systems of addresses", why:"This would be a technical split."},
    {t:"A ministry cuts mobile data in a province", why:"A ministry is part of the government, so this isn’t a company’s decision."}
   ]
  },
  {
   id:"t7u2-q33",
   lesson:"t7u2-l6",
   level:2,
   q:"“A law makes our app store its data inside the country, so the internet has ended here.” What is the best correction?",
   options:[
    {
     t:"It is a technical split, because storing data is a technical matter",
     why:"The law decides where the data is stored, but it doesn’t change the shared technical rules."
    },
    {t:"It is a government-level split; the basic rules still work", ok:true, why:"The app still uses the same names, addresses and rules as before."},
    {t:"It isn’t a split at all, because the law is national", why:"Drake, Cerf and Kleinwächter count laws like this as a kind of splitting."},
    {t:"It is a split by a company, because an app is involved", why:"The company only does this because the law tells it to."}
   ]
  },
  {
   id:"t7u2-q34",
   lesson:"t7u2-l6",
   level:2,
   q:"In the roundtable, why does “neighbors are told a day before” fail?",
   options:[
    {t:"A doesn’t want to receive any warnings from other countries", why:"A wants a warning very much."},
    {t:"The company has no telephone for the call", why:"The company’s limit is about who gives the order and in what form."},
    {t:"B can’t accept a duty to warn before an emergency", ok:true, why:"B says that it can’t warn anyone in advance, so it can’t accept this rule."},
    {t:"C can’t read the language of the others", why:"The role doesn’t say anything like this about C."}
   ]
  },
  {
   id:"t7u2-q35",
   lesson:"t7u2-l6",
   level:3,
   q:"One side says, “Blocking has increased.” Another says, “The networks still connect.” What is the best comment?",
   options:[
    {t:"One of them must be lying about the facts", why:"Both facts can be true at the same time."},
    {t:"The second claim proves that blocking a service is harmless to people", why:"When people lose a service, it still affects them."},
    {
     t:"Both can be true, because they describe different levels",
     ok:true,
     why:"One side is talking about what governments do, and the other about the technical base."
    },
    {t:"The first claim proves that the cables were cut", why:"A government can block a site without cutting any cable."}
   ]
  },
  {
   id:"t7u2-q36",
   lesson:"t7u2-l6",
   level:3,
   q:"Four countries and a company all sign a rule about when a country may cut its internet connection. What does this show?",
   options:[
    {t:"Each side can accept it; it may still be unfair to others", ok:true, why:"Some people weren’t at the table, and the rule may be bad for them."},
    {t:"The rule is the best possible one for all users of the internet", why:"The five sides can live with the rule, but that doesn’t make it perfect."},
    {t:"Every side reached its whole goal", why:"Every side gave something up to reach the agreement."},
    {t:"No country will ever cut its connection again", why:"The rule still allows cuts, but only under certain conditions."}
   ]
  }
 ],
 codex:[
  {
   id:"tas-names-and-standards",
   title:"Who looks after the internet’s names and standards",
   aka:["IETF", "rough consensus", "country code domain", "who runs the internet", "internet registry"],
   tags:["internet", "governance", "standards"],
   summary:"Which groups keep the shared parts of the internet working, how they decide, and what they can’t do.",
   levels:{
    starter:[
     "No single body runs the internet. A few groups look after the parts that everyone shares.",
     {
      list:[
       "**[[icann|ICANN]]** coordinates names, so that each web address leads to one place.",
       "**Five regional registries** give out the numbers that machines use as addresses.",
       "**The [[tas-ietf|IETF]]** writes the technical rules, and **W3C** writes rules for the web."
      ]
     },
     "Think of a large city. One office keeps the list of street names. Engineers agree on the width of the rails. Many different companies then build houses and run trains. The office with the list can’t tell you what to say at home.",
     "These groups don’t have police or courts. Their rules work because networks choose to follow them. National laws still apply to each company, server and person.",
     {key:"Before you complain, ask which job is involved: a name, a standard, a network, or the content of a page."}
    ],
    builder:[
     {h:"Whom to contact"},
     {
      table:[
       ["Problem", "Best first contact"],
       ["False or harmful content", "The site or platform, then a national authority or court"],
       ["A dispute about a web address", "The registrar, then the registry’s rules for disputes"],
       ["A slow or broken connection", "Your provider, then the national telecom regulator"],
       ["A weakness in a standard", "The working group that wrote it"]
      ]
     },
     {h:"How a standard is made at the IETF"},
     {
      ol:[
       "Someone publishes a draft.",
       "A working group discusses it, mostly by email.",
       "The leaders look for [[tas-rough-consensus|rough consensus]]. They don’t count votes.",
       "After more reviews, the text is published as an RFC, free for everyone.",
       "Companies and volunteers build it into their programs, if they want to."
      ]
     },
     {h:"Two-letter endings"},
     "[[tas-country-code|Country codes]] come from the ISO 3166 standard. In this way ICANN avoids deciding what counts as a country. Each code has a manager, often a national nonprofit, university or company, and its own rules and prices. Tuvalu earns an important part of its public income from `.tv`."
    ],
    pro:[
     {h:"Accountability"},
     "Until October 1, 2016, ICANN did its core work on names and numbers under a contract with the US government. Since then, its community of companies, engineers, users and governments oversees it. Governments give advice through a committee. The board can reject their advice, but it must explain why.",
     {h:"Limits of the open model"},
     {
      list:[
       "**Who comes:** taking part costs time, travel and good English. Large companies can pay for that.",
       "**Company employees:** they join the IETF as individuals, but their employers have interests.",
       "**Local law:** each body is registered somewhere. AFRINIC, the registry for Africa, was put under a court-appointed receiver in Mauritius. In December 2026, the Supreme Court there ended this and accepted the 2025 board election. An appeal put the judgment on hold, so the case is still open."
      ]
     },
     {h:"Neutrality under pressure"},
     "In March 2022, ICANN and the European registry RIPE NCC refused Ukraine’s requests to act against Russian names and addresses. They argued that a technical role must stay out of conflicts, or no country could rely on it. Critics reply that a refusal is a choice with effects, too. National sanctions can still bind the companies that sell names.",
     {h:"The other model"},
     "Some governments want a larger role for the UN and its telecom agency, the ITU, where each state has a seat. {{internet-governance}} compares the arguments."
    ]
   },
   related:["internet-governance", "domains-urls", "how-the-internet-works", "tas-open-standards"],
   read:[{book:"ospol", where:"Section 15.1 “The Problem of Global Governance”"}],
   sources:[
    {t:"IETF, RFC 7282: On Consensus and Humming in the IETF", url:"https://www.rfc-editor.org/info/rfc7282"},
    {
     t:"ICANN (March 2, 2022), letter to Ukraine’s minister for digital transformation",
     url:"https://www.icann.org/en/system/files/correspondence/marby-to-fedorov-02mar22-en.pdf"
    },
    {t:"ICANN (October 1, 2016), announcement on the end of the US contract", url:"https://www.icann.org/news/announcement-2016-10-01-en"}
   ],
   checked:"2026-12"
  },
  {
   id:"tas-peering-and-cables",
   title:"Peering, exchange points and who pays for cables",
   aka:["IXP", "internet exchange point", "transit", "KIXP", "consortium cable", "2Africa"],
   tags:["internet", "infrastructure", "economics"],
   summary:"How networks join together, what a local meeting point saves, and three ways to pay for an undersea cable.",
   levels:{
    starter:[
     "The internet is a network of networks. Each one can reach its own customers. For everyone else, it needs others.",
     "It can **pay** a larger network to carry its data anywhere. This is [[tas-transit|transit]]. Or it can **swap** data directly with another network. This is [[tas-peering|peering]].",
     "An [[tas-internet-exchange|internet exchange point]] is a room where many networks swap at the same time. Without one, a message to your neighbor may travel through another continent.",
     "Think of schools that exchange library books. They could each send a car to every other school. Or all of them meet once a day at one table.",
     {key:"Keep local traffic local: it is faster, cheaper, and it still works when a distant cable breaks."}
    ],
    builder:[
     {h:"What a room can change"},
     "In Kenya, about 30 percent of internet traffic was exchanged locally in 2012, and about 70 percent in 2019, according to the Internet Society. It estimated savings of about 6 million US dollars a year. The exchange point was one cause among several: content companies also stored copies in the country.",
     {h:"How to judge if an exchange pays for one network"},
     {
      ol:[
       "Find the share of traffic that goes to other members.",
       "Multiply that traffic by the price of transit.",
       "Subtract the fee and the cost of the line to the room.",
       "Add what money doesn’t show: shorter delays, and service when a cable breaks."
      ]
     },
     {h:"Three ways to pay for an ocean cable"},
     {
      table:[
       ["Model", "Strength", "Question to ask"],
       ["A group of companies", "Shared cost and shared capacity", "Who has the largest vote?"],
       ["One company", "Fast decisions", "Who else may use it?"],
       ["Public money", "Reaches places that earn little", "What do the funders expect?"]
      ]
     },
     "Always ask who may connect, and at what price. A free cable with one seller can be expensive for users."
    ],
    pro:[
     {h:"Settlement-free peering"},
     "Two networks usually peer without payment when both gain about the same. When traffic is very uneven, the larger one may ask for money. This is **paid peering**, and it is the point where peering meets the dispute about network fees ({{tas-net-neutrality-debate}}).",
     {h:"Public and private peering"},
     "At a public exchange, one connection reaches many members. Two networks with a lot of traffic between them often add a private line. Large content companies also place servers inside local networks, so popular videos may never cross an exchange.",
     {h:"Who runs exchanges"},
     {
      list:[
       "Associations of members or nonprofits, as in Kenya and Brazil.",
       "Companies that sell the service in several cities.",
       "Universities or regulators, often in the first years."
      ]
     },
     {h:"Measuring success"},
     "Peak traffic is easy to publish and easy to misread. A better set of measures is the share of local traffic, the number and variety of members, the price of transit, and delay. Compare a country with its own past first. Size and geography make country rankings difficult.",
     {h:"Limits"},
     "An exchange can’t replace competition. If one company owns all the lines to the building, it can still set the price for everyone who wants to come."
    ]
   },
   related:["cables-data-centres", "how-the-internet-works", "tas-names-and-standards", "tas-net-neutrality-debate"],
   read:[{book:"eir", where:"Chapter 12 “Connectivity, Communications and Technology”"}],
   sources:[
    {
     t:"Internet Society (2020), How Peering and Infrastructure Development Improved Connectivity in Kenya",
     url:"https://www.internetsociety.org/blog/2020/09/how-peering-and-infrastructure-development-improved-connectivity-in-kenya-speeding-economic-growth/"
    },
    {
     t:"Internet Society (2020), Anchoring the African Internet Ecosystem",
     url:"https://www.internetsociety.org/resources/doc/2020/ixp-report-2020/"
    }
   ],
   checked:"2026-12"
  },
  {
   id:"tas-open-standards",
   title:"Open standards: the rule, the code and the product",
   aka:["open standard", "open format", "TCP/IP", "OSI", "QR code", "USB-C", "interoperable"],
   tags:["internet", "standards", "software"],
   summary:"How to tell a shared rule from open source software and from a product, and why it matters when you want to leave.",
   levels:{
    starter:[
     "A **standard** is a shared rule. A cup is 250 milliliters, or a page is A4. A standard is **open** when anyone can read it and use it.",
     "This is different from [[it-open-source|open source]], which means software whose code anyone may use and change. A closed product can follow an open standard. Open source software can use a strange format that nobody else can read.",
     "Think of music. Written notes are the standard. Any orchestra can play from them. A recording is a product.",
     "Open standards let strangers work together. The person who made your browser never met the person who made this page.",
     {key:"Open source lets you look inside. An open standard lets you leave."}
    ],
    builder:[
     {h:"Four questions"},
     {
      ol:[
       "Can I read the rule, free or cheaply?",
       "Can I use it without permission or high fees?",
       "Can I help to change it?",
       "Is there more than one maker?"
      ]
     },
     {h:"Before you choose a program at work"},
     {
      list:[
       "Export ten real files. Open them in a different program.",
       "Look at what is lost: dates, comments, links between records.",
       "Ask in writing what happens to your data when the contract ends.",
       "Prefer common formats for everything that must be readable in ten years."
      ]
     },
     {h:"Two histories"},
     "**TCP/IP and OSI.** Governments and large companies supported OSI. TCP/IP was simpler, its documents were free, it had public money behind it, and it was already running. It won.",
     "**The QR code.** Denso Wave of Japan presented it in 1994. It kept its patent and promised not to use it against people who followed the standard. This made it easy for the whole world to join."
    ],
    pro:[
     {h:"Patents in standards"},
     "Many standards contain patented ideas. Two policies are common. Under **royalty-free** rules, as at W3C, users pay nothing for them. Under **FRAND** rules, owners promise licenses on “fair, reasonable and non-discriminatory” terms, as in mobile networks. Supporters say that fees reward research. Critics say that the word “reasonable” leads to long court cases, and that free software can’t pay for each copy.",
     {h:"Formal and informal standards"},
     "A **formal** standard comes from a recognized body such as ISO, the ITU or a national institute. An **informal** one spreads because people use it. Governments can point to either in laws and contracts.",
     {h:"When the law chooses"},
     "The European Union made USB-C the common charging port for phones and many small devices sold since December 28, 2024. For: less waste and equal conditions. Against: the risk that a law slows down the next idea. To judge it, compare waste, prices and the arrival of new technology before and after, and with other regions.",
     {h:"Openness has costs"},
     "Andrew Russell’s history of OSI shows that inviting everyone can make a process slow. A smaller group is faster and may leave people out. Every process has to make this trade-off."
    ]
   },
   related:["web-standards", "software-licenses", "it-open-source-care", "tas-names-and-standards"],
   read:[{book:"osecon", where:"Section 13.3 “Public Goods”"}],
   sources:[
    {
     t:"Russell, A. L. (2013), OSI: The Internet That Wasn’t. IEEE Spectrum",
     url:"https://spectrum.ieee.org/computing/networks/osi-the-internet-that-wasnt"
    },
    {t:"Milestones: QR (Quick Response) Code, 1994", url:"https://ethw.org/Milestones:QR_(Quick_Response)_Code,_1994"},
    {
     t:"European Commission, EU common charger rules",
     url:"https://commission.europa.eu/news/eu-common-charger-rules-power-all-your-devices-single-charger-2024-12-28_en"
    }
   ],
   checked:"2026-12"
  },
  {
   id:"tas-net-neutrality-debate",
   title:"Net neutrality, zero rating and network fees",
   aka:["net neutrality", "zero rating", "fair share", "network usage fee", "Free Basics", "open internet", "Digital Networks Act"],
   tags:["internet", "law", "economics"],
   summary:"What equal treatment of data means, what different countries decided, and the best arguments on each side (as of December 2026).",
   levels:{
    starter:[
     "[[tas-net-neutrality|Net neutrality]] means that your internet provider treats all legal data in the same way. It carries a small blog like a famous video site.",
     "Think of a postal service. You can pay more for express mail. But the service doesn’t slow down letters from people it doesn’t like, and doesn’t open a special line for one shop.",
     "**[[tas-zero-rating|Zero rating]]** is a difficult case. An app doesn’t count toward your data, so you pay nothing for it. Some people see a gift. Others see a provider that leads everyone to its partners.",
     "A second dispute is about a **[[tas-network-fee|network fee]]**: should video services pay the networks that carry their traffic?",
     {key:"Ask who chooses the special treatment, for what purpose, and for how long."}
    ],
    builder:[
     {h:"Four kinds of special treatment"},
     {
      list:[
       "**Blocking:** it doesn’t arrive.",
       "**Slowing:** it arrives late.",
       "**Paid fast lane:** it arrives first, because someone paid.",
       "**Zero rating:** it arrives normally, and isn’t counted."
      ]
     },
     "Technical management for all, for example after a cable break, is usually allowed.",
     {h:"What some countries decided"},
     {
      table:[
       ["Place", "Decision"],
       ["Chile", "Law on net neutrality, 2010"],
       ["India", "No prices that depend on content, February 8, 2016"],
       ["United States", "Federal rules of 2024 struck down on January 2, 2025. Some states have their own"],
       ["Colombia", "Constitutional Court against free offers for chosen apps only, 2025"],
       ["South Korea", "Long dispute between SK Broadband and Netflix, ended in 2023"]
      ]
     },
     {h:"The two sides on fees"},
     "**Telecom companies:** a few services cause much of the traffic, and we can’t refuse it. **Content companies:** your customers ask for it and already pay you, and we also invest in cables and local copies."
    ],
    pro:[
     {h:"Why the US rules changed so often"},
     "The law has two boxes: a “telecommunications service”, which can be regulated like a telephone line, and an “information service”, which has lighter rules. The agency FCC moved broadband from one box to the other in 2015, 2017 and 2024. In January 2025, the Court of Appeals for the Sixth Circuit read the law itself and put broadband in the second box. It could do so because the Supreme Court had ended the old practice of deferring to agencies on unclear laws (*Loper Bright*, 2024). The judgment was about power, not about whether neutrality is a good policy.",
     {h:"Bans or case by case?"},
     "India chose a clear ban on content-based prices. Its regulator argued that judging each offer would be slow and expensive, and would help companies with many lawyers. Others prefer to look at each offer: who pays, how strong the provider is, and whether rivals can join on equal terms.",
     {h:"The European proposal"},
     "The European Commission proposed the Digital Networks Act in January 2026. It included a voluntary way to settle disputes between networks and other companies. A draft report in the European Parliament in the fall of 2026 went further: senders of at least 2 percent of peak traffic would have to negotiate, and a regulator could decide. As of December 2026, nothing final has been adopted.",
     {h:"Evidence to look for"},
     {
      list:[
       "What extra traffic costs on a network that is already built.",
       "Whether people who start with a free app later use the wider internet.",
       "Prices and data limits in similar markets with different rules."
      ]
     },
     "Many reports on these questions are paid for by one side. Check who paid, and then read the method."
    ]
   },
   related:["tas-peering-and-cables", "platform-governance", "internet-governance", "digital-divide"],
   read:[{book:"osecon", where:"Section 11.3 “Regulating Natural Monopolies”"}],
   sources:[
    {
     t:"Telecom Regulatory Authority of India (2016), Prohibition of Discriminatory Tariffs for Data Services Regulations",
     url:"https://www.trai.gov.in/sites/default/files/2024-09/Regulation_Data_Service.pdf"
    },
    {
     t:"Davis Wright Tremaine (2025), 6th Circuit Invalidates FCC’s 2024 Network Neutrality Order",
     url:"https://www.dwt.com/blogs/broadband-advisor/2025/01/6th-circuit-fcc-net-neutrality-order"
    },
    {
     t:"European Parliament Research Service (2026), Digital networks act",
     url:"https://www.europarl.europa.eu/RegData/etudes/BRIE/2026/785672/EPRS_BRI(2026)785672_EN.pdf"
    }
   ],
   checked:"2026-12"
  },
  {
   id:"tas-shutdown-test",
   title:"Judging a shutdown or a block: four questions",
   aka:["internet shutdown", "throttling", "blocking", "filtering", "proportionality test", "is a shutdown legal"],
   tags:["internet", "human rights", "law"],
   summary:"A four-question test, used in similar forms by courts on several continents, for any limit on internet access.",
   levels:{
    starter:[
     "Sometimes a government cuts, slows or blocks the internet. It may give a serious reason, such as violence or an exam. How can you judge it calmly? Use four questions.",
     {
      ol:[
       "**Law:** is there a clear, public law for it?",
       "**Aim:** is the reason a serious one, such as protecting lives?",
       "**Need:** would a smaller step be enough?",
       "**Proportion:** is the harm in balance with the aim?"
      ]
     },
     "Compare a doctor who wants to operate. You’d ask: are you allowed to do this, what is it for, is there a pill instead, and what are the risks? One bad answer is enough to stop.",
     {key:"Describe first, judge second. The test works for governments that you like and for those that you don’t."}
    ],
    builder:[
     {h:"Say what happened"},
     {
      table:[
       ["Word", "Meaning"],
       ["[[internet-shutdown|Shutdown]]", "The net, or a large part, is off on purpose"],
       ["[[tas-throttling|Throttling]]", "It is slow on purpose"],
       ["[[tas-blocking|Blocking]]", "Some sites can’t be reached"],
       ["Removal", "One item is taken down at its source"]
      ]
     },
     {h:"Collect facts for each question"},
     {
      list:[
       "**Law:** the name of the law, and whether the order was published.",
       "**Aim:** the government’s own words.",
       "**Need:** what else was tried, and whether it worked.",
       "**Proportion:** how large the area was, how long it lasted, and which services stayed on."
      ]
     },
     {h:"Three court cases"},
     {
      list:[
       "**Togo:** the ECOWAS Court found the shutdowns of 2017 unlawful, because no law allowed them (June 25, 2020).",
       "**India:** the Supreme Court said that an unlimited suspension isn’t allowed and that orders must be published (January 10, 2020).",
       "**Indonesia:** a Jakarta court found the 2019 limits in Papua unlawful (June 3, 2020)."
      ]
     }
    ],
    pro:[
     {h:"The legal source"},
     "Article 19 of the International Covenant on Civil and Political Rights protects expression. Its third paragraph allows limits that are provided by law and necessary for listed aims: the rights or reputations of others, national security, public order, public health or morals. The UN Human Rights Committee explained these conditions in its General Comment 34 (2011). In an emergency, a state may go further for a time, under the rules on [[derogation]].",
     {h:"Different courts, different depth"},
     "The ECOWAS Court stopped at the first question. India’s Supreme Court set conditions but left the review of the orders to the authorities, and some lawyers criticized this. In *RT France v. Council* (July 27, 2022), the EU’s General Court went through all the questions and accepted a temporary ban on a broadcaster.",
     {h:"Counting shutdowns"},
     "Access Now counted at least 313 in 52 countries for 2025. Such numbers depend on definitions: is a cut in one district for two mornings one case or two? They also depend on who can report. “At least” is an honest expression. Use the counts to see where and why shutdowns happen, and be careful with small changes between years.",
     {h:"Does it work?"},
     "Research is difficult, because governments cut the net when they already expect trouble. Studies of protests in India and Egypt found signs that shutdowns didn’t calm them. For exams, the useful comparison is leaks before and after, and other safeguards."
    ]
   },
   related:["digital-activism", "free-expression-limits", "platform-governance", "human-rights-regime"],
   read:[{book:"alstonhr", where:"Chapter 7, Section 7.2.4 “Freedom of Speech”"}],
   sources:[
    {
     t:"Columbia Global Freedom of Expression, Amnesty International Togo and Ors v. The Togolese Republic",
     url:"https://globalfreedomofexpression.columbia.edu/cases/amnesty-international-togo-and-ors-v-the-togolese-republic/"
    },
    {t:"Supreme Court of India (2020), Anuradha Bhasin v. Union of India", url:"https://indiankanoon.org/doc/82461587/"},
    {
     t:"Access Now (March 31, 2026), internet shutdowns in 2025",
     url:"https://www.accessnow.org/press-release/rising-and-resisting-in-the-darkness-internet-shutdowns-in-2025/"
    }
   ],
   checked:"2026-12"
  }
 ],
 terms:[
  {
   id:"tas-ietf",
   term:"Internet Engineering Task Force (IETF)",
   def:"An open group of engineers that writes the internet’s basic technical standards. Anyone may take part, and the documents are free.",
   codex:"tas-names-and-standards"
  },
  {
   id:"tas-rough-consensus",
   term:"Rough consensus",
   def:"A way to decide without a vote: some people may still disagree, but every serious objection has been heard and answered.",
   codex:"tas-names-and-standards"
  },
  {
   id:"tas-country-code",
   term:"Country code (web ending)",
   def:"A web ending of two letters that belongs to a country or territory, such as `.ke` for Kenya. The codes come from the standard ISO 3166.",
   codex:"tas-names-and-standards"
  },
  {
   id:"tas-internet-exchange",
   term:"Internet exchange point (IXP)",
   def:"A place where many networks meet and pass data to each other directly, so that local data can stay local.",
   codex:"tas-peering-and-cables"
  },
  {
   id:"tas-peering",
   term:"Peering",
   def:"An agreement between two networks to exchange data between their own customers directly, often without payment.",
   codex:"tas-peering-and-cables"
  },
  {
   id:"tas-transit",
   term:"Transit",
   def:"A paid service: a larger network carries a smaller network’s data to the rest of the internet.",
   codex:"tas-peering-and-cables"
  },
  {
   id:"tas-open-standard",
   term:"Open standard",
   def:"A shared technical rule that anyone can read and use, so that different makers’ products work together.",
   codex:"tas-open-standards"
  },
  {
   id:"tas-net-neutrality",
   term:"Net neutrality",
   def:"The principle that an internet provider treats all legal data in the same way, whoever sends it and whatever it contains.",
   codex:"tas-net-neutrality-debate"
  },
  {
   id:"tas-zero-rating",
   term:"Zero rating",
   def:"An offer in which certain apps or sites don’t count toward a data plan, so that using them costs nothing extra.",
   codex:"tas-net-neutrality-debate"
  },
  {
   id:"tas-network-fee",
   term:"Network fee",
   def:"A payment that content companies would make to telecom companies for carrying their traffic. Its supporters often call it “fair share”.",
   codex:"tas-net-neutrality-debate"
  },
  {
   id:"tas-throttling",
   term:"Throttling",
   def:"Making an internet connection slow on purpose. The net still works, but pictures, video and calls may fail.",
   codex:"tas-shutdown-test"
  },
  {
   id:"tas-blocking",
   term:"Blocking (filtering)",
   def:"Closing the way to certain sites or apps for people in one place, while the sites themselves still exist.",
   codex:"tas-shutdown-test"
  },
  {
   id:"tas-fragmentation",
   term:"Internet fragmentation",
   def:"The splitting of the internet into parts that connect less well. It can happen on the level of companies, governments or technical rules.",
   codex:"internet-governance"
  }
 ]
});
