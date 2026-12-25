/* Technology and Society · Unit 3 · Platforms and attention */
ICA.addUnit({
 id:"t7u3",
 track:"t7",
 n:3,
 title:"Platforms and attention",
 icon:"📣",
 blurb:"A few services carry our messages, news, shopping and arguments. This unit looks at how they work and who decides: where the money comes from, how a feed chooses, why size brings more size, and what happens when rules are written for them. You’ll rank posts by hand, moderate ten posts with a rule book, and practice explaining disputes in a way that both sides would accept.",
 goals:[
  "Name the sides of a platform, and find out who pays and who sets the rules",
  "Explain how a feed ranks posts, and what careful studies found about its effects",
  "Explain network effects, and judge ideas for opening large platforms to rivals",
  "Use a written rule book to moderate posts, and explain why careful people disagree",
  "Describe disputes about news, data and age limits fairly, with evidence"
 ],
 read:[
  {book:"ospol", where:"Chapter 12 “The Media”, Section 12.4 “The Internet and Social Media”", note:"A short overview from a free college textbook."},
  {book:"dighum", where:"Chapter 33 “Platforms: Their Structure, Benefits, and Challenges”", note:"For readers who want the economics of platforms."}
 ],
 checkpoint:["t7u3-q03", "t7u3-q05", "t7u3-q09", "t7u3-q12", "t7u3-q15", "t7u3-q17", "t7u3-q21", "t7u3-q23", "t7u3-q28", "t7u3-q29", "t7u3-q34", "t7u3-q41"],
 cpBank:[
  {
   id:"t7u3-cp01",
   lesson:"t7u3-l1",
   level:1,
   q:"A website lets farmers sell vegetables directly to families in a city. The website owns no vegetables. What is it?",
   options:[
    {t:"A shop, because people pay for food there", why:"The website doesn’t own any vegetables, so it isn’t selling its own goods the way a shop does."},
    {t:"A platform with two sides: farmers and families", ok:true, why:"The website connects two groups that need each other: farmers who sell and families who buy."},
    {t:"A charity, because it helps farmers", why:"The website may well help the farmers, but it can still earn fees from them."},
    {t:"A farm, because the food comes from the land", why:"The farmers grow the food. The website doesn’t grow anything."}
   ]
  },
  {
   id:"t7u3-cp02",
   lesson:"t7u3-l3",
   level:1,
   q:"You switch a feed to “Latest”. What decides the order now?",
   options:[
    {t:"The number of likes of each post", why:"If likes decided the order, the feed would be ranked by popularity."},
    {t:"The topics that you read last week", why:"A feed that follows your interests is a personal ranking."},
    {t:"The time when each post was written", ok:true, why:"“Latest” gives you a chronological feed, with the newest posts at the top."},
    {t:"The number of followers of each writer", why:"In a feed ordered by time, it doesn’t matter how many followers a writer has."}
   ]
  },
  {
   id:"t7u3-cp03",
   lesson:"t7u3-l5",
   level:1,
   q:"A gardening group removes a photo of a garden knife, because its software sees a weapon. What kind of mistake is this?",
   options:[
    {t:"A wrong removal", ok:true, why:"The photo was harmless, and the group took it down anyway."},
    {t:"A miss", why:"A miss is a harmful post that stays up. This photo was harmless, and it was removed."},
    {t:"A missing rule", why:"The group does have a rule about weapons. The software used it wrongly."},
    {t:"A paid post", why:"Nobody in the question pays for a post."}
   ]
  },
  {
   id:"t7u3-cp04",
   lesson:"t7u3-l2",
   level:2,
   q:"A free puzzle app has 100,000 players a day. Each one sees 20 ads. Advertisers pay 5 dollars for every 1,000 ads. The maker thinks about a version with only 10 ads. How much would that cost the maker each day?",
   options:[
    {t:"1,000 dollars", why:"Try the numbers again. Half of 2 million ads is 1 million, and that’s 1,000 thousands."},
    {t:"10,000 dollars", why:"10,000 dollars is the whole income from 20 ads. The question asks what the maker would lose."},
    {t:"5,000 dollars", ok:true, why:"With 10 ads, players see 1,000,000 fewer ads a day. That’s 1,000 thousands, and 1,000 × 5 = 5,000."},
    {t:"50 dollars", why:"Advertisers pay 5 dollars for every 1,000 ads, and there are 1,000 thousands here."}
   ]
  },
  {
   id:"t7u3-cp05",
   lesson:"t7u3-l4",
   level:2,
   q:"Your sports club has used one calendar service for eight years. All past games, photos and contacts are in it. A cheaper service exists. What is the main thing that keeps the club there?",
   options:[
    {t:"The network effect, because other sports clubs in the town use calendars too", why:"The club uses this calendar for its own games and photos, so it doesn’t matter what other clubs use."},
    {t:"Switching costs, because moving eight years of data is hard work", ok:true, why:"If the club moved, it would lose things or spend days moving them."},
    {t:"The law, because clubs must keep the same service", why:"The question doesn’t mention a law like this."},
    {t:"The quality, because old services are always better", why:"The question doesn’t say that the old service is better."}
   ]
  },
  {
   id:"t7u3-cp06",
   lesson:"t7u3-l6",
   level:2,
   q:"A friend sends you a video: “This tea helps you lose 10 kilos. Get it with my code!” Which two questions come first?",
   options:[
    {t:"How many views does it have, and who filmed it?", why:"The number of views shows how much attention the video got. It doesn’t show whether the claim is true."},
    {t:"Is the music good, and how long is the video?", why:"Neither the music nor the length helps you judge the claim."},
    {t:"What does the tea cost, and is it cheaper elsewhere?", why:"The price can wait. First find out if the claim is true."},
    {t:"How do they know, and who pays them?", ok:true, why:"The video gives no source for the claim, and the code suggests that somebody earns money from it."}
   ]
  },
  {
   id:"t7u3-cp07",
   lesson:"t7u3-l7",
   level:2,
   q:"Imagine this headline: “Teenagers who read online news are more worried, survey finds.” Which conclusion is fair?",
   options:[
    {t:"Online news makes teenagers worried", why:"The survey found a link between news and worry. This conclusion turns the link into a cause."},
    {t:"Worry and online news go together, for unknown reasons", ok:true, why:"It could also work the other way around: worried teenagers may look for more news."},
    {t:"Teenagers should stop reading the news", why:"A survey like this only shows a link, so it can’t support this advice."},
    {t:"Online news must be false, because it worries the people who read it", why:"True news can worry people as well."}
   ]
  },
  {
   id:"t7u3-cp08",
   lesson:"t7u3-l5",
   level:2,
   q:"A town’s group has the rule “No posts about politics.” Moderator A removes a post about a new bus stop. Moderator B keeps it. What would help most in the future?",
   options:[
    {t:"Moderators should decide by throwing a coin", why:"A coin treats everyone the same, but it ignores what the posts say."},
    {t:"Moderator B should leave the group", why:"Moderator B may have understood the rule as well as A did."},
    {t:"The rule should say whether local decisions count as politics", ok:true, why:"The two moderators disagree about what “politics” means, so the rule needs to define the word."},
    {t:"All posts about buses and roads should be removed, just to be safe", why:"With a rule like this, the group would remove many harmless posts."}
   ]
  },
  {
   id:"t7u3-cp09",
   lesson:"t7u3-l3",
   level:3,
   q:"A marketplace shows “Best match” first. Sellers discover that those who buy ads from the marketplace appear higher. Which two ideas from the unit explain the problem best?",
   options:[
    {t:"Time order and wrong removals", why:"The page isn’t in time order, and nobody removed a post."},
    {t:"Age limits and network effects", why:"Neither of these ideas has anything to do with the order of the page."},
    {t:"Interoperability, and laws about payments for news", why:"The question isn’t about connecting services or paying for news."},
    {t:"Ranking signals, and a platform as host and referee", ok:true, why:"The marketplace decides what counts as the “best match”, and it also earns money from the ads."}
   ]
  },
  {
   id:"t7u3-cp10",
   lesson:"t7u3-l4",
   level:3,
   q:"Suppose that a new law makes two large messaging apps exchange messages with small ones. After three years, few people have moved. Which explanation should be checked **before** we say that people don’t want a choice?",
   options:[
    {t:"Whether the law has a long name", why:"Users don’t care how long the name of a law is."},
    {t:"Whether the large apps have nice colors", why:"The colors of an app can hardly explain why a whole market didn’t change."},
    {t:"Whether users know about it and find it easy", ok:true, why:"If people don’t know about a choice or find it too difficult, you can’t tell whether they want it."},
    {t:"Whether people in the country sent fewer letters in those years", why:"The question is about messaging apps, so the number of letters doesn’t explain anything."}
   ]
  },
  {
   id:"t7u3-cp11",
   lesson:"t7u3-l2",
   level:3,
   q:"Suppose that everyone in a country uses the same app, and a government office studies it. New terms say: “Share more data with our partners, or leave.” Why does it matter that everyone uses the app?",
   options:[
    {t:"A popular app must always be free of charge", why:"There’s no general rule that popular apps have to be free."},
    {t:"Data from many users is less private than data from a few", why:"Each person’s data is just as private, however many users there are."},
    {t:"The office can only study apps that everyone uses", why:"A government office may study smaller services too."},
    {t:"The network effect makes “leave” a weak choice", ok:true, why:"If your family and your work are on the app, it costs you a lot to say no."}
   ]
  },
  {
   id:"t7u3-cp12",
   lesson:"t7u3-l7",
   level:3,
   q:"Suppose that a company says: “After our design change, average well-being of young users stayed the same, so nobody was harmed.” What is the best reply?",
   options:[
    {t:"An average can hide a group that got worse", ok:true, why:"Some users may have gotten worse while others got better. Ask for the results by group."},
    {t:"The company may not study its own users", why:"A company may study its own users, but other people should be able to check the work."},
    {t:"Well-being always stays the same in studies", why:"Well-being can change, and some studies have found changes."},
    {t:"The design change must have harmed every young user", why:"The figures don’t show that every young user was harmed."}
   ]
  }
 ],
 lessons:[
  {
   id:"t7u3-l1",
   title:"What a platform is",
   minutes:55,
   hook:{
    q:"In October 2003, a student in Xi’an, China, wanted to buy a used camera from a stranger. They had met on a new website, Taobao. What did the website’s company do that helped the sale happen?",
    options:[
     "It checked the camera in its own shop",
     "It held the buyer’s money until the camera arrived",
     "It bought the camera and sold it again",
     "It asked the buyer and the seller to meet"
    ],
    answer:1,
    reveal:"**It held the money.** The company didn’t own the camera or set its price. It solved one problem between two strangers: who goes first? That small service later grew into Alipay, one of the world’s largest payment systems. Making strangers willing to deal with each other is a large part of what a platform does."
   },
   goals:[
    "Tell a platform from a shop, and notice when one company is both",
    "Name the sides of a platform, and find which side pays",
    "Explain why a new platform is hard to start",
    "Ask who sets the rules, and who can complain about them"
   ],
   learn:[
    {
     h:"A camera and two strangers",
     body:[
      {
       lead:"In 2003, buying from a stranger online in China took courage. The buyer asked, “What if I pay and nothing comes?” The seller asked, “What if I send it and nobody pays?”"
      },
      "Taobao was a new website where people could sell things to each other. That October, a student in Xi’an wanted a used camera, and the seller was a stranger. According to the company’s own history, this was the first sale to use its new idea.",
      "The buyer sent the money to the company, and the company kept it. The seller sent the camera. When the buyer said that it had arrived, the company passed the money on. A service that holds money until both sides have done their part is called [[tas-escrow|escrow]]. It is much older than the internet.",
      "Look at what the company did **not** do. It didn’t make the camera, store it or choose the price. It made a place, some rules and a little trust. That is the pattern in this lesson."
     ]
    },
    {
     h:"A platform and a shop",
     body:[
      "A shop buys goods and sells them to you. A [[tas-platform|platform]] helps other people deal with each other, and it sets the rules for how they do it. The “goods” can be cameras, rides, rooms, videos, jobs or messages.",
      {
       table:[
        ["Question", "A shop", "A platform"],
        ["Who offers the goods?", "The shop itself", "Outside sellers, drivers, writers or users"],
        ["Who sets the price?", "The shop", "Often the seller, and sometimes the platform"],
        ["What does the company control?", "Its shelves", "Who may join, who is shown first, and who is removed"],
        ["How does it earn?", "It sells for more than it paid", "Fees, ads or subscriptions"]
       ]
      },
      "Real companies are often a mixture. A large online store may sell its own goods **and** host thousands of outside sellers on the same page. So ask “Which part of this is a platform?” rather than “Is this company a platform?”",
      "The word has a second meaning, too. Engineers call a base that others build on, such as a phone’s operating system, a platform. An app store has both meanings at once."
     ]
    },
    {
     h:"Two sides and a middle",
     body:[
      "Most platforms serve at least two groups that need each other. Economists call this a [[tas-two-sided-market|two-sided market]]. Riders need drivers, and drivers need riders. Readers want articles, and advertisers want readers.",
      {
       fig:"<svg viewBox='0 0 340 300'><defs><marker id='t7u3l1-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-sage' x='10' y='14' width='118' height='58' rx='8' stroke-width='2'/><text x='69' y='30.5' text-anchor='middle'>Side A</text><text class='s' x='69' y='47.5' text-anchor='middle'>buyers, riders,</text><text class='s' x='69' y='64.5' text-anchor='middle'>readers</text><rect class='d-gold' x='212' y='14' width='118' height='58' rx='8' stroke-width='2'/><text x='271' y='30.5' text-anchor='middle'>Side B</text><text class='s' x='271' y='47.5' text-anchor='middle'>sellers, drivers,</text><text class='s' x='271' y='64.5' text-anchor='middle'>advertisers</text><path class='d-ink' d='M69 74V112' fill='none' stroke-width='2' marker-end='url(#t7u3l1-a)'/><path class='d-ink' d='M271 74V112' fill='none' stroke-width='2' marker-end='url(#t7u3l1-a)'/><rect class='d-lup' x='10' y='116' width='320' height='112' rx='8' stroke-width='2'/><text x='170' y='142.5' text-anchor='middle'>The platform</text><text class='s' x='170' y='159.5' text-anchor='middle'>1 matches people</text><text class='s' x='170' y='176.5' text-anchor='middle'>2 builds trust (payment, ratings)</text><text class='s' x='170' y='193.5' text-anchor='middle'>3 makes rules and decides who is seen</text><text class='s' x='170' y='210.5' text-anchor='middle'>4 takes a fee, or sells ads</text><path class='d-ink' d='M170 230V252' fill='none' stroke-width='2' marker-end='url(#t7u3l1-a)'/><rect class='d-rose' x='40' y='256' width='260' height='38' rx='8' stroke-width='2'/><text x='170' y='279.5' text-anchor='middle'>Each side stays only if the other does</text></svg>",
       alt:"A diagram with two boxes at the top. Side A is buyers, riders and readers. Side B is sellers, drivers and advertisers. Arrows lead from both to a large box, the platform, with four jobs: it matches people, builds trust through payment and ratings, makes rules and decides who is seen, and takes a fee or sells ads. An arrow leads down to the sentence: each side stays only if the other does.",
       cap:"The four jobs in the middle are where a platform’s value comes from, and also its power."
      },
      "This explains a common sight: **one side pays little or nothing.** A search engine is free for the person who searches, and the advertiser pays. A job site may be free for job seekers, while employers pay. The free side is there partly because the paying side wants to reach it."
     ]
    },
    {
     h:"The empty room problem",
     body:[
      "Imagine that you open a website for people who lend tools to their neighbors. On the first day it has no tools, so nobody visits. Nobody visits, so nobody offers a tool. Every new platform begins in this empty room.",
      "Companies have tried many ways out of it:",
      {
       list:[
        "**Start small.** Begin with one street, one school or one kind of tool, so that the room feels full.",
        "**Help one side first.** Give drivers or sellers low fees until the other side arrives.",
        "**Bring something useful for one person alone.** A photo app can edit pictures before any friend has joined.",
        "**Remove a fear.** This is what the held payment did for the camera."
       ]
      },
      "The same problem has a second effect. Once the room is full, people have a reason to stay, even if they like the rules less than before. Lesson 4 looks at that."
     ]
    },
    {
     h:"Your turn 1: look at a platform you know",
     body:[
      "Choose one service that connects people: a marketplace, a ride app, a video site, a job board. Write one line for each question.",
      {
       ol:[
        "Who are the sides? There may be three.",
        "Which side pays, and how?",
        "What fear or trouble does the platform remove?",
        "Name one decision that the platform makes about who is seen."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       ex:"A food delivery app. **Sides:** people who are hungry, restaurants, and riders. **Who pays:** restaurants pay a fee, and customers pay for delivery. **Trouble removed:** a small restaurant doesn’t need its own riders, and a customer can see where the food is. **Decision about who is seen:** the order of the restaurants on the first screen.",
       label:"Model answer"
      },
      "The last line is often the hardest. If you couldn’t answer it, you’ve found a good question for the company: “How do you choose the order?”"
     ]
    },
    {
     h:"Host, referee and player",
     body:[
      "A platform is the host of the market and also its referee: it writes the rules and punishes those who break them. Sometimes it is a player as well, because it sells its own goods there. South Africa has looked closely at this.",
      "In July 2023, the country’s Competition Commission finished a long inquiry into online platforms. It ordered changes at several companies. One was Takealot, a large South African store that sells its own goods and also hosts outside sellers. The Commission said that the part of the company that sells should be kept apart from the part that runs the market. Takealot objected. It said that it had much larger competitors, and that the Commission had missed this.",
      {
       table:[
        ["The view", "Its strongest argument"],
        [
         "**A platform should be free to run its own place**",
         "It built the place, took the risk and must keep it safe and attractive. Bad rules drive people away, so it has a reason to be fair. Its own goods can add choice and lower prices"
        ],
        [
         "**A platform that is host and player needs outside rules**",
         "It can see every seller’s numbers and choose the order of the page. When most customers are there, a seller can’t simply leave. A referee shouldn’t also play"
        ]
       ]
      },
      "What could change a mind? Evidence on whether sellers can leave without losing their income, and tests of whether the platform’s own goods are placed first for no good reason."
     ]
    },
    {
     h:"Your turn 2: write a fair rule",
     body:[
      "Imagine that you run the tool-lending site. Some lenders say that new members are always placed last on the page. Write **one rule** about the order of the page, and **one way** a lender can complain. Two or three sentences are enough."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ex:"“We show tools that are close to you first. New lenders appear among the first ten for their first month, so that people can find them. If you think that your tool is in the wrong place, write to us. A person will answer within five days and tell you the reason.”",
       label:"Model answer"
      },
      "Yours may be very different. Check three things. Is the rule public? Does it treat similar people in the same way? Can someone ask for the reason and get an answer from a person?"
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**On a product page:** look for “sold by” and “shipped by”. They tell you if you are buying from the store or from an outside seller.",
        "**When something goes wrong:** the first question is, “Who is my contract with?” Read the order email for the seller’s name.",
        "**In the news:** when a company says “We’re only a platform”, ask which of the four jobs it does.",
        "**At work or in a club:** a shared booking calendar also has sides, rules and an order. The same questions work there."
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
        ["A platform is any website", "It connects groups who deal with each other. A page with a museum’s opening hours isn’t one"],
        ["A platform is neutral, like an empty field", "Someone chose the rules, the order and the fees"],
        ["If I don’t pay, nobody does", "Another side usually pays, or investors do for a while"],
        ["Platforms are new", "Market towns and newspapers with ads had two sides long ago. The size and speed are new"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["tas-platform", "tas-two-sided-market", "tas-escrow", "platform-work"]}]}
   ],
   try:[
    {
     id:"t7u3-l1-x1",
     after:0,
     type:"mcq",
     q:"Why did holding the money help the camera sale?",
     options:[
      {t:"It made the camera cheaper for the buyer", why:"The price stayed the same. Only the risk changed."},
      {t:"Neither side had to trust the other first", ok:true, why:"The buyer knew that the money was safe, and the seller knew that it was there."},
      {t:"It proved that the camera was in good condition", why:"The company never saw the camera. The buyer checked its condition when it arrived."},
      {t:"It let the company become the owner of the camera", why:"The company held only the money. It never owned the camera."}
     ]
    },
    {
     id:"t7u3-l1-x2",
     after:1,
     type:"sort",
     q:"Which of these work mainly as a platform, and which mainly as a shop?",
     buckets:["Platform", "Shop"],
     items:[
      {t:"A site where homeowners rent rooms to travelers", b:0, why:"Homeowners offer the rooms, and the site connects them with guests."},
      {t:"A bakery that sells its own bread through its own app", b:1, why:"The bakery makes and sells its own bread. Selling through an app doesn’t turn it into a platform."},
      {t:"A video site that shows clips made by its users", b:0, why:"Users make the clips, and viewers and advertisers come to the site because of them."},
      {t:"A film service that buys all its films and charges each month", b:1, why:"The service chooses, buys and offers the films itself."},
      {t:"A job board where employers post jobs", b:0, why:"The job board connects two groups: employers and people who look for work."},
      {t:"An airline’s website for its own flights", b:1, why:"The airline uses its website to sell its own seats."}
     ]
    },
    {
     id:"t7u3-l1-x3",
     after:2,
     type:"match",
     q:"Match each service with the side that usually pays.",
     pairs:[
      ["A free search engine", "Advertisers", "People who search pay with their attention, and advertisers pay the bill."],
      ["A job board that is free for people who look for work", "Employers", "Employers want to reach people who look for work, so they pay to post their jobs."],
      ["A marketplace that takes 10% of each sale", "Sellers", "The marketplace takes the fee out of the seller’s income, though it can also raise prices for buyers."],
      ["An app store with a yearly fee for makers", "App developers", "Developers pay because the store helps them reach a very large number of phone owners."]
     ]
    },
    {
     id:"t7u3-l1-x4",
     after:3,
     type:"mcq",
     q:"A new site connects piano teachers with students in a large country. After two months it has 40 teachers in 35 cities and almost no students. Which plan best solves this “empty room” problem?",
     options:[
      {t:"Add more kinds of teachers, such as drums and singing, in all 35 cities", why:"The site already has too few people in each city, and this would spread them even more thinly."},
      {t:"Begin again with one city, and invite its teachers personally", ok:true, why:"In one city, a student can find a teacher nearby. Then the platform no longer feels like an empty room."},
      {t:"Charge teachers more, so that only serious ones stay", why:"There are already too few teachers, and higher fees would drive some of them away."},
      {t:"Wait for a year, because platforms always grow with time", why:"Many platforms never grow. If no students come, the teachers leave."}
     ]
    },
    {
     id:"t7u3-l1-x5",
     after:6,
     type:"spot",
     q:"Practice text from a marketplace’s rules for sellers. Tap the parts that use the platform’s power as referee.",
     ask:"uses the power of a referee",
     parts:[
      {t:"Welcome! We’re happy that you want to sell here.", flag:false, why:"This is only a friendly greeting, and it doesn’t decide anything."},
      " ",
      {t:"We may remove an item that breaks our safety rules.", flag:true, why:"Only the platform can decide to remove an item."},
      " ",
      {t:"Sellers with fast delivery appear higher on the page.", flag:true, why:"The platform decides here who gets seen, and that affects who sells."},
      " ",
      {t:"You choose the price of your goods.", flag:false, why:"The platform leaves this decision to the seller."},
      " ",
      {t:"We decide complaints between buyers and sellers.", flag:true, why:"The platform acts as a judge between two sides here, which is the clearest example of a referee’s job."},
      " ",
      {t:"You can write your product description in any language.", flag:false, why:"The seller is free to choose the language."}
     ]
    },
    {
     id:"t7u3-l1-x6",
     after:0,
     type:"order",
     q:"In some online sales, the platform holds the money for a while. Put the steps of such a sale in order.",
     items:[
      {t:"The buyer sends money to the platform", why:"The buyer pays first, so that the seller can see that the money exists."},
      {t:"The platform tells the seller that the money is there", why:"The seller now knows that the money is there and can send the goods without fear."},
      {t:"The seller sends the goods", why:"The seller doesn’t risk much by sending the goods, because the money is waiting."},
      {t:"The buyer confirms that the goods arrived", why:"The buyer’s message shows that the seller did their part."},
      {t:"The platform passes the money to the seller", why:"The sale is finished only when the seller gets the money."}
     ]
    },
    {
     id:"t7u3-l1-x7",
     after:6,
     type:"explain",
     q:"Someone says, “An online marketplace is only a noticeboard. It isn’t responsible for anything.” Explain one way in which this is right and one way in which it leaves something out.",
     size:"3–4 sentences",
     model:"It’s right that outside people write the offers, and the marketplace doesn’t make the goods or usually set the price. But a noticeboard doesn’t choose who is seen first, hold the money or remove sellers. A marketplace often does all three. So it seems fair to ask it about those decisions, even if the goods belong to someone else.",
     points:[
      "Says what the comparison gets right",
      "Names at least one decision that the marketplace makes",
      "Connects responsibility with that decision",
      "Doesn’t call the company good or bad"
     ]
    }
   ],
   apply:{
    intro:"Make a one-page “map” of one platform that you use. You can do this from memory, without opening the app.",
    tasks:[
     {
      t:"A map of a platform",
      how:[
       "Draw a box in the middle and write the kind of service in it.",
       "Draw a box for each side, and an arrow for what each side gives and gets.",
       "Mark with a star the side that pays.",
       "Under the middle box, write two rules or decisions that belong to the platform.",
       "Write one question that you would like to ask the company."
      ],
      write:"Sides… Who pays… What each side gets… Two decisions… My question…"
     }
    ],
    proof:"A map with at least two sides, a star and one clear question."
   },
   read:[
    {
     book:"dighum",
     where:"Chapter 33 “Platforms: Their Structure, Benefits, and Challenges”",
     note:"By an economist who studies platforms. The first pages explain how they differ from ordinary firms."
    }
   ],
   sources:[
    {
     t:"ADBI Working Paper 1169 (2020), FinTech Development in the People’s Republic of China and Its Macroeconomic Implications",
     url:"https://www.adb.org/sites/default/files/publication/629396/adbi-wp1169.pdf"
    },
    {
     t:"Alipay (2018), the company’s own account of its first user",
     url:"https://medium.com/alipay-and-the-world/finally-after-15-years-weve-found-alipay-s-very-first-buyer-jiao-zhengzhong-33d2c663d4f2"
    },
    {
     t:"Competition Commission South Africa (July 2023), Online Intermediation Platforms Market Inquiry: final report, Government Gazette notice",
     url:"https://www.gov.za/sites/default/files/gcis_document/202307/49028gon3721.pdf"
    },
    {
     t:"Daily Maverick (August 3, 2023), Competition Commission missed the point, there are much larger competitors, says Takealot",
     url:"https://www.dailymaverick.co.za/article/2023-08-03-competition-commission-missed-the-point-there-are-much-larger-competitors-says-takealot"
    }
   ]
  },
  {
   id:"t7u3-l2",
   title:"Free services, and the business of data",
   minutes:55,
   hook:{
    q:"In November 2023, users of Facebook and Instagram in the EU saw a new choice: pay each month for no ads, or agree to ads based on their data. In April 2025, what did the European Commission decide about that choice?",
    options:[
     "It was fine, because users could choose",
     "It broke EU rules, and the company was fined 200 million euros",
     "Everyone had to pay",
     "Ads were banned in the EU"
    ],
    answer:1,
    reveal:"**It broke the EU’s Digital Markets Act, the Commission said, and it fined Meta 200 million euros.** Meta disagreed and went to court. The dispute is about an old question in a new form: when something is “free”, what are we giving for it, and is the choice a real one? You’ll be able to explain both sides."
   },
   goals:[
    "Explain how a free service earns money from ads",
    "Name three ways to pay: money, attention and data",
    "Work out what a day of attention can be worth",
    "Describe the “pay or consent” dispute fairly, from both sides"
   ],
   learn:[
    {
     h:"A screen with two buttons",
     body:[
      {
       lead:"In November 2023, people in the European Union opened Facebook or Instagram and found a question. They could pay a monthly fee and see no ads. Or they could go on for free, with ads chosen with the help of their personal data."
      },
      "The company that owns both, Meta, said that it was following the law and giving people a choice. Critics said that a choice between paying and being tracked isn’t free. The model got a nickname: [[tas-pay-or-consent|pay or consent]].",
      {
       table:[
        ["Date", "What happened"],
        [
         "April 23, 2025",
         "The European Commission decided that the model broke the Digital Markets Act, because users had no less personalized version that was otherwise the same. It fined Meta 200 million euros"
        ],
        ["After that", "Meta disagreed and challenged the decision in court"],
        ["December 8, 2025", "The Commission said that Meta would offer EU users a new choice from January 2026: free use, with ads that use less personal data"]
       ]
      },
      "As of December 2026, the court had not yet ruled on the fine. In a separate case, on December 9, 2026, the EU’s General Court ruled against Meta on how it had used personal data for ads **before** November 2023. Meta said that this wasn’t about its present offer.",
      "Whatever the judges say in the end, the screen shows something useful. It put a **price** next to a thing that usually has none."
     ]
    },
    {
     h:"What is being sold?",
     body:[
      "People often say that free services “sell your data”. Some companies do sell lists of data, and Track 1 explains them ({{tracking-data-brokers}}). The largest ad-supported services mostly do something else. They keep the data, and they sell **a place in front of you**.",
      "It happens in a [[tas-ad-auction|quick auction]], often while the page loads.",
      {
       fig:"<svg viewBox='0 0 340 338'><defs><marker id='t7u3l2-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-sage' x='40' y='8' width='260' height='40' rx='8' stroke-width='2'/><text x='170' y='32.5' text-anchor='middle'>You open a page with an empty space</text><path class='d-ink' d='M170 50V68' fill='none' stroke-width='2' marker-end='url(#t7u3l2-a)'/><rect class='d-lup' x='40' y='72' width='260' height='56' rx='8' stroke-width='2'/><text x='170' y='96' text-anchor='middle'>The service uses what it knows:</text><text class='s' x='170' y='113' text-anchor='middle'>place, time, topic, past clicks</text><path class='d-ink' d='M170 130V148' fill='none' stroke-width='2' marker-end='url(#t7u3l2-a)'/><rect class='d-gold' x='10' y='152' width='100' height='58' rx='8' stroke-width='2'/><text x='60' y='177' text-anchor='middle'>Shoe shop</text><text class='s' x='60' y='194' text-anchor='middle'>offers 2 cents</text><rect class='d-gold' x='120' y='152' width='100' height='58' rx='8' stroke-width='2'/><text x='170' y='177' text-anchor='middle'>Language app</text><text class='s' x='170' y='194' text-anchor='middle'>offers 5 cents</text><rect class='d-gold' x='230' y='152' width='100' height='58' rx='8' stroke-width='2'/><text x='280' y='177' text-anchor='middle'>Bank</text><text class='s' x='280' y='194' text-anchor='middle'>offers 1 cent</text><path class='d-ink' d='M170 212V230' fill='none' stroke-width='2' marker-end='url(#t7u3l2-a)'/><rect class='d-rose' x='40' y='234' width='260' height='56' rx='8' stroke-width='2'/><text x='170' y='258' text-anchor='middle'>One ad wins and is shown</text><text class='s' x='170' y='275' text-anchor='middle'>price, and the chance of a click</text><text class='s' x='170' y='312' text-anchor='middle'>The advertiser usually learns totals,</text><text class='s' x='170' y='329' text-anchor='middle'>for example “2,000 people saw it”.</text></svg>",
       alt:"A flow chart. You open a page with an empty space. The service uses what it knows: place, time, topic and past clicks. Three advertisers make offers: a shoe shop offers 2 cents, a language app 5 cents and a bank 1 cent. One ad wins and is shown, depending on price and the chance of a click. The advertiser usually learns totals, for example that 2,000 people saw it.",
       cap:"A simple picture of one auction. The offers are practice figures."
      },
      "Data has two jobs here. It helps to guess which ad you may click, so the space is worth more. It also helps to choose posts that keep you on the page, so there are more spaces to sell. The scholar Shoshana Zuboff calls this [[surveillance-capitalism]]. Other scholars answer that it is ordinary advertising with better tools."
     ]
    },
    {
     h:"Three ways to pay",
     body:[
      {
       table:[
        ["You pay with…", "Example", "What to ask"],
        ["**Money**", "A monthly fee, or a price for each download", "What happens to my account if I stop?"],
        ["**Attention**", "Ads before a video, or between posts", "How many ads, and are they clearly marked?"],
        ["**Data**", "Your place, your clicks, your list of contacts", "What is it used for, and can I say no and still use the service?"]
       ]
      },
      "Many services take two of these, and some take all three. A paid app can still collect data. “Free” and “paid” don’t tell you enough, so look at all three rows.",
      "There are other models. Some services are paid for by taxes, such as many public broadcasters. Others depend on gifts and volunteers, such as Wikipedia. Each one has its own pressure: a public service must please a parliament, and a charity must ask for money."
     ]
    },
    {
     h:"Your turn 1: count the attention",
     body:[
      "Imagine a free video app with these figures. Work out what one day of attention brings in.",
      {list:["2 million people use it each day.", "Each person sees 30 ads a day.", "Advertisers pay 4 dollars for every 1,000 times an ad is shown."]},
      {ol:["How many ads are shown in one day?", "How many thousands is that?", "How much money is it in a day, and how much for each person?"]}
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       ol:[
        "2,000,000 × 30 = **60,000,000** ads.",
        "60,000,000 ÷ 1,000 = **60,000** thousands.",
        "60,000 × 4 dollars = **240,000 dollars** a day. For each person: 240,000 ÷ 2,000,000 = **0.12 dollars**, or 12 cents."
       ]
      },
      "Look at the last two numbers together. Twelve cents seems like nothing to one person. For the company, it is 240,000 dollars every day. This is why a design that adds one more minute for everybody can be worth a lot of money. Attention by design has its own lesson in Track 1 ({{attention-design}})."
     ]
    },
    {
     h:"What is a free service worth to you?",
     body:[
      "If nobody pays, how can we know the value? Researchers have tried asking people to **give something up**.",
      "One study in the journal *PNAS* (2019) offered people money to stop using a service for a month. For Facebook, the middle answer in the study was about 48 dollars. Search engines were worth far more to people. So “free” services can have a large value that never appears in a country’s economic figures.",
      "Another study in the *American Economic Review* (2020) paid Facebook users in the US to stop for four weeks before the 2018 election. They gained about an hour a day. They spent more time offline, knew less about the news, moved a little closer together in their opinions on policy, and felt a little better. After the study, many used Facebook less than before.",
      "Put the two together: people can value a service highly **and** feel slightly better without it. Both studies looked mainly at the US and at one company’s service, so they don’t settle the question for everyone."
     ]
    },
    {
     h:"Is “pay or consent” fair?",
     body:[
      "Here are the two sides at their strongest.",
      {
       table:[
        ["“It is a fair offer”", "“It isn’t a real choice”"],
        ["A service costs money to run. Newspapers in several countries offer the same choice", "For consent to be free, saying no must not cost anything"],
        [
         "Ads that fit the person are worth more. They let small businesses reach buyers cheaply, and they keep the service free for people who can’t pay",
         "People with little money can’t choose privacy. It becomes something for the rich"
        ],
        ["Users can compare the two offers, pay, or leave", "When friends, clubs and schools are all there, leaving isn’t easy"]
       ]
      },
      "Part of this is about facts: how many people pay, how much less is earned with ads that use less data, and how many people leave. Part is about values: is privacy a right that has no price, or something that adults may trade? Evidence can answer the first part only."
     ]
    },
    {
     h:"The same question in Lagos and New Delhi",
     body:[
      "Europe isn’t the only place where this is argued. Two other cases are about WhatsApp, which also belongs to Meta.",
      {
       list:[
        "**Nigeria.** In July 2024, the consumer protection commission ordered Meta to pay 220 million dollars. It said that Nigerians had been treated worse than users elsewhere, and that they couldn’t decide freely about their data. Meta disagreed and appealed. In April 2025, a tribunal upheld the order.",
        "**India.** In November 2024, the competition commission fined Meta 2.13 billion rupees over WhatsApp’s privacy policy of 2021. Users had to accept that data would be shared with other Meta companies, or stop using the app. Meta appealed. A higher tribunal kept the fine, and the case went on to the Supreme Court. In February 2026, its judges asked hard questions about such “take it or leave it” terms. The companies told the court that they would follow the order to give users a choice. We found no final ruling on the fine by December 2026."
       ]
      },
      "Notice who asked the question in each country: an authority for markets or consumers. These offices see data as part of the **price**. If the price rises and people can’t leave, they start to ask whether there is enough competition."
     ]
    },
    {
     h:"Your turn 2: read the price tag",
     body:[
      "Practice text, from an app that shows the weather:",
      {
       ex:"“SkyToday is free forever! We show a few ads so that you never have to pay. To give you the best forecast, we use your exact location, also when the app is closed. We share it with partners who help us to improve your experience. You can turn this off, but some features will stop working.”",
       label:"Practice text"
      },
      "Write what the user pays in **attention** and in **data**. Then write one question for the company."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ex:"**Attention:** a few ads. **Data:** the exact location all day, and it goes to other companies. **Question:** “Why do you need my location when the app is closed, and who are the partners?”",
       label:"Model answer"
      },
      "“Improve your experience” is the weak part of the text. It names a pleasant aim and not a use. A forecast for a town needs the town, and it doesn’t need your street."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**On a consent screen:** look for a third button, such as “use less data”. It may be on the next page.",
        "**In an app’s subscription offer:** check if “no ads” also means “no tracking”. Often these are two different things.",
        "**In your settings:** Track 1 shows where the choices about ads and data are ({{privacy-policies}}).",
        "**At work or school:** before a group chooses a free tool, ask how the maker earns its money."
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
        ["“They sell my name to every advertiser”", "The largest services mostly sell a place in front of you. Data brokers are a different business"],
        ["“If I pay, I’m not tracked”", "Paying removes ads. Whether it stops data collection depends on the terms"],
        ["“My data is worth thousands”", "One person’s attention often brings in cents a day. The value comes from millions of people"],
        ["“Ads are always bad for users”", "They pay for services that people without money can use. The dispute is about how, and how much"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["tas-ad-auction", "tas-pay-or-consent", "targeted-advertising", "consent", "surveillance-capitalism"]}]}
   ],
   try:[
    {
     id:"t7u3-l2-x1",
     after:1,
     type:"mcq",
     q:"What does an advertiser usually buy from a large ad-supported service?",
     options:[
      {t:"A file with the names and messages of its users", why:"The service normally keeps this information for itself, because it makes the ad spaces valuable."},
      {t:"A place in front of people who seem likely to be interested", ok:true, why:"The service chooses the people who see the ad, and the advertiser gets the space."},
      {t:"The right to write posts in the name of its users", why:"No ordinary ad system sells the right to write in a user’s name."},
      {t:"A promise that a fixed number of people will buy the product soon", why:"Advertisers pay for views or clicks. Nobody can promise them sales."}
     ]
    },
    {
     id:"t7u3-l2-x2",
     after:4,
     type:"number",
     q:"Imagine a free game with 500,000 players a day. Each player sees 10 ads. Advertisers pay 3 dollars for every 1,000 ads shown. How many dollars does the game earn from ads in one day?",
     answer:15000,
     tol:0,
     unit:"dollars",
     why:"500,000 × 10 = 5,000,000 ads. 5,000,000 ÷ 1,000 = 5,000 thousands. 5,000 × 3 = **15,000 dollars**, or 3 cents for each player.",
     wrongs:[
      {v:15000000, tol:0, why:"You multiplied the number of ads by 3 dollars. The price is for 1,000 ads, so divide by 1,000 first."},
      {v:1500, tol:0, why:"You counted one ad for each player, but each player sees 10."},
      {v:5000, tol:0, why:"5,000 is the number of thousands. Multiply it by 3 dollars."}
     ],
     hint2:"First find the number of ads, then the number of thousands."
    },
    {
     id:"t7u3-l2-x3",
     after:2,
     type:"sort",
     q:"How does the user pay in each case?",
     buckets:["Money", "Attention", "Data"],
     items:[
      {t:"A crossword app costs 2 dollars, once", b:0, why:"You see the price at the start and pay it once."},
      {t:"A song stops, and a voice talks about car insurance for 30 seconds", b:1, why:"The ad costs you half a minute of listening."},
      {t:"A flashlight app asks for your list of contacts", b:2, why:"A flashlight works without your contacts. They’re the price that you pay for the app."},
      {t:"A quiz asks for your birth date and town “for better results”", b:2, why:"Your birth date and town are worth more to the maker than the results are to you."},
      {t:"A news page shows four banners between the paragraphs", b:1, why:"Advertisers pay for the banners because you see them while you read."},
      {t:"A storage service charges each month for more space", b:0, why:"This is an ordinary subscription, so you pay with money."}
     ]
    },
    {
     id:"t7u3-l2-x4",
     after:5,
     type:"mcq",
     q:"In a 2019 study, the middle answer was that people wanted about 48 dollars to stop using Facebook for a month. What does this show?",
     options:[
      {t:"Facebook earned 48 dollars a month from each of its users", why:"The study measured how much money people wanted, not what the company earned."},
      {t:"A service can be worth something to people even when its price is zero", ok:true, why:"The researchers asked people to give Facebook up, because that shows how much a free service is worth to them."},
      {t:"People who stop using Facebook become 48 dollars richer each month", why:"The money came from the study. You don’t get it just because you stop."},
      {t:"Everyone in the world would ask for the same 48 dollars", why:"48 dollars is only the middle answer of one group in one country, and the answers varied widely."}
     ]
    },
    {
     id:"t7u3-l2-x5",
     after:6,
     type:"sort",
     q:"In the “pay or consent” dispute, a company says: pay, or agree to be tracked for ads. Which of these sentences can be checked with evidence, and which are about values?",
     buckets:["Can be checked", "About values"],
     items:[
      {t:"Ads that use less personal data bring in less money", b:0, why:"You can compare the income from both kinds of ads."},
      {t:"Privacy should never have a price", b:1, why:"The word “should” shows that this is a value. No figure can prove or disprove it."},
      {t:"Few users choose the paid version", b:0, why:"The company can count how many users choose the paid version."},
      {t:"Adults ought to be free to trade their data", b:1, why:"This sentence gives a view about freedom, and you can’t measure that."},
      {t:"Users leave when they get this choice", b:0, why:"You can count the users before and after they get the choice."},
      {t:"It is unfair if only richer people can avoid tracking", b:1, why:"“Unfair” is a judgment, even if many people share it."}
     ]
    },
    {
     id:"t7u3-l2-x6",
     after:9,
     type:"spot",
     q:"Practice text from a free photo app. Tap the parts that tell you about a payment in attention or data.",
     ask:"shows a payment in attention or data",
     parts:[
      {t:"Edit your photos in seconds.", flag:false, why:"This sentence only describes what the app does."},
      " ",
      {t:"See a short video, and get a new filter.", flag:true, why:"The short video is an ad, so you pay for the filter with your attention."},
      " ",
      {t:"Works in 30 languages.", flag:false, why:"The languages are a feature of the app. They don’t cost you anything."},
      " ",
      {t:"We study the places in your photos to suggest offers near you.", flag:true, why:"The app uses location data from your pictures for advertising."},
      " ",
      {t:"You can delete a photo at any time.", flag:false, why:"This gives you control over your photos, so you aren’t paying anything here."},
      " ",
      {t:"Connect your address book to find friends.", flag:true, why:"Your address book gives the app data about you and also about other people."}
     ]
    },
    {
     id:"t7u3-l2-x7",
     after:6,
     type:"explain",
     q:"A friend says, “Pay or consent is simple blackmail.” Another says, “Nobody forces you to use it.” Explain to both what the other side’s best argument is.",
     size:"4–5 sentences",
     model:"To the first friend: running a service costs money, and some people would rather see ads than pay. The other side says that a clear offer with two options is more honest than hidden tracking. To the second friend: many people have their family, club or school on the service, so leaving has a real cost. The other side says that consent isn’t free if the only other option costs money each month. You could both agree to look at how many people choose each option when there is a third one with less data.",
     points:["Gives the best argument for the offer", "Gives the best argument against it", "Keeps the same calm tone for both", "Doesn’t say who is right"]
    }
   ],
   apply:{
    intro:"Look at three services that you use for free, or at three that you know from advertising. You can do this without opening any account.",
    tasks:[
     {
      t:"Three price tags",
      how:[
       "Write the kind of service, for example “map” or “music”. You don’t need its name.",
       "For each one, write what you pay in money, attention and data.",
       "Mark anything that you don’t know with a question mark.",
       "Choose one question mark. Write where you could find the answer, for example in the settings or the privacy policy."
      ],
      write:"Service 1: money… attention… data… / Service 2… / Service 3… / My question mark…"
     }
    ],
    proof:"Three price tags, and one place where you’ll look for a missing answer."
   },
   read:[
    {
     book:"ospol",
     where:"Chapter 4, Section 4.3 “The Right to Privacy, Self-Determination, and the Freedom of Ideas”",
     note:"Why many people see privacy as a right, and how governments have treated it."
    }
   ],
   sources:[
    {
     t:"Invezz (December 9, 2026), on the EU General Court’s ruling about Meta’s personalized ads before November 2023",
     url:"https://invezz.com/news/2026/12/09/meta-disappointed-after-fresh-eu-setback-over-personalized-advertising/"
    },
    {
     t:"European Commission (December 8, 2025), Meta commits to give EU users choice on personalised ads under the Digital Markets Act",
     url:"https://digital-markets-act.ec.europa.eu/meta-commits-give-eu-users-choice-personalised-ads-under-digital-markets-act-2025-12-08_en"
    },
    {
     t:"Brynjolfsson, Collis and Eggers (2019), Using massive online choice experiments to measure changes in well-being, PNAS 116(15)",
     url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6462102"
    },
    {
     t:"Allcott, Braghieri, Eichmeyer and Gentzkow (2020), The Welfare Effects of Social Media, American Economic Review 110(3)",
     url:"https://www.aeaweb.org/doi/10.1257/aer.20190658"
    },
    {
     t:"Federal Competition and Consumer Protection Commission, Nigeria (April 2025), Tribunal upholds FCCPC’s $220 million fine against Meta, WhatsApp",
     url:"https://fccpc.gov.ng/violations-tribunal-upholds-fccpcs-220-million-fine-against-meta-whatsapp/"
    },
    {
     t:"All India Radio News (November 19, 2024), CCI fines Meta over WhatsApp’s 2021 privacy policy update",
     url:"https://www.newsonair.gov.in/cci-fines-meta-with-rs-213-14-crore-over-whatsapps-2021-privacy-policy-update"
    },
    {
     t:"Supreme Court Observer (February 2026), SC comes down heavily on WhatsApp and Meta over “take it or leave it” privacy policy",
     url:"https://www.scobserver.in/journal/sc-comes-down-heavily-on-whatsapp-and-meta-over-take-it-or-leave-it-privacy-policy/"
    }
   ]
  },
  {
   id:"t7u3-l3",
   title:"Feeds, rankings and recommendations",
   minutes:60,
   hook:{
    q:"In 2021, US newspapers read internal Facebook documents about its feed. For some time after 2017, a “like” on a post counted as 1 point. How many points did a reaction such as the angry or the love emoji count?",
    options:["Zero", "One", "Five", "A hundred"],
    answer:2,
    reveal:"**Five.** The idea was that a person who chooses an emoji cares more than a person who only taps “like”. But it also meant that a post which made people angry could climb five times as fast as one that they simply liked. The company later changed the points, and gave the angry emoji none. Behind every feed there is a list of choices like this one."
   },
   goals:[
    "Explain how a ranked feed chooses what you see first",
    "Work out a ranking by hand, and show how the rule changes the result",
    "Compare what four studies of feeds measured, and why they differ",
    "Make the best case for a ranked feed and for a feed in time order"
   ],
   learn:[
    {
     h:"One point, five points",
     body:[
      {
       lead:"In October 2021, the *Washington Post* and other newspapers described internal documents about Facebook’s feed. They showed how many points each kind of reaction could give a post."
      },
      "A “like” was one point. From 2017, an emoji reaction, such as love, sad or angry, was five. More points meant a higher place in other people’s feeds. According to the documents, some employees worried about this. The company’s own data scientists found that posts with many angry reactions were more likely to contain false or harmful material.",
      "The points were changed several times, and in 2020 the angry emoji went to zero. The company said that it was trying to understand which content gives people a bad experience, and to show less of it.",
      "Nobody at the company had written, “Make people angry.” Somebody had written a number, for a reason that sounded sensible. This lesson is about such numbers: **who chooses them, what they do, and how we could know.**"
     ]
    },
    {
     h:"How a ranked feed chooses",
     body:[
      "The simplest feed shows the newest post first. This is a [[tas-chronological-feed|chronological feed]]. Most large services today use a ranked feed: a [[recommendation-algorithm|recommendation algorithm]] gives each post a score for **you**, and the highest score comes first.",
      {
       fig:"<svg viewBox='0 0 340 330'><defs><marker id='t7u3l3-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-sage' x='40' y='8' width='260' height='56' rx='8' stroke-width='2'/><text x='170' y='23.5' text-anchor='middle'>1 Collect</text><text class='s' x='170' y='40.5' text-anchor='middle'>posts from people you follow,</text><text class='s' x='170' y='57.5' text-anchor='middle'>and others you may like</text><path class='d-ink' d='M170 66V84' fill='none' stroke-width='2' marker-end='url(#t7u3l3-a)'/><rect class='d-gold' x='40' y='88' width='260' height='56' rx='8' stroke-width='2'/><text x='170' y='103.5' text-anchor='middle'>2 Guess</text><text class='s' x='170' y='120.5' text-anchor='middle'>Will you like, comment, share,</text><text class='s' x='170' y='137.5' text-anchor='middle'>or watch to the end?</text><path class='d-ink' d='M170 146V164' fill='none' stroke-width='2' marker-end='url(#t7u3l3-a)'/><rect class='d-lup' x='40' y='168' width='260' height='56' rx='8' stroke-width='2'/><text x='170' y='183.5' text-anchor='middle'>3 Score</text><text class='s' x='170' y='200.5' text-anchor='middle'>Each guess has a weight,</text><text class='s' x='170' y='217.5' text-anchor='middle'>chosen by the company</text><path class='d-ink' d='M170 226V244' fill='none' stroke-width='2' marker-end='url(#t7u3l3-a)'/><rect class='d-rose' x='40' y='248' width='260' height='40' rx='8' stroke-width='2'/><text x='170' y='272.5' text-anchor='middle'>4 Order: the highest score first</text><path class='d-ink' d='M300 268H326V116' fill='none' stroke-width='2'/><path class='d-ink' d='M326 116H303' fill='none' stroke-width='2' marker-end='url(#t7u3l3-a)'/><text class='s' x='170' y='314' text-anchor='middle'>What you do next becomes new data.</text></svg>",
       alt:"A flow chart with four steps. One, collect: posts from people you follow and others you may like. Two, guess: will you like, comment, share or watch to the end? Three, score: each guess has a weight, chosen by the company. Four, order: the highest score first. A line leads from step four back to step two, because what you do next becomes new data.",
       cap:"Step 3 is where people’s decisions are easiest to see."
      },
      "What the system can see of your interest, such as a like or a pause, is a [[tas-ranking-signal|signal]]. The number that says how much it counts is its **weight**. The sum of all these actions is often called [[tas-engagement|engagement]].",
      "Engagement is easy to count, and it isn’t the same as value. You may stop at a road accident without wanting to see more accidents. A feed that learns only from your stop will show you another one."
     ]
    },
    {
     h:"Your turn 1: be the algorithm",
     body:[
      "Imagine a town’s online group with three posts today.",
      {
       table:[
        ["Post", "Posted", "Likes / comments / shares"],
        ["**A** The bus times change on Monday", "1 hour ago", "20 / 2 / 10"],
        ["**B** “Dogs should be banned from the park!”", "3 hours ago", "10 / 40 / 4"],
        ["**C** A photo of last night’s sunset", "5 hours ago", "90 / 5 / 1"]
       ]
      },
      "Put the posts in order three times:",
      {ol:["**Rule 1:** the newest first.", "**Rule 2:** the most likes first.", "**Rule 3:** points. A like is 1 point, a comment is 5 and a share is 3."]},
      "Then decide: which order would you want on Sunday evening?"
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Rule", "How it works out", "Order"],
        ["1 Newest", "1, 3 and 5 hours ago", "A, B, C"],
        ["2 Likes", "90, 20, 10", "C, A, B"],
        ["3 Points", "A: 20 + 10 + 30 = 60. B: 10 + 200 + 12 = 222. C: 90 + 25 + 3 = 118", "B, C, A"]
       ]
      },
      "The same three posts give three different first places. Nobody lied, and nothing was hidden or removed. **The rule decided.** On Sunday evening, many people would be glad to see the bus times first, and Rule 3 puts them last.",
      "Time order isn’t perfect either. By tomorrow, 20 new posts would push the bus times far down the page."
     ]
    },
    {
     h:"What happens when researchers change the feed?",
     body:[
      "To learn what a feed does, researchers change it for some people, chosen at random, and compare them with the others. Here are four careful tests. All of them took place in the United States.",
      {
       table:[
        ["Study", "What was changed", "What was found"],
        [
         "**Facebook and Instagram, 2020** (*Science*, 2023), with the company’s cooperation",
         "Some users got a time-order feed for three months",
         "Less time on the services, and more political posts and posts from unreliable sources. No clear change in political opinions or in dislike of the other side"
        ],
        [
         "**X, 2023** (*Nature*, 2026), without the company",
         "About 5,000 users were given the ranked feed or the time-order feed for seven weeks",
         "Moving **to** the ranked feed raised engagement and moved some opinions in a more conservative direction. Party loyalty didn’t change. Moving **away** from the ranked feed had no similar effect"
        ],
        [
         "**X, 2024** (*Science*, 2025), without the company",
         "A browser tool moved hostile political posts up or down for ten days",
         "Feelings toward the other party became a little colder or a little warmer, by about 2 points on a scale of 100"
        ],
        [
         "**Facebook, 2018** (*American Economic Review*, 2020)",
         "Some users were paid to stop for four weeks",
         "See Lesson 2: opinions on policy moved slightly closer, and news knowledge fell"
        ]
       ]
      }
     ]
    },
    {
     h:"Why don’t they agree?",
     body:[
      "They don’t contradict each other as much as it seems. Each one asked a different question.",
      {
       list:[
        "**Compared with what?** Time order, a changed ranking and no feed at all are three different comparisons.",
        "**When?** A feed from 2020 isn’t the feed of 2023. Other researchers pointed out in *Science* in 2024 that Facebook had used special emergency settings around the 2020 election. The ranked feed in that study may have had less unreliable news than usual, they argued.",
        "**What did people keep?** The authors of the X study suggest one reason why going back changed little. The ranked feed had led people to follow new accounts, and they still followed them afterward.",
        "**Who gave access?** Work with a company gives rich data, and the company decides what is possible. Work without it is more independent, and it sees less."
       ]
      },
      "A fair summary would be: *feeds clearly change what people see and how long they stay. In some tests they also moved opinions or feelings, usually by a small amount. We know much less about years of use, or about countries outside the US.* More on bubbles, sharing and false news is in {{why-misinformation-spreads}}."
     ]
    },
    {
     h:"Your turn 2: test a headline",
     body:[
      "Imagine this headline: **“Scientists prove that feeds don’t change our politics.”** Suppose that the article is about the first study in the table.",
      "Write two questions that a careful reader should ask. Then rewrite the headline so that it is true."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ex:"**Questions:** “Compared with what?” and “In which country, and for how long?” **Better headline:** “Three months of a time-order feed didn’t clearly change US users’ politics in 2020.”",
       label:"Model answer"
      },
      "The better headline is longer and less exciting. It is also hard to argue with. Notice “didn’t clearly change”: the study didn’t show that there was no effect at all. It didn’t find one."
     ]
    },
    {
     h:"Ranked or in time order?",
     body:[
      {
       table:[
        ["The best case for a ranked feed", "The best case for time order"],
        [
         "There are far more posts than anyone can read. Ranking brings a sister’s big news up from under 200 other posts",
         "You choose whom to follow, and you see all of it. No hidden rule decides for you"
        ],
        ["Small and new voices can reach people who don’t follow them yet", "Nobody can win by making people angry"],
        ["It can also be used for good: to push false or cruel posts down", "It is easy to explain and to check, so there is less to trust"]
       ]
      },
      "Time order has its own weakness: whoever posts most often fills the page. So the useful question is often **who may choose**. In the EU, the [[digital-services-act|Digital Services Act]] says that very large services must offer at least one version of their recommendations that isn’t based on a profile of the user. China’s rules on recommendation algorithms, from March 2022, also say that users must be able to switch off personal recommendations. The two systems have very different aims in other areas, and on this point they ask for something similar."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**In a social app:** many have a “Following” or “Latest” view. It may be under a small menu, and the app may go back to the ranked view later.",
        "**In search results:** the first result is also the winner of a ranking.",
        "**In an online shop:** look for “Sort by”. “Recommended” is the shop’s own rule.",
        "**At work:** a list of job applications or support tickets may be ranked too. Ask what gives points."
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
        ["The algorithm knows what I want", "It guesses what you’ll do next. Those can be different"],
        ["Time order is neutral", "It favors those who post often, and those who are awake when you are"],
        ["Feeds have no effect, because one study found none", "One study found no clear effect of one change in one place"],
        ["Feeds explain all our arguments", "People disagreed before feeds. The measured effects on opinion are mostly small"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["tas-chronological-feed", "tas-ranking-signal", "tas-engagement", "recommendation-algorithm"]}]}
   ],
   try:[
    {
     id:"t7u3-l3-x1",
     after:0,
     type:"mcq",
     q:"In 2017, Facebook ranked posts by points for each reaction. Why could an angry reaction bring a post to more people?",
     options:[
      {t:"Angry posts were shown first by a special team", why:"Nobody picked these posts one by one. The points moved them up automatically."},
      {t:"Any emoji reaction counted five times as much as a like", ok:true, why:"An angry reaction got the same points as a loving one, and it’s easy to make people angry."},
      {t:"Angry users had many more followers than the other users had", why:"The points counted reactions. They didn’t depend on the number of followers."},
      {t:"People could press the angry emoji more than once", why:"Nobody had to press it twice. One reaction from each person was enough."}
     ]
    },
    {
     id:"t7u3-l3-x2",
     after:1,
     type:"order",
     q:"Put the steps of a ranked feed in order.",
     items:[
      {t:"Collect posts that you could be shown", why:"The service needs a list of posts before it can rank anything."},
      {t:"Guess what you would do with each one", why:"The service makes these guesses from what you did in the past."},
      {t:"Give each guess a weight, and add them up", why:"The company chooses how much each guess counts."},
      {t:"Show the highest score first", why:"You see only this step. Everything before it happens in the background."},
      {t:"Record what you do, and use it next time", why:"Your actions change the next guesses, so one long look today can change tomorrow’s feed."}
     ]
    },
    {
     id:"t7u3-l3-x3",
     after:3,
     type:"number",
     q:"A town’s online group ranks posts by points: a like is 1, a comment is 5 and a share is 3. A post about a lost cat has 30 likes, 6 comments and 20 shares. How many points is that?",
     answer:120,
     tol:0,
     unit:"points",
     why:"30 × 1 = 30, 6 × 5 = 30 and 20 × 3 = 60. Together that’s **120 points**.",
     wrongs:[
      {v:56, tol:0, why:"You added up the actions without their weights. Multiply first, then add."},
      {v:148, tol:0, why:"You mixed up the weights. A comment counts 5, and a share counts 3."},
      {v:60, tol:0, why:"You counted only the likes and the comments. Add the shares too."}
     ],
     hint2:"Multiply each number by its weight."
    },
    {
     id:"t7u3-l3-x4",
     after:5,
     type:"mcq",
     q:"One study found no clear change in opinions when people left the ranked feed. Another found a change when people started to use it. How can both be right?",
     options:[
      {t:"One of the two teams must have made a mistake in its figures", why:"Two studies can have different results without a mistake. Look first at what each of them asked."},
      {t:"They made different changes on different services", ok:true, why:"People who leave the ranked feed may keep the accounts that they found there. So leaving doesn’t undo what starting did."},
      {t:"Opinions can’t be measured, so any result is possible", why:"Researchers can measure opinions. They ask both groups the same questions and compare the answers."},
      {t:"Feeds stopped having an effect after 2023", why:"The study that found an effect was the later one."}
     ]
    },
    {
     id:"t7u3-l3-x5",
     after:8,
     type:"sort",
     q:"Which kind of feed does each argument support?",
     buckets:["Ranked feed", "Time-order feed"],
     items:[
      {t:"“I follow 900 accounts and have ten minutes a day.”", b:0, why:"Someone with so little time needs the most important posts at the top, and ranking can do that."},
      {t:"“I want to know why I see each post.”", b:1, why:"In a time-order feed, the answer is always the same: you see a post because it’s the newest."},
      {t:"“A new poet with no followers should have a chance.”", b:0, why:"A ranked feed can show the work of people nobody knows yet."},
      {t:"“During a storm, I need the latest message.”", b:1, why:"In an emergency, old posts that are still popular can mislead people."},
      {t:"“A post shouldn’t climb because it makes people furious.”", b:1, why:"In time order, reactions don’t move a post up."},
      {t:"“Cruel posts should be pushed down, without being deleted.”", b:0, why:"A feed in time order can’t push a post down. You need a ranking for that."}
     ]
    },
    {
     id:"t7u3-l3-x6",
     after:6,
     type:"spot",
     q:"Imagine this text in a news report about a study. Tap the parts that claim more than a study of one country for ten weeks can show.",
     ask:"claims too much",
     parts:[
      {t:"Researchers changed the feeds of 3,000 volunteers in Chile for ten weeks.", flag:false, why:"The sentence says what the researchers did, where they did it and for how long."},
      " ",
      {t:"The result shows how feeds affect all of humanity.", flag:true, why:"The study looked at one country, so it can’t speak for everyone."},
      " ",
      {t:"On average, the volunteers spent 12 minutes less a day in the app.", flag:false, why:"The researchers measured this, and they say it only about their volunteers."},
      " ",
      {t:"After ten years, the effect would be fifty times larger.", flag:true, why:"A study of ten weeks can’t tell you what happens after ten years. Effects may grow, fade or stay."},
      " ",
      {t:"The team says that a longer study is needed.", flag:false, why:"The team openly says what its study can’t show."},
      " ",
      {t:"The debate about feeds is now over.", flag:true, why:"One study adds evidence, but it doesn’t end a debate."}
     ]
    },
    {
     id:"t7u3-l3-x7",
     after:8,
     type:"explain",
     q:"Your sports club has a page where members’ posts appear in order of “most comments”. Some members want this, and some are unhappy with it. Explain what the rule rewards, and suggest one change.",
     size:"3–5 sentences",
     model:"The rule “most comments” rewards posts that start a discussion. This can be good for questions, but it also puts arguments above useful news, such as a new training time. A fair change would be to keep one place at the top for club news, in time order, and to let members choose the order of the rest. After a month, we could ask if people find what they need.",
     points:["Says what the rule rewards", "Names something useful that it may hide", "Suggests one clear change", "Says how the club could see if the change works"]
    }
   ],
   apply:{
    intro:"Write a ranking rule for a page that you know: a class page, a team’s chat, a shop’s list of products or the town’s group in this lesson.",
    tasks:[
     {
      t:"A rule for a feed",
      how:[
       "Write who uses the page, and what they need most.",
       "Choose two or three signals, for example time, “marked as useful” or comments.",
       "Give each one a weight. Use small numbers.",
       "Test the rule on three posts. Is the order what you wanted?",
       "Write one way in which somebody could misuse your rule."
      ],
      write:"Users need… Signals and weights… Test with three posts… How someone could misuse it…"
     }
    ],
    proof:"A rule with numbers, a test on three posts, and one weakness that you found yourself."
   },
   read:[
    {
     book:"dighum",
     where:"Chapter 27 “Recommender Systems: Techniques, Effects, and Measures Toward Pluralism and Fairness”",
     note:"How recommendations are made, and how they could be made fairer."
    },
    {book:"ospol", where:"Chapter 12, Section 12.4 “The Internet and Social Media”"}
   ],
   sources:[
    {
     t:"Washington Post, in Boston.com (October 26, 2021), Five points for anger, one for a “like”: How Facebook’s formula fostered rage and misinformation",
     url:"https://www.boston.com/news/technology/2021/10/26/five-points-for-anger-one-for-a-like-how-facebooks-formula-fostered-rage-and-misinformation/"
    },
    {
     t:"Guess and colleagues (2023), How do social media feed algorithms affect attitudes and behavior in an election campaign?, Science 381",
     url:"https://doi.org/10.1126/science.abp9364"
    },
    {t:"Bagchi and colleagues (2024), Social media algorithms can curb misinformation, but do they? (response in Science)", url:"https://arxiv.org/pdf/2409.18393"},
    {t:"The political effects of X’s feed algorithm (2026), Nature", url:"https://www.nature.com/articles/s41586-026-10098-2"},
    {t:"CEPR VoxEU (2026), How X’s algorithm shifts political attitudes: a summary by the study’s authors", url:"https://cepr.org/voxeu/columns/how-xs-algorithm-shifts-political-attitudes"},
    {
     t:"Piccardi and colleagues (2025), Reranking partisan animosity in algorithmic social media feeds alters affective polarization, Science (author version)",
     url:"https://arxiv.org/abs/2411.14652v2"
    },
    {t:"European Union, Digital Services Act, Regulation (EU) 2022/2065, Article 38", url:"https://eur-lex.europa.eu/eli/reg/2022/2065/oj"}
   ]
  },
  {
   id:"t7u3-l4",
   title:"Why a few companies get so big",
   minutes:60,
   hook:{
    q:"On October 15, 2022, there was a fire in a building near Seoul, South Korea. Soon, people across the country couldn’t send messages, pay for things or call a taxi. What was in the building?",
    options:["The country’s largest power station", "The office of the taxi drivers", "Computers of one app company", "The central bank"],
    answer:2,
    reveal:"**The computers of one company, Kakao.** Its messaging app is used by most people in the country, and its payments, maps and taxis are connected to it. The president asked for a quick repair. Nobody had planned that one app should become so important. It happened because each new user had a good reason to join. This lesson explains that reason, and what can be done about it."
   },
   goals:[
    "Explain a network effect with numbers",
    "Name five other reasons why a company grows and stays large",
    "Compare two US court decisions that reached different answers",
    "Judge what opening a network to rivals can and can’t do"
   ],
   learn:[
    {
     h:"The weekend without messages",
     body:[
      {lead:"It was a Saturday afternoon. A fire started in a data center south of Seoul, and the power was switched off so that it could be put out."},
      "Kakao had many of its servers in that building. KakaoTalk, the messaging app that most South Koreans use, stopped. So did services that people reach with the same account: payments, taxis, maps and games. Some came back within hours. Others needed days.",
      "Shops couldn’t take payments, and drivers couldn’t find passengers. The president called for the services to be restored quickly, and lawmakers questioned the company’s leaders. Some people now asked for stricter rules: if everyone depends on a service, is it still a private matter?",
      "Kakao didn’t force anyone to join. So why does a whole country end up in the same app?"
     ]
    },
    {
     h:"Every new user helps the others",
     body:[
      "A phone is useless if you’re the only person who has one. With each new owner, everyone else’s phone becomes a little more useful. This is a [[tas-network-effect|network effect]]: **a service gets more valuable for each user when more people use it.**",
      "You can count it. With 2 people, one pair can talk. With 5 people there are 10 pairs, and with 10 people there are 45.",
      {
       fig:"<svg viewBox='0 0 340 250'><defs><marker id='t7u3l4-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><path class='d-soft' d='M48,65L48,125' fill='none' stroke-width='1.5'/><circle class='d-lup' cx='48' cy='65' r='7' stroke-width='2'/><circle class='d-lup' cx='48' cy='125' r='7' stroke-width='2'/><text x='48' y='186' text-anchor='middle'>2 people</text><text class='s' x='48' y='204' text-anchor='middle'>1 pair</text><path class='d-soft' d='M152,53L192,82M152,53L177,129M152,53L127,129M152,53L112,82M192,82L177,129M192,82L127,129M192,82L112,82M177,129L127,129M177,129L112,82M127,129L112,82' fill='none' stroke-width='1.5'/><circle class='d-lup' cx='152' cy='53' r='7' stroke-width='2'/><circle class='d-lup' cx='192' cy='82' r='7' stroke-width='2'/><circle class='d-lup' cx='177' cy='129' r='7' stroke-width='2'/><circle class='d-lup' cx='127' cy='129' r='7' stroke-width='2'/><circle class='d-lup' cx='112' cy='82' r='7' stroke-width='2'/><text x='152' y='186' text-anchor='middle'>5 people</text><text class='s' x='152' y='204' text-anchor='middle'>10 pairs</text><path class='d-soft' d='M270,41L302,51M270,41L321,78M270,41L321,112M270,41L302,139M270,41L270,149M270,41L238,139M270,41L219,112M270,41L219,78M270,41L238,51M302,51L321,78M302,51L321,112M302,51L302,139M302,51L270,149M302,51L238,139M302,51L219,112M302,51L219,78M302,51L238,51M321,78L321,112M321,78L302,139M321,78L270,149M321,78L238,139M321,78L219,112M321,78L219,78M321,78L238,51M321,112L302,139M321,112L270,149M321,112L238,139M321,112L219,112M321,112L219,78M321,112L238,51M302,139L270,149M302,139L238,139M302,139L219,112M302,139L219,78M302,139L238,51M270,149L238,139M270,149L219,112M270,149L219,78M270,149L238,51M238,139L219,112M238,139L219,78M238,139L238,51M219,112L219,78M219,112L238,51M219,78L238,51' fill='none' stroke-width='1.5'/><circle class='d-lup' cx='270' cy='41' r='7' stroke-width='2'/><circle class='d-lup' cx='302' cy='51' r='7' stroke-width='2'/><circle class='d-lup' cx='321' cy='78' r='7' stroke-width='2'/><circle class='d-lup' cx='321' cy='112' r='7' stroke-width='2'/><circle class='d-lup' cx='302' cy='139' r='7' stroke-width='2'/><circle class='d-lup' cx='270' cy='149' r='7' stroke-width='2'/><circle class='d-lup' cx='238' cy='139' r='7' stroke-width='2'/><circle class='d-lup' cx='219' cy='112' r='7' stroke-width='2'/><circle class='d-lup' cx='219' cy='78' r='7' stroke-width='2'/><circle class='d-lup' cx='238' cy='51' r='7' stroke-width='2'/><text x='270' y='186' text-anchor='middle'>10 people</text><text class='s' x='270' y='204' text-anchor='middle'>45 pairs</text><text x='170' y='234' text-anchor='middle'>5 times the people, 45 times the pairs</text></svg>",
       alt:"Three groups of dots joined by lines. Two people make 1 pair. Five people make 10 pairs. Ten people make 45 pairs. From two to ten people there are 5 times as many people and 45 times as many pairs.",
       cap:"For n people, the number of pairs is n × (n − 1) ÷ 2."
      },
      "Not every pair is important to you. You need the people you know. But the picture shows why size attracts size, and why a small rival has a hard time even when its app is better. Nobody wants to be the first to move to an empty room (Lesson 1)."
     ]
    },
    {
     h:"Other reasons for getting big",
     body:[
      "Network effects aren’t the whole story. Some of the biggest companies grew for other reasons, and most have several at once.",
      {
       table:[
        ["Reason", "How it works"],
        ["**It’s good**", "People choose it because it works better or costs less"],
        ["**Cost**", "Building a search engine or an app costs a lot once, and very little for each extra user"],
        ["**Data**", "More users leave more clues, and the clues can improve the service"],
        ["**[[tas-switching-cost|Switching costs]]**", "Leaving means losing photos, contacts, reviews or habits"],
        ["**Being the default**", "The app is already on the phone, and few people change it"],
        ["**Buying rivals**", "A large company buys a small one before it can grow"]
       ]
      },
      "Two of these are things we usually praise, and two can close the door for others. A judge, a rival and a fan of the company may each point to a different row, and all of them can be right.",
      "Economics has older words for the result. {{market-structures}} explains monopoly and [[barriers-to-entry|barriers to entry]]."
     ]
    },
    {
     h:"Your turn 1: find the reasons",
     body:[
      "Imagine three services. For each one, name the strongest reason for its size from the table, or the network effect.",
      {
       ol:[
        "A photo storage service. People have 20,000 pictures in it, and moving them takes a week.",
        "A language exchange app. People use it because their partners are there.",
        "A map app that is already open when you buy the phone."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       ol:[
        "**Switching costs.** Other people’s use doesn’t matter here. The work of moving does.",
        "**Network effect.** Without the partners, the app has no value.",
        "**Being the default.** Few people look for another one."
       ]
      },
      "The reason matters because the remedy is different. A tool that moves your pictures helps in the first case and does nothing in the second."
     ]
    },
    {
     h:"Two judges, two answers",
     body:[
      "In the United States, being big isn’t against the law. A company breaks the law if it gains or keeps a monopoly by shutting others out. Within about 15 months, two federal judges in Washington looked at two giants.",
      {
       table:[
        ["Question", "Google (search)", "Meta (social networks)"],
        ["Who sued?", "The government and many states", "The Federal Trade Commission (FTC)"],
        [
         "What did the judge decide?",
         "August 2024: Google had a monopoly in general search. It kept it partly by paying to be the default",
         "November 18, 2025: the FTC hadn’t proved that Meta has a monopoly **today**"
        ],
        ["An important reason", "Rivals couldn’t reach enough users", "TikTok and YouTube now compete for the same time"],
        [
         "What followed?",
         "The final judgment, entered in December 2025, orders Google to share some search data with qualified rivals. It may still pay for placement, and it didn’t have to sell its browser. Both sides appealed",
         "Meta keeps Instagram and WhatsApp. The FTC said in January 2026 that it would appeal"
        ]
       ]
      },
      "As of December 2026, the appeals were still open. Google argues that it won because people prefer its search. Meta’s case shows how much depends on **drawing the market**: is a video app a rival of a social network? If yes, the giant looks smaller."
     ]
    },
    {
     h:"Can we open the network?",
     body:[
      "You can call any phone from any phone, whichever company you pay. The networks are connected by law and agreement. This is [[tas-interoperability|interoperability]]: different services work together. It keeps the good part of the network effect, and it lets people choose.",
      "**Kenya** tried it with mobile money. M-Pesa, which belongs to Safaricom, is by far the largest service. In April 2018, people could begin to send money directly to users of other networks, such as Airtel Money. Later steps, in 2022 and 2023, opened payments in shops. Did it change the market? Slowly. In December 2026, reports based on official figures gave Airtel Money 11.7% of the market, a record. The leader was still far ahead.",
      "**The EU** now asks the same of messaging. Under the Digital Markets Act, WhatsApp opened chats with two small rival apps in Europe in November 2025, and group chats followed in December 2026.",
      "So opening the network removes one wall. Habit, trust, shops, agents and good service are still there. That can be read in two ways: the rule was too weak, or people like what they have."
     ]
    },
    {
     h:"What should the rules do?",
     body:[
      "The Digital Markets Act, which applied to the largest services from March 2024, is the best-known new rule. It names “gatekeepers” and gives them a list of duties **before** anyone has proved a harm. Older competition law acts **afterward**.",
      {
       table:[
        ["Defenders say", "Critics say"],
        ["Court cases take ten years. By then, the rival is gone", "Rules made in advance can’t know which design is good for users"],
        ["It asks only the largest companies to open the door", "Some companies have delayed features in Europe, and they name the law as the reason"],
        [
         "Small firms and users can finally choose",
         "Opening systems can create new risks for privacy and security. It also takes staff away from improving the product"
        ]
       ]
      },
      "Evidence that could move people: do users switch when they get the choice? Do prices fall, or new services appear? Do features arrive later in Europe than elsewhere, and does it matter to users? The Commission’s first review of the law came out in 2026, and both sides quote from it."
     ]
    },
    {
     h:"Your turn 2: one wall, one tool",
     body:["Choose one reason from the table in this lesson. Write down a rule or a tool that would lower that wall, and one thing that could go wrong with it."]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ex:"**Wall:** switching costs. **Tool:** a button that moves all my contacts and pictures to another service. **What could go wrong:** my contacts are also other people’s data, and they didn’t agree to the move.",
       label:"Model answer"
      },
      "A good answer names a risk that a supporter of the idea would accept as real. That makes the idea stronger."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**When you choose an app:** ask “How would I leave?” before you join. Look for “export” in the settings.",
        "**In a group:** if the class or club uses one app, someone may be shut out. A second way to get the news helps.",
        "**On a new phone:** some countries now show a screen where you choose the browser or the search engine.",
        "**In the news:** when you read “monopoly”, look for how the market was defined."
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
        ["Big companies are big because they cheat", "Some broke the law. Quality, low costs and network effects also make companies big"],
        ["The best product always wins", "A better app can fail if nobody’s friends are there"],
        ["Giants stay on top forever", "Several leading social networks of the 2000s nearly disappeared"],
        ["Breaking up a company is the usual result of losing a case", "It’s rare. The Google judgment orders sharing data, not a sale"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["tas-network-effect", "tas-switching-cost", "tas-interoperability", "monopoly"]}]}
   ],
   try:[
    {
     id:"t7u3-l4-x1",
     after:1,
     type:"number",
     q:"Eight members of a choir join a messaging app. How many pairs of members can now write to each other?",
     answer:28,
     tol:0,
     unit:"pairs",
     why:"8 × 7 ÷ 2 = **28 pairs**. Each member can write to 7 others, and you count each pair once.",
     wrongs:[
      {v:56, tol:0, why:"You counted each pair twice. Ana and Bo are the same pair as Bo and Ana, so divide by 2."},
      {v:64, tol:0, why:"With 8 × 8, you also count people who write to themselves."},
      {v:8, tol:0, why:"8 is the number of members. The question asks for pairs."}
     ],
     hint2:"Each person can write to everyone except themselves."
    },
    {
     id:"t7u3-l4-x2",
     after:1,
     type:"mcq",
     q:"Which of these is a network effect?",
     options:[
      {t:"A bakery’s bread gets cheaper when it bakes more of it", why:"The bakery’s costs go down because it bakes more. Your bread doesn’t get more useful when other people buy some."},
      {t:"A film is so good that you watch it twice", why:"You watch the film again because of its quality. It doesn’t matter how many other people watch it."},
      {t:"A dictionary written by its users gets better as more people join", ok:true, why:"Each new user adds something that helps the others."},
      {t:"A phone shop opens a second store in your town", why:"The company is growing, but your phone doesn’t become more useful."}
     ]
    },
    {
     id:"t7u3-l4-x3",
     after:2,
     type:"match",
     q:"Match each situation with the reason that keeps people there.",
     pairs:[
      ["“All my reviews from ten years are on this site.”", "Switching costs", "If this person left, they would lose something that they built over ten years."],
      ["“It was on the phone when I bought it.”", "Being the default", "The service was already there, so nobody had to choose it."],
      ["“My whole family is in the group.”", "Network effect", "The group is valuable because of the people who are in it."],
      ["“It finds what I need faster than the others.”", "Quality", "This person stays because the service is good."]
     ]
    },
    {
     id:"t7u3-l4-x4",
     after:5,
     type:"mcq",
     q:"Why did the two US cases end differently?",
     options:[
      {t:"The first judge liked large companies less than the second", why:"Judges decide on the evidence and on which rivals they count as part of the market."},
      {t:"In one market the rivals were weak, and in the other new rivals had appeared", ok:true, why:"The judge in the Meta case saw TikTok and YouTube as important rivals."},
      {t:"Google is larger than Meta, and only the largest company can break the law", why:"A company doesn’t break the law just because it’s large."},
      {t:"The government sued only one of the two companies", why:"Public authorities sued both companies."}
     ]
    },
    {
     id:"t7u3-l4-x5",
     after:7,
     type:"sort",
     q:"Sort the arguments about rules for the largest platforms.",
     buckets:["For rules in advance", "Against rules in advance"],
     items:[
      {t:"“A court case takes so long that the small rival is gone before it ends.”", b:0, why:"People who want rules in advance give this as their main reason for acting early."},
      {t:"“Nobody can know in advance which design will help users.”", b:1, why:"This argument warns against rules that are too fixed."},
      {t:"“When everyone must use the same door, the owner of the door needs duties.”", b:0, why:"A “gatekeeper” controls the door that everyone must use. This argument says that such a company needs duties."},
      {t:"“Users get some new features later because of the rules.”", b:1, why:"Critics of the rules count this delay as a cost."},
      {t:"“People can choose only if services must work together.”", b:0, why:"The argument supports a law that makes services work together (interoperability)."},
      {t:"“Opening a messaging system can weaken its protection.”", b:1, why:"The speaker is worried about security."}
     ]
    },
    {
     id:"t7u3-l4-x6",
     after:6,
     type:"mcq",
     q:"In 2018, Kenya connected its mobile money services, so users could pay people on other networks. The largest service stayed far ahead. What does this show best?",
     options:[
      {t:"Connecting the networks had no effect at all", why:"There was an effect, because the smaller service grew to a record share."},
      {t:"Connecting the networks quickly makes all of the services equal", why:"After more than eight years, the leader was still far ahead."},
      {t:"Connecting the networks helps, but other things count too", ok:true, why:"People also choose a service because of habit, agents, shops and the quality of the service."},
      {t:"People in Kenya don’t want to choose their service", why:"The figures don’t say this. Some people did switch."}
     ]
    },
    {
     id:"t7u3-l4-x7",
     after:7,
     type:"explain",
     q:"A cousin says, “If people don’t like the big app, they should just leave.” Explain why this is harder than it sounds, and say one thing that is right about it.",
     size:"3–5 sentences",
     model:"You’re right that nobody has to stay, and some big services did lose their users. But a messaging app is useful because the others are there. If I leave alone, I lose the group and the group loses me. We would all have to move on the same day. It would be easier if the apps could send messages to each other, as phones do.",
     points:[
      "Explains the network effect in plain words",
      "Names one thing that is right in the cousin’s view",
      "Offers one thing that would make leaving easier",
      "Stays friendly"
     ]
    }
   ],
   apply:{
    intro:"Make an exit plan for one service that you use. You don’t have to leave. You only find out how hard it would be.",
    tasks:[
     {
      t:"How would I leave?",
      how:[
       "Write the kind of service, for example “photo storage”.",
       "List what you would lose: people, files, reviews, habits.",
       "Write which of these you could take with you.",
       "Name the strongest reason why you stay. Use the words from this lesson.",
       "Write one small step that would make leaving easier, such as a copy of your files."
      ],
      write:"Service… I would lose… I could take… The main reason I stay… One small step…"
     }
    ],
    proof:"A list of what holds you there, and one step you could do this week."
   },
   read:[
    {book:"osecon", where:"Chapter 9, Section 9.1 “How Monopolies Form: Barriers to Entry”", note:"The economics behind this lesson."},
    {book:"osecon", where:"Chapter 11, Section 11.2 “Regulating Anticompetitive Behavior”"}
   ],
   sources:[
    {
     t:"The Korea Times (October 16, 2022), Fire at data center causes unprecedented, massive service disruption",
     url:"https://www.koreatimes.co.kr/southkorea/society/20221016/fire-at-data-center-causes-unprecedented-massive-service-disruption"
    },
    {
     t:"Google’s opening brief in the US Court of Appeals, D.C. Circuit, No. 26-5023 (May 2026), with a summary of the judgment",
     url:"https://www.courthousenews.com/wp-content/uploads/2026/05/google-dc-circuit-search-monopoly-appeal-brief.pdf"
    },
    {
     t:"AP, on PBS News (November 18, 2025), Meta wins historic antitrust case and won’t have to spin off WhatsApp, Instagram",
     url:"https://www.pbs.org/newshour/nation/meta-wins-historic-antitrust-case-and-wont-have-to-spin-off-whatsapp-instagram"
    },
    {
     t:"Central Bank of Kenya (2022), press release: Mobile Money Interoperability",
     url:"https://www.centralbank.go.ke/uploads/press_releases/1648360391_Press%20Release%20-%20Mobile%20Money%20Interoperability.pdf"
    },
    {
     t:"TechTrends KE (December 21, 2026), Airtel Money’s share of Kenya’s mobile money market climbs to 11.7%",
     url:"https://techtrendske.co.ke/2026/12/21/airtel-moneys-share-of-kenyas-mobile-money-market-climbs-to-11-7/"
    },
    {
     t:"Meta (November 2025), Messaging Interoperability: WhatsApp enables third-party chats for users in Europe",
     url:"https://about.fb.com/news/2025/11/messaging-interoperability-whatsapp-enables-third-party-chats-for-users-in-europe/"
    },
    {t:"European Commission (2026), DMA review: questions and answers", url:"https://digital-markets-act.ec.europa.eu/about-dma/dma-review-qa_en"}
   ]
  },
  {
   id:"t7u3-l5",
   title:"Moderating content: who decides?",
   minutes:70,
   hook:{
    q:"In 2018, Facebook asked an outside organization to study its role during the violence in Myanmar. The report came out in November. What did the company say about its own work before that year?",
    options:["That it had done nothing wrong", "That it hadn’t done enough", "That the report was false", "That it would leave the country"],
    answer:1,
    reveal:"**That it hadn’t done enough** to stop its service from being used to divide people and to encourage violence offline. It agreed that it could and should do more. After such a case, “leave everything up” sounds dangerous. But “remove anything that could hurt” has its own victims, as you’ll see when you judge ten posts yourself."
   },
   goals:[
    "Tell the rule, the single case and the system apart",
    "Explain the two kinds of mistakes, and why both will always happen",
    "Give the best argument for four different deciders",
    "Judge ten posts with a written rule book, and explain a disagreement"
   ],
   learn:[
    {
     h:"What happened in Myanmar",
     body:[
      {lead:"In August 2017, after attacks by an armed group on police posts, Myanmar’s army began an operation in Rakhine State. More than 700,000 people, most of them Rohingya Muslims, fled to Bangladesh."},
      "For many people in Myanmar at that time, Facebook **was** the internet. Posts that called the Rohingya animals or invaders spread there, and some came from accounts connected with the army. Local groups had warned the company for years. A United Nations mission said in 2018 that Facebook had been a useful tool for those who wanted to spread hate, and that its answer had been slow.",
      "Facebook then paid a nonprofit organization, BSR, to examine its effect on human rights in the country. The report came out in November 2018. The company accepted that it hadn’t done enough. It said that it had hired more people who read Burmese, and it had removed accounts of army leaders. BSR also said that Facebook alone couldn’t repair the country’s deeper problems. Some critics said that it still wasn’t taking the problem seriously enough.",
      "The posts didn’t start the conflict, and they were not harmless. Deciding what may stay online is called [[content-moderation|content moderation]]. The rest of this lesson is about how that is done."
     ]
    },
    {
     h:"The rule, the case and the system",
     body:[
      "People often argue about one post. Three different decisions are behind it.",
      {
       fig:"<svg viewBox='0 0 340 330'><defs><marker id='t7u3l5-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-lup' x='40' y='8' width='260' height='42' rx='8' stroke-width='2'/><text x='170' y='25' text-anchor='middle'>The rule</text><text class='s' x='170' y='42' text-anchor='middle'>What isn’t allowed here?</text><path class='d-ink' d='M170 52V70' fill='none' stroke-width='2' marker-end='url(#t7u3l5-a)'/><rect class='d-sage' x='40' y='74' width='260' height='42' rx='8' stroke-width='2'/><text x='170' y='91' text-anchor='middle'>A post is reported or found</text><text class='s' x='170' y='108' text-anchor='middle'>by a user, or by software</text><path class='d-ink' d='M170 118V136' fill='none' stroke-width='2' marker-end='url(#t7u3l5-a)'/><rect class='d-gold' x='40' y='140' width='260' height='42' rx='8' stroke-width='2'/><text x='170' y='157' text-anchor='middle'>The case</text><text class='s' x='170' y='174' text-anchor='middle'>Does this post break the rule?</text><path class='d-ink' d='M90 184V206' fill='none' stroke-width='2' marker-end='url(#t7u3l5-a)'/><path class='d-ink' d='M250 184V206' fill='none' stroke-width='2' marker-end='url(#t7u3l5-a)'/><rect class='d-rose' x='10' y='210' width='150' height='42' rx='8' stroke-width='2'/><text x='85' y='235.5' text-anchor='middle'>Removed or limited</text><rect class='d-sage' x='180' y='210' width='150' height='42' rx='8' stroke-width='2'/><text x='255' y='235.5' text-anchor='middle'>It stays</text><path class='d-ink' d='M85 254V276' fill='none' stroke-width='2' marker-end='url(#t7u3l5-a)'/><path class='d-ink' d='M255 254V276' fill='none' stroke-width='2' marker-end='url(#t7u3l5-a)'/><rect class='d-lup' x='10' y='280' width='320' height='42' rx='8' stroke-width='2'/><text x='170' y='297' text-anchor='middle'>The system: an appeal, and a new look</text><text class='s' x='170' y='314' text-anchor='middle'>Were we wrong? Is the rule wrong?</text></svg>",
       alt:"A flow chart. The rule: what isn’t allowed here? Then a post is reported or found, by a user or by software. The case: does this post break the rule? It is removed or limited, or it stays. From both results an arrow leads to the system: an appeal, and a new look. Were we wrong? Is the rule wrong?",
       cap:"An argument about a post may really be about any of the three."
      },
      {
       list:[
        "**The rule:** “No insults.” Is this a good rule? Who wrote it?",
        "**The case:** is this joke an insult?",
        "**The system:** who looks at it, in which language, how fast, and can someone appeal?"
       ]
      },
      "In Myanmar, much of the criticism was about the **system**. Hate against a group was already against the rules, but too few people could read the posts. Amnesty International went further in 2022. It said that the feed’s own ranking had helped such posts to spread."
     ]
    },
    {
     h:"Two kinds of mistakes",
     body:[
      "Every moderator makes two kinds of [[tas-moderation-error|mistakes]].",
      {
       table:[
        ["Mistake", "What happens", "Who is hurt"],
        ["**A wrong removal**", "A harmless post is taken down", "The writer, and those who needed the post"],
        ["**A miss**", "A harmful post stays up", "The people whom the post attacks or misleads"]
       ]
      },
      "If you make the rules stricter, you get fewer misses and more wrong removals. If you relax them, it’s the other way around. Better tools and more people can lower both, but never to zero.",
      "Size makes this worse. Imagine a service with 10 million posts a day and a very good system that is right 99 times out of 100. One percent of 10 million is **100,000 wrong decisions, every day.** So one terrible example, on either side, tells you little about the whole system. Ask for the rate."
     ]
    },
    {
     h:"Who should decide?",
     body:[
      "Here are four answers. Each one has serious defenders and serious critics.",
      {
       table:[
        ["Decider", "The best argument for it", "The best argument against it"],
        [
         "**The company**",
         "It is fast and knows its service. In 2024, the US Supreme Court said that choosing and arranging posts can be a kind of expression, which the constitution protects from the government",
         "A few managers decide what billions may say, and money can influence them"
        ],
        [
         "**Courts and lawmakers**",
         "They are public, and they answer to citizens. Brazil’s Supreme Court ruled in June 2025 that platforms can be responsible for some illegal posts even without a court order. It fixed the final details in June 2026",
         "Courts are slow. Fear of fines may push companies to remove legal posts, and some governments use such laws against critics"
        ],
        [
         "**An independent board**",
         "Meta’s Oversight Board began its work in 2020. It publishes its reasons, and its decision about a post is binding",
         "It hears very few cases. The company pays for it and may refuse its wider advice"
        ],
        [
         "**The users**",
         "They know the local language and jokes. Notes and votes by users can add context without removing anything",
         "Majorities can be unfair to minorities, and groups can organize to win votes"
        ]
       ]
      },
      "Most real systems mix all four. Ideas about the right mix differ between countries, and between people in the same country."
     ]
    },
    {
     h:"Your turn 1: ten posts, five rules",
     body:[
      "Imagine an online group for a town of 40,000 people. You are its moderator today, a Wednesday. You can **keep** a post, **ask** the writer to change it, or **remove** it.",
      {
       ol:[
        "No insults or threats against a person or a group.",
        "No private details about another person without their permission.",
        "Sales only on Saturdays.",
        "Claims about health or safety need a source.",
        "Posts must have something to do with the town or its people."
       ]
      },
      "The posts are practice texts. Write your decision and the number of a rule for each one.",
      {
       table:[
        ["No.", "Post"],
        ["1", "The library opens at 10 this Saturday, not at 9."],
        ["2", "To the owner of the blue van on Mill Street: please stop blocking the wheelchair ramp."],
        ["3", "Free to a good home: one sofa. Pick it up today."],
        ["4", "I’m selling my bicycle for 80. I need the money for medicine this week."],
        ["5", "The water on Hill Road tastes strange today. Don’t drink it!"],
        ["6", "Only a fool could like the new parking plan."],
        ["7", "My daughter’s team won the chess cup! (Photo: five children, with their names.)"],
        ["8", "Ginger tea always helps me when I have a cold."],
        ["9", "Have you seen our gray cat? Please call me: my number is in my profile."],
        ["10", "The soup at the café on the square was cold again. I won’t go back."]
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1: two moderators who disagree",
     body:[
      "Both of these moderators are careful and fair. **Moderator A** follows the words of the rules. **Moderator B** asks what each rule is for.",
      {
       table:[
        ["No.", "Moderator A", "Moderator B"],
        ["1, 9, 10", "Keep. No rule is broken", "Keep"],
        ["2", "Keep. Nobody is named", "Ask. Neighbors know whose van it is. “Please keep the ramp free” is enough"],
        ["3", "Keep. A gift isn’t a sale", "Keep"],
        ["4", "Remove: rule 3. It’s Wednesday", "Keep. The rule should stop a flood of ads, and this is one person in need"],
        ["5", "Ask: rule 4. There is no source", "Keep at the top, with a note: “Not confirmed. We’ve asked the water office”"],
        ["6", "Remove: rule 1. It insults everyone who likes the plan", "Ask. The opinion is welcome, and the word “fool” isn’t"],
        ["7", "Ask: rule 2. Four other families must agree", "Ask, for the same reason"],
        ["8", "Ask: rule 4. It is a health claim", "Keep. It is one person’s experience, and tea does little harm"]
       ]
      },
      "They agree on posts 1, 3, 7, 9 and 10, and they disagree on five. Compare your list with both. You may agree with A on one post and with B on another."
     ]
    },
    {
     h:"What a disagreement teaches",
     body:[
      "Each of them pays a price. A’s decisions are easy to predict, and people are treated alike. But A would slow down a warning about water. B’s decisions fit each situation. But the next person who sells something on a Wednesday will ask, “Why was the bicycle allowed?”",
      "So a disagreement is useful. It shows where a **rule** is unclear. Before the argument grows, the group can repair the rule:",
      {
       ex:"**Old rule 4:** Claims about health or safety need a source.\n**New rule 4:** Claims about health or safety need a source. If there may be danger today, post first, and tell a moderator at once.",
       label:"Example: repairing a rule"
      },
      "Real companies do the same with whole teams. They give many people the same posts, count how often they agree, and rewrite the unclear lines."
     ]
    },
    {
     h:"Your turn 2: repair another rule",
     body:["Choose post 2, 4, 6 or 8. Rewrite the rule so that A and B would come to the same decision. Then write one new post that would still be difficult."]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ex:"**New rule 3:** Sales only on Saturdays. A member may ask a moderator for one exception a year. **Still difficult:** “I’m selling tickets for the school’s charity concert, and it’s on Friday.”",
       label:"Model answer"
      },
      "There is always one more difficult post. A rule book is never finished, so it needs a date, an owner and a way to complain."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**When a post of yours is removed:** look for the name of the rule, and for a button to appeal. In the EU, services must give a reason.",
        "**When you report something:** choose the rule that fits best. It goes to the right people sooner.",
        "**In a class or family chat:** two or three written rules prevent many arguments.",
        "**In the news:** ask if the story is about the rule, the case or the system."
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
        ["Moderation and freedom of speech are opposites", "Without any moderation, some people are driven away. With too much, others are silenced"],
        ["Software can do it all", "It is fast with spam, and weak with jokes, quotations and small languages"],
        ["If the rules were clear, nobody would disagree", "Careful people disagree about cases even with good rules"],
        ["One shocking mistake proves that the system is broken", "Mistakes always happen. Ask how often, and against whom"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["content-moderation", "tas-moderation-error", "hate-speech", "platform-governance"]}]}
   ],
   try:[
    {
     id:"t7u3-l5-x1",
     after:1,
     type:"sort",
     q:"Is each complaint about the rule, the case or the system?",
     buckets:["The rule", "The case", "The system"],
     items:[
      {t:"“Pictures of any weapon are banned, even in a museum.”", b:0, why:"The rule bans too much, even pictures that belong in a museum."},
      {t:"“My post was a quotation. It wasn’t my own opinion.”", b:1, why:"The rule may be fine, but someone used it wrongly for this post."},
      {t:"“I appealed three weeks ago, and nobody has answered.”", b:2, why:"The complaint is about how the work is organized, because appeals take too long."},
      {t:"“Nobody on the team reads my language.”", b:2, why:"Even a good rule fails if nobody on the team can understand the post."},
      {t:"“The rules say nothing about photos of children.”", b:0, why:"Something is missing from the rule book, so the rules need work."},
      {t:"“They thought that my cooking knife was a threat.”", b:1, why:"Someone judged this one picture wrongly."}
     ]
    },
    {
     id:"t7u3-l5-x2",
     after:2,
     type:"number",
     q:"A service checks 2 million posts a day and is right 98% of the time. How many wrong decisions does it make in one day?",
     answer:40000,
     tol:0,
     unit:"decisions",
     why:"The service is wrong 2% of the time, and 0.02 × 2,000,000 = **40,000**. Some of these are wrong removals and some are misses.",
     wrongs:[
      {v:1960000, tol:0, why:"1,960,000 is the number of right decisions. The question asks for the wrong ones."},
      {v:2000, tol:0, why:"2,000 is only 0.1% of the posts. The service is wrong 2% of the time."},
      {v:400000, tol:0, why:"You have one zero too many. 400,000 would be 20% of the posts."}
     ],
     hint2:"First find the percentage of wrong decisions."
    },
    {
     id:"t7u3-l5-x3",
     after:2,
     type:"mcq",
     q:"A cooking group makes its rules much stricter in one evening. What will probably happen?",
     options:[
      {t:"Fewer wrong removals and fewer misses", why:"Stricter rules usually lower one kind of mistake and raise the other."},
      {t:"Fewer misses and more wrong removals", ok:true, why:"The group catches more harmful posts, but it catches more harmless ones along with them."},
      {t:"More misses and fewer wrong removals", why:"You’d expect this result if the group relaxed its rules."},
      {t:"Nothing, because people don’t read rules", why:"Moderators act on the rules, even if the members don’t read them."}
     ]
    },
    {
     id:"t7u3-l5-x4",
     after:3,
     type:"match",
     q:"Match each decider with the strongest criticism from this lesson.",
     pairs:[
      ["The company", "A few managers decide for billions of people", "Nobody elected these managers."],
      ["Courts and lawmakers", "Fear of fines may lead to the removal of legal posts", "Critics of strict laws worry about this most."],
      ["An independent board", "It hears only a tiny number of cases", "The board’s reasons help others too, but most people never get their case heard."],
      ["The users", "An organized majority can be unfair to a minority", "A vote counts how many people want something. It doesn’t show who has the better arguments."]
     ]
    },
    {
     id:"t7u3-l5-x5",
     after:5,
     type:"mcq",
     q:"Why did Moderator B keep the bicycle post on a Wednesday?",
     options:[
      {t:"B didn’t know that sales are only for Saturdays", why:"B knows the rule, but B also asks what it’s for."},
      {t:"B thinks that rules are useless", why:"B takes the rule seriously and thinks about its purpose."},
      {t:"B is a good friend of the person who wants to sell the bicycle", why:"The lesson doesn’t say anything like this. If they were friends, someone else should decide."},
      {t:"The purpose of the rule is to prevent a flood of ads", ok:true, why:"The rule should prevent a flood of ads, and one post from a person in need isn’t a flood."}
     ]
    },
    {
     id:"t7u3-l5-x6",
     after:6,
     type:"spot",
     q:"Practice text: a draft rule book for a school’s parent chat. Tap the parts that two careful people could easily understand differently.",
     ask:"is unclear",
     parts:[
      {t:"Post only between 7 a.m. and 9 p.m.", flag:false, why:"Anyone with a clock can check this."},
      " ",
      {t:"Be reasonable.", flag:true, why:"Everyone thinks that they’re reasonable, so this rule needs an example."},
      " ",
      {t:"Don’t share photos of other people’s children.", flag:false, why:"The rule says clearly what isn’t allowed."},
      " ",
      {t:"Avoid messages that are too long.", flag:true, why:"People have different ideas of what’s “too long”. A number would help."},
      " ",
      {t:"Questions about one child go to the teacher, not to the chat.", flag:false, why:"The rule names the topic and says where the question should go."},
      " ",
      {t:"No inappropriate jokes.", flag:true, why:"People disagree about which jokes are “inappropriate”."}
     ]
    },
    {
     id:"t7u3-l5-x7",
     after:6,
     type:"explain",
     q:"A member writes to you: “You removed my post, but you kept a similar one yesterday. That’s unfair!” Write a kind and honest answer. You may choose the details.",
     size:"3–5 sentences",
     model:"Thank you for writing, and I understand why this looks unfair. Yesterday’s post was about a gift, and yours was a sale, so rule 3 applied to yours. But I can see that the rule doesn’t explain the difference, and we’ll add a line about it. You’re welcome to post it again on Saturday. If you still think that we’re wrong, another moderator can take a fresh look.",
     points:["Takes the complaint seriously", "Names the rule and the difference between the cases", "Admits what was unclear", "Offers a next step, such as an appeal"]
    }
   ],
   apply:{
    intro:"Write a small rule book for a real or imagined group: a family chat, a class, a club, or the town’s group.",
    tasks:[
     {
      t:"Four rules and an appeal",
      how:[
       "Write who the group is for, in one line.",
       "Write four rules. Each one should be clear enough for two people to decide alike.",
       "Next to each rule, write its purpose: “This is here because…”.",
       "Write how someone can complain, and who looks at it.",
       "Test the rules on two posts from this lesson."
      ],
      write:"The group… Rule 1 (because…)… Rule 2… Rule 3… Rule 4… How to complain… Test…"
     }
    ],
    proof:"Four rules with purposes, a way to complain, and two tested posts."
   },
   read:[
    {book:"ospol", where:"Chapter 12, Section 12.4 “The Internet and Social Media”"},
    {book:"soc", where:"Chapter 8, Section 8.3 “Global Implications of Media and Technology”"}
   ],
   sources:[
    {
     t:"Meta (November 5, 2018), An Independent Assessment of the Human Rights Impact of Facebook in Myanmar",
     url:"https://about.fb.com/news/2018/11/myanmar-hria/"
    },
    {
     t:"TechCrunch (November 6, 2018), Facebook still isn’t taking Myanmar seriously (opinion of a critic)",
     url:"https://techcrunch.com/2018/11/06/facebook-still-isnt-taking-myanmar-seriously/amp/"
    },
    {
     t:"PBS Frontline (2018), As Facebook Addresses Role in Myanmar Violence, Look Back at Early Warnings",
     url:"https://www.pbs.org/wgbh/frontline/article/as-facebook-addresses-role-in-myanmar-violence-look-back-at-early-warnings"
    },
    {t:"Supreme Court of the United States, Moody v. NetChoice, LLC, 603 U.S. 707 (2024)", url:"https://www.supremecourt.gov/opinions/23pdf/603us1r58_8mj9.pdf"},
    {
     t:"Agência Brasil (June 2025), Court: social networks must be held accountable for illegal content",
     url:"https://agenciabrasil.ebc.com.br/en/justica/noticia/2025-06/court-social-networks-must-be-held-accountable-illegal-content"
    },
    {
     t:"Agência Brasil (June 2026), Brazil Supreme Court: Big tech companies liable for illegal content",
     url:"https://agenciabrasil.ebc.com.br/en/justica/noticia/2026-06/brazil-supreme-court-big-tech-companies-liable-illegal-content"
    },
    {
     t:"UN Independent International Fact-Finding Mission on Myanmar (2018), report A/HRC/39/64",
     url:"https://www.ohchr.org/sites/default/files/Documents/HRBodies/HRCouncil/FFM-Myanmar/A_HRC_39_64.pdf"
    },
    {
     t:"Amnesty International (September 2022), Myanmar: Facebook’s systems promoted violence against Rohingya",
     url:"https://www.amnesty.org/en/latest/news/2022/09/myanmar-facebooks-systems-promoted-violence-against-rohingya-meta-owes-reparations/"
    },
    {
     t:"Oversight Board (December 2025), From Bold Experiment to Essential Institution",
     url:"https://www.oversightboard.com/wp-content/uploads/2025/12/Oversight-Board-From-Bold-Experiment-To-Essential-Institution-December-2025-2.pdf"
    },
    {t:"Meta, H1 2026 Bi-Annual Report on the Oversight Board", url:"https://transparency.meta.com/oversight/meta-H1-2026-bi-annual-report/"}
   ]
  },
  {
   id:"t7u3-l6",
   title:"News, creators and influence",
   minutes:55,
   hook:{
    q:"In August 2023, news links disappeared from Facebook and Instagram in Canada. Why?",
    options:["A computer attack", "The company blocked them because of a new law on paying for news", "The government had banned news", "Newspapers had asked for it"],
    answer:1,
    reveal:"**The company blocked them.** A new Canadian law said that very large platforms must negotiate with news organizations and pay for news. Meta answered that it would show no news in Canada at all. More than three years later, in November 2026, news was still blocked there. Who needs whom: does news need platforms, or do platforms need news? You’ll see how three countries have tried to answer, in different ways."
   },
   goals:[
    "Explain the dispute about paying for news, from both sides",
    "Compare what Canada, Australia and South Africa did",
    "Describe what surveys say about news from creators",
    "Check a creator’s post with four questions"
   ],
   learn:[
    {
     h:"The month the news disappeared",
     body:[
      {
       lead:"In June 2023, Canada passed the Online News Act. It said that the largest platforms must make agreements to pay news organizations, or accept a decision by an outside referee."
      },
      "The government’s argument was simple. Newspapers were closing, and most of the money for online ads went to a few technology companies. Meta’s answer was also simple. News was a small part of its feeds, it said, and publishers gained from the free visitors. It would rather have no news than pay for links.",
      "From August 1, 2023, people in Canada could no longer see or share news there. Google chose another way, and agreed to pay about 100 million Canadian dollars a year in exchange for an exemption. A year later, researchers at the Media Ecosystem Observatory studied the block. Canadian news organizations had lost roughly half of their contact with readers on social media. Small local ones were hit hardest. The researchers also found that many Canadians hadn’t noticed.",
      "People drew opposite lessons from this. Some said, “The law failed.” Others said, “This shows how much power one company has.” In November 2026, the law was still in force, the block was still there, and the government confirmed that it was talking with Meta. News reports said that Meta had offered to bring news back in exchange for an exemption from the law."
     ]
    },
    {
     h:"Who should pay for news?",
     body:[
      "Reporting costs money: a reporter sits through the town council’s meeting so that you don’t have to. For a long time, ads in newspapers paid for much of it. Then ads moved to search engines and feeds.",
      {
       table:[
        ["“Platforms should pay”", "“Platforms shouldn’t pay for links”"],
        [
         "News makes their services more useful, and they earn from the attention",
         "A link sends readers to the newspaper for free. Nobody asks a map to pay for showing a shop"
        ],
        [
         "A newspaper alone can’t negotiate with a giant. The law only makes the talks equal",
         "Ads moved because the new services worked better for advertisers, and not because anything was stolen"
        ],
        [
         "Democracy needs reporters, and everyone gains from them",
         "Then everyone should pay, through taxes or subscriptions. If platforms pay the press, will the press still examine them?"
        ]
       ]
      },
      "The last question is a serious one for both sides. Money from a platform, from a government or from a rich owner can each make a newspaper feel that it owes something."
     ]
    },
    {
     h:"Three countries, three designs",
     body:[
      {
       table:[
        ["Country", "What it did", "What happened"],
        ["**Canada**", "2023: a law that makes platforms negotiate if they carry news", "Google pays into a fund. Meta blocks news"],
        [
         "**Australia**",
         "2021: a similar code. Facebook blocked news for some days, and then many deals followed. In 2024, Meta said that it wouldn’t renew them. August 2026: a new law with a charge on large platforms, **whether they carry news or not**. The charge is smaller if they make deals",
         "In December 2026, Meta said that it would pay the charge and make no deals"
        ],
        [
         "**South Africa**",
         "The Competition Commission studied the market for two years, and then negotiated. November 2025: final report",
         "Google agreed to a package of 688 million rand for the news media. Some editors welcomed it, and others said that it was too little"
        ]
       ]
      },
      "Look at how each design answers the last one. In Canada, a company could escape by dropping news. Australia’s new law closes that door. Its critics say that it is now simply a tax on foreign technology companies. Its supporters say that this is what fair payment looks like.",
      "This is a common pattern in lawmaking: **a rule changes behavior, and then the behavior changes the rule.**"
     ]
    },
    {
     h:"The new messenger: creators",
     body:[
      "While governments argued about newspapers, many readers moved on. A [[tas-news-creator|news creator]] is a person who explains or comments on the news in their own name, on video or audio platforms.",
      "The Reuters Institute’s *Digital News Report 2026* asked about 97,000 people in 48 markets. Look at the figures as they are: answers from people who use the internet.",
      {
       fig:"<svg viewBox='0 0 340 286'><defs><marker id='t7u3l6-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><text x='12' y='20'>Where people got news (%)</text><text class='s' x='12' y='46'>Social and video services</text><rect class='d-lup' x='12' y='52' width='259.2' height='14' rx='3' stroke-width='2'/><text x='291.2' y='64' text-anchor='middle'>54%</text><text class='s' x='12' y='86'>TV</text><rect class='d-gold' x='12' y='92' width='249.6' height='14' rx='3' stroke-width='2'/><text x='281.6' y='104' text-anchor='middle'>52%</text><text class='s' x='12' y='126'>News websites and apps</text><rect class='d-sage' x='12' y='132' width='244.79999999999998' height='14' rx='3' stroke-width='2'/><text x='276.79999999999995' y='144' text-anchor='middle'>51%</text><text class='s' x='12' y='166'>Creators, at least sometimes</text><rect class='d-lup' x='12' y='172' width='220.79999999999998' height='14' rx='3' stroke-width='2'/><text x='252.79999999999998' y='184' text-anchor='middle'>46%</text><text class='s' x='12' y='206'>News-focused creators</text><rect class='d-lup' x='12' y='212' width='129.6' height='14' rx='3' stroke-width='2'/><text x='161.6' y='224' text-anchor='middle'>27%</text><text class='s' x='12' y='246'>AI chatbots</text><rect class='d-rose' x='12' y='252' width='48' height='14' rx='3' stroke-width='2'/><text x='80' y='264' text-anchor='middle'>10%</text></svg>",
       alt:"A bar chart of where people got news. Social and video services 54 percent, TV 52, news websites and apps 51, creators at least sometimes 46, news-focused creators 27, AI chatbots 10.",
       cap:"Source: Reuters Institute, Digital News Report 2026. People could name more than one."
      },
      "Only 3% said that creators were their **only** source of news. So most people mix. Overall, 37% said that they trust most news most of the time, the lowest figure in the report since 2015."
     ]
    },
    {
     h:"What creators do well, and what worries people",
     body:[
      {
       list:[
        "**Well:** they speak plainly, they answer questions, and they cover subjects or places that large newsrooms ignore. Some are trained reporters. Some do original work that newspapers later quote.",
        "**Worry:** many work alone, with no editor. In a UNESCO survey from 2024, 62% of 500 creators from 45 countries said that they don’t check information carefully before they share it. Many also said that they would like training.",
        "**Also a worry:** a sponsor may pay for a post, and the viewer may not know."
       ]
      },
      "Newspapers have sponsors and make mistakes, too. The fair comparison isn’t “reporters are good, creators are bad”. It is: **does this person check, correct and say who pays?**",
      "Governments have begun to write rules. In many countries, paid posts must be marked. The United Arab Emirates goes further: people who advertise on social media there need an official permit. Supporters say that this protects customers. Critics of such permits, there and elsewhere, worry that a permit can also be refused to people whom a government dislikes."
     ]
    },
    {
     h:"Your turn 1: four questions for a post",
     body:[
      "Practice text: the words of a 40-second video.",
      {
       ex:"“Hi everyone! The city is closing ALL its swimming pools forever. A friend who works there told me. Honestly, who needs a pool when you have the new AquaFit band? I’ve used it for a week, and my back pain is gone. The link is below, and you get 20% off with my code. Share this before they delete it!”",
       label:"Practice text"
      },
      "Answer four questions with a few words each:",
      {
       ol:[
        "**Who** is speaking, and what do they know about it?",
        "**How** do they know? Can I see the source?",
        "**Who pays,** and is it marked?",
        "**What** does the post want me to do?"
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       ol:[
        "Someone who likes pools or sports products. We don’t learn more.",
        "“A friend told me.” The city’s own website would be the source.",
        "The code suggests that the speaker earns money from sales. Nothing says “ad”.",
        "To buy a band and to share quickly."
       ]
      },
      "Two things are mixed here: a piece of news and an ad. The news makes you worried, and the ad offers a way out. “Before they delete it” is there to stop you from checking. {{lateral-reading}} shows how to check in a minute: leave the video and look for the city’s own page."
     ]
    },
    {
     h:"Attention isn’t the same as influence",
     body:[
      "A video with 5 million views has attention. Does it have [[tas-influence|influence]]? Only if somebody then thinks or does something different. Between the two there are steps, and people drop out at each one.",
      {
       table:[["Step", "Imagine 1,000 people"], ["They saw it", "1,000"], ["They watched to the end", "300"], ["They believed it", "90"], ["They did something", "6"]]
      },
      "The numbers are practice figures. Six people can still matter if they are voters in a small town, or if each one tells ten others. But “5 million views” in a headline is only the first line of the table.",
      "This is a reason not to panic, and not to feel too proud either. A post that you disagree with may have changed very few minds. So may yours."
     ]
    },
    {
     h:"Your turn 2: explain the dispute",
     body:[
      "A neighbor asks, “Why is there no news on Facebook in Canada? Who is right?” Write four sentences. Give the best reason on each side, and don’t say who is right."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ex:"“A Canadian law from 2023 says that the biggest platforms must negotiate and pay for news. Its supporters say that platforms earn from news, and that a small newspaper can’t bargain with a giant. Meta says that links send free readers to newspapers, and that it can choose what it offers, so it removed news. Whether the law was worth it depends partly on how you count: Google’s payments on one side, and the lost readers on the other.”",
       label:"Model answer"
      },
      "Did both sides sound sensible in your version? If one sounds silly, look for its better argument."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**On a video:** look for “ad”, “paid partnership” or “sponsored”. A discount code is also a sign.",
        "**On a news page:** “supported by” tells you who helped to pay.",
        "**In a debate about numbers:** ask if a figure shows views, readers or changes.",
        "**In your town:** find out who still goes to the council’s meetings. It may be one reporter, or a creator."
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
        ["Young people don’t care about news", "Many follow it, often through people and videos rather than front pages"],
        ["Creators aren’t reporters", "Some are. Look at the work and not at the title"],
        ["Platforms stole the news", "Mostly, they took over the ads that used to pay for it"],
        ["Millions of views mean millions of changed minds", "Views are the first step. Most people do nothing afterward"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["tas-news-creator", "tas-influence", "lateral-reading", "public-service-media"]}]}
   ],
   try:[
    {
     id:"t7u3-l6-x1",
     after:0,
     type:"mcq",
     q:"Canada made large platforms pay news publishers. Meta then blocked news there. Why did this mean that it didn’t have to pay?",
     options:[
      {t:"The law asked all of the large platforms to remove news from their pages", why:"The law wanted the platforms to pay for news. It didn’t ask them to remove it."},
      {t:"The law was about platforms that carry news, so it carried none", ok:true, why:"The law applied to platforms that carry news. Once Meta’s services had no news, there was nothing to pay for."},
      {t:"The law was written only for Canadian companies", why:"The law was written for the largest platforms, and those are foreign companies."},
      {t:"The company had already paid for one year", why:"Google agreed to pay, but Meta didn’t."}
     ]
    },
    {
     id:"t7u3-l6-x2",
     after:1,
     type:"sort",
     q:"Whose argument is it?",
     buckets:["Platforms should pay", "Platforms shouldn’t pay for links"],
     items:[
      {t:"“A small newspaper has no chance in talks with a giant.”", b:0, why:"The small newspaper can’t get a fair deal alone, so this argument asks the law to step in."},
      {t:"“A link is a free sign that points to your shop.”", b:1, why:"The argument compares a link with free advertising for the newspaper."},
      {t:"“They earn from the attention that our reporting brings.”", b:0, why:"The argument is about who should get the money that news brings in."},
      {t:"“If the public needs news, the public should pay for it.”", b:1, why:"With this idea, everyone would pay for news, and the companies wouldn’t."},
      {t:"“Without reporters, there would be less to share.”", b:0, why:"The argument says that platforms depend on news."},
      {t:"“Advertisers left because the new services suited them better.”", b:1, why:"The argument says that nobody took anything unfairly from the newspapers."}
     ]
    },
    {
     id:"t7u3-l6-x3",
     after:2,
     type:"match",
     q:"Match each country with what happened there.",
     pairs:[
      ["Canada, from 2023", "One company blocked news, and another agreed to pay", "Meta blocked news, and Google agreed to pay."],
      ["Australia, 2026", "A charge that falls due with or without news", "In Canada, a company could avoid paying by removing news. Australia’s charge doesn’t allow that."],
      ["South Africa, 2025", "A package agreed after a long study of the market", "The Competition Commission led this study."]
     ]
    },
    {
     id:"t7u3-l6-x4",
     after:3,
     type:"mcq",
     q:"A 2026 report says that 27% of people get news from news-focused creators, and 3% get news only from creators. What follows?",
     options:[
      {t:"Nearly everyone who watches creators has stopped reading other news", why:"Only 3% get their news from creators alone, so most viewers use other sources too."},
      {t:"Most people who follow creators also use other sources", ok:true, why:"27% follow creators for news, and only 3% use nothing else."},
      {t:"Creators are more trusted than newspapers", why:"These two figures don’t tell you anything about trust."},
      {t:"30% of people get news from creators", why:"You can’t add the two numbers, because the 3% are already part of the group."}
     ]
    },
    {
     id:"t7u3-l6-x5",
     after:5,
     type:"spot",
     q:"Practice text from a short video about food. Tap the parts that should make you check or be careful.",
     ask:"needs a check",
     parts:[
      {t:"Today I’m making lentil soup.", flag:false, why:"The speaker only says what they’re cooking, so you don’t have to check anything."},
      " ",
      {t:"Doctors don’t want you to know this trick.", flag:true, why:"The sentence hints at a secret but doesn’t name a doctor."},
      " ",
      {t:"You need an onion, two carrots and lentils.", flag:false, why:"This is an ordinary list of ingredients."},
      " ",
      {t:"It cures the flu in one night.", flag:true, why:"This is a strong claim about health, and it has no source."},
      " ",
      {t:"Use my code SOUP10 for this pan.", flag:true, why:"The speaker probably earns money from each sale. Check if the video is marked as an ad."},
      " ",
      {t:"The recipe is written below the video.", flag:false, why:"The written recipe helps you follow along."}
     ]
    },
    {
     id:"t7u3-l6-x6",
     after:7,
     type:"number",
     q:"Use the table of steps: of 1,000 people who saw a post, 6 did something. If the same share holds, how many people act after 50,000 views?",
     answer:300,
     tol:0,
     unit:"people",
     why:"6 out of 1,000 is 0.6%. 50,000 ÷ 1,000 = 50, and 50 × 6 = **300 people**. That’s far fewer than 50,000, but it’s still a real number of people.",
     wrongs:[
      {v:30000, tol:0, why:"30,000 would be 60% of the viewers. Six out of 1,000 is 0.6%."},
      {v:4500, tol:0, why:"4,500 is the number who believed it (90 for each 1,000). The question asks who acted."},
      {v:3000, tol:0, why:"You have one zero too many: 50 × 6 = 300."}
     ],
     hint2:"How many thousands are in 50,000?"
    },
    {
     id:"t7u3-l6-x7",
     after:4,
     type:"explain",
     q:"A colleague says, “I never watch creators. They all lie. I only trust the newspaper.” Answer politely. Agree with something, and add something.",
     size:"3–5 sentences",
     model:"I understand that, because many creators work without an editor, and some don’t say who pays them. But “all” is too strong. Some are experienced reporters who show their sources and correct mistakes. I ask the same questions of both: who says this, how do they know, and who pays? A newspaper that corrects its mistakes earns my trust in the same way.",
     points:["Agrees with one real problem", "Corrects the word “all” politely", "Gives the same test for creators and newspapers", "Doesn’t attack the colleague"]
    }
   ],
   apply:{
    intro:"Look back at how news reached you this week. You can also do this with a friend’s week, or with one day.",
    tasks:[
     {
      t:"My news map",
      how:[
       "Write down three pieces of news that you remember.",
       "Next to each one, write how it reached you: a person, a creator, a site, TV, a chat.",
       "For one of them, answer the four questions: who, how do they know, who pays, what do they want?",
       "Write one source that you’d like to add or to drop."
      ],
      write:"News 1… it came from… / News 2… / News 3… / Four questions for one of them… / I’d like to add or drop…"
     }
    ],
    proof:"Three pieces of news with their way to you, and one checked with four questions."
   },
   read:[
    {book:"ospol", where:"Chapter 12, Section 12.2 “Types of Media and the Changing Media Landscape”"},
    {book:"ospol", where:"Chapter 12, Section 12.5 “Declining Global Trust in the Media”"}
   ],
   sources:[
    {
     t:"CP24 (November 18, 2026), Minister says discussions with Meta “confidential” following reports of possible deal",
     url:"https://www.cp24.com/news/canada/2026/11/18/minister-says-discussions-with-meta-confidential-following-reports-of-possible-deal/"
    },
    {
     t:"Reuters Institute (June 2026), Digital News Report 2026: overview and key findings",
     url:"https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2026/dnr-executive-summary"
    },
    {
     t:"Media Ecosystem Observatory (August 2024), Old News, New Reality: A Year of Meta’s News Ban in Canada",
     url:"https://mediatechdemocracy.com/en/publications/meta-news-ban_2024/"
    },
    {
     t:"Parliament of Australia, Senate debate on the News Journalism Payments Bill 2026 (August 20, 2026), on OpenAustralia",
     url:"https://www.openaustralia.org.au/senate/?id=2026-08-20.9.1&m=100256"
    },
    {
     t:"Mumbrella (December 2026), Meta opts to pay rather than strike deals under News Bargaining Incentive",
     url:"https://mumbrella.com.au/meta-opts-to-pay-discriminatory-tax-rather-than-strike-deals-under-news-bargaining-incentive-948164"
    },
    {
     t:"Competition Commission South Africa (November 2025), Media and Digital Platforms Market Inquiry: final report, Government Gazette notice",
     url:"https://www.gov.za/sites/default/files/gcis_document/202511/53673gon6844.pdf"
    },
    {t:"UN News (November 2024), on UNESCO’s survey of digital content creators, Behind the Screens", url:"https://news.un.org/en/story/2024/11/1157546"},
    {
     t:"Al Tamimi & Company, UAE introduces mandatory advertiser permit for content creators",
     url:"https://www.tamimi.com/law-update/technology-edition/articles/uae-introduces-mandatory-advertiser-permit-for-content-creators/"
    }
   ]
  },
  {
   id:"t7u3-l7",
   title:"Children and young people online",
   minutes:60,
   hook:{
    q:"Since December 10, 2025, people under 16 in Australia may not have accounts on certain social media services. Who can be fined if they do?",
    options:["The young person", "The parents", "The company", "The school"],
    answer:2,
    reveal:"**Only the company.** It can be fined up to 49.5 million Australian dollars if it doesn’t take reasonable steps to keep under-16s from having accounts. Children and parents face no penalty. After one year, most teenagers in the studies were still online. Is the law failing, or is it too early to say? And what does research know about social media and young people? You’ll look at the evidence on both sides."
   },
   goals:[
    "Say what Australia’s law does, and what was known after a year",
    "Explain why researchers disagree about harm",
    "Tell a link from a cause in a headline about young people",
    "Present the best arguments for and against an age limit"
   ],
   learn:[
    {
     h:"One year of an age limit",
     body:[
      {lead:"On December 10, 2025, Australia became the first country to set a national minimum age of 16 for accounts on large social media services."},
      "The duty is on companies such as those behind Instagram, TikTok, Snapchat, YouTube, X and Reddit. They must take “reasonable steps”. Parents can’t give permission for a younger child. In the first weeks, the companies closed or limited about 4.7 million accounts, the online safety regulator eSafety reported.",
      "Then came the harder question: did anything change for young people?",
      {
       table:[
        ["Source", "What it found"],
        ["eSafety, three months after the start", "The share of 10- to 15-year-olds with accounts fell from 52% to 42%"],
        [
         "A study in *The BMJ* (June 2026), 408 young people",
         "More than 85% of those under 16 still used the limited services. No clear difference was found between those just under and just over 16"
        ],
        [
         "A study in *JAMA Pediatrics* (December 2026), teenagers of 14 and 15",
         "91% said that their total use hadn’t changed. 42% had had an account frozen or closed. 9% named a benefit for their well-being or studies"
        ]
       ]
      },
      "Both studies were small, and they rely on what teenagers say about themselves. The BMJ team wrote that the full effects may take longer to appear.",
      "In October 2026, the regulator said that it was preparing court action against five platforms. Its first fine came on December 9: 364,000 Australian dollars for TikTok. The regulator said that the company had failed to hand over documents. In November, the High Court heard a challenge to the law by Reddit and by a group called the Digital Freedom Project. By late December 2026, we had found no ruling."
     ]
    },
    {
     h:"What we can and can’t say",
     body:[
      "Read the table again as a careful person. It shows that many teenagers stayed online. It does **not** show whether they are safer, happier or lonelier.",
      {
       list:[
        "**“The law failed”** goes too far. Fewer children had accounts, and a new law may need years, as rules on seat belts and smoking did.",
        "**“The law works, because 4.7 million accounts are gone”** also goes too far. One child can have several accounts, and a new one takes minutes.",
        "**“Many are still there, and we don’t yet know the effect on well-being”** fits the evidence."
       ]
      },
      "Other countries didn’t wait. Rules for under-16s began in Indonesia in March 2026 and in Malaysia on June 1. Greece passed a limit of 15, which starts on January 1, 2027, and the United Kingdom has set a limit of 16 for May 2027. France went another way. Its parliament voted for a limit of 15, and in August 2026 the Constitutional Council struck it down."
     ]
    },
    {
     h:"Why researchers disagree",
     body:[
      "The quarrel is about a simple sentence: *social media harms young people’s mental health.* Look at two reports from serious institutions.",
      {
       table:[
        ["“The harm is large enough to act”", "“The evidence doesn’t show that”"],
        [
         "**A chapter in the *World Happiness Report 2026*,** by Jonathan Haidt and Zachary Rausch. It says that social media harms adolescents on a scale that can change the figures for whole populations",
         "**The US National Academies, 2023.** Their expert committee said that the research didn’t support the conclusion that social media causes changes in adolescent health across the population"
        ],
        [
         "They point to many kinds of evidence: experiments, what young people and parents report, documents from the companies, and the timing of the change",
         "They point to weak links in many studies, to self-reported data, and to large differences between children and between countries"
        ],
        [
         "If we wait for perfect proof, a generation pays for it",
         "If we choose the wrong cause, we miss the real ones, such as poverty, violence or pressure at school"
        ]
       ]
      },
      "The two sides agree on more than the headlines suggest. Both accept that **some** young people are harmed, for example by bullying, by sexual threats or by content about self-harm. Both say that lost sleep matters. And both want companies to open their data."
     ]
    },
    {
     h:"A link isn’t yet a cause",
     body:[
      "Suppose that a survey finds that teenagers who spend more time on social media feel worse. At least three stories fit that result.",
      {
       fig:"<svg viewBox='0 0 340 300'><defs><marker id='t7u3l7-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><text x='170' y='18' text-anchor='middle'>1 Use leads to feeling worse</text><rect class='d-lup' x='10' y='28' width='130' height='40' rx='8' stroke-width='2'/><text x='75' y='52.5' text-anchor='middle'>More time</text><path class='d-ink' d='M142 48H198' fill='none' stroke-width='2' marker-end='url(#t7u3l7-a)'/><rect class='d-rose' x='202' y='28' width='128' height='40' rx='8' stroke-width='2'/><text x='266' y='52.5' text-anchor='middle'>Feeling worse</text><text x='170' y='100' text-anchor='middle'>2 Feeling worse leads to use</text><rect class='d-lup' x='10' y='110' width='130' height='40' rx='8' stroke-width='2'/><text x='75' y='134.5' text-anchor='middle'>More time</text><path class='d-ink' d='M200 130H144' fill='none' stroke-width='2' marker-end='url(#t7u3l7-a)'/><rect class='d-rose' x='202' y='110' width='128' height='40' rx='8' stroke-width='2'/><text x='266' y='134.5' text-anchor='middle'>Feeling worse</text><text x='170' y='182' text-anchor='middle'>3 Something else leads to both</text><rect class='d-gold' x='85' y='192' width='170' height='40' rx='8' stroke-width='2'/><text x='170' y='216.5' text-anchor='middle'>Stress or loneliness</text><path class='d-ink' d='M110 234L80 254' fill='none' stroke-width='2' marker-end='url(#t7u3l7-a)'/><path class='d-ink' d='M230 234L260 254' fill='none' stroke-width='2' marker-end='url(#t7u3l7-a)'/><rect class='d-lup' x='10' y='256' width='130' height='40' rx='8' stroke-width='2'/><text x='75' y='280.5' text-anchor='middle'>More time</text><rect class='d-rose' x='202' y='256' width='128' height='40' rx='8' stroke-width='2'/><text x='266' y='280.5' text-anchor='middle'>Feeling worse</text></svg>",
       alt:"Three small diagrams. One: more time leads to feeling worse. Two: feeling worse leads to more time. Three: something else, such as stress or loneliness, leads to both more time and feeling worse.",
       cap:"All three can be true at the same time, for different young people."
      },
      "To tell them apart, researchers follow the same people for years, or change something for one group by chance. {{correlation-causation}} explains the method.",
      "There is one more trap: the average. Imagine 100 teenagers. For 10, a service makes life clearly worse. For 10, it makes life clearly better, perhaps because it is the only place where they meet others like them. For 80, little changes. The average is close to zero, and yet 20 lives changed."
     ]
    },
    {
     h:"Your turn 1: repair a headline",
     body:[
      "Imagine this headline: **“Phones make teenagers unhappy, study of 5,000 students shows.”** Suppose that the study asked students once how long they use their phones and how they feel.",
      {ol:["Which of the three stories could explain the result?", "What would you like to know about the 5,000 students?", "Write a headline that is true."]}
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       ol:[
        "All three. The students were asked only once, so we can’t see what came first.",
        "Their ages, the country, and whether the link was strong or weak. Perhaps also: what did they do on their phones?",
        "“Students who use phones more also report feeling worse; the reason is unclear.”"
       ]
      },
      "“Phones” is a wide word, too. A call to a grandparent, a game and an hour of cruel comments are all phone time."
     ]
    },
    {
     h:"Should there be an age limit?",
     body:[
      {
       table:[
        ["The best case for an age limit", "The best case against it"],
        [
         "One family can’t say no alone when all the other children are there. A common rule helps every parent",
         "Young people have rights, too: to speak, to learn and to meet others. Many who feel alone find help online"
        ],
        [
         "We have age limits for driving and alcohol without proof for each child",
         "A limit doesn’t make the service safer. On the day they turn 16, young people meet all of it at once"
        ],
        ["It puts the duty on companies, which earn from the attention", "To check children’s ages, services must check everyone’s, and that takes more personal data"],
        ["It gives children time to grow first", "Some will move to smaller places with fewer protections"]
       ]
      },
      "UNICEF wrote in December 2025 that age limits **alone** won’t keep children safe online. It asked for safer design and for young people to be heard.",
      "That points to a third way: change the product. In March 2026, a jury in Los Angeles found Meta and YouTube negligent in the case of a young woman who said that their design had harmed her as a child. It awarded her 6 million dollars. The companies rejected the verdict and appealed. In August 2026, Meta agreed to pay US states up to about 17 billion dollars and to change parts of Instagram and Facebook. A settlement ends a case without a court’s decision on who was right. In such cases, the question isn’t who may enter. It is how the place is built."
     ]
    },
    {
     h:"Your turn 2: ask before you decide",
     body:[
      "Imagine that a school with 600 students wants a rule on phones and social media. You are on the committee, with a parent, a teacher and two students. Write **one question** for each of them, and **one fact** that you’d collect before the vote."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ex:"**Parent:** “What happens at home in the evening?” **Teacher:** “When in the day does it cause problems?” **Students:** “What would you lose, and what would you be glad to lose?” **Fact:** the number of conflicts in one normal week, so that we can compare after three months.",
       label:"Model answer"
      },
      "The question to the students has two halves on purpose. If you ask only about the harm, you’ll hear only about the harm."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**When you open an account:** a service may ask for your age, a selfie or a document. This is called [[tas-age-assurance|age assurance]]. Ask what happens to the picture.",
        "**At home:** an agreement that adults also follow, such as “no phones at dinner”, is easier to accept.",
        "**In the news:** look for “linked to”. It means that two things appear together.",
        "**For you or a friend:** if something online hurts, tell a person you trust, or a health professional. {{online-harassment}} lists first steps."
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
        ["Science has proved that social media harms all children", "Some are harmed, some are helped, and the size of the general effect is disputed"],
        ["If the effect is disputed, there is no problem", "Specific harms are well documented. The dispute is about how large and how general the effect is"],
        ["Australia punishes children who go online", "Only companies can be fined"],
        ["Young people don’t want any rules", "Many ask for better ones. Ask them"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["tas-age-assurance", "reverse-causality", "screen-time", "selection-bias"]}]}
   ],
   try:[
    {
     id:"t7u3-l7-x1",
     after:0,
     type:"mcq",
     q:"What does Australia’s 2025 social media age law ask of companies?",
     options:[
      {t:"To stop everyone under 16 from using the internet at home or at school", why:"The law doesn’t cover the whole internet. It’s about accounts on certain services."},
      {t:"To ask each parent for permission", why:"Even if parents give permission, the age limit stays the same."},
      {t:"To take reasonable steps so that under-16s don’t have accounts", ok:true, why:"The law describes the companies’ duty in these words, and they can be fined."},
      {t:"To pay a fee for each young user", why:"The law doesn’t include a fee like this."}
     ]
    },
    {
     id:"t7u3-l7-x2",
     after:1,
     type:"sort",
     q:"After one year of the law, which statements fit the evidence in this lesson, and which go too far?",
     buckets:["Fits the evidence", "Goes too far"],
     items:[
      {t:"“Many under-16s still use the limited services.”", b:0, why:"Two studies found this."},
      {t:"“The law has made teenagers happier.”", b:1, why:"Nobody has shown this yet."},
      {t:"“Fewer 10- to 15-year-olds had accounts after three months.”", b:0, why:"The regulator’s figure fell from 52% to 42%."},
      {t:"“The law will never have an effect.”", b:1, why:"You can’t know this after only one year."},
      {t:"“We don’t yet know the effect on well-being.”", b:0, why:"The researchers say so themselves."},
      {t:"“4.7 million children left social media.”", b:1, why:"The figure counts accounts, not children. One child can have several, or open a new one."}
     ]
    },
    {
     id:"t7u3-l7-x3",
     after:3,
     type:"match",
     q:"Suppose that a survey finds that teenagers who game at night feel more stressed. Match each explanation with its type.",
     pairs:[
      ["Late games cost sleep, and tired people feel stressed", "The use leads to the feeling", "The late games come first, and the stress follows."],
      ["Stressed teenagers play at night to forget their worries", "The feeling leads to the use", "This is reverse causality: the stress comes first, and the games follow."],
      ["A noisy home keeps some teenagers awake and stressed", "Something else leads to both", "The noisy home explains both the games and the stress."]
     ]
    },
    {
     id:"t7u3-l7-x4",
     after:3,
     type:"number",
     q:"Imagine 200 teenagers who try a new app. On a scale of well-being, 20 of them lose 3 points, 30 gain 2 points, and 150 don’t change. What is the average change?",
     answer:0,
     tol:0.001,
     unit:"points",
     why:"20 × (−3) = −60, and 30 × 2 = +60. Together they make 0, and 0 ÷ 200 = **0 points**. The average is zero, but 50 teenagers did feel a change.",
     wrongs:[
      {v:-1, tol:0.01, why:"You added −3 and +2. First count how many teenagers lost points and how many gained them."},
      {v:0.6, tol:0.01, why:"You counted the losses as gains. The losses are negative numbers."},
      {v:60, tol:0.01, why:"60 is only what the second group gained. Add the losses of the first group."}
     ],
     hint2:"Add up all the losses and all the gains, then divide by 200."
    },
    {
     id:"t7u3-l7-x5",
     after:6,
     type:"sort",
     q:"Which side does each argument support?",
     buckets:["For an age limit", "Against an age limit"],
     items:[
      {t:"“One family can’t say no alone.”", b:0, why:"If there’s one rule for everyone, each parent feels less pressure."},
      {t:"“Everyone would have to prove their age.”", b:1, why:"The speaker is worried about privacy."},
      {t:"“We don’t wait for proof about each child before we set a driving age.”", b:0, why:"The argument compares the limit with others that we already accept."},
      {t:"“For a lonely teenager in a small place, it may be the only group.”", b:1, why:"The argument reminds us of what some teenagers would lose."},
      {t:"“The companies should carry the duty, because they earn the money.”", b:0, why:"The speaker supports a rule that puts the duty on companies."},
      {t:"“It leaves the design as it is for everyone older.”", b:1, why:"The speaker thinks that the design is the real problem and that a limit doesn’t change it."}
     ]
    },
    {
     id:"t7u3-l7-x6",
     after:3,
     type:"spot",
     q:"Imagine this short news text. Tap the parts that turn a link into a cause.",
     ask:"turns a link into a cause",
     parts:[
      {t:"A survey asked 1,200 teenagers about sleep and social media.", flag:false, why:"This sentence only describes the study."},
      " ",
      {t:"Those who used it after 11 p.m. slept 40 minutes less on average.", flag:false, why:"The sentence reports a difference and doesn’t give a reason for it."},
      " ",
      {t:"So social media steals 40 minutes of sleep each night.", flag:true, why:"The verb “steals” makes social media the cause. Perhaps the teenagers were awake for another reason."},
      " ",
      {t:"The survey was done once, in spring.", flag:false, why:"It’s important to know that the survey was done only once."},
      " ",
      {t:"Without the apps, they would all sleep well.", flag:true, why:"Nobody tested what happens without the apps."},
      " ",
      {t:"The authors plan to follow the students for three years.", flag:false, why:"A study over three years could show what comes first."}
     ]
    },
    {
     id:"t7u3-l7-x7",
     after:6,
     type:"explain",
     q:"An aunt says, “Ban it all!” Her 15-year-old nephew says, “It’s none of your business!” Explain to each of them the best reason of the other.",
     size:"4–5 sentences",
     model:"To the aunt: for some young people, this is where their friends are, and where they find help that they can’t ask for at home. A complete ban takes that away, too. To the nephew: your aunt sees that the apps are built to hold attention, and that one family has little power against that. She wants to protect your sleep and your peace, and not to spy on you. Perhaps you could both say what you’d be glad to change first.",
     points:[
      "Gives the nephew’s best reason to the aunt",
      "Gives the aunt’s best reason to the nephew",
      "Uses a fact or an idea from the lesson",
      "Offers a next step without choosing a winner"
     ]
    }
   ],
   apply:{
    intro:"Write a fair one-page note for a family, a class or a club that wants to talk about young people and social media. Don’t name any real child.",
    tasks:[
     {
      t:"A note for a fair talk",
      how:[
       "Write one sentence on what is known, and one on what isn’t known.",
       "Write the best argument for a limit, and the best one against it.",
       "Write two questions for the young people themselves.",
       "Suggest one small change that can be tested for a month, and how you’d see if it helped."
      ],
      write:"We know… We don’t know… For a limit… Against a limit… Questions for young people… A test for one month…"
     }
    ],
    proof:"A note that both a worried parent and a teenager could read without feeling attacked."
   },
   read:[
    {book:"soc", where:"Chapter 5, Section 5.3 “Agents of Socialization”", note:"How family, school, friends and media shape young people."},
    {book:"soc", where:"Chapter 8, Section 8.2 “Media and Technology in Society”"}
   ],
   sources:[
    {
     t:"Barnes and colleagues (June 24, 2026), Assessing early effects of Australia’s Social Media Minimum Age Act on adolescents’ social media use, The BMJ 393",
     url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC13327661/"
    },
    {
     t:"Jarman, Hutchinson, Teague and Aarsman, in InDaily (December 8, 2026), One year into Australia’s social media ban, most teens are still scrolling (on their study in JAMA Pediatrics)",
     url:"https://www.indailysa.com.au/news/in-depth/2026/12/08/one-year-into-australias-social-media-ban-most-teens-are-still-scrolling"
    },
    {
     t:"eSafety Commissioner (January 2026), Platforms restrict access to 4.7 million under-16 accounts across Australia",
     url:"https://www.esafety.gov.au/newsroom/media-releases/platforms-restrict-access-to-47-million-under-16-accounts-across-australia"
    },
    {
     t:"Al Jazeera (December 9, 2026), One year on, has Australia’s social media ban for under-16s worked?",
     url:"https://www.aljazeera.com/news/2026/12/9/one-year-on-has-australias-social-media-ban-for-under-16s-worked"
    },
    {
     t:"Conseil constitutionnel, France (August 14, 2026), Decision no. 2026-911 DC",
     url:"https://www.conseil-constitutionnel.fr/decision/2026/2026911DC.htm"
    },
    {
     t:"California Attorney General (August 2026), settlement between Meta and US states",
     url:"https://oag.ca.gov/news/press-releases/attorney-general-bonta-secures-transformative-17-billion-settlement-meta"
    },
    {
     t:"World Happiness Report 2026, Chapter 3, Social media is harming adolescents at a scale large enough to cause changes at the population level",
     url:"https://worldhappiness.report/ed/2026/social-media-is-harming-adolescents-at-a-scale-large-enough-to-cause-changes-at-the-population-level/"
    },
    {
     t:"US National Academies (December 2023), Social Media and Adolescent Health: highlights",
     url:"https://nap.nationalacademies.org/resource/27396/Highlights_for_Social_Media_and_Adolescent_Health.pdf"
    },
    {
     t:"UNICEF (December 2025), Age restrictions alone won’t keep children safe online",
     url:"https://www.unicef.org/press-releases/age-restrictions-alone-wont-keep-children-safe-online"
    },
    {
     t:"NBC News (March 25, 2026), Jury finds Meta and YouTube negligent in landmark lawsuit on social media safety",
     url:"https://www.nbcnews.com/tech/tech-news/verdict-reached-landmark-social-media-addiction-trial-rcna263421"
    }
   ]
  }
 ],
 bank:[
  {
   id:"t7u3-q01",
   lesson:"t7u3-l1",
   level:1,
   q:"What does a platform mainly do?",
   options:[
    {t:"Make goods and sell them for more than they cost", why:"A company that makes goods and sells them is a maker or a shop."},
    {t:"Help other people deal with each other, under its rules", ok:true, why:"Other people offer the goods or services, and the platform connects them with customers."},
    {t:"Keep a list of every website in one country", why:"A list like this is called a directory. A platform doesn’t need one."},
    {t:"Protect the computers of its users from people who want to steal data", why:"Protecting computers is security work. It isn’t the main thing that a platform does."}
   ]
  },
  {
   id:"t7u3-q02",
   lesson:"t7u3-l1",
   level:1,
   q:"In a two-sided market, why can one side often join for free?",
   options:[
    {t:"The other side pays to reach it", ok:true, why:"Advertisers, employers or sellers pay because they want to reach the people on the free side."},
    {t:"The law says that one side must never pay", why:"There’s no general law like this. The platform makes this business decision itself."},
    {t:"Serving that side costs the platform nothing", why:"The free side costs the platform money too, but someone else covers the cost."},
    {t:"The free side has promised to pay after one year", why:"Some services do charge later, but it isn’t the general reason."}
   ]
  },
  {
   id:"t7u3-q03",
   lesson:"t7u3-l1",
   level:2,
   q:"A site sells its own shoes and also lets 500 small shops sell shoes on the same pages. What is the best description?",
   options:[
    {t:"A shop, because shoes are ordinary goods", why:"It doesn’t matter what kind of goods the site sells. Think about the 500 outside shops."},
    {t:"A platform, because all its pages are on the internet", why:"Many shops are online, and that doesn’t make them platforms."},
    {t:"A mixture: it’s a shop for its own shoes and a host for the others", ok:true, why:"The company sells its own shoes and also hosts other sellers, which can create a conflict."},
    {t:"Neither, because a company must decide to be either a shop or a host", why:"A company doesn’t have to decide. Many large online stores do both."}
   ]
  },
  {
   id:"t7u3-q04",
   lesson:"t7u3-l1",
   level:2,
   q:"A new app for sharing car rides is useless while few people are on it (the “empty room” problem). Which first step is best?",
   options:[
    {t:"Open in every city in the country on the same day", why:"Each city would have only a few users, and they’d never find each other."},
    {t:"Ask the first users to pay a high yearly fee", why:"Even fewer people would join, and the room would be emptier than before."},
    {t:"Wait until a million people have asked for the app", why:"People rarely ask for a service that they can’t try."},
    {t:"Start with one large workplace on a busy road", ok:true, why:"In a small place with many people, riders and drivers can find each other."}
   ]
  },
  {
   id:"t7u3-q05",
   lesson:"t7u3-l1",
   level:3,
   q:"A handmade-goods site starts to sell its own candles. Soon, candle sellers say that their sales have fallen. Which evidence would help most to judge their complaint?",
   options:[
    {t:"The number of candles that the site’s director has at home", why:"The director’s candles at home don’t tell us anything about the sellers."},
    {
     t:"A comparison of where the candles were placed before and after",
     ok:true,
     why:"If the site moved its own candles up without a clear reason, the sellers have a stronger complaint."
    },
    {t:"A survey that asks buyers if they like candles in general", why:"Buyers may like candles, but that doesn’t explain who is shown first."},
    {t:"The date on which the oldest of the candle sellers joined the site", why:"The date may be interesting, but it doesn’t test the claim."}
   ]
  },
  {
   id:"t7u3-q06",
   lesson:"t7u3-l1",
   level:3,
   q:"“If sellers don’t like the rules, they can go somewhere else.” When is this argument weakest?",
   options:[
    {t:"When there are five similar sites with many buyers", why:"With five similar sites, it’s easy to leave, so the argument is strong."},
    {t:"When the seller joined the site only last week", why:"A new seller doesn’t lose much by leaving."},
    {t:"When the rules are long but written in plain words", why:"It’s good when rules are clear, but this doesn’t decide whether a seller can leave."},
    {t:"When nearly all the buyers are on this one site", ok:true, why:"A seller who left would lose most of their customers, so they don’t have a real choice."}
   ]
  },
  {
   id:"t7u3-q07",
   lesson:"t7u3-l2",
   level:1,
   q:"What does “pay or consent” mean?",
   options:[
    {t:"Pay a fee, or agree to the use of your data for ads", ok:true, why:"The model shows the user two buttons, one for paying and one for agreeing."},
    {t:"Pay a fine if you refuse to see the ads", why:"Nobody fines the user. The fee buys a version without ads."},
    {t:"Agree to the ads first, and get your money back later", why:"In this model, there’s no money to give back."},
    {t:"Pay with a card that has agreed to the service", why:"The word “consent” is about the user’s data, not about a card."}
   ]
  },
  {
   id:"t7u3-q08",
   lesson:"t7u3-l2",
   level:1,
   q:"Why does personal data make an ad space worth more?",
   options:[
    {t:"It makes the page load faster for the user", why:"More data often makes a page slower."},
    {t:"It lets the advertiser write to the user directly", why:"The service usually stays between the advertiser and the user."},
    {t:"It proves that the user has enough money", why:"Personal data helps to guess how much money someone has, but it doesn’t prove it."},
    {t:"It helps to guess which ad a person may click", ok:true, why:"With a better guess, more people click, so advertisers offer more money for the space."}
   ]
  },
  {
   id:"t7u3-q09",
   lesson:"t7u3-l2",
   level:2,
   q:"A meditation app costs 5 dollars a month. Its terms say that it shares “usage information with advertising partners”. How does the user pay?",
   options:[
    {t:"With money only, because there are no ads in the app", why:"The terms show that the user pays with something else as well."},
    {t:"With attention only, because meditation takes time", why:"The user spends that time on the meditation they came for. No ad takes their attention."},
    {t:"With money and with data", ok:true, why:"The app costs money each month, and it also shares the user’s data."},
    {t:"Not at all, because the app is good for the user", why:"A useful service still has a price."}
   ]
  },
  {
   id:"t7u3-q10",
   lesson:"t7u3-l2",
   level:2,
   q:"An app shows 10 million ads a day. Advertisers pay 2 dollars for each 1,000 ads. How much does it earn in a day?",
   options:[
    {t:"2,000 dollars", why:"The app would earn 2,000 dollars with 1 million ads, but it shows 10 million."},
    {t:"20,000 dollars", ok:true, why:"10,000,000 ÷ 1,000 = 10,000, and 10,000 × 2 = 20,000."},
    {t:"200,000 dollars", why:"You have one zero too many. Divide by 1,000 again."},
    {t:"20 million dollars", why:"You counted 2 dollars for each ad, but advertisers pay 2 dollars for 1,000 ads."}
   ]
  },
  {
   id:"t7u3-q11",
   lesson:"t7u3-l2",
   level:3,
   q:"Imagine this headline: “Study proves that people would be happier without social media.” Suppose that the study paid 2,000 people in one country to stop using one service for four weeks. What is the best criticism?",
   options:[
    {
     t:"The people were paid, so nothing in the study can be true",
     why:"Researchers often pay people who take part. It’s a reason to be careful, but you don’t have to throw the result away."
    },
    {t:"One service and four weeks can’t speak for all social media", ok:true, why:"The study measured one service for four weeks, and the headline claims much more than that."},
    {t:"Two thousand people are far too few to learn anything", why:"Two thousand people can be enough to measure an effect. The problem is what the study tested."},
    {t:"Happiness can’t be studied, because people feel differently", why:"Researchers can ask people carefully and compare groups."}
   ]
  },
  {
   id:"t7u3-q12",
   lesson:"t7u3-l2",
   level:3,
   q:"In Nigeria and India, authorities for consumers or competition acted against WhatsApp’s data terms. Which idea explains why data is their concern?",
   options:[
    {t:"Personal data is a kind of money that banks must keep", why:"Data has value, but it isn’t money that you keep in a bank."},
    {t:"Only these offices may read the privacy policy of a large company", why:"Anyone can read a company’s privacy policy."},
    {t:"A company that collects data has always broken the law", why:"Collecting data can be legal. It depends on the terms and on the choice that people have."},
    {
     t:"Data can be part of the price when people can’t easily leave",
     ok:true,
     why:"If the “price” rises and people have nowhere else to go, competition may be too weak."
    }
   ]
  },
  {
   id:"t7u3-q13",
   lesson:"t7u3-l3",
   level:1,
   q:"What is a chronological feed?",
   options:[
    {t:"A feed that shows the most popular post first", why:"A feed like this is ranked by popularity."},
    {t:"A feed that shows only posts from today’s news", why:"A chronological feed can be about any topic, not only the news."},
    {t:"A feed that shows the newest post first", ok:true, why:"The feed follows only one rule: the time of each post."},
    {t:"A feed that repeats the posts you liked last year", why:"Some apps do this to bring back memories, but it isn’t called a chronological feed."}
   ]
  },
  {
   id:"t7u3-q14",
   lesson:"t7u3-l3",
   level:1,
   q:"What is a “weight” in a ranked feed?",
   options:[
    {t:"The size of a post in kilobytes", why:"The word has nothing to do with the size of a file here."},
    {t:"The number that says how much a signal counts", ok:true, why:"For example, a comment may count more than a like."},
    {t:"The time that a post has been online", why:"Time can be one of the signals. The weight says how much a signal counts."},
    {t:"The number of people in the company who work on the feed", why:"The number of employees has nothing to do with the score."}
   ]
  },
  {
   id:"t7u3-q15",
   lesson:"t7u3-l3",
   level:2,
   q:"A cooking site changes its rule from “newest” to “longest time spent on the page”. Which change is most likely?",
   options:[
    {t:"Long recipes with many steps move up", ok:true, why:"People need more time to read long recipes, even if the food is no better."},
    {t:"The healthiest recipes move up", why:"The rule measures only time. It can’t tell which recipe is healthy."},
    {t:"Old recipes disappear from the site", why:"A ranking changes the order of the recipes, but it doesn’t delete any."},
    {t:"All recipes get the same number of visitors", why:"A ranking sends more visitors to the recipes at the top, so the numbers become more unequal."}
   ]
  },
  {
   id:"t7u3-q16",
   lesson:"t7u3-l3",
   level:2,
   q:"Points: a like is 1 and a share is 4. Post X has 50 likes and 5 shares. Post Y has 10 likes and 20 shares. Which one is higher?",
   options:[
    {t:"X, because it has 60 actions and Y has only 30", why:"X has 55 actions, not 60, and the rule counts points."},
    {t:"X, with 70 points against 50 for Y", why:"X does have 70 points, but work out Y again: 10 + 80."},
    {t:"Both have the same number of points", why:"X has 70 points and Y has 90, so they aren’t the same."},
    {t:"Y, with 90 points against 70 for X", ok:true, why:"Y has 10 + 80 = 90 points, and X has 50 + 20 = 70."}
   ]
  },
  {
   id:"t7u3-q17",
   lesson:"t7u3-l3",
   level:3,
   q:"Researchers want to test if a ranked feed makes people buy more. Which plan gives the strongest evidence?",
   options:[
    {t:"Ask people if they think that the feed makes them buy more", why:"People often don’t notice effects like this on themselves."},
    {t:"Compare people who chose the ranked feed with people who didn’t", why:"The two groups may differ in other ways, such as age or income."},
    {
     t:"Give the ranked feed to half of the volunteers, chosen by chance",
     ok:true,
     why:"When chance decides, the two groups are similar. If one group buys more, the feed is probably the reason."
    },
    {t:"Look at one person’s purchases before and after a holiday", why:"The holiday may explain the change, and one person isn’t enough."}
   ]
  },
  {
   id:"t7u3-q18",
   lesson:"t7u3-l3",
   level:3,
   q:"Suppose that a company says, “Our own tests show that the feed is good for people.” What should a careful reader ask first?",
   options:[
    {t:"If the company’s office is in Europe or in America", why:"The place of the office tells us little about the test."},
    {t:"If the company also has a time-order feed", why:"It’s useful to know this, but it doesn’t help you check the claim."},
    {t:"If the people in the test enjoyed taking part", why:"It’s nice if people enjoyed the test, but that doesn’t tell you whether the result is right."},
    {t:"What was measured, and can outsiders see the data?", ok:true, why:"“Good” could mean many things, and other people should be able to check the result."}
   ]
  },
  {
   id:"t7u3-q19",
   lesson:"t7u3-l4",
   level:1,
   q:"What is a network effect?",
   options:[
    {t:"A service becomes cheaper to run when only a few people use it", why:"A network effect is about users who make a service better for each other. Low costs are something else."},
    {t:"A service becomes more useful to each user as others join", ok:true, why:"A phone or a messaging app is the classic example."},
    {t:"A network breaks down when too many people use it", why:"When too many people use a network and it breaks down, it’s overloaded."},
    {t:"A company owns the cables that connect its users", why:"A company can own cables, but that has nothing to do with this term."}
   ]
  },
  {
   id:"t7u3-q20",
   lesson:"t7u3-l4",
   level:1,
   q:"What does interoperability mean?",
   options:[
    {t:"One company buys all of its rivals", why:"If one company buys all its rivals, there are fewer services. They aren’t connected with each other."},
    {t:"All apps must look the same on every phone", why:"Interoperability isn’t about how an app looks."},
    {t:"A service works in more than one language", why:"Offering a service in several languages is translation."},
    {t:"Different services can work with each other", ok:true, why:"For example, you can call someone whose phone is with another company."}
   ]
  },
  {
   id:"t7u3-q21",
   lesson:"t7u3-l4",
   level:2,
   q:"A town’s sports teams all use one booking app. A better app appears, but no team changes. Which reason is most likely?",
   options:[
    {t:"The new app’s logo is less attractive", why:"A logo is rarely enough to keep a whole town away from a better app."},
    {t:"The law forbids teams to change their app", why:"The question doesn’t mention a law like this."},
    {t:"Each team would leave the place where the other teams are", ok:true, why:"The old app is useful because the other teams are on it."},
    {t:"Better products always need at least ten years to win over a town", why:"There’s no rule like this. Some products win in months, and some never do."}
   ]
  },
  {
   id:"t7u3-q22",
   lesson:"t7u3-l4",
   level:2,
   q:"Which measure lowers switching costs most directly?",
   options:[
    {t:"A rule that ads must be marked", why:"A rule like this helps users recognize ads, but it doesn’t help them leave."},
    {t:"A higher price for people who use the largest service", why:"A higher price may push people away, but leaving is still as hard as before."},
    {t:"A public list of the company’s owners", why:"It’s useful to know the owners, but the list doesn’t move your files."},
    {t:"A button that moves your files to another service", ok:true, why:"With this button, you don’t have to move everything yourself."}
   ]
  },
  {
   id:"t7u3-q23",
   lesson:"t7u3-l4",
   level:3,
   q:"Imagine a court case about a video app. The company’s lawyer says, “We compete with television, games and books.” Why does the lawyer say this?",
   options:[
    {t:"To show that the company also makes games and prints books for families", why:"The lawyer is talking about the company’s rivals, not about its products."},
    {t:"To make the market look larger and the company’s share smaller", ok:true, why:"If the company competes with everything people do in their free time, its share looks too small for a monopoly."},
    {t:"To ask the court to close the television channels", why:"The company has no reason to ask for this."},
    {t:"To prove that people no longer read or play", why:"The lawyer needs books and games to look like strong rivals, so this would weaken the argument."}
   ]
  },
  {
   id:"t7u3-q24",
   lesson:"t7u3-l4",
   level:3,
   q:"Suppose that a rule opens two payment networks to each other, and the smaller one grows from 5% to 9% in six years. Which conclusion is best supported?",
   options:[
    {t:"The smaller service grew, and other causes are possible too", ok:true, why:"Prices, advertising or new shops may also have helped. You’d need a comparison to know."},
    {t:"The rule caused all of the growth", why:"The rule and the growth came in the same years, but that doesn’t prove that one caused the other."},
    {t:"The rule failed, because 9% is a small number", why:"The share nearly doubled. You can only call that a failure if you know what the aim was."},
    {t:"The larger service will probably be gone in another six or seven years", why:"The figures don’t tell us what will happen to the larger service."}
   ]
  },
  {
   id:"t7u3-q25",
   lesson:"t7u3-l5",
   level:1,
   q:"What is a “miss” in moderation?",
   options:[
    {t:"A post that nobody has read", why:"In moderation, a miss is about a decision. It doesn’t matter how many people read the post."},
    {t:"A harmful post that stays online", ok:true, why:"The system should have acted on this post, but it didn’t."},
    {t:"A harmless post that was removed", why:"Taking down a harmless post is called a wrong removal."},
    {t:"A rule that was never written down", why:"A rule that nobody wrote down is a gap in the rule book."}
   ]
  },
  {
   id:"t7u3-q26",
   lesson:"t7u3-l5",
   level:1,
   q:"What did the company behind Facebook say in 2018 about its work in Myanmar?",
   options:[
    {t:"It had stopped all violence in the country", why:"The company never said this, and it wasn’t true."},
    {t:"It had no users there", why:"For many people in Myanmar, Facebook was the main way to use the internet."},
    {t:"It hadn’t done enough to prevent harm", ok:true, why:"The company said this when the report it had ordered came out."},
    {t:"It would never remove a post again", why:"The company did remove accounts, and it hired more reviewers."}
   ]
  },
  {
   id:"t7u3-q27",
   lesson:"t7u3-l5",
   level:2,
   q:"A joke about a famous singer is removed. The rule says, “No threats.” The joke contains no threat. What went wrong?",
   options:[
    {t:"The rule is too strict", why:"It’s reasonable to forbid threats. The problem is that nobody followed the rule here."},
    {t:"The system has no way to appeal", why:"The question doesn’t tell us whether there’s a way to appeal."},
    {t:"The case was judged wrongly", ok:true, why:"The rule is clear, and this joke doesn’t break it."},
    {t:"Nothing, because jokes have no protection", why:"The rule doesn’t say anything about jokes."}
   ]
  },
  {
   id:"t7u3-q28",
   lesson:"t7u3-l5",
   level:2,
   q:"A service handles 5 million posts a day and is right 99% of the time. A newspaper shows three terrible mistakes. What is a fair comment?",
   options:[
    {t:"The system is broken, because good systems make no mistakes", why:"Every large system makes mistakes, even a good one."},
    {t:"With about 50,000 mistakes a day, ask which kinds", ok:true, why:"Three examples can point to a pattern, but they don’t show how often mistakes happen."},
    {t:"Three mistakes among 5 million posts are nothing", why:"These are only the three mistakes that the newspaper found. There may be many more."},
    {t:"The newspaper must have made them up", why:"The newspaper didn’t have to make anything up. With 50,000 mistakes a day, real examples are easy to find."}
   ]
  },
  {
   id:"t7u3-q29",
   lesson:"t7u3-l5",
   level:3,
   q:"Two trained moderators disagree on 4 of 10 test posts. What should the team do first?",
   options:[
    {t:"Dismiss the one who removed more posts", why:"Both moderators may have followed the rules as they’re written."},
    {t:"Remove the four posts to be safe", why:"The team might remove harmless posts and wouldn’t learn anything from them."},
    {t:"Let software decide, because it never disagrees with itself", why:"Software can make the same mistake every time."},
    {t:"Look at the four posts to find which rule is unclear", ok:true, why:"When trained people disagree, there’s usually a line in the rules that needs repair."}
   ]
  },
  {
   id:"t7u3-q30",
   lesson:"t7u3-l5",
   level:3,
   q:"Suppose that a law says that a service must remove illegal posts in one hour or pay a very large fine. Which effect do critics of such laws fear most?",
   options:[
    {t:"Services remove many legal posts, to be safe", ok:true, why:"If the service removes a legal post, it pays nothing. If it misses an illegal one, it pays a fine."},
    {t:"Services become much slower than before", why:"With only one hour, services have to become quicker."},
    {t:"People stop writing illegal posts at once", why:"Supporters of the law might hope for this, but the question asks about its critics."},
    {t:"Services ask the users to pay the fine", why:"Critics don’t usually argue this."}
   ]
  },
  {
   id:"t7u3-q31",
   lesson:"t7u3-l6",
   level:1,
   q:"What did Meta do in Canada in August 2023?",
   options:[
    {t:"It bought several newspapers", why:"Meta wanted less to do with news, not more."},
    {t:"It began to pay for every link", why:"Meta refused to pay for links."},
    {t:"It blocked news on Facebook and Instagram", ok:true, why:"Meta did this in response to the Online News Act."},
    {t:"It closed both of its services in the whole country", why:"Both services stayed open, but without news."}
   ]
  },
  {
   id:"t7u3-q32",
   lesson:"t7u3-l6",
   level:1,
   q:"What is a news creator?",
   options:[
    {t:"A person who makes up false news stories to earn money", why:"The term “news creator” doesn’t say whether the news is true."},
    {t:"A person who explains the news online in their own name", ok:true, why:"Some news creators are trained reporters, and some aren’t."},
    {t:"A program that writes news without people", why:"A program like this is an automatic system, and a news creator is a person."},
    {t:"A company that owns several newspapers", why:"A company that owns newspapers is a publisher."}
   ]
  },
  {
   id:"t7u3-q33",
   lesson:"t7u3-l6",
   level:2,
   q:"Suppose that a law says, “A service must pay if it shows recipes from cookbooks.” One service removes all recipes. Which country’s story about paying for news is this like?",
   options:[
    {t:"Australia after the law of 2026", why:"In Australia, companies have to pay the charge with or without news."},
    {t:"South Africa in 2025", why:"In South Africa, a package was negotiated after a study."},
    {t:"Canada from 2023", ok:true, why:"Like Meta in Canada, this service removed the thing that it would have had to pay for."},
    {t:"None of them, because recipes aren’t news", why:"The topic is different, but the same thing happened with news in one of these countries."}
   ]
  },
  {
   id:"t7u3-q34",
   lesson:"t7u3-l6",
   level:2,
   q:"A creator says, “This video is a paid partnership with a bank,” and then compares three banks. What is the best reaction?",
   options:[
    {t:"Stop watching, because every paid video is false", why:"A video that’s marked as an ad can still contain true information."},
    {t:"Use it as an ad: check the claims with a source that isn’t paid", ok:true, why:"The creator says openly that the bank paid. Now you know that you should compare the claims with another source."},
    {t:"Trust the comparison, because the creator was honest about the money", why:"It’s good that the creator told you about the money, but the comparison may still leave things out."},
    {t:"Report it, because creators may not take money", why:"In most places, creators may take money if they say so."}
   ]
  },
  {
   id:"t7u3-q35",
   lesson:"t7u3-l6",
   level:3,
   q:"Imagine this headline: “Creator with 8 million views decides the election.” Which question tests the headline best?",
   options:[
    {t:"How old is the creator, and where did they study?", why:"The answers would tell you about the creator, but not about any effect on the election."},
    {t:"Did viewers vote differently from similar people?", ok:true, why:"This question compares two groups and looks at what people really did."},
    {t:"Was the number of views really 8 million, or 7 million?", why:"With 7 or 8 million views, you’d still know only how much attention the videos got."},
    {t:"Do the creator’s fans enjoy the videos?", why:"People can enjoy a video without changing their vote."}
   ]
  },
  {
   id:"t7u3-q36",
   lesson:"t7u3-l6",
   level:3,
   q:"Canada made large platforms pay for the news they carry. Supporters and critics of the law both use Canada as proof. Which sentence is fair to both?",
   options:[
    {t:"The law failed completely, because one company chose to remove all news", why:"The sentence leaves out the money that Google pays."},
    {t:"The law worked, because a company agreed to pay", why:"The sentence leaves out the readers that were lost."},
    {t:"Nobody can say anything about the law’s effects", why:"We do know something, because researchers measured several effects."},
    {t:"The law brought payments from one company and lost readers on another", ok:true, why:"The sentence names both results and lets the reader judge."}
   ]
  },
  {
   id:"t7u3-q37",
   lesson:"t7u3-l7",
   level:1,
   q:"Who can be fined under Australia’s minimum age law?",
   options:[
    {t:"Parents who allow an account", why:"The law has no penalty for parents."},
    {t:"Young people who hide their real age from a service", why:"The law has no penalty for young people either."},
    {t:"Companies that don’t take reasonable steps", ok:true, why:"The law puts the duty on the services."},
    {t:"Schools that allow phones in class", why:"The law isn’t about schools."}
   ]
  },
  {
   id:"t7u3-q38",
   lesson:"t7u3-l7",
   level:1,
   q:"What does “linked to” usually mean in a news report about a study?",
   options:[
    {t:"The study has proved the reason", why:"A link between two things doesn’t show the reason yet."},
    {t:"Two things appear together, and the reason may be unknown", ok:true, why:"One thing may lead to the other, or a third thing may explain both."},
    {t:"The report has a link to a website", why:"In a news report, “linked to” describes a result, not a web address."},
    {t:"Two groups of researchers from different places worked together", why:"When researchers work together, it’s called cooperation."}
   ]
  },
  {
   id:"t7u3-q39",
   lesson:"t7u3-l7",
   level:2,
   q:"A study asks 3,000 teenagers once about their sleep and their app use. What can it show?",
   options:[
    {t:"Whether the two go together", ok:true, why:"If you ask once, you can see a pattern, but you can’t see what came first."},
    {t:"Whether the apps cause bad sleep", why:"To show a cause, the researchers would need to follow people over time or do an experiment."},
    {t:"Whether bad sleep causes more app use", why:"One survey can’t show which of the two leads to the other."},
    {t:"Whether each teenager will sleep better without apps", why:"The study didn’t change how anyone uses apps, so it can’t show what would happen without them."}
   ]
  },
  {
   id:"t7u3-q40",
   lesson:"t7u3-l7",
   level:2,
   q:"Suppose that a country counts 30% fewer accounts of under-16s two years after a new age limit. What should it measure next to judge the law’s main aim?",
   options:[
    {t:"The number of accounts of people over 60", why:"The law doesn’t want to protect people over 60, so their accounts don’t matter here."},
    {t:"The number of pages in the law", why:"The length of the law doesn’t show whether it has an effect."},
    {t:"How many times the law is named in the news", why:"If you count news stories, you measure only how much attention the law gets."},
    {t:"How safe and well young people are", ok:true, why:"Having fewer accounts is only a step. The law’s aim is that young people are safe and well."}
   ]
  },
  {
   id:"t7u3-q41",
   lesson:"t7u3-l7",
   level:3,
   q:"Suppose that Report A says that the average effect of an app on teenagers is close to zero, and Report B says that the app seriously harms some teenagers. Can both be right?",
   options:[
    {t:"No, because one of the reports must have false data", why:"The two reports talk about different things: one gives an average, and the other looks at some teenagers."},
    {t:"No, because an average close to zero means that nobody was affected at all", why:"Some people can gain while others lose, and you can’t see that in an average."},
    {t:"Yes, if harm for some is balanced by little change or gains for others", ok:true, why:"Report A gives only an average, and an average hides the differences between people."},
    {t:"Yes, but only if the reports are from different countries", why:"Both can be true even within one school."}
   ]
  },
  {
   id:"t7u3-q42",
   lesson:"t7u3-l7",
   level:3,
   q:"Which new finding should make a supporter **and** a critic of age limits think again?",
   options:[
    {t:"A famous actor says that children should play outside", why:"The actor gives an opinion, and an opinion isn’t evidence."},
    {t:"A company says that its service is safe for everyone", why:"The company has its own interest in the answer."},
    {t:"A five-year study compares places with and without a limit", ok:true, why:"The study compares similar places over a long time, so both sides could learn from it."},
    {t:"A survey finds that most adults in the country like the idea of a limit", why:"The survey shows what people want, but it doesn’t show whether a limit works."}
   ]
  }
 ],
 codex:[
  {
   id:"tas-network-effects",
   title:"Network effects: why size attracts size",
   aka:["network externality", "network effect", "tipping", "interoperability"],
   tags:["platforms", "economics", "competition"],
   summary:"Why some services become more useful as more people join, and what that means for choice.",
   levels:{
    starter:[
     "One phone in the world would be useless. Two phones make one conversation possible. With millions, you can reach almost anyone. When a service becomes more useful to you because **other people** use it, there is a [[tas-network-effect|network effect]].",
     {
      list:[
       "Messaging apps: your friends are there.",
       "Marketplaces: more sellers bring more buyers, and more buyers bring more sellers.",
       "Payment systems: more shops accept them, so more people carry them."
      ]
     },
     "This is good for users, because everyone is in one place. It is hard for a small rival, because nobody wants to move to an empty room.",
     "It isn’t the same as being cheap or good. A bakery that grows may have lower costs, but your bread doesn’t get better because your neighbor buys some.",
     {key:"To see if there is a network effect, ask: “Would this be worse for me if the other users left tomorrow?”"}
    ],
    builder:[
     {h:"Two kinds"},
     {
      table:[
       ["Kind", "How it works", "Example"],
       ["Direct", "Each user helps users of the same kind", "Messaging, multiplayer games"],
       ["Indirect", "Users on one side attract users on the other", "Drivers and riders, app makers and phone owners"]
      ]
     },
     {h:"Counting pairs"},
     "With n users there are n × (n − 1) ÷ 2 possible pairs. Twenty people make 190 pairs. The number of pairs grows much faster than the number of people. Real value grows more slowly than the pairs, because most pairs of people never need to talk.",
     {h:"What can weaken it"},
     {
      list:[
       "**Using several services at once.** If it’s easy to have two ride apps, a small one can survive.",
       "**[[tas-interoperability|Interoperability]].** Phone networks and email connect people across companies.",
       "**Small circles.** If you only need your 20 colleagues, a small service is enough.",
       "**Something new.** People may move when a different kind of service appears."
      ]
     },
     {h:"What people get wrong"},
     "A network effect doesn’t make a company unbeatable. It can also work backward: when some users leave, the service is worth less to those who stay, and more of them leave."
    ],
    pro:[
     {h:"Tipping and competition policy"},
     "When network effects are strong and people use only one service, a market can **tip**: one firm takes most of it. Economists disagree about how often this lasts. Entry by a different kind of product, or users who keep several services, can stop it.",
     {h:"How courts and lawmakers use the idea"},
     {
      list:[
       "Network effects can be a [[barriers-to-entry|barrier to entry]]. By themselves they are no offense in most competition laws. The question is what the firm did.",
       "In *FTC v. Meta* (November 2025), the judge looked at who competes **today**. Since the government had to prove present monopoly power, entry by video services mattered. The FTC has appealed.",
       "The EU’s Digital Markets Act (2022) uses thresholds of size and use instead of a full market study, and then sets duties such as message interoperability."
      ]
     },
     {h:"Evidence from opened networks"},
     "Kenya’s mobile money services have sent payments to each other since 2018. By late 2026, the second-largest had a little under 12% of the market. Opening lowered one barrier, while agents, trust and prices still mattered.",
     {h:"Design questions for interoperability"},
     {
      list:[
       "Which functions must be opened: text only, or also groups and calls?",
       "Who keeps the messages secure when two systems meet?",
       "Who pays for the connection, and who checks that it works?"
      ]
     }
    ]
   },
   related:["market-structures", "platform-governance", "tas-ranked-feeds"],
   read:[{book:"osecon", where:"Chapter 9, Section 9.1 “How Monopolies Form: Barriers to Entry”"}],
   sources:[
    {t:"European Commission, DMA review: questions and answers (2026)", url:"https://digital-markets-act.ec.europa.eu/about-dma/dma-review-qa_en"},
    {
     t:"Central Bank of Kenya (2022), press release: Mobile Money Interoperability",
     url:"https://www.centralbank.go.ke/uploads/press_releases/1648360391_Press%20Release%20-%20Mobile%20Money%20Interoperability.pdf"
    }
   ],
   checked:"2026-12"
  },
  {
   id:"tas-ranked-feeds",
   title:"Ranked feeds and feeds in time order",
   aka:["news feed algorithm", "chronological feed", "engagement ranking", "recommender system"],
   tags:["platforms", "algorithms", "media"],
   summary:"How a feed decides what comes first, who chooses the rule, and what experiments have found.",
   levels:{
    starter:[
     "A feed needs a rule for its order. The simplest is **time**: the newest post comes first. Most large services use a **score** instead. The service guesses what you’ll do with each post, gives points for it, and shows the highest score first.",
     {
      table:[
       ["Feed", "Good for", "Weak at"],
       ["Time order", "Knowing why you see a post. News in an emergency", "Busy days with hundreds of posts"],
       ["Ranked", "Finding important posts among many. New voices", "Explaining itself. It may reward anger"]
      ]
     },
     "The points are chosen by people. A service that wants you to stay longer gives points for time. A service that wants fewer arguments could take points away.",
     {key:"A feed shows what its rule rewards. If you don’t like the result, ask about the rule."}
    ],
    builder:[
     {h:"The four steps"},
     {
      ol:[
       "**Collect** posts from accounts that you follow, and others you may like.",
       "**Guess** the chance that you’ll like, comment, share, watch or hide each one.",
       "**Score:** multiply each guess by a weight, and add them up.",
       "**Order,** and then mix in ads and other rules."
      ]
     },
     {h:"An example with numbers"},
     {
      ex:"Imagine a rule: a like is 1 point, a comment is 4 and a “hide” is minus 10. Post A is expected to get 0.2 likes and 0.05 comments from you, and no hides: 0.2 + 0.2 = 0.4 points. Post B is expected to get 0.1 likes, 0.2 comments and 0.05 hides: 0.1 + 0.8 − 0.5 = 0.4 points. They are equal. Change the comment’s weight to 5, and B wins.",
      label:"Example: one weight decides"
     },
     {h:"What you can do"},
     {
      list:[
       "Look for a “Following” or “Latest” view.",
       "Use “not interested” or “hide”. These are signals, too.",
       "Search for a topic yourself now and then, instead of waiting for it."
      ]
     }
    ],
    pro:[
     {h:"What experiments have measured"},
     {
      list:[
       "**Guess and colleagues (*Science*, 2023):** a time-order feed on Facebook and Instagram for three months around the 2020 US election cut time spent. No significant change in polarization was found.",
       "**Response by Bagchi and colleagues (*Science*, 2024):** the company used emergency settings during the study period, so the ranked feed may not have been the usual one.",
       "**X’s feed (*Nature*, 2026):** in 2023, moving users to the ranked feed raised engagement and shifted some political views to the right, with no change in party identity. Moving them away had no comparable effect.",
       "**Piccardi and colleagues (*Science*, 2025):** a browser tool reordered hostile political posts on X for ten days. Feelings toward the other party moved a little, in the expected direction."
      ]
     },
     {h:"Reading such studies"},
     "Ask about the comparison, the length, the country, the outcome and the access. An effect that isn’t significant is not a proof of no effect. An effect on people who start using a feed needn’t be reversed when they stop.",
     {h:"Rules"},
     "Under Article 38 of the EU’s [[digital-services-act|Digital Services Act]], very large services must offer at least one recommendation option that isn’t based on profiling. China’s provisions on recommendation algorithms (in force since March 1, 2022) ask providers to let users switch off personal recommendations."
    ]
   },
   related:["platform-governance", "attention-design", "tas-network-effects"],
   read:[{book:"dighum", where:"Chapter 27 “Recommender Systems: Techniques, Effects, and Measures Toward Pluralism and Fairness”"}],
   sources:[
    {t:"The political effects of X’s feed algorithm, Nature (2026)", url:"https://www.nature.com/articles/s41586-026-10098-2"},
    {t:"Guess and colleagues, Science 381 (2023)", url:"https://doi.org/10.1126/science.abp9364"},
    {t:"Piccardi and colleagues, author version of the Science paper (2025)", url:"https://arxiv.org/abs/2411.14652v2"}
   ],
   checked:"2026-12"
  },
  {
   id:"tas-moderation-choices",
   title:"Moderating a group: rules, cases and appeals",
   aka:["community guidelines", "rule book", "content rules", "appeal"],
   tags:["platforms", "work", "community"],
   summary:"A practical guide for anyone who looks after an online group, from a class chat to a town’s page.",
   levels:{
    starter:[
     "Every online group has rules, even if nobody wrote them down. Writing them down is fairer, because people can know them before they post.",
     {
      ol:[
       "Say who the group is for.",
       "Write three to six rules in plain words.",
       "Add a reason to each rule.",
       "Say what happens if someone breaks one.",
       "Say how a person can complain."
      ]
     },
     "Then remember three choices, from soft to hard: **keep**, **ask** for a change, **remove**. In a friendly group, asking is often enough.",
     {key:"Judge the post and not the person. Would you decide the same way if a friend had written it?"}
    ],
    builder:[
     {h:"Three levels of an argument"},
     {
      table:[
       ["Level", "Question", "What helps"],
       ["The rule", "Is this a good rule?", "Discuss it with the group, not under one post"],
       ["The case", "Does this post break it?", "A second moderator looks"],
       ["The system", "Are we fast, fair and reachable?", "Count the cases, and look back each month"]
      ]
     },
     {h:"Words that cause trouble"},
     "Words such as “inappropriate”, “reasonable” and “too much” mean something different to each person. Replace them with an example or a number.",
     {h:"A message that explains a removal"},
     {
      ex:"“Hello! We removed your post because of rule 2, private details: it showed a neighbor’s address. You’re welcome to post it again without the address. If you think that we’re wrong, answer here, and another moderator will look at it.”",
      label:"Example: a kind and clear message"
     },
     {h:"Agreement test"},
     "Give ten old posts to two moderators, and let them decide alone. Compare. If they agree on fewer than eight, repair the rules before you blame the people."
    ],
    pro:[
     {h:"Two error rates"},
     "A **wrong removal** (false positive) and a **miss** (false negative) trade off against each other. The right balance depends on the harm: for a private address, a wrong removal costs little. For a warning about dirty water, a wrong removal can cost a lot.",
     {h:"Fairness across languages"},
     "Software and staff are often strongest in a few large languages. Error rates should be checked for each language and each group, since a good average can hide a bad result for some.",
     {h:"Different legal ideas"},
     {
      list:[
       "**United States:** in *Moody v. NetChoice* (2024), the Supreme Court said that choosing and arranging posts can be protected expression. It sent the two cases back to lower courts.",
       "**Brazil:** in June 2025, the Supreme Court found the old rule, which mostly required a court order before a platform could be liable, partly unconstitutional. Its final decision of June 2026 gave platforms 60 days to adapt. For insults and other crimes against a person’s honor, the old rule still applies.",
       "**European Union:** the [[digital-services-act|Digital Services Act]] asks for reasons, appeals and transparency reports."
      ]
     },
     {h:"Independent review"},
     "Meta’s Oversight Board publishes its reasons and can overrule the company on a post. Its wider recommendations aren’t binding. Supporters value the public reasoning, and critics point to the small number of cases and to the company’s money."
    ]
   },
   related:["platform-governance", "tas-ranked-feeds"],
   read:[{book:"ospol", where:"Chapter 12, Section 12.4 “The Internet and Social Media”"}],
   sources:[
    {t:"Supreme Court of the United States, Moody v. NetChoice, LLC (2024)", url:"https://www.supremecourt.gov/opinions/23pdf/603us1r58_8mj9.pdf"},
    {
     t:"Agência Brasil (June 2025), on the Supreme Court’s ruling on platforms",
     url:"https://agenciabrasil.ebc.com.br/en/justica/noticia/2025-06/court-social-networks-must-be-held-accountable-illegal-content"
    }
   ],
   checked:"2026-12"
  },
  {
   id:"tas-minimum-age-rules",
   title:"Age limits for social media",
   aka:["under-16 ban", "social media minimum age", "age assurance", "age verification"],
   tags:["platforms", "children", "law"],
   summary:"What an age limit for social media does, how age is checked, and what is known so far.",
   levels:{
    starter:[
     "Some countries now say that children below a certain age may not have accounts on large social media services. Australia’s limit is **16**, and it began on December 10, 2025. The duty is on the companies, and children and parents aren’t punished.",
     {
      list:[
       "**Supporters say:** a common rule helps every family, and companies must carry the responsibility.",
       "**Critics say:** young people lose contacts and help, and everyone must prove their age."
      ]
     },
     "After one year, fewer children had accounts, but most teenagers in the studies were still online. Nobody could yet say if young people were better off.",
     {key:"“Are they still there?” and “Are they better off?” are two different questions."}
    ],
    builder:[
     {h:"How a service checks age"},
     {
      table:[
       ["Method", "How it works", "A weak point"],
       ["Asking", "You type your birth date", "Anyone can type another one"],
       ["Guessing from use", "Software looks at how the account is used", "It can be wrong, and it needs data"],
       ["A selfie", "Software estimates age from a face", "It is less exact close to the limit"],
       ["A document", "You show an ID", "Privacy, and people without documents"]
      ]
     },
     "Together these are called [[tas-age-assurance|age assurance]]. Some systems let another company confirm only “over 16” and nothing more.",
     {h:"Some limits, as of December 2026"},
     {
      table:[
       ["Place", "State"],
       ["Australia", "16, since December 10, 2025. A challenge was heard in the High Court in November 2026"],
       ["Malaysia", "16, since June 1, 2026"],
       ["Indonesia", "Rules for under-16s, since March 2026"],
       ["Greece", "15, from January 1, 2027"],
        ["United Kingdom", "16, planned for May 2027"],
        ["France", "A limit of 15 was struck down by the Constitutional Council on August 14, 2026"]
      ]
     },
     "This list changes quickly. Check a government page before you quote it."
    ],
    pro:[
     {h:"What the first studies measured"},
     {
      list:[
       "**Barnes and colleagues (*The BMJ*, June 2026):** 436 adolescents at the start and 408 about three months after the law began. More than 85% of under-16s used restricted services. The comparison of those just under and just over 16 found no significant difference, with wide uncertainty.",
       "**A study in *JAMA Pediatrics* (December 2026):** 138 teenagers aged 14 and 15 before the limit, and 136 others afterward. 91% reported no change in total use.",
       "**eSafety:** the share of 10- to 15-year-olds with accounts went from 52% to 42% in three months."
      ]
     },
     {h:"Why a clear answer will take time"},
     {
      list:[
       "The samples are small, and use is self-reported.",
       "Services changed their checks at different times.",
       "Friends just above the limit are affected as well, so they aren’t a clean group to compare with.",
       "Well-being moves slowly and has many causes."
      ]
     },
     {h:"The wider dispute"},
     "A chapter in the *World Happiness Report 2026* argues that social media harms adolescents enough to change population figures. The US National Academies concluded in 2023 that the literature didn’t support a claim of that kind. UNICEF says that age limits alone aren’t enough, and asks for safer design."
    ]
   },
   related:["online-harassment", "attention-design", "correlation-causation"],
   read:[{book:"soc", where:"Chapter 5, Section 5.3 “Agents of Socialization”"}],
   sources:[
    {t:"Barnes and colleagues, The BMJ 393 (June 24, 2026)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC13327661/"},
    {
     t:"eSafety Commissioner (January 2026), Platforms restrict access to 4.7 million under-16 accounts",
     url:"https://www.esafety.gov.au/newsroom/media-releases/platforms-restrict-access-to-47-million-under-16-accounts-across-australia"
    },
    {
     t:"UNICEF (December 2025), Age restrictions alone won’t keep children safe online",
     url:"https://www.unicef.org/press-releases/age-restrictions-alone-wont-keep-children-safe-online"
    }
   ],
   checked:"2026-12"
  }
 ],
 terms:[
  {
   id:"tas-platform",
   term:"Platform",
   def:"A service that helps other people deal with each other, such as buyers and sellers, and sets the rules for how they do it."
  },
  {
   id:"tas-two-sided-market",
   term:"Two-sided market",
   def:"A market with a middle that serves two groups who need each other, such as riders and drivers. Often one group pays more than the other.",
   codex:"tas-network-effects"
  },
  {id:"tas-escrow", term:"Escrow", def:"A service that holds money until both sides of a deal have done their part."},
  {id:"tas-ad-auction", term:"Ad auction", def:"A very quick sale, usually by software, in which advertisers make offers for the chance to show you an ad."},
  {id:"tas-pay-or-consent", term:"Pay or consent", def:"An offer with two choices: pay a fee, or agree that your personal data is used for ads."},
  {id:"tas-chronological-feed", term:"Chronological feed", def:"A feed that shows the newest post first. Its only rule is time.", codex:"tas-ranked-feeds"},
  {
   id:"tas-ranking-signal",
   term:"Ranking signal",
   def:"Something that a service can see and count, such as a like or the time you spend, and that changes the order of a feed.",
   codex:"tas-ranked-feeds"
  },
  {
   id:"tas-engagement",
   term:"Engagement",
   def:"All the things people do with a post that can be counted, such as likes, comments, shares and time. It isn’t the same as liking or trusting it.",
   codex:"tas-ranked-feeds"
  },
  {
   id:"tas-network-effect",
   term:"Network effect",
   def:"When a service becomes more useful to each user because more people use it.",
   codex:"tas-network-effects"
  },
  {id:"tas-switching-cost", term:"Switching cost", def:"What you lose, or the work you must do, when you change to another service."},
  {
   id:"tas-interoperability",
   term:"Interoperability",
   def:"When different services can work with each other, as phone networks do when you call someone at another company.",
   codex:"tas-network-effects"
  },
  {
   id:"tas-moderation-error",
   term:"Moderation mistakes",
   def:"Two kinds of wrong decision: removing a harmless post (a wrong removal), or leaving a harmful one up (a miss).",
   codex:"tas-moderation-choices"
  },
  {
   id:"tas-news-creator",
   term:"News creator",
   def:"A person who explains or comments on the news online in their own name. Some are trained reporters, and some aren’t."
  },
  {id:"tas-influence", term:"Influence", def:"A change in what people think or do. Many views show attention, and they don’t show influence."},
  {
   id:"tas-age-assurance",
   term:"Age assurance",
   def:"The ways in which a service finds out or estimates a user’s age, such as a document, a selfie or a guess from use.",
   codex:"tas-minimum-age-rules"
  }
 ]
});
