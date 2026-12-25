/* Everyday Life · Unit 5 · The Science of Baking and Everyday Bread */
ICA.addUnit({
 "id": "h1u5",
 "track": "h1",
 "n": 5,
 "title": "The Science of Baking and Everyday Bread",
 "icon": "🍞",
 "blurb": "Flour, water, bubbles and heat: why dough stretches, what makes it rise, and how to bake with or without an oven.",
 "goals": [
  "Explain what flour, water, fat, sugar and eggs each do",
  "Choose the right thing to make a dough or batter rise",
  "Bake one simple bread and one simple cake in grams",
  "Resize a recipe with one number",
  "Work out why a bake went wrong, and fix it"
 ],
 "read": [
  {
   "book": "ingbaker",
   "where": "Chapter 9, “Flour in Baking”, and Chapters 32, 34 and 35 on yeast, baking powder and baking soda"
  }
 ],
 "checkpoint": [
  "h1u5-q01",
  "h1u5-q03",
  "h1u5-q07",
  "h1u5-q10",
  "h1u5-q13",
  "h1u5-q16",
  "h1u5-q20",
  "h1u5-q21",
  "h1u5-q26",
  "h1u5-q27",
  "h1u5-q33",
  "h1u5-q36"
 ],
 "lessons": [
  {
   "id": "h1u5-l1",
   "title": "Flour, gluten and why dough stretches",
   "minutes": 55,
   "goals": [
    "Explain what gluten is and where it comes from",
    "Knead a small ball of dough, and test it with your hands",
    "Choose a flour by the job it has to do",
    "Handle raw flour safely"
   ],
   "hook": {
    "q": "Imagine that you stir flour and water into a rough, lumpy ball. You don’t knead it. You cover it and leave it alone for 30 minutes. What do you find when you come back?",
    "options": [
     "The same lumpy ball",
     "A smoother ball that stretches more easily",
     "A dry, crumbly ball"
    ],
    "answer": 1,
    "reveal": "**A smoother, stretchier ball, and you did nothing.** Wet flour starts to build its own elastic net. Your hands speed that up, but water and time do part of the work for free. Lazy bakers and patient bakers often make the same bread."
   },
   "learn": [
    {
     "h": "The oldest crumbs we know",
     "body": [
      {
       "lead": "In northeastern Jordan, archaeologists found a stone fireplace with burned crumbs in it. The crumbs were 14,400 years old, and they were bread."
      },
      "The University of Copenhagen announced the find on July 16, 2018. The team studied 24 pieces under an electron microscope. Wild barley, einkorn wheat and oats had been ground, sieved and kneaded. The result looked most like a flatbread made without yeast.",
      "Those people had no farms. Farming came at least 4,000 years later. So somebody went to a great deal of trouble, with wild grass seeds and a stone, just to have bread.",
      "You have an easier job tonight. A bowl, some flour and some water will show you the same small miracle: a powder that turns into something you can stretch."
     ]
    },
    {
     "h": "What gluten is",
     "body": [
      "Wheat flour is mostly starch. It also contains two proteins, called **gliadin** and **glutenin**. In the bag they do nothing special. Add water and mix, and they join. The new, rubbery stuff is **[[life-gluten|gluten]]**.",
      "So a bag of flour doesn’t really contain gluten yet. It contains the two halves of it. You make the gluten.",
      {
       "fig": "<svg viewBox=\"0 0 340 226\"><rect class=\"d-panel\" x=\"6\" y=\"10\" width=\"104\" height=\"120\" rx=\"10\" stroke-width=\"2\"/><rect class=\"d-panel\" x=\"118\" y=\"10\" width=\"104\" height=\"120\" rx=\"10\" stroke-width=\"2\"/><rect class=\"d-panel\" x=\"230\" y=\"10\" width=\"104\" height=\"120\" rx=\"10\" stroke-width=\"2\"/><g class=\"d-lup\" stroke-width=\"2\"><circle cx=\"30\" cy=\"36\" r=\"8\"/><circle cx=\"66\" cy=\"30\" r=\"8\"/><circle cx=\"92\" cy=\"58\" r=\"8\"/><circle cx=\"26\" cy=\"100\" r=\"8\"/><circle cx=\"62\" cy=\"108\" r=\"8\"/></g><g class=\"d-gold\" stroke-width=\"2\"><rect x=\"40\" y=\"58\" width=\"24\" height=\"9\" rx=\"4\"/><rect x=\"76\" y=\"88\" width=\"24\" height=\"9\" rx=\"4\"/><rect x=\"18\" y=\"72\" width=\"20\" height=\"9\" rx=\"4\"/></g><g class=\"d-rosel\" fill=\"none\" stroke-width=\"3\"><path d=\"M128 40 C148 20 160 62 178 42 S206 30 212 48\"/><path d=\"M130 72 C142 100 164 58 176 84 S204 100 210 74\"/><path d=\"M134 112 C150 92 166 122 184 104 S204 118 212 104\"/><path d=\"M150 30 C146 60 172 70 160 116\"/><path d=\"M194 28 C182 58 206 74 190 118\"/></g><g class=\"d-rosel\" fill=\"none\" stroke-width=\"3\"><path d=\"M238 34 H326\"/><path d=\"M238 58 H326\"/><path d=\"M238 82 H326\"/><path d=\"M238 106 H326\"/><path d=\"M252 20 V120\"/><path d=\"M274 20 V120\"/><path d=\"M296 20 V120\"/><path d=\"M316 20 V120\"/></g><text x=\"58\" y=\"152\" text-anchor=\"middle\" font-weight=\"700\">Dry flour</text><text x=\"170\" y=\"152\" text-anchor=\"middle\" font-weight=\"700\">Water</text><text x=\"282\" y=\"152\" text-anchor=\"middle\" font-weight=\"700\">Kneading</text><text class=\"s\" x=\"58\" y=\"174\" text-anchor=\"middle\">two proteins,</text><text class=\"s\" x=\"58\" y=\"192\" text-anchor=\"middle\">not joined</text><text class=\"s\" x=\"170\" y=\"174\" text-anchor=\"middle\">they join in a</text><text class=\"s\" x=\"170\" y=\"192\" text-anchor=\"middle\">messy tangle</text><text class=\"s\" x=\"282\" y=\"174\" text-anchor=\"middle\">the tangle turns</text><text class=\"s\" x=\"282\" y=\"192\" text-anchor=\"middle\">into a net</text></svg>",
       "alt": "Three panels. Dry flour has separate round and long proteins. With water they join in a messy tangle. With kneading the tangle becomes a regular net.",
       "cap": "A simple picture of what happens in the bowl. Real gluten is far messier."
      },
      "That net does two jobs. It **stretches**, so the dough can grow. And it **holds**, so gas bubbles stay inside. Without a net, the gas simply leaves.",
      {
       "fig": "<svg viewBox=\"0 0 340 226\"><image href=\"../shared/photos/h1/u5-strands.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"226\"/></svg>",
       "alt": "Risen bread dough is pulled up. It stretches into hundreds of thin, sticky threads with holes between them.",
       "cap": "Risen dough, pulled up from its bowl. Each thread is part of the gluten net, and each hole was a bubble of gas."
      }
     ]
    },
    {
     "h": "Water decides how it feels",
     "body": [
      "Bakers compare the water with the flour. They call the result **[[life-hydration|hydration]]**. Divide the weight of the water by the weight of the flour.",
      {
       "ex": "For example, 60 g of water and 100 g of flour: 60 ÷ 100 = 0.60, so the dough has 60% hydration."
      },
      {
       "table": [
        [
         "Hydration",
         "How it feels in your hands"
        ],
        [
         "About 55–60%",
         "Firm, easy to roll, hardly sticks"
        ],
        [
         "About 65–70%",
         "Soft and a little tacky, good for everyday bread"
        ],
        [
         "About 75% or more",
         "Loose and sticky, with bigger holes after baking"
        ]
       ]
      },
      "Flours differ. Many take up between 55% and 65% of their weight in water before they make a normal dough. Whole-grain flour usually needs more. So a recipe gives you a good starting point, and you adjust it by feel.",
      {
       "tip": "Is the dough stuck to your hands? Wait five minutes before you add flour. Wet flour keeps absorbing water, and the dough often fixes itself."
      }
     ]
    },
    {
     "h": "Kneading, step by step",
     "body": [
      {
       "video": [
        {
         "t": "How to knead bread dough",
         "by": "King Arthur Baking",
         "url": "https://www.kingarthurbaking.com/videos/baking-skills/how-to-knead-bread-dough"
        },
        {
         "t": "How to do the windowpane test",
         "by": "Bake with Jack, episode 75",
         "url": "https://www.youtube.com/watch?v=JdXQEP-DNNY"
        }
       ],
       "note": "Watch the hands once for the rhythm. Then come back to the four steps below."
      },
      {
       "fig": "<svg viewBox=\"0 0 340 341\"><image href=\"../shared/photos/h1/u5-shaggy.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"341\"/></svg>",
       "alt": "Flour and water in a tub, half mixed. The dough is wet and lumpy, with dry flour at one edge.",
       "cap": "It starts like this: lumpy, wet and uneven. This one is quite a wet dough. Mix until there is no dry flour left."
      },
      "Put the dough on a clean table. Dust the table lightly with flour if it sticks.",
      {
       "ol": [
        "**Fold.** Take the far edge, and fold it over toward you.",
        "**Push.** Press it away from you with the heels of your hands. That’s the hard part at the bottom of your palm.",
        "**Turn.** Turn the dough a quarter of a circle.",
        "**Again.** Fold, push, turn. Go on for about 6 minutes."
       ]
      },
      {
       "fig": "<svg viewBox=\"0 0 340 255\"><g class=\"mirror\"><image href=\"../shared/photos/h1/u5-knead.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"255\"/></g></svg>",
       "alt": "Two hands press a small ball of dough on a table covered with flour.",
       "cap": "Both hands on the dough, close to the body. Lean in and let your weight push, so that your wrists don’t have to.",
       "hand": true
      },
      "In the first minute it feels hopeless. Around the third minute it gets smoother. At the end it’s bouncy, a bit like an earlobe.",
      "Tired hands? Knead for 2 minutes, cover the dough, rest for 10, and knead for 1 more. Resting relaxes the net, and it builds more of it too."
     ]
    },
    {
     "h": "Does yours look like this?",
     "body": [
      "The **[[life-windowpane|windowpane test]]** tells you if the net is ready. Cut off a piece the size of a walnut. Hold it with both hands, and pull it slowly apart, a little on each side.",
      {
       "fig": "<svg viewBox=\"0 0 340 329\"><g class=\"mirror\"><image href=\"../shared/photos/h1/u5-windowpane.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"329\"/></g></svg>",
       "alt": "Two hands hold a sheet of yellow dough that is stretched so thin that light comes through it.",
       "cap": "A professional baker’s dough, stretched into a window. This is a big, rich, very elastic one. A small, cloudy window in a home kitchen is a fine result.",
       "hand": true
      },
      {
       "list": [
        "**It makes a thin, cloudy sheet before it tears:** ready.",
        "**It tears at once, with rough edges:** knead for 2 more minutes, or let it rest for 10.",
        "**It springs back and won’t stretch at all:** the net is tight. Cover it, wait 10 minutes, and try again."
       ]
      },
      {
       "h": "Your turn"
      },
      "Make two small balls, each with 100 g of flour and 60 g of water. (No scale? Use one level small cup of flour each, and add water by the spoonful until it holds together.) Knead ball A for 6 minutes. Only mix ball B until the dry flour is gone. Try the window with both. Then cover both, wait for 30 minutes, and try again.",
      {
       "h": "Check Your turn"
      },
      "At first, A makes a window and B tears. After the rest, B is much better, although nobody touched it. A is softer too. That’s your proof that hands **and** time build gluten.",
      "Don’t throw them away. Roll both balls as thin as you can. Cook them in a hot, dry pan until both sides have brown spots and there’s no raw, doughy part left. A little salt or oil on top, and you have a snack that a hunter-gatherer would recognize."
     ]
    },
    {
     "h": "Which flour for which job",
     "body": [
      "More protein can build a stronger net. So check the protein on the label, per 100 g.",
      {
       "table": [
        [
         "Job",
         "What you want",
         "Flour to look for"
        ],
        [
         "Bread that rises high",
         "A strong net",
         "Bread or strong flour, about 12–13 g of protein"
        ],
        [
         "Flatbread, cookies, most things",
         "A medium net",
         "Plain or all-purpose flour, about 10–12 g"
        ],
        [
         "Soft cakes",
         "As little net as possible",
         "Cake or soft flour, about 8–10 g"
        ]
       ]
      },
      "Names change from country to country, but the protein number means the same everywhere. And plain flour makes good bread too. The loaf is just a little lower and softer.",
      "This also explains two opposite rules. **Bread:** work the dough. **Cake:** stop mixing when the flour disappears. In a cake, a strong net would make it tough.",
      {
       "h": "When there’s no gluten at all"
      },
      "Rice, corn, cassava, teff, buckwheat and chickpeas have no gluten. People have made wonderful breads from them for a very long time: corn tortillas in Mexico, cassava bread in the Caribbean, teff injera in Ethiopia and Eritrea. These breads are complete just as they are, and nothing is missing from them.",
      "For some people, gluten is a serious matter. In **celiac disease**, gluten damages the small intestine, and the person has to avoid it for life. It comes from wheat, barley and rye, and also from spelt and semolina, which are kinds of wheat. A little flour on a shared board or toaster is enough to cause trouble. So if you bake for a guest with celiac disease, use clean tools and packages labeled gluten-free, and ask what they need. Gluten-free loaves hold together in other ways, for example with eggs, psyllium or xanthan gum. It’s a skill of its own. If you suspect celiac disease yourself, see a doctor **before** you stop eating gluten, because the tests need it."
     ]
    },
    {
     "h": "One safety habit",
     "body": [
      {
       "warn": "**Flour is a raw food.** Grain grows in fields, and milling doesn’t kill germs such as *Salmonella* and *E. coli*. So don’t taste raw dough or batter, and don’t give it to children to play with. Wash your hands, bowls and table with soap and warm water. Cooking makes it safe."
      },
      "You may see tips about “heat-treating” flour in a home oven, so that you can eat it raw. Food agencies in the United States and the United Kingdom both say that you can’t rely on it. Illness from flour is rare, and this habit keeps it that way.",
      {
       "h": "Common mistakes"
      },
      {
       "table": [
        [
         "What happens",
         "Why",
         "Try this"
        ],
        [
         "You add flour again and again",
         "The dough felt sticky at the start",
         "Wait five minutes first, or wet your hands a little"
        ],
        [
         "The dough shrinks back when you roll it",
         "The net is tight",
         "Rest it for 10 minutes under a cloth"
        ],
        [
         "The cake is tough",
         "The batter was mixed for too long",
         "Stop when you can’t see dry flour"
        ],
        [
         "The gluten-free dough won’t stretch",
         "It has no net, and it isn’t supposed to",
         "Press or pour it into shape"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**Hand-pulled noodles** stretch for the same reason as your little window.",
        "**Pizza dough** that shrinks back needs a rest, not more strength.",
        "**Seitan,** a meat-like food known in China and Japan and in vegetarian cooking, is gluten with the starch washed out."
       ]
      },
      {
       "key": "Flour plus water makes gluten. Hands and time make it strong. Bread needs a lot of it, cake needs very little, and many great breads need none."
      },
      {
       "h": "Photo credits"
      },
      {
       "list": [
        "**Threads of dough:** [Gluten strands in bread dough](https://commons.wikimedia.org/wiki/File:Gluten_strands_in_bread_dough.jpg) by General Views, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).",
        "**Half-mixed dough:** [Dough forming](https://commons.wikimedia.org/wiki/File:Dough_forming.JPG) by Bluequartet, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Cropped.",
        "**Kneading:** [Baker woman's hands kneading bread dough](https://commons.wikimedia.org/wiki/File:Baker_woman%27s_hands_kneading_bread_dough.jpg) by Shixart1985, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Cropped.",
        "**Windowpane test:** [Windowpane test of bread dough](https://commons.wikimedia.org/wiki/File:Windowpane_test_of_bread_dough.tiff) by Klaklaklak, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Cropped."
       ]
      },
      "All photos come from Wikimedia Commons and were made smaller. The left-handed button shows the photos of hands flipped. The changed version of Bluequartet’s photo has the same license, CC BY-SA 3.0. The changed version of Klaklaklak’s photo has the same license, CC BY-SA 4.0.",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "life-gluten",
        "life-hydration",
        "life-windowpane"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "h1u5-l1-x1",
     "after": 1,
     "type": "order",
     "q": "How does gluten form in bread dough? Put the stages in order.",
     "items": [
      {
       "t": "Two proteins lie apart in dry flour",
       "why": "The flour in the bag is dry, so there’s no gluten yet."
      },
      {
       "t": "Water makes them join",
       "why": "The two proteins join as soon as the flour gets wet, and that’s how gluten starts."
      },
      {
       "t": "The new gluten is a messy tangle",
       "why": "At this point the dough is lumpy and tears easily."
      },
      {
       "t": "Kneading and resting turn it into a net",
       "why": "Your hands help the net to form, and so does time."
      },
      {
       "t": "The net stretches and holds gas",
       "why": "Now the net can hold gas, so the dough can grow."
      }
     ]
    },
    {
     "id": "h1u5-l1-x2",
     "after": 2,
     "type": "number",
     "q": "A dough has **400 g** of flour and **260 g** of water. What is its hydration, in percent?",
     "answer": 65,
     "tol": 0.5,
     "unit": "%",
     "why": "260 ÷ 400 = 0.65, and that’s 65%.",
     "wrongs": [
      {
       "v": 154,
       "why": "You divided the flour by the water. Do it the other way around and divide by the flour."
      },
      {
       "v": 39,
       "why": "You divided the water by the whole dough (660 g). Bakers compare the water with the flour only."
      }
     ],
     "hint2": "Water ÷ flour × 100."
    },
    {
     "id": "h1u5-l1-x3",
     "after": 4,
     "type": "mcq",
     "q": "You try the windowpane test. The dough springs back like a rubber band and won’t get thin. What do you do?",
     "options": [
      {
       "t": "Add more flour, and knead it hard",
       "why": "The dough is already tight, and more flour makes it even tighter."
      },
      {
       "t": "Cover it, and wait for 10 minutes",
       "ok": true,
       "why": "The gluten net relaxes while the dough rests."
      },
      {
       "t": "Add yeast, so that it gets softer",
       "why": "Yeast makes gas. It doesn’t loosen a tight dough right away."
      },
      {
       "t": "Throw it away, and start again with new flour",
       "why": "The dough is fine. It only needs a rest."
      }
     ]
    },
    {
     "id": "h1u5-l1-x4",
     "after": 5,
     "type": "sort",
     "q": "Do you want a **strong** gluten net or a **weak** one?",
     "buckets": [
      "Strong net",
      "Weak net"
     ],
     "items": [
      {
       "t": "A tall loaf of bread",
       "b": 0,
       "why": "A tall loaf needs a net that can hold a lot of gas."
      },
      {
       "t": "A soft birthday cake",
       "b": 1,
       "why": "A strong net would make the cake chewy."
      },
      {
       "t": "Hand-pulled noodles",
       "b": 0,
       "why": "The noodles have to stretch without breaking."
      },
      {
       "t": "Crumbly butter cookies",
       "b": 1,
       "why": "These cookies should break apart in your mouth."
      },
      {
       "t": "Pizza dough, pulled thin",
       "b": 0,
       "why": "The dough needs to stretch without getting holes."
      }
     ]
    },
    {
     "id": "h1u5-l1-x5",
     "after": 6,
     "type": "spot",
     "q": "A friend writes about an afternoon of baking. Tap the parts that are **not safe**.",
     "ask": "not safe",
     "parts": [
      {
       "t": "We washed our hands first.",
       "flag": false,
       "why": "Clean hands are a good start for any baking."
      },
      " ",
      {
       "t": "I tasted the raw dough to check the salt.",
       "flag": true,
       "why": "Raw flour can carry germs, so don’t taste the dough before it’s baked."
      },
      " ",
      {
       "t": "The kids made animals from the leftover dough and licked their fingers.",
       "flag": true,
       "why": "Children shouldn’t play with raw dough, because they may get it into their mouths."
      },
      " ",
      {
       "t": "Then we baked everything until it was done.",
       "flag": false,
       "why": "Flour is safe to eat once it’s cooked."
      },
      " ",
      {
       "t": "We wiped the flour off the table with a dry cloth, and cut fruit there.",
       "flag": true,
       "why": "Flour spreads easily, and a dry cloth doesn’t get it all. Use soap and warm water before you put ready-to-eat food on the table."
      }
     ]
    },
    {
     "id": "h1u5-l1-x6",
     "after": 5,
     "type": "match",
     "q": "Match each food with the fact that explains it.",
     "pairs": [
      [
       "Corn tortilla",
       "No gluten, so the dough is pressed flat",
       "Corn has no gliadin and glutenin, so there’s no net to stretch."
      ],
      [
       "Tall wheat loaf",
       "A strong net holds the gas",
       "Wheat flour with a lot of protein makes a strong net, so the loaf can grow tall."
      ],
      [
       "Wheat flatbread that shrinks back",
       "The net is tight and needs a rest",
       "The dough usually stops shrinking after a rest of ten minutes under a cloth."
      ],
      [
       "Tough cake",
       "The batter was mixed too long",
       "If you mix the batter too long, a gluten net forms, and that makes a cake tough."
      ]
     ]
    },
    {
     "id": "h1u5-l1-x7",
     "after": 5,
     "type": "explain",
     "q": "You invite a friend with celiac disease. Another guest says, “A little flour won’t matter.” What do you answer, and what do you do?",
     "model": "I’d say that it does matter. For our friend, even a little gluten can damage the intestine, and it isn’t about taste or fashion. I’d ask our friend what works for them. I’d clean the table and the tools well, use a clean board, and buy ingredients labeled gluten-free. Corn tortillas with beans would be easy, and everybody could eat the same thing.",
     "points": [
      "Says that small amounts can cause harm",
      "Asks the person what they need",
      "Names clean tools or separate food",
      "Is kind"
     ],
     "size": "3–5 sentences"
    }
   ],
   "apply": {
    "intro": "Fifteen minutes, one bowl and very little flour.",
    "tasks": [
     {
      "t": "Feel the net grow",
      "how": [
       "Mix 100 g of flour and 60 g of water. Try the windowpane test right away, and take a photo or write a few words.",
       "Knead for 3 minutes, and test. Knead for 3 more, and test again.",
       "Rest it for 20 minutes, and test one last time. Then roll it thin and cook it in a dry pan."
      ],
      "write": "Right after mixing: … After 3 minutes: … After 6 minutes: … After the rest: …"
     },
     {
      "t": "No flour today? Read three labels",
      "how": [
       "In your kitchen, in a store or online, find three flours.",
       "Write down the protein per 100 g for each one.",
       "Choose a job for each: bread, flatbread or cake."
      ],
      "write": "Flour 1: … g, good for … Flour 2: … g, good for … Flour 3: … g, good for …"
     }
    ],
    "proof": "Your four notes about the window, or your three labels with a job for each flour."
   },
   "read": [
    {
     "book": "ingbaker",
     "where": "Chapter 9, “Flour in Baking”"
    }
   ],
   "sources": [
    {
     "t": "University of Copenhagen: bread that predates agriculture by 4,000 years (July 16, 2018)",
     "url": "https://humanities.ku.dk/news/2018/archaeologists-discover-bread-that-predates-agriculture-by-4000-years"
    },
    {
     "t": "King Arthur Baking: Protein percentage in flour (September 25, 2023)",
     "url": "https://www.kingarthurbaking.com/blog/2023/09/25/protein-percentage"
    },
    {
     "t": "Understanding Ingredients for the Canadian Baker: Flour in Baking",
     "url": "https://opentextbc.ca/ingredients/chapter/flour-in-baking/"
    },
    {
     "t": "King Arthur Baking: The Easiest Loaf of Bread You’ll Ever Bake",
     "url": "https://www.kingarthurbaking.com/recipes/the-easiest-loaf-of-bread-youll-ever-bake-recipe"
    },
    {
     "t": "US Food and Drug Administration: Handling Flour Safely",
     "url": "https://www.fda.gov/food/buy-store-serve-safe-food/handling-flour-safely-what-you-need-know"
    },
    {
     "t": "UK Food Standards Agency: Handling flour and flour products safely (April 11, 2024)",
     "url": "https://www.gov.uk/government/publications/handling-flour-and-flour-products-safely/handling-flour-and-flour-products-safely"
    },
    {
     "t": "US National Institute of Diabetes and Digestive and Kidney Diseases: Eating, Diet, & Nutrition for Celiac Disease",
     "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/eating-diet-nutrition"
    }
   ]
  },
  {
   "id": "h1u5-l2",
   "title": "What makes it rise: yeast, sourdough, baking powder, baking soda and steam",
   "minutes": 60,
   "goals": [
    "Name five things that make dough and batter rise",
    "Keep yeast happy with the right temperature and enough time",
    "Choose between baking soda and baking powder",
    "Name breads from several regions that need no oven"
   ],
   "hook": {
    "q": "You pour a little vinegar on a spoonful of baking **soda**, and it foams wildly. Then you pour hot water on a spoonful of baking **powder**. What happens?",
    "options": [
     "Nothing, because there’s no acid",
     "It foams too",
     "It melts into a clear liquid"
    ],
    "answer": 1,
    "reveal": "**It foams too.** Baking powder is baking soda with a dry acid already mixed in. It only needs water and warmth. That’s the whole difference between the two boxes, and it explains many flat cakes."
   },
   "learn": [
    {
     "h": "Everything that rises is full of gas",
     "body": [
      {
       "lead": "Cut a slice of bread, and look at it closely. Most of what you’re looking at is holes."
      },
      {
       "fig": "<svg viewBox=\"0 0 340 260\"><image href=\"../shared/photos/h1/u5-crumb.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"260\"/></svg>",
       "alt": "Four slices of bread on a plate. The inside is full of holes, some tiny and some as wide as a coin.",
       "cap": "Every hole was once a bubble. Bakers call the inside of a bread or cake the **crumb**."
      },
      "The inside is called the **[[life-crumb|crumb]]**. It’s a record of every bubble that the dough managed to hold. Bakers call the thing that makes those bubbles the **[[life-leavening|leavening]]**. There are only a few kinds, and you probably have two of them at home.",
      {
       "table": [
        [
         "What makes the gas",
         "How fast",
         "Where you meet it"
        ],
        [
         "Yeast",
         "1–3 hours",
         "Everyday bread, pizza, steamed buns"
        ],
        [
         "Sourdough starter",
         "Several hours or overnight",
         "Sour breads, injera and other old recipes"
        ],
        [
         "Baking soda with an acid",
         "At once",
         "Pancakes with yogurt or buttermilk, gingerbread"
        ],
        [
         "Baking powder",
         "A little now, most in the oven",
         "Cakes, muffins, quick flatbreads"
        ],
        [
         "Steam and trapped air",
         "In seconds, with strong heat",
         "Puffed chapati, pita, sponge cakes"
        ]
       ]
      },
      "Heat then finishes the job. The gas gets bigger, the walls around it set, and the shape stays."
     ]
    },
    {
     "h": "Yeast: small, alive and a bit fussy",
     "body": [
      "Yeast is a tiny living fungus. It eats sugars that come from the flour. It gives back carbon dioxide gas, a little alcohol and a lot of flavor. The alcohol mostly leaves in the oven, and the flavor stays.",
      "How fast yeast works depends on how warm it is:",
      {
       "table": [
        [
         "Temperature of the dough",
         "What yeast does"
        ],
        [
         "15–20 °C (60–68 °F)",
         "Works slowly"
        ],
        [
         "26–29 °C (80–85 °F)",
         "Works at a normal, steady speed"
        ],
        [
         "32–38 °C (90–100 °F)",
         "Works fast"
        ],
        [
         "About 59 °C (138 °F)",
         "Dies"
        ]
       ]
      },
      "So water for bread should feel barely warm on your wrist, like a baby’s bath. Water above 50 °C (122 °F) starts to kill yeast. Cold water is fine too. It only makes you wait.",
      "Letting a dough rise is called **[[life-proofing|proofing]]**. Most recipes say “until doubled.” Believe the dough, not the clock.",
      {
       "fig": "<svg viewBox=\"0 0 340 327\"><image href=\"../shared/photos/h1/u5-rise1.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"327\"/></svg>",
       "alt": "A ball of white dough in the middle of a metal bowl, with empty space all around it.",
       "cap": "Before: dough in a bowl, ready to rise."
      },
      {
       "fig": "<svg viewBox=\"0 0 340 322\"><image href=\"../shared/photos/h1/u5-rise2.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"322\"/></svg>",
       "alt": "The dough now fills a metal bowl to the edge. Its top is smooth and puffy, with small bubbles under the skin.",
       "cap": "After: the photographer waited for only 40 minutes. In a cool kitchen it may take two hours."
      },
      {
       "tip": "Your kitchen is cold? Put the covered bowl next to a pot of warm water inside a turned-off oven or a closed cupboard. Your kitchen is very hot? Use cold water, and look at the dough early."
      },
      "Do you want to bake tomorrow morning? Then let yeast dough rise in the refrigerator overnight, and not on the counter. It grows slowly there, stays safe, and tastes even better the next day."
     ]
    },
    {
     "h": "Sourdough: a jar full of tiny living things",
     "body": [
      "Before packets of yeast, bakers kept a jar. Flour already carries wild yeast. Mix it with water, wait, and feed it with more flour. After several days of feeding you have a **[[life-sourdough-starter|sourdough starter]]**.",
      {
       "fig": "<svg viewBox=\"0 0 340 245\"><image href=\"../shared/photos/h1/u5-starter1.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"245\"/></svg>",
       "alt": "A plastic tub, half full of pale, thick dough. Someone has written Carl Griffith 1847 on the side.",
       "cap": "Just fed. The writing is this starter’s name. The people who share it say that the culture has been kept going since 1847."
      },
      {
       "fig": "<svg viewBox=\"0 0 340 249\"><image href=\"../shared/photos/h1/u5-starter2.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"249\"/></svg>",
       "alt": "The same tub 13 hours later. Bubbly dough has pushed the lid up and is coming out under it.",
       "cap": "Thirteen hours later. It has pushed its own lid open."
      },
      "Two kinds of life share the jar. Wild yeast makes the gas. Bacteria make acids, and these give the sour taste. The acids also make it hard for harmful germs and mold to grow.",
      {
       "list": [
        "Feed it regularly with fresh flour and water. Take some out each time, so that it doesn’t outgrow the jar.",
        "Cover it loosely. The gas needs a way out.",
        "A thin layer of liquid that smells of alcohol is fine. Pour it off or stir it in.",
        "**Fuzzy or colored spots are mold.** Throw it away, wash the jar and start again.",
        "Don’t taste it raw. It’s still raw flour."
       ]
      }
     ]
    },
    {
     "h": "Soda and powder: two boxes, two rules",
     "body": [
      "**[[life-baking-soda|Baking soda]]** is one pure ingredient, sodium bicarbonate. It needs an **acid** to do its best work. With enough acid it gives twice as much gas as it does without. Yogurt, buttermilk, lemon juice, honey, molasses and natural cocoa all bring acid.",
      "It starts at once. So bake a soda batter right away, before the bubbles escape.",
      "**[[life-baking-powder|Baking powder]]** is baking soda plus one or two dry acids. It brings its own acid, so it works in a plain batter with milk. Most brands are “double-acting,” which means that they make gas twice.",
      {
       "fig": "<svg viewBox=\"0 0 340 236\"><text x=\"170\" y=\"20\" text-anchor=\"middle\" font-weight=\"700\">When baking powder makes its gas</text><rect class=\"d-lup\" x=\"20\" y=\"36\" width=\"45\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><rect class=\"d-rose\" x=\"65\" y=\"36\" width=\"255\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"42\" y=\"63\" text-anchor=\"middle\">15%</text><text x=\"192\" y=\"63\" text-anchor=\"middle\">85%</text><text class=\"s\" x=\"20\" y=\"100\">in the bowl</text><text class=\"s\" x=\"192\" y=\"100\" text-anchor=\"middle\">in the oven, from about 40 °C</text><path class=\"d-ink\" d=\"M20 160 H320\" fill=\"none\" stroke-width=\"2.5\"/><path class=\"d-ink\" d=\"M50 152 V168 M170 152 V168 M260 152 V168\" fill=\"none\" stroke-width=\"2.5\"/><text x=\"50\" y=\"142\" text-anchor=\"middle\">40 °C</text><text x=\"170\" y=\"142\" text-anchor=\"middle\">60 °C</text><text x=\"260\" y=\"142\" text-anchor=\"middle\">75 °C</text><text class=\"s\" x=\"50\" y=\"188\" text-anchor=\"middle\">gas pours</text><text class=\"s\" x=\"50\" y=\"205\" text-anchor=\"middle\">out</text><text class=\"s\" x=\"170\" y=\"188\" text-anchor=\"middle\">the batter</text><text class=\"s\" x=\"170\" y=\"205\" text-anchor=\"middle\">starts to set</text><text class=\"s\" x=\"266\" y=\"188\" text-anchor=\"middle\">the bubbles</text><text class=\"s\" x=\"266\" y=\"205\" text-anchor=\"middle\">are fixed</text><text class=\"s\" x=\"170\" y=\"228\" text-anchor=\"middle\">Gas has to come before the walls set.</text></svg>",
       "alt": "A bar shows that about 15 percent of the gas comes in the bowl and about 85 percent in the oven, from 40 degrees Celsius. Below, a temperature line shows the batter starting to set at 60 degrees and set at about 75.",
       "cap": "A race in the oven: bubbles grow first, and then the walls around them set."
      },
      "How much? For most cakes, about **5% of the flour’s weight** in baking powder works best. That’s 5 g for 100 g of flour, or a bit more than one teaspoon. Soda is much stronger, so recipes use far less: about 0.5–1% in cakes.",
      {
       "warn": "More isn’t better. Too much powder blows the bubbles up until they burst, and the cake sinks. Too much soda leaves a soapy taste and yellow-brown spots."
      },
      {
       "h": "Your turn"
      },
      "Is your baking powder still alive? Put half a teaspoon in a cup, and add a little hot water. In a second cup, put half a teaspoon of baking soda, and add a little vinegar or lemon juice. Listen. (No boxes at home? Read the ingredients of a cake mix or a packet of cookies in a store. Look for sodium bicarbonate and an acid next to it.)",
      {
       "h": "Check Your turn"
      },
      "Both cups should fizz clearly. If the powder barely fizzes, buy a new box, and use the old soda or powder to clean the sink. In a list of ingredients you’ll often see sodium bicarbonate with a phosphate, tartaric acid or cream of tartar. Those are the acids."
     ]
    },
    {
     "h": "Steam and trapped air",
     "body": [
      "Water becomes steam at 100 °C, and steam takes up far more room. A thin round of dough on a very hot pan can fill with it in seconds. The two sides move apart, and the bread blows up like a balloon. That’s how chapati and pita get their pocket.",
      {
       "fig": "<svg viewBox=\"0 0 340 248\"><g class=\"mirror\"><image href=\"../shared/photos/h1/u5-chapati.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"248\"/></g></svg>",
       "alt": "Two hands lay a round, flat, pale dough on a wide black iron pan over a small stove.",
       "cap": "A chapati goes onto a hot iron pan. The thinner and more even the round, the better it puffs.",
       "hand": true
      },
      "Air works too. When you beat eggs or butter with sugar, you trap thousands of tiny bubbles. Powder and steam make those bubbles bigger. They rarely make new ones.",
      "In a loaf of bread, all of this happens together. In the first minutes in the oven, the gas grows, the yeast makes one last effort, and the loaf jumps up. Bakers call it **[[life-oven-spring|oven spring]]**."
     ]
    },
    {
     "h": "No oven? Lots of people bake without one",
     "body": [
      "For most of history, most people had no oven at home. A pan, a pot of steam or a hot stone is enough.",
      {
       "table": [
        [
         "Bread",
         "Known in",
         "How it’s cooked",
         "What lifts it"
        ],
        [
         "Chapati, roti",
         "South Asia, East Africa",
         "Hot, flat pan",
         "Steam"
        ],
        [
         "Mantou",
         "China",
         "Steamer over boiling water",
         "Yeast"
        ],
        [
         "Injera",
         "Ethiopia, Eritrea",
         "Wide, covered griddle",
         "Sour, fermented batter"
        ],
        [
         "Yufka, lavash",
         "Türkiye, Iran, the Caucasus, Central Asia",
         "Metal plate or clay oven",
         "Little or nothing"
        ],
        [
         "Corn tortilla",
         "Mexico, Central America",
         "Hot, flat pan",
         "Steam"
        ],
        [
         "Casabe (cassava bread)",
         "The Caribbean, Venezuela, Honduras",
         "Hot plate",
         "Nothing. Some are thin and hard, and others are soft"
        ]
       ]
      },
      {
       "fig": "<svg viewBox=\"0 0 340 262\"><image href=\"../shared/photos/h1/u5-injera.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"262\"/></svg>",
       "alt": "A hand pours thin gray batter from a jug in a spiral onto a large black griddle.",
       "cap": "Injera batter goes on in a spiral, from the outside to the middle. Hundreds of little holes open in the top while it cooks."
      },
      "UNESCO put the making and sharing of flatbread in Azerbaijan, Iran, Kazakhstan, Kyrgyzstan and Türkiye on its heritage list in 2016. Its description says that the work takes at least three people, often from one family. Somebody rolls, somebody bakes, and somebody surely tells the others that they’re doing it wrong.",
      {
       "fig": "<svg viewBox=\"0 0 340 283\"><image href=\"../shared/photos/h1/u5-mantou.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"283\"/></svg>",
       "alt": "One round, shiny, pale steamed bun in a white bowl.",
       "cap": "A homemade mantou. Steam never gets hotter than about 100 °C, so the bun stays pale and soft, with no crust."
      },
      {
       "h": "Common mistakes"
      },
      {
       "table": [
        [
         "What happens",
         "Why",
         "Try this"
        ],
        [
         "The dough hasn’t moved after an hour",
         "The kitchen is cool, or the yeast is old",
         "Wait longer, and find a warmer place. No change after 3 hours? Use new yeast"
        ],
        [
         "You used soda in place of powder",
         "There’s no acid in the batter",
         "Follow the recipe’s box. They aren’t the same"
        ],
        [
         "The pancakes are flat",
         "The batter waited too long",
         "Cook it soon after mixing"
        ],
        [
         "The yeast never woke up",
         "The water was too hot",
         "Use water that feels barely warm"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**Self-rising flour** already contains baking powder and often salt. Don’t add the full amount again.",
        "**Beer and bread** use the same kind of yeast. One keeps the alcohol, and the other keeps the bubbles.",
        "**Gingerbread** often has soda and no powder, because honey or molasses brings the acid."
       ]
      },
      {
       "key": "Bubbles first, walls second. Yeast needs time, soda needs acid, powder needs only water and heat, and steam needs a very hot pan."
      },
      {
       "h": "Photo credits"
      },
      {
       "list": [
        "**Bread slices:** [Slices of sourdough bread](https://commons.wikimedia.org/wiki/File:Slices_of_sourdough_bread.jpg) by Angel Ganev, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Cropped.",
        "**Dough before and after rising:** [Breaddough1](https://commons.wikimedia.org/wiki/File:Breaddough1.jpg) · [Breaddough2](https://commons.wikimedia.org/wiki/File:Breaddough2.jpg) by ElinorD, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Second photo cropped.",
        "**Sourdough starter, two photos:** [Carl Griffith sourdough starter stiff just fed side](https://commons.wikimedia.org/wiki/File:Carl_Griffith_sourdough_starter_stiff_just_fed_side.jpg) · [Carl Griffith sourdough starter stiff 13 hours side](https://commons.wikimedia.org/wiki/File:Carl_Griffith_sourdough_starter_stiff_13_hours_side.jpg) by Anon423, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Cropped.",
        "**Chapati on a pan:** [Frying Chapati 03](https://commons.wikimedia.org/wiki/File:Frying_Chapati_03.jpg) by Ssemmanda will, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Cropped.",
        "**Pouring injera:** [Making Injera, Mekele (9816380964) (cropped)](https://commons.wikimedia.org/wiki/File:Making_Injera%2C_Mekele_%289816380964%29_%28cropped%29.jpg) by Rod Waddington, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Cropped.",
        "**Steamed bun:** [Handmade mantou](https://commons.wikimedia.org/wiki/File:Handmade_mantou.jpg) by SoHome Jacaranda Lilau, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Cropped."
       ]
      },
      "All photos come from Wikimedia Commons and were made smaller. The left-handed button shows the chapati photo flipped. Each changed photo by ElinorD, Anon423, Ssemmanda will, Rod Waddington and SoHome Jacaranda Lilau has the same license as its original, shown in the list.",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "life-crumb",
        "life-leavening",
        "life-proofing",
        "life-sourdough-starter",
        "life-baking-soda",
        "life-baking-powder",
        "life-oven-spring"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "h1u5-l2-x1",
     "after": 3,
     "type": "match",
     "q": "Match each recipe with what lifts it.",
     "pairs": [
      [
       "Pancakes with yogurt and baking soda",
       "Gas from soda and an acid",
       "The yogurt brings the acid that the baking soda needs."
      ],
      [
       "Plain vanilla cake with milk",
       "Gas from baking powder",
       "There’s no strong acid in this cake, so you need baking powder, which brings its own."
      ],
      [
       "Thin chapati on a very hot pan",
       "Steam",
       "On a very hot pan, the water in the dough turns to steam in seconds."
      ],
      [
       "Steamed buns after an hour in a warm place",
       "Gas from yeast",
       "The hour in a warm place is the clue, because yeast needs time to make gas."
      ]
     ]
    },
    {
     "id": "h1u5-l2-x2",
     "after": 1,
     "type": "mcq",
     "q": "Your kitchen is at 17 °C. The recipe says “let it rise for 1 hour, until doubled.” After an hour, the dough has hardly grown. What’s the best idea?",
     "options": [
      {
       "t": "Bake it now, because the hour is over",
       "why": "The dough isn’t ready after this hour, so the bread would be dense."
      },
      {
       "t": "Give it more time, and look for “doubled”",
       "ok": true,
       "why": "Yeast works slowly at 17 °C. Watch the dough, not the clock."
      },
      {
       "t": "Pour hot water over it to wake up the yeast",
       "why": "Very hot water kills yeast, and the dough would turn to paste."
      },
      {
       "t": "Add a spoon of baking soda to help",
       "why": "There’s no acid in the dough, so baking soda does little, and it tastes soapy."
      }
     ]
    },
    {
     "id": "h1u5-l2-x3",
     "after": 3,
     "type": "sort",
     "q": "You have only baking **soda**. Which recipes bring enough acid for it?",
     "buckets": [
      "Brings an acid",
      "Doesn’t bring an acid"
     ],
     "items": [
      {
       "t": "Pancakes with buttermilk",
       "b": 0,
       "why": "Buttermilk is sour, so it brings the acid."
      },
      {
       "t": "Honey cake",
       "b": 0,
       "why": "Honey is slightly acidic, and that’s enough here."
      },
      {
       "t": "Sponge cake with butter, sugar, eggs and milk",
       "b": 1,
       "why": "None of these ingredients is acidic enough, so this cake needs baking powder."
      },
      {
       "t": "Muffins with yogurt and lemon",
       "b": 0,
       "why": "Yogurt and lemon both bring acid."
      },
      {
       "t": "Plain flatbread with flour, water and salt",
       "b": 1,
       "why": "Flour, water and salt aren’t sour, so there’s no acid for the soda."
      }
     ]
    },
    {
     "id": "h1u5-l2-x4",
     "after": 3,
     "type": "number",
     "q": "Most cakes work well with baking powder at about **5%** of the flour’s weight. How many grams do you need for **240 g** of flour?",
     "answer": 12,
     "tol": 0.1,
     "unit": "g",
     "why": "240 × 0.05 = 12 g. A teaspoon weighs about 4 g, so that’s about 3 teaspoons.",
     "wrongs": [
      {
       "v": 120,
       "why": "120 g is 50% of the flour. Move the decimal point one place."
      },
      {
       "v": 5,
       "why": "5 g would be right for 100 g of flour, but you have more flour than that."
      },
      {
       "v": 48,
       "why": "You divided 240 by 5. To find 5%, multiply by 0.05."
      }
     ],
     "hint2": "5% means 5 g for every 100 g of flour."
    },
    {
     "id": "h1u5-l2-x5",
     "after": 2,
     "type": "spot",
     "q": "Here’s a note about a sourdough jar. Tap the parts that show a **problem**.",
     "ask": "a problem",
     "parts": [
      {
       "t": "It smells sour, a bit like yogurt.",
       "flag": false,
       "why": "The sour smell comes from the acid that friendly bacteria make."
      },
      " ",
      {
       "t": "There’s a thin layer of liquid on top that smells of alcohol.",
       "flag": false,
       "why": "The sourdough is hungry. Pour the liquid off or stir it in, and then feed the jar."
      },
      " ",
      {
       "t": "There’s a fuzzy pink spot near the edge.",
       "flag": true,
       "why": "A fuzzy, colored spot is mold. Throw everything in the jar away."
      },
      " ",
      {
       "t": "I closed the lid as tightly as I could.",
       "flag": true,
       "why": "The gas has to get out, so only cover the jar loosely."
      },
      " ",
      {
       "t": "It doubled in six hours after I fed it.",
       "flag": false,
       "why": "A sourdough that doubles in six hours is strong, and you can bake with it."
      }
     ]
    },
    {
     "id": "h1u5-l2-x6",
     "after": 3,
     "type": "order",
     "q": "A cake batter with double-acting baking powder goes from bowl to plate. Put the events in order.",
     "items": [
      {
       "t": "Milk wets the powder, and a little gas forms",
       "why": "About 15% of the gas forms in the bowl, when the powder gets wet."
      },
      {
       "t": "The batter warms up to about 40 °C in the oven",
       "why": "At about 40 °C, the second acid in the powder starts to work."
      },
      {
       "t": "A lot of gas makes the bubbles grow",
       "why": "About 85% of the gas forms in the oven, and the bubbles grow."
      },
      {
       "t": "Between 60 and 75 °C the walls of the bubbles set",
       "why": "The starch and the egg turn firm, so the walls can’t stretch anymore."
      },
      {
       "t": "Any late gas leaves through the holes",
       "why": "The walls are already firm, so the cake can’t grow anymore."
      }
     ]
    },
    {
     "id": "h1u5-l2-x7",
     "after": 5,
     "type": "explain",
     "q": "A friend in a rented room has one gas burner and says, “Then I can’t make bread.” What do you answer? Suggest one bread and how to cook it.",
     "model": "You can! Most people in history made bread without an oven. Try chapati: only flour, water and salt. Mix it, rest it for half an hour, roll it thin and cook it on a hot, dry pan. If the pan is hot enough, it puffs up with steam. If you have a pot with a lid, you can also steam yeast buns, like mantou.",
     "points": [
      "Says that an oven isn’t necessary",
      "Names one real bread",
      "Says how it’s cooked",
      "Says what makes it rise or puff"
     ],
     "size": "3–5 sentences"
    }
   ],
   "apply": {
    "intro": "Watch gas being made. Both tasks are almost free.",
    "tasks": [
     {
      "t": "The balloon test",
      "how": [
       "Put 1 teaspoon of yeast, 1 teaspoon of sugar and 100 ml of barely warm water in a small bottle.",
       "Pull a balloon or a thin plastic bag over the neck, and fix it with a rubber band.",
       "Look every 15 minutes for an hour. Try a second bottle with cold water if you like."
      ],
      "write": "After 15 minutes: … After 30 minutes: … After an hour: … The gas is…"
     },
     {
      "t": "Without equipment: a bread map",
      "how": [
       "Ask two people, or search in your own memory, for a bread that you eat at home or saw on a trip.",
       "For each one, find out how it’s cooked and what lifts it."
      ],
      "write": "Bread 1: … cooked in/on… lifted by… Bread 2: … cooked in/on… lifted by…"
     }
    ],
    "proof": "Your notes about the balloon, or two breads with their leavening."
   },
   "read": [
    {
     "book": "ingbaker",
     "where": "Chapters 32, 34 and 35: “Using Yeast”, “Baking Powder” and “Sodium Bicarbonate”"
    }
   ],
   "sources": [
    {
     "t": "Understanding Ingredients for the Canadian Baker: Using Yeast",
     "url": "https://opentextbc.ca/ingredients/chapter/using-yeast/"
    },
    {
     "t": "Understanding Ingredients for the Canadian Baker: Baking Powder",
     "url": "https://opentextbc.ca/ingredients/chapter/baking-powder/"
    },
    {
     "t": "Understanding Ingredients for the Canadian Baker: Sodium Bicarbonate",
     "url": "https://opentextbc.ca/ingredients/chapter/sodium-bicarbonate/"
    },
    {
     "t": "Colorado State University Extension: Sourdough Starter Best Practices (reviewed October 2025)",
     "url": "https://extension.colostate.edu/resource/sourdough-starter-best-practices/"
    },
    {
     "t": "UNESCO: Flatbread making and sharing culture (inscribed 2016)",
     "url": "https://ich.unesco.org/en/RL/flatbread-making-and-sharing-culture-lavash-katyrma-jupka-yufka-01181"
    },
    {
     "t": "UNESCO: Traditional knowledge and practices for the making and consumption of cassava bread",
     "url": "https://ich.unesco.org/en/RL/traditional-knowledge-and-practices-for-the-making-and-consumption-of-cassava-bread-02118"
    },
    {
     "t": "TASTE: Mantou, plain Chinese steamed buns",
     "url": "https://tastecooking.com/recipes/mantou-plain-chinese-steamed-buns/"
    }
   ]
  },
  {
   "id": "h1u5-l3",
   "title": "Fat, sugar and eggs: structure, tenderness and browning",
   "minutes": 60,
   "goals": [
    "Say what fat, sugar and eggs each do in a cake",
    "Cream butter and sugar until they hold air",
    "Bake a simple sponge from one easy ratio",
    "Predict what happens when you change an ingredient"
   ],
   "hook": {
    "q": "A baker makes a cake with half of the sugar, and changes nothing else. Apart from the taste, what else changes?",
    "options": [
     "Nothing, because sugar only makes things sweet",
     "The cake is paler, drier and firmer",
     "The cake is darker and softer"
    ],
    "answer": 1,
    "reveal": "**It’s paler, drier and firmer.** Sugar holds on to water, softens the crumb and helps the top turn brown. Sweetness is only the job that we notice. So you can often take out a little sugar, but half of it changes the whole cake."
   },
   "learn": [
    {
     "h": "The smell at minute eighteen",
     "body": [
      {
       "lead": "For a while, nothing happens. Then, at about minute eighteen, the kitchen changes. Something warm and nutty fills the room, and people start to walk in and ask if it’s ready."
      },
      "No bottle in your cupboard contains that smell. It didn’t exist twenty minutes ago. Heat made it, out of sugar, butter, egg and flour.",
      "In this lesson you’ll meet the ingredients one at a time. Then you’ll put them together in a small cake with a recipe that’s so simple that you can keep it in your head."
     ]
    },
    {
     "h": "Fat makes things tender",
     "body": [
      "Fat covers bits of flour like a raincoat. Less water gets in, so less gluten forms, and the strands stay short. That’s where the word **shortening** comes from, and why shortbread is called short.",
      "Fat also keeps a cake moist, carries flavor and helps bread dough stretch.",
      "And solid fat can hold **air**. When you beat soft butter with sugar, the sharp little crystals cut tiny pockets into it. This is called **[[life-creaming|creaming]]**. Those pockets are the starting points for all the bubbles in your cake.",
      {
       "fig": "<svg viewBox=\"0 0 340 251\"><image href=\"../shared/photos/h1/u5-cream1.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"251\"/></svg>",
       "alt": "Yellow lumps of butter with loose sugar around them in a metal bowl, next to the beaters of a mixer.",
       "cap": "Too early. You can still see lumps of butter and loose sugar."
      },
      {
       "fig": "<svg viewBox=\"0 0 340 326\"><image href=\"../shared/photos/h1/u5-cream2.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"326\"/></svg>",
       "alt": "The beaters of a mixer, covered with pale butter and sugar that stick together in soft clumps.",
       "cap": "Better: it holds together, and it’s getting paler. Go on until it looks fluffy and nearly white."
      },
      "Butter works when your finger leaves a dent in it easily, but it isn’t shiny or oily. Too cold, and it won’t hold air. Melted, and the air has nowhere to stay. A wooden spoon does the job too. It just takes longer: about as long as two or three good songs.",
      {
       "tip": "Oil is always liquid, so it can’t be creamed. Oil cakes rise with baking powder or beaten eggs, and they stay soft for days."
      }
     ]
    },
    {
     "h": "Sugar does five jobs",
     "body": [
      {
       "list": [
        "**It sweetens.** You knew that one.",
        "**It keeps things tender.** Sugar takes water that the flour would like to have, so gluten forms more slowly.",
        "**It keeps things moist.** Sugar holds water, and the cake dries out later.",
        "**It helps cookies spread,** because it melts in the heat.",
        "**It browns.**"
       ]
      },
      "Browning is really two different things. In **caramelization**, sugar alone gets so hot that it turns brown and tastes of caramel. In the **[[life-maillard|Maillard reaction]]**, sugars and proteins react together. That one gives bread crust, cookies, roasted coffee and fried onions their deep flavor.",
      "Both need a hot, fairly dry surface. That’s why a steamed bun stays white, and why the inside of a loaf never turns brown. It’s wet in there, so it can’t get hotter than about 100 °C.",
      "White and brown sugar can usually replace each other. Brown sugar and honey contain more of the sugars that brown easily, so the result is darker and tastes deeper."
     ]
    },
    {
     "h": "Eggs: they do many jobs at once",
     "body": [
      "An egg is about three quarters water, plus protein, fat and a natural helper called lecithin. That’s why it can do so much at the same time.",
      {
       "table": [
        [
         "Part",
         "What it does in baking"
        ],
        [
         "Egg white",
         "Sets firm at about 70 °C and builds walls. Beaten, it holds a lot of air"
        ],
        [
         "Egg yolk",
         "Brings fat, color and flavor. Its lecithin helps fat and water stay mixed"
        ],
        [
         "Whole egg",
         "Glues, moistens, lifts and browns a little"
        ]
       ]
      },
      "Add eggs one at a time to creamed butter, and beat after each one. If the mixture looks curdled, like cottage cheese, don’t worry. Add a spoon of the flour, and keep going. It comes together again.",
      "**No eggs?** People bake without them for many reasons, such as allergies, faith, price or a vegan kitchen. For one egg in muffins or pancakes, many bakers use 60 g of mashed banana or applesauce. Another way is 1 tablespoon of ground flaxseed with 3 tablespoons of water, left for 5 minutes until it’s thick. These bind and moisten. They don’t hold air as an egg does, so choose recipes with baking powder, not a tall sponge.",
      "If you bake for someone with a food allergy, take it seriously. Eggs, milk, wheat, nuts and sesame can all cause dangerous reactions, even in tiny amounts. Ask first, read every label, and use clean tools.",
      {
       "warn": "**Raw eggs can carry *Salmonella*, and raw flour can carry germs too.** So the bowl and the spoon go in the sink, not in anyone’s mouth. Wash your hands, bowls and table with hot, soapy water. US advice is to cook egg dishes to 71 °C (160 °F). A sponge with a clean skewer is well past that. For recipes that stay raw, it says to use pasteurized eggs."
      },
      "Advice about raw eggs isn’t the same everywhere. In the United Kingdom, the health service says that hen eggs with the red British Lion stamp can be eaten raw or runny. Eggs without that stamp, or the “Laid in Britain” one, should be well cooked. So follow the food agency where you live. Raw flour is raw flour in every country, so nobody tastes the batter."
     ]
    },
    {
     "h": "Builders and softeners",
     "body": [
      "Now you can read almost any cake recipe. Some ingredients build, and others soften.",
      {
       "fig": "<svg viewBox=\"0 0 340 214\"><rect class=\"d-lup\" x=\"10\" y=\"12\" width=\"150\" height=\"140\" rx=\"12\" stroke-width=\"2\"/><rect class=\"d-rose\" x=\"180\" y=\"12\" width=\"150\" height=\"140\" rx=\"12\" stroke-width=\"2\"/><text x=\"85\" y=\"38\" text-anchor=\"middle\" font-weight=\"700\">Builders</text><text x=\"255\" y=\"38\" text-anchor=\"middle\" font-weight=\"700\">Softeners</text><text x=\"85\" y=\"68\" text-anchor=\"middle\">flour</text><text x=\"85\" y=\"94\" text-anchor=\"middle\">egg white</text><text x=\"85\" y=\"120\" text-anchor=\"middle\">heat</text><text x=\"255\" y=\"68\" text-anchor=\"middle\">fat</text><text x=\"255\" y=\"94\" text-anchor=\"middle\">sugar</text><text x=\"255\" y=\"120\" text-anchor=\"middle\">egg yolk</text><path class=\"d-ink\" d=\"M30 172 H310\" fill=\"none\" stroke-width=\"3\"/><path class=\"d-gold\" d=\"M170 174 L156 198 H184 Z\" stroke-width=\"2\"/><text class=\"s\" x=\"74\" y=\"196\" text-anchor=\"middle\">hold it up</text><text class=\"s\" x=\"262\" y=\"196\" text-anchor=\"middle\">keep it tender</text></svg>",
       "alt": "A balance. On the left, the builders: flour, egg white and heat. On the right, the softeners: fat, sugar and egg yolk.",
       "cap": "A good cake is a balance. Too many builders, and it’s dry and tough. Too many softeners, and it falls."
      },
      "The classic British sponge, the **Victoria sponge**, keeps this balance with one simple rule: *the same weight of eggs, butter, sugar and flour.* Two large eggs without their shells weigh about 100 g. So everything else weighs 100 g.",
      {
       "table": [
        [
         "Ingredient",
         "Weight",
         "Without a scale (US measures)"
        ],
        [
         "Eggs",
         "2 large, about 100 g",
         "2 large"
        ],
        [
         "Soft butter",
         "100 g",
         "7 tablespoons"
        ],
        [
         "Sugar",
         "100 g",
         "½ cup"
        ],
        [
         "Plain flour",
         "100 g",
         "A bit more than ¾ cup, spooned"
        ],
        [
         "Baking powder",
         "5 g",
         "1¼ teaspoons"
        ],
        [
         "Milk",
         "1 tablespoon",
         "1 tablespoon"
        ],
        [
         "Salt",
         "1 pinch",
         "1 pinch"
        ]
       ]
      },
      {
       "ol": [
        "Heat the oven to 180 °C (350 °F), or 160 °C with a fan. Butter a round tin, 18 cm (7 in) wide, and put a circle of baking paper in the bottom.",
        "Beat the butter and sugar until pale and fluffy, about 5 minutes.",
        "Beat in the eggs, one at a time.",
        "Mix the flour, baking powder and salt. Fold them in gently with a big spoon. Stop when you can’t see dry flour. Stir in the milk.",
        "Put the batter in the tin, and make the top flat. Bake for 25–30 minutes in the middle of the oven, until it’s golden and the top springs back.",
        "Push a thin wooden stick into the center. If it comes out clean, it’s ready. Cool it in the tin for 10 minutes, and then turn it out."
       ]
      },
      {
       "fig": "<svg viewBox=\"0 0 340 193\"><image href=\"../shared/photos/h1/u5-sponge.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"193\"/></svg>",
       "alt": "Two slices of yellow sponge cake with a line of red jam in the middle, on a white plate.",
       "cap": "Two layers with jam between them: the usual way to serve it. The crumb is even, and the top is golden."
      },
      "No round tin? The batter also makes 7 or 8 cupcakes. They need less time, about 18–20 minutes. Use the same stick test. No oven? Keep this ratio for a day with a friend who has one, and make the pan bread in the next lesson."
     ]
    },
    {
     "h": "Your turn: change one thing",
     "body": [
      "Cover the answers below. What would happen to the sponge?",
      {
       "ol": [
        "You use melted butter.",
        "You add 50 g more flour.",
        "You leave out the sugar.",
        "You use three eggs and change nothing else."
       ]
      },
      {
       "h": "Check Your turn"
      },
      {
       "table": [
        [
         "Change",
         "What you’d probably get"
        ],
        [
         "Melted butter",
         "A flatter, denser cake, because no air was creamed in"
        ],
        [
         "50 g more flour",
         "A dry, firm cake: too many builders"
        ],
        [
         "No sugar",
         "A pale, dry, bready cake with a tight crumb"
        ],
        [
         "Three eggs",
         "A rubbery, slightly eggy cake. For three eggs, use 150 g of everything"
        ]
       ]
      },
      "Did you get two or more? Then you aren’t following recipes anymore. You’re starting to understand them."
     ]
    },
    {
     "h": "Quick fixes to remember",
     "body": [
      {
       "h": "Common mistakes"
      },
      {
       "table": [
        [
         "What happens",
         "Why",
         "Try this"
        ],
        [
         "The butter won’t get fluffy",
         "It’s too cold",
         "Cut it into cubes, and wait for 20 minutes"
        ],
        [
         "The mixture looks curdled after the eggs",
         "The eggs were cold, or went in too fast",
         "Add a spoon of flour, and beat"
        ],
        [
         "The top is dark and the middle is raw",
         "The oven is too hot, or the tin too small",
         "Lower the heat by 10–20 °C, and cover the top loosely"
        ],
        [
         "The cake is tough",
         "The flour was beaten in",
         "Fold gently, and stop early"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**Shortbread** is mostly flour and butter, with no egg. It crumbles because almost no gluten forms.",
        "**Brioche and challah** are breads with egg. They’re softer and browner than a plain loaf.",
        "**Meringue** is only egg white and sugar: one builder and one softener."
       ]
      },
      {
       "key": "Flour and egg white build. Fat, sugar and yolk soften. For a simple sponge, weigh the eggs, and match the weight."
      },
      {
       "h": "Photo credits"
      },
      {
       "list": [
        "**Creaming butter, two photos:** [Creaming butter - step 2](https://commons.wikimedia.org/wiki/File:Creaming_butter_-_step_2.JPG) · [Creaming butter - step 3](https://commons.wikimedia.org/wiki/File:Creaming_butter_-_step_3.JPG) by pfctdayelise, [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/). Second photo cropped.",
        "**Slices of sponge:** [Victoria Sponge Cake](https://commons.wikimedia.org/wiki/File:Victoria_Sponge_Cake.jpg) by Victoria Spongebob, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Cropped."
       ]
      },
      "All photos come from Wikimedia Commons and were made smaller. The changed versions of pfctdayelise’s photos have the same license, CC BY-SA 2.5. The changed version of Victoria Spongebob’s photo has the same license, CC BY-SA 4.0.",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "life-creaming",
        "life-crumb",
        "life-baking-powder"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "h1u5-l3-x1",
     "after": 4,
     "type": "sort",
     "q": "Is it mainly a **builder** or a **softener** in a cake?",
     "buckets": [
      "Builder",
      "Softener"
     ],
     "items": [
      {
       "t": "Flour",
       "b": 0,
       "why": "The starch and the proteins in flour make the walls of the cake."
      },
      {
       "t": "Butter",
       "b": 1,
       "why": "Butter keeps the gluten short and the crumb tender."
      },
      {
       "t": "Egg white",
       "b": 0,
       "why": "Egg white turns firm in the heat, so it helps to build the cake."
      },
      {
       "t": "Sugar",
       "b": 1,
       "why": "Sugar holds water and slows down the gluten."
      },
      {
       "t": "Egg yolk",
       "b": 1,
       "why": "The fat in the yolk makes the crumb tender."
      }
     ]
    },
    {
     "id": "h1u5-l3-x2",
     "after": 4,
     "type": "number",
     "q": "You have **3 eggs**. Without shells, they weigh 156 g. How much butter do you need for a Victoria sponge?",
     "answer": 156,
     "tol": 6,
     "unit": "g",
     "why": "You need the same weight of butter as eggs, so take about 156 g. Anything close to that works well.",
     "wrongs": [
      {
       "v": 100,
       "why": "100 g is right for two eggs, but you have three."
      },
      {
       "v": 52,
       "why": "52 g is the weight of one egg."
      },
      {
       "v": 468,
       "why": "You multiplied by 3 again, but 156 g is already the weight of all three eggs."
      }
     ],
     "hint2": "Weigh the eggs, and match the weight."
    },
    {
     "id": "h1u5-l3-x3",
     "after": 1,
     "type": "mcq",
     "q": "A recipe says “cream the butter and sugar until fluffy.” What is this step for?",
     "options": [
      {
       "t": "To melt the sugar, so that the cake is sweeter",
       "why": "The sugar doesn’t melt in this step, and the cake doesn’t get sweeter."
      },
      {
       "t": "To trap tiny pockets of air",
       "ok": true,
       "why": "You beat air into the butter. Later, baking powder and heat make the air pockets bigger."
      },
      {
       "t": "To build gluten, so that the cake can stand",
       "why": "There’s no flour in the bowl yet, so no gluten can form."
      },
      {
       "t": "To warm the butter for the oven",
       "why": "The oven can warm the butter without your help."
      }
     ]
    },
    {
     "id": "h1u5-l3-x4",
     "after": 2,
     "type": "match",
     "q": "Match what you see with the reason.",
     "pairs": [
      [
       "A steamed bun stays white",
       "The surface is wet and never gets much hotter than 100 °C",
       "Food only browns in dry heat, and a steamed bun stays wet."
      ],
      [
       "A loaf gets a brown, tasty crust",
       "Sugars and proteins react on the hot surface",
       "This is called the Maillard reaction."
      ],
      [
       "A pan of plain sugar turns amber",
       "Sugar alone breaks down in strong heat",
       "This is called caramelization."
      ],
      [
       "Cookies with honey get dark quickly",
       "Honey has sugars that brown easily",
       "The sugars in honey brown easily, so watch these cookies near the end."
      ]
     ]
    },
    {
     "id": "h1u5-l3-x5",
     "after": 4,
     "type": "order",
     "q": "You’re making a sponge cake. Put the steps in order.",
     "items": [
      {
       "t": "Beat butter and sugar until pale",
       "why": "You start with butter and sugar, because this step brings in the air."
      },
      {
       "t": "Beat in the eggs, one at a time",
       "why": "Add the eggs slowly, so that the mixture stays smooth."
      },
      {
       "t": "Fold in flour and baking powder",
       "why": "Fold gently, because now there’s flour in the bowl and gluten can form."
      },
      {
       "t": "Bake in the middle of the oven",
       "why": "Bake the cake soon after you mix it, while the powder still makes gas."
      },
      {
       "t": "Test the center with a thin stick",
       "why": "If the stick comes out clean, the cake is ready."
      }
     ]
    },
    {
     "id": "h1u5-l3-x6",
     "after": 3,
     "type": "spot",
     "q": "Someone shares notes about a birthday cake. Tap the parts that go against egg and flour **safety** advice.",
     "ask": "against safety advice",
     "parts": [
      {
       "t": "I took the eggs out early, so that they weren’t ice-cold.",
       "flag": false,
       "why": "It’s normal to leave eggs on the counter for a short time before you bake."
      },
      " ",
      {
       "t": "My nephew licked the batter from the spoon.",
       "flag": true,
       "why": "The batter has raw egg and raw flour in it, so nobody should lick it."
      },
      " ",
      {
       "t": "I baked it until the stick came out clean.",
       "flag": false,
       "why": "A clean stick shows that the middle is cooked."
      },
      " ",
      {
       "t": "With egg still on my hands, I cut the fruit for the plate.",
       "flag": true,
       "why": "Nobody will cook the fruit, so germs from the raw egg stay on it. Wash your hands before you cut it."
      },
      " ",
      {
       "t": "I washed the bowl with hot, soapy water.",
       "flag": false,
       "why": "Hot, soapy water is the right way to clean the bowl."
      }
     ]
    },
    {
     "id": "h1u5-l3-x7",
     "after": 5,
     "type": "explain",
     "q": "A friend replaced the butter in your sponge recipe with the same amount of oil and says, “It didn’t get fluffy when I beat it.” Explain why, and suggest what to do next time.",
     "model": "Oil is liquid, so it can’t hold little pockets of air as soft butter does. You could beat it for an hour, and it would still be oil. Next time, beat the eggs and the sugar until they’re pale and thick, and then add the oil slowly. The eggs hold the air. Or choose a recipe that was written for oil. Your cake is still good to eat, by the way. Did you try it with jam?",
     "points": [
      "Says that liquid fat can’t hold air",
      "Doesn’t blame the friend",
      "Gives one practical idea, such as beating eggs with sugar"
     ],
     "size": "3–5 sentences"
    }
   ],
   "apply": {
    "intro": "Make something small, or do the thinking version with no oven at all.",
    "tasks": [
     {
      "t": "Bake the sponge",
      "how": [
       "Weigh two eggs without their shells. Write the weight at the top of a page, and write the other amounts under it.",
       "Bake it, and note the time when you first smelled it and the time when the stick came out clean.",
       "Cut a slice, and look at the crumb. Is it even? Are there big holes?"
      ],
      "write": "My eggs weighed … g. I smelled it after … minutes. It was ready after … minutes. The crumb is…"
     },
     {
      "t": "No oven: read a cake",
      "how": [
       "Find any cake recipe, or the list of ingredients on a packet.",
       "Mark each ingredient: builder, softener or lift.",
       "Guess how the cake feels: light, rich, chewy or crumbly."
      ],
      "write": "Builders: … Softeners: … Lift: … I think that it feels…"
     }
    ],
    "proof": "Your notes about the sponge, or a marked recipe with your guess."
   },
   "read": [
    {
     "book": "ingbaker",
     "where": "Chapters 17, 28 and 43: “The Application of Sugar”, “Functions of Fat in Baking” and “The Function of Eggs”"
    }
   ],
   "sources": [
    {
     "t": "Understanding Ingredients for the Canadian Baker: Functions of Fat in Baking",
     "url": "https://opentextbc.ca/ingredients/chapter/functions-of-fat-in-baking/"
    },
    {
     "t": "Understanding Ingredients for the Canadian Baker: The Application of Sugar",
     "url": "https://opentextbc.ca/ingredients/chapter/the-application-of-sugar/"
    },
    {
     "t": "Understanding Ingredients for the Canadian Baker: The Function of Eggs",
     "url": "https://opentextbc.ca/ingredients/chapter/the-function-of-eggs/"
    },
    {
     "t": "US Food and Drug Administration: What You Need to Know About Egg Safety",
     "url": "https://www.fda.gov/food/buy-store-serve-safe-food/what-you-need-know-about-egg-safety"
    },
    {
     "t": "NHS (United Kingdom): Foods to avoid in pregnancy, section on eggs (reviewed June 15, 2026)",
     "url": "https://www.nhs.uk/pregnancy/keeping-well/foods-to-avoid/"
    },
    {
     "t": "University of Illinois Extension: Egg substitutes when baking (February 10, 2023)",
     "url": "https://extension.illinois.edu/blogs/live-well-eat-well/2023-02-10-egg-substitutes-when-baking"
    },
    {
     "t": "Tesco: Light-as-air Victoria sponge",
     "url": "https://www.tesco.com/recipes/en-GB/recipe/light-as-air-victoria-sponge/cooking"
    }
   ]
  },
  {
   "id": "h1u5-l4",
   "title": "Grams or cups? Measuring, and reading a baking recipe",
   "minutes": 65,
   "goals": [
    "Weigh ingredients, and convert cups to grams with care",
    "Read a bread recipe as percentages of the flour",
    "Make a recipe bigger or smaller without mistakes",
    "Bake one simple bread in a pan, a steamer or an oven"
   ],
   "hook": {
    "q": "Two people measure one cup of flour. One spoons it in lightly. The other pushes the cup into the bag. How different can the two cups be?",
    "options": [
     "Almost the same: a cup is a cup",
     "About 5 g apart",
     "Up to about 40 g apart"
    ],
    "answer": 2,
    "reveal": "**Up to about 40 g.** A loose cup weighs about 120 g, and a packed one can reach 160 g. That’s a third more flour. So if your bread was ever hard and your friend’s was soft, with the very same recipe, the cup may have done it."
   },
   "learn": [
    {
     "h": "The cup that lied",
     "body": [
      {
       "lead": "Imagine that you and a friend bake the same bread on the same evening. The recipe says 2 cups of flour and 160 g of water."
      },
      "You spoon your flour into the cup, and you get 240 g. Your friend scoops, and gets 320 g. Your dough is soft and lively. Your friend’s dough is a small, dry rock.",
      {
       "fig": "<svg viewBox=\"0 0 340 214\"><path class=\"d-panel\" d=\"M40 40 H140 L128 140 H52 Z\" stroke-width=\"2.5\"/><path class=\"d-panel\" d=\"M200 40 H300 L288 140 H212 Z\" stroke-width=\"2.5\"/><path class=\"d-lup\" d=\"M42 46 H138 L127 138 H53 Z\" stroke-width=\"1\"/><path class=\"d-gold\" d=\"M202 46 H298 L287 138 H213 Z\" stroke-width=\"1\"/><g class=\"d-inkf\"><circle cx=\"62\" cy=\"64\" r=\"2\"/><circle cx=\"92\" cy=\"60\" r=\"2\"/><circle cx=\"120\" cy=\"68\" r=\"2\"/><circle cx=\"72\" cy=\"122\" r=\"2\"/><circle cx=\"106\" cy=\"124\" r=\"2\"/></g><g class=\"d-inkf\"><circle cx=\"216\" cy=\"58\" r=\"2\"/><circle cx=\"230\" cy=\"62\" r=\"2\"/><circle cx=\"246\" cy=\"57\" r=\"2\"/><circle cx=\"262\" cy=\"62\" r=\"2\"/><circle cx=\"278\" cy=\"58\" r=\"2\"/><circle cx=\"222\" cy=\"72\" r=\"2\"/><circle cx=\"240\" cy=\"74\" r=\"2\"/><circle cx=\"258\" cy=\"73\" r=\"2\"/><circle cx=\"276\" cy=\"72\" r=\"2\"/><circle cx=\"222\" cy=\"118\" r=\"2\"/><circle cx=\"238\" cy=\"124\" r=\"2\"/><circle cx=\"254\" cy=\"118\" r=\"2\"/><circle cx=\"270\" cy=\"124\" r=\"2\"/><circle cx=\"280\" cy=\"114\" r=\"2\"/></g><text x=\"90\" y=\"98\" text-anchor=\"middle\" font-weight=\"700\">120 g</text><text x=\"250\" y=\"98\" text-anchor=\"middle\" font-weight=\"700\">160 g</text><text x=\"90\" y=\"24\" text-anchor=\"middle\">1 cup</text><text x=\"250\" y=\"24\" text-anchor=\"middle\">1 cup</text><text class=\"s\" x=\"90\" y=\"164\" text-anchor=\"middle\">fluffed, spooned,</text><text class=\"s\" x=\"90\" y=\"182\" text-anchor=\"middle\">leveled</text><text class=\"s\" x=\"250\" y=\"164\" text-anchor=\"middle\">scooped and</text><text class=\"s\" x=\"250\" y=\"182\" text-anchor=\"middle\">packed down</text><text class=\"s\" x=\"170\" y=\"206\" text-anchor=\"middle\">Same cup, one third more flour</text></svg>",
       "alt": "Two cups of the same size. The left one holds 120 grams of loose flour. The right one holds 160 grams of packed flour.",
       "cap": "Flour is full of air. How much air depends on your hand."
      },
      {
       "table": [
        [
         "",
         "Your dough",
         "Your friend’s dough"
        ],
        [
         "Flour",
         "240 g",
         "320 g"
        ],
        [
         "Water",
         "160 g",
         "160 g"
        ],
        [
         "Hydration",
         "160 ÷ 240 = 67%",
         "160 ÷ 320 = 50%"
        ]
       ]
      },
      "Nobody made a mistake. The recipe left a gap, and two people filled it in two ways. A scale closes the gap."
     ]
    },
    {
     "h": "Using a scale",
     "body": [
      "A simple digital scale is the most useful baking tool that you can buy. Look for one that shows single grams. The best button on it is **[[life-tare|tare]]**, or “zero”.",
      {
       "ol": [
        "Put the empty bowl on the scale, and press tare. It shows 0.",
        "Add flour slowly until it shows the right number.",
        "Press tare again. Now add the water.",
        "Go on like this, all in one bowl. There’s almost nothing to wash."
       ]
      },
      "For flour, a few grams more or less change nothing. For yeast, salt and baking powder, small amounts matter, and many kitchen scales aren’t exact below about 5 g. Use a **level** teaspoon for those: fill it, and scrape the top flat with a knife.",
      {
       "h": "If you only have cups"
      },
      {
       "ol": [
        "Stir the flour in the bag with a spoon, to let some air in.",
        "Spoon it into the cup until it’s too full. Don’t shake or press.",
        "Scrape the top flat with the back of a knife."
       ]
      },
      {
       "video": [
        {
         "t": "How to measure flour, by weight or by cup",
         "by": "King Arthur Baking Company",
         "url": "https://www.youtube.com/watch?v=45CeJ7c1LL4"
        }
       ],
       "note": "A short demonstration of the same three steps."
      }
     ]
    },
    {
     "h": "From cups to grams",
     "body": [
      {
       "table": [
        [
         "Ingredient",
         "1 US cup, about",
         "How sure is it?"
        ],
        [
         "Plain flour",
         "120 g if spooned, up to 160 g if packed",
         "Not very: it depends on your hand"
        ],
        [
         "White sugar",
         "200 g",
         "Good: sugar doesn’t press down much"
        ],
        [
         "Brown sugar",
         "213 g, pressed down",
         "Fair: recipes expect you to press it"
        ],
        [
         "Butter",
         "227 g",
         "Very good"
        ],
        [
         "Water or milk",
         "About 230–240 g",
         "Very good"
        ]
       ]
      },
      "For the small spoons, 1 level teaspoon is about 3 g of instant yeast, 4 g of baking powder, or 6 g of fine salt or baking soda.",
      "Cups themselves differ too. A US cup holds about 240 ml. An Australian cup holds 250 ml, and some countries use other sizes. So check where a recipe comes from. If it gives grams as well, always follow the grams.",
      {
       "tip": "Milliliters and grams are the same for water. 200 ml of water weighs 200 g. That’s not true for flour, oil or honey."
      }
     ]
    },
    {
     "h": "Baker’s percentages",
     "body": [
      "Professional bakers write recipes in a clever way. The flour is always **100%**. Everything else is compared with the flour. This is called the **[[life-bakers-percentage|baker’s percentage]]**.",
      {
       "ex": "Weight of the ingredient ÷ weight of the flour × 100"
      },
      "Here’s a simple everyday bread:",
      {
       "table": [
        [
         "Ingredient",
         "Weight",
         "Baker’s percentage"
        ],
        [
         "Bread flour or plain flour",
         "300 g",
         "100%"
        ],
        [
         "Water, barely warm",
         "200 g",
         "67%"
        ],
        [
         "Fine salt",
         "6 g (1 level teaspoon)",
         "2%"
        ],
        [
         "Instant yeast (also called fast-action)",
         "3 g (1 level teaspoon)",
         "1%"
        ]
       ]
      },
      "The total is more than 100%, and that’s correct. It’s a comparison with the flour, not parts of one whole.",
      "Now you can judge a bread recipe before you touch the flour. Many simple breads have about 60–70% water, about 2% salt and about 1% instant yeast. Does a recipe ask for 6% salt? Somebody mistyped it.",
      {
       "h": "Your turn"
      },
      "A ciabatta recipe has 400 g of flour, 292 g of water and 7 g of salt. Work out the three percentages. Is this dough firmer or wetter than the bread above?",
      {
       "h": "Check Your turn"
      },
      "Flour is 100%. Water: 292 ÷ 400 = 0.73, so 73%. Salt: 7 ÷ 400 = 0.0175, so about 1.8%. It’s wetter. That’s why ciabatta spreads into a flat “slipper” and has big holes."
     ]
    },
    {
     "h": "Bigger, smaller: scaling",
     "body": [
      "To change the size, find one number, the **[[life-scaling-factor|scaling factor]]**. Then multiply every ingredient by it.",
      {
       "ex": "Scaling factor = new flour ÷ old flour. For example, you have 450 g of flour, and the recipe uses 300 g: 450 ÷ 300 = 1.5."
      },
      {
       "table": [
        [
         "Ingredient",
         "Recipe",
         "× 1.5"
        ],
        [
         "Flour",
         "300 g",
         "450 g"
        ],
        [
         "Water",
         "200 g",
         "300 g"
        ],
        [
         "Salt",
         "6 g",
         "9 g"
        ],
        [
         "Yeast",
         "3 g",
         "4.5 g"
        ]
       ]
      },
      "Every line gets the same number. The classic mistake is to double four ingredients and forget the fifth. Tick them off with a pencil.",
      "Three things **don’t** simply follow the factor. A bigger loaf needs more **time** in the oven, but not twice as much. The **temperature** stays the same, or goes a little lower for a big loaf. And what a **pan** can hold depends on its area: a 23 cm round tin holds about 1.6 times as much batter as an 18 cm tin at the same depth, because (23 ÷ 18)² = 1.63.",
      {
       "h": "Let a spreadsheet do it"
      },
      "Put the grams in column B and the scaling factor in one cell, for example `E2`. Then write `=B2*$E$2`, and copy it down. The dollar signs hold that one cell in place. You can practice exactly this move in the Formula Lab. The lab uses a tax rate in the locked cell, and you’ll use a scaling factor.",
      {
       "lab": "fl-abs",
       "t": "Formula Lab: one locked number for every row"
      },
      "Percentages work the same way. Each weight is divided by one locked cell. In the lab it’s the total, and in a bread recipe it’s the flour.",
      {
       "lab": "fl-share",
       "t": "Formula Lab: divide every row by one locked cell"
      }
     ]
    },
    {
     "h": "One dough, three ways to cook it",
     "body": [
      "Read a recipe twice before you start: once for the ingredients, and once for the times. Look for waiting times, and for words such as “soft butter” or “overnight”.",
      "Here’s the dough from the table. You need 5 minutes to mix, about 6 to knead, and then patience.",
      {
       "ol": [
        "Mix the flour, salt and yeast. Add the water, and stir until there’s no dry flour. **For steamed buns, use only 160 g of water**, because a firmer dough keeps its shape.",
        "Knead for about 6 minutes, until it’s smooth and bouncy.",
        "Cover the bowl. Let it rise until doubled, about 1–2 hours at room temperature. If your kitchen is so cool that it needs longer, let it rise in the refrigerator for 8–12 hours instead.",
        "Press the gas out gently. Now choose how to cook it."
       ]
      },
      {
       "video": [
        {
         "t": "A simple yeast loaf from start to finish",
         "by": "King Arthur Baking Company",
         "url": "https://www.youtube.com/watch?v=EIeK4a20RL8"
        }
       ],
       "note": "Its recipe makes two loaves and is a little different, but the hand movements are the same."
      },
      {
       "table": [
        [
         "",
         "Shape",
         "Cook"
        ],
        [
         "**Pan**",
         "6 balls. Rest for 10 minutes, and then roll them 3–4 mm thick",
         "Very hot, dry pan on medium-high heat, 2–3 minutes a side, until there are brown spots"
        ],
        [
         "**Steamer**",
         "8 smooth balls on small squares of baking paper, with space between them. Rise for about 30 minutes, until they’re a little bigger, but not doubled",
         "Over boiling water, lid on, 10–12 minutes"
        ],
        [
         "**Oven**",
         "Pat it flat, fold it in three like a letter, and roll it into a log on a tray. Rise for about 45 minutes, until puffy. Cut the top three times",
         "Heat the oven first, to 230 °C (450 °F). Bake for 20–25 minutes, until golden brown"
        ]
       ]
      },
      "**Is it done?** Tear open one flat round or one bun. There should be no wet, sticky line inside. A loaf should be golden, and it sounds hollow when you knock on its bottom. If you have a food thermometer, the middle of a loaf should reach at least 88 °C (190 °F).",
      "Let a loaf cool for at least half an hour before you cut it. This is the hardest step in the recipe. Keep it wrapped at room temperature for two days, or slice it and freeze it.",
      {
       "warn": "Steam burns quickly. Lift the lid away from you, so that the steam goes out on the far side. And no tasting the dough: flour is raw until it’s cooked."
      }
     ]
    },
    {
     "h": "Small details in recipes",
     "body": [
      {
       "table": [
        [
         "The recipe says",
         "It means"
        ],
        [
         "1 cup flour, sifted",
         "Measure first, then sift"
        ],
        [
         "1 cup sifted flour",
         "Sift first, then measure. That’s less flour"
        ],
        [
         "Fold in",
         "Turn the mixture over gently with a big spoon, to keep the air"
        ],
        [
         "Room temperature",
         "Soft butter and eggs that aren’t cold, about 20 °C"
        ],
        [
         "Fan 160 °C / 180 °C",
         "A fan oven heats more strongly, so it’s set about 20 °C lower"
        ]
       ]
      },
      {
       "h": "Common mistakes"
      },
      {
       "table": [
        [
         "What happens",
         "Why",
         "Try this"
        ],
        [
         "You read tbsp for tsp",
         "They look alike",
         "1 tablespoon is 3 teaspoons (4 in Australia). Say it aloud"
        ],
        [
         "You halved the recipe, but not the salt",
         "One line was forgotten",
         "Write the new amounts down before you start"
        ],
        [
         "The scale shows a strange number",
         "It was set to ounces, or not at zero",
         "Check the unit, and press tare"
        ],
        [
         "You added 6% yeast, and it smells of beer",
         "The decimal point moved",
         "Check: 1% of 300 g is 3 g"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**Pizza forums** talk only in percentages. “65% hydration” will never scare you again.",
        "**A packet of bread mix** hides the same numbers. Divide the water by the mix.",
        "**Coffee** has its own version: grams of coffee compared with grams of water."
       ]
      },
      {
       "key": "Weigh the flour, and compare everything with it. To change the size, multiply every line by one number."
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "life-tare",
        "life-bakers-percentage",
        "life-scaling-factor",
        "life-hydration"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "h1u5-l4-x1",
     "after": 3,
     "type": "number",
     "q": "A dough has 500 g of flour and 10 g of salt. What’s the salt in baker’s percent?",
     "answer": 2,
     "tol": 0.05,
     "unit": "%",
     "why": "10 ÷ 500 = 0.02, and that’s 2%.",
     "wrongs": [
      {
       "v": 50,
       "why": "You divided the flour by the salt. Do it the other way around."
      },
      {
       "v": 0.02,
       "why": "Your division is right. Now multiply by 100 to get a percentage."
      },
      {
       "v": 20,
       "why": "Your decimal point is one place too far to the right."
      }
     ],
     "hint2": "Ingredient ÷ flour × 100."
    },
    {
     "id": "h1u5-l4-x2",
     "after": 4,
     "type": "number",
     "q": "A recipe uses 400 g of flour and 260 g of water. You have only **250 g** of flour. How much water do you need?",
     "answer": 162.5,
     "tol": 3,
     "unit": "g",
     "why": "250 ÷ 400 = 0.625, and 260 × 0.625 = 162.5 g. Rounding to 160 or 165 g is fine.",
     "wrongs": [
      {
       "v": 110,
       "why": "You took away 150 g because you have 150 g less flour. Use the scaling factor and multiply instead."
      },
      {
       "v": 416,
       "why": "You divided 400 by 250. You have less flour than the recipe, so the factor must be smaller than 1."
      },
      {
       "v": 260,
       "why": "260 g is the water for the full recipe. With only 250 g of flour, the dough would be very wet."
      }
     ],
     "hint2": "First find new flour ÷ old flour."
    },
    {
     "id": "h1u5-l4-x3",
     "after": 0,
     "type": "mcq",
     "q": "A recipe has only cups. It says “2 cups flour”, and your last loaf from it was hard and dry. What’s the best next step?",
     "options": [
      {
       "t": "Use 2½ cups, to make the loaf bigger",
       "why": "Your bread was already dry, and more flour makes it even drier."
      },
      {
       "t": "Weigh about 240 g of flour, and see how the dough feels",
       "ok": true,
       "why": "Two spooned cups weigh about 240 g. You probably packed the flour in your cups last time, so you used more."
      },
      {
       "t": "Bake it at a lower temperature for twice as long",
       "why": "Bread dries out when you bake it slowly for a long time."
      },
      {
       "t": "Leave out the salt, because salt dries the dough",
       "why": "Bread with 2% salt doesn’t get dry because of it, and without salt it would taste flat."
      }
     ]
    },
    {
     "id": "h1u5-l4-x4",
     "after": 4,
     "type": "spot",
     "q": "Someone **doubled** this bread: 300 g flour, 200 g water, 6 g salt, 3 g yeast, baked at 230 °C for 22 minutes. Tap the mistakes in the new version.",
     "ask": "a mistake",
     "parts": [
      {
       "t": "600 g flour",
       "flag": false,
       "why": "300 × 2 = 600, so the flour is right."
      },
      ", ",
      {
       "t": "400 g water",
       "flag": false,
       "why": "200 × 2 = 400, so the water is right."
      },
      ", ",
      {
       "t": "60 g salt",
       "flag": true,
       "why": "6 × 2 = 12, so it should be 12 g. With 60 g, the bread would have 10% salt."
      },
      ", ",
      {
       "t": "6 g yeast",
       "flag": false,
       "why": "3 × 2 = 6, so the yeast is right."
      },
      ", ",
      {
       "t": "baked at 460 °C",
       "flag": true,
       "why": "You never double the temperature. It stays about the same."
      },
      ", ",
      {
       "t": "shaped into two loaves",
       "flag": false,
       "why": "It’s smart to make two loaves of the old size, because the baking time stays the same."
      }
     ]
    },
    {
     "id": "h1u5-l4-x5",
     "after": 5,
     "type": "order",
     "q": "You’re making a simple everyday bread. Put the steps in order.",
     "items": [
      {
       "t": "Mix flour, salt, yeast and water",
       "why": "You mix until you can’t see any dry flour."
      },
      {
       "t": "Knead for about 6 minutes",
       "why": "When you knead the dough, the gluten net gets strong."
      },
      {
       "t": "Let it rise until doubled",
       "why": "The yeast makes gas, and the gas fills the net."
      },
      {
       "t": "Shape it, and let it rise again",
       "why": "You press gas out when you shape the dough. The second rise brings it back."
      },
      {
       "t": "Cook it, and check the inside",
       "why": "The bread is done when you see no wet line inside. A loaf should reach 88 °C."
      },
      {
       "t": "Let a loaf cool before you cut it",
       "why": "The crumb is still getting firm while the loaf cools."
      }
     ]
    },
    {
     "id": "h1u5-l4-x6",
     "after": 2,
     "type": "sort",
     "q": "You convert cups to grams. How much can you trust the number?",
     "buckets": [
      "Quite exact",
      "Only a rough guide"
     ],
     "items": [
      {
       "t": "1 cup of water",
       "b": 0,
       "why": "You can’t pack water, so a cup always holds the same amount."
      },
      {
       "t": "1 cup of flour, scooped from the bag",
       "b": 1,
       "why": "A scooped cup of flour can weigh anything from 120 to 160 g."
      },
      {
       "t": "½ cup of white sugar",
       "b": 0,
       "why": "White sugar doesn’t pack much, so the weight stays about the same."
      },
      {
       "t": "1 cup of butter, cut from a marked block",
       "b": 0,
       "why": "A block of butter is solid and has no air in it."
      },
      {
       "t": "1 cup of flour from a recipe with no country or method",
       "b": 1,
       "why": "You don’t know the size of the cup or how it was filled."
      }
     ]
    },
    {
     "id": "h1u5-l4-x7",
     "after": 3,
     "type": "explain",
     "q": "Your aunt says, “I’ve baked with a glass and a feeling for fifty years. I don’t need a scale.” She wants to give you her bread recipe. How could you turn it into grams, and why is that worth doing?",
     "model": "I’d say that her feeling is the real treasure, and I’d ask to bake with her. Before she adds each glass, I’d put the bowl on a scale and write down the number. We’d do it twice, because her glass won’t be the same each time. Then I’d work out the percentages. That way I can make her bread in my own kitchen, with a different glass, and it will still taste like hers.",
     "points": [
      "Respects her way of baking",
      "Weighs what she really uses",
      "Gives a reason, such as repeating it or sharing it"
     ],
     "size": "3–5 sentences"
    }
   ],
   "apply": {
    "intro": "Choose the bread or the paper version. Both use the same numbers.",
    "tasks": [
     {
      "t": "Bake one dough",
      "how": [
       "Make the dough for 300 g of flour. Use a pan, a steamer or an oven.",
       "Write down when you started, when the dough had doubled, and how warm the room felt.",
       "Tear or cut one piece, and look inside."
      ],
      "write": "I used a… The dough doubled after… The room was… Inside, the bread is… Next time I’ll…"
     },
     {
      "t": "No kitchen: translate a recipe",
      "how": [
       "Find a bread recipe with cups, or ask someone for one.",
       "Change it into grams. Write the flour as 120 g for each spooned cup.",
       "Work out the percentages of water, salt and yeast. Compare them with the everyday bread."
      ],
      "write": "Flour … g = 100%. Water … g = … %. Salt … g = … %. Yeast … g = … %. This dough will feel…"
     }
    ],
    "proof": "Your bread notes, or a recipe in grams with its percentages."
   },
   "sources": [
    {
     "t": "King Arthur Baking: How to measure flour the right way (October 13, 2023)",
     "url": "https://www.kingarthurbaking.com/blog/2023/10/13/how-to-measure-flour"
    },
    {
     "t": "King Arthur Baking: Ingredient Weight Chart",
     "url": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart"
    },
    {
     "t": "King Arthur Baking: Baker’s Percentage",
     "url": "https://www.kingarthurbaking.com/pro/reference/bakers-percentage"
    },
    {
     "t": "King Arthur Baking: The Easiest Loaf of Bread You’ll Ever Bake",
     "url": "https://www.kingarthurbaking.com/recipes/the-easiest-loaf-of-bread-youll-ever-bake-recipe"
    },
    {
     "t": "Foodwatch (Australia): Food measurement and conversions",
     "url": "https://www.foodwatch.com.au/food-measurement-and-conversions/"
    },
    {
     "t": "America’s Test Kitchen: Cast Iron Griddled Flatbreads",
     "url": "https://www.americastestkitchen.com/recipes/9854-cast-iron-griddled-flatbreads"
    },
    {
     "t": "Red House Spice: Mantou, Chinese steamed buns",
     "url": "https://redhousespice.com/mantou-steamed-buns/"
    }
   ]
  },
  {
   "id": "h1u5-l5",
   "title": "Why cakes sink, cookies spread and bread turns dense",
   "minutes": 55,
   "goals": [
    "Look at a baking mishap, and name the most likely causes",
    "Explain a sunk cake, a flat cookie and a dense loaf in one sentence each",
    "Choose one fix, and try it",
    "Rescue what’s already on the table"
   ],
   "hook": {
    "q": "A cake rises beautifully in the oven. Twenty minutes later, it has a crater in the middle. The baker used **twice** as much baking powder, to be safe. Did that help?",
    "options": [
     "Yes, without it the crater would be deeper",
     "No, the extra powder probably caused the crater",
     "It made no difference, because extra powder does nothing"
    ],
    "answer": 1,
    "reveal": "**The extra powder is the main suspect.** Too much gas blows the bubbles up until they join and burst. Then there’s nothing left to hold up the top. In baking, adding more of a helpful thing often makes it worse."
   },
   "learn": [
    {
     "h": "The oven door moment",
     "body": [
      {
       "lead": "You open the oven. The cake should be round and golden. It looks like a bowl."
      },
      "Take a breath, and get a spoon. A sunk cake still tastes like cake. And a mishap is the most useful thing that can come out of an oven, because it left evidence. The shape, the crumb and the color all tell you what happened.",
      "Every rise is a race between **gas**, which pushes up, and **walls**, which set. When they finish together, the result is good. Almost every mishap in this lesson is a race that one side lost."
     ]
    },
    {
     "h": "Why cakes sink",
     "body": [
      {
       "fig": "<svg viewBox=\"0 0 340 250\"><path class=\"d-gold\" d=\"M20 96 V52 Q85 22 150 52 V96 Z\" stroke-width=\"2.5\"/><path class=\"d-gold\" d=\"M190 96 V44 Q222 40 236 66 Q255 88 274 66 Q288 40 320 44 V96 Z\" stroke-width=\"2.5\"/><path class=\"d-gold\" d=\"M20 212 V172 Q50 170 60 156 Q85 118 110 156 Q120 170 150 172 V212 Z\" stroke-width=\"2.5\"/><path class=\"d-gold\" d=\"M190 212 V166 Q255 144 320 166 V212 Z\" stroke-width=\"2.5\"/><path class=\"d-rose\" d=\"M196 210 V196 H314 V210 Z\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M78 138 L86 150 L80 160 L90 172\" fill=\"none\" stroke-width=\"2.5\"/><g class=\"d-panel\" stroke-width=\"1.5\"><circle cx=\"50\" cy=\"70\" r=\"4\"/><circle cx=\"80\" cy=\"60\" r=\"4\"/><circle cx=\"112\" cy=\"72\" r=\"4\"/><circle cx=\"66\" cy=\"84\" r=\"4\"/><circle cx=\"98\" cy=\"84\" r=\"4\"/><circle cx=\"208\" cy=\"64\" r=\"8\"/><circle cx=\"224\" cy=\"82\" r=\"6\"/><circle cx=\"302\" cy=\"64\" r=\"8\"/><circle cx=\"286\" cy=\"82\" r=\"6\"/></g><text x=\"85\" y=\"118\" text-anchor=\"middle\">even, a soft dome</text><text x=\"255\" y=\"118\" text-anchor=\"middle\">sunk in the middle</text><text x=\"85\" y=\"235\" text-anchor=\"middle\">a volcano</text><text x=\"255\" y=\"235\" text-anchor=\"middle\">a wet, heavy line</text></svg>",
       "alt": "Four cakes cut in half. One has an even crumb and a soft dome. One has a crater in the middle and big holes at the sides. One has a cracked peak like a volcano. One has a wet, heavy line along the bottom.",
       "cap": "Cut the cake in half before you decide. The inside gives you the best clues."
      },
      "A cake sinks when the walls are too weak, or not yet set, and the gas has already gone.",
      {
       "table": [
        [
         "Clue",
         "Likely cause",
         "Next time"
        ],
        [
         "Crater, big coarse holes, bitter or soapy taste",
         "Too much baking powder or soda",
         "Weigh it: about 5% of the flour"
        ],
        [
         "Crater, and the center is sticky",
         "It came out too early",
         "Test with a thin stick, right in the middle"
        ],
        [
         "It fell when you opened the door",
         "The center was still liquid",
         "Wait until about three quarters of the time has passed"
        ],
        [
         "Batter ran over the edge, and then it sank",
         "The tin is too small",
         "Fill a tin only about two thirds full"
        ],
        [
         "Flat all over, dense crumb",
         "Old powder, or too little air in the butter",
         "Test the powder, and cream for longer"
        ],
        [
         "A wet, heavy line along the bottom",
         "Too much liquid, or not baked through",
         "Weigh the liquid, and test with a stick"
        ],
        [
         "A cracked volcano, dark at the edge",
         "The oven is too hot",
         "Go 10–20 °C lower"
        ]
       ]
      },
      "Ovens are part of the story too. Many are 10 or 20 degrees away from the number on the dial. A cheap oven thermometer solves more cake mysteries than any new recipe.",
      {
       "tip": "**Rescue:** cut out the crater, and fill it with fruit, yogurt or cream. If the middle is still raw, put the cake back in at once. If it’s cold, cut the cooked edge into cubes for a layered dessert in a glass. Raw batter goes in the trash."
      }
     ]
    },
    {
     "h": "Why cookies spread",
     "body": [
      "A cookie starts as a cold ball and has to become a disk. In the oven the butter melts, and the ball relaxes and flows outward. Then egg and flour set, and the flow stops.",
      {
       "fig": "<svg viewBox=\"0 0 340 266\"><image href=\"../shared/photos/h1/u5-cookieraw.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"266\"/></svg>",
       "alt": "Round balls of chocolate chip cookie dough on a metal tray, with wide gaps between them.",
       "cap": "Before: cold balls of dough, far apart. They need the space."
      },
      {
       "fig": "<svg viewBox=\"0 0 340 232\"><image href=\"../shared/photos/h1/u5-cookiedone.webp\" x=\"0\" y=\"0\" width=\"340\" height=\"232\"/></svg>",
       "alt": "Baked chocolate chip cookies on a metal tray. They are round and flat, with slightly darker edges.",
       "cap": "After: a different batch, baked. They’ve spread, but each one has stopped in time."
      },
      "So a puddle means that the melting won. You can help the other side in four ways.",
      {
       "table": [
        [
         "What made it spread",
         "How to slow it down"
        ],
        [
         "Melted or very soft butter",
         "Use cool, soft butter, and chill the shaped dough for 30 minutes or more"
        ],
        [
         "Too little flour, or a “light” cup",
         "Weigh the flour, or add 1–2 tablespoons"
        ],
        [
         "A lot of sugar",
         "Take away a little, and expect less browning"
        ],
        [
         "A hot tray from the last batch",
         "Let the tray cool completely, or turn it over under cold water"
        ]
       ]
      },
      "What about cookies that **don’t** spread and stay like little rocks? Then you have the opposite problem: too much flour, or dough that’s very cold. Press the balls a bit flatter before you bake them.",
      "Thin and crisp or thick and soft: both are good cookies. Physics only tells you how to get the one you like.",
      {
       "tip": "**Rescue:** did they melt into one big sheet? Cut it into squares while it’s warm. Call them bars. Nobody has to know."
      },
      {
       "tip": "Bake **one** test cookie first. It takes ten minutes, and you can still change the rest of the dough."
      }
     ]
    },
    {
     "h": "Why bread turns dense",
     "body": [
      "A good crumb has holes of many sizes, and it springs back when you press it. A dense loaf is small, heavy and tight. Usually the gas never came, or the net couldn’t hold it.",
      {
       "table": [
        [
         "Clue",
         "Likely cause",
         "Next time"
        ],
        [
         "Tight, dry crumb, and a stiff dough",
         "Too much flour",
         "Weigh the flour. Aim for 60–70% water"
        ],
        [
         "Small loaf, gummy near the bottom",
         "It didn’t rise long enough",
         "Wait until it has doubled, not until the clock rings"
        ],
        [
         "No rise at all",
         "Old yeast, or water that was too hot",
         "Test the yeast with warm water and a pinch of sugar"
        ],
        [
         "The dough tore while you shaped it",
         "Weak gluten",
         "Knead for longer, or rest it. Use the window test"
        ],
        [
         "Wide, flat loaf that smells of beer",
         "It rose for too long, and the net gave up",
         "Bake it earlier, or let it rise somewhere cooler"
        ]
       ]
      },
      "The best tool for the last question is your finger. This is the **poke test**. When the shaped loaf looks puffy, press a floured finger about 1 cm into the side.",
      {
       "list": [
        "**The dent jumps back at once:** wait a little longer.",
        "**The dent stays, or fills in slowly:** bake it now.",
        "**The whole loaf sighs and sinks:** it has waited too long. Press it flat, add olive oil and salt, and bake it as focaccia."
       ]
      },
      {
       "tip": "**Rescue:** dense bread makes excellent toast, breadcrumbs and bread soup. Many countries have a famous dish for old bread, such as *panzanella* in Italy, *fattoush* in Lebanon and Syria, and *migas* in Spain and Portugal."
      }
     ]
    },
    {
     "h": "Your turn: three photos from friends",
     "body": [
      "Three friends send you a message on Sunday evening. Before you read on, choose the most likely cause for each one.",
      {
       "ol": [
        "“My muffins have a flat top, and the middle is a hole. I think I read tablespoon for teaspoon with the baking powder.”",
        "“My cookies are one big cookie. It’s 34 °C in my kitchen, and the butter was nearly liquid.”",
        "“My bread is like a brick. The dough was so sticky that I kept adding flour until it was nice and dry.”"
       ]
      },
      {
       "h": "Check Your turn"
      },
      {
       "list": [
        "**Muffins:** three times too much powder. A tablespoon is three teaspoons.",
        "**Cookies:** the butter started as a liquid. Chill the shaped dough until it’s firm, and bake a few at a time.",
        "**Bread:** too much flour. A slightly sticky dough is a happy dough. Next time, wait for five minutes, and wet your hands."
       ]
      },
      "Look at how each friend already told you the answer. When something goes wrong, ask “What did you do differently this time?” first."
     ]
    },
    {
     "h": "Be a kind detective",
     "body": [
      {
       "h": "Common mistakes"
      },
      {
       "table": [
        [
         "When we search for the cause, we…",
         "Better"
        ],
        [
         "change four things at once",
         "Change one thing. Then you’ll know what worked"
        ],
        [
         "blame ourselves",
         "Blame the evidence: the crumb, the clock, the scale"
        ],
        [
         "trust the clock",
         "Trust the look, the touch and the stick"
        ],
        [
         "throw the recipe away",
         "Write one line on it, and bake it again"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**Your grandmother’s oven** and yours are two different machines. The same cake needs different minutes.",
        "**High mountains:** air pressure is lower, so gas grows faster and cakes sink more easily. Above about 900 m, many cakes need a little less baking powder and a slightly hotter oven.",
        "**Hot, damp summers:** dough rises faster and feels stickier. Use cooler water, and look earlier."
       ]
      },
      {
       "key": "Sunk cake: the gas won too early. Flat cookie: the butter won. Dense bread: the flour won, or the yeast didn’t get enough time."
      },
      {
       "h": "Photo credits"
      },
      {
       "list": [
        "**Balls of cookie dough:** [Cookie sheet with balls of chocolate chip cookie dough ready for baking, March 2008](https://commons.wikimedia.org/wiki/File:Cookie_sheet_with_balls_of_chocolate_chip_cookie_dough_ready_for_baking%2C_March_2008.jpg) by Sarah Fleming, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Cropped.",
        "**Baked cookies:** [Toll House cookies](https://commons.wikimedia.org/wiki/File:Toll_House_cookies.jpg) by Kevin Lawver, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Cropped."
       ]
      },
      "Both photos come from Wikimedia Commons and were made smaller. The changed version of Kevin Lawver’s photo has the same license, CC BY-SA 2.0.",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "life-leavening",
        "life-crumb",
        "life-proofing"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "h1u5-l5-x1",
     "after": 4,
     "type": "match",
     "q": "Match each result with its most likely cause.",
     "pairs": [
      [
       "Cake with a crater, big holes and a bitter taste",
       "Too much baking powder",
       "With so much gas, the bubbles grew until they burst."
      ],
      [
       "Cookies in one flat sheet",
       "The butter was melted before baking",
       "The butter was already liquid, so the dough flowed before the edges could set."
      ],
      [
       "Small loaf with a tight, dry crumb",
       "Too much flour",
       "With so much flour, the dough was too stiff to grow."
      ],
      [
       "Cake with a cracked peak and dark edges",
       "The oven was too hot",
       "The outside set first, and then the middle pushed through the top."
      ]
     ]
    },
    {
     "id": "h1u5-l5-x2",
     "after": 3,
     "type": "mcq",
     "q": "Your loaf looks puffy. You press a floured finger into it. The dent stays and fills in very slowly. What now?",
     "options": [
      {
       "t": "Knead it again for 6 minutes",
       "why": "If you knead the dough now, you press out all the gas that you waited for."
      },
      {
       "t": "Let it rise for one more hour",
       "why": "The dough is ready now. If you wait another hour, it could collapse."
      },
      {
       "t": "Bake it",
       "ok": true,
       "why": "If the dent stays, the dough is ready for the oven."
      },
      {
       "t": "Add more yeast on top",
       "why": "Yeast on the outside of the dough can’t help."
      }
     ]
    },
    {
     "id": "h1u5-l5-x3",
     "after": 2,
     "type": "sort",
     "q": "Your cookies spread too much. Which changes make them spread **less**, and which make them spread **more**?",
     "buckets": [
      "Less",
      "More"
     ],
     "items": [
      {
       "t": "Chill the shaped dough for an hour",
       "b": 0,
       "why": "Cold butter takes longer to melt, so the cookies hold their shape for longer."
      },
      {
       "t": "Melt the butter first",
       "b": 1,
       "why": "With melted butter, the dough is runny from the start."
      },
      {
       "t": "Add two tablespoons of flour",
       "b": 0,
       "why": "More flour helps the dough to hold its shape."
      },
      {
       "t": "Put the dough on a hot tray",
       "b": 1,
       "why": "The bottom of the cookies melts before you’ve even closed the oven."
      },
      {
       "t": "Add extra sugar",
       "b": 1,
       "why": "Sugar melts in the oven and flows, so the cookies spread more."
      }
     ]
    },
    {
     "id": "h1u5-l5-x4",
     "after": 1,
     "type": "number",
     "q": "A cake has **180 g** of flour. A teaspoon of baking powder weighs about 4 g. The baker used 4 **tablespoons** of it. About how many grams was that? (1 tablespoon = 3 teaspoons)",
     "answer": 48,
     "tol": 0.5,
     "unit": "g",
     "why": "4 × 3 = 12 teaspoons, and 12 × 4 g = 48 g. About 5% of 180 g is only 9 g, so that’s more than five times too much.",
     "wrongs": [
      {
       "v": 16,
       "why": "4 teaspoons would weigh 16 g, but the baker used tablespoons."
      },
      {
       "v": 12,
       "why": "12 is the number of teaspoons. Now multiply it by 4 g."
      },
      {
       "v": 9,
       "why": "9 g is the right amount for this cake, but the question asks how much the baker used."
      }
     ],
     "hint2": "First change tablespoons into teaspoons."
    },
    {
     "id": "h1u5-l5-x5",
     "after": 1,
     "type": "spot",
     "q": "Here’s how someone baked a cake. Tap the parts that probably helped it to **sink**.",
     "ask": "helped it to sink",
     "parts": [
      {
       "t": "I weighed the flour and the sugar.",
       "flag": false,
       "why": "It’s good to weigh the ingredients, because then you know the amounts are right."
      },
      " ",
      {
       "t": "I filled the tin right up to the edge.",
       "flag": true,
       "why": "Fill the tin only two thirds full. If the cake is too deep, the center sets too late."
      },
      " ",
      {
       "t": "I put it in a hot oven.",
       "flag": false,
       "why": "It’s right to heat the oven before you put the cake in."
      },
      " ",
      {
       "t": "After ten minutes I opened the door and moved the tin.",
       "flag": true,
       "why": "After ten minutes, the center was still liquid, so the cake could easily fall."
      },
      " ",
      {
       "t": "The top was brown, so I took it out without a test.",
       "flag": true,
       "why": "The top gets brown before the middle is done, so you should test it."
      },
      " ",
      {
       "t": "I let it cool in the tin.",
       "flag": false,
       "why": "It’s fine to leave a cake in the tin for ten minutes."
      }
     ]
    },
    {
     "id": "h1u5-l5-x6",
     "after": 5,
     "type": "order",
     "q": "Your bread was dense, and you don’t know why. Work like a detective, and put the steps in a sensible order.",
     "items": [
      {
       "t": "Cut the loaf, and look at the crumb",
       "why": "A detective collects the evidence first, and here that’s the crumb."
      },
      {
       "t": "Remember what was different this time",
       "why": "You often find the answer when you think about what was different."
      },
      {
       "t": "Compare the amounts with the usual range",
       "why": "The numbers can show you something that you don’t remember."
      },
      {
       "t": "Choose the most likely cause",
       "why": "Choose only one cause, not four."
      },
      {
       "t": "Change that one thing, and bake again",
       "why": "If the bread is better after one change, you know what the problem was."
      }
     ]
    },
    {
     "id": "h1u5-l5-x7",
     "after": 4,
     "type": "explain",
     "q": "A friend writes: “My cake sank again. I’m going to add more baking powder next time.” What do you write back?",
     "model": "Oh no, but I bet that it still tasted good! Don’t add more powder yet, though. Too much of it can make a cake sink, because the bubbles get too big and burst. How much did you use? For most cakes, about 5 g for each 100 g of flour is enough. And was the middle a bit sticky? Then it only needed more time. Next time, change just one thing, and test the middle with a thin stick.",
     "points": [
      "Explains that too much powder can cause sinking",
      "Asks a question or looks for evidence",
      "Suggests one change",
      "Is kind"
     ],
     "size": "4–6 sentences"
    }
   ],
   "apply": {
    "intro": "Collect evidence. Failures are welcome here.",
    "tasks": [
     {
      "t": "The one-cookie test, or the one-bun test",
      "how": [
       "Next time you bake, cook one piece first.",
       "Look at it, and decide: more flour, less flour, colder, hotter, longer?",
       "Change one thing for the rest."
      ],
      "write": "The first piece was… I changed… The rest was…"
     },
     {
      "t": "Without baking: a gallery of mishaps",
      "how": [
       "Think of two baking or cooking mishaps that you’ve seen, at home or on a screen.",
       "For each one, write the clue, the most likely cause and one fix."
      ],
      "write": "Mishap 1: clue… cause… fix… Mishap 2: clue… cause… fix…"
     }
    ],
    "proof": "Notes about one test piece, or two mishaps with a clue, a cause and a fix."
   },
   "read": [
    {
     "book": "ingbaker",
     "where": "Chapter 34, “Baking Powder”, and Chapter 17, “The Application of Sugar”"
    }
   ],
   "sources": [
    {
     "t": "Food Network Kitchen: Why Did My Cake Sink in the Middle? (April 29, 2021)",
     "url": "https://www.foodnetwork.com/recipes/packages/baking-guide/crowd-pleasing-cakes/Why-did-my-cake-sink-in-the-middle"
    },
    {
     "t": "Colorado State University Extension: High Elevation Food Preparation Guide (reviewed October 2025)",
     "url": "https://extension.colostate.edu/resource/high-elevation-food-preparation-guide/"
    },
    {
     "t": "NPR: Cookie-Baking Chemistry (December 3, 2013)",
     "url": "https://www.npr.org/sections/thesalt/2013/12/03/248347009/cookie-baking-chemistry-how-to-engineer-your-perfect-sweet-treat"
    },
    {
     "t": "Quaker: Common yeast bread issues, dense or coarse texture",
     "url": "https://www.quakeroats.com/cooking-and-recipes/baking-101/yeast-breads/common-yeast-bread-issues/dense-coarse-texture"
    },
    {
     "t": "King Arthur Baking: The Easiest Loaf of Bread You’ll Ever Bake",
     "url": "https://www.kingarthurbaking.com/recipes/the-easiest-loaf-of-bread-youll-ever-bake-recipe"
    },
    {
     "t": "Understanding Ingredients for the Canadian Baker: Baking Powder",
     "url": "https://opentextbc.ca/ingredients/chapter/baking-powder/"
    },
    {
     "t": "Understanding Ingredients for the Canadian Baker: The Application of Sugar",
     "url": "https://opentextbc.ca/ingredients/chapter/the-application-of-sugar/"
    }
   ]
  },
  {
   "id": "h1u5-l6",
   "title": "Hands-on: diagnose three baking mishaps and fix the recipe",
   "minutes": 60,
   "goals": [
    "Follow five steps from a clue to a cause",
    "Use percentages to find the number that doesn’t fit",
    "Write a corrected recipe in grams",
    "Make your own one-page baking log"
   ],
   "hook": {
    "q": "A dense loaf, a flat cookie and a sunk cake arrive on your table. You may ask the bakers **one** question first. Which one helps most?",
    "options": [
     "What did it cost?",
     "How much of each thing did you use, and what was different this time?",
     "How long have you been baking?"
    ],
    "answer": 1,
    "reveal": "**Amounts, and what was different.** With the weights, you can check the recipe like a map. The one thing that changed often points straight at the cause. Experience is lovely, but numbers show the mistakes clearly."
   },
   "learn": [
    {
     "h": "Welcome to the clinic",
     "body": [
      {
       "lead": "Imagine a small table at a neighborhood fair with a hand-painted sign: *Baking clinic. Bring your bricks and your puddles.*"
      },
      "Today you run the table. Three people bring you their mishaps, and each one has a page of notes. Your tools are a pencil, a calculator and everything that you know from this unit.",
      "We’ll do the first case together. In the second one, you do half of the work. The third one is all yours."
     ]
    },
    {
     "h": "Five steps and a small card",
     "body": [
      {
       "fig": "<svg viewBox=\"0 0 340 300\"><defs><marker id=\"h1u5l6a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"40\" y=\"8\" width=\"260\" height=\"40\" rx=\"10\" stroke-width=\"2\"/><rect class=\"d-lup\" x=\"40\" y=\"68\" width=\"260\" height=\"40\" rx=\"10\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"40\" y=\"128\" width=\"260\" height=\"40\" rx=\"10\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"40\" y=\"188\" width=\"260\" height=\"40\" rx=\"10\" stroke-width=\"2\"/><rect class=\"d-sage\" x=\"40\" y=\"248\" width=\"260\" height=\"40\" rx=\"10\" stroke-width=\"2\"/><g class=\"d-ink\" fill=\"none\" stroke-width=\"2\"><path d=\"M170 48 V65\" marker-end=\"url(#h1u5l6a)\"/><path d=\"M170 108 V125\" marker-end=\"url(#h1u5l6a)\"/><path d=\"M170 168 V185\" marker-end=\"url(#h1u5l6a)\"/><path d=\"M170 228 V245\" marker-end=\"url(#h1u5l6a)\"/></g><text x=\"170\" y=\"33\" text-anchor=\"middle\">1. Look: what is the clue?</text><text x=\"170\" y=\"93\" text-anchor=\"middle\">2. Turn amounts into percent</text><text x=\"170\" y=\"153\" text-anchor=\"middle\">3. Compare with the usual range</text><text x=\"170\" y=\"213\" text-anchor=\"middle\">4. Read the story: time, heat</text><text x=\"170\" y=\"273\" text-anchor=\"middle\">5. Change one thing, and note it</text></svg>",
       "alt": "Five boxes from top to bottom: look for the clue, turn amounts into percent, compare with the usual range, read the story for time and heat, change one thing and note it.",
       "cap": "The same five steps work for every mishap."
      },
      "For step 3 you need a card with the usual ranges. Everything is compared with the flour.",
      {
       "table": [
        [
         "What",
         "Usual range"
        ],
        [
         "Water in simple bread",
         "about 60–70%"
        ],
        [
         "Salt in bread",
         "about 2%"
        ],
        [
         "Instant yeast in bread",
         "about 1%"
        ],
        [
         "Baking powder in cake",
         "about 5%"
        ],
        [
         "Baking soda in cookies",
         "about 0.4–0.6%"
        ],
        [
         "Butter, sugar and eggs in a simple sponge",
         "about 100% each"
        ]
       ]
      },
      "These are habits, not laws. A ciabatta with 75% water is fine, because its baker wanted that. A number outside the range is only a question: did you mean this?"
     ]
    },
    {
     "h": "Case 1: the cake with a crater",
     "body": [
      {
       "ex": "**The notes:** 200 g flour, 200 g sugar, 200 g butter, 4 eggs (200 g), 20 g baking powder. Baked at 180 °C. “It rose like a balloon, and then it fell. The holes are huge, and it tastes a bit bitter. The recipe said 2½ teaspoons, but I took 5, because I wanted it extra light.”"
      },
      {
       "ol": [
        "**Look.** A crater, big holes, a bitter taste. That sounds like too much gas.",
        "**Percent.** Butter, sugar and eggs are 200 ÷ 200 = 100% each. Baking powder is 20 ÷ 200 = 0.10, so 10%.",
        "**Compare.** The sponge ratio is perfect. The powder is twice the usual 5%.",
        "**Story.** The baker says it: 5 teaspoons in place of 2½. The oven sounds normal.",
        "**Change one thing.** 5% of 200 g is 10 g, and that’s 2½ teaspoons. Everything else stays."
       ]
      },
      {
       "key": "Diagnosis: twice too much baking powder. Fix: 10 g. The recipe was right all along."
      },
      "And today’s cake? Fill the crater with berries. It looks as if you planned it."
     ]
    },
    {
     "h": "Case 2: one enormous cookie",
     "body": [
      {
       "ex": "**The notes:** “I doubled my favorite recipe for a school party. They all ran together!” The original: 240 g flour, 150 g butter, 160 g sugar, 1 egg, ¼ teaspoon baking soda. What went into the bowl: 240 g flour, 300 g butter, 320 g sugar, 2 eggs, ½ teaspoon baking soda. The butter was soft but cool, and the trays were cold."
      },
      {
       "h": "Your turn 1"
      },
      "Do steps 2 and 3. How much butter is there, in percent of the flour, in the original? How much in the bowl? Which line is wrong?",
      {
       "h": "Check Your turn 1"
      },
      {
       "table": [
        [
         "",
         "Original",
         "In the bowl"
        ],
        [
         "Butter",
         "150 ÷ 240 = 63%",
         "300 ÷ 240 = 125%"
        ],
        [
         "Sugar",
         "160 ÷ 240 = 67%",
         "320 ÷ 240 = 133%"
        ],
        [
         "Eggs",
         "1",
         "2"
        ],
        [
         "Flour",
         "100%",
         "should be 480 g"
        ]
       ]
      },
      "Everything was doubled except the flour. The butter was cool, so melting isn’t the first suspect. There was simply not enough flour to hold it all.",
      "**The fix:** 480 g of flour. If the rest of the dough is still in the bowl, it’s easy to save. Two batches need 480 g, and there are 240 g in it. So stir in 240 g more. But this works only before any dough has gone into the oven. After that, you’d have to estimate how much is left."
     ]
    },
    {
     "h": "Case 3: the loaf like a brick",
     "body": [
      {
       "ex": "**The notes:** “My recipe says 500 g flour, 325 g water, 10 g salt and 5 g yeast. My scale was broken, so I used cups. I took 4 cups of flour, straight from the bag, and pushed it down so that it was really full. The dough was hard work! I let it rise for exactly one hour, as the recipe says. My kitchen is about 17 °C in winter. The loaf is tiny and heavy.”"
      },
      {
       "h": "Your turn 2"
      },
      "Go through all five steps. A packed cup of flour can weigh up to 160 g. Then write down: the likely amount of flour, the hydration, a second problem in the story, and your fix.",
      {
       "h": "Check Your turn 2"
      },
      {
       "ol": [
        "**Look.** Tiny, heavy, stiff dough. Too much flour, too little rise, or both.",
        "**Percent.** 4 × 160 g = 640 g of flour. Water: 325 ÷ 640 = 0.51, so about 51%. The recipe wanted 325 ÷ 500 = 65%.",
        "**Compare.** 51% is below the usual 60–70%.",
        "**Story.** One hour at 17 °C is short, because yeast works slowly between 15 and 20 °C.",
        "**Fix.** Weigh 500 g of flour, or spoon it lightly: 500 ÷ 120 is a bit more than 4 cups. And wait until the dough has doubled."
       ]
      },
      "That’s two causes. So what about “change one thing”? Start with the flour, because the number is clearly wrong. And “until doubled” isn’t really a change. It’s what the recipe meant.",
      {
       "h": "What if the dough is still in the bowl?"
      },
      "Then you can save it tonight. For 640 g of flour, 65% water is 640 × 0.65 = 416 g. There are 325 g in it, so 91 g are missing. Knead them in a spoonful at a time. It’s messy, but it works. The salt would be 2% of 640 g, about 13 g, so add 3 g more. You’ll get a bigger loaf than you planned, and nobody has ever complained about that."
     ]
    },
    {
     "h": "Your own baking log",
     "body": [
      "Good bakers don’t have better memories. They have a notebook with butter stains. One line per bake is enough.",
      {
       "table": [
        [
         "Column",
         "Example"
        ],
        [
         "Date and room",
         "December 23, 2026, cool kitchen"
        ],
        [
         "What I made",
         "Pan bread, 300 g flour"
        ],
        [
         "The numbers",
         "67% water, 2% salt, 1% yeast"
        ],
        [
         "What was different",
         "New flour, rose for 2 hours"
        ],
        [
         "Result",
         "Soft, two big bubbles, a little pale"
        ],
        [
         "Next time",
         "Hotter pan"
        ]
       ]
      },
      "The last column is the best one. It’s a message from you to you.",
      {
       "h": "Common mistakes"
      },
      {
       "table": [
        [
         "What happens",
         "Better"
        ],
        [
         "You fix the recipe before you check the amounts",
         "Weigh first. The recipe is often innocent"
        ],
        [
         "You compare grams with grams from another recipe",
         "Compare percentages, because the sizes differ"
        ],
        [
         "You add water or flour until it “looks right”, and don’t note it",
         "Weigh the bowl before and after"
        ],
        [
         "You make a new plan with five changes",
         "Pick one"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**A soup that’s too salty** or a dry pot of rice: look, compare, change one thing.",
        "**A new oven or a new city:** the first bake is a test. Write it down.",
        "**A family recipe** without amounts: bake it once with the cook, and weigh everything."
       ]
      },
      {
       "key": "Clue, percent, range, story, one change. You don’t need to be a born baker. You need a pencil."
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "life-bakers-percentage",
        "life-hydration",
        "life-scaling-factor"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "h1u5-l6-x1",
     "after": 1,
     "type": "order",
     "q": "Put the five steps of the clinic in order.",
     "items": [
      {
       "t": "Look at the result, and find a clue",
       "why": "The crumb tells you where to look for the cause."
      },
      {
       "t": "Turn the amounts into percentages",
       "why": "With percentages, you can compare recipes of any size."
      },
      {
       "t": "Compare them with the usual ranges",
       "why": "If a number is far from the usual range, you’ll notice it now."
      },
      {
       "t": "Read the story for time and temperature",
       "why": "The ingredients aren’t always the cause. It can also be the time or the heat."
      },
      {
       "t": "Change one thing, and write it down",
       "why": "Your next bake will show if you were right."
      }
     ]
    },
    {
     "id": "h1u5-l6-x2",
     "after": 4,
     "type": "number",
     "q": "A dough has 450 g of flour and only 225 g of water. You want **66%** hydration. How many grams of water do you **add**?",
     "answer": 72,
     "tol": 1.5,
     "unit": "g",
     "why": "The dough needs 450 × 0.66 = 297 g of water in total. It already has 225 g, so add 297 − 225 = 72 g.",
     "wrongs": [
      {
       "v": 297,
       "why": "297 g is the total amount of water, but part of it is already in the bowl."
      },
      {
       "v": 148.5,
       "why": "You calculated 66% of 225 g. Calculate 66% of the flour instead."
      },
      {
       "v": 16,
       "why": "66% − 50% = 16% is right, but you need 16% **of 450 g**."
      }
     ],
     "hint2": "First find the total water, and then subtract what’s there."
    },
    {
     "id": "h1u5-l6-x3",
     "after": 1,
     "type": "spot",
     "q": "Here’s a bread recipe from a website, for **500 g of flour**. Tap the amounts that are far outside the usual range.",
     "ask": "outside the usual range",
     "parts": [
      {
       "t": "500 g flour",
       "flag": false,
       "why": "The flour is always the 100%, so this amount is fine."
      },
      ", ",
      {
       "t": "330 g water",
       "flag": false,
       "why": "330 g is 66% of the flour, and that’s normal for a soft dough."
      },
      ", ",
      {
       "t": "50 g salt",
       "flag": true,
       "why": "50 g is 10% of the flour. About 2% is usual, so it should be 10 g. Somebody probably typed a zero too many."
      },
      ", ",
      {
       "t": "5 g instant yeast",
       "flag": false,
       "why": "5 g is 1% of the flour, and that’s the usual amount."
      },
      ", ",
      {
       "t": "baked at 23 °C",
       "flag": true,
       "why": "23 °C is room temperature. The recipe probably should say 230 °C."
      }
     ]
    },
    {
     "id": "h1u5-l6-x4",
     "after": 3,
     "type": "mcq",
     "q": "Someone doubled a cookie recipe, but not the flour. The butter was soft but cool. The cookies ran together. Why isn’t warm butter the first suspect?",
     "options": [
      {
       "t": "Because butter never makes cookies spread",
       "why": "Butter does make cookies spread when it melts too early."
      },
      {
       "t": "Because the butter was cool, and the flour was clearly wrong",
       "ok": true,
       "why": "Check the story and the numbers before you guess. The butter was cool, but the amount of flour was clearly wrong."
      },
      {
       "t": "Because cookies with soda can’t spread",
       "why": "Cookies with soda can spread very well."
      },
      {
       "t": "Because eggs stop all spreading",
       "why": "Eggs help the cookies to set, but they can’t hold twice as much butter."
      }
     ]
    },
    {
     "id": "h1u5-l6-x5",
     "after": 5,
     "type": "match",
     "q": "Match each baker’s note with the best next step.",
     "pairs": [
      [
       "“Crumb tight, 52% water”",
       "Weigh the flour, or add water up to about 65%",
       "52% water is below the usual range, so the dough was probably too dry."
      ],
      [
       "“Crater, 11% baking powder”",
       "Use only about half as much",
       "A cake needs baking powder of about 5% of the flour’s weight. 11% is about twice as much, so there was too much gas."
      ],
      [
       "“Small loaf, 66% water, one hour at 16 °C”",
       "Wait until it has doubled",
       "The recipe is fine, but the room is cold, so the dough needs more time."
      ],
      [
       "“Center raw, edges fine, all numbers normal”",
       "Bake for longer, and test the middle",
       "All the amounts are normal, so the problem is the baking time."
      ]
     ]
    },
    {
     "id": "h1u5-l6-x6",
     "after": 1,
     "type": "sort",
     "q": "A bake went wrong. Is each cause in the **numbers** (amounts) or in the **story** (time, heat, method)?",
     "buckets": [
      "Numbers",
      "Story"
     ],
     "items": [
      {
       "t": "9% salt in a bread",
       "b": 0,
       "why": "9% is far too much salt, so the amount is wrong."
      },
      {
       "t": "The oven door was opened after ten minutes",
       "b": 1,
       "why": "A recipe can’t show you that somebody opened the door."
      },
      {
       "t": "125% butter in a cookie dough that usually has 63%",
       "b": 0,
       "why": "Somebody scaled one ingredient and forgot to scale another one."
      },
      {
       "t": "The water came straight from a boiling kettle",
       "b": 1,
       "why": "The amount of water can be right even when the water is too hot."
      },
      {
       "t": "45% water in a loaf",
       "b": 0,
       "why": "45% is very little water, so the dough is very dry."
      },
      {
       "t": "The dough stood next to a cold window",
       "b": 1,
       "why": "Yeast works slowly in a cold place, and the amounts can’t show you that."
      }
     ]
    },
    {
     "id": "h1u5-l6-x7",
     "after": 4,
     "type": "explain",
     "q": "Write a short, friendly answer to the baker in case 3. Say what happened, and what to do next time.",
     "model": "Your recipe is good, and so are you. I think that there was too much flour. Packed cups can hold 160 g each, so you had about 640 g and not 500 g. That gave you a very dry dough with only about 51% water. Your kitchen is cool too, so one hour wasn’t enough for the yeast. Next time, spoon the flour lightly, and wait until the dough has doubled. If that takes more than two hours, you can let it rise in the refrigerator for 8–12 hours instead. And toast this one. It’ll be delicious with soup.",
     "points": [
      "Names the extra flour, with a number",
      "Mentions the cool kitchen or the short rise",
      "Gives one clear next step",
      "Is kind"
     ],
     "size": "4–6 sentences"
    }
   ],
   "apply": {
    "intro": "Now open your own clinic. No baking is needed for the second task.",
    "tasks": [
     {
      "t": "Fix a real recipe",
      "how": [
       "Choose something that you or someone near you has baked and didn’t quite like. Case 3 is fine too.",
       "Write the amounts in grams, and turn them into percentages.",
       "Compare them with the card. Find one number or one part of the story to change.",
       "Write the corrected recipe."
      ],
      "write": "The clue: … The numbers in percent: … The likely cause: … My one change: … The corrected recipe: …"
     },
     {
      "t": "Start your baking log",
      "how": [
       "Draw the six columns on paper or in a phone note.",
       "Fill in one line. It can be a real bake, or a bread that you bought: guess what the baker did."
      ],
      "write": "What I made: … The numbers: … What was different: … Result: … Next time: …"
     }
    ],
    "proof": "A corrected recipe with percentages, or the first line of your baking log."
   },
   "sources": [
    {
     "t": "King Arthur Baking: Can you refrigerate bread dough and bake it later? (September 28, 2021)",
     "url": "https://www.kingarthurbaking.com/blog/2021/09/28/how-to-refrigerate-bread-dough-to-bake-later"
    },
    {
     "t": "King Arthur Baking: Baker’s Percentage",
     "url": "https://www.kingarthurbaking.com/pro/reference/bakers-percentage"
    },
    {
     "t": "Understanding Ingredients for the Canadian Baker: Baking Powder",
     "url": "https://opentextbc.ca/ingredients/chapter/baking-powder/"
    },
    {
     "t": "Understanding Ingredients for the Canadian Baker: Sodium Bicarbonate",
     "url": "https://opentextbc.ca/ingredients/chapter/sodium-bicarbonate/"
    },
    {
     "t": "Understanding Ingredients for the Canadian Baker: Using Yeast",
     "url": "https://opentextbc.ca/ingredients/chapter/using-yeast/"
    },
    {
     "t": "King Arthur Baking: How to measure flour the right way (October 13, 2023)",
     "url": "https://www.kingarthurbaking.com/blog/2023/10/13/how-to-measure-flour"
    },
    {
     "t": "Food Network Kitchen: Why Did My Cake Sink in the Middle? (April 29, 2021)",
     "url": "https://www.foodnetwork.com/recipes/packages/baking-guide/crowd-pleasing-cakes/Why-did-my-cake-sink-in-the-middle"
    }
   ]
  }
 ],
 "bank": [
  {
   "id": "h1u5-q01",
   "lesson": "h1u5-l1",
   "level": 1,
   "q": "What makes gluten?",
   "options": [
    {
     "t": "Two flour proteins, water and mixing",
     "ok": true,
     "why": "The two proteins join when the flour gets wet."
    },
    {
     "t": "Yeast that eats the sugar in the dough",
     "why": "Yeast makes gas, but the gluten net forms without it."
    },
    {
     "t": "Starch that melts in the heat of the oven",
     "why": "Gluten forms in the bowl, before the dough gets hot."
    },
    {
     "t": "Salt that dries the flour a little",
     "why": "Salt adds flavor, but it doesn’t make gluten."
    }
   ]
  },
  {
   "id": "h1u5-q02",
   "lesson": "h1u5-l1",
   "level": 1,
   "q": "Why shouldn’t you taste raw dough?",
   "options": [
    {
     "t": "The yeast could grow in your stomach",
     "why": "Food agencies don’t give this as the reason."
    },
    {
     "t": "Raw flour can carry germs",
     "ok": true,
     "why": "Milling doesn’t kill the germs in flour, but cooking does."
    },
    {
     "t": "The gluten is too strong to swallow",
     "why": "Gluten isn’t dangerous here. There’s another reason."
    },
    {
     "t": "It spoils the taste of the finished bread",
     "why": "The taste of the bread isn’t the problem. Food agencies worry about germs."
    }
   ]
  },
  {
   "id": "h1u5-q03",
   "lesson": "h1u5-l1",
   "level": 2,
   "q": "A dough has 500 g of flour and 350 g of water. Which description fits?",
   "options": [
    {
     "t": "55% hydration, firm and dry",
     "why": "350 ÷ 500 is more than 55%."
    },
    {
     "t": "70% hydration, soft",
     "ok": true,
     "why": "350 ÷ 500 = 0.70, so the hydration is 70%, and the dough is soft."
    },
    {
     "t": "85% hydration, loose and wet",
     "why": "For 85% hydration, you’d need 425 g of water."
    },
    {
     "t": "143% hydration, like a soup",
     "why": "You divided the flour by the water. Do it the other way around."
    }
   ]
  },
  {
   "id": "h1u5-q04",
   "lesson": "h1u5-l1",
   "level": 2,
   "q": "A recipe for muffins says “stir until just combined.” Why?",
   "options": [
    {
     "t": "Stirring for longer builds a tough net",
     "ok": true,
     "why": "Muffins should be tender, and a strong gluten net would make them tough."
    },
    {
     "t": "Too much stirring kills the baking powder at once",
     "why": "The batter does lose some gas with time, but that isn’t the main reason."
    },
    {
     "t": "The flour needs to stay dry in the middle",
     "why": "You don’t want any dry pockets in the batter. You stop as soon as they’re gone."
    },
    {
     "t": "The batter gets too cold if you stir it too long",
     "why": "The batter doesn’t get much colder when you stir it."
    }
   ]
  },
  {
   "id": "h1u5-q05",
   "lesson": "h1u5-l1",
   "level": 3,
   "q": "Two bakers use the same flour and water. One kneads for 8 minutes. The other mixes for 1 minute and waits for an hour. Both doughs pass the windowpane test. What explains it?",
   "options": [
    {
     "t": "The second baker’s flour had more protein",
     "why": "Both bakers used the same flour, so the protein was the same."
    },
    {
     "t": "Kneading does nothing, and it’s only tradition",
     "why": "Kneading does work, and it’s faster than waiting."
    },
    {
     "t": "Wet flour builds gluten with time as well as with work",
     "ok": true,
     "why": "Gluten also builds slowly in wet flour if you wait. Kneading makes it happen faster."
    },
    {
     "t": "The windowpane test only measures the water",
     "why": "The windowpane test shows how well the gluten net stretches."
    }
   ]
  },
  {
   "id": "h1u5-q06",
   "lesson": "h1u5-l1",
   "level": 3,
   "q": "A baker replaces all the wheat flour in a tall loaf with rice flour, and changes nothing else. What will most likely happen?",
   "options": [
    {
     "t": "The loaf rises higher, because rice is lighter",
     "why": "It doesn’t matter that rice is lighter. The dough needs a net that holds the gas."
    },
    {
     "t": "The loaf is the same, because all flour is starch",
     "why": "Flour also contains proteins, and rice has different ones from wheat."
    },
    {
     "t": "The dough gets too elastic to shape",
     "why": "Rice has no gluten, so the dough can’t become elastic like that."
    },
    {
     "t": "The loaf stays low, because the gas escapes",
     "ok": true,
     "why": "Rice has no gluten, so there’s no net to hold the bubbles."
    }
   ]
  },
  {
   "id": "h1u5-q07",
   "lesson": "h1u5-l2",
   "level": 1,
   "q": "What does baking soda need to work well?",
   "options": [
    {
     "t": "An acid, such as yogurt or lemon juice",
     "ok": true,
     "why": "If there’s enough acid, the soda makes twice as much gas."
    },
    {
     "t": "An hour in a warm place, like yeast dough",
     "why": "Baking soda isn’t alive like yeast. It starts to work at once."
    },
    {
     "t": "Plenty of sugar, so that it has food",
     "why": "Baking soda is a mineral, so it doesn’t need food."
    },
    {
     "t": "A night in the refrigerator before baking",
     "why": "After a night in the refrigerator, the gas would be gone."
    }
   ]
  },
  {
   "id": "h1u5-q08",
   "lesson": "h1u5-l2",
   "level": 1,
   "q": "Which gas does yeast put into bread dough?",
   "options": [
    {
     "t": "Oxygen",
     "why": "Yeast doesn’t make oxygen."
    },
    {
     "t": "Steam",
     "why": "Steam comes from water in strong heat, not from yeast."
    },
    {
     "t": "Carbon dioxide",
     "ok": true,
     "why": "The yeast makes this gas from the sugars in the flour."
    },
    {
     "t": "Nitrogen from the air",
     "why": "Yeast doesn’t put nitrogen into the dough."
    }
   ]
  },
  {
   "id": "h1u5-q09",
   "lesson": "h1u5-l2",
   "level": 2,
   "q": "A recipe with milk, butter, eggs and sugar asks for baking powder. You use the same amount of baking soda. What will you probably get?",
   "options": [
    {
     "t": "A higher cake, because soda is stronger",
     "why": "Baking soda is stronger, but that doesn’t help if there’s no acid."
    },
    {
     "t": "A flat cake that tastes of soap",
     "ok": true,
     "why": "There’s no acid for the soda to work with, and you’ve used far too much of it. That’s why the cake tastes of soap."
    },
    {
     "t": "The same cake, because both are bicarbonate",
     "why": "Baking powder also contains the acid, but baking soda doesn’t."
    },
    {
     "t": "A cake that needs an hour to rise first",
     "why": "Baking soda and baking powder don’t need an hour to rise, as yeast does."
    }
   ]
  },
  {
   "id": "h1u5-q10",
   "lesson": "h1u5-l2",
   "level": 2,
   "q": "You mixed yeast with water from a kettle at about 80 °C. The dough never rises. Why?",
   "options": [
    {
     "t": "The yeast ate all the sugar too fast",
     "why": "The yeast didn’t get the chance to eat any sugar."
    },
    {
     "t": "The hot water killed the yeast",
     "ok": true,
     "why": "Yeast dies at about 59 °C, and your water was at 80 °C."
    },
    {
     "t": "The water made too much gluten",
     "why": "Even with more gluten, the yeast could still make gas."
    },
    {
     "t": "The hot dough turned into steam",
     "why": "The dough would have to reach 100 °C to make steam."
    }
   ]
  },
  {
   "id": "h1u5-q11",
   "lesson": "h1u5-l2",
   "level": 3,
   "q": "Two flatbreads use the same dough. Pan A is very hot, and pan B is lukewarm. Only the bread on pan A puffs up. What’s the best explanation?",
   "options": [
    {
     "t": "The yeast in pan A woke up and worked faster",
     "why": "The bread is on the pan for only a few seconds, and this dough may have no yeast."
    },
    {
     "t": "Pan B was too small for the bread to grow",
     "why": "The question doesn’t say that the pans had different sizes."
    },
    {
     "t": "On pan B, the acid didn’t meet the soda",
     "why": "Both breads use the same dough, so this can’t be the difference."
    },
    {
     "t": "On pan A, water turned to steam faster than it could leak out",
     "ok": true,
     "why": "On a very hot pan, the steam fills the pocket at once, so the bread puffs up."
    }
   ]
  },
  {
   "id": "h1u5-q12",
   "lesson": "h1u5-l2",
   "level": 3,
   "q": "A bakery makes a dough at 6 p.m. and wants to bake it at 7 a.m. It uses ordinary yeast. Which plan is best?",
   "options": [
    {
     "t": "Leave the dough next to the warm oven all night",
     "why": "The dough would rise too far, and it would be at room temperature for too long."
    },
    {
     "t": "Leave out the yeast, and add it at 7 a.m.",
     "why": "If you add the yeast at 7 a.m., the dough needs hours before it’s ready."
    },
    {
     "t": "Let it rise in the refrigerator overnight",
     "ok": true,
     "why": "The cold slows down the yeast and keeps the dough safe all night."
    },
    {
     "t": "Use three times as much yeast, so that it lasts",
     "why": "More yeast doesn’t last longer. The dough would only rise faster."
    }
   ]
  },
  {
   "id": "h1u5-q13",
   "lesson": "h1u5-l3",
   "level": 1,
   "q": "What does fat do to gluten in a dough or batter?",
   "options": [
    {
     "t": "It keeps the strands short, so the result is tender",
     "ok": true,
     "why": "Fat makes the strands short, and that’s why it’s called shortening."
    },
    {
     "t": "It makes the strands longer and stronger",
     "why": "Work and water make the strands longer and stronger. Fat gets in the way."
    },
    {
     "t": "It turns gluten into starch in the oven",
     "why": "Gluten can’t turn into starch."
    },
    {
     "t": "It has no effect until the food cools down",
     "why": "Fat has an effect from the first minute in the bowl."
    }
   ]
  },
  {
   "id": "h1u5-q14",
   "lesson": "h1u5-l3",
   "level": 1,
   "q": "What is the ratio of a classic Victoria sponge?",
   "options": [
    {
     "t": "Two parts of flour to one part of everything else",
     "why": "With so much flour, the cake would be dry and heavy."
    },
    {
     "t": "The same weight of eggs, butter, sugar and flour",
     "ok": true,
     "why": "You weigh the eggs and then take the same weight of everything else."
    },
    {
     "t": "One egg for each cup of flour and sugar",
     "why": "Cups aren’t exact enough, and a sponge uses other amounts."
    },
    {
     "t": "The same weight of flour and water, plus yeast",
     "why": "Flour and water in equal weights, plus yeast, make a very wet bread dough."
    }
   ]
  },
  {
   "id": "h1u5-q15",
   "lesson": "h1u5-l3",
   "level": 2,
   "q": "Why is the inside of a loaf of bread pale when the crust is dark?",
   "options": [
    {
     "t": "The inside contains less sugar than the crust does",
     "why": "The dough has the same amount of sugar everywhere."
    },
    {
     "t": "The inside is wet and stays near 100 °C",
     "ok": true,
     "why": "Bread only browns where it’s hotter and drier, and that’s on the outside."
    },
    {
     "t": "The crust contains more yeast",
     "why": "The yeast is the same everywhere in the dough."
    },
    {
     "t": "Light can’t reach the inside",
     "why": "The color comes from heat, not from light."
    }
   ]
  },
  {
   "id": "h1u5-q16",
   "lesson": "h1u5-l3",
   "level": 2,
   "q": "You want to bake a sponge with 4 eggs that weigh 208 g without shells. How much **flour** do you need?",
   "options": [
    {
     "t": "100 g",
     "why": "100 g of flour is right for two eggs."
    },
    {
     "t": "About 208 g",
     "ok": true,
     "why": "In a classic sponge, the flour weighs the same as the eggs."
    },
    {
     "t": "About 416 g",
     "why": "416 g is twice as much flour as you need."
    },
    {
     "t": "About 52 g",
     "why": "52 g is the weight of one egg."
    }
   ]
  },
  {
   "id": "h1u5-q17",
   "lesson": "h1u5-l3",
   "level": 3,
   "q": "A cake recipe has 200 g of flour, 200 g of eggs, 300 g of butter and 300 g of sugar. What’s the biggest risk?",
   "options": [
    {
     "t": "It will be dry and tough",
     "why": "A cake gets dry and tough when it has too many builders."
    },
    {
     "t": "It won’t brown at all",
     "why": "The cake has plenty of sugar, so it can brown."
    },
    {
     "t": "It will rise too high and crack",
     "why": "Fat and sugar are heavy, so they hold a cake down."
    },
    {
     "t": "It will be too weak and sink",
     "ok": true,
     "why": "This recipe has a lot of softeners (butter and sugar) and too few builders (flour and eggs)."
    }
   ]
  },
  {
   "id": "h1u5-q18",
   "lesson": "h1u5-l3",
   "level": 3,
   "q": "A baker takes out **all** the sugar from a sponge and adds a sweetener that weighs almost nothing. The cake tastes sweet, but it’s pale and dry. Why?",
   "options": [
    {
     "t": "The sweetener killed the baking powder",
     "why": "The question doesn’t give us any reason to think so."
    },
    {
     "t": "The oven was cooler because there was less in it",
     "why": "A few grams more or less don’t change the heat of the oven like this."
    },
    {
     "t": "Sugar also held water and helped with browning",
     "ok": true,
     "why": "The sweetener makes the cake sweet, but it doesn’t do the other things that sugar does."
    },
    {
     "t": "The eggs can’t set without sugar",
     "why": "Eggs set in the heat, and sugar even slows them down."
    }
   ]
  },
  {
   "id": "h1u5-q19",
   "lesson": "h1u5-l4",
   "level": 1,
   "q": "In baker’s percentages, which ingredient is always 100%?",
   "options": [
    {
     "t": "The water",
     "why": "Bakers compare the water with something else."
    },
    {
     "t": "The flour",
     "ok": true,
     "why": "Bakers compare every other ingredient with the flour."
    },
    {
     "t": "The whole dough",
     "why": "In a pie chart, everything together is 100%, but bakers calculate in another way."
    },
    {
     "t": "The yeast",
     "why": "A dough usually has only about 1% yeast."
    }
   ]
  },
  {
   "id": "h1u5-q20",
   "lesson": "h1u5-l4",
   "level": 1,
   "q": "What does the tare button on a scale do?",
   "options": [
    {
     "t": "It turns the scale off",
     "why": "Scales have another button for that."
    },
    {
     "t": "It changes grams into cups",
     "why": "A cup of flour and a cup of sugar have different weights, and the scale can’t know which one you’re using."
    },
    {
     "t": "It sets the display back to zero",
     "ok": true,
     "why": "After that, you can weigh the next ingredient in the same bowl."
    },
    {
     "t": "It locks the bowl, so that it can’t slip",
     "why": "The tare button doesn’t hold the bowl. It only changes the number on the display."
    }
   ]
  },
  {
   "id": "h1u5-q21",
   "lesson": "h1u5-l4",
   "level": 2,
   "q": "A recipe has 250 g of flour, 165 g of water, 5 g of salt and 2.5 g of yeast. You want to use 1,000 g of flour. How much salt do you need?",
   "options": [
    {
     "t": "10 g",
     "why": "10 g of salt is right for 500 g of flour."
    },
    {
     "t": "20 g",
     "ok": true,
     "why": "You have 4 times as much flour, so you need 4 times as much salt: 5 × 4 = 20."
    },
    {
     "t": "40 g",
     "why": "40 g would be 4% salt."
    },
    {
     "t": "5 g",
     "why": "If you use more flour, you need more salt too."
    }
   ]
  },
  {
   "id": "h1u5-q22",
   "lesson": "h1u5-l4",
   "level": 2,
   "q": "A recipe says 3 cups of flour. By how much could two people’s flour differ, if one spoons it and the other packs it?",
   "options": [
    {
     "t": "About 12 g",
     "why": "Even one cup can differ by more than 12 g."
    },
    {
     "t": "About 40 g",
     "why": "40 g is the difference for one cup."
    },
    {
     "t": "About 120 g",
     "ok": true,
     "why": "One cup can differ by 40 g, and 3 × 40 = 120. That’s as much as a whole extra cup."
    },
    {
     "t": "About 480 g",
     "why": "480 g is all the flour in three packed cups."
    }
   ]
  },
  {
   "id": "h1u5-q23",
   "lesson": "h1u5-l4",
   "level": 3,
   "q": "You want **840 g** of dough. The recipe is 100% flour, 65% water, 2% salt and 1% yeast. How much flour do you need?",
   "options": [
    {
     "t": "546 g",
     "why": "546 g is 65% of 840 g, so you calculated with the percentage for the water."
    },
    {
     "t": "840 g",
     "why": "840 g is the weight of the whole dough. If you use that much flour, the dough will be much heavier."
    },
    {
     "t": "420 g",
     "why": "420 g is half of the dough, but the flour is more than half."
    },
    {
     "t": "500 g",
     "ok": true,
     "why": "All the percentages together are 168%, and 840 ÷ 1.68 = 500."
    }
   ]
  },
  {
   "id": "h1u5-q24",
   "lesson": "h1u5-l4",
   "level": 3,
   "q": "A sponge for an 18 cm round tin has to fill a 25 cm round tin at the same depth. Which scaling factor is closest?",
   "options": [
    {
     "t": "1.4, because 25 ÷ 18 is about 1.4",
     "why": "You compared the widths of the tins, but the batter has to fill an area."
    },
    {
     "t": "1.9, because (25 ÷ 18)² is about 1.9",
     "ok": true,
     "why": "The area of a tin grows with the square of its width."
    },
    {
     "t": "2.7, because the cake grows in every direction",
     "why": "The cake has the same depth in both tins, so it doesn’t grow in every direction."
    },
    {
     "t": "7, because 25 − 18 is 7",
     "why": "25 − 18 gives you the difference between the tins. For a factor, you have to divide."
    }
   ]
  },
  {
   "id": "h1u5-q25",
   "lesson": "h1u5-l5",
   "level": 1,
   "q": "In a warm oven, why does cookie dough start to spread?",
   "options": [
    {
     "t": "The yeast in it wakes up",
     "why": "Ordinary cookies don’t have any yeast."
    },
    {
     "t": "The butter melts",
     "ok": true,
     "why": "When the butter melts, the ball of dough loses its shape and flows outward."
    },
    {
     "t": "The flour turns into sugar",
     "why": "Flour doesn’t turn into sugar in the oven."
    },
    {
     "t": "The tray gets wider",
     "why": "Metal does grow in heat, but only a tiny bit."
    }
   ]
  },
  {
   "id": "h1u5-q26",
   "lesson": "h1u5-l5",
   "level": 1,
   "q": "How can you find out if the middle of a cake is done?",
   "options": [
    {
     "t": "Push a thin stick into the middle",
     "ok": true,
     "why": "If the batter is still wet, some of it stays on the stick."
    },
    {
     "t": "Wait until the top is brown, and then take it out",
     "why": "The top gets brown before the middle is ready."
    },
    {
     "t": "Shake the tin hard, and listen for a hollow sound",
     "why": "You can knock on bread to test it, but a cake can fall if you shake it."
    },
    {
     "t": "Count 30 minutes for every cake, whatever its size",
     "why": "Every tin and every oven is different, so one time can’t fit every cake."
    }
   ]
  },
  {
   "id": "h1u5-q27",
   "lesson": "h1u5-l5",
   "level": 2,
   "q": "A loaf is wide and flat. It smells of beer, and the dough sank when you touched it. What happened?",
   "options": [
    {
     "t": "It had too little time to rise",
     "why": "With too little time, the loaf would be small, and the dough would spring back."
    },
    {
     "t": "It had too much salt",
     "why": "Salt slows yeast down, so the dough would rise less."
    },
    {
     "t": "It rose for too long",
     "ok": true,
     "why": "The gluten net stretched until it couldn’t hold the gas anymore."
    },
    {
     "t": "It was kneaded too little",
     "why": "Too little kneading doesn’t explain why the loaf smells of beer."
    }
   ]
  },
  {
   "id": "h1u5-q28",
   "lesson": "h1u5-l5",
   "level": 2,
   "q": "A cake has a deep crater, and the crumb there is wet and sticky. The edges are perfect. What’s the best fix next time?",
   "options": [
    {
     "t": "Add an extra spoon of baking powder",
     "why": "More baking powder could make the crater even worse."
    },
    {
     "t": "Bake it for longer, and test the center",
     "ok": true,
     "why": "The edges are perfect, but the middle needed more time."
    },
    {
     "t": "Use a smaller and deeper tin",
     "why": "In a deeper tin, the center needs even more time."
    },
    {
     "t": "Leave out one of the eggs",
     "why": "Eggs are builders, so the cake would be weaker without one."
    }
   ]
  },
  {
   "id": "h1u5-q29",
   "lesson": "h1u5-l5",
   "level": 3,
   "q": "On Monday you make 20 cookies. The first tray is perfect. The second tray, from the same dough, spreads into puddles. What’s the best explanation?",
   "options": [
    {
     "t": "The dough ran out of baking soda between the trays",
     "why": "Both trays came from the same dough, so the amount of soda was the same."
    },
    {
     "t": "The second tray had more flour in each ball",
     "why": "With more flour, the cookies would spread less."
    },
    {
     "t": "The oven forgot its temperature",
     "why": "The temperature in an oven can change a little, but there’s a better clue in the question."
    },
    {
     "t": "The second batch went onto a hot tray",
     "ok": true,
     "why": "The butter started to melt on the hot tray. The dough also got softer while it waited."
    }
   ]
  },
  {
   "id": "h1u5-q30",
   "lesson": "h1u5-l5",
   "level": 3,
   "q": "After a dense loaf, a baker uses new yeast, more water, a longer rise and a hotter oven. The next loaf is great. What does the baker know now?",
   "options": [
    {
     "t": "The old yeast was the problem",
     "why": "The old yeast may have been the problem, but the other three changes could explain it too."
    },
    {
     "t": "A hotter oven makes any bread light",
     "why": "The baker changed four things, so one loaf can’t show that the oven was the reason."
    },
    {
     "t": "Something in the four changes helped, but not which one",
     "ok": true,
     "why": "If you want to know what helped, change one thing at a time."
    },
    {
     "t": "All four changes are always necessary",
     "why": "Perhaps only one of the changes was needed."
    }
   ]
  },
  {
   "id": "h1u5-q31",
   "lesson": "h1u5-l6",
   "level": 1,
   "q": "What do you do **first** when a bake goes wrong?",
   "options": [
    {
     "t": "Buy a more expensive flour",
     "why": "You don’t know yet if the flour is the problem."
    },
    {
     "t": "Look for clues in the result",
     "ok": true,
     "why": "Look at the crumb, the shape and the color before you change anything."
    },
    {
     "t": "Double the baking powder next time",
     "why": "More baking powder is only a guess, and it’s often a bad one."
    },
    {
     "t": "Throw the recipe away",
     "why": "The recipe may be fine, so don’t throw it away yet."
    }
   ]
  },
  {
   "id": "h1u5-q32",
   "lesson": "h1u5-l6",
   "level": 1,
   "q": "Why do you turn the amounts into percentages?",
   "options": [
    {
     "t": "So that you can compare recipes of different sizes",
     "ok": true,
     "why": "The flour is always 100%, whether the recipe uses 300 g or 3 kg."
    },
    {
     "t": "So that the numbers always add up to 100",
     "why": "The flour alone is 100%, so all the percentages together are more than 100."
    },
    {
     "t": "So that you don’t need a scale anymore",
     "why": "You still have to weigh your ingredients."
    },
    {
     "t": "So that the recipe becomes healthier",
     "why": "You only calculate the amounts in another way. The ingredients stay the same."
    }
   ]
  },
  {
   "id": "h1u5-q33",
   "lesson": "h1u5-l6",
   "level": 2,
   "q": "A cake recipe has 160 g of flour and 24 g of baking powder. What do you notice?",
   "options": [
    {
     "t": "Nothing, because 24 g is a normal amount",
     "why": "You can’t say if 24 g is normal until you compare it with the flour."
    },
    {
     "t": "It’s 5%, just as it should be",
     "why": "5% of 160 g is only 8 g."
    },
    {
     "t": "It’s 15%, three times too much",
     "ok": true,
     "why": "24 ÷ 160 = 0.15, so it’s 15%. About 5% is usual."
    },
    {
     "t": "It’s 24%, so it’s five times too much",
     "why": "You read the 24 grams as 24 percent. Compare them with the flour."
    }
   ]
  },
  {
   "id": "h1u5-q34",
   "lesson": "h1u5-l6",
   "level": 2,
   "q": "Someone tripled a recipe with 200 g flour, 130 g water, 4 g salt and 2 g yeast. Their notes say 600 g, 390 g, 4 g and 6 g. What’s wrong?",
   "options": [
    {
     "t": "The water: it should be 260 g",
     "why": "130 × 3 = 390, so the water is right."
    },
    {
     "t": "The salt: it should be 12 g",
     "ok": true,
     "why": "4 × 3 = 12. The baker forgot to triple the salt."
    },
    {
     "t": "The yeast: it should be 2 g",
     "why": "The recipe has 2 g, and 2 × 3 = 6, so the yeast is right."
    },
    {
     "t": "The flour: it should be 800 g",
     "why": "200 × 3 = 600, so the flour is right."
    }
   ]
  },
  {
   "id": "h1u5-q35",
   "lesson": "h1u5-l6",
   "level": 3,
   "q": "A dough was made with 600 g of flour by mistake. The recipe is 100% flour, 65% water, 2% salt and 1% yeast, for 500 g of flour. All the other amounts are correct for 500 g. How much water do you add to save it?",
   "options": [
    {
     "t": "390 g",
     "why": "390 g is all the water for 600 g of flour, but some of it is already in the dough."
    },
    {
     "t": "65 g",
     "ok": true,
     "why": "The dough needs 600 × 0.65 = 390 g of water. It already has 325 g, and 390 − 325 = 65."
    },
    {
     "t": "100 g",
     "why": "100 g is the extra flour, not the missing water."
    },
    {
     "t": "15 g",
     "why": "15 g of water would hardly change the dough."
    }
   ]
  },
  {
   "id": "h1u5-q36",
   "lesson": "h1u5-l6",
   "level": 3,
   "q": "A loaf is dense. Its numbers are 66% water, 2% salt and 1% yeast. The notes say: “Mixed with cold water. Kitchen 16 °C. Baked after 60 minutes.” What’s the best advice?",
   "options": [
    {
     "t": "Add more yeast and more water, and use new flour",
     "why": "You’d change three things at once, and the numbers are fine."
    },
    {
     "t": "Use less salt, because it stopped the yeast",
     "why": "2% is a normal amount of salt, so it didn’t stop the yeast."
    },
    {
     "t": "Let the dough double before you bake it",
     "ok": true,
     "why": "The numbers are normal, but 60 minutes was too short for such a cold dough."
    },
    {
     "t": "Bake it at a lower temperature",
     "why": "The notes don’t mention any problem with the oven."
    }
   ]
  }
 ],
 "cpBank": [
  {
   "id": "h1u5-cp01",
   "lesson": "h1u5-l1",
   "level": 1,
   "q": "Which grain gives a flour that makes a strong, stretchy gluten net?",
   "options": [
    {
     "t": "Wheat",
     "ok": true,
     "why": "Wheat has both gliadin and glutenin, the two proteins that make gluten."
    },
    {
     "t": "Rice",
     "why": "Rice has no gluten."
    },
    {
     "t": "Corn",
     "why": "Corn has no gluten. Corn tortillas hold together in another way."
    },
    {
     "t": "Teff",
     "why": "Teff has no gluten. Teff injera holds together in another way."
    }
   ]
  },
  {
   "id": "h1u5-cp02",
   "lesson": "h1u5-l2",
   "level": 1,
   "q": "You have a batter with yogurt, and you want bubbles at once. What fits best?",
   "options": [
    {
     "t": "Yeast",
     "why": "Yeast needs an hour or more, and you want bubbles at once."
    },
    {
     "t": "Baking soda",
     "ok": true,
     "why": "The yogurt brings the acid, so the soda starts to make gas at once."
    },
    {
     "t": "A pinch of salt",
     "why": "Salt doesn’t make any gas."
    },
    {
     "t": "More flour",
     "why": "More flour makes the batter heavier, but it doesn’t make bubbles."
    }
   ]
  },
  {
   "id": "h1u5-cp03",
   "lesson": "h1u5-l4",
   "level": 1,
   "q": "A recipe says 200 g of flour and 130 g of water. What’s the hydration?",
   "options": [
    {
     "t": "About 35%",
     "why": "You may have used the wrong pair of numbers."
    },
    {
     "t": "65%",
     "ok": true,
     "why": "130 ÷ 200 = 0.65, so the hydration is 65%."
    },
    {
     "t": "70%",
     "why": "For 70%, you’d need 140 g of water."
    },
    {
     "t": "154%",
     "why": "You divided the flour by the water. Do it the other way around."
    }
   ]
  },
  {
   "id": "h1u5-cp04",
   "lesson": "h1u5-l3",
   "level": 1,
   "q": "Your two eggs weigh 104 g without shells. How much sugar goes into a Victoria sponge?",
   "options": [
    {
     "t": "About 52 g",
     "why": "52 g is right for only one egg."
    },
    {
     "t": "About 208 g",
     "why": "208 g is twice as much sugar as you need."
    },
    {
     "t": "About 104 g",
     "ok": true,
     "why": "In a Victoria sponge, the sugar weighs the same as the eggs."
    },
    {
     "t": "About 10 g",
     "why": "10 g would be far too little sugar. It’s closer to the amount of baking powder."
    }
   ]
  },
  {
   "id": "h1u5-cp05",
   "lesson": "h1u5-l2",
   "level": 2,
   "q": "Baking powder in a cake batter gives off about 85% of its gas in the oven. Why is that useful?",
   "options": [
    {
     "t": "It comes while the walls are soft",
     "ok": true,
     "why": "The walls are still soft, so the bubbles can grow before the batter sets."
    },
    {
     "t": "The gas cools the oven, so nothing burns",
     "why": "There’s far too little gas to cool an oven."
    },
    {
     "t": "The gas turns into sugar and browns the top",
     "why": "The gas is carbon dioxide, and it doesn’t brown anything."
    },
    {
     "t": "The gas kills the germs in raw flour",
     "why": "Heat kills the germs, not the gas."
    }
   ]
  },
  {
   "id": "h1u5-cp06",
   "lesson": "h1u5-l1",
   "level": 2,
   "q": "You roll out dough for a flatbread, and it keeps shrinking back. What helps most?",
   "options": [
    {
     "t": "Rolling harder and faster until it gives up",
     "why": "If you roll harder, the dough pulls back even more."
    },
    {
     "t": "A hotter pan",
     "why": "The dough shrinks while you roll it, before it gets to the pan."
    },
    {
     "t": "Another spoon of yeast",
     "why": "The dough doesn’t need more gas."
    },
    {
     "t": "Ten minutes of rest under a cloth",
     "ok": true,
     "why": "The gluten relaxes while the dough rests, and then you can roll it out."
    }
   ]
  },
  {
   "id": "h1u5-cp07",
   "lesson": "h1u5-l3",
   "level": 2,
   "q": "Why does a cookie with honey in it brown faster than one with white sugar only?",
   "options": [
    {
     "t": "Honey contains water, and water browns",
     "why": "Water doesn’t brown. It even slows browning."
    },
    {
     "t": "Honey’s sugars brown more easily",
     "ok": true,
     "why": "The sugars in honey react sooner with the proteins in the dough."
    },
    {
     "t": "Honey stops the butter in the dough from melting",
     "why": "The butter melts with or without honey."
    },
    {
     "t": "Honey makes the oven hotter",
     "why": "The honey can’t change the temperature of the oven."
    }
   ]
  },
  {
   "id": "h1u5-cp08",
   "lesson": "h1u5-l5",
   "level": 2,
   "q": "A cake was perfect in the oven window. The baker opened the door halfway through and turned the tin. It sank. Why?",
   "options": [
    {
     "t": "The baking powder escaped through the door",
     "why": "The gas was inside the batter, so it couldn’t leave through the oven door."
    },
    {
     "t": "The turn mixed the layers of the cake",
     "why": "The cake doesn’t have any layers to mix."
    },
    {
     "t": "The center was still liquid",
     "ok": true,
     "why": "The cake fell because the tin moved and cool air came in."
    },
    {
     "t": "The tin was made of the wrong metal",
     "why": "The question doesn’t say anything about a problem with the tin."
    }
   ]
  },
  {
   "id": "h1u5-cp09",
   "lesson": "h1u5-l4",
   "level": 2,
   "q": "You scale a loaf from 400 g to 600 g of flour. Which of these should **not** be multiplied by 1.5?",
   "options": [
    {
     "t": "The amount of water",
     "why": "You use more flour, so you need more water too."
    },
    {
     "t": "The salt",
     "why": "The salt has to grow with the flour, so multiply it as well."
    },
    {
     "t": "The yeast",
     "why": "The yeast grows with the flour, like the other ingredients."
    },
    {
     "t": "The oven heat",
     "ok": true,
     "why": "The temperature stays about the same for a bigger loaf."
    }
   ]
  },
  {
   "id": "h1u5-cp10",
   "lesson": "h1u5-l5",
   "level": 3,
   "q": "Two loaves come from the same dough. Loaf A was baked when a finger dent jumped back at once. Loaf B was baked when the dent stayed. How do they differ?",
   "options": [
    {
     "t": "A is probably denser, because it had risen for less time",
     "ok": true,
     "why": "If the dent jumps back at once, the dough isn’t ready yet."
    },
    {
     "t": "A is probably flatter, because it had risen for too long",
     "why": "If loaf A had risen for too long, the dough would sink when you touched it."
    },
    {
     "t": "B has more salt, because it waited longer",
     "why": "The amount of salt doesn’t change while the dough waits."
    },
    {
     "t": "They’re the same, because the dough is the same",
     "why": "The yeast in the dough is alive, so the dough changes with time."
    }
   ]
  },
  {
   "id": "h1u5-cp11",
   "lesson": "h1u5-l6",
   "level": 3,
   "q": "A baker’s notes: 300 g flour, 190 g water, 6 g salt, 3 g yeast, water from the kettle at 75 °C, risen for 3 hours, no change at all. What’s the cause?",
   "options": [
    {
     "t": "Too little water",
     "why": "The water is 63% of the flour, and that’s normal."
    },
    {
     "t": "Too much salt",
     "why": "The salt is 2% of the flour, and that’s normal."
    },
    {
     "t": "The heat killed the yeast",
     "ok": true,
     "why": "Yeast dies at about 59 °C, and the water was at 75 °C."
    },
    {
     "t": "Too short a time for the dough to rise",
     "why": "After three hours, you’d see at least a small change."
    }
   ]
  },
  {
   "id": "h1u5-cp12",
   "lesson": "h1u5-l6",
   "level": 3,
   "q": "A sponge has 250 g flour, 250 g sugar, 250 g butter, 5 eggs (250 g) and 6 g baking powder. It’s flat and dense, with no crater. What do you check first?",
   "options": [
    {
     "t": "The sugar, because 100% is far too much",
     "why": "In a sponge, 100% sugar is normal."
    },
    {
     "t": "The baking powder, because 2.4% is only half of the usual amount",
     "ok": true,
     "why": "5% of 250 g would be 12.5 g, and this cake has only 6 g."
    },
    {
     "t": "The eggs, because five is an odd number",
     "why": "Only the weight of the eggs matters, and 250 g is right."
    },
    {
     "t": "The flour, because 250 g doesn’t fill a cup",
     "why": "250 g is a bit more than two cups of flour, and the cups don’t matter here anyway."
    }
   ]
  }
 ],
 "codex": [
  {
   "id": "life-gluten-dough", "related": ["life-simple-bread","life-bakers-math"],
   "title": "Gluten and dough: water, hands and time",
   "aka": [
    "gluten",
    "kneading",
    "windowpane test",
    "hydration"
   ],
   "tags": [
    "baking",
    "bread"
   ],
   "checked": "2026-12",
   "summary": "How flour and water become something that stretches, and how to tell when it’s ready.",
   "levels": {
    "starter": [
     "Wheat flour has two proteins. With water they join and become **[[life-gluten|gluten]]**, a stretchy net that holds gas.",
     {
      "ol": [
       "Mix until there’s no dry flour.",
       "Fold, push, turn, for about 6 minutes. Or mix, and let time help.",
       "Pull a small piece thin. If it makes a cloudy window, it’s ready."
      ]
     },
     {
      "key": "Bread needs a strong net. Cake needs a weak one, so stop mixing early."
     }
    ],
    "builder": [
     "**[[life-hydration|Hydration]]** is water ÷ flour. About 55–60% is firm, 65–70% is soft, and 75% or more is loose and sticky.",
     "**Dough that shrinks back** needs ten minutes of rest.",
     {
      "table": [
       [
        "Flour",
        "Protein per 100 g, about",
        "Good for"
       ],
       [
        "Bread, strong",
        "12–13 g",
        "Tall loaves"
       ],
       [
        "Plain, all-purpose",
        "10–12 g",
        "Nearly everything"
       ],
       [
        "Cake, soft",
        "8–10 g",
        "Soft cakes"
       ]
      ]
     },
     {
      "warn": "Flour is raw until it’s cooked. Don’t taste dough or batter."
     }
    ],
    "pro": [
     "**Whole grain** absorbs more water, and its bran cuts the net. Start 5% wetter, and expect a lower loaf.",
     "**Fat, sugar and a lot of salt** all slow gluten down. Rich doughs need more kneading.",
     "**No gluten:** rice, corn, cassava, teff and buckwheat breads get their shape from starch, eggs, psyllium or xanthan gum. For a guest with celiac disease, use clean tools and labeled ingredients, because traces matter."
    ]
   }
  },
  {
   "id": "life-leaveners", "related": ["life-simple-bread","life-baking-fixes"],
   "title": "What makes it rise: yeast, sourdough, soda, powder, steam",
   "aka": [
    "leavening",
    "yeast",
    "baking soda",
    "baking powder",
    "sourdough",
    "bicarbonate of soda"
   ],
   "tags": [
    "baking",
    "bread"
   ],
   "checked": "2026-12",
   "summary": "Five ways to make bubbles, what each one needs, and how to tell if it still works.",
   "levels": {
    "starter": [
     "Everything that rises is full of gas.",
     {
      "table": [
       [
        "",
        "Needs"
       ],
       [
        "Yeast",
        "Time and mild warmth"
       ],
       [
        "Sourdough",
        "Regular feeding, and more time"
       ],
       [
        "Baking soda",
        "An acid"
       ],
       [
        "Baking powder",
        "Water and heat"
       ],
       [
        "Steam",
        "A very hot pan or oven"
       ]
      ]
     },
     {
      "key": "Soda and powder aren’t the same. Powder already has its acid inside."
     }
    ],
    "builder": [
     "**Yeast:** slow at 15–20 °C, steady at 26–29 °C, fast at 32–38 °C, dead at about 59 °C.",
     "**Powder:** about 5% of the flour in most cakes. **Soda:** about 0.5–1% in cakes, and 0.4–0.6% in cookies.",
     "**Tests:** powder should fizz in hot water. Soda should fizz in vinegar. Yeast should foam in barely warm water with a pinch of sugar.",
     "**Starter:** liquid on top is fine. Fuzz or color is mold, so throw it away."
    ],
    "pro": [
     "**Two stages:** double-acting powder gives about 15% of its gas in the bowl and 85% in the oven, from about 40 °C. Batter sets between 60 and 75 °C.",
     "**Dutch-process cocoa** has less acid than natural cocoa. A recipe with soda may need powder if you swap them.",
     "**An overnight rise** with packet yeast belongs in the refrigerator, and not on the counter. Sourdough protects itself with acid, and ordinary yeast dough doesn’t."
    ]
   }
  },
  {
   "id": "life-bakers-math", "related": ["life-fit-a-rule","life-simple-bread"],
   "title": "Baker’s math: percentages, scaling, cups to grams",
   "aka": [
    "baker’s percentage",
    "scaling a recipe",
    "cups to grams",
    "conversion"
   ],
   "tags": [
    "baking",
    "measuring"
   ],
   "checked": "2026-12",
   "summary": "One way to read, check and resize any baking recipe.",
   "levels": {
    "starter": [
     "The flour is always **100%**. Everything else is compared with it.",
     {
      "ex": "Weight of the ingredient ÷ weight of the flour × 100"
     },
     "To change the size: new flour ÷ old flour. Multiply **every** line by that number.",
     {
      "key": "A cup of flour can weigh 120 g or 160 g. A scale doesn’t have moods."
     }
    ],
    "builder": [
     {
      "table": [
       [
        "1 US cup",
        "About"
       ],
       [
        "Flour, spooned",
        "120 g"
       ],
       [
        "White sugar",
        "200 g"
       ],
       [
        "Butter",
        "227 g"
       ],
       [
        "Water",
        "230–240 g"
       ]
      ]
     },
     {
      "table": [
       [
        "1 level teaspoon",
        "About"
       ],
       [
        "Instant yeast",
        "3 g"
       ],
       [
        "Baking powder",
        "4 g"
       ],
       [
        "Fine salt",
        "6 g"
       ],
       [
        "Baking soda",
        "6 g"
       ]
      ]
     },
     "**Simple bread:** 100% flour, 60–70% water, 2% salt, 1% instant yeast."
    ],
    "pro": [
     "**From dough weight to flour:** add up the percentages, and divide. For 100 + 65 + 2 + 1 = 168%, 840 g of dough needs 840 ÷ 1.68 = 500 g of flour.",
     "**Round tins:** batter follows the area. (New width ÷ old width)² is the factor for the same depth.",
     "**In a spreadsheet:** `=B2*$E$2` for scaling, with the factor in E2. The dollar signs keep it in place when you copy the formula."
    ]
   }
  },
  {
   "id": "life-simple-bread", "related": ["life-gluten-dough","life-leaveners","life-bakers-math"],
   "title": "One simple bread: pan, steamer or oven",
   "aka": [
    "easy bread",
    "no-oven bread",
    "flatbread",
    "steamed buns",
    "pan bread"
   ],
   "tags": [
    "baking",
    "bread",
    "recipe"
   ],
   "checked": "2026-12",
   "summary": "300 g of flour, one dough, three ways to cook it.",
   "levels": {
    "starter": [
     {
      "table": [
       [
        "Ingredient",
        "Weight"
       ],
       [
        "Flour",
        "300 g"
       ],
       [
        "Barely warm water",
        "200 g"
       ],
       [
        "Fine salt",
        "6 g (1 teaspoon)"
       ],
       [
        "Instant yeast",
        "3 g (1 teaspoon)"
       ]
      ]
     },
     {
      "ol": [
       "Mix. Knead for about 6 minutes.",
       "Cover, and let it double: 1–2 hours.",
       "Shape, cook, and check that the inside isn’t wet."
      ]
     }
    ],
    "builder": [
     {
      "table": [
       [
        "",
        "Shape",
        "Cook"
       ],
       [
        "Pan",
        "6 balls, 10 minutes of rest, rolled 3–4 mm thick",
        "Very hot, dry pan on medium-high heat, 2–3 minutes a side, until there are brown spots"
       ],
       [
        "Steamer",
        "8 balls on paper, about 30 minutes of rising. Use only 160 g of water",
        "10–12 minutes over boiling water"
       ],
       [
        "Oven",
        "1 loaf, about 45 minutes of rising",
        "Heat the oven first, to 230 °C (450 °F). Bake for 20–25 minutes, until golden brown"
       ]
      ]
     },
     "**Poke test:** if the dent stays or fills in slowly, bake the loaf.",
     "**Done:** a loaf sounds hollow, or reaches 88 °C (190 °F) in the middle."
    ],
    "pro": [
     "**Overnight:** let the covered dough rise in the refrigerator. Shape it cold, and give it extra time before you bake it.",
     "**More flavor:** replace up to a quarter of the flour with whole wheat or rye, and add a spoon or two of water.",
     "**Active dry yeast** works too, in the same amount. It may be a little slower."
    ]
   }
  },
  {
   "id": "life-baking-fixes", "related": ["life-leaveners","life-heat-cooking"],
   "title": "Baking fixes: sunk cake, flat cookies, dense bread",
   "aka": [
    "cake sank",
    "cookies spread",
    "dense bread",
    "baking troubleshooting"
   ],
   "tags": [
    "baking",
    "fixing"
   ],
   "checked": "2026-12",
   "summary": "What you see, what probably happened, and the one thing to change.",
   "levels": {
    "starter": [
     {
      "table": [
       [
        "You see",
        "Probably",
        "Change"
       ],
       [
        "A crater in the cake",
        "Too much powder, or not baked through",
        "5% powder, and a stick test"
       ],
       [
        "Flat cookies",
        "Warm butter, or too little flour",
        "Chill the dough, weigh the flour"
       ],
       [
        "A dense loaf",
        "Too much flour, or too short a rise",
        "60–70% water, wait until doubled"
       ]
      ]
     },
     {
      "key": "Change one thing at a time. Then you’ll know what worked."
     }
    ],
    "builder": [
     "**Read the [[life-crumb|crumb]].** Big holes around a crater mean too much gas. A sticky center means too little time.",
     "**Test one cookie first.** You can still change the rest of the dough.",
     "**A cracked volcano:** the oven is too hot, so go 10–20 °C lower.",
     "**Rescues:** a crater holds fruit and cream. Dense bread makes toast and breadcrumbs. One big cookie makes bars."
    ],
    "pro": [
     "**Ovens are often wrong.** Put a thermometer in the middle, and compare it with the dial.",
     "**High places:** gas grows faster in thin air, so above about 900 m, use a little less baking powder and a slightly hotter oven.",
     "**Saving a dry dough:** flour × 0.65 is the water that you want. Subtract what’s already in it, and knead in the rest."
    ]
   }
  }
 ],
 "terms": [
  {
   "id": "life-gluten",
   "term": "Gluten",
   "def": "The stretchy net that forms when wheat flour (or rye or barley) gets wet and is mixed. It’s made of two proteins, gliadin and glutenin.",
   "codex": "life-gluten-dough"
  },
  {
   "id": "life-hydration",
   "term": "Hydration",
   "def": "The weight of the water divided by the weight of the flour, in percent. 65 g of water for 100 g of flour is 65%.",
   "codex": "life-gluten-dough"
  },
  {
   "id": "life-windowpane",
   "term": "Windowpane test",
   "def": "Stretching a small piece of dough to see if it makes a thin sheet before it tears. If it does, the gluten is ready.",
   "codex": "life-gluten-dough"
  },
  {
   "id": "life-proofing",
   "term": "Proofing (proving)",
   "def": "Letting a yeast dough rise before it’s baked. Most recipes say “until doubled.”",
   "codex": "life-leaveners"
  },
  {
   "id": "life-crumb",
   "term": "Crumb",
   "def": "The inside of a bread or cake, with all its holes.",
   "codex": "life-baking-fixes"
  },
  {
   "id": "life-leavening",
   "term": "Leavening",
   "def": "Whatever makes a dough or batter rise: yeast, sourdough, baking soda, baking powder, steam or trapped air.",
   "codex": "life-leaveners"
  },
  {
   "id": "life-sourdough-starter",
   "term": "Sourdough starter",
   "def": "A mix of flour and water with living wild yeast and bacteria. It’s fed regularly and used to raise bread.",
   "codex": "life-leaveners"
  },
  {
   "id": "life-baking-soda",
   "term": "Baking soda (bicarbonate of soda)",
   "def": "Pure sodium bicarbonate. It makes gas at once when it meets something wet and acidic.",
   "codex": "life-leaveners"
  },
  {
   "id": "life-baking-powder",
   "term": "Baking powder",
   "def": "Baking soda with dry acids already mixed in. It makes a little gas when it gets wet, and most of it in the oven.",
   "codex": "life-leaveners"
  },
  {
   "id": "life-oven-spring",
   "term": "Oven spring",
   "def": "The last quick rise of a loaf in its first minutes in the oven.",
   "codex": "life-leaveners"
  },
  {
   "id": "life-creaming",
   "term": "Creaming",
   "def": "Beating soft butter with sugar until it’s pale and full of tiny air pockets.",
   "codex": "life-baking-fixes"
  },
  {
   "id": "life-bakers-percentage",
   "term": "Baker’s percentage",
   "def": "A way to write recipes. The flour is 100%, and every other ingredient is compared with it.",
   "codex": "life-bakers-math"
  },
  {
   "id": "life-scaling-factor",
   "term": "Scaling factor",
   "def": "The number that you multiply every ingredient by to make a recipe bigger or smaller: new flour ÷ old flour.",
   "codex": "life-bakers-math"
  },
  {
   "id": "life-tare",
   "term": "Tare",
   "def": "The button that sets a scale back to zero with the bowl on it, so that you can weigh the next ingredient.",
   "codex": "life-bakers-math"
  }
 ]
});
