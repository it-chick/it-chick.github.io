/* Technology and Society · Unit 8 · Who is reached, who is left out, and what it costs the planet */
ICA.addUnit({
 id:"t7u8",
 track:"t7",
 n:8,
 title:"Who is reached, who is left out, and what it costs the planet",
 icon:"📡",
 blurb:"About 2 billion people are offline, and many more are online with an old phone, little data or a page they can’t read. You’ll look at who is reached and who isn’t, learn from projects that worked and projects that didn’t, and follow the cables to the electricity, water and waste behind our screens. At the end, you write a proposal that could really help someone.",
 goals:[
  "Read a figure about internet use and say what it counts, who it leaves out and how sure it is",
  "Find the barrier that stops a person or group: price, skills, language or design",
  "Judge whether a technology fits the people it’s made for",
  "Discuss the energy, water and waste behind technology with fair arguments on each side",
  "Plan a small, testable step that helps close a gap"
 ],
 read:[
  {book:"ituff26", where:"The whole report", note:"Short pages with charts. Bring your five questions from lesson 1."},
  {book:"soc", where:"Chapter 8 “Media and Technology”, Section 8.1 “Technology Today”", note:"Unequal access and planned obsolescence, from a free sociology textbook."},
  {book:"ics", where:"Chapter 1, Section 1.3.3 “Designing Technologies for Social Good”"}
 ],
 checkpoint:["t7u8-q03", "t7u8-q05", "t7u8-q09", "t7u8-q12", "t7u8-q15", "t7u8-q18", "t7u8-q21", "t7u8-q26", "t7u8-q29", "t7u8-q33", "t7u8-q39", "t7u8-q46"],
 cpBank:[
  {
   id:"t7u8-cp01",
   lesson:"t7u8-l1",
   level:1,
   q:"A sports app reports, “Two million people use us.” Which question should you ask first?",
   options:[
    {t:"How old is the company that made the app, and where is it?", why:"The age and address of the company don’t explain what the number means."},
    {t:"Which sport is the most popular one in it?", why:"It would be interesting to know, but the most popular sport doesn’t tell you what the two million means."},
    {t:"What counts as a user, and in which period?", ok:true, why:"Somebody who downloaded the app once, two years ago, is very different from somebody who uses it every day. The report doesn’t say which people it counts."},
    {t:"Will the number be higher next year?", why:"Before you ask about next year, find out what the number means today."}
   ]
  },
  {
   id:"t7u8-cp02",
   lesson:"t7u8-l4",
   level:1,
   q:"In a city, 90% of people under 60 and 45% of people over 75 book doctor visits online. What is the gap in percentage points?",
   options:[
    {t:"45", ok:true, why:"Subtract the two shares: 90 − 45 = 45 percentage points."},
    {t:"50", why:"You compared the two shares as a ratio: 45 is half of 90, so older people are 50% less likely to book online. Percentage points are the difference between the shares."},
    {t:"135", why:"You added the two shares. To find a gap, subtract them."},
    {t:"2", why:"You divided 90 by 45. This tells you how many times larger one share is, not how far apart they are."}
   ]
  },
  {
   id:"t7u8-cp03",
   lesson:"t7u8-l7",
   level:1,
   q:"A violin shop wants to waste less. Its card reader has stopped working. Which step comes first in a good order?",
   options:[
    {t:"Send it to a recycler that recovers its metals", why:"Recycling only saves some of the materials, so it comes near the end."},
    {t:"Buy a newer model that uses a little less energy", why:"Even if the newer model uses less energy, a whole new device has to be made."},
    {t:"Put it in the cellar, in case someone needs it", why:"A broken card reader in the cellar doesn’t help anyone, so nothing is saved."},
    {t:"Ask whether it can be fixed, and at what price", ok:true, why:"If the card reader can be repaired, nearly all of it stays in use."}
   ]
  },
  {
   id:"t7u8-cp04",
   lesson:"t7u8-l2",
   level:2,
   q:"A chain of bakeries gives tablets to 10 shops. Their waste falls by 12%. In 10 similar shops without tablets, it falls by 9%. What is a fair summary?",
   options:[
    {t:"The tablets cut waste by 12%", why:"In the shops without tablets, waste fell by 9% too, so the tablets can’t explain all of the 12%."},
    {t:"The tablets may explain about 3 points of the fall", ok:true, why:"12 − 9 = 3. The other 9 points also happened in shops without tablets, so something else probably caused them."},
    {t:"The tablets raised waste, because 9% is less than 12%", why:"Look at the numbers again: waste fell by 12% with tablets and by 9% without them."},
    {t:"The tablets had no effect, since waste fell everywhere", why:"Waste did fall everywhere, but it fell a little more in the shops with tablets."}
   ]
  },
  {
   id:"t7u8-cp05",
   lesson:"t7u8-l3",
   level:2,
   q:"A theater sells tickets only through an app in one language. Which visitor would be helped by adding a **phone number** to the poster?",
   options:[
    {t:"Guests without data, and guests who can’t read or see the app well", ok:true, why:"A phone number is a simple second way to get a ticket, and it helps several groups of people at once."},
    {t:"Only a guest who has forgotten the app’s password", why:"A phone number helps this guest, but it helps many others too."},
    {t:"Only a guest who lives far from the theater", why:"The app also works far from the theater, so distance isn’t what stops people."},
    {t:"Nobody, because everyone who goes to the theater already has the app", why:"How would the theater know that? It probably never hears from people who couldn’t buy a ticket."}
   ]
  },
  {
   id:"t7u8-cp06",
   lesson:"t7u8-l5",
   level:2,
   q:"A hospital wants robots to carry meals. The managers saw them at a trade fair. Which step should come next?",
   options:[
    {t:"Order robots for all the floors, with a discount", why:"The hospital would make a big order before any test. The lesson calls this a one-arrow plan."},
    {t:"Invite a newspaper to see the first robot", why:"A photo in the newspaper shows that the robot has arrived, but not that it’s useful."},
    {t:"Watch how staff carry the meals now", ok:true, why:"The hospital should start with the daily work. It needs to see where the problems are and what already works well."},
    {t:"Ask the maker how fast the robots can move", why:"The staff may not have a problem with speed at all, so this isn’t the first thing to find out."}
   ]
  },
  {
   id:"t7u8-cp07",
   lesson:"t7u8-l6",
   level:2,
   q:"A video company says, “Our data center is powered by wind and uses 30 million liters of water a year.” Which question about the **water** is still open?",
   options:[
    {t:"How many videos does the company offer?", why:"The number of videos doesn’t tell you what the water use means."},
    {t:"Where were the wind turbines built?", why:"The turbines are part of the power supply. They don’t tell you anything about the water."},
    {t:"Is wind power cheaper than power from gas?", why:"This question is about electricity and its price, not about the water."},
    {t:"Is that a lot there in a dry month?", ok:true, why:"The same 30 million liters can be a small amount in one valley and a serious problem in another."}
   ]
  },
  {
   id:"t7u8-cp08",
   lesson:"t7u8-l8",
   level:2,
   q:"A program lends cameras to young people. After six months, half of the cameras are gone, and the other young people sell photos and earn money. What should the report say?",
   options:[
    {t:"Only the good news, so that the program continues", why:"The next team has to know about the lost cameras too, so that it can plan better."},
    {t:"The gain, the loss and the next step", ok:true, why:"Some young people earn money now, and half of the cameras are gone. The report needs both facts and an idea of what to change."},
    {t:"Only the losses, because public money was wasted", why:"The losses are real, but half of the group learned to earn money with their photos."},
    {t:"Nothing, until every camera has been found again", why:"People already know a lot after six months, and they can learn from it now."}
   ]
  },
  {
   id:"t7u8-cp09",
   lesson:"t7u8-l1",
   level:3,
   q:"Report A says that 70% of **households** in a country have internet. Report B says that 85% of **people** used it in the last three months. Can both be right?",
   options:[
    {t:"No, because every person belongs to a household", why:"Everyone does belong to a household, but people can also go online outside their homes."},
    {t:"No, because the share of people can’t be higher than the share of households", why:"The share of people can be higher, because many go online on phones, at school or at the office."},
    {t:"Yes, because people can go online without a connection at home", ok:true, why:"One report counts homes with a connection. The other counts people who went online anywhere, so the numbers can be different."},
    {t:"Yes, but only if the reports are from different years", why:"Both reports can be right for the same year, because they count different things."}
   ]
  },
  {
   id:"t7u8-cp10",
   lesson:"t7u8-l3",
   level:3,
   q:"A bank’s app works in twelve languages. Data is cheap, and customers have good phones. Still, many over 70 don’t use it. In a test, they stop at a screen with nine small icons and no words. What do lessons 3 and 4 suggest?",
   options:[
    {t:"Add words and larger buttons, and test again with them", ok:true, why:"The test shows where people stop: at a screen with small icons and no words. The problem is the design, so change this screen and test it again."},
    {t:"Add a thirteenth language to the app", why:"The app already works in twelve languages, and language isn’t what stops these customers."},
    {t:"Wait, because the next generation will understand icons", why:"These customers need the bank today. And when the next generation is old, new kinds of screens will confuse them too."},
    {t:"Offer them a cheaper plan with more data", why:"Data is already cheap, so the price isn’t what stops them."}
   ]
  },
  {
   id:"t7u8-cp11",
   lesson:"t7u8-l7",
   level:3,
   q:"A maker of headphones sells no batteries and says, “Customers prefer new models.” A repair group says, “Customers have no choice.” Which fact would test **both** claims?",
   options:[
    {t:"How many colors the new headphones have", why:"The number of colors doesn’t show what customers would do if they could buy a battery."},
    {t:"How much the company spent on advertising", why:"Advertising may explain some of the sales, but not what people would choose if they could buy a battery."},
    {t:"How many people wear headphones on the train", why:"People on the train show you that headphones are popular. You don’t learn anything about repair."},
    {t:"What customers do where a cheap battery is sold", ok:true, why:"In such a place, customers have a choice. If many of them buy the battery, the repair group is right. If only a few do, the maker has a point."}
   ]
  },
  {
   id:"t7u8-cp12",
   lesson:"t7u8-l6",
   level:3,
   q:"A town allows a data center. The company promised jobs and a new power line, and the neighbors feared for their water. Three years later, which report would be the most useful to other towns?",
   options:[
    {t:"A film in which the mayor and the director shake hands", why:"The film shows that the two agree, but not what happened in the town."},
    {t:"Yearly figures for jobs, water, power prices and taxes, next to the promises", ok:true, why:"This report compares each side’s promises and fears with what really happened in the town."},
    {t:"A list of the largest data centers in the world", why:"A list of the world’s largest data centers says nothing about this town."},
    {t:"A survey that asks if people like the internet", why:"Nearly everyone will say yes to this. The question is what this building did to the town."}
   ]
  }
 ],
 lessons:[
  {
   id:"t7u8-l1",
   title:"Online and offline: the numbers",
   minutes:55,
   hook:{
    q:"In autumn 2026, a UN agency said that about 2 billion people were offline. A phone industry group said that about 3 billion people were offline. What is the best explanation?",
    options:["One of them made a mistake", "They counted different things", "A billion people went online in between", "Nobody can count people who are offline"],
    answer:1,
    reveal:"**They counted different things.** One asked who had used the internet at all, on any device. The other asked who uses the internet on a cell phone. Both can be careful, and both can be right. This lesson gives you five questions that help you check any number about who is online."
   },
   goals:[
    "Say what “uses the internet” means in the most quoted figures",
    "Explain why two careful reports can give different numbers",
    "Tell a measured figure from an estimated one",
    "Check a headline about the offline world with five questions"
   ],
   learn:[
    {
     h:"Two reports, one billion people apart",
     body:[
      {lead:"On November 3, 2026, the International Telecommunication Union (ITU), the UN agency for digital technology, published its yearly figures."},
      "About 6.3 billion people were online in 2026, it said. That is 76% of the world, up from 74% the year before. About 2 billion people were still offline.",
      "Seven weeks earlier, the GSMA had published its own report. The GSMA is the trade association of cell phone companies. Its headline said that three billion people remained offline.",
      "A billion people is more than the population of Europe. How can two serious organizations disagree by so much? They don’t really disagree. They asked different questions."
     ]
    },
    {
     h:"What counts as “using the internet”",
     body:[
      "Every number about people starts with a definition. This is the one behind the ITU’s figure: a person **used the internet in the last three months, from any place and on any device**. The phone may be borrowed. The computer may be in a library.",
      "So one video on a cousin’s phone in October counts. So does working online for ten hours a day. The figure puts both people in the same group.",
      "The GSMA asks about something narrower: people who use the internet **on a cell phone**. A student who goes online only on a school computer is a “yes” for the ITU and a “no” for the GSMA.",
      {
       table:[
        ["", "ITU, November 2026", "GSMA, September 2026"],
        ["Who publishes it?", "A UN agency", "The cell phone companies’ association"],
        ["What is a “yes”?", "Any internet use in the last three months", "Using the internet on a cell phone"],
        ["People counted as offline", "About 2 billion", "About 3 billion"]
       ]
      },
      "The GSMA’s number has another use. Most of its 3 billion people have a cell phone signal where they are. They just don’t use the internet on it. This is called the **[[tas-usage-gap|usage gap]]**: people who are covered but not connected. A new tower does nothing for them. Lesson 3 asks what would."
     ]
    },
    {
     h:"From a signal to a user",
     body:[
      "Look at the steps between a tower and a person. The ITU measures several of them, and at each step the number gets smaller. These bars show **low-income countries** in 2026.",
      {
       fig:"<svg viewBox=\"0 0 340 262\"><text x=\"10\" y=\"20\">A 4G signal reaches them</text><text class=\"s\" x=\"10\" y=\"36\">share of people</text><rect class=\"d-panel\" x=\"10\" y=\"43\" width=\"320\" height=\"20\" rx=\"4\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"10\" y=\"43\" width=\"217.60000000000002\" height=\"20\" rx=\"4\" stroke-width=\"2\"/><text x=\"324\" y=\"58\" text-anchor=\"end\">68%</text><text x=\"10\" y=\"82\">They own a cell phone</text><text class=\"s\" x=\"10\" y=\"98\">share of people aged 10 and over</text><rect class=\"d-panel\" x=\"10\" y=\"105\" width=\"320\" height=\"20\" rx=\"4\" stroke-width=\"1\"/><rect class=\"d-gold\" x=\"10\" y=\"105\" width=\"182.4\" height=\"20\" rx=\"4\" stroke-width=\"2\"/><text x=\"324\" y=\"120\" text-anchor=\"end\">57%</text><text x=\"10\" y=\"144\">They use the internet</text><text class=\"s\" x=\"10\" y=\"160\">share of people, last three months</text><rect class=\"d-panel\" x=\"10\" y=\"167\" width=\"320\" height=\"20\" rx=\"4\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"10\" y=\"167\" width=\"102.4\" height=\"20\" rx=\"4\" stroke-width=\"2\"/><text x=\"324\" y=\"182\" text-anchor=\"end\">32%</text><text class=\"s\" x=\"10\" y=\"224\">Source: ITU, Facts and Figures 2026.</text><text class=\"s\" x=\"10\" y=\"242\">The middle bar leaves out children under 10,</text><text class=\"s\" x=\"10\" y=\"258\">so the steps are close, but not exact.</text></svg>",
       alt:"Three bars for low-income countries in 2026. A 4G signal reaches 68% of people. 57% of people aged 10 and over own a cell phone. 32% use the internet. Source: ITU, Facts and Figures 2026.",
       cap:"At every step, people drop out. A coverage map shows only the first bar."
      },
      "A newspaper could print any of these three numbers and call it “access.” When you see that word, ask which step it means."
     ]
    },
    {
     h:"One average, very different places",
     body:[
      "“Three in four people are online” is true for the world. It is true for very few places. An average mixes them together.",
      {
       table:[
        ["Group (2026)", "People online"],
        ["High-income countries", "93%"],
        ["Europe, the Americas, and the CIS (several former Soviet countries)", "87–93%"],
        ["Asia-Pacific", "80%"],
        ["Arab States", "74%"],
        ["Africa", "42%"],
        ["Low-income countries", "32%"],
        ["Cities, worldwide", "82%"],
        ["Rural areas, worldwide", "63%"]
       ]
      },
      "Even one region has very different places inside it. In low-income countries, 41% of city people were online and 17% of rural people. So “Africa: 42%” can’t tell you about a student in a capital city or a farmer far from one.",
      "The direction matters too. In the least developed countries (a UN list), the number of users grew by about 8.7% in one year, much faster than in the world as a whole. The gap is large, and it is getting smaller."
     ]
    },
    {
     h:"Measured, or estimated?",
     body:[
      "Does anyone really ask 8 billion people? No. The best source is a **household survey**: trained interviewers ask a sample of families. Surveys are expensive, and many countries do them rarely.",
      "The ITU says so openly in its report. Only 48% of economies had sent it data on internet use. For the others, and for the newest year, it calculates a [[modeled-estimate|modeled estimate]] from older surveys and similar countries.",
      "This has two effects that surprise many readers.",
      {
       list:[
        "**The past can change.** In 2025, the ITU reported about 6 billion users. In its 2026 report, the figure for 2025 is 6.1 billion. New data arrived, and the old estimate was corrected.",
        "**A definition can move the number.** In 2026, the report started using a new UN way of deciding what is a city. Many towns that were “rural” became “urban.” If you compare rural figures from two different editions, part of the change comes only from the new definition."
       ]
      },
      {key:"An estimate isn’t a guess. It has a method, and an honest report tells you what the method can’t see."}
     ]
    },
    {
     h:"Five questions for any number",
     body:[
      {
       table:[
        ["Question", "Why it helps"],
        ["1. Who published it, and why?", "A trade group, a charity and a UN agency choose different questions"],
        ["2. What counts as a “yes”?", "Once in three months, or every day? Any device, or a phone?"],
        ["3. A share of whom?", "Everyone, adults, households, or people with a phone?"],
        ["4. Measured or estimated? For which year?", "The newest year is often an estimate"],
        ["5. Compared with what?", "The same report, or an older one with another definition?"]
       ]
      },
      "A publisher’s interest isn’t proof of a false number. Phone companies would like more customers, and their association also pays for large surveys in many countries. Question 1 tells you which question they were likely to ask."
     ]
    },
    {
     h:"Your turn 1: read a headline",
     body:[
      {h:"Your turn 1"},
      "Imagine this headline in a newspaper: **“Internet access in our country jumps from 50% to 90%.”** The article gives two facts. In 2024, a survey asked adults: “Have you used the internet in the last three months?” In 2026, the ministry reported: “90% of people have a 4G signal at home.”",
      "Which of the five questions finds the problem? Write one sentence that the newspaper could print instead."
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      "Questions 2 and 5 find it. The first figure counts people who **used** the internet. The second counts people who **could** get a signal. They are different steps, so the difference between them isn’t a jump.",
      {ex:"“A 4G signal now reaches 90% of people. In 2024, half of adults said they used the internet. There is no new survey yet.”", label:"Model answer"},
      "The better sentence is less exciting, but it is one you can use. It also shows what is missing: a new survey."
     ]
    },
    {
     h:"Your turn 2: turn a share into people",
     body:[
      {h:"Your turn 2"},
      "Imagine two countries. In **Country A**, 95% of 200 million people are online. In **Country B**, 40% of 10 million people are online.",
      {
       ol:["How many people are offline in each country?", "Which country has the bigger gap? Give two honest answers."]
      }
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {ex:"Country A: 5% of 200 million = 10 million people offline\nCountry B: 60% of 10 million = 6 million people offline", label:"Check Your turn 2", mono:true},
      "By **number**, Country A has more people offline. By **share**, Country B has the far bigger gap: 60% against 5%. A phone company looking for customers may care about the first answer. A minister in Country B cares about the second. Good reports give both."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**In the news:** “X billion people offline” appears every November, when the ITU publishes. Look for the definition near the end.",
        "**On a coverage map:** the color shows where a signal should reach. It says nothing about price, phones or skills.",
        "**At work:** “All our customers are online” is often a guess. Ask how they contacted you last month.",
        "**In a school or town plan:** ask whether “access” means a cable to the building or a child who can do homework."
       ]
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["If two reports differ, one is wrong", "They may have different definitions. Compare those first"],
        ["“Online” means a good connection at home", "It can mean one visit in three months, on a borrowed phone"],
        ["People are offline because there is no signal", "For most of them, there is one. Other things stop them"],
        ["Official figures are exact counts", "Many are estimates, and they are corrected later"]
       ]
      },
      "One phrase tries to describe more than a yes or no: **[[tas-meaningful-connectivity|meaningful connectivity]]**. It asks if people can go online when they need to, safely, at a price they can pay, and well enough to do something useful ({{tas-meaningful-connectivity|more here}}). For the basic idea of unequal access, see [[digital-divide]]."
     ]
    },
    {
     h:"Key terms",
     body:[
      {
       terms:["tas-usage-gap", "tas-meaningful-connectivity", "modeled-estimate", "digital-divide"]
      }
     ]
    }
   ],
   try:[
    {
     id:"t7u8-l1-x1",
     after:1,
     type:"mcq",
     q:"In September, a farmer’s daughter shows him one online weather video on her phone. In October, a survey that uses the ITU’s definition asks about him. Does he count as an internet user?",
     options:[
      {t:"No, because the phone isn’t his", why:"The ITU counts any device, even one that you borrow."},
      {t:"No, because one video isn’t enough", why:"The ITU doesn’t set a lowest amount of use, so one video is enough."},
      {t:"Yes, because he used it in the last three months", ok:true, why:"He watched the video in September, so it’s within the last three months. The place and the owner of the phone don’t matter."},
      {t:"Yes, but only if he searched for the video himself", why:"The question only asks if he used the internet. It doesn’t test what he can do alone."}
     ]
    },
    {
     id:"t7u8-l1-x2",
     after:2,
     type:"match",
     q:"Match each figure with the step it measures.",
     pairs:[
      ["“4G reaches 94% of the world”", "A signal", "4G coverage tells you where there’s a signal, but not who uses it."],
      ["“84% of people aged 10 and over own a cell phone”", "A device", "These people own a phone, but they may not go online with it."],
      ["“76% of people are online”", "Use", "These people went online in the last three months."],
      ["“Three in five can do basic tasks in all five skill areas”", "Skills", "This figure is about what people can do once they’re online."]
     ]
    },
    {
     id:"t7u8-l1-x3",
     after:3,
     type:"number",
     q:"In 2026, about 32% of people in low-income countries were online. Imagine a low-income country with 25 million people that matches this average. How many million people are **offline**?",
     answer:17,
     tol:0.05,
     unit:"million people",
     why:"100 − 32 = 68% are offline. 68% of 25 million is 0.68 × 25 = **17 million**.",
     wrongs:[
      {v:8, tol:0, why:"You found the people who are **online**: 32% of 25 million. The question asks for the others."},
      {v:32, tol:0, why:"This is the percentage of people online. To get a number of people, multiply a share by the population."}
     ],
     hint2:"First find the share who are offline."
    },
    {
     id:"t7u8-l1-x4",
     after:5,
     type:"spot",
     q:"Practice text: a short news report. Tap the parts that need a question before you repeat them.",
     ask:"needs a question",
     parts:[
      {t:"“A UN agency published new figures on Tuesday.", flag:false, why:"The text says who published the figures and when, so you can check them."},
      " ",
      {t:"Access has grown strongly.", flag:true, why:"“Access” could mean a signal, a phone or use. You can’t tell which step has grown."},
      " ",
      {t:"In 2026, 63% of rural people were online, according to the agency.", flag:false, why:"The sentence gives the year, the group and the source."},
      " ",
      {t:"This is higher than the figure for rural areas in an older report,", flag:true, why:"The two reports may use different definitions of “rural.” It’s safer to compare numbers from the same report."},
      " ",
      {t:"and the agency says that its newest figures are estimates.", flag:false, why:"The agency is careful here. It tells you how sure it is about its figures."},
      " ",
      {t:"Everyone will be online by 2030.”", flag:true, why:"This is a prediction, and the text gives no source and no reason for it."}
     ]
    },
    {
     id:"t7u8-l1-x5",
     after:4,
     type:"sort",
     q:"Is each statement a reason to be **careful** with a number, or a reason to **throw it away**?",
     buckets:["Be careful", "Throw it away"],
     items:[
      {t:"The newest year is an estimate, and the report explains the method", b:0, why:"It’s normal that the newest figure is an estimate. Say “an estimated…” when you repeat it."},
      {t:"The report corrected last year’s figure", b:0, why:"It’s a good sign when a report corrects itself. Take both years from the newest edition."},
      {t:"A phone companies’ group paid for the survey", b:0, why:"The money alone doesn’t make the number wrong. Look at the method and at the question that was asked."},
      {t:"Nobody can say where the number comes from", b:1, why:"If you don’t know the source, you can’t check anything about the number."},
      {t:"The chart mixes “has a signal” and “uses the internet” in one line", b:1, why:"Having a signal and using the internet are two different things. A line that mixes them doesn’t mean anything."}
     ]
    },
    {
     id:"t7u8-l1-x6",
     after:3,
     type:"mcq",
     q:"“Africa is 42% online, so four in ten people in any African town use the internet.” What is wrong?",
     options:[
      {t:"It uses an average for a huge region as if it described one town", ok:true, why:"The number depends a lot on the place and on income. In low-income countries, 41% of people in cities were online, but only 17% in rural areas."},
      {t:"The ITU doesn’t publish any figures about Africa’s regions or countries", why:"The ITU does publish these figures. The mistake is in how the speaker uses the number."},
      {t:"The figure must be wrong, because it’s much lower than in Europe", why:"A figure can be low and still be right. Look at the method to find out."},
      {t:"Four in ten isn’t the same as 42%, so the calculation is false", why:"You can round 42% to four in ten. The mistake is somewhere else."}
     ]
    },
    {
     id:"t7u8-l1-x7",
     after:9,
     type:"explain",
     q:"A friend says, “One report says 2 billion people are offline and another says 3 billion. These people just make up numbers.” Answer kindly and clearly.",
     size:"3–5 sentences",
     model:"I can see why that looks strange. The two reports asked different questions. The UN agency counts anyone who used the internet in the last three months, on any device. The phone companies’ group counts people who use it on a cell phone, so someone who only uses a computer at school is missing. If you want the total, use the first number. If you want to know who has a signal but doesn’t use it on a phone, the second one helps more.",
     points:[
      "Says that the definitions are different",
      "Gives an example of a person who is counted in one figure only",
      "Says when each number is useful",
      "Doesn’t make fun of the friend"
     ]
    }
   ],
   apply:{
    intro:"Find one number about people and technology in the news, in a report or on a poster. No number near you? Use this one: “Imagine a leaflet that says: 9 out of 10 families in our town are connected.”",
    tasks:[
     {
      t:"Ask the five questions",
      how:[
       "Copy the number and the sentence around it.",
       "Answer the five questions. Write “not given” where the text doesn’t say.",
       "Rewrite the sentence so that a careful reader could trust it."
      ],
      write:"The sentence… Who published it… What counts as a yes… A share of whom… Measured or estimated… Compared with what… My better sentence…"
     }
    ],
    proof:"Five short answers and one better sentence."
   },
   read:[
    {book:"ituff26", where:"“Internet use” and “Internet use in urban and rural areas”", note:"The figures in this lesson. Read the page on methods too: it is honest about gaps."},
    {book:"datafem", where:"Chapter 6 “The Numbers Don’t Speak for Themselves”, Section 6.3 “Communicating Context”"}
   ],
   sources:[
    {t:"ITU (November 2026), Measuring digital development: Facts and Figures 2026", url:"https://www.itu.int/itu-d/reports/statistics/wp-content/uploads/sites/5/2026/11/ITUFactsAndFigures2026.pdf"},
    {t:"GSMA (September 2026), The State of Mobile Internet Connectivity 2026", url:"https://www.gsma.com/somic/wp-content/uploads/2026/09/The-State-of-Mobile-Internet-Connectivity-2026.pdf"},
    {t:"UN Statistics Division, metadata for SDG indicator 17.8.1: proportion of individuals using the Internet", url:"https://unstats.un.org/sdgs/metadata/files/Metadata-17-08-01.pdf"}
   ]
  },
  {
   id:"t7u8-l2",
   title:"What technology has made possible",
   minutes:55,
   hook:{
    q:"In Kenya, people with a mobile money agent nearby became less likely to be very poor. What do researchers need before they can say, “Mobile money did this”?",
    options:["More people in the survey", "A good comparison group", "A statement from the phone company", "A photo of an agent’s shop"],
    answer:1,
    reveal:"**A good comparison group.** Poverty may have fallen anyway. A shop may also open where life is already getting better. The question “compared with what?” separates a nice story from evidence. In this lesson you use it on phones, money, captions and cables."
   },
   goals:[
    "Name four benefits of technology that researchers have measured",
    "Explain why “before and after” isn’t enough",
    "Calculate an effect with a comparison group",
    "Report a benefit with its limits"
   ],
   learn:[
    {
     h:"The same coast, two storms",
     body:[
      {lead:"In November 1970, a cyclone hit the coast of what is now Bangladesh. Between 300,000 and 500,000 people died, by most estimates."},
      "In 2007, Cyclone Sidr hit the same coast. It was also a very strong storm. About 4,000 people died. That is still a terrible number, and it is about a hundred times smaller.",
      "What happened between the two? Forecasts improved. Radio, and later cell phones, carried warnings. But a warning on a screen doesn’t make anyone move by itself. Bangladesh also trained tens of thousands of volunteers who go from door to door, and it built shelters. (The Social Science Primers tell the full story of this [[early-warning-system]].)",
      "So what did technology make possible here? The fairest answer is: a lot, **as one part of a system**. This lesson looks at good news about technology, and at how we know that it’s true."
     ]
    },
    {
     h:"Compared with what?",
     body:[
      "Suppose a town gets fast internet in 2024. By 2026, 300 more people have jobs. Did the internet create 300 jobs? You can’t tell yet. Perhaps jobs grew everywhere in those two years.",
      "Researchers look for a similar place **without** the new technology. Then they compare the two changes. The method is called [[difference-in-differences]], and the calculation is short.",
      {
       fig:"<svg viewBox=\"0 0 340 268\"><defs><marker id=\"t7u8l2-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-sage\" x=\"10\" y=\"8\" width=\"155\" height=\"60\" rx=\"8\" stroke-width=\"2\"/><text x=\"87.5\" y=\"26.5\" text-anchor=\"middle\">Town with it</text><text class=\"s\" x=\"87.5\" y=\"42.5\" text-anchor=\"middle\">jobs: 1,000 → 1,300</text><text class=\"s\" x=\"87.5\" y=\"58.5\" text-anchor=\"middle\">change: +300</text><rect class=\"d-gold\" x=\"175\" y=\"8\" width=\"155\" height=\"60\" rx=\"8\" stroke-width=\"2\"/><text x=\"252.5\" y=\"26.5\" text-anchor=\"middle\">Similar town</text><text class=\"s\" x=\"252.5\" y=\"42.5\" text-anchor=\"middle\">jobs: 1,000 → 1,200</text><text class=\"s\" x=\"252.5\" y=\"58.5\" text-anchor=\"middle\">change: +200</text><path class=\"d-ink\" d=\"M87 70V104\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l2-a)\"/><path class=\"d-ink\" d=\"M252 70V104\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l2-a)\"/><rect class=\"d-lup\" x=\"40\" y=\"108\" width=\"260\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"127.5\" text-anchor=\"middle\">300 − 200 = 100 jobs</text><text class=\"s\" x=\"170\" y=\"143.5\" text-anchor=\"middle\">the change that needs explaining</text><path class=\"d-ink\" d=\"M170 156V182\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l2-a)\"/><rect class=\"d-rose\" x=\"40\" y=\"186\" width=\"260\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"205.5\" text-anchor=\"middle\">Then ask: were the towns</text><text class=\"s\" x=\"170\" y=\"221.5\" text-anchor=\"middle\">really alike before the change?</text><text class=\"s\" x=\"170\" y=\"256\" text-anchor=\"middle\">Practice numbers</text></svg>",
       alt:"Practice numbers. A town with fast internet goes from 1,000 to 1,300 jobs, a change of plus 300. A similar town without it goes from 1,000 to 1,200, a change of plus 200. 300 minus 200 is 100 jobs, the change that needs explaining. Then ask if the towns were really alike before.",
       cap:"Two changes, one difference. The answer is 100 jobs, not 300."
      },
      "Sometimes researchers can do better and choose **by chance** who gets the technology first. This is a [[randomised-controlled-trial|randomized trial]]. Chance makes the groups alike, so a later difference is easier to trust. You’ll meet two of these in lessons 5 and 8."
     ]
    },
    {
     h:"Four benefits that people have measured",
     body:[
      {
       table:[
        ["What", "What the study found", "How it compared"],
        [
         "**Mobile money in Kenya** (*Science*, 2016)",
         "Access to agents lifted about 2% of Kenyan households out of poverty, by the authors’ estimate",
         "Families near many new agents, and families near few"
        ],
        [
         "**Phones and fish markets in Kerala, India** (2007)",
         "When phones arrived, prices in different markets became more alike, and less fish was thrown away",
         "Parts of the coast that got a signal earlier or later"
        ],
        [
         "**Fast internet in Africa** (2019)",
         "When undersea cables arrived, employment rose in places that were linked to them",
         "Places on the land network, and places off it"
        ],
        [
         "**Captions on video** (2015)",
         "A review of more than 100 studies found better understanding, attention and memory",
         "People who watched with captions, and people who watched without"
        ]
       ]
      },
      "Notice how ordinary these things are. A text message, a phone call, a cable, words on a screen. The benefits came when people used them for something they already needed: sending money home, choosing a market, finding work, following a film."
     ]
    },
    {
     h:"Captions: made for some, useful to many",
     body:[
      "[[closed-captions|Captions]] were developed so that deaf people could follow television and film. Today they appear on phones in trains, in noisy bars and in quiet bedrooms.",
      "The review from 2015 collected studies of many different groups: deaf and hard-of-hearing viewers, children learning to read, adults learning a language, and university students. The title of the paper gives its answer: “Video captions benefit everyone.”",
      "One limit is easy to forget. A result about good captions doesn’t automatically cover bad ones. Automatic captions make mistakes, above all with names, accents and special words. A wrong caption can be worse than none for a person who can’t hear the original."
     ]
    },
    {
     h:"When researchers disagree",
     body:[
      "A famous result deserves hard questions. The study of mobile money in Kenya got them. Here are both sides, as strongly as each would put it.",
      {
       table:[
        ["The authors of the study argue", "Their critics argue"],
        ["We followed many families for years while agents spread. Families who got more agents nearby did better", "The study leaves out important things, such as debts and businesses that closed"],
        [
         "Many women moved from farming to small businesses, which explains how poverty fell",
         "Many small businesses fail or take customers from each other, so one woman’s gain can be another’s loss"
        ],
        [
         "Cheaper, safer transfers let families help each other after an illness or a bad harvest",
         "A private company earns fees from poor people, and some users fall into debt with phone loans"
        ]
       ]
      },
      "The critics’ article came out in 2019. They doubt more than the size of the effect: they question whether the study can show lasting progress against poverty at all. What could settle more of it? Figures on debts, on businesses that closed, and on where the fees go.",
      "The Kerala study was questioned too. In 2013, two researchers published their own work with fishing communities there. They argued that boats, debts and local markets decide who can use a phone to get a better price. One result from one stretch of coast doesn’t describe every fisher.",
      {key:"A benefit can be real, uncertain in size, and different for different people. All three can be true at the same time."}
     ]
    },
    {
     h:"Your turn 1: find the effect",
     body:[
      {h:"Your turn 1"},
      "Imagine two districts. In the first, clinics start to send text messages that remind parents about vaccinations. In the second, nothing changes.",
      {
       table:[
        ["", "Before", "After"],
        ["District with messages", "70% of children vaccinated", "82%"],
        ["Similar district without", "71% of children vaccinated", "76%"]
       ]
      },
      {
       ol:[
        "What is the change in each district, in [[percentage-point|percentage points]]?",
        "How large is the effect of the messages, if the districts are alike?",
        "Name one thing that could make the answer wrong."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {ex:"With messages:    82 − 70 = 12 points\nWithout messages: 76 − 71 = 5 points\nDifference:       12 − 5 = 7 points", label:"Check Your turn 1", mono:true},
      "About 7 points may come from the messages. The other 5 would probably have happened anyway.",
      "What could make it wrong? Perhaps the first district also got a new clinic, or a disease scare on local radio. Any event that happened in only one district can hide inside the 7."
     ]
    },
    {
     h:"Say it fairly",
     body:[
      "A good sentence about a benefit has four parts: **what** improved, **for whom**, **by how much compared with what**, and **one limit**.",
      {ex:"Too strong: “Mobile phones end poverty.”\n\nFair: “In Kenya, one large study estimates that access to mobile money agents lifted about 2% of households out of poverty. Other researchers dispute this, because of debts and failed businesses.”", label:"Example"},
      "The fair sentence is longer. It is also harder to attack, which is useful when you want someone to act on it."
     ]
    },
    {
     h:"Your turn 2: repair a sentence",
     body:[
      {h:"Your turn 2"},
      "Imagine this line in a presentation at work: **“Studies prove that captions make everyone understand videos.”** Rewrite it with the four parts. Use only what this lesson told you."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {ex:"“A 2015 review of more than 100 studies found that viewers, from children to university students, understood and remembered videos better with captions than without. Captions with many mistakes may not help in the same way.”", label:"Model answer"},
      "Your version may be shorter. Check for a comparison (“than without”) and a limit. “Prove” and “everyone” should be gone."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**On your phone:** an emergency alert, such as a flood warning, is the end of a chain of sensors, forecasters and rules.",
        "**In a company report:** “After we introduced the app, sales rose 10%.” Ask what sales did in shops without the app.",
        "**In a donation request:** good charities say what they compared, or say that they don’t know yet.",
        "**On video sites:** you can often turn captions on. If you post videos, check the automatic ones before you publish."
       ]
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["It got better after the technology came, so the technology did it", "Other things changed too. Look for a comparison"],
        ["If experts disagree, nobody knows anything", "They often agree on the direction and argue about the size"],
        ["Only new, advanced technology helps poor people", "Several of the best-measured gains come from calls, texts and cheap transfers"],
        ["Tools for disabled people help only disabled people", "Captions show how one group’s need can help many"]
       ]
      }
     ]
    },
    {
     h:"Key terms",
     body:[
      {
       terms:["difference-in-differences", "randomised-controlled-trial", "control-group", "early-warning-system"]
      }
     ]
    }
   ],
   try:[
    {
     id:"t7u8-l2-x1",
     after:0,
     type:"mcq",
     q:"Which sentence describes the change in cyclone deaths in Bangladesh most fairly?",
     options:[
      {t:"Better forecasts saved the coast, and the volunteers played a small part", why:"A forecast only helps if it reaches people and they can go somewhere safe. The volunteers played a large part in this."},
      {t:"Forecasts, volunteers and shelters worked together", ok:true, why:"The forecasts were one part of a system. People also needed volunteers to warn them and shelters to go to."},
      {t:"The storm in 2007 was weak, so fewer people were in danger", why:"The storm in 2007, Sidr, was also very strong."},
      {t:"Cell phones replaced the volunteers, who were no longer needed", why:"Volunteers still go from door to door, because many people don’t see a message in time."}
     ]
    },
    {
     id:"t7u8-l2-x2",
     after:1,
     type:"number",
     q:"Imagine two villages. After a solar lamp program, children in Village A study 50 minutes a night, up from 30. In similar Village B, with no program, they study 38 minutes, up from 32. How many extra minutes may come from the lamps?",
     answer:14,
     tol:0,
     unit:"minutes",
     why:"Village A gained 50 − 30 = 20 minutes, and Village B gained 38 − 32 = 6. The lamps may explain the difference: 20 − 6 = **14 minutes**.",
     wrongs:[
      {v:20, tol:0, why:"You found the whole change in Village A. But Village B gained 6 minutes without lamps, so part of the 20 would probably have happened anyway."},
      {v:12, tol:0, why:"You calculated 50 − 38, which only compares the villages at the end. They didn’t start at the same point."}
     ],
     hint2:"Find the change in each village first."
    },
    {
     id:"t7u8-l2-x3",
     after:2,
     type:"match",
     q:"Match each technology with what was measured.",
     pairs:[
      ["Mobile money in Kenya", "Households in poverty", "The authors compared families who lived near many agents with families who lived near only a few."],
      ["Phones on the Kerala coast", "Fish prices and waste", "The researchers saw that prices in different markets moved closer together."],
      ["Undersea cables to Africa", "Employment", "The study compared places that were connected to the land network with places that weren’t."],
      ["Captions on video", "Understanding and memory", "Many studies compared people who watched with captions and people who watched without them."]
     ]
    },
    {
     id:"t7u8-l2-x4",
     after:4,
     type:"sort",
     q:"A well-known study found that mobile money reduced poverty in Kenya. Who would say this, the **authors** of the study or their **critics**?",
     buckets:["The authors", "The critics"],
     items:[
      {t:"“We followed families for years while agents spread.”", b:0, why:"The authors followed many families over a long time, and this is the main strength of their study."},
      {t:"“Many women changed their work to small businesses.”", b:0, why:"The authors use this change to explain why poverty fell."},
      {t:"“A shop that opens may take customers from the shop next door.”", b:1, why:"The critics say that when one person gains, another may lose."},
      {t:"“The company’s fees come from people who have very little.”", b:1, why:"The critics want to know who earns money from the service."},
      {t:"“When someone is ill, relatives can send money quickly and cheaply.”", b:0, why:"The authors say that families can share risks more easily with mobile money. This is part of their explanation."}
     ]
    },
    {
     id:"t7u8-l2-x5",
     after:7,
     type:"spot",
     q:"Practice text: a company describes its farming app. Tap the claims that need a comparison before you believe them.",
     ask:"needs a comparison",
     parts:[
      {t:"Our app gives farmers daily market prices.", flag:false, why:"This sentence only says what the app does. You can open the app and check it."},
      " ",
      {t:"Farmers who use it earn 30% more than farmers who don’t.", flag:true, why:"Farmers who choose the app may already have bigger farms. You need to know if the two groups were alike before."},
      " ",
      {t:"It has been downloaded 40,000 times.", flag:false, why:"The company only counts downloads here. It doesn’t claim that the app helped."},
      " ",
      {t:"Since we started, prices for farmers have risen by a tenth.", flag:true, why:"Prices may have risen for all farmers, including those without the app."},
      " ",
      {t:"Prices come from the city’s official market list.", flag:false, why:"The company names its source, so you can check the prices."}
     ]
    },
    {
     id:"t7u8-l2-x6",
     after:7,
     type:"order",
     q:"A town wants to know if free Wi-Fi in its library helps people find work. Put the steps in a good order.",
     items:[
      {t:"Decide what will be measured, for example people who find a job", why:"Decide this before you start. Later, it’s tempting to choose the number that looks best."},
      {t:"Choose a similar town without the Wi-Fi", why:"Choose the other town before you see any results, so that they can’t influence your choice."},
      {t:"Count in both towns before the Wi-Fi starts", why:"You need a number from before the Wi-Fi, or you can’t calculate a change."},
      {t:"Switch on the Wi-Fi and wait for some months", why:"During these months, one town has the Wi-Fi and the other doesn’t, so you can compare them later."},
      {t:"Count again in both towns, and compare the changes", why:"If the two towns changed by different amounts, the Wi-Fi may be the reason."}
     ]
    },
    {
     id:"t7u8-l2-x7",
     after:7,
     type:"explain",
     q:"A relative says, “Technology has done nothing for poor people. It only makes the rich richer.” Give a fair answer with one piece of evidence and one limit.",
     size:"3–5 sentences",
     model:"I understand the worry, because the money often goes to big companies. But there are measured benefits too. In Kenya, one large study estimated that mobile money agents helped about 2% of households leave poverty, partly because families could send each other help quickly. Other researchers dispute that estimate, and they point to debts and to the company’s fees. So I would say there is good evidence of a benefit, and a real debate about its size.",
     points:["Takes the relative’s worry seriously", "Gives one measured benefit, with a place", "Names one limit or disagreement", "Avoids “always,” “never” and “proves”"]
    }
   ],
   apply:{
    intro:"Choose one technology that you believe has helped people: in your family, at work, in your town or in the news. You can also use captions.",
    tasks:[
     {
      t:"Write a fair claim",
      how:[
       "Write what improved, and for whom.",
       "Write what you would compare it with.",
       "Name one other thing that could explain the change.",
       "Put it together in one or two fair sentences."
      ],
      write:"What improved… For whom… Compared with… Another explanation… My fair claim…"
     }
    ],
    proof:"One or two sentences with a comparison and a limit."
   },
   read:[
    {book:"wdr2020", where:"Chapter 6, Section 6.1 “Declining trade costs”", note:"How the internet and cheaper communication changed trade, including studies from Africa."},
    {book:"soc", where:"Section 8.3 “Global Implications of Media and Technology”"}
   ],
   sources:[
    {t:"Haque, U. et al. (2012), Reduced death rates from cyclones in Bangladesh: what more needs to be done?, Bulletin of the World Health Organization 90(2)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3302549"},
    {t:"Suri, T. and Jack, W. (2016), The long-run poverty and gender impacts of mobile money, Science 354", url:"https://ui.adsabs.harvard.edu/abs/2016Sci...354.1288S"},
    {t:"Bateman, M., Duvendack, M. and Loubere, N. (2019), Is fin-tech the new panacea for poverty alleviation and local development? Contesting Suri and Jack’s M-Pesa findings, Review of African Political Economy 46(161)", url:"https://ideas.repec.org/a/taf/revape/v46y2019i161p480-495.html"},
    {t:"Jensen, R. (2007), The Digital Provide: Information (technology), market performance, and welfare in the South Indian fisheries sector, Quarterly Journal of Economics 122(3)", url:"https://ideas.repec.org//a/oup/qjecon/v122y2007i3p879-924..html"},
    {t:"Srinivasan, J. and Burrell, J. (2013), Revisiting the fishers of Kerala, India", url:"https://www.ischool.berkeley.edu/research/publications/2013/revisiting-fishers-kerala-india"},
    {t:"Hjort, J. and Poulsen, J. (2019), The Arrival of Fast Internet and Employment in Africa, American Economic Review", url:"https://www.aeaweb.org/doi/10.1257/aer.20161385"},
    {t:"Gernsbacher, M. A. (2015), Video captions benefit everyone", url:"https://successforkidswithhearingloss.com/wp-content/uploads/2020/04/Video-Captions-Benefit-Everyone_2015.pdf"}
   ]
  },
  {
   id:"t7u8-l3",
   title:"Price, skills, language and design",
   minutes:55,
   hook:{
    q:"A UN target says that basic internet should cost less than 2% of average monthly income. In 2026, how many of the 202 economies with data met it for mobile internet?",
    options:["38", "88", "138", "198"],
    answer:2,
    reveal:"**138 of 202**, eight more than the year before. That is real progress. It also leaves 64 places above the line, and the target hides something: it uses the **average** income. This lesson looks at four barriers that stop people who already have a signal: price, skills, language and design."
   },
   goals:[
    "Calculate whether an internet plan is affordable for one person",
    "Name four barriers between a signal and real use",
    "Find the barrier that matters most in a situation",
    "Change a message or service so that more people can use it"
   ],
   learn:[
    {
     h:"The same plan, a much bigger share of income",
     body:[
      {lead:"Every year, the ITU collects the price of a simple mobile plan with 5 gigabytes of data in about 200 economies."},
      "It doesn’t only compare the prices. It asks what part of an average month’s income each plan takes. In 2026, the middle value was 1.2%. For many readers, that is a small cost on a bill.",
      "In low-income countries, the plan took about **twenty times** as large a part of income as in high-income countries. The plan there isn’t twenty times better. Prices are often lower, and incomes are lower still.",
      "So “How much does it cost?” is only half of a question. The other half is “Out of how much?”"
     ]
    },
    {
     h:"The 2% line, and what it hides",
     body:[
      "A UN commission on broadband, with members from governments, companies and agencies, set a goal. The **[[tas-affordability-target|affordability target]]** says that a basic plan should cost less than 2% of average monthly income per person. (The income figure is [[gni-per-capita]].)",
      {ex:"Share of income = price of the plan ÷ monthly income × 100\n\nPlan: 4 a month. Average income: 200 a month.\n4 ÷ 200 × 100 = 2%   → on the line\n\nThe same plan for a family member with 50 a month:\n4 ÷ 50 × 100 = 8%    → far above it", label:"Example: practice numbers", mono:true},
      "The country in this example meets the target. The second person still pays four times the limit. An average can meet a target while many people can’t.",
      "Data is also only part of the price. The GSMA asks people in many countries why they don’t use mobile internet. The cost of the **phone** comes near the top of the list. A phone is paid for all at once, and data can be bought in small amounts."
     ]
    },
    {
     h:"Four doors in a row",
     body:[
      "Price is the first barrier people think of. There are at least three more, and they work like doors in a corridor. If one is closed, it doesn’t help that the others are open.",
      {
       fig:"<svg viewBox=\"0 0 340 352\"><defs><marker id=\"t7u8l3-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-sage\" x=\"80\" y=\"6\" width=\"180\" height=\"36\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"28.5\" text-anchor=\"middle\">A signal is there</text><path class=\"d-ink\" d=\"M170 44V60\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l3-a)\"/><rect class=\"d-gold\" x=\"20\" y=\"64\" width=\"300\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"85.5\" text-anchor=\"middle\">1 Price</text><text class=\"s\" x=\"170\" y=\"101.5\" text-anchor=\"middle\">Can I pay for a phone and data?</text><path class=\"d-ink\" d=\"M170 116V130\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l3-a)\"/><rect class=\"d-gold\" x=\"20\" y=\"134\" width=\"300\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"155.5\" text-anchor=\"middle\">2 Skills</text><text class=\"s\" x=\"170\" y=\"171.5\" text-anchor=\"middle\">Can I do what I need, safely?</text><path class=\"d-ink\" d=\"M170 186V200\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l3-a)\"/><rect class=\"d-gold\" x=\"20\" y=\"204\" width=\"300\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"225.5\" text-anchor=\"middle\">3 Language</text><text class=\"s\" x=\"170\" y=\"241.5\" text-anchor=\"middle\">Is it in words I understand?</text><path class=\"d-ink\" d=\"M170 256V270\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l3-a)\"/><rect class=\"d-gold\" x=\"20\" y=\"274\" width=\"300\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"295.5\" text-anchor=\"middle\">4 Design</text><text class=\"s\" x=\"170\" y=\"311.5\" text-anchor=\"middle\">Does it work on my phone, for me?</text><text x=\"170\" y=\"344\" text-anchor=\"middle\">Then: useful, everyday use</text></svg>",
       alt:"Four doors in a row after a signal. 1, price: can I pay for a phone and data? 2, skills: can I do what I need, safely? 3, language: is it in words I understand? 4, design: does it work on my phone, for me? After all four comes useful, everyday use.",
       cap:"One closed door is enough to stop someone. Different people stop at different doors."
      },
      "This is why one big solution often disappoints. Cheaper data does little for a person who can’t read the menu. A reading class does little for a person whose phone broke."
     ]
    },
    {
     h:"Skills: more than tapping",
     body:[
      "The ITU also asks what internet users can do, in five areas: finding information, communicating, making things, staying safe and solving problems. Only a small group of countries can answer.",
      "In 22 countries with complete data, people do well at communicating. Sending messages is the easy part. But the share of users with at least basic skills in **all five** areas runs from 1% in one country to 79% in another. The middle value is 60%.",
      "So many people who count as “online” can send a photo to a sister, and get stuck when a form asks them to upload one. Those are different skills, and only the first is practiced every day."
     ]
    },
    {
     h:"Language: whose words are online?",
     body:[
      "People speak about 7,000 languages. A small number of them fill most of the web. W3Techs, a company that surveys websites, found English on about half of them (49%) in December 2026.",
      "Handle that number with your five questions from lesson 1. It counts **websites**, not videos, voice messages or chats. Another project, OBDILCI, tries to count content in a different way and gets a much smaller share for English. Both agree on the main point: most languages have very little.",
      {
       table:[
        ["If your language is…", "What often works", "What often doesn’t"],
        ["Used by many people and many companies", "Search, maps, voice typing, translation", "Little is missing"],
        ["Used by millions, but by few software makers", "Chat, video, some keyboards", "Spelling help, voice typing, official forms"],
        ["Mostly spoken, and rarely written", "Voice messages, video", "Almost everything that starts with typing"]
       ]
      },
      "Speakers aren’t only waiting. Volunteers add their languages to keyboards, encyclopedias and free voice collections. Voice messages also let people use a language that they never learned to write."
     ]
    },
    {
     h:"Your turn 1: which door is closed?",
     body:[
      {h:"Your turn 1"},
      "Imagine three people. Each has a good signal. Name the door that stops each one, and one thing that could help.",
      {
       ol:[
        "A market seller has a smartphone. She turns data off for most of the month, because it runs out.",
        "A retired driver has a new phone and unlimited data. He can call his son, and he is afraid to touch his bank’s app.",
        "A young woman reads well in her own language. The clinic’s booking page exists only in the capital’s language."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Person", "Door", "One thing that could help"],
        ["Market seller", "Price", "Pages that use little data, or free access to a few public services"],
        ["Retired driver", "Skills, with a good dose of caution", "Someone patient who practices with him, using a small amount of money"],
        ["Young woman", "Language", "The booking page in her language, or a phone line with a person who speaks it"]
       ]
      },
      "Did you want to give the driver a cheaper plan? It’s a common reflex: we offer the help we already have. Ask first, and then choose."
     ]
    },
    {
     h:"Design: the door that others can open",
     body:[
      "The first three doors take time and money. The fourth is often in the hands of whoever makes the page, the form or the message. That may be you.",
      {
       table:[
        ["Choice", "Who gets left out", "Easy change"],
        ["A 12-megabyte PDF with photos", "People who pay for each megabyte", "A short page of text with the same facts"],
        ["“Download our app”", "People with old or full phones", "A web page or a text message that does the same"],
        ["A form that forgets everything after 10 minutes", "Slow readers, and people with weak signals", "Save as you go"],
        ["Long official sentences", "Second-language readers, tired readers, most readers", "Short words, with the action first"]
       ]
      },
      "None of these changes needs a new invention. Each one needs someone to ask, “Who can’t use this?”"
     ]
    },
    {
     h:"Your turn 2: fix the message",
     body:[
      {h:"Your turn 2"},
      "Imagine that a clinic sends this text message to all patients:",
      {ex:"“Dear patients, pursuant to our digitalization strategy, appointments are henceforth exclusively bookable via our application, available in the usual app stores. Detailed instructions: see attached brochure (PDF, 14 MB).”", label:"Practice text"},
      "Rewrite it for a patient with an old phone, little data and basic English. Use at most 40 words. You may offer one more way to book."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {ex:"“From May 1, please book your clinic visits online: go to our website and tap BOOK. No internet? Call us or come to the front desk, 8 to 4. We will book it for you.”", label:"Model answer"},
      "The new message has the date, the action and a way without internet. The brochure is gone, and nobody will miss it. For more practice with plain messages, see the Writing Craft track."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**In your phone settings:** a list shows how much data each app used. Compare video with chat.",
        "**On public websites:** look for a language button. Count how many clicks it takes to find it.",
        "**At work:** if a form gets few answers, test it on the oldest phone in the office before you blame the readers.",
        "**In a shop or station:** a sign that says only “Scan the code” assumes a phone, data and a charged battery."
       ]
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["If a country meets the 2% target, everyone can afford the internet", "The target uses average income. Many people earn much less"],
        ["Young people have all the skills", "They use phones a lot. Forms, safety and judging sources still need practice"],
        ["Offline people aren’t interested", "Some aren’t. Many name price, skills or fear first"],
        ["Translation solves the language door", "It helps most in big languages, and it doesn’t help people who can’t read"]
       ]
      }
     ]
    },
    {
     h:"Key terms",
     body:[
      {
       terms:["tas-affordability-target", "gni-per-capita", "tas-meaningful-connectivity", "tas-usage-gap"]
      }
     ]
    }
   ],
   try:[
    {
     id:"t7u8-l3-x1",
     after:1,
     type:"number",
     q:"Imagine a mobile plan that costs 6 a month. A cleaner earns 150 a month. What percentage of the cleaner’s income does the plan take?",
     answer:4,
     tol:0,
     unit:"%",
     why:"6 ÷ 150 × 100 = **4%**. The target is less than 2%, so this plan takes twice as much as that line.",
     wrongs:[
      {v:25, tol:0, why:"You calculated 150 ÷ 6. Turn it around: price ÷ income."},
      {v:0.04, tol:0, why:"You divided correctly. Now multiply by 100 to get a percentage."}
     ],
     hint2:"Divide the price by the income, then multiply by 100."
    },
    {
     id:"t7u8-l3-x2",
     after:1,
     type:"mcq",
     q:"A country’s basic plan costs 1.8% of average monthly income. A newspaper writes, “The internet is now affordable for everyone here.” What is wrong with this?",
     options:[
      {t:"The target is 2%, so the country hasn’t met it yet", why:"1.8% is less than 2%, so the country has met the target."},
      {t:"The price should be compared with other countries, not with income", why:"It’s better to compare the price with income, because this shows how much of their money people have to spend."},
      {t:"The number leaves out fixed connections at home", why:"The number does leave out connections at home, but this isn’t what’s wrong with “for everyone.”"},
      {t:"An average can’t show what people with low incomes pay as a share", ok:true, why:"Imagine someone who earns a quarter of the average. For this person, the plan costs 7.2% of their income, four times the share, and they still need a phone."}
     ]
    },
    {
     id:"t7u8-l3-x3",
     after:2,
     type:"sort",
     q:"What keeps each person out: price, skills, language or design?",
     buckets:["Price", "Skills", "Language", "Design"],
     items:[
      {t:"A student borrows a neighbor’s phone, because a new one costs two months’ pay", b:0, why:"The student can’t pay for a phone. The price is the problem here, even if data is cheap."},
      {t:"A shop owner gets a warning about a password and has no idea what to do", b:1, why:"The shop owner doesn’t know how to react to the warning. Staying safe online is one of the five skill areas."},
      {t:"Bus times exist only in the language of the capital", b:2, why:"The bus times are online, but some passengers can’t read the language they’re written in."},
      {t:"A job form closes when the signal drops, and all answers are lost", b:3, why:"The people who made the form didn’t think of users with a weak signal."},
      {t:"The buttons on a health app are too small for an old phone", b:3, why:"The people who made the app tested it on newer phones with larger screens."}
     ]
    },
    {
     id:"t7u8-l3-x4",
     after:3,
     type:"mcq",
     q:"In one country, most internet users can send messages, but few can fill in an online tax form. What would help them most?",
     options:[
      {t:"Faster mobile networks in all of the country’s big cities", why:"These people are already online, so a faster network won’t help them with the form."},
      {t:"A place to practice the form with someone", ok:true, why:"They’re missing a skill, and people learn a skill when they can practice it and get help."},
      {t:"More apps for sending messages", why:"Most of them can already send messages."},
      {t:"A new survey about messages", why:"The country already knows that people can send messages, so a new survey wouldn’t help anyone."}
     ]
    },
    {
     id:"t7u8-l3-x5",
     after:7,
     type:"spot",
     q:"Practice text: a town’s notice about a new service. Tap the parts that will leave people out.",
     ask:"leaves people out",
     parts:[
      {t:"You can now report a broken street light online.", flag:false, why:"The notice says clearly what you can do, and it uses simple words."},
      " ",
      {t:"Scan the code on this poster with your smartphone.", flag:true, why:"You need a smartphone, data and good eyesight to scan the code, and the notice offers no other way."},
      " ",
      {t:"Please register first with your work email address.", flag:true, why:"Many people don’t have a work email address, and the town doesn’t need one to fix a light."},
      " ",
      {t:"Tell us the street and the nearest house number.", flag:false, why:"The repair team needs this information to find the light."},
      " ",
      {t:"The form is 11 pages long and can’t be saved.", flag:true, why:"If you read slowly or have a weak signal, you may lose everything you’ve written."},
      " ",
      {t:"We repair most lights within a week.", flag:false, why:"People know how long they’ll probably have to wait."}
     ]
    },
    {
     id:"t7u8-l3-x6",
     after:4,
     type:"mcq",
     q:"“About half of websites use English, so half of everything people do online is in English.” What is the best answer?",
     options:[
      {t:"Websites aren’t everything: chats, calls and videos aren’t counted", ok:true, why:"The figure only counts websites. People do many other things online, and they do them in many languages."},
      {t:"It’s correct, because websites are the main part of the internet", why:"People spend a lot of time in chats, videos and calls, and a count of websites doesn’t include these."},
      {t:"It’s wrong, because English is used on almost all websites", why:"About half of websites really do use English."},
      {t:"Nobody can know anything about the languages used on websites", why:"The figure does tell us something useful about websites. The mistake is to use it for everything people do online."}
     ]
    },
    {
     id:"t7u8-l3-x7",
     after:7,
     type:"explain",
     q:"Your sports club wants to stop its paper newsletter and use only an app. Explain to the board who could be left out, and suggest a fair plan.",
     size:"3–5 sentences",
     model:"An app will be quick for many members, and it saves paper and work. But some members have old or full phones, pay for each megabyte or aren’t sure how to use an app. They would miss the training times first. I suggest a short text message or web page with the same news, and one printed copy on the notice board. After three months, let’s ask who still needs the paper.",
     points:["Says something good about the app", "Names at least two groups or barriers", "Offers a simple second way", "Suggests asking members, not guessing"]
    }
   ],
   apply:{
    intro:"Look at one service that you use or run: a booking page, a school app, a club’s chat group, a shop’s website. If you prefer, use the clinic’s message from this lesson.",
    tasks:[
     {
      t:"Walk through the four doors",
      how:[
       "Name the service in general words.",
       "For each door, write one kind of person who might stop there.",
       "Choose the door that is cheapest to open.",
       "Write one change that could happen this month."
      ],
      write:"Service… Price… Skills… Language… Design… The change…"
     }
    ],
    proof:"Four doors, four people, one change."
   },
   read:[
    {book:"ituff26", where:"“Affordability of ICT services” and “Digital skills”"},
    {book:"soc", where:"Section 8.1 “Technology Today”", note:"See the part about technological inequality and the digital divide."}
   ],
   sources:[
    {t:"ITU (November 2026), Facts and Figures 2026: Affordability of ICT services", url:"https://www.itu.int/itu-d/reports/statistics/2026/10/13/ff26-affordability-of-ict-services/"},
    {t:"ITU (November 2026), Facts and Figures 2026 (full report, with digital skills)", url:"https://www.itu.int/itu-d/reports/statistics/wp-content/uploads/sites/5/2026/11/ITUFactsAndFigures2026.pdf"},
    {t:"GSMA (September 2026), The State of Mobile Internet Connectivity 2026", url:"https://www.gsma.com/somic/wp-content/uploads/2026/09/The-State-of-Mobile-Internet-Connectivity-2026.pdf"},
    {t:"W3Techs, Usage statistics of content languages for websites", url:"https://w3techs.com/technologies/history_overview/content_language/ms/y"},
    {t:"OBDILCI, The state of multilingualism on the web", url:"https://www.obdilci.org/projects/mecildi/www-state-of-multilingualism/"}
   ]
  },
  {
   id:"t7u8-l4",
   title:"Gender, age and disability gaps",
   minutes:55,
   hook:{
    q:"Every year, a group called WebAIM tests the home pages of the million most popular websites. In 2026, on what share did it find at least one accessibility error?",
    options:["About 16%", "About 36%", "About 66%", "About 96%"],
    answer:3,
    reveal:"**About 96%** (95.9%), a little more than in 2025. Many of the errors are simple: pale gray text, pictures without a description, forms without labels. They can stop a person who is blind, and they annoy many others. This lesson is about gaps between groups of people, and about who closes them."
   },
   goals:[
    "Read a gap in two ways: as points and as a ratio",
    "Explain why women, older people and disabled people are online less in many places",
    "Describe technology that disabled people have built themselves",
    "Explain both sides of the question: should a service be online only?"
   ],
   learn:[
    {
     h:"Two programmers and a free voice",
     body:[
      {lead:"In the 2000s, two young Australians, Michael Curran and James Teh, had a practical problem. Both are blind, and both are programmers."},
      "To use a computer, they needed a [[screen-reader]], a program that speaks what is on the screen. The common ones cost so much that many blind people in the world could never buy one. Imagine buying a computer and then paying the same again to be allowed to use it.",
      "So they wrote their own, called NVDA, and gave it away free. Today, people use it in many countries, and volunteers translate it into their languages. The University of Queensland’s magazine described it as “software by the blind, for the blind.”",
      "Keep this story in mind in this lesson. When we talk about gaps, it is easy to picture people who wait for help. Many of them are the ones building the bridge."
     ]
    },
    {
     h:"One gap, two honest numbers",
     body:[
      "In 2026, 79% of men and 74% of women in the world were online, the ITU estimates. How big is the gap? You can say it in two ways.",
      {ex:"In points:   79 − 74 = 5 percentage points\nAs a ratio:  74 ÷ 79 = 0.94", label:"Example: the same gap twice", mono:true},
      "The ratio is called a **[[tas-parity-score|gender parity score]]**. A score of 1 means that women and men are equally likely to be online. The ITU treats 0.98 to 1.02 as equal. A score of 0.94 means that women are about 6% less likely than men to be online.",
      {
       fig:"<svg viewBox=\"0 0 340 262\"><text x=\"10\" y=\"18\">Women’s use ÷ men’s use, 2026</text><text x=\"10\" y=\"44\">Africa</text><rect class=\"d-rose\" x=\"10\" y=\"52\" width=\"243.6\" height=\"20\" rx=\"4\" stroke-width=\"2\"/><text x=\"245.6\" y=\"67\" text-anchor=\"end\">0.84</text><text x=\"10\" y=\"90\">Arab States</text><rect class=\"d-gold\" x=\"10\" y=\"98\" width=\"263.90000000000003\" height=\"20\" rx=\"4\" stroke-width=\"2\"/><text x=\"265.90000000000003\" y=\"113\" text-anchor=\"end\">0.91</text><text x=\"10\" y=\"136\">Asia-Pacific</text><rect class=\"d-gold\" x=\"10\" y=\"144\" width=\"269.7\" height=\"20\" rx=\"4\" stroke-width=\"2\"/><text x=\"271.7\" y=\"159\" text-anchor=\"end\">0.93</text><text x=\"10\" y=\"182\">World</text><rect class=\"d-lup\" x=\"10\" y=\"190\" width=\"272.59999999999997\" height=\"20\" rx=\"4\" stroke-width=\"2\"/><text x=\"274.59999999999997\" y=\"205\" text-anchor=\"end\">0.94</text><path class=\"d-ink\" d=\"M300 34V216\" fill=\"none\" stroke-width=\"2\" stroke-dasharray=\"4 4\"/><text x=\"330\" y=\"232\" text-anchor=\"end\">1.00 = equal</text><text class=\"s\" x=\"10\" y=\"254\">Source: ITU, Facts and Figures 2026.</text></svg>",
       alt:"Bars of the gender parity score in 2026, women’s internet use divided by men’s. Africa 0.84, Arab States 0.91, Asia-Pacific 0.93, world 0.94. A dashed line marks 1.00, equal use. Source: ITU, Facts and Figures 2026.",
       cap:"Europe, the Americas and the CIS aren’t shown: the ITU counts them as equal. In Africa, the score was 0.72 in 2019, so the gap there is closing."
      },
      "The phone companies’ association measures phones and finds a wider gap. In low- and middle-income countries, women are 12% less likely than men to use mobile internet. In South Asia it is 25%, and in Sub-Saharan Africa 26%."
     ]
    },
    {
     h:"Why fewer women?",
     body:[
      "It would be easy to answer “culture” and stop. The surveys give more useful answers. When women and men in many countries are asked what stops them, both name the same things first: the price of a phone, and reading and digital skills.",
      "The barriers are the same, but they are higher for many women. Women in these countries earn less on average, and fewer had the chance to go to school. In some families, a phone is bought for the husband first, and his wife borrows it. Some women also name safety: unwanted calls and messages can make a phone feel like a door that strangers can walk through.",
      "This tells you where to act. A cheaper phone, a class at a time when mothers can come, and a quick way to block and report strangers each help close a different part of the gap."
     ]
    },
    {
     h:"Age: a moving gap",
     body:[
      "In 2026, 86% of people aged 15 to 24 were online, and 74% of everyone else. Many people expect this gap to disappear by itself, as today’s users grow old. Part of it will.",
      "But technology keeps moving too. A person who learned email at 45 may meet a bank that closes its counter when they are 75, with an app that changes every few months. Eyes, hands and memory also change with age.",
      "Some places plan for this. Singapore began a program in 2020 that sends trained helpers to teach older people in small steps: a video call, a payment, a way to spot a trick. By 2021, the government said that more than 100,000 seniors had taken part. That number shows **activity**. It doesn’t show how many still use what they learned."
     ]
    },
    {
     h:"Disability: the least measured gap",
     body:[
      "Many countries don’t ask about disability in their internet surveys at all. So the largest gap may be the one with the fewest numbers.",
      "The GSMA has started to ask. For its 2026 report, it interviewed people in 14 low- and middle-income countries and could compare the groups in 12 of them. In 11 of the 12, people with disabilities were clearly less likely to use mobile internet. In more than half, the gap was 50% or more.",
      "Two different things cause this. One is price and schooling, as with the other gaps. The other is **design**. A person can have the money, the phone, the skill and a good [[assistive-technology|assistive device]], and still be stopped by a button with no name. ([[screen-reader|Screen readers]] then say only “button.” Which one? Good luck.)",
      "The law has begun to move. Since June 28, 2025, the European Accessibility Act has required many products and services, such as online shops, banking and e-books, to be accessible. WebAIM’s next yearly test, in 2026, found slightly **more** pages with errors than the one before. The two facts don’t cover the same websites, but they show that a law is a beginning."
     ]
    },
    {
     h:"Your turn 1: read a gap",
     body:[
      {h:"Your turn 1"},
      "Imagine a country where 60% of people without a disability use the internet, and 24% of people with a disability do.",
      {
       ol:["What is the gap in percentage points?", "What is the ratio (24 ÷ 60), and what does it mean in words?", "Which number would you put in a headline, and why?"]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {ex:"Points: 60 − 24 = 36 percentage points\nRatio:  24 ÷ 60 = 0.4", label:"Check Your turn 1", mono:true},
      "In words: people with a disability are 60% less likely to be online. (The ratio is 0.4, so 0.6 is missing.)",
      "Both numbers are honest. A headline with both real shares is the safest: “60% are online, but only 24% of disabled people.” Then nobody has to guess what “less likely” means."
     ]
    },
    {
     h:"Should a service be online only?",
     body:[
      "Banks, train companies and tax offices are closing counters and moving services to apps. Is that fair? Serious people disagree, and both sides want good services.",
      {
       table:[
        ["“Online first is right”", "“Keep a door for everyone”"],
        [
         "One online service is open day and night, also to people far from an office",
         "A public service is for the whole public. Some people can’t use an app, and it isn’t their fault"
        ],
        ["Every counter costs money that could pay for nurses or lower fees", "The cost doesn’t disappear. It moves to relatives, libraries and neighbors who help"],
        ["Many disabled people prefer a good website to a long trip and stairs", "One change of design or one lost phone can cut a person off from their own money"],
        ["Keeping two systems forever slows the work of making the online one good", "A second way also helps everyone on the day when the system fails"]
       ]
      },
      "What could change a mind? Look for facts such as these: how many people need help to use the online service, what a counter costs per visit, and how many users gave up without telling anyone."
     ]
    },
    {
     h:"Your turn 2: argue it both ways",
     body:[
      {h:"Your turn 2"},
      "Imagine that your town wants to sell bus tickets only by app. Write two sentences **for** the plan and two **against** it. Each pair must be fair enough that its supporters would sign it."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       table:[
        ["For", "Against"],
        [
         "“Machines and paper tickets cost us a driver’s salary each year. An app lets people buy a ticket from bed, and it tells them when the bus is late.”",
         "“Many passengers ride the bus because they are old, young or short of money, and these are the people without a new phone. A bus should never leave someone behind because of a battery.”"
        ]
       ]
      },
      "Check yourself with one question: did you give one side facts and the other side only feelings? Then add a fact. You might also see a third plan, such as an app plus a ticket shop on the main square."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**On any website:** press the Tab key again and again. Can you see where you are? People who can’t use a mouse need this.",
        "**In your phone’s settings:** look for “Accessibility.” Larger text, captions and a screen reader are already there.",
        "**In a report:** “Users love our app.” Ask who couldn’t become a user.",
        "**In your family:** when you help a relative, let them hold the phone. It takes longer, and they learn more."
       ]
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["Women in poorer countries aren’t interested in the internet", "Women and men name the same barriers first: price and skills"],
        ["The age gap will solve itself", "Part of it will. Technology and bodies both keep changing"],
        ["Accessibility is for a tiny group", "It includes many people, and most of us at some time: a broken arm, bright sun, old eyes"],
        ["Making a page accessible means making it ugly", "Most fixes, such as stronger contrast and clear labels, are hard to notice and easy to like"]
       ]
      },
      "You can learn to make accessible documents and pages in other tracks: {{document-accessibility}} and {{accessibility-in-practice}}."
     ]
    },
    {
     h:"Key terms",
     body:[
      {
       terms:["tas-parity-score", "percentage-point", "screen-reader", "assistive-technology"]
      }
     ]
    }
   ],
   try:[
    {
     id:"t7u8-l4-x1",
     after:1,
     type:"number",
     q:"Imagine a region where 50% of men and 45% of women are online. What is the gender parity score?",
     answer:0.9,
     tol:0,
     unit:"",
     why:"Divide the women’s share by the men’s share: 45 ÷ 50 = **0.9**. Women are 10% less likely than men to be online.",
     wrongs:[
      {v:5, tol:0, why:"You found the gap in percentage points: 50 − 45. The parity score is a ratio, so divide."},
      {v:1.11, tol:0, why:"You calculated 50 ÷ 45. Start with the women’s share."}
     ],
     hint2:"Divide the women’s share by the men’s share."
    },
    {
     id:"t7u8-l4-x2",
     after:2,
     type:"mcq",
     q:"A charity wants more women in a district to use the internet. A survey there shows that most women can read, most share their husband’s phone, and data is cheap. What should the charity look at first?",
     options:[
      {t:"A reading class in the evening", why:"According to the survey, most women can already read."},
      {t:"A lower price for mobile data", why:"According to the survey, data is already cheap in this district."},
      {t:"A way for women to get a phone of their own", ok:true, why:"Most women share their husband’s phone. They have to ask for it and wait for it, and they have no privacy."},
      {t:"A new phone tower near the district", why:"The survey doesn’t say anything about a weak signal."}
     ]
    },
    {
     id:"t7u8-l4-x3",
     after:7,
     type:"sort",
     q:"Should a tax office be online only? Sort the arguments by the side that would use them.",
     buckets:["Online first is right", "Keep a door for everyone"],
     items:[
      {t:"“People who live far away no longer lose a day for one form.”", b:0, why:"People on this side like online services because you can use them at any time and from any place."},
      {t:"“If the system fails in the last week, nobody can pay.”", b:1, why:"If there’s a second way to pay, everyone is safer, including people who like the website."},
      {t:"“The money for forty counters could pay for forty inspectors.”", b:0, why:"This side reminds us that the money can only be spent once."},
      {t:"“Daughters and neighbors now do the work that the office did.”", b:1, why:"This side says that the work hasn’t gone away. Now relatives and neighbors do it."},
      {t:"“I use a wheelchair, and your website has no stairs.”", b:0, why:"For some disabled people, a good online service is easier to reach than an office."}
     ]
    },
    {
     id:"t7u8-l4-x4",
     after:4,
     type:"spot",
     q:"Practice text: a shop describes its new website. Tap the parts that could stop a blind customer or someone with weak eyes.",
     ask:"could stop someone",
     parts:[
      {t:"Each product has a name, a price and a size.", flag:false, why:"A screen reader can read this information aloud, because it’s clear text."},
      " ",
      {t:"The menu is in light gray letters on white.", flag:true, why:"Light gray on white is hard to see. Weak contrast is one of the most common errors on the web."},
      " ",
      {t:"Colors are shown in photos without any description.", flag:true, why:"A screen reader can’t tell a blind customer what the photo shows."},
      " ",
      {t:"You can pay by card or on delivery.", flag:false, why:"If one way to pay doesn’t work for a customer, there’s another one."},
      " ",
      {t:"The “Buy” button is a picture with no name.", flag:true, why:"The screen reader only says “button,” so the customer doesn’t know how to buy."},
      " ",
      {t:"You can call the shop from 9 to 5.", flag:false, why:"Customers who have trouble with the website can call instead."}
     ]
    },
    {
     id:"t7u8-l4-x5",
     after:3,
     type:"mcq",
     q:"A city reports: “5,000 older people took part in our phone lessons.” What does this number tell you?",
     options:[
      {t:"That 5,000 older people now use a phone every day", why:"The number doesn’t tell you what people did after the lessons."},
      {t:"That many people came, but not what changed for them", ok:true, why:"The city counted who came. A result would be, for example, how many of them still book their own bus three months later."},
      {t:"That the lessons were better than those in other cities", why:"The report doesn’t compare the lessons with those in any other city."},
      {t:"That the city has solved the age gap", why:"We don’t know how many older people live in the city, or who didn’t come."}
     ]
    },
    {
     id:"t7u8-l4-x6",
     after:4,
     type:"match",
     q:"Match each situation with the most useful first step.",
     pairs:[
      ["Forms on your site have empty boxes without labels", "Add a text label to each box", "With a label, a screen reader can say what to type in the box."],
      ["Your survey never asks about disability", "Add a question about difficulty with seeing, hearing or walking", "If the survey never asks about it, nobody will see that some people are left out."],
      ["Older customers stop at the new payment page", "Watch three of them try it, and take notes", "If you watch them, you’ll see the step where they stop."],
      ["Women in the class leave early each week", "Ask them which time would suit them", "The class may be at the same time as work, or they may have to pick up children. Ask them, or you’ll only be guessing."]
     ]
    },
    {
     id:"t7u8-l4-x7",
     after:4,
     type:"explain",
     q:"A colleague says, “We have no blind customers, so we don’t need an accessible website.” What do you answer?",
     size:"3–5 sentences",
     model:"Maybe we don’t see them because the site stops them before they can buy anything. A person using a screen reader would hear “button, button” and go to another shop, and we would never know. The same fixes help other people too, like older customers or someone reading in the sun. We could start small this week: stronger colors, a label on each form field, and a description for each product photo.",
     points:["Explains why missing customers may be invisible", "Names one concrete barrier", "Says who else gains", "Suggests a small first step"]
    }
   ],
   apply:{
    intro:"Test one page or app that you use often. You only need your eyes, your hands and a few settings. No page in mind? Use this academy’s own home page.",
    tasks:[
     {
      t:"A small accessibility check",
      how:[
       "Turn the text size up to the largest setting. Is anything cut off or hidden?",
       "On a computer, put the mouse away and use only the Tab and Enter keys. Can you see where you are?",
       "Watch 30 seconds of a video there without sound. Are there captions, and are they right?",
       "Write down one thing that works well and one that could stop someone."
      ],
      write:"Page or app (in general words)… Large text… Keyboard only… Video without sound… Works well… Could stop…"
     }
    ],
    proof:"One good point, one barrier, and who it would stop."
   },
   read:[
    {book:"ituff26", where:"“The gender digital divide” and “Youth Internet use”"},
    {book:"soc", where:"Section 13.3 “Challenges Facing the Elderly”"},
    {book:"alstonhr", where:"Chapter 14, Section B.1 “Disability Activism”", note:"Advanced: how disabled people changed the human rights movement."}
   ],
   sources:[
    {t:"ITU (November 2026), Facts and Figures 2026: The gender digital divide; Youth Internet use", url:"https://www.itu.int/itu-d/reports/statistics/wp-content/uploads/sites/5/2026/11/ITUFactsAndFigures2026.pdf"},
    {t:"GSMA (2026), 810 million women still not using mobile internet in low- and middle-income countries, compared to 595 million men", url:"https://www.gsma.com/newsroom/press-release/810-million-women-still-not-using-mobile-internet-in-low-and-middle-income-countries-compared-to-595-million-men/"},
    {t:"GSMA (December 2026), The Mobile Disability Gap Report 2026", url:"https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/gsma_resources/the-mobile-disability-gap-report-2026/"},
    {t:"WebAIM (2026), The WebAIM Million", url:"https://webaim.org/projects/million/"},
    {t:"University of Queensland (December 2020), Software by the blind, for the blind", url:"https://alumni.uq.edu.au/article/2020/12/software-blind-blind"},
    {t:"Infocomm Media Development Authority, Singapore (2021), More than 100,000 seniors benefitted from digital skills training", url:"https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/press-releases/2021/more-than-100000-seniors-benefitted-from-sdos-digital-skills-training"},
    {t:"European Union, Accessibility requirements for services and products (European Accessibility Act)", url:"https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/accessibility/index_en.htm"}
   ]
  },
  {
   id:"t7u8-l5",
   title:"Technology made for someone else",
   minutes:55,
   hook:{
    q:"Peru gave laptops to children in rural primary schools. Researchers followed 531 schools for about ten years. What did they find about school results?",
    options:["Large gains in reading and math", "Gains for boys only", "No significant effect", "Much worse results in every subject"],
    answer:2,
    reveal:"**No significant effect** on school performance, on finishing school or on going to university. The children did become better at using computers. So the machines worked, more or less, and the plan around them didn’t. This lesson asks why good ideas so often miss the people they’re made for, and what you can ask before the money is spent."
   },
   goals:[
    "Describe two well-known projects that missed their goal, with what each did well",
    "Use six questions to test if a technology fits a place",
    "Tell the difference between a tool that works and a plan that works",
    "Suggest a small, cheap test before a big purchase"
   ],
   learn:[
    {
     h:"The merry-go-round that pumped water",
     body:[
      {lead:"It was a lovely idea. Children play on a merry-go-round, and the turning pumps clean water into a tank."},
      "The invention, called the PlayPump, came from South Africa. Advertising on the tank would pay for repairs. In the 2000s, famous donors and governments supported it, and pumps were installed in several countries in southern Africa.",
      "In 2007, UNICEF sent people to look at pumps in South Africa, Mozambique and Zambia. Their report is careful, and it isn’t all bad. The pumps broke down less often than many handpumps. The water was well protected. Children liked the ride.",
      "But children go to class, go home and get tired. Then adults had to push. All the women who were interviewed in Zambia disliked it. At most of the sites there, people said that nobody had asked them. They had lost a handpump that they preferred.",
      "The report’s advice was simple: ask communities first, and offer the PlayPump as one choice among several."
     ]
    },
    {
     h:"It worked, for whom?",
     body:[
      "Look again at the report’s numbers. The maker said that a pump could lift up to 1,400 liters an hour. In Mozambique, people told the team that a full tank of 2,500 liters took about four hours without a stop. That is about 625 liters an hour.",
      "Now imagine a grandmother who needs 40 liters at six in the morning. With a handpump, she pushes a handle for a few minutes. With the PlayPump, she walks in circles, bent over, on a children’s toy.",
      "The engineers had solved a problem. It just wasn’t **her** problem. This is what we mean by a technology made for someone else: the person who chooses it, the person who pays and the person who uses it are three different people, and they don’t talk to each other.",
      {
       table:[
        ["Who", "What they saw"],
        ["Donors", "A happy photo, and a price per pump"],
        ["The maker", "A pump that rarely broke"],
        ["Children", "A new ride"],
        ["Women who fetched water", "More work than before"]
       ]
      }
     ]
    },
    {
     h:"A laptop for every child",
     body:[
      "In 2005, a team from the Massachusetts Institute of Technology announced a small, strong, cheap laptop for children in poorer countries. The project was called One Laptop per Child. Peru became one of its largest partners and brought laptops to rural schools.",
      "Peru also did something rare and useful. The first schools were chosen by chance, so researchers could compare them with similar schools that had to wait. (You met this method, the [[randomised-controlled-trial|randomized trial]], in lesson 2.) They could then follow 531 schools for years.",
      {
       table:[
        ["Question", "Result after about ten years"],
        ["Better school performance?", "No significant effect"],
        ["More pupils finishing school, or going to university?", "No significant effect"],
        ["Pupils moving up to the next class on time?", "Some evidence of a negative effect"],
        ["Better at using a computer?", "Yes, clearly"],
        ["Better thinking skills in general?", "No"],
        ["Did teachers use the laptops in class?", "Only a little. They had some training, but their own digital skills didn’t improve"]
       ]
      },
      "“No significant effect” doesn’t mean that nobody gained. It means that the two groups of schools, on average, looked the same.",
      "The researchers’ last point is the most useful one. A laptop doesn’t teach. If teachers get little help to use it, the school has a new object and the same lessons."
     ]
    },
    {
     h:"One arrow, or a circle",
     body:[
      "What do the two projects share? The plan moved in one direction: from the people with the idea to the people with the need. Compare it with a design that comes back again and again, starting with a **[[tas-pilot-test|pilot test]]**: a small, real trial before the big order.",
      {
       fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t7u8l5-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"80\" y=\"18\" text-anchor=\"middle\">One arrow</text><text x=\"255\" y=\"18\" text-anchor=\"middle\">A circle</text><rect class=\"d-rose\" x=\"12\" y=\"30\" width=\"136\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"80\" y=\"54.5\" text-anchor=\"middle\">Idea far away</text><path class=\"d-ink\" d=\"M80 72V96\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l5-a)\"/><rect class=\"d-rose\" x=\"12\" y=\"100\" width=\"136\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"80\" y=\"124.5\" text-anchor=\"middle\">Big order</text><path class=\"d-ink\" d=\"M80 142V166\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l5-a)\"/><rect class=\"d-rose\" x=\"12\" y=\"170\" width=\"136\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"80\" y=\"194.5\" text-anchor=\"middle\">Delivery, photo</text><path class=\"d-ink\" d=\"M80 212V236\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l5-a)\"/><rect class=\"d-rose\" x=\"12\" y=\"240\" width=\"136\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"80\" y=\"259.5\" text-anchor=\"middle\">Users find</text><text class=\"s\" x=\"80\" y=\"275.5\" text-anchor=\"middle\">the problems</text><rect class=\"d-sage\" x=\"190\" y=\"30\" width=\"138\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"259\" y=\"54.5\" text-anchor=\"middle\">Ask and watch</text><path class=\"d-ink\" d=\"M259 72V96\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l5-a)\"/><rect class=\"d-sage\" x=\"190\" y=\"100\" width=\"138\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"259\" y=\"124.5\" text-anchor=\"middle\">Small test</text><path class=\"d-ink\" d=\"M259 142V166\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l5-a)\"/><rect class=\"d-sage\" x=\"190\" y=\"170\" width=\"138\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"259\" y=\"194.5\" text-anchor=\"middle\">Users judge it</text><path class=\"d-ink\" d=\"M259 212V236\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l5-a)\"/><rect class=\"d-sage\" x=\"190\" y=\"240\" width=\"138\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"259\" y=\"259.5\" text-anchor=\"middle\">Change it,</text><text class=\"s\" x=\"259\" y=\"275.5\" text-anchor=\"middle\">stop, or grow</text><path class=\"d-ink\" d=\"M190 263H170V50H186\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l5-a)\"/><text class=\"s\" x=\"170\" y=\"314\" text-anchor=\"middle\">In the circle, problems show up while they are cheap.</text></svg>",
       alt:"Two ways to plan. One arrow: an idea far away, a big order, delivery and a photo, and then users find the problems. A circle: ask and watch, a small test, users judge it, then change it, stop or grow, and back to asking. In the circle, problems show up while they are cheap.",
       cap:"Both ways can have good people and good machines. The difference is when the users speak."
      }
     ]
    },
    {
     h:"A pump that went the other way",
     body:[
      "Water pumps have a better story too. In India in the 1970s, thousands of village pumps were broken. Many had been made for one family and were now used by hundreds of people.",
      "UNICEF, the government and Indian engineers didn’t begin with a blank page. They looked at a tough steel pump that was already in use in the region of Solapur, and improved it. They tested it in villages for months. The result, the India Mark II, had no company’s patent on it, so many factories could make it.",
      "It became one of the most widely used handpumps in the world. It isn’t perfect: it breaks, and some repairs need a trained team with heavy tools. But many mechanics know it, and many factories make its parts. **Boring, familiar and repairable** is often a compliment."
     ]
    },
    {
     h:"Six questions before you buy",
     body:[
      {
       table:[
        ["Question", "PlayPump and laptops: what was missed"],
        ["1. Who asked for it?", "Most users in Zambia said that nobody had asked them"],
        ["2. Who will do the daily work?", "Women, when no children were there"],
        ["3. What was here before, and was it better?", "Some working handpumps were taken away"],
        ["4. Who repairs it, with which parts?", "Many sites in Zambia had no contact for repairs"],
        ["5. What must people learn?", "Teachers got training, but it didn’t change their lessons"],
        ["6. How will we know in a year if it helps?", "Peru could answer this, because it planned a comparison"]
       ]
      },
      "Together, the answers describe **[[tas-technology-fit|technology fit]]**: how well a tool suits the people, the work and the place. The questions fit a school, an office or your kitchen. A company that buys a new program for its warehouse can make every one of these mistakes, with people who work in the next room.",
      {tip:"Ask question 2 to the person who does the work today, as well as to their manager."}
     ]
    },
    {
     h:"Your turn 1: tablets for the harvest",
     body:[
      {h:"Your turn 1"},
      "Imagine that a farmers’ cooperative with 300 members wins some money. A company offers 300 tablets with an app for recording harvests. The farmers now use a notebook and a weekly phone call. Work is outdoors, and hands are often wet.",
      "Choose the **three** most important of the six questions for this case. For each, write what you’d like to find out."
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Question", "What to find out"],
        ["2. Who does the daily work?", "Who would type the numbers, when, and with what hands?"],
        ["3. What was here before?", "What goes wrong with the notebook and the call? Maybe nothing"],
        ["4. Who repairs it?", "What happens when a tablet falls in the mud during harvest week?"]
       ]
      },
      "Other choices can be right. The important part is that your questions are about these farmers’ days, not about the tablet’s features. Question 3 is easy to forget, and it can save all of the money."
     ]
    },
    {
     h:"Be fair to the people who tried",
     body:[
      "It’s easy to laugh at a failed project. Before you do, remember three things.",
      {
       list:[
        "**The need was real.** Children did need better schools, and villages did need water.",
        "**Doing nothing also has a cost.** If every idea had to be perfect, no idea would start.",
        "**We know about these failures because someone measured them and published the result.** Many projects never check, so nobody hears."
       ]
      },
      "Some researchers also defend the laptops. Computer skills may matter later in life, in ways that school tests don’t show. Critics such as Morgan Ames, who studied the project in Paraguay, answer that the promise was better learning. They point to problems with electricity, broken machines and a lack of lesson materials.",
      {key:"Judge a project by three things: what it promised, what it found out, and what it did next."}
     ]
    },
    {
     h:"Your turn 2: plan a small test",
     body:[
      {h:"Your turn 2"},
      "Go back to the cooperative. The members like the idea, and they have doubts. Write a small test in four lines: who, how long, what you count, and what would make you stop."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {ex:"Who: 10 members, some interested and some doubtful. 10 others keep the notebook.\nHow long: one harvest, about six weeks.\nWhat we count: missing records, minutes per day, broken tablets.\nWe stop if: records are no better than in the notebook, or half of the ten want to go back.", label:"Model answer"},
      "Did you include people with doubts? They find problems that fans forgive. And a rule for stopping is much easier to write **before** everyone has fallen in love with the tablets."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**At work:** a new program arrives with a party and a login. Ask who tested it, on which day of the month.",
        "**In a school:** screens on every wall, and one afternoon of training.",
        "**In a donation ad:** look for what users say a year later, not on the day of delivery.",
        "**At home:** the clever kitchen machine at the back of the cupboard. Which of the six questions did you skip?"
       ]
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["A failed project means the machine was bad", "The machine often works. The daily life around it wasn’t part of the plan"],
        ["People in poor places should be happy with any gift", "A gift can take away something better, and it costs them time"],
        ["Asking users is slow and expensive", "A small test costs far less than a thousand unwanted machines"],
        ["Local and simple means second-best", "Easy repair and familiar parts can beat the newest design"]
       ]
      }
     ]
    },
    {
     h:"Key terms",
     body:[
      {
       terms:["tas-pilot-test", "tas-technology-fit", "randomised-controlled-trial"]
      }
     ]
    }
   ],
   try:[
    {
     id:"t7u8-l5-x1",
     after:1,
     type:"number",
     q:"Imagine a new pump. The maker says that it lifts up to 900 liters an hour. Users report that a 1,500-liter tank takes 3 hours to fill. How many liters an hour do they really get?",
     answer:500,
     tol:0,
     unit:"liters an hour",
     why:"1,500 ÷ 3 = **500 liters an hour**. The maker’s 900 is what the pump can do at best, and the users get a little more than half of that.",
     wrongs:[
      {v:900, tol:0, why:"900 is the maker’s “up to” figure. Use the numbers that the users reported."},
      {v:4500, tol:0, why:"You multiplied. It takes three hours to fill the tank once, so divide."}
     ],
     hint2:"Divide the size of the tank by the hours."
    },
    {
     id:"t7u8-l5-x2",
     after:2,
     type:"mcq",
     q:"A large study in Peru gave schools laptops and found “no significant effect on school performance”. What does this mean?",
     options:[
      {t:"No child learned anything from having a laptop", why:"Some children may have learned something. Their computer skills clearly improved."},
      {t:"On average, schools with and without laptops had similar results", ok:true, why:"The study compared groups of schools, not single children. On average, the two groups had similar results."},
      {t:"The study was too small to find out if the laptops really helped children", why:"The study had 531 schools and ran for about ten years, so it was large and long."},
      {t:"The laptops were never delivered to the schools in the study", why:"The schools did get the laptops, and the children’s computer skills improved because of them."}
     ]
    },
    {
     id:"t7u8-l5-x3",
     after:8,
     type:"sort",
     q:"The PlayPump was a water pump that children turned by playing. UNICEF’s report on it had good and bad news. Sort the findings.",
     buckets:["Spoke for the pump", "Spoke against it"],
     items:[
      {t:"It broke down less often than many handpumps", b:0, why:"If a village is far from a mechanic, it matters a lot that a pump doesn’t break often."},
      {t:"The water was well protected from dirt", b:0, why:"A water pump should give people clean water above all, and this one did."},
      {t:"Women had to turn it when no children were there", b:1, why:"When there were no children, the women had to do the work. Nobody had asked them if they wanted this pump."},
      {t:"Many people in Zambia had not been consulted", b:1, why:"Nobody asked these people first, and they lost a pump that they liked better."},
      {t:"Children enjoyed playing on it", b:0, why:"The children did enjoy it, but they couldn’t play all day and fill the tank alone."}
     ]
    },
    {
     id:"t7u8-l5-x4",
     after:5,
     type:"match",
     q:"Match each problem with the question that would have found it early.",
     pairs:[
      ["The new coffee machine at work needs a special filter from abroad", "Who repairs it, with which parts?", "If you can’t get the filters easily, you can’t use the machine for long."],
      ["Nurses must type each result twice, in the old system and the new one", "Who will do the daily work?", "The nurses do the typing, but other people chose the system."],
      ["Nobody can say if the reading app helped the class", "How will we know in a year if it helps?", "You have to plan this before the start. Later, you can’t measure how things were before."],
      ["A village replaces a well that everybody liked", "What was here before, and was it better?", "Before you bring something new, look at what people have. They may lose something that worked well."]
     ]
    },
    {
     id:"t7u8-l5-x5",
     after:3,
     type:"order",
     q:"A museum wants audio guides in five languages. Put the steps of a careful plan in order.",
     items:[
      {t:"Watch and ask visitors where they get lost or bored", why:"First find out what visitors need. Maybe a better map would be enough."},
      {t:"Make a guide for one room in two languages", why:"One room is a small and cheap start, and the museum can still throw it away."},
      {t:"Let 30 visitors try it, and write down what they do", why:"Watch what the visitors do, because it may be different from what they say."},
      {t:"Change the guide, or stop", why:"A test only helps if you’re ready to change your plan or give it up."},
      {t:"Make the other rooms and languages", why:"By now, the museum knows that visitors use the guide, so the money is well spent."}
     ]
    },
    {
     id:"t7u8-l5-x6",
     after:10,
     type:"spot",
     q:"Practice text: a plan for a school. Tap the parts that show a one-arrow plan.",
     ask:"one arrow",
     parts:[
      {t:"We will buy 400 tablets in May, before the prices go up.", flag:true, why:"The school makes a big order before it has tested anything."},
      " ",
      {t:"Teachers will be informed at a meeting in September.", flag:true, why:"The teachers have to use the tablets, but they’re the last to hear about them."},
      " ",
      {t:"Two classes tested a similar tablet last year.", flag:false, why:"The school did a small test, and that’s a good step. Ask what the two classes found."},
      " ",
      {t:"The company will send a photographer on the first day.", flag:true, why:"Photos from the first day show that the tablets arrived. They don’t show that anyone learned something."},
      " ",
      {t:"Parents asked for less homework on paper.", flag:false, why:"The parents know what they need, and they told the school."},
      " ",
      {t:"We will compare reading results after one year with a school that has no tablets.", flag:false, why:"The school has planned how it will find out if the tablets helped."}
     ]
    },
    {
     id:"t7u8-l5-x7",
     after:10,
     type:"explain",
     q:"Your workplace wants to buy a new booking program for everyone next month. You like the program. Write a short message that suggests a test first.",
     size:"3–5 sentences",
     model:"I like this program, and I think it could save us time. Before we buy it for everyone, could three people try it for two weeks, including someone from the front desk? They do most of the bookings, and Mondays are the hardest day. Let’s count double bookings and minutes per call, and decide in advance what would make us say no. If it works well, those three can help the others.",
     points:["Is positive about the goal", "Includes the people who do the daily work", "Names something to count", "Says what would lead to a no"]
    }
   ],
   apply:{
    intro:"Think of a tool or program that was brought into your workplace, school, club or home. Choose one that was a success or one that nobody uses. You can also use the tablets for the harvest.",
    tasks:[
     {
      t:"Six questions, looking back",
      how:[
       "Name the tool in general words, and what it promised.",
       "Answer the six questions from this lesson with what you know. Write “I don’t know” where you don’t.",
       "Mark the question that explains most of what happened.",
       "Write one sentence of advice for the next purchase."
      ],
      write:"Tool and promise… 1 Who asked… 2 Daily work… 3 Before… 4 Repair… 5 Learn… 6 How we know… The most important one… My advice…"
     }
    ],
    proof:"Six short answers and one sentence of advice that you could really give."
   },
   read:[
    {book:"ics", where:"Chapter 1, Section 1.3.3 “Designing Technologies for Social Good”", note:"A free textbook’s short look at One Laptop per Child and its critics."},
    {book:"datafem", where:"Chapter 1 “The Power Chapter”, Section 1.4 “Data Science with Whose Interests and Goals?”"}
   ],
   sources:[
    {t:"UNICEF (October 2007), An Evaluation of the PlayPump Water System as an Appropriate Technology for Water, Sanitation and Hygiene Programmes", url:"https://www-tc.pbs.org/frontlineworld/stories/southernafrica904/flash/pdf/unicef_pp_report.pdf"},
    {t:"Cueto, S., Beuermann, D., Cristia, J., Malamud, O. and Pardo, F. (2025), Laptops in the Long Run: Evidence from the One Laptop per Child Program in Rural Peru, NBER Working Paper 34495; also in the Journal of Public Economics 252", url:"https://www.nber.org/papers/w34495"},
    {t:"UNICEF India, A history of UNICEF work on water, sanitation and hygiene in India", url:"https://www.unicef.org/india/stories/history-unicef-work-water-sanitation-and-hygiene-india"},
    {t:"Rural Water Supply Network (2013), How three handpumps revolutionised rural water supplies: the India Mark II", url:"https://rwsn.blog/2013/03/19/how-three-handpumps-revolutionised-rural-water-supplies-the-india-mark-ii/"}
   ]
  },
  {
   id:"t7u8-l6",
   title:"Energy and water behind AI",
   minutes:60,
   hook:{
    q:"In 2025, what share of all metered electricity in Ireland went to data centers?",
    options:["About 1%", "About 5%", "About 23%", "About 60%"],
    answer:2,
    reveal:"**About 23%**, says Ireland’s statistics office. For the whole world, the share is under 2%. So is AI’s electricity a small problem or a huge one? It depends on where you stand. This lesson helps you read the numbers on both scales, and to follow the arguments when a data center comes to town."
   },
   goals:[
    "Compare one question, all questions and all data centers without mixing them",
    "Explain the two ways in which a data center uses water",
    "Present the strongest arguments for and against a new data center",
    "Ask a company or a town five questions about a project"
   ],
   learn:[
    {
     h:"Salt in the water",
     body:[
      {lead:"In the middle of 2023, the tap water in Montevideo, the capital of Uruguay, tasted of salt."},
      "A long drought had almost emptied the reservoir, and the water company mixed in saltier water from nearer the sea. People were told that they could drink it, and many bought bottles.",
      "In the same months, they read that Google planned a large [[data-center]] near the city, and that the first plan would use a lot of water for cooling. Protesters asked who should come first. Google and the government answered that the plan was changing. Later, the company presented a changed plan that cools with air, and the government approved it. The center opened in December 2026.",
      "Something similar happened in Chile. In February 2024, an environmental court took back part of the permit for a Google data center in Santiago. It wanted stricter checks, above all on water. In September, the company said that it would rethink the project.",
      "Notice what the arguments were about. Few people were against the internet. They asked: **how much, from where, and who decides?**"
     ]
    },
    {
     h:"Three sizes that people mix up",
     body:[
      "Many arguments about AI and energy go wrong because one person talks about a question, and the other talks about the planet. Keep three sizes apart.",
      {
       table:[
        ["Size", "A published figure", "What to remember"],
        [
         "**One question**",
         "Google reported 0.24 watt-hours for a typical text question to its AI app in 2025",
         "Tiny. The company measured its own product and left out training"
        ],
        [
         "**All simple questions**",
         "If every web search in the world became a simple AI question: under 4 terawatt-hours a year (IEA, 2026)",
         "Under 1% of what data centers use today"
        ],
        [
         "**All data centers**",
         "About 485 terawatt-hours in 2025, and perhaps 950 in 2030 (IEA)",
         "This includes email, video, banking and everything else, as well as AI"
        ]
       ]
      },
      "The IEA is the International Energy Agency. Its figures give a surprising answer: short questions aren’t what makes the total grow. **Heavy tasks** are. Making a video, or giving an AI a long job with many steps, can take hundreds or thousands of times more energy than a short text answer.",
      "Two forces pull against each other. Each task needs less energy every year, and the change is fast. At the same time, people find bigger tasks. In 2025, data centers for AI used about 50% more electricity than a year earlier. (The Working with AI track looks at this from the user’s side.)"
     ]
    },
    {
     h:"Small in the world, big next door",
     body:[
      "Even 950 terawatt-hours would be about 3% of the world’s electricity in 2030. That sounds modest. But data centers aren’t spread evenly, like lamps. They stand close together, near cables, customers and power lines.",
      "That is how Ireland reached 23%, while the world as a whole is under 2%. A power network has to be ready for its busiest hour, **in that place**. New lines and power stations take years, and a data center can be built faster.",
      "Who pays for the new lines? The IEA says that both directions are possible. Where power is short, data centers can push prices up. Where a network has room to spare, a steady customer can help to share the costs and bring them down."
     ]
    },
    {
     h:"Two kinds of water",
     body:[
      "Computers turn electricity into heat, and the heat has to go somewhere. One cheap way is to let water evaporate, as sweat cools your skin. That water is gone from the place. But this is only the first kind.",
      {
       fig:"<svg viewBox=\"0 0 340 300\"><defs><marker id=\"t7u8l6-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"20\" y=\"8\" width=\"300\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"32.5\" text-anchor=\"middle\">Data center</text><text class=\"s\" x=\"170\" y=\"66\" text-anchor=\"middle\">needs cooling, and needs electricity</text><path class=\"d-ink\" d=\"M85 74V100\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l6-a)\"/><path class=\"d-ink\" d=\"M255 74V100\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l6-a)\"/><rect class=\"d-sage\" x=\"8\" y=\"104\" width=\"154\" height=\"62\" rx=\"8\" stroke-width=\"2\"/><text x=\"85\" y=\"123.5\" text-anchor=\"middle\">Water at the site</text><text class=\"s\" x=\"85\" y=\"139.5\" text-anchor=\"middle\">evaporates in</text><text class=\"s\" x=\"85\" y=\"155.5\" text-anchor=\"middle\">cooling towers</text><rect class=\"d-gold\" x=\"178\" y=\"104\" width=\"154\" height=\"62\" rx=\"8\" stroke-width=\"2\"/><text x=\"255\" y=\"123.5\" text-anchor=\"middle\">Power station</text><text class=\"s\" x=\"255\" y=\"139.5\" text-anchor=\"middle\">may use water too,</text><text class=\"s\" x=\"255\" y=\"155.5\" text-anchor=\"middle\">often far away</text><path class=\"d-ink\" d=\"M85 168V194\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l6-a)\"/><path class=\"d-ink\" d=\"M255 168V194\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l6-a)\"/><rect class=\"d-sage\" x=\"8\" y=\"198\" width=\"154\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"85\" y=\"217.5\" text-anchor=\"middle\">Direct water</text><text class=\"s\" x=\"85\" y=\"233.5\" text-anchor=\"middle\">often reported</text><rect class=\"d-gold\" x=\"178\" y=\"198\" width=\"154\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"255\" y=\"217.5\" text-anchor=\"middle\">Indirect water</text><text class=\"s\" x=\"255\" y=\"233.5\" text-anchor=\"middle\">often left out</text><text class=\"s\" x=\"170\" y=\"270\" text-anchor=\"middle\">Dry cooling saves the first kind.</text><text class=\"s\" x=\"170\" y=\"288\" text-anchor=\"middle\">It can need more electricity, so more of the second.</text></svg>",
       alt:"A data center needs cooling and electricity. For cooling, water at the site evaporates: this is direct water, and it is often reported. For electricity, a power station, often far away, may use water too: this is indirect water, and it is often left out. Dry cooling saves the first kind. It can need more electricity, so more of the second.",
       cap:"Before you compare two water figures, ask whether they count one kind or both."
      },
      "In 2025, Google said that a typical text question uses about five drops of water (0.26 milliliters). Several researchers objected. The figure counts water at the data center and leaves out **[[tas-indirect-water|indirect water]]**, the water used to make the electricity. Google had said what it measured. Many headlines hadn’t.",
      "Place matters here even more than with electricity. A liter in a rainy valley and a liter in a dry one are the same amount of water, but very different problems ([[water-stress]])."
     ]
    },
    {
     h:"What the industry answers",
     body:[
      "Companies that build data centers have an answer to these worries. Listen to it properly before you judge it.",
      {
       list:[
        "**We are getting better.** In December 2024, Microsoft presented a design for new sites that uses no water for cooling once its pipes are filled.",
        "**We are more open.** In 2026, Amazon published a yearly total for the first time: its data centers used about 2.5 billion gallons of water in 2025, more than 9 billion liters. It says that this is better than the industry’s average for the computing it does.",
        "**Compare us with others.** Farms and many factories use far more water than data centers do in most countries.",
        "**The work has value.** The same buildings run hospitals’ records, video calls and weather forecasts, and AI may help to save energy in industry."
       ]
      },
      "Critics have replies to these answers. A design for new sites doesn’t change the old ones. A world total hides the one dry town. In Aragon in Spain, for example, Amazon got permission in 2026 to use 48% more water at one site, in a region that has problems with drought. And a promise is hard to check without numbers for each place.",
      "The IEA agrees with one part of this. It has asked technology companies to publish more, and in a more regular form."
     ]
    },
    {
     h:"Your turn 1: check the size",
     body:[
      {h:"Your turn 1"},
      "Imagine a school with 1,000 students. Each one asks an AI 10 short text questions every school day, for 200 days. Use 0.24 watt-hours per question.",
      {
       ol:[
        "How many watt-hours is that in a year? Divide by 1,000 to get kilowatt-hours.",
        "Suppose that a family’s fridge uses 200 kilowatt-hours a year. About how many fridges is the school’s total?",
        "What does this figure leave out?"
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {ex:"1,000 students × 10 questions × 200 days = 2,000,000 questions\n2,000,000 × 0.24 = 480,000 watt-hours\n480,000 ÷ 1,000 = 480 kilowatt-hours", label:"Check Your turn 1", mono:true},
      "480 ÷ 200 = 2.4, so a bit more than two such fridges, for the whole school. It leaves out training the AI, making the computers, and heavy tasks such as video.",
      "So a school that worries about its energy could look at heating, lights and old equipment first. It could still ask students not to make ten AI videos for fun. Both are true."
     ]
    },
    {
     h:"When a data center comes to town",
     body:[
      "Imagine a dry town of 40,000 people. A company wants to build a data center on an empty field. Here are two neighbors at the town meeting, each at their best.",
      {
       table:[
        ["In favor", "Against, or not yet"],
        [
         "The town gets taxes every year, and they can pay for the school roof",
         "Such buildings employ few people after the builders leave. Another project may bring more jobs"
        ],
        ["The company offers to use cooling that needs almost no water", "Then it will need more electricity. Has anyone asked the power company?"],
        ["If we say no, it goes to the next town, and the planet gains nothing", "The next town may have more water. It does matter where it stands"],
        [
         "Our hospital and our bank already use data centers somewhere. We should do our part",
         "We do our part, with our land. We want the numbers in public first"
        ]
       ]
      },
      "Neither neighbor is foolish, and neither is against technology. Facts could move both of them: the contract, the amount of water in the driest month, the tax for the first ten years, and what happened in a similar town.",
      {ex:"1. How much water and electricity, in the driest and busiest month?\n2. From which source, and who gets less if there is a drought?\n3. Who pays for new power lines?\n4. How many jobs after building ends, and how much tax each year?\n5. Will you publish the real numbers for this site every year?", label:"Five questions for a town meeting"}
     ]
    },
    {
     h:"Your turn 2: be both neighbors",
     body:[
      {h:"Your turn 2"},
      "Choose the side that you like **less**. Write two sentences for it, as well as you can. Then write one fact that would make you think again about your own side."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {ex:"Side I like less (in favor): “This company will use less water than the farm that was there before. The yearly tax would pay two nurses, and we can write the water limit into the contract.”\n\nWhat would make me think again: real water figures from a similar site in its third summer.", label:"Model answer"},
      "Would a real supporter accept your two sentences? If they would say, “That’s not why I think so,” try once more. Our model may be from your own side, so look at how it is built, not at the opinion."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**In headlines:** “AI drinks a bottle of water for each email.” Which AI, how long an email, and which kind of water?",
        "**In local news:** a building permit with a strange company name can be a data center. The questions above still work.",
        "**In a company’s yearly report:** look for “per unit” and for the total. The first can fall while the second rises.",
        "**On your own screen:** a short text answer is small. Long videos and huge jobs are where your choice matters more."
       ]
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["Each AI question is a disaster for the climate", "A short text answer uses very little. The total grows with heavy tasks and many users"],
        ["If one question is tiny, there is no problem", "Many tiny things and some huge ones add up, above all in one place"],
        ["“Zero water” means no effect on water", "It means no water for cooling at the site. Power stations may still use some"],
        ["All data centers are AI", "Most of the work is still other computing. AI’s part is growing fastest"]
       ]
      },
      "For how these buildings work, see [[data-center]] and [[it-pue|PUE]]. For the wider problem of costs that fall on others, see [[externality]]."
     ]
    },
    {
     h:"Key terms",
     body:[
      {
       terms:["data-center", "tas-indirect-water", "water-stress", "externality"]
      }
     ]
    }
   ],
   try:[
    {
     id:"t7u8-l6-x1",
     after:2,
     type:"mcq",
     q:"Data centers used under 2% of the world’s electricity in 2025, and about 23% of Ireland’s. How can both be true?",
     options:[
      {t:"Ireland’s data centers waste far more energy than those in other countries", why:"The figures don’t show any waste. A country’s share depends on how many data centers it has and on its size."},
      {t:"Data centers stand close together in some places, and Ireland is one", ok:true, why:"Something can be a small part of the world’s total and still be a large part of one country’s."},
      {t:"One of the figures must be from a different year", why:"Both figures are for 2025, but one is for the world and the other is for Ireland."},
      {t:"Ireland counts homes and offices as data centers", why:"Ireland’s statistics office counts data centers separately from homes and offices."}
     ]
    },
    {
     id:"t7u8-l6-x2",
     after:1,
     type:"number",
     q:"The IEA counted about 485 terawatt-hours for all data centers in 2025. It expects about 950 in 2030. About how many **times** as much is that? (Round to one decimal place.)",
     answer:2,
     tol:0.05,
     unit:"times",
     why:"950 ÷ 485 = 1.96, so about **2.0 times**. The IEA’s figure for 2030 is a projection, and the real number may be higher or lower.",
     wrongs:[
      {v:465, tol:0, why:"You found the difference, 950 − 485, in terawatt-hours. The question asks how many times as much it is."},
      {v:0.5, tol:0, why:"You calculated 485 ÷ 950. Turn it around."}
     ],
     hint2:"Divide the later figure by the earlier one."
    },
    {
     id:"t7u8-l6-x3",
     after:3,
     type:"sort",
     q:"Direct or indirect water? Think about where the water is used.",
     buckets:["Direct (at the site)", "Indirect (somewhere else)"],
     items:[
      {t:"Water that evaporates in a cooling tower on the roof", b:0, why:"The water is used on the roof of the data center and leaves it as vapor."},
      {t:"Water that a power station uses to make the site’s electricity", b:1, why:"The power station uses this water to make electricity, and it may be far away."},
      {t:"Town water that fills the cooling pipes", b:0, why:"This water goes through the data center’s own meter."},
      {t:"River water that cools a coal plant 200 km away", b:1, why:"The coal plant uses this water, not the data center. But the data center needs the plant’s electricity."}
     ]
    },
    {
     id:"t7u8-l6-x4",
     after:4,
     type:"spot",
     q:"Practice text: part of a company’s leaflet. Tap the parts that need another question.",
     ask:"needs another question",
     parts:[
      {t:"Our new site will use no water for cooling.", flag:true, why:"The power stations may still use water. And without water for cooling, will the site need more electricity?"},
      " ",
      {t:"We measured 40 million liters at our older site last year.", flag:false, why:"The company gives a clear number, and it says where and when it was measured."},
      " ",
      {t:"That is less than 1% of the water used in the whole country.", flag:true, why:"A whole country is the wrong comparison. Ask how much of the water in that valley the site uses."},
      " ",
      {t:"The figure doesn’t include water used by power stations.", flag:false, why:"The company says openly what the figure leaves out."},
      " ",
      {t:"We expect to be the greenest company in our field.", flag:true, why:"“Greenest” isn’t something you can measure, and the company only expects it."},
      " ",
      {t:"The town will receive our water meter readings every month.", flag:false, why:"With the meter readings, other people can check the company’s numbers."}
     ]
    },
    {
     id:"t7u8-l6-x5",
     after:1,
     type:"match",
     q:"Match each claim with the size it is about.",
     pairs:[
      ["“My five AI questions today hardly matter.”", "One person", "For short AI text questions, this is about right."],
      ["“If all web searches became simple AI questions, it would be under 1% of today’s total.”", "All simple questions", "The IEA made this comparison in 2026."],
      ["“World electricity use by data centers may double by 2030.”", "All data centers", "The total includes heavy AI tasks and everything in data centers that isn’t AI."],
      ["“Our valley’s river can’t cool another data center.”", "One place", "This is about one river. World averages can’t tell you if it has enough water."]
     ]
    },
    {
     id:"t7u8-l6-x6",
     after:7,
     type:"mcq",
     q:"At a town meeting, a speaker says, “Anyone against this data center wants to go back to candles.” What is the best reply?",
     options:[
      {t:"“And anyone in favor of it was paid by the company!”", why:"This reply makes the same mistake as the speaker. It attacks people instead of answering the question."},
      {t:"“You’re right, so let’s finish this meeting and vote.”", why:"If they vote now, nobody has answered the questions about water, power and taxes."},
      {t:"“Most of us use the internet. We’re asking how much water it needs in August.”", ok:true, why:"This reply stays calm and corrects the claim. It also asks a question that somebody can answer with facts."},
      {t:"“Candles are better for the planet than electric light.”", why:"Now everyone would be talking about candles instead of the project. (It also isn’t true for each hour of light.)"}
     ]
    },
    {
     id:"t7u8-l6-x7",
     after:2,
     type:"explain",
     q:"A friend says, “I stopped asking AI questions, to save the planet.” Another friend laughs: “It’s nothing!” Help both of them with what you know.",
     size:"3–5 sentences",
     model:"You’re both partly right. One short text question uses very little electricity, so your five a day hardly change anything. But all data centers together used about 485 terawatt-hours in 2025, and the total may double by 2030, mostly because of heavy tasks like video and because more people use them. In some places, like Ireland, they already take almost a quarter of the electricity. So I wouldn’t feel guilty about a question, and I’d still want companies to publish their numbers.",
     points:[
      "Agrees with something from each friend",
      "Keeps one question and the total apart",
      "Mentions that place or type of task matters",
      "Doesn’t tell anyone to feel guilty"
     ]
    }
   ],
   apply:{
    intro:"Look for a data center project in your country, or use the dry town in this lesson. Search in general words: “data center,” “water,” “permit,” and the name of a region.",
    tasks:[
     {
      t:"Prepare for the meeting",
      how:[
       "Write what is planned, in one sentence.",
       "Write the best argument of each side, in words that this side would accept.",
       "Choose three of the five questions that nobody has answered yet.",
       "Write one fact that could change your own mind."
      ],
      write:"The plan… Best argument in favor… Best argument against… Open questions… What could change my mind…"
     }
    ],
    proof:"Two fair arguments and three open questions."
   },
   read:[
    {book:"osecon", where:"Section 12.1 “The Economics of Pollution”", note:"Why a cost that falls on neighbors doesn’t appear in the price."},
    {book:"soc", where:"Section 20.3 “The Environment and Society”"}
   ],
   sources:[
    {t:"International Energy Agency (2026), Key questions on energy and AI: Executive summary", url:"https://iea.org/reports/key-questions-on-energy-and-ai/executive-summary"},
    {t:"Central Statistics Office, Ireland (July 2026), Data Centres Metered Electricity Consumption 2025", url:"https://www.cso.ie/en/releasesandpublications/ep/p-dcmec/datacentresmeteredelectricityconsumption2025/keyfindings/"},
    {t:"Context, Thomson Reuters Foundation (September 2023), In Latin America, data center plans fuel water worries", url:"https://www.context.news/big-tech/in-latin-america-data-center-plans-fuel-water-worries"},
    {t:"Data Center Dynamics, Google’s Uruguay data center approved after reformulation", url:"https://www.datacenterdynamics.com/en/news/googles-uruguay-data-center-approved-after-reformulation/"},
    {t:"MercoPress (December 17, 2026), Google’s Uruguay data centre goes live, its second in Latin America", url:"https://en.mercopress.com/2026/12/17/google-s-uruguay-data-centre-goes-live-its-second-in-latin-america"},
    {t:"PBS News, Google to pause plans for big data center in Chile over water worries", url:"https://www.pbs.org/newshour/world/google-to-pause-plans-for-big-data-center-in-chile-over-water-worries"},
    {t:"Data Center Dynamics (2025), Google: median Gemini prompt uses 0.24 watt-hours of power and consumes 0.26 ml of water", url:"https://www.datacenterdynamics.com/en/news/google-median-gemini-prompt-uses-024-watt-hours-of-power-and-consumes-026ml-of-water/"},
    {t:"Bloomberg Law (2026), Amazon says its data centers use 2.5 billion gallons of water", url:"https://news.bloomberglaw.com/artificial-intelligence/amazon-says-its-data-centers-use-2-5-billion-gallons-of-water"},
    {t:"Merca2 (October 29, 2026), Amazon logra permiso para consumir un 48% más de agua en su centro de datos de Zaragoza (in Spanish)", url:"https://www.merca2.es/2026/10/29/amazon-centro-datos-zaragoza-agua-2486741/"},
    {t:"Microsoft (December 9, 2024), Sustainable by design: next-generation datacenters consume zero water for cooling", url:"https://microsoft.com/en-us/microsoft-cloud/blog/2024/12/09/sustainable-by-design-next-generation-datacenters-consume-zero-water-for-cooling"}
   ]
  },
  {
   id:"t7u8-l7",
   title:"Electronic waste and the right to repair",
   minutes:55,
   hook:{
    q:"Your phone’s battery is weak, and the rest works well. What usually helps the environment most?",
    options:[
     "Recycle the phone and buy a new, efficient one",
     "Keep the phone and change the battery",
     "Keep the old phone in a drawer, just in case",
     "Buy a new phone and give the old one to a child"
    ],
    answer:1,
    reveal:"**Change the battery.** Making a phone takes metals, water and energy, and recycling gets back only a part of them. Each extra year of use spreads that cost. But can you change the battery? That depends on glue, spare parts, prices and, more and more, on the law. This lesson is about all four."
   },
   goals:[
    "Put reuse, repair and recycling in a useful order, and explain why",
    "Name five things that make a device hard to repair",
    "Compare new repair rules in Europe, India and the United States",
    "Explain the strongest arguments of manufacturers and of repair supporters"
   ],
   learn:[
    {
     h:"A repair rule for 27 countries",
     body:[
      {lead:"On July 31, 2026, new rules on repair began to apply in the European Union."},
      "For products such as washing machines, fridges and phones, makers must offer repair even **after** the guarantee ends, and at a reasonable price. If you choose repair during the guarantee, it becomes a year longer. But this is a directive: each country has to write it into its own law. In September, the European Commission took legal steps against 18 countries that hadn’t finished doing so.",
      "That same month, the news channel Euronews reported on another problem: for many people, spare parts and repair services still cost so much that a new device looked like the better deal.",
      "All of this is true at once, and it is what this lesson is about. A **[[tas-right-to-repair|right to repair]]** is more than a law. It needs parts, tools, information, a fair price and a person who knows how."
     ]
    },
    {
     h:"What we throw away",
     body:[
      "The world threw away 62 million tonnes of [[e-waste|electronic waste]] in 2022, says the UN’s *Global E-waste Monitor*. Less than a quarter (22.3%) was documented as properly collected and recycled. (The lesson on pollution in the Social Science Primers introduces these figures.) The waste is growing five times faster than documented recycling.",
      "It isn’t worthless. The metals in it were worth about 91 billion US dollars. Phones, laptops and routers are only 4.6 million tonnes of the total. The rest is fridges, kettles, toys, lamps, cables and much else with a plug or a battery.",
      {
       table:[
        ["Region, 2022", "Waste per person", "Of that, documented recycling"],
        ["Europe", "17.6 kg", "7.5 kg"],
        ["Oceania", "16.1 kg", "6.7 kg"],
        ["The Americas", "14.1 kg", "4.2 kg"]
       ]
      },
      "In Africa, the report found that less than 1% was formally recycled. People often picture this as a story about poor countries receiving rich countries’ trash. That happens: in 2022, about 3.3 million tonnes moved from richer to poorer countries without proper control. But that is only about 5% of all e-waste. Most of it stays close to where it was used."
     ]
    },
    {
     h:"The order matters",
     body:[
      "“Recycle!” is the word we hear most. It should come near the end. A recycler melts a phone and gets back some metals. The chips, the precise work and most of the energy are lost.",
      {
       fig:"<svg viewBox=\"0 0 340 318\"><defs><marker id=\"t7u8l7-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-sage\" x=\"15\" y=\"8\" width=\"310\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"28\" text-anchor=\"middle\">1 Keep using it</text><text class=\"s\" x=\"170\" y=\"45\" text-anchor=\"middle\">nothing new to make</text><path class=\"d-ink\" d=\"M170 56V66\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l7-a)\"/><rect class=\"d-sage\" x=\"30\" y=\"68\" width=\"280\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"88\" text-anchor=\"middle\">2 Repair it</text><text class=\"s\" x=\"170\" y=\"105\" text-anchor=\"middle\">one new part</text><path class=\"d-ink\" d=\"M170 116V126\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l7-a)\"/><rect class=\"d-lup\" x=\"45\" y=\"128\" width=\"250\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"148\" text-anchor=\"middle\">3 Pass it on</text><text class=\"s\" x=\"170\" y=\"165\" text-anchor=\"middle\">a second owner</text><path class=\"d-ink\" d=\"M170 176V186\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l7-a)\"/><rect class=\"d-gold\" x=\"60\" y=\"188\" width=\"220\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"208\" text-anchor=\"middle\">4 Recycle it</text><text class=\"s\" x=\"170\" y=\"225\" text-anchor=\"middle\">some metals come back</text><path class=\"d-ink\" d=\"M170 236V246\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l7-a)\"/><rect class=\"d-rose\" x=\"75\" y=\"248\" width=\"190\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"268\" text-anchor=\"middle\">5 Throw it away</text><text class=\"s\" x=\"170\" y=\"285\" text-anchor=\"middle\">nothing comes back</text><text class=\"s\" x=\"170\" y=\"312\" text-anchor=\"middle\">The narrower the box, the less value is saved.</text></svg>",
       alt:"Five steps in order, each box narrower than the one before. 1, keep using it: nothing new to make. 2, repair it: one new part. 3, pass it on: a second owner. 4, recycle it: some metals come back. 5, throw it away: nothing comes back. The narrower the box, the less value is saved.",
       cap:"Go down one step only when the step above is no longer possible."
      },
      "There are exceptions. An old fridge can use so much electricity that a new one saves energy after some years. For phones and laptops, most of the harm comes from making them, so long use nearly always wins."
     ]
    },
    {
     h:"Why is it so hard to fix?",
     body:[
      {
       table:[
        ["Barrier", "What it looks like"],
        ["**Design**", "The battery is glued in. The screw needs a special tool"],
        ["**Parts**", "The maker doesn’t sell them, or stops after three years"],
        ["**Information**", "No repair manual, except for official shops"],
        ["**Software**", "The phone shows a warning, or refuses a part that wasn’t matched with it by the maker"],
        ["**Price**", "The new screen costs 70% of a new phone"]
       ]
      },
      "The last two are the newest. A repairer may put in a perfectly good part, and the software doesn’t accept it. This is called **[[tas-parts-pairing|parts pairing]]**. Makers say that it protects you against stolen or unsafe parts. Repairers say that it protects sales."
     ]
    },
    {
     h:"People who can fix it",
     body:[
      "If you have seen one picture of e-waste, it was probably from Agbogbloshie, a scrapyard in Accra, the capital of Ghana: young men, black smoke, burning cables. The smoke was real and dangerous. The picture was also incomplete.",
      "Researchers who worked in Ghana describe a whole trade around it. Many used devices that arrive in Accra still work or can be repaired. Skilled people test them, fix them and sell them to families who couldn’t pay for new ones. The burning came at the very end, for what nobody could use.",
      "In July 2021, the authorities cleared the scrapyard, in an operation that critics called violent. Its workers had to move. Some told reporters that they hadn’t known where they were supposed to go. Officials said that the area needed to be cleaned and rebuilt. The work, and some of the pollution, moved to other places.",
      "The lesson isn’t that everything was fine. It is that the same place had a health problem **and** a skill that many rich cities have lost. A good plan removes the smoke and keeps the skill."
     ]
    },
    {
     h:"Your turn 1: repair or replace?",
     body:[
      {h:"Your turn 1"},
      "Imagine a laptop that is four years old. Its battery is weak. A new battery costs 60, with the work. After that, you expect two more years. A new laptop costs 600 and should last six years.",
      {
       ol:["What does each choice cost **per year** of use?", "Name one fact that could make you choose the new laptop in spite of this."]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {ex:"Repair: 60 ÷ 2 years = 30 per year\nNew:   600 ÷ 6 years = 100 per year", label:"Check Your turn 1", mono:true},
      "Repair is far cheaper per year, and nothing new has to be made except a battery.",
      "What could change the answer? The laptop may no longer get security updates. It may be too slow for your work, or a second part may be close to breaking. Ask the repairer: “Would you fix this one if it were yours?”"
     ]
    },
    {
     h:"What the rules say now",
     body:[
      "As of December 2026, more and more places have rules about repair. They don’t work in the same way.",
      {
       table:[
        ["Place", "What it did"],
        [
         "**European Union**",
         "Since June 20, 2025, new phones and tablets carry a label with a repair score, and makers must provide spare parts and updates for years. Since July 31, 2026, makers should offer repairs after the guarantee. In September, 18 countries were late with their national laws"
        ],
        [
         "**India**",
         "Opened a national online portal that brings together makers’ repair information. In 2025, an expert committee gave the government a plan for a repair score for phones and tablets. We found no official notice that the score is in force"
        ],
        [
         "**United States**",
         "No national law for phones. A bill, the Fair Repair Act, is before Congress. Several states have their own, among them California, New York, Oregon, Washington and Texas. In Texas, not one member voted against it"
        ]
       ]
      },
      "A label, a portal and a duty to repair are three different tools. A label helps **before** you buy. A portal helps when you look for a manual. A duty helps when something breaks. None of them makes a repair cheap by itself.",
      "A fourth tool looks at the end of a device’s life. In 67 of the 81 countries with e-waste laws in 2023, makers had to help pay for collecting and recycling old devices. This is called **[[tas-producer-responsibility|producer responsibility]]**. The idea is simple: if waste costs the maker money, the next model may be built to last."
     ]
    },
    {
     h:"Two sides of the argument",
     body:[
      {
       table:[
        ["Manufacturers argue", "Supporters of repair argue"],
        [
         "A badly changed battery can catch fire, and people will blame us",
         "People have repaired cars, with fuel in them, for a hundred years. Good manuals make repair safer"
        ],
        ["Our software locks stop thieves from selling stolen phones as parts", "A lock can stop stolen parts and still accept honest ones, if the maker allows it"],
        ["Thin, light, waterproof phones need glue. Customers chose them", "Customers can’t choose a repairable phone if few are on sale"],
        ["Keeping parts for every old model costs money, and all customers pay", "Throwing away a good device for one part costs more, and everyone pays for the waste"]
       ]
      },
      "In 2021, the US Federal Trade Commission looked into the reasons that makers gave for repair limits. It found “scant evidence” for them. Makers’ groups still say that the risks are real, and some companies have begun to sell parts and publish manuals.",
      "What evidence could move people? Numbers on accidents after home repairs, on stolen phones before and after a lock, and on how long repaired devices last."
     ]
    },
    {
     h:"Your turn 2: look before you buy",
     body:[
      {h:"Your turn 2"},
      "Imagine that a friend wants to buy a phone and keep it for six years. Write four questions for the shop that have to do with repair and a long life."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {ex:"1. Until which year will it get security updates?\n2. Can the battery be changed, by whom, and for how much?\n3. How many years will spare parts be sold?\n4. May an independent repairer fix it, with all functions working afterward?", label:"Model answer"},
      "The first question is the one that people forget most easily. A perfect phone without security updates is a risk for your bank account. A shop that can’t answer has told you something too."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**On a new phone’s box in Europe:** a label with letters for energy use, falls and repair.",
        "**In your town:** a repair café, where volunteers fix things with you. Libraries often know where they are.",
        "**In your phone’s settings:** “Battery health” may tell you if the battery is the real problem.",
        "**In your drawer:** the old phones there still contain metals that someone could use. Delete your data, and take them to a collection point."
       ]
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["Recycling makes a new phone harmless", "Recycling saves some metals. A longer life saves much more"],
        ["Most e-waste is old phones", "Phones, laptops and routers are about 7%. Large and small household devices are most of it"],
        ["Informal repairers are only victims", "Many are skilled workers. Their work needs to be safer, and it deserves respect"],
        ["With a right to repair, repair is free", "The rules are about being **able** to repair. You still pay for parts and work"]
       ]
      }
     ]
    },
    {
     h:"Key terms",
     body:[
      {
       terms:["e-waste", "tas-right-to-repair", "tas-parts-pairing", "tas-producer-responsibility"]
      }
     ]
    }
   ],
   try:[
    {
     id:"t7u8-l7-x1",
     after:2,
     type:"order",
     q:"Put these choices for an old tablet in order, from the one that saves the most value to the one that saves the least.",
     items:[
      {t:"Keep using it for recipes and radio", why:"If you keep the tablet, nothing new has to be made."},
      {t:"Change its cracked screen", why:"You need one new part, and all the other parts stay in use."},
      {t:"Give it to a neighbor who will use it", why:"The tablet gets a second life, though it may need some work or travel first."},
      {t:"Take it to an official recycling point", why:"A recycler can get some of the metals back, but the chips and all the work in them are lost."},
      {t:"Put it in the ordinary trash", why:"In the trash, nothing is saved, and harmful substances can escape."}
     ]
    },
    {
     id:"t7u8-l7-x2",
     after:1,
     type:"number",
     q:"The world produced 62 million tonnes of e-waste in 2022, and 4.6 million tonnes were small IT devices such as phones and laptops. What percentage is that? (Round to one decimal place.)",
     answer:7.4,
     tol:0.06,
     unit:"%",
     why:"4.6 ÷ 62 × 100 = **7.4%**. Most e-waste is other equipment, from fridges to toys.",
     wrongs:[
      {v:13.5, tol:0, why:"You calculated 62 ÷ 4.6. Start with the part, not with the whole."},
      {v:57.4, tol:0, why:"You subtracted. This tells you how many million tonnes all the other equipment weighed."}
     ],
     hint2:"Divide the part by the whole, then multiply by 100."
    },
    {
     id:"t7u8-l7-x3",
     after:3,
     type:"match",
     q:"Match each problem with its barrier.",
     pairs:[
      ["The case can only be opened with heat, because it is glued", "Design", "The maker glued the case, so it’s hard to open."],
      ["The phone shows “Unknown part” after a careful repair", "Software", "The new part works well, but the phone’s program doesn’t accept it."],
      ["The maker sold batteries for this model until last year", "Parts", "Even a very good repairer can’t change a battery that nobody sells anymore."],
      ["The repair guide is only for the maker’s own shops", "Information", "Other repairers can’t read the guide, so they have to guess or search."],
      ["A new screen costs almost as much as the phone", "Price", "You could repair the phone, but few people will do it at this price."]
     ]
    },
    {
     id:"t7u8-l7-x4",
     after:4,
     type:"mcq",
     q:"Agbogbloshie in Ghana was a scrapyard where old cables were burned. Around it, people also tested, fixed and sold used devices. What does its story show best?",
     options:[
      {t:"That used devices should never be sent to other countries", why:"Many of the devices worked or could be repaired, and families bought them."},
      {t:"That the smoke in the photos wasn’t a real problem", why:"The smoke was real, and it was dangerous for the workers and the neighbors."},
      {t:"That clearing a scrapyard solves the problem of e-waste", why:"When the scrapyard was cleared, the work and some of the pollution moved to other places."},
      {t:"That one place can hold both real harm and useful skills", ok:true, why:"If you only see the smoke, you don’t see the repairers. And if a story is only about the repairers, you don’t hear about the smoke."}
     ]
    },
    {
     id:"t7u8-l7-x5",
     after:8,
     type:"sort",
     q:"Who would say this: a manufacturer or a supporter of the right to repair?",
     buckets:["Manufacturer", "Supporter of repair"],
     items:[
      {t:"“We can’t promise that a phone is still waterproof after a stranger opens it.”", b:0, why:"Manufacturers worry most about whether a phone is still safe and good after a repair."},
      {t:"“If I own it, I should be allowed to open it.”", b:1, why:"This speaker thinks that the owner of a device should decide what to do with it."},
      {t:"“A lock on parts makes stolen phones worth less.”", b:0, why:"Manufacturers use this argument to defend parts pairing."},
      {t:"“My town lost its last repair shop, because nobody would sell it parts.”", b:1, why:"This speaker worries about small shops that can’t buy the parts they need."},
      {t:"“Storing parts for forty old models makes the new ones more expensive.”", b:0, why:"This speaker says that all buyers would have to pay for the stored parts."}
     ]
    },
    {
     id:"t7u8-l7-x6",
     after:10,
     type:"spot",
     q:"Practice text: a shop’s advertisement for a phone. Tap the claims that you should ask about if you want to keep it for six years.",
     ask:"ask about it",
     parts:[
      {t:"Comes with a new battery and a charging cable.", flag:false, why:"The ad says clearly what you get, and you can check it in the box."},
      " ",
      {t:"Gets updates for a long time.", flag:true, why:"Ask until which year. “A long time” could be only two years."},
      " ",
      {t:"Made to be loved, and easy to repair.", flag:true, why:"Ask who can repair it, with which parts and at what price."},
      " ",
      {t:"The screen measures 15.5 centimeters.", flag:false, why:"The size of the screen is a fact, but it has little to do with how long the phone will last."},
      " ",
      {t:"Trade it in every spring for the newest model!", flag:true, why:"You want to keep the phone for six years, and this offer rewards you for changing it every year. Also ask what happens to the old phones."},
      " ",
      {t:"Weighs 180 grams.", flag:false, why:"The weight is a measurement, and you can check it."}
     ]
    },
    {
     id:"t7u8-l7-x7",
     after:8,
     type:"explain",
     q:"Your aunt’s washing machine is seven years old and has stopped. The shop says, “Nobody repairs these. Buy a new one.” What do you suggest to her?",
     size:"3–5 sentences",
     model:"Before you buy a new one, let’s ask one more person. An independent repairer can tell us what is broken and what the part costs. If the repair costs 80 and gives you three more years, that is much cheaper per year than a new machine. If the drum is broken or no parts are sold, a new one may be right. Then we should ask how long its parts will be available, and have the old one collected properly.",
     points:[
      "Suggests a second opinion",
      "Compares the cost per year, or something similar",
      "Says when a new one would be reasonable",
      "Mentions what happens to the old machine"
     ]
    }
   ],
   apply:{
    intro:"Choose one device that you own: a phone, a lamp, a kettle, headphones. It can work or be broken. Nothing has to be opened.",
    tasks:[
     {
      t:"A passport for one device",
      how:[
       "Write what it is and about how old it is.",
       "Find out if spare parts are sold: search for the model name and “spare parts.”",
       "Find one place that could repair it: a shop, a repair café, the maker.",
       "Decide which of the five steps is right for it now, and write why."
      ],
      write:"Device and age… Parts sold?… Who could repair it… My step (1–5)… Because…"
     }
    ],
    proof:"One device, one step, and one reason. If the step is recycling, delete your data first."
   },
   read:[
    {book:"soc", where:"Section 20.3 “The Environment and Society”", note:"See the part about e-waste."},
    {book:"soc", where:"Section 8.1 “Technology Today”", note:"The part on planned obsolescence: making things that won’t last."},
    {book:"datafem", where:"Chapter 7 “Show Your Work”"}
   ],
   sources:[
    {t:"ITU and UNITAR (March 20, 2024), Global e-Waste Monitor 2024: press release", url:"https://www.itu.int/en/mediacentre/pages/pr-2024-03-20-e-waste-recycling.aspx"},
    {t:"European Commission, Directive on repair of goods", url:"https://commission.europa.eu/law/law-topic/consumer-protection-law/directive-repair-goods_en"},
    {t:"European Commission (June 20, 2025), New EU rules for durable, energy-efficient and repairable smartphones and tablets start applying", url:"https://single-market-economy.ec.europa.eu/news/new-eu-rules-durable-energy-efficient-and-repairable-smartphones-and-tablets-start-applying-2025-06-20_en"},
    {t:"Euronews (September 10, 2026), Right to repair: spare parts and services price Europeans out of fixing their gadgets", url:"https://www.euronews.com/2026/09/10/right-to-repair-spare-parts-and-services-price-europeans-out-of-fixing-their-gadgets"},
    {t:"Eunews (September 25, 2026), Right to repair: EU infringement proceedings against Italy and 17 other countries", url:"https://www.eunews.it/en/2026/09/25/right-to-repair-italy-and-17-other-countries-have-failed-to-transpose-the-directive-eu-infringement-proceedings-begin/"},
    {t:"Congress.gov, S. 3821, 119th Congress (2025–2026): Fair Repair Act", url:"https://www.congress.gov/bill/119th-congress/senate-bill/3821/text"},
    {t:"Government of India, Press Information Bureau (May 2025), release on the repairability index", url:"https://pib.gov.in/PressReleasePage.aspx?PRID=2126409"},
    {t:"US Federal Trade Commission (May 2021), Nixing the Fix: An FTC Report to Congress on Repair Restrictions", url:"https://www.ftc.gov/system/files/documents/reports/nixing-fix-ftc-report-congress-repair-restrictions/nixing_the_fix_report_final_5521_630pm-508_002.pdf"},
    {t:"Citi Newsroom, Ghana (July 2021), We didn’t know relocation to Adjen Kotoku included us: Agbogbloshie scrap dealers", url:"https://citinewsroom.com/2021/07/we-didnt-know-relocation-to-adjen-kotoku-included-us-agbogbloshie-scrap-dealers/"},
    {t:"African Arguments (July 2022), Agbogbloshie: A Year after the Violent Demolition", url:"https://africanarguments.org/2022/07/agbogbloshie-a-year-after-the-violent-demolition/"}
   ]
  },
  {
   id:"t7u8-l8",
   title:"What closing the gap takes",
   minutes:60,
   hook:{
    q:"The ITU estimated the cost of bringing everyone in the world online by 2030. How much is it?",
    options:["About $2.6 billion", "About $26 billion", "About $260 billion", "About $2.6 trillion or more"],
    answer:3,
    reveal:"**About $2.6 to 2.8 trillion**, the agency said in 2025. That pays for networks, and also for skills, devices and rules. It is a huge sum, shared by governments, companies and users over years. So the question for this last lesson is: which steps help most, how do we know, and who can take them?"
   },
   goals:[
    "Match a way of closing the gap to the problem that it solves",
    "Describe two communities that built their own networks",
    "Read an evaluation: what worked, for whom, and what got lost",
    "Write a one-page proposal with a test and an honest limit"
   ],
   learn:[
    {
     h:"“Do it yourselves”",
     body:[
      {lead:"Mankosi is a rural area on South Africa’s east coast. In the early 2010s, calls and data there were expensive, and incomes were low."},
      "People in the area worked with researchers from a South African university and started their own network, with small antennas on houses. They formed a cooperative, a business owned by its members, and got permission from the national regulator to run it. Its name is Zenzeleni. In the Xhosa language, this means “do it yourselves.”",
      "In 2017, one of the researchers described it as the country’s first internet provider owned and run by a cooperative. In 2023, a news site reported that it sold unlimited Wi-Fi for 25 rand. A later report gave a price of 35 rand a month, still far below what so much mobile data usually costs.",
      "It isn’t a miracle. Networks like this need repairs, patient volunteers and often some outside money at the start. But it answers the question from lesson 5, “Who asked for it?”, in the best way: the people who use it."
     ]
    },
    {
     h:"Four kinds of help",
     body:[
      "No single measure opens all the doors from lesson 3. Here are the most common ones, with the door each of them opens. A network that its users own or run, like Zenzeleni, is called a **[[tas-community-network|community network]]**.",
      {
       table:[
        ["Measure", "What it opens", "What it doesn’t"],
        ["**New networks**, also run by communities", "A signal, and often a lower price", "Phones, skills, content in your language"],
        [
         "**Public places:** libraries, schools, community centers",
         "Use without your own device, with a person who can help",
         "Use at night, in private, or far from the building"
        ],
        ["**Cheaper devices and data**", "The price door", "Skills. And devices break or are sold"],
        ["**Lessons and local content**", "Skills and language", "Little, if people have no device to practice on"]
       ]
      },
      "In Oaxaca in southern Mexico, Indigenous communities did what Mankosi did, with cell phone networks. Large companies had told villages that there were too few customers. So the villages began to run their own local networks, and an organization of the communities received an official license. In January 2021, it also won a case at Mexico’s Supreme Court: it didn’t have to pay the usual fees for using the airwaves."
     ]
    },
    {
     h:"Public places to get online",
     body:[
      "Public places rarely make headlines. A study led by the University of Washington, published in 2013, looked for several years at libraries, telecenters and internet cafés in countries on different continents.",
      "Its main finding was that these places matter even when more people have their own phones. Users came because they had no other access, and also because they wanted a bigger screen, a better connection, a quiet table or a person to ask. For many, it was where they first touched a computer.",
      "A phone gives you the internet. A library gives you the internet, a chair and a librarian. For a job application, the chair and the librarian can be the part that counts."
     ]
    },
    {
     h:"A test with phones in Tanzania",
     body:[
      "Does it help to give people a phone? Researchers tested this in Tanzania with women in low-income households. Chance decided who received what, and the researchers came back after thirteen months.",
      {
       table:[
        ["What they found", "What it means"],
        [
         "Households in the smartphone group had yearly consumption per person about 20% higher than the comparison group",
         "A phone costs money, and it can also help to earn it"
        ],
        ["The gains were linked to women having control of the phone and using it", "It matters **who** holds the phone"],
        ["At the end, only 34% of the smartphone group still had the handset", "Phones were lost, broken, sold or taken. This made the effect smaller"]
       ]
      },
      "Read the first line and the third line together. The help worked, **and** two thirds of the phones were gone in about a year. A headline could use only one of these and be true. You now know enough to ask for the other.",
      "The study is a working paper about one group in one country. Other places need their own tests."
     ]
    },
    {
     h:"A circle again",
     body:[
      "Good programs have something in common, whether they’re run by a ministry or by twelve neighbors. They go around a loop and are ready to change.",
      {
       fig:"<svg viewBox=\"0 0 340 300\"><defs><marker id=\"t7u8l8-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-sage\" x=\"85\" y=\"8\" width=\"170\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"26.5\" text-anchor=\"middle\">1 Ask</text><text class=\"s\" x=\"170\" y=\"42.5\" text-anchor=\"middle\">which door is closed?</text><rect class=\"d-lup\" x=\"196\" y=\"92\" width=\"136\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"264\" y=\"116.5\" text-anchor=\"middle\">2 Try it small</text><text class=\"s\" x=\"264\" y=\"132.5\" text-anchor=\"middle\">with a comparison</text><rect class=\"d-gold\" x=\"196\" y=\"192\" width=\"136\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"264\" y=\"216.5\" text-anchor=\"middle\">3 Count results</text><text class=\"s\" x=\"264\" y=\"232.5\" text-anchor=\"middle\">not only activity</text><rect class=\"d-gold\" x=\"8\" y=\"192\" width=\"136\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"76\" y=\"216.5\" text-anchor=\"middle\">4 Ask who is</text><text class=\"s\" x=\"76\" y=\"232.5\" text-anchor=\"middle\">still missing</text><rect class=\"d-rose\" x=\"8\" y=\"92\" width=\"136\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"76\" y=\"116.5\" text-anchor=\"middle\">5 Change, stop</text><text class=\"s\" x=\"76\" y=\"132.5\" text-anchor=\"middle\">or grow</text><path class=\"d-ink\" d=\"M222 54L250 88\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l8-a)\"/><path class=\"d-ink\" d=\"M264 150V188\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l8-a)\"/><path class=\"d-ink\" d=\"M194 220H148\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l8-a)\"/><path class=\"d-ink\" d=\"M76 190V152\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l8-a)\"/><path class=\"d-ink\" d=\"M90 90L118 56\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t7u8l8-a)\"/><text class=\"s\" x=\"170\" y=\"282\" text-anchor=\"middle\">Step 4 is the one that reports leave out.</text></svg>",
       alt:"A loop with five steps. 1, ask which door is closed. 2, try it small, with a comparison. 3, count results, not only activity. 4, ask who is still missing. 5, change, stop or grow, and then ask again. Step 4 is the one that reports leave out.",
       cap:"“We trained 5,000 people” is activity. “Three months later, 60% still book online” is a result."
      }
     ]
    },
    {
     h:"Your turn 1: read five figures",
     body:[
      {h:"Your turn 1"},
      "This is the reading practice of the unit. Imagine that a country’s ministry shows these five lines on a slide. For each one, write **use it**, or the question that you’d ask first.",
      {
       ol:[
        "“98% of the population is covered by 4G.”",
        "“Internet use rose from 41% to 47%, in two surveys with the same question.”",
        "“We gave tablets to 20,000 pupils.”",
        "“A plan costs 1.7% of average income.”",
        "“A region with new networks has 9% more small businesses than one without.”"
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Line", "A good answer"],
        ["1", "Covered isn’t connected. How many people **use** it?"],
        ["2", "Use it. The same question in both years makes a fair comparison"],
        ["3", "This is activity. What changed for the pupils, and how many tablets still work?"],
        ["4", "The average hides poor families. What share does it take from their income?"],
        ["5", "Were the regions alike before? The networks may have been built where business was already growing"]
       ]
      },
      "Did line 2 make you suspicious too? That’s healthy, and here the answer is good: same question, two surveys. A critical reader also has to be able to say, “Yes, this one is fine.”"
     ]
    },
    {
     h:"The last places, or the nearest people?",
     body:[
      "Money is limited. Here is a question on which experts and ministers disagree. Should the next money go to places with **no signal**, or to people who have a signal and **don’t use it**?",
      {
       table:[
        ["First the places without a signal", "First the people who are already covered"],
        [
         "Without a network, nothing else can begin: no lessons, no health line, no storm warning",
         "Well over nine in ten people in the world already have a mobile internet signal nearby, most offline people among them"
        ],
        [
         "These places are remote and poor. The market will never go there by itself",
         "The same money reaches many more people when it pays for phones and lessons in covered areas"
        ],
        ["A country owes the same basic services to all its people", "A tower without users loses money and may be switched off"]
       ]
      },
      "Both sides want everyone online. They differ about what comes first, and about what “fair” means: helping those who are **furthest behind**, or helping the **largest number**. Facts such as costs per person can inform this choice. They can’t make it for you."
     ]
    },
    {
     h:"Your turn 2: a one-page proposal",
     body:[
      {h:"Your turn 2"},
      "Imagine a town of 8,000 people with good 4G, a small library and many older residents. The bus company and the clinic have moved to online booking. The town council has money for **one** project this year.",
      "Write a short proposal. Use these six headings: **Problem · Who said so · What we will do · A small test · What we will count · Who may still be left out.**",
      {
       lab:"write",
       tool:"draft",
       task:"t7u8-l8-proposal",
       words:[120, 260],
       t:"A one-page proposal for the town council",
       textLabel:"Your brief",
       prompt:"Write a proposal for one project that helps residents use online services. Use the six headings. Keep it short enough to read aloud in a meeting.",
       text:"**Practice case: a town of 8,000 people**\n\n- 4G everywhere, and a small library with two computers\n\n- Many older residents, and some families who share one phone\n\n- The bus company and the clinic now take bookings online\n\n- Money for one project this year\n\n**Six headings**\n\n1. Problem\n\n2. Who said so\n\n3. What we will do\n\n4. A small test\n\n5. What we will count\n\n6. Who may still be left out",
       rubric:[
        "The problem is about people, not about a missing gadget",
        "It says who named the problem, or how you will ask them",
        "One project, described so that a stranger could picture it",
        "The test is small, has an end date and includes doubters",
        "It counts a result, such as fewer missed visits",
        "It names someone who may still be left out",
        "A person who disagrees with you would call it fair"
       ]
      }
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ex:"**Problem.** Older residents miss clinic visits, because they can’t book online.\n**Who said so.** The clinic’s front desk, and 12 residents whom we asked at the bus stop. We will ask 30 more.\n**What we will do.** A “booking table” in the library, two mornings a week, with a trained helper.\n**A small test.** Eight weeks. We compare with the eight weeks before, and with the next town.\n**What we will count.** Missed visits, and how many visitors book alone the second time.\n**Who may still be left out.** People who can’t leave home. For them, the clinic keeps one phone line.",
       label:"Model answer"
      },
      "Yours may choose cheaper phones, evening lessons or a van with Wi-Fi. The project isn’t what makes a proposal good. Look at the fifth and sixth headings: they show the council that you’ve thought past the opening day."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**In your library:** ask what people come to the computers for. The answer may surprise you.",
        "**In local elections and budgets:** “fast internet for all” can mean cables, prices, lessons or a photo. Ask which.",
        "**In charity reports:** look for step 4, who is still missing.",
        "**In your own circle:** one patient hour with a neighbor is also a program. Come back in a month and ask if it lasted."
       ]
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["Once there is a signal, the job is done", "For most people who are offline, the signal is already there"],
        ["Only big companies can run a network", "Communities in South Africa and Mexico do, with permission and technical help"],
        ["Give everyone a phone and the gap closes", "It can help a lot. Phones also break, get sold or change hands"],
        ["If a project can’t reach everyone, it’s a failure", "Say who is missing, and plan the next step for them"]
       ]
      },
      "You have reached the end of this unit. If you keep one habit from it, take this one: **after every number, ask who isn’t in it.**"
     ]
    },
    {
     h:"Key terms",
     body:[
      {
       terms:["tas-community-network", "tas-usage-gap", "tas-meaningful-connectivity", "tas-pilot-test"]
      }
     ]
    }
   ],
   try:[
    {
     id:"t7u8-l8-x1",
     after:1,
     type:"match",
     q:"Match each problem with the best solution.",
     pairs:[
      ["A valley has no signal at all", "A new network, perhaps run by the community", "People in the valley need a signal before anything else can help them."],
      ["Teenagers share one old phone and need to write job applications", "Computers and a helper in the library", "It’s easier to write an application on a big screen, with a person nearby who can help."],
      [
       "Farmers have phones, and weather advice exists only in a foreign language",
       "Advice in their language, also as voice messages",
       "The farmers have phones, but they can’t understand the advice."
      ],
      [
       "Families can use the internet well, and a phone costs three months’ pay",
       "Cheaper or used phones",
       "These families have the skills, but a phone is too expensive for them."
      ]
     ]
    },
    {
     id:"t7u8-l8-x2",
     after:3,
     type:"number",
     q:"A program gives 500 women a phone. After a year, 34% still have it. How many phones are **no longer** with them?",
     answer:330,
     tol:0,
     unit:"phones",
     why:"34% of 500 is 170, so 170 women still have their phone. 500 − 170 = **330** phones are gone.",
     wrongs:[
      {v:170, tol:0, why:"You found how many women still have the phone. The question asks for the others."},
      {v:34, tol:0, why:"34 is the percentage of phones that the women still have. Turn it into a number of phones."}
     ],
     hint2:"Find the number that is still there first."
    },
    {
     id:"t7u8-l8-x3",
     after:3,
     type:"mcq",
     q:"Which sentence reports the study in Tanzania most fairly?",
     options:[
      {t:"“Phones for women fail: two out of three handsets were gone within about a year.”", why:"It’s true that many phones were gone. But the group with smartphones also had higher consumption, and this sentence leaves that out."},
      {t:"“Smartphones raised consumption by about 20%, but most handsets were gone after a year.”", ok:true, why:"This sentence tells readers about the gain and also about the loss."},
      {t:"“Every poor household in the world would be 20% richer if it had a smartphone.”", why:"This was one study in one country. It can’t tell us about every poor household in the world."},
      {t:"“Researchers gave women phones in Tanzania, and the results were interesting to many people.”", why:"Readers don’t learn what happened in the study."}
     ]
    },
    {
     id:"t7u8-l8-x4",
     after:4,
     type:"sort",
     q:"Activity or result?",
     buckets:["Activity", "Result"],
     items:[
      {t:"40 lessons were held in six villages", b:0, why:"The program gave lessons. You don’t know yet what they changed."},
      {t:"Seven in ten visitors now book the bus without help", b:1, why:"People can do something now that they needed help with before."},
      {t:"1,200 used phones were repaired and given away", b:0, why:"It’s impressive work, but we don’t know yet what people did with the phones."},
      {t:"Missed clinic visits fell from 14% to 8%, and stayed at 14% in the next town", b:1, why:"Fewer visits were missed, and you can compare this with the next town, where nothing changed."},
      {t:"The website had 50,000 visits in its first week", b:0, why:"Many people visited the website, but did they find what they needed?"}
     ]
    },
    {
     id:"t7u8-l8-x5",
     after:7,
     type:"sort",
     q:"Where should money go first: to places without a signal, or to people who have one but aren’t online? Sort the arguments.",
     buckets:["First places without a signal", "First people already covered"],
     items:[
      {t:"“A storm warning can’t reach a valley without a network.”", b:0, why:"This side worries about the safety of people in remote places."},
      {t:"“For the price of one mountain tower, we can train 900 people in town.”", b:1, why:"This side looks at how many people it can help with the same money."},
      {t:"“Companies will build in the cities anyway. Public money should go where they won’t.”", b:0, why:"This side says that companies won’t build in these places, so the public should."},
      {t:"“Thousands of families here have a signal and own no phone.”", b:1, why:"This side points to the usage gap: people who have a signal but don’t go online."}
     ]
    },
    {
     id:"t7u8-l8-x6",
     after:6,
     type:"spot",
     q:"Practice text: a report about a program. Tap the parts that leave something important out.",
     ask:"leaves something out",
     parts:[
      {t:"We opened 12 internet rooms in rural schools.", flag:false, why:"The report says clearly what the program did."},
      " ",
      {t:"The program was a complete success.", flag:true, why:"The report calls it a success, but it doesn’t say what was measured."},
      " ",
      {t:"Pupils’ skills improved from 40 to 55 points in one year.", flag:true, why:"Maybe pupils in schools without a room improved too. The report needs a comparison."},
      " ",
      {t:"Four rooms were closed for at least a month, because repairs took too long.", flag:false, why:"The report tells readers about a problem that the program had."},
      " ",
      {t:"Everyone in the area can now go online.", flag:true, why:"Can they go online at night too, or if they aren’t pupils? Ask who is still missing."},
      " ",
      {t:"We asked 60 parents what they would change.", flag:false, why:"The program asks people again, and this is part of the circle."}
     ]
    },
    {
     id:"t7u8-l8-x7",
     after:7,
     type:"explain",
     q:"A friend says, “It’s simple: build towers everywhere, and everyone will be online.” Another says, “Forget towers, teach people.” Explain what each one sees, and what each one misses.",
     size:"3–5 sentences",
     model:"The first friend sees something true: without a signal, a village can’t start at all, and companies often won’t build where there are few customers. But most offline people already have a signal, so towers alone won’t reach them. The second friend sees that price, skills and language stop many more people. But lessons don’t help in a valley with no network. So I would ask in each place which door is closed, and spend the money there.",
     points:["Gives the strong point of each friend", "Gives what each one misses", "Mentions that most offline people have a signal", "Doesn’t declare one of them stupid"]
    }
   ],
   apply:{
    intro:"Think of one real person who has trouble with an online service: a neighbor, a relative, a customer, or you. Don’t write their name.",
    tasks:[
     {
      t:"A program for one person",
      how:[
       "Which door is closed: price, skills, language or design? If you don’t know, ask.",
       "Choose one small step for the next two weeks.",
       "Decide what you will count or notice.",
       "Come back after a month, and write what lasted."
      ],
      write:"The door… My small step… What I’ll look for… After a month…"
     }
    ],
    proof:"One step, one thing to look for, and a date to come back."
   },
   read:[
    {book:"osecon", where:"Section 13.3 “Public Goods”", note:"Why some useful things need shared money. Decide for yourself how well the internet fits."},
    {book:"ituff26", where:"“Mobile network coverage” and “Mobile phone ownership”", note:"Compare coverage, phones and use for one group of countries."}
   ],
   sources:[
    {t:"The Conversation (November 2017), How a rural community built South Africa’s first ISP owned and run by a cooperative", url:"https://theconversation.com/how-a-rural-community-built-south-africas-first-isp-owned-and-run-by-a-cooperative-87448"},
    {t:"News24 (July 6, 2023), R25 for uncapped Wi-Fi: Zenzeleni Networks bridging digital divide in rural SA", url:"https://www.news24.com/news24/tech-and-trends/news/r25-for-uncapped-wifi-zenzeleni-networks-bridging-digital-divide-in-rural-sa-20230706"},
    {t:"MyBroadband, South African village that built its own ISP with uncapped Wi-Fi for R35 per month", url:"https://mybroadband.co.za/news/fibre/638514-south-african-village-that-built-its-own-isp-with-uncapped-wi-fi-for-r35-per-month.html"},
    {t:"Global Voices (January 27, 2021), Indigenous-led telecommunications organization wins historic legal battle in Mexico", url:"https://globalvoices.org/2021/01/27/indigenous-led-telecommunications-organization-wins-historic-legal-battle-in-mexico/"},
    {t:"La Jornada (January 13, 2021), Pueblos indígenas deben estar exentos de pago de derechos: SCJN (in Spanish)", url:"https://jornada.com.mx/notas/2021/01/13/politica/pueblos-indigenas-deben-estar-excentos-del-pago-de-la-lfd-scjn"},
    {t:"Roessler, P. and others (2021), The economic impact of mobile phone ownership: Results from a randomized controlled trial in Tanzania, CSAE Working Paper 2021-05, University of Oxford", url:"https://ora.ox.ac.uk/objects/uuid:2877ad95-64e5-4309-bbd5-40f862f62187"},
    {t:"University of Washington (July 10, 2013), Global study stresses importance of public Internet access", url:"https://www.washington.edu/news/2013/07/10/global-study-stresses-importance-of-public-internet-access/"},
    {t:"ITU (September 2025), Connecting Humanity Action Blueprint: press release", url:"https://www.itu.int/en/mediacentre/Pages/PR-2025-09-01-Connecting-Humanity.aspx"},
    {t:"ITU (November 2026), Facts and Figures 2026: Mobile network coverage", url:"https://www.itu.int/itu-d/reports/statistics/wp-content/uploads/sites/5/2026/11/ITUFactsAndFigures2026.pdf"}
   ]
  }
 ],
 bank:[
  {
   id:"t7u8-q01",
   lesson:"t7u8-l1",
   level:1,
   q:"What does the ITU’s figure for “internet users” count?",
   options:[
    {t:"People who pay for an internet connection at home", why:"Many users have no connection at home. If you borrow a phone or use a library computer, you count too."},
    {t:"People who went online in the last three months", ok:true, why:"The ITU counts everyone who went online in this time, from any place and on any device."},
    {t:"People who own a smartphone and have an email address", why:"You don’t need a smartphone or an email address to count as a user."},
    {t:"People who go online on most days of the week", why:"The ITU doesn’t ask how many days a week you go online."}
   ]
  },
  {
   id:"t7u8-q02",
   lesson:"t7u8-l1",
   level:1,
   q:"What is the **usage gap**?",
   options:[
    {t:"The difference between fast and slow connections in one town", why:"The speed of a connection is a question of quality. The usage gap is about people who have a signal and don’t go online."},
    {t:"The number of people who are outside the area of any signal", why:"People without any signal are in the coverage gap."},
    {t:"The hours that young people spend online more than older people", why:"The hours tell you how long people are online. The usage gap compares who has a signal with who uses it."},
    {t:"People who have a signal but don’t use mobile internet", ok:true, why:"These people are covered by a network, but they aren’t connected to the internet."}
   ]
  },
  {
   id:"t7u8-q03",
   lesson:"t7u8-l1",
   level:2,
   q:"A minister says, “98% of our people have access.” The figure comes from a map of phone towers. What can you be sure of?",
   options:[
    {t:"Most people should be able to get a signal", ok:true, why:"A map of towers shows where people should get a signal. It can’t show who has a phone, who can pay or who goes online."},
    {t:"Most people went online in the last three months", why:"The map only shows towers. It doesn’t say what people did."},
    {t:"Most families have a good connection at home", why:"The signal may be weak inside the house, or the family may not have a phone."},
    {t:"Most people can afford the data they need", why:"You can’t see any prices on a map of towers."}
   ]
  },
  {
   id:"t7u8-q04",
   lesson:"t7u8-l1",
   level:2,
   q:"Country X has 100 million people, and 90% are online. Country Y has 5 million people, and 30% are online. Which statement is true?",
   options:[
    {t:"Y has more people offline, because its share is much lower", why:"Y has 3.5 million people offline, and X has 10 million."},
    {t:"X has the wider gap by share and also by number of people", why:"X has more people offline, but Y’s share is worse: 70% are offline, against 10% in X."},
    {t:"X has more people offline, and Y has a larger share offline", ok:true, why:"X has 10 million people offline, and Y has 3.5 million. But that is only 10% of X and 70% of Y. Both facts matter."},
    {t:"The two countries can’t be compared, because one is bigger", why:"You can compare them if you look at both the number and the share."}
   ]
  },
  {
   id:"t7u8-q05",
   lesson:"t7u8-l1",
   level:3,
   q:"A report from 2025 says that 6.0 billion people were online in 2025. The 2026 edition says 6.1 billion for the same year. What is the best reading?",
   options:[
    {t:"One of the two editions contains a typing mistake", why:"Typing mistakes can happen, but there’s a more common reason for a change like this."},
    {t:"New data came in, and the older estimate was corrected", ok:true, why:"When new surveys arrive, estimates are updated. Take both years from the newest edition."},
    {t:"The agency changed the past to show faster progress", why:"If the figure for 2025 is higher, the growth in 2026 looks smaller, not bigger."},
    {t:"100 million people went online between the two reports", why:"Both figures are for 2025, so they don’t show a change over time."}
   ]
  },
  {
   id:"t7u8-q06",
   lesson:"t7u8-l1",
   level:3,
   q:"Edition A of a report calls small towns “rural.” Edition B calls them “urban.” Rural internet use is 50% in A and 58% in B. What can you conclude?",
   options:[
    {t:"Rural people gained eight percentage points", why:"The small towns moved from “rural” to “urban.” This may explain part of the change, or all of it."},
    {t:"Edition B is wrong, because it changed its method", why:"The new method may even be better. You just can’t compare its numbers with the old ones."},
    {t:"Small towns have fewer internet users than villages have", why:"The figures don’t compare small towns with villages."},
    {t:"You need both years in one edition before you compare", ok:true, why:"In one edition, “rural” means the same thing for both years, so you can see a real change."}
   ]
  },
  {
   id:"t7u8-q07",
   lesson:"t7u8-l2",
   level:1,
   q:"Why isn’t “before and after” enough to show that a technology worked?",
   options:[
    {t:"Because people can’t remember how life was before", why:"People do forget things. But even with perfect records, there would still be a bigger problem."},
    {t:"Because technology always needs ten years to show effects", why:"Some effects come quickly. And even if you wait longer, the main problem is still there."},
    {t:"Because other things may have changed too", ok:true, why:"Prices, the weather or a new road can also change during this time, and they may be the real reason."},
    {t:"Because numbers from before the technology are always wrong", why:"Old numbers can be good. The problem is that other things happen between the two dates."}
   ]
  },
  {
   id:"t7u8-q08",
   lesson:"t7u8-l2",
   level:1,
   q:"Why do researchers sometimes choose **by chance** who gets a new technology first?",
   options:[
    {t:"So that the groups are alike at the start", ok:true, why:"If the groups are alike at the start, a later difference is more likely to come from the technology."},
    {t:"So that nobody can complain that the choice was unfair", why:"It’s nice if people think that the choice is fair, but the researchers need a fair comparison."},
    {t:"So that the study is cheaper than an ordinary survey", why:"These studies are often expensive, so money isn’t the reason."},
    {t:"So that the people who want it most get it first", why:"A choice by chance doesn’t look at who wants the technology most."}
   ]
  },
  {
   id:"t7u8-q09",
   lesson:"t7u8-l2",
   level:2,
   q:"After a bus company starts an app, 15% more people ride its buses. In a similar city without the app, 11% more people ride. How large may the app’s effect be?",
   options:[
    {t:"15 percentage points", why:"The other city has no app, and more people ride there too. So the app can’t explain the whole 15."},
    {t:"26 percentage points", why:"You added the two numbers. Subtract them to find what the app may have changed."},
    {t:"11 percentage points", why:"This is the change in the city without the app."},
    {t:"4 percentage points", ok:true, why:"15 − 11 = 4. The other 11 points probably had other causes, because they also happened without an app."}
   ]
  },
  {
   id:"t7u8-q10",
   lesson:"t7u8-l2",
   level:2,
   q:"A 2015 review found that captions help people understand and remember videos. A video site adds automatic captions with many mistakes in names and numbers. What does the review tell you about these?",
   options:[
    {t:"They will help everyone, because all captions help", why:"Wrong names and numbers can mislead people. The review doesn’t say that all captions help."},
    {t:"Not much, because captions full of mistakes are another case", ok:true, why:"The review’s results are about good captions. You can’t just use them for captions full of mistakes."},
    {t:"They will help only viewers who can’t hear the sound", why:"Viewers who can’t hear the sound may suffer most from the mistakes."},
    {t:"They are illegal, because the review set a legal standard", why:"A review of studies can’t make anything illegal, because it isn’t a law."}
   ]
  },
  {
   id:"t7u8-q11",
   lesson:"t7u8-l2",
   level:3,
   q:"A phone company opens shops in towns where incomes are already rising fast. Later, those towns are richer than others. What is the main problem with saying “our shops did this”?",
   options:[
    {t:"The company should have asked customers if they were happy", why:"Customers may be happy, but this doesn’t show why incomes rose."},
    {t:"The towns were already on a different path before the shops", ok:true, why:"The company chose towns that were already growing, so they were different from the others before the shops came."},
    {t:"Shops can never change the income of a whole town", why:"Maybe a shop can do this. But you can’t show it with this comparison."},
    {t:"The company should have opened more shops in each of the towns", why:"The comparison would still have the same mistake, even with more shops."}
   ]
  },
  {
   id:"t7u8-q12",
   lesson:"t7u8-l2",
   level:3,
   q:"Two teams study the same technology. Team 1 finds a large benefit, and Team 2 finds a small one. Both studies are careful. What is the best short summary?",
   options:[
    {t:"“The technology works very well, as Team 1 has shown.”", why:"This summary doesn’t mention what Team 2 found."},
    {t:"“Nobody knows if the technology does anything.”", why:"Both teams found a benefit. They only disagree about how large it is."},
    {t:"“It seems to help. How much is still debated.”", ok:true, why:"The sentence says what both teams found, and also where they differ."},
    {t:"“Team 2 is right, because small effects are more realistic.”", why:"A small effect isn’t always closer to the truth. You’d have to compare the two methods."}
   ]
  },
  {
   id:"t7u8-q13",
   lesson:"t7u8-l3",
   level:1,
   q:"A UN target says that basic internet should be affordable. What does it compare the price of a basic plan with?",
   options:[
    {t:"Average monthly income per person", ok:true, why:"The plan should cost less than 2% of what people earn on average in a month."},
    {t:"The price of the same plan in rich countries", why:"If you only compare prices, you don’t see how much people earn."},
    {t:"The price of a new smartphone in that country", why:"The target doesn’t include the phone, although it often costs more than the plan."},
    {t:"The amount a government spends on phone networks each year", why:"The target looks at what people pay, not at what the government spends."}
   ]
  },
  {
   id:"t7u8-q14",
   lesson:"t7u8-l3",
   level:1,
   q:"Which list names the four “doors” of this lesson?",
   options:[
    {t:"Speed, color, distance and age", why:"Some of these can matter, for example speed, but they aren’t the four barriers in the lesson."},
    {t:"Phones, tablets, laptops and televisions", why:"These are all devices. A device is only one part of the price door."},
    {t:"Price, skills, language and design", ok:true, why:"Someone may have a signal, but each of these four things can still stop them."},
    {t:"Coverage, cables, towers and satellites", why:"These things bring a signal. The four doors are about what stops people who already have one."}
   ]
  },
  {
   id:"t7u8-q15",
   lesson:"t7u8-l3",
   level:2,
   q:"A UN target says basic internet should cost less than 2% of average monthly income. A plan costs 5 a month. The average income is 400, and a farm worker earns 100. Which statement is right?",
   options:[
    {t:"The plan is under the 2% line for both of them", why:"The worker earns 100, and 5 ÷ 100 = 5%. This is over the line."},
    {t:"It meets the target on average, but costs the worker 5%", ok:true, why:"For the average person, 5 ÷ 400 = 1.25%, which is under the line. The worker pays 5%, and this is well above it."},
    {t:"It misses the target, because one person pays more than 2%", why:"The target looks at the average income, so this country meets it."},
    {t:"It costs both of them the same share, because the price is the same", why:"The price is the same, but the share depends on what a person earns."}
   ]
  },
  {
   id:"t7u8-q16",
   lesson:"t7u8-l3",
   level:2,
   q:"A library offers free computers, and few older visitors use them. Staff ask why. Most say, “I’m afraid of breaking something.” What should the library try first?",
   options:[
    {t:"Newer computers with larger memory", why:"The visitors didn’t complain about the computers."},
    {t:"A lower price for printing", why:"The visitors didn’t talk about prices."},
    {t:"A poster that lists the computers’ features", why:"A poster gives people information, but they’ll still be afraid."},
    {t:"A weekly hour with a patient helper", ok:true, why:"These visitors need skills and confidence. When they practice with a helper, they can lose their fear."}
   ]
  },
  {
   id:"t7u8-q17",
   lesson:"t7u8-l3",
   level:3,
   q:"A government cuts the price of data by half. A year later, internet use has hardly changed. Which explanation is best?",
   options:[
    {t:"People don’t like cheap things, because they expect low quality", why:"Nothing in this case shows that people avoid data because it is cheap."},
    {t:"Something else still kept people offline, such as phone prices or skills", ok:true, why:"If something else is stopping people, cheaper data doesn’t change much."},
    {t:"The signal must have become weaker in the same year", why:"The signal could be weaker, but the question doesn’t mention it."},
    {t:"A year is always too short to see any change in use", why:"A year can be enough. In 2026, the poorest countries gained users quickly."}
   ]
  },
  {
   id:"t7u8-q18",
   lesson:"t7u8-l3",
   level:3,
   q:"Two teams want to help speakers of a language that is mostly spoken and rarely written. Team A will translate the government website. Team B will record the main information as short voice messages. Which is the better start, and why?",
   options:[
    {t:"A, because official information has to be written to be true", why:"Official information can also be spoken. It’s just as true in a recording."},
    {t:"A, because translation is the only way to open the language door", why:"A translation only helps people who can read the language, and this one is rarely written."},
    {t:"B, because the listeners don’t need to read the language", ok:true, why:"People speak this language and rarely read it, so voice messages fit. A written version can come later."},
    {t:"B, because voice messages never use any mobile data", why:"Voice messages do use data, so it’s a good idea to keep them short."}
   ]
  },
  {
   id:"t7u8-q19",
   lesson:"t7u8-l4",
   level:1,
   q:"What does a gender parity score of 1 mean for internet use?",
   options:[
    {t:"Only one woman in the group is online", why:"The score doesn’t count people. It’s the ratio of two shares."},
    {t:"Every woman and every man in the group is online", why:"The two shares only have to be equal. They could both be 30%, for example."},
    {t:"Women and men are equally likely to be online", ok:true, why:"If the shares are equal, the women’s share divided by the men’s share is 1."},
    {t:"One percentage point separates women and men", why:"This would be a gap in percentage points, and the score is a ratio."}
   ]
  },
  {
   id:"t7u8-q20",
   lesson:"t7u8-l4",
   level:1,
   q:"What is NVDA?",
   options:[
    {t:"A game that teaches children to write programs", why:"NVDA isn’t a game. It reads aloud what is on a computer’s screen."},
    {t:"A test that finds errors on web pages", why:"WebAIM, an accessibility group, runs a test like this. NVDA is a tool for people who use a computer."},
    {t:"A law about accessible shops in Europe", why:"The law about accessible shops is the European Accessibility Act."},
    {t:"A free screen reader started by two blind programmers", ok:true, why:"The two programmers made it because the common screen readers were too expensive."}
   ]
  },
  {
   id:"t7u8-q21",
   lesson:"t7u8-l4",
   level:2,
   q:"In a country, 80% of men and 60% of women use mobile internet. Which sentence is correct?",
   options:[
    {t:"Women are 25% less likely than men to use it", ok:true, why:"60 ÷ 80 = 0.75, so women’s use is a quarter lower than men’s. In percentage points, the gap is 20."},
    {t:"Women are 20% less likely than men to use it", why:"The gap is 20 percentage **points**. To say how much less likely women are, compare 60 with 80, and you get 25%."},
    {t:"Women are 60% less likely than men to use it", why:"60% is the share of women who use it, not the gap."},
    {t:"Women are 75% less likely than men to use it", why:"Women’s use is 75% of men’s. The question is how much is missing."}
   ]
  },
  {
   id:"t7u8-q22",
   lesson:"t7u8-l4",
   level:2,
   q:"A museum’s ticket machine speaks its instructions, has large text and has a button to call staff. Who gains?",
   options:[
    {t:"Only blind visitors, because the machine speaks", why:"The machine does help blind visitors, but the large text and the staff button help many others."},
    {t:"Many people, such as blind, older or first-time visitors", ok:true, why:"When a design is made for a few people, it often makes things easier for many more."},
    {t:"Only the staff, because nobody will need to ask them anything", why:"Visitors will still call the staff, because the machine has a button for it."},
    {t:"Nobody, because most people buy their tickets online", why:"Many people still buy their tickets at the door, and they’ll use the machine."}
   ]
  },
  {
   id:"t7u8-q23",
   lesson:"t7u8-l4",
   level:3,
   q:"A country’s report says, “There is no disability gap in internet use.” The survey never asked about disability. What follows?",
   options:[
    {t:"The gap is small, or the survey would have noticed it", why:"The survey never asked about disability, so it couldn’t notice a gap."},
    {t:"The country treats everyone in exactly the same way", why:"The survey doesn’t show how people are treated."},
    {t:"The report is a lie, and all its other numbers are false too", why:"The country can’t know if this claim is true, but its other numbers may still be right."},
    {t:"The report can’t support this claim either way", ok:true, why:"Nobody asked, so there’s no data. The gap may be large or small, or there may be none."}
   ]
  },
  {
   id:"t7u8-q24",
   lesson:"t7u8-l4",
   level:3,
   q:"A bank closes its counters. It says that 97% of transactions are already online. What is the most useful question to ask?",
   options:[
    {t:"How many **people** still need a counter or a helper?", ok:true, why:"The bank counted transactions, not people. Some people may make only a few transactions and need the counter for all of them."},
    {t:"Why aren’t the other 3% of transactions online yet?", why:"The answer may be useful, but the question assumes that everyone should go online."},
    {t:"Are the bank’s app and website available in dark colors?", why:"This is a small question about design. It doesn’t tell you who can’t use the bank anymore."},
    {t:"How many transactions do other banks have online?", why:"Other banks’ numbers don’t show what will happen to these customers."}
   ]
  },
  {
   id:"t7u8-q25",
   lesson:"t7u8-l5",
   level:1,
   q:"The PlayPump was a water pump that children turned by playing. What was UNICEF’s main advice about it in 2007?",
   options:[
    {t:"Ask communities first, and offer it as one choice", ok:true, why:"UNICEF didn’t say that the pump was useless. It said that communities should be able to choose."},
    {t:"Stop all water projects in southern Africa", why:"People really needed water, and the report didn’t say that projects should stop."},
    {t:"Build more of them, and build them faster", why:"The report recommended a test phase outside South Africa, not faster growth."},
    {t:"Pay the children for each hour on the wheel", why:"The report didn’t recommend anything like this."}
   ]
  },
  {
   id:"t7u8-q26",
   lesson:"t7u8-l5",
   level:1,
   q:"Which skill clearly improved in the Peruvian schools that got laptops?",
   options:[
    {t:"Reading", why:"The study found no significant effect on school performance, and reading is part of that."},
    {t:"Mathematics", why:"The study found no significant effect on school performance, and mathematics is part of that."},
    {t:"Thinking skills in general", why:"The study found no significant change in thinking skills."},
    {t:"Using a computer", ok:true, why:"The pupils had laptops, and they learned to use them."}
   ]
  },
  {
   id:"t7u8-q27",
   lesson:"t7u8-l5",
   level:2,
   q:"An office buys a new scanner. The person who scans documents every day says that the old one was faster. Which question was forgotten?",
   options:[
    {t:"How much will the scanner cost in total?", why:"The cost matters, but this person noticed something else."},
    {t:"What was here before, and was it better?", ok:true, why:"Nobody asked how well the old scanner worked. It was faster at the work that this person does every day."},
    {t:"Which color fits the office?", why:"Nobody complained about how the scanner looks."},
    {t:"How long is the guarantee?", why:"A guarantee is useful, but it doesn’t explain why the work is slower now."}
   ]
  },
  {
   id:"t7u8-q28",
   lesson:"t7u8-l5",
   level:2,
   q:"A charity can test a water filter in 5 homes or buy 5,000 today at a discount. Why might the test be cheaper, even without the discount?",
   options:[
    {t:"Tests are always free for charities", why:"A test does cost something, but it can save much more."},
    {t:"Five homes need the same number of filters as 5,000", why:"If each home gets a filter, five homes need far fewer than 5,000."},
    {t:"If people don’t use it, 5 filters are wasted and not 5,000", ok:true, why:"With a small test, a mistake costs the charity 5 filters and not 5,000."},
    {t:"Companies give larger discounts after a test", why:"A company might give a larger discount later, but nobody can count on it."}
   ]
  },
  {
   id:"t7u8-q29",
   lesson:"t7u8-l5",
   level:3,
   q:"A project gave solar radios to villages. The makers report, “99% of the radios still work after two years.” What is missing?",
   options:[
    {t:"Whether people use them, and for what", ok:true, why:"A radio can work well and still lie in a drawer."},
    {t:"Whether the radios have a good guarantee", why:"99% of the radios work, so the guarantee isn’t the main question."},
    {t:"Whether the other 1% can be repaired cheaply", why:"Only a few radios are broken. We still don’t know if the other 99% help anyone."},
    {t:"Whether solar power is better than batteries", why:"Batteries are another topic. We want to know what the radios changed for people."}
   ]
  },
  {
   id:"t7u8-q30",
   lesson:"t7u8-l5",
   level:3,
   q:"Two reports describe one failed school project. Report A: “Another example of wasted money.” Report B: “It didn’t improve reading. It showed that teachers need a year of support, and the next program begins with that.” What makes B more useful?",
   options:[
    {t:"It is more polite about the people in charge", why:"The report may be more polite, but this alone doesn’t help the next school."},
    {t:"It hides the failure behind positive words", why:"Report B says clearly that reading didn’t improve."},
    {t:"It names the cause and what will change", ok:true, why:"The project failed, but the next team can learn from it, because the report says why and what to do next."},
    {t:"It proves that the next program will work", why:"Report B can’t prove this. The next program will have to be checked too."}
   ]
  },
  {
   id:"t7u8-q31",
   lesson:"t7u8-l6",
   level:1,
   q:"When we count the water a data center uses, what is **indirect** water?",
   options:[
    {t:"Water that a data center takes from a river without a permit", why:"A missing permit is a question of law. It doesn’t make the water indirect."},
    {t:"Water that flows through the pipes and is used again", why:"This water goes around inside the site, so it’s direct."},
    {t:"Rain that falls on the roof of the building", why:"Rain on the roof isn’t used to run the computers."},
    {t:"Water used to make the electricity for the site", ok:true, why:"This water is used at power stations, and they’re often far away."}
   ]
  },
  {
   id:"t7u8-q32",
   lesson:"t7u8-l6",
   level:1,
   q:"Which task needs the most energy, according to the IEA?",
   options:[
    {t:"Making a video with AI", ok:true, why:"A heavy task like this can take hundreds or thousands of times more energy than a short text answer."},
    {t:"Asking an AI for a short text answer", why:"A short text answer needs only a little energy."},
    {t:"Asking an AI for a synonym", why:"A synonym is also a short text task."},
    {t:"Asking an AI to correct one sentence", why:"One sentence is a short text task, and these need the least energy."}
   ]
  },
  {
   id:"t7u8-q33",
   lesson:"t7u8-l6",
   level:2,
   q:"A report says, “Our water use **per task** fell by 20%.” In the same year, the number of tasks doubled. What happened to the total?",
   options:[
    {t:"It fell by 20%", why:"The 20% is for each task. But the number of tasks changed as well."},
    {t:"It stayed the same, because the two changes cancel out", why:"The two changes don’t cancel out: 0.8 × 2 = 1.6, not 1."},
    {t:"It rose by 60%", ok:true, why:"Each task uses 0.8 of the old amount, and there are twice as many tasks. 0.8 × 2 = 1.6 times the old total."},
    {t:"It doubled, because better technology makes no difference", why:"It would have doubled if each task still used the same amount of water. Because of the saving, it’s only 1.6 times as much."}
   ]
  },
  {
   id:"t7u8-q34",
   lesson:"t7u8-l6",
   level:2,
   q:"A company moves its data center from cooling with water to cooling with air. What should a careful reader ask next?",
   options:[
    {t:"Is air cheaper to buy than water in this region?", why:"Air is free, but the machines that move it cost money."},
    {t:"Will the site need more electricity now, and from where?", ok:true, why:"Cooling with air can need more power, and the power stations may use water."},
    {t:"Will the computers inside the building become slower?", why:"The new cooling still keeps the computers safe. The public needs to know what else changes."},
    {t:"Can the building still be called a data center?", why:"A data center can use any kind of cooling and still be a data center."}
   ]
  },
  {
   id:"t7u8-q35",
   lesson:"t7u8-l6",
   level:3,
   q:"A town is deciding on a data center. Speaker A: “Data centers use under 2% of the world’s electricity.” Speaker B: “In our region they use a fifth, and the power network is full.” Which reply is best?",
   options:[
    {t:"“A is right, because the world is bigger than one region.”", why:"The figure for the world can’t tell you if one region’s network is full."},
    {t:"“Both can be right. For this decision, the local figure matters more.”", ok:true, why:"A talks about the world, and B talks about the region. The new site would use the region’s network, so that figure matters more here."},
    {t:"“B is wrong, because a fifth is more than 2%.”", why:"One region can be far above the world’s share. Ireland is an example."},
    {t:"“Neither is useful, because nobody can measure electricity use.”", why:"Meters measure electricity use. Ireland’s statistics office publishes the figures every year."}
   ]
  },
  {
   id:"t7u8-q36",
   lesson:"t7u8-l6",
   level:3,
   q:"A town must decide on a data center. Which fact would help **both** sides most?",
   options:[
    {t:"What the company’s director earns per year", why:"The director’s pay may be interesting, but it says nothing about water, power or taxes."},
    {t:"The number of messages against the project on social media", why:"The messages show how some people feel. They don’t show what the project would do."},
    {t:"How many data centers there are in the whole world", why:"The number for the whole world doesn’t tell the town what will happen there."},
    {t:"A similar site’s water and tax figures over three years", ok:true, why:"These are real results from a similar place. They may support one side’s case or weaken it."}
   ]
  },
  {
   id:"t7u8-q37",
   lesson:"t7u8-l7",
   level:1,
   q:"What is **parts pairing**?",
   options:[
    {t:"Selling two spare parts together at a lower price", why:"Two parts at a lower price are just a special offer in a shop."},
    {t:"Software that accepts only parts matched by the maker", ok:true, why:"With parts pairing, a phone may refuse a good part or show a warning."},
    {t:"Sharing one charger between two different devices", why:"You can share a charger, but this doesn’t stop anyone from repairing a device."},
    {t:"Using parts from two broken phones to make one that works", why:"Repairers do this, and parts pairing can stop them."}
   ]
  },
  {
   id:"t7u8-q38",
   lesson:"t7u8-l7",
   level:1,
   q:"Which step usually saves the most value for a phone that works but has a weak battery?",
   options:[
    {t:"Changing the battery", ok:true, why:"The phone needs one new part, and everything else stays in use."},
    {t:"Recycling it", why:"When a phone is recycled, only some of the metals come back."},
    {t:"Leaving it in a drawer", why:"Nobody uses the phone in the drawer, and nobody can use its metals either."},
    {t:"Exchanging it for a newer model", why:"The maker has to produce a whole new phone."}
   ]
  },
  {
   id:"t7u8-q39",
   lesson:"t7u8-l7",
   level:2,
   q:"A repair for a coffee machine costs 45 and should give three more years. A new one costs 200 and should last five years. What is the cost per year of each?",
   options:[
    {t:"45 for the repair and 200 for the new one", why:"These are the prices. Divide each one by the years of use."},
    {t:"135 for the repair and 1,000 for the new one", why:"You multiplied. The price is spread over the years, so divide."},
    {t:"15 for the repair and 40 for the new one", ok:true, why:"45 ÷ 3 = 15 a year for the repair, and 200 ÷ 5 = 40 a year for the new one."},
    {t:"15 for the repair and 25 for the new one", why:"You got the repair right, but check the new one again: 200 ÷ 5 is 40, not 25."}
   ]
  },
  {
   id:"t7u8-q40",
   lesson:"t7u8-l7",
   level:2,
   q:"A country starts a label that shows how easy a device is to repair. When does it help most?",
   options:[
    {t:"When a device has already broken", why:"The label can’t change a device that you already have. A duty to repair would help you more."},
    {t:"When a recycler takes a device apart", why:"The recycler only gets the device at the end and didn’t choose it."},
    {t:"When a repairer looks for a manual", why:"A label doesn’t give instructions. The repairer needs a portal with manuals."},
    {t:"When a customer compares devices in a shop", ok:true, why:"In the shop, customers can still choose. The label shows them which device will be easier to repair."}
   ]
  },
  {
   id:"t7u8-q41",
   lesson:"t7u8-l7",
   level:3,
   q:"A documentary shows burning cables at a scrapyard and says, “This is what happens to used electronics in Africa.” What is the fairest criticism?",
   options:[
    {t:"It shows a real problem and leaves out reuse and repair", ok:true, why:"The smoke is real. But there are also people who test, fix and sell working devices, and the film doesn’t show them."},
    {t:"It is false, because nothing is ever burned there", why:"People did burn cables there, and it was harmful."},
    {t:"It is unfair to show any problem in a poor country", why:"A film can show problems. But it shouldn’t describe a whole continent by one of them."},
    {t:"It should have been filmed in a richer country instead", why:"It would be a different film then. The question is about what this one claims."}
   ]
  },
  {
   id:"t7u8-q42",
   lesson:"t7u8-l7",
   level:3,
   q:"A maker says, “Home repairs are dangerous, so we don’t sell batteries.” Which evidence would test this claim best?",
   options:[
    {t:"How many customers love the company’s design", why:"The design of a phone has nothing to do with danger."},
    {t:"How much a new phone costs in ten countries", why:"The price may tell you why the maker says this, but not if home repairs are safe."},
    {t:"How often accidents follow home repairs, with and without a manual", ok:true, why:"These numbers would show how dangerous home repairs are, and also if a manual makes them safer."},
    {t:"What the company’s advertisements say about safety", why:"The advertisements only repeat the maker’s claim, so they can’t test it."}
   ]
  },
  {
   id:"t7u8-q43",
   lesson:"t7u8-l8",
   level:1,
   q:"What is a **community network**?",
   options:[
    {t:"A chat group for the people of one street", why:"The neighbors can talk to each other there, but the chat runs on someone else’s network."},
    {t:"A company’s cheap plan for small towns", why:"The company owns this network. The people who use it don’t."},
    {t:"A network that its users own or run", ok:true, why:"Zenzeleni in South Africa is an example. A cooperative owns it."},
    {t:"A government map of all the towers in one region", why:"A map only shows where networks are."}
   ]
  },
  {
   id:"t7u8-q44",
   lesson:"t7u8-l8",
   level:1,
   q:"Which of these is a **result**, and not an activity?",
   options:[
    {t:"More residents book the bus alone", ok:true, why:"This sentence says what changed in people’s lives."},
    {t:"The town held 30 evening lessons", why:"The town gave lessons, but we don’t know what people learned."},
    {t:"The library bought ten new computers", why:"The library bought something. We don’t know yet if it helped anyone."},
    {t:"A thousand leaflets were printed and sent out", why:"The leaflets were sent out, but we don’t know if anyone read them."}
   ]
  },
  {
   id:"t7u8-q45",
   lesson:"t7u8-l8",
   level:2,
   q:"A village has a good signal, cheap phones and data. Most older people don’t use the internet, because they fear tricks. What should the village try first?",
   options:[
    {t:"A second tower with a stronger signal", why:"The village already has a good signal."},
    {t:"A lower price for the next phone", why:"Phones are already cheap in this village."},
    {t:"A new app that nobody has seen before", why:"People are afraid of tricks, and a new app could make them more afraid."},
    {t:"Practice hours on spotting tricks, with a helper", ok:true, why:"These people need skills and trust. They can get both when they practice with a helper."}
   ]
  },
  {
   id:"t7u8-q46",
   lesson:"t7u8-l8",
   level:2,
   q:"In a study in Tanzania, women got phones, but most of the phones were later gone. A program now gives students used laptops. Which plan learns most from that study?",
   options:[
    {t:"Give out all laptops on one day, and take a photo", why:"The photo shows that the laptops arrived. It doesn’t show what happens after a year."},
    {t:"Check after a year who still has and uses them", ok:true, why:"In Tanzania, most phones were gone after about a year. A program should expect this and check."},
    {t:"Give the laptops to each family’s oldest member", why:"In the study, the gains were linked to the women’s own control of the phone."},
    {t:"Give no devices, since they always get lost", why:"The households in Tanzania gained something even though many phones were lost."}
   ]
  },
  {
   id:"t7u8-q47",
   lesson:"t7u8-l8",
   level:3,
   q:"A minister must choose: a tower for 300 people without a signal, or phones and lessons for 3,000 people with one. Both cost the same. Which statement is correct?",
   options:[
    {t:"The numbers prove that the lessons are the right choice", why:"The numbers show that the lessons reach more people. Whether this is “right” also depends on your values."},
    {t:"The numbers prove that the tower is the right choice", why:"The numbers can’t prove this. People who choose the tower want to help those who are furthest behind."},
    {t:"Numbers can inform the choice, but values decide it", ok:true, why:"You can help the most people, or you can help those who are furthest behind. Both are ideas of fairness, and numbers alone can’t choose between them."},
    {t:"The choice can’t be discussed, because values are private", why:"People talk about their values all the time, and they give reasons for them."}
   ]
  },
  {
   id:"t7u8-q48",
   lesson:"t7u8-l8",
   level:3,
   q:"A report says, “After our lessons, 70% of participants use online banking.” What is the most useful next question?",
   options:[
    {t:"What did the participants think of the room and the coffee?", why:"The answer would be nice to know, but it isn’t about the claim."},
    {t:"How many used it before, and how many dropped out?", ok:true, why:"Maybe 65% already used online banking before the lessons, or half of the people left the course. Then the 70% means something else."},
    {t:"Which bank has the most participants among its customers?", why:"The bank may want to know this, but it doesn’t help the program."},
    {t:"Can the lessons be shorter, so that they cost less?", why:"Before you make the lessons shorter, find out if they worked."}
   ]
  }
 ],
 codex:[
  {
   id:"tas-meaningful-connectivity",
   title:"Meaningful connectivity: more than online or offline",
   aka:["universal and meaningful connectivity", "usage gap", "coverage gap", "quality of access"],
   tags:["internet", "inequality", "statistics"],
   summary:"Why “76% of the world is online” is true and incomplete, and what a better question looks like.",
   levels:{
    starter:[
     "Most figures about the internet have two boxes: online and offline. A person who watched one video on a borrowed phone and a person who works online all day are both in the first box.",
     "**Meaningful connectivity** opens this box. It asks whether people can go online when they need to, at a price they can pay, safely, and well enough to do something useful.",
     "Think of water. “Has access to water” could mean a tap in the kitchen or a well an hour away. Both count, and nobody would call them the same.",
     {
      list:[
       "**Signal:** does it reach me?",
       "**Device:** do I have my own phone or computer?",
       "**Price:** can I pay for it every month?",
       "**Skills:** can I do what I need?",
       "**Safety:** can I use it without fear?",
       "**Quality:** does it work when it matters?"
      ]
     },
     {key:"Ask “What can this person do online?” and not only “Is this person online?”"}
    ],
    builder:[
     {h:"From coverage to use"},
     "In 2026, a 4G signal reached 68% of people in low-income countries. 57% of those aged 10 and over owned a cell phone, and 32% of the population used the internet (ITU). Each step has its own problem and its own remedy.",
     {
      table:[
       ["Gap", "Who is in it", "What may help"],
       ["Coverage gap", "People without a signal", "New networks, also run by communities"],
       ["[[tas-usage-gap|Usage gap]]", "People with a signal who don’t use mobile internet", "Cheaper phones, skills, content, safety"],
       ["Quality gap", "People who are online slowly, rarely or on a shared phone", "Better networks, public places, own devices"]
      ]
     },
     {h:"Read two reports together"},
     "The ITU counted about 2 billion people offline in 2026. The GSMA, the association of cell phone companies, spoke of about 3 billion. The ITU counts any internet use, on any device, in three months. The GSMA counts mobile internet use. Someone who only uses a school computer is online in one report and not in the other.",
     {h:"Use it in your own work"},
     {
      ol:[
       "Name the step you’re talking about: signal, device, use or skill.",
       "Give the group and the year.",
       "Say whether the figure is measured or estimated.",
       "Add one line on who isn’t in it."
      ]
     }
    ],
    pro:[
     {h:"Measurement"},
     "The headline indicator is SDG indicator 17.8.1, individuals using the internet from any location in the last three months. The best source is a household survey. The ITU said in 2026 that 48% of economies had reported data on internet use. Gaps are filled with models, and values for the newest year are estimates made before surveys arrive.",
     {h:"Traps in comparisons"},
     {
      list:[
       "**Revisions.** The world figure for 2025 was about 6 billion in the 2025 edition and 6.1 billion in the 2026 edition.",
       "**Definitions of place.** The 2026 edition uses a new UN classification of cities, towns and rural areas. Don’t join its rural figures to those of older editions.",
       "**Ages.** National surveys start at different ages, and very young children are rarely included. Phone ownership is reported for people aged 10 and over.",
       "**Ratios and points.** 79% of men and 74% of women online is a gap of 5 points and a [[tas-parity-score|parity score]] of 0.94."
      ]
     },
     {h:"Limits of the idea"},
     "There is no single agreed threshold for “meaningful.” Each version needs choices: how fast, how often, how cheap? More conditions describe life better and are harder to measure in countries with few surveys. State which version you use."
    ]
   },
   related:["digital-divide", "tas-affordable-internet", "estimates-uncertainty-news", "tas-technology-fit"],
   read:[
    {book:"ituff26", where:"“Internet use” and “Mobile network coverage”"}
   ],
   sources:[
    {t:"ITU, Facts and Figures 2026", url:"https://www.itu.int/itu-d/reports/statistics/wp-content/uploads/sites/5/2026/11/ITUFactsAndFigures2026.pdf"},
    {t:"GSMA, The State of Mobile Internet Connectivity 2026", url:"https://www.gsma.com/somic/wp-content/uploads/2026/09/The-State-of-Mobile-Internet-Connectivity-2026.pdf"},
    {t:"UN Statistics Division, metadata for SDG indicator 17.8.1", url:"https://unstats.un.org/sdgs/metadata/files/Metadata-17-08-01.pdf"}
   ],
   checked:"2026-12"
  },
  {
   id:"tas-affordable-internet",
   title:"Affordable internet: the 2% line and what it hides",
   aka:["2 percent target", "price of data", "cost of connectivity", "broadband affordability"],
   tags:["internet", "money", "inequality"],
   summary:"How to tell whether a plan is cheap for a person as well as for a country.",
   levels:{
    starter:[
     "A phone plan for 5 a month sounds cheap. For someone who earns 1,000, it is. For someone who earns 50, it takes a tenth of everything.",
     "So experts compare the price with income. An international goal says that a basic plan should cost **less than 2% of average monthly income**. In 2026, 138 of 202 economies met this for mobile internet, the ITU reported.",
     {ex:"price ÷ monthly income × 100 = share of income\n5 ÷ 1,000 × 100 = 0.5%\n5 ÷ 50 × 100 = 10%", label:"Example", mono:true},
     "The goal has a weak point. It uses the **average** income, and many people earn far less than the average. A country can meet the target while a cleaner or a farm worker can’t pay."
    ],
    builder:[
     {h:"Three costs, not one"},
     {
      table:[
       ["Cost", "How it is paid", "What may help"],
       ["The phone", "All at once", "Used phones, small monthly payments, lower taxes on simple models"],
       ["The data", "Every week or month", "Small packages, pages that use little data, free public Wi-Fi"],
       ["Power and repair", "When it’s needed", "Shared charging, local repairers"]
      ]
     },
     "In the GSMA’s surveys, the price of the phone is among the first reasons that people give for not using mobile internet.",
     {h:"Check a plan for a real person"},
     {
      ol:[
       "Take the price of the smallest plan that covers their needs.",
       "Use **their** income, not the average.",
       "Divide, and multiply by 100.",
       "Ask what they gave up the last time money was short. Data is often cut first."
      ]
     },
     {h:"What you can do as a maker"},
     "Offer a short text page beside every large file. Let people save forms. Don’t start videos by themselves. Each of these lowers the price of your page for someone."
    ],
    pro:[
     {h:"How the target is measured"},
     "The ITU collects retail prices once a year and compares them with gross national income (GNI) per person. The baskets are fixed, for example 5 gigabytes of mobile data. In 2026, the middle value for this basket was 1.2% of GNI per person. The middle value for a fixed connection at home was 2.3%, above the line.",
     {h:"Differences between countries"},
     "The burden was about twenty times as heavy in low-income countries as in high-income countries. Landlocked developing countries met the target as a group for the first time in 2026. The least developed countries, at about 6%, were still far from it.",
     {h:"What the average hides"},
     "GNI per person isn’t what a typical person receives. It includes company income and is pulled up by the highest earners. A better test uses the income of the poorest fifth or two fifths of households. Where these data exist, countries that meet the 2% target can fail the stricter test.",
     {h:"Ways to lower the price"},
     "Governments discuss competition between companies, shared towers, lower taxes, public funds for remote places and rules that let [[tas-community-network|community networks]] use the airwaves. Each has costs and critics. A tax cut helps every buyer, rich ones too. A fund can be spent badly. Evidence on one country doesn’t settle the choice for another."
    ]
   },
   related:["tas-meaningful-connectivity", "digital-divide", "averages-misleading"],
   read:[
    {book:"ituff26", where:"“Affordability of ICT services”"}
   ],
   sources:[
    {t:"ITU, Facts and Figures 2026: Affordability of ICT services", url:"https://www.itu.int/itu-d/reports/statistics/2026/10/13/ff26-affordability-of-ict-services/"},
    {t:"GSMA, 810 million women still not using mobile internet (barriers named in surveys)", url:"https://www.gsma.com/newsroom/press-release/810-million-women-still-not-using-mobile-internet-in-low-and-middle-income-countries-compared-to-595-million-men/"}
   ],
   checked:"2026-12"
  },
  {
   id:"tas-technology-fit",
   title:"Does this technology fit? Six questions",
   aka:["appropriate technology", "pilot test", "before you buy", "technology for development"],
   tags:["design", "planning", "work"],
   summary:"Six questions that find problems before the money is spent, for a village pump or a new office program.",
   levels:{
    starter:[
     "A tool can work perfectly and still be wrong for the people who get it. A heavy winter coat is an excellent coat. It’s a poor present for someone in the tropics.",
     "Before you buy, build or give something, ask six questions:",
     {
      ol:[
       "Who asked for it?",
       "Who will do the daily work?",
       "What was here before, and was it better?",
       "Who repairs it, with which parts?",
       "What must people learn, and when?",
       "How will we know in a year if it helps?"
      ]
     },
     "If you can’t answer two or more of them, you aren’t ready to buy. You are ready for a small test, and for a conversation with the people who will use it."
    ],
    builder:[
     {h:"Run a pilot test that can say no"},
     {
      ol:[
       "Choose a few users, and include some who have doubts.",
       "Set an end date.",
       "Write down what you will count, and what result would make you stop.",
       "Keep the old way running during the test.",
       "Watch people use it. What they do is often different from what they say.",
       "Decide: change it, stop, or grow."
      ]
     },
     {h:"Two cases to remember"},
     {
      table:[
       ["Case", "What worked", "What was missed"],
       ["PlayPump, southern Africa (UNICEF report, 2007)", "It broke down less often than many handpumps", "Many users weren’t asked, and women had to turn it"],
       ["One Laptop per Child, Peru (study of 531 schools)", "Pupils learned to use computers", "Teachers’ lessons hardly changed, and school results didn’t improve"]
      ]
     },
     {h:"At work"},
     "The same pattern appears in offices. The person who chooses a program is seldom the person who types in it all day. Ask that second person first."
    ],
    pro:[
     {h:"Where the idea comes from"},
     "The question is old. In the 1970s, supporters of “appropriate technology” argued for tools that are small, cheap, easy to repair and suited to local work. Critics answered that this could keep poorer countries away from modern industry. Today, most people in the field talk less about size and more about who decides.",
     {h:"Fit isn’t fixed"},
     "People change tools, and tools change habits. A device that fits badly in the first month may fit well after users have adapted it. So test for long enough to see this, and look for the changes that users make by themselves. They are free advice.",
     {h:"Evidence"},
     "The study of laptops in Peru compared schools chosen by chance with schools that waited, and followed them for years. This is strong evidence about **that** program in **those** schools. It isn’t proof that no computer helps any pupil. Other programs, with other support, need their own tests.",
     {h:"Fair criticism"},
     "Projects that measure and publish their results look worse than projects that never check. Reward the first kind. When you describe a failure, say what was promised, what was found and what changed afterward."
    ]
   },
   related:["tas-meaningful-connectivity", "tas-right-to-repair", "correlation-causation"],
   read:[
    {book:"ics", where:"Chapter 1, Section 1.3.3 “Designing Technologies for Social Good”"}
   ],
   sources:[
    {t:"UNICEF (2007), An Evaluation of the PlayPump Water System", url:"https://www-tc.pbs.org/frontlineworld/stories/southernafrica904/flash/pdf/unicef_pp_report.pdf"},
    {t:"Cueto and others (2025), Laptops in the Long Run, NBER Working Paper 34495", url:"https://www.nber.org/papers/w34495"}
   ],
   checked:"2026-12"
  },
  {
   id:"tas-data-center-footprint",
   title:"The electricity and water of data centers",
   aka:["AI energy use", "AI water use", "data center water", "footprint of AI"],
   tags:["environment", "AI", "energy"],
   summary:"How to read figures about AI, electricity and water without mixing one question, one town and the whole world.",
   levels:{
    starter:[
     "Computers need electricity, and they turn it into heat. Data centers, large buildings full of computers, need a lot of both electricity and cooling. Some cool with water.",
     "Is that a problem? Keep three sizes apart:",
     {
      list:[
       "**One short AI question** uses very little.",
       "**All data centers together** used about 485 terawatt-hours in 2025, under 2% of the world’s electricity (International Energy Agency). The amount is growing fast.",
       "**One place** can feel it strongly. In Ireland, data centers took about 23% of metered electricity in 2025."
      ]
     },
     {key:"Ask: which size, which place, and what is left out?"}
    ],
    builder:[
     {h:"What makes the total grow"},
     "Short text questions aren’t the main cause. The agency says that making videos or running long jobs with many steps can take hundreds or thousands of times more energy than a simple text answer. In 2025, data centers for AI used about 50% more electricity than in 2024.",
     {h:"Two kinds of water"},
     {
      table:[
       ["Kind", "Where", "Often reported?"],
       ["Direct", "At the site, for cooling", "More and more"],
       ["[[tas-indirect-water|Indirect]]", "At the power stations that make its electricity", "Often left out"]
      ]
     },
     {h:"Five questions for a project near you"},
     {
      ol:[
       "How much water and electricity, in the driest and busiest month?",
       "From which source, and who gets less in a drought?",
       "Who pays for new power lines?",
       "How many jobs after building ends, and how much tax each year?",
       "Will the real numbers for this site be published every year?"
      ]
     }
    ],
    pro:[
     {h:"Projections"},
     "The agency expects about 950 terawatt-hours in 2030, around 3% of the world’s electricity. It stresses the uncertainty: not every planned building will be built, tasks become more efficient each year, and nobody has full statistics on how people use AI.",
     {h:"Per unit and in total"},
     "Companies often report progress per unit of computing. Per unit, water or energy can fall while the total rises, because the amount of computing grows faster. Ask for both.",
     {h:"Trade-offs"},
     "Cooling with dry air saves water at the site and can need more electricity. A place with much water may have electricity from coal, and a sunny place with clean power may be dry. So “green” depends on what is scarce there.",
     {h:"What isn’t in most figures"},
     {
      list:[
       "Making the chips and the building",
       "Training a model, if the figure is “per question”",
       "Water at power stations",
       "What the service replaced: a video call can save a flight"
      ]
     },
     "In 2025, Google reported 0.24 watt-hours and 0.26 milliliters of water for a typical text question. It explained its method, which leaves out training. Several researchers criticized that indirect water was left out too. When you quote such a figure, name the company, the year and the limits."
    ]
   },
   related:["tas-right-to-repair", "estimates-uncertainty-news", "fixing-externalities"],
   read:[
    {book:"osecon", where:"Section 12.1 “The Economics of Pollution”"}
   ],
   sources:[
    {t:"International Energy Agency (2026), Key questions on energy and AI", url:"https://iea.org/reports/key-questions-on-energy-and-ai/executive-summary"},
    {t:"Central Statistics Office, Ireland, Data Centres Metered Electricity Consumption 2025", url:"https://www.cso.ie/en/releasesandpublications/ep/p-dcmec/datacentresmeteredelectricityconsumption2025/keyfindings/"},
    {t:"Data Center Dynamics (2025), Google: median Gemini prompt uses 0.24 watt-hours of power and consumes 0.26 ml of water", url:"https://www.datacenterdynamics.com/en/news/google-median-gemini-prompt-uses-024-watt-hours-of-power-and-consumes-026ml-of-water/"}
   ],
   checked:"2026-12"
  },
  {
   id:"tas-right-to-repair",
   title:"The right to repair",
   aka:["repairability", "spare parts", "parts pairing", "repair law", "e-waste laws"],
   tags:["environment", "consumer rights", "law"],
   summary:"What makes devices hard to fix, what new rules ask of makers, and what each side says.",
   levels:{
    starter:[
     "You own your phone. May you open it, change the battery and use it for three more years? You need four things: a **part**, a **tool**, **instructions**, and **software** that accepts the repair. If one is missing, the phone often becomes waste.",
     "The **right to repair** is the idea that owners and independent repairers should be able to get all four, at a fair price. Several places now have laws about it.",
     "Why does it matter? Making a phone takes metals, water and energy, and recycling gets back only some of the metals. A longer life saves more.",
     {
      list:["First, keep using it.", "Then repair it.", "Then pass it on.", "Then recycle it.", "Only then, throw it away."]
     }
    ],
    builder:[
     {h:"Before you buy"},
     {
      ol:[
       "Until which year will it get security updates?",
       "Can the battery be changed, by whom, and at what price?",
       "How many years will parts be sold?",
       "Will it work fully after an independent repair?"
      ]
     },
     {h:"Repair or replace?"},
     "Compare the cost per year. A repair for 60 that gives two years costs 30 a year. A new device for 600 that lasts six years costs 100 a year. Then check the limits: security updates, speed, and other parts that are close to breaking.",
     {h:"Rules, as of December 2026"},
     {
      table:[
       ["Place", "Main tool"],
       [
        "European Union",
        "Repair scores and spare parts for phones and tablets (from June 20, 2025), and a duty to offer repair after the guarantee (from July 31, 2026, through national laws; 18 countries were late in September)"
       ],
       ["India", "A national portal with repair information, and a plan for a repair score (no official notice found that it is in force)"],
       ["United States", "State laws, for example in California, New York, Oregon, Washington and Texas"]
      ]
     },
     "Rules change. Look for the newest official page before you rely on one."
    ],
    pro:[
     {h:"Different legal tools"},
     {
      list:[
       "**Before the sale:** labels and design rules, such as batteries that can be removed.",
       "**After a fault:** a duty to offer repair at a reasonable price.",
       "**For independent repairers:** access to parts, tools and manuals, and limits on [[tas-parts-pairing|parts pairing]].",
       "**At the end:** [[tas-producer-responsibility|producer responsibility]]. In 2023, 81 countries had e-waste laws, and 67 of them had rules of this kind."
      ]
     },
     {h:"The debate"},
     "Makers point to battery fires, stolen phones, secrets in their software and the cost of storing parts. Supporters point to waste, prices, small businesses and ownership. In 2021, the US Federal Trade Commission found “scant evidence” for many of the makers’ reasons. Makers’ groups disagree.",
     {h:"What laws can’t do alone"},
     "A right on paper doesn’t train a repairer. Where wages are high, an hour of work can cost more than a new kettle. Where wages are lower, as in parts of Ghana or India, repair is an ordinary trade with many skilled people. Some governments therefore add lower taxes on repair or money back for customers.",
     {h:"Open questions"},
     "Does repair make people buy fewer new devices, or do they spend the saved money on something else? How many accidents follow home repairs? The evidence is still thin, so be careful with strong claims from either side."
    ]
   },
   related:["tas-technology-fit", "tas-data-center-footprint", "pollution-geography"],
   read:[
    {book:"soc", where:"Section 20.3 “The Environment and Society”"}
   ],
   sources:[
    {t:"European Commission, Directive on repair of goods", url:"https://commission.europa.eu/law/law-topic/consumer-protection-law/directive-repair-goods_en"},
    {t:"ITU and UNITAR (2024), Global E-waste Monitor 2024: press release", url:"https://www.itu.int/en/mediacentre/pages/pr-2024-03-20-e-waste-recycling.aspx"},
    {t:"US Federal Trade Commission (2021), Nixing the Fix", url:"https://www.ftc.gov/system/files/documents/reports/nixing-fix-ftc-report-congress-repair-restrictions/nixing_the_fix_report_final_5521_630pm-508_002.pdf"}
   ],
   checked:"2026-12"
  }
 ],
 terms:[
  {id:"tas-usage-gap", term:"Usage gap", def:"The people who have a cell phone signal where they are but don’t use mobile internet. Price, skills, language, design or fear may stop them.", codex:"tas-meaningful-connectivity"},
  {id:"tas-meaningful-connectivity", term:"Meaningful connectivity", def:"Being able to go online when you need to, safely, at a price you can pay, and well enough to do something useful. It asks for more than “used the internet in the last three months.”", codex:"tas-meaningful-connectivity"},
  {id:"tas-parity-score", term:"Gender parity score (internet use)", def:"The share of women online divided by the share of men online. A score of 1 means that they are equally likely to be online.", codex:"tas-meaningful-connectivity"},
  {id:"tas-affordability-target", term:"Affordability target (2%)", def:"An international goal: a basic internet plan should cost less than 2% of average monthly income per person in a country.", codex:"tas-affordable-internet"},
  {id:"tas-pilot-test", term:"Pilot test", def:"A small, real trial of a tool or program before the big order. It has an end date, and it can lead to a no.", codex:"tas-technology-fit"},
  {id:"tas-technology-fit", term:"Technology fit", def:"How well a tool suits the people who use it, the work they do and the place where they do it, including repair and cost.", codex:"tas-technology-fit"},
  {id:"tas-indirect-water", term:"Indirect water", def:"Water that is used to make the electricity for a place such as a data center. It is used at power stations, often far away.", codex:"tas-data-center-footprint"},
  {id:"tas-right-to-repair", term:"Right to repair", def:"The idea that owners and independent repairers should be able to fix a device. It includes parts, tools, information and software that accepts the repair. Some places have laws about it.", codex:"tas-right-to-repair"},
  {id:"tas-parts-pairing", term:"Parts pairing", def:"Software that connects a part, such as a screen, with one device. A replacement part may be refused or cause a warning, unless the maker allows it.", codex:"tas-right-to-repair"},
  {id:"tas-producer-responsibility", term:"Producer responsibility", def:"A rule that makers must pay for, or organize, the collection and recycling of their products when people throw them away.", codex:"tas-right-to-repair"},
  {id:"tas-community-network", term:"Community network", def:"An internet or phone network that its users own or run, for example as a cooperative.", codex:"tas-affordable-internet"}
 ]
});
