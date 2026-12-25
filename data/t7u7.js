/* Technology and Society · Unit 7 · Chips, cables and world politics */
ICA.addUnit({
 id:"t7u7",
 track:"t7",
 n:7,
 title:"Chips, cables and world politics",
 icon:"🛰️",
 blurb:"Behind every phone there are mines, factories, cables and governments. You’ll learn how a chip is made, who does which step, and why countries limit each other’s trade. You’ll practice reading accusations about cut cables and cyberattacks with care. At the end, you trace one phone around the world and describe a real dispute from at least three sides.",
 goals:[
  "Explain how a chip is made and which countries take part",
  "Find the chokepoint in a supply chain with three questions",
  "Give each side’s best case on export controls, minerals and buying at home",
  "Tell what is proven, claimed and still open when a cable breaks or a ministry is attacked",
  "Build a neutral timeline, and end with a view that has a condition"
 ],
 read:[
  {
   book:"csy22",
   where:"Section 5.1 “Semiconductors, Supply Chains, and the Fate of Taiwan”",
   note:"One scholar’s account of chips and politics up to early 2023."
  },
  {book:"wdr2020", where:"Section 1.1 “What is a global value chain?”"},
  {book:"ospol", where:"Section 14.3 “Sovereignty and Anarchy”"}
 ],
 checkpoint:["t7u7-q02", "t7u7-q04", "t7u7-q09", "t7u7-q12", "t7u7-q15", "t7u7-q17", "t7u7-q20", "t7u7-q23", "t7u7-q27", "t7u7-q33", "t7u7-q40", "t7u7-q47"],
 cpBank:[
  {
   id:"t7u7-cp01",
   lesson:"t7u7-l1",
   level:1,
   q:"A factory prints 400 chips on a wafer, and 100 of them don’t work. What is the yield?",
   options:[
    {t:"25 percent", why:"You found the share of broken chips: 100 of 400 is 25 percent. Yield counts the chips that work."},
    {t:"100 percent", why:"A yield of 100 percent would mean that every chip works."},
    {t:"75 percent", ok:true, why:"On this wafer, 300 of 400 chips work, and that’s 75 percent."},
    {t:"400 percent", why:"A share of the whole can’t be more than 100 percent."}
   ]
  },
  {
   id:"t7u7-cp02",
   lesson:"t7u7-l6",
   level:1,
   q:"Which sentence names a **source** and says **how sure** it is?",
   options:[
    {t:"“The agency says the group was probably behind it.”", ok:true, why:"“The agency says” is the source, and “probably” is the confidence."},
    {t:"“Everybody knows that this group was behind it.”", why:"“Everybody” isn’t a source, because you can’t ask or check everybody."},
    {t:"“The group was behind it, and that is certain.”", why:"The sentence sounds sure, but it doesn’t say who found this out."},
    {t:"“People have talked about this group for years.”", why:"This sentence doesn’t name a source, and it doesn’t claim anything clear."}
   ]
  },
  {
   id:"t7u7-cp03",
   lesson:"t7u7-l2",
   level:1,
   q:"A young company in Ghana draws a chip for solar lamps. A factory in another country prints it. What is the young company?",
   options:[
    {t:"A foundry", why:"A foundry is the factory that prints the chip."},
    {t:"A packaging plant", why:"Packaging and testing come later, after the chip is printed."},
    {t:"A refinery", why:"A refinery cleans metals. It doesn’t design chips."},
    {t:"Fabless", ok:true, why:"The company designs chips but has no factory, or “fab,” of its own."}
   ]
  },
  {
   id:"t7u7-cp04",
   lesson:"t7u7-l4",
   level:2,
   q:"Imagine that three countries mine a metal in equal parts, and one country refines nearly all of it. A minister wants more safety and opens a fourth mine. What is the weak point of this plan?",
   options:[
    {t:"A fourth mine always makes the metal more expensive", why:"When there is more of a metal, the price often goes down."},
    {t:"The metal still goes through the same refinery", ok:true, why:"The mining was already spread over three countries. Nearly all of the metal is refined in one country, so that’s the chokepoint."},
    {t:"Three mines are the largest number that is allowed", why:"There is no rule about how many mines there can be."},
    {t:"The minister should have opened a school first", why:"A school doesn’t solve the problem of supply."}
   ]
  },
  {
   id:"t7u7-cp05",
   lesson:"t7u7-l5",
   level:2,
   q:"Imagine that a power cable breaks in a storm. No ship was near it. A politician says that a rival state cut it. Which step of evidence is reached?",
   options:[
    {t:"The second: a ship was found", why:"The text says that no ship was near the cable."},
    {t:"Only the first: it is broken", ok:true, why:"The cable is broken, but no ship was found, so nothing supports the higher steps."},
    {t:"The third: it was done on purpose", why:"Nothing in the text shows that somebody wanted to break the cable."},
    {t:"The fourth: someone gave an order", why:"The politician says this, but there is no evidence for it yet."}
   ]
  },
  {
   id:"t7u7-cp06",
   lesson:"t7u7-l3",
   level:2,
   q:"“The government has announced a license rule for sensors, starting in March.” It is January. What can an exporter do today?",
   options:[
    {t:"Nothing at all, because all exports are banned", why:"With a license rule, you can still export if you get a license. And this rule hasn’t started yet."},
    {t:"Export forever without a license", why:"From March, exporters need a license."},
    {t:"Send sensors only to buyers in its own country", why:"Selling at home isn’t export, and no rule asks the exporter to do this."},
    {t:"Export as before, and prepare for the license", ok:true, why:"The rule has been announced, but it isn’t in force yet. March is close, though, so the exporter should prepare."}
   ]
  },
  {
   id:"t7u7-cp07",
   lesson:"t7u7-l7",
   level:2,
   q:"A library uses a foreign program for its catalog. Each month, it saves a copy that opens in two other programs. Its budget is small. Which advice fits best?",
   options:[
    {t:"Stay, and keep testing the exit", ok:true, why:"The library can really leave if it has to, and a change now would cost money."},
    {t:"Change at once, because the program is foreign", why:"It matters less where the program comes from. The library has a way out that works."},
    {t:"Stop saving copies, because they take time", why:"The library needs these copies if it ever wants to leave."},
    {t:"Write its own program with volunteers", why:"Writing a program is a lot of work, and the library’s problem is already small."}
   ]
  },
  {
   id:"t7u7-cp08",
   lesson:"t7u7-l8",
   level:2,
   q:"Someone writes this timeline line: “In May, the ministry finally woke up and blocked the sale.” What is the best correction?",
   options:[
    {t:"“In May, the ministry wrongly blocked the sale.”", why:"“Wrongly” adds a new judgment to the timeline."},
    {t:"“The ministry should have blocked the sale in April.”", why:"This sentence gives an opinion about what should have happened."},
    {t:"“In May, the ministry blocked the sale.”", ok:true, why:"The line still has the date, the actor and the action, but the judgment is gone."},
    {t:"“In May, something happened with a sale.”", why:"This line is neutral, but it no longer tells you who did what."}
   ]
  },
  {
   id:"t7u7-cp09",
   lesson:"t7u7-l3",
   level:3,
   q:"Country A stops selling a special glue to Country B. Only Country A makes it, and a new maker would need three years. After four years, B makes its own glue and buys none from A. What does this example show?",
   options:[
    {t:"Export controls never have any effect at all", why:"Country B had no glue for about three years, so the control did have an effect."},
    {t:"Country B had no reason to make its own glue", why:"Country B was cut off from the glue, so it had a good reason to make its own."},
    {t:"A chokepoint can give power now and lose it later", ok:true, why:"The control hurts B at first, but it also gives B a reason to make its own glue."},
    {t:"A chokepoint stays the same forever", why:"After four years, B no longer needed A’s glue."}
   ]
  },
  {
   id:"t7u7-cp10",
   lesson:"t7u7-l8",
   level:3,
   q:"Two reports about a closed factory agree on every date. One says, “Workers saved from foreign control.” The other says, “Investor robbed of its property.” What is the best way to compare them?",
   options:[
    {t:"Keep the dates, and treat both titles as claims or values", ok:true, why:"Both reports agree on the dates, so you can rely on them more. The titles show two different views."},
    {t:"Throw both away, because they disagree", why:"The reports do agree on useful facts, such as the dates."},
    {t:"Mix the titles into “Investor saved from workers”", why:"With this title, you’d tell a third story that neither report told."},
    {t:"Believe the one that was published first", why:"A report isn’t right because it was published first."}
   ]
  },
  {
   id:"t7u7-cp11",
   lesson:"t7u7-l6",
   level:3,
   q:"After a cable breaks, a government says, “We’re highly confident that State Z ordered it, but the evidence is secret.” What is the most careful reaction?",
   options:[
    {t:"Reject it, because secret evidence is always false", why:"The claim may be true, but you can’t check it yourself."},
    {t:"Accept it, because governments use the word “confident”", why:"The word “confident” sounds strong, but it isn’t evidence."},
    {t:"Wait until the cable is repaired, because then we’ll know", why:"Even after the repair, nobody will know from the cable who gave an order."},
    {t:"Take it seriously, and look for others who have checked it", ok:true, why:"There can be good reasons to keep evidence secret. But the government is still asking you to trust it."}
   ]
  },
  {
   id:"t7u7-cp12",
   lesson:"t7u7-l7",
   level:3,
   q:"An army relies on one foreign satellite service. An adviser says, “Let’s find out what we would do if it stopped tomorrow.” Which two ideas does the adviser join?",
   options:[
    {t:"The yield of a factory, and the wavelength of light", why:"These two ideas explain how chips are made."},
    {t:"The third chokepoint question, and a tested exit", ok:true, why:"The adviser asks how soon the army would notice a stop and whether it could change to something else."},
    {t:"A quota on exports, and a ban on raw ore", why:"These are ways for a country to keep more of the value of its minerals."},
    {t:"The flag state of a ship, and the cost of a wafer", why:"Neither of these ideas helps with a satellite service."}
   ]
  }
 ],
 lessons:[
  {
   id:"t7u7-l1",
   title:"What a chip is, and why it’s hard to make",
   minutes:55,
   hook:{
    q:"The machine that prints the finest patterns on chips needs a special kind of light. How does it make that light?",
    options:["With a very strong LED lamp", "By hitting tiny drops of melted tin with a laser", "By collecting sunlight with mirrors on the roof", "With a radio antenna the size of a hand"],
    answer:1,
    reveal:"**A laser hits falling drops of tin, tens of thousands of times each second.** Each hit makes a tiny, very hot cloud that gives off the light. One company in the Netherlands makes these machines. To see why anyone would go to such trouble, you first need to know what a chip is."
   },
   goals:[
    "Explain in plain words what a chip does and how one is made",
    "Say why a shorter wavelength of light helps to print smaller patterns",
    "Calculate how many good chips a factory gets, and why that decides the price",
    "Judge whether a job needs the newest kind of chip or an older one"
   ],
   learn:[
    {
     h:"Drops of tin",
     body:[
      {
       lead:"Inside a machine made by the Dutch company ASML, drops of melted tin fall through an empty space. A laser hits each one, and then hits it again."
      },
      "According to the company, this happens about 50,000 times a second. The tin becomes a cloud far hotter than the surface of the Sun. It gives off a kind of light that people can’t see, called extreme ultraviolet light, or EUV.",
      "Even air would swallow this light, so the machine works in a vacuum. Glass would swallow it too, so there are no lenses. Very smooth mirrors guide the light onto a slice of silicon and draw a pattern on it.",
      "A Reuters headline called the machine a 250-million-dollar “printer”. Governments argue about who may buy one, and Lesson 3 is about that. But first: what is being printed?"
     ]
    },
    {
     h:"A chip is a crowd of switches",
     body:[
      "A **chip** is a small piece of material, usually silicon, with electric circuits built into its surface. Its most important part is the **transistor**, a switch with no moving parts. A small voltage turns it on or off. On and off can stand for 1 and 0. With enough switches you can add numbers, store a photo or run a program.",
      "Silicon is a **semiconductor**. On its own, it carries electricity badly. Add tiny amounts of other elements in the right places, and you can control when and where it carries electricity. A modern phone processor has billions of these switches.",
      "Not all chips do the same work:",
      {
       table:[
        ["Kind", "What it does", "Where you might meet one"],
        ["**Logic**", "Calculates and makes decisions", "The processor in a phone or laptop"],
        ["**Memory**", "Stores information", "The storage in a phone, a memory card"],
        ["**Analog and power**", "Handles real-world signals and electricity", "A charger, a microphone, a car window motor"]
       ]
      },
      "How a processor works inside a computer is explained in {{cpu}}. This lesson is about how such things can be made at all."
     ]
    },
    {
     h:"Printing with light",
     body:[
      "Making chips works a little like printing photos. The main step is called **[[tas-lithography|lithography]]**: using light to draw a pattern on a surface. The work starts with a thin, round slice of very pure silicon, called a **[[tas-wafer|wafer]]**.",
      {
       fig:"<svg viewBox='0 0 340 392'><defs><marker id='t7u7l1-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-soft' x='60' y='8' width='220' height='40' rx='8' stroke-width='2'/><text x='170' y='32.5' text-anchor='middle'>A round slice of silicon</text><path class='d-ink' d='M170 50V68' fill='none' stroke-width='2' marker-end='url(#t7u7l1-a)'/><rect class='d-gold' x='60' y='72' width='220' height='54' rx='8' stroke-width='2'/><text x='170' y='95' text-anchor='middle'>1. Cover it with a layer</text><text x='170' y='112' text-anchor='middle'>that reacts to light</text><path class='d-ink' d='M170 128V146' fill='none' stroke-width='2' marker-end='url(#t7u7l1-a)'/><rect class='d-gold' x='60' y='150' width='220' height='54' rx='8' stroke-width='2'/><text x='170' y='173' text-anchor='middle'>2. Shine light on it,</text><text x='170' y='190' text-anchor='middle'>in a pattern</text><path class='d-ink' d='M170 206V224' fill='none' stroke-width='2' marker-end='url(#t7u7l1-a)'/><rect class='d-gold' x='60' y='228' width='220' height='54' rx='8' stroke-width='2'/><text x='170' y='251' text-anchor='middle'>3. Wash, cut and add</text><text x='170' y='268' text-anchor='middle'>material, by the pattern</text><path class='d-ink' d='M170 284V302' fill='none' stroke-width='2' marker-end='url(#t7u7l1-a)'/><rect class='d-gold' x='60' y='306' width='220' height='40' rx='8' stroke-width='2'/><text x='170' y='330.5' text-anchor='middle'>4. Measure, clean, go on</text><path class='d-ink' d='M280 326H312V99' fill='none' stroke-width='2'/><path class='d-ink' d='M312 99H284' fill='none' stroke-width='2' marker-end='url(#t7u7l1-a)'/><text class='s' x='170' y='368' text-anchor='middle'>Repeat for each layer, dozens of times.</text><text class='s' x='170' y='385' text-anchor='middle'>Then cut the slice into single chips.</text></svg>",
       alt:"A loop with four steps. A round slice of silicon is covered with a layer that reacts to light. Light puts a pattern on it. Then the slice is washed, cut and given new material, following the pattern. Then it is measured and cleaned, and the loop starts again for the next layer. This is repeated dozens of times. At the end the slice is cut into single chips.",
       cap:"One layer at a time. Each layer must fit exactly on the one below."
      },
      "Each trip around the loop adds one layer, and an advanced chip has dozens of layers. The full process has hundreds of steps and takes months. A single speck of dust can ruin a chip, so the work happens in rooms with extremely clean air. Such a factory is called a **fab**.",
      "Why do so many people work on something so small? Because small switches are faster, and they need less electricity. When the switches shrink, the same slice holds more chips, or each chip can do more. That simple idea has driven the industry for more than sixty years."
     ]
    },
    {
     h:"Why the light matters",
     body:[
      "Imagine drawing a map of your street with a thick marker. The houses run together. With a fine pen, every door is clear. Light has a “thickness” too: its **wavelength**. A shorter wavelength can draw finer lines.",
      {
       table:[
        ["Light", "Wavelength", "Used for"],
        ["Red light, which we can see", "About 700 nanometers", "Not for printing chips"],
        ["Deep ultraviolet (DUV)", "193 nanometers (a common kind)", "Most layers of most chips"],
        ["Extreme ultraviolet (EUV)", "13.5 nanometers", "The finest layers of the most advanced chips"]
       ]
      },
      "A nanometer is one millionth of a millimeter. Engineers use clever tricks to draw lines much thinner than the wavelength of DUV light. Each trick adds steps, time and possible mistakes. EUV can do some of that work in one step.",
      {
       tip:"You’ll read about “3-nanometer chips”. Today, this is the name of a generation of technology. It isn’t the measured size of any one part. A smaller number means newer and denser, and that is all it tells you."
      }
     ]
    },
    {
     h:"Your turn 1: count the good chips",
     body:[
      "A factory never gets 100 percent good chips. The share that works is called the **[[tas-yield|yield]]**. Imagine two factories. Each one makes wafers that cost $6,000, with room for 300 chips on each.",
      {
       table:[
        ["", "Factory A", "Factory B"],
        ["Chips on a wafer", "300", "300"],
        ["Yield", "50 percent", "80 percent"],
        ["Cost of a wafer", "$6,000", "$6,000"]
       ]
      },
      {
       ol:["How many good chips does each factory get from one wafer?", "What does one good chip cost in each factory?", "Suppose both sell a chip for $30. Who can stay in business?"]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["", "Factory A", "Factory B"],
        ["Good chips", "300 × 0.5 = 150", "300 × 0.8 = 240"],
        ["Cost of one good chip", "$6,000 ÷ 150 = $40", "$6,000 ÷ 240 = $25"],
        ["Selling at $30", "Loses $10 on each", "Earns $5 on each"]
       ]
      },
      "Suppose both factories have the same machines. Then the difference is experience: a great many small settings that a team has learned to get right. This is why **buying the machine isn’t enough**. A country can pay for a building in a few years. The know-how grows slowly, in people who have solved the same kind of problem many times."
     ]
    },
    {
     h:"Newest isn’t always best",
     body:[
      "News stories are mostly about the finest chips, used in new phones and in data centers for AI. But most devices need chips of an older kind, often called **mature** chips. They’re cheaper and well tested, and many are built to survive heat, cold and shaking. A washing machine doesn’t need a phone processor.",
      "They are also easy to forget. In 2021, carmakers in several countries had to stop work because simple, cheap chips were missing. Something similar happened in October 2025, and that story is in Lesson 8.",
      {h:"Your turn 2"},
      "Which kind would you choose, newest or mature? Give one reason for each: (a) the part of a car that controls the windows, (b) a computer that trains a large AI model, (c) a medical pump that must work for fifteen years, (d) the processor of a thin phone with a small battery."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       table:[
        ["Job", "Good choice", "Reason"],
        ["(a) Car windows", "Mature", "It’s a simple job, in heat and cold, at a low price"],
        ["(b) Training AI", "Newest", "It needs a huge number of calculations for each unit of electricity"],
        ["(c) Medical pump", "Mature", "A long, known record of working matters more than speed"],
        ["(d) Thin phone", "Newest", "Denser chips do more work with less battery"]
       ]
      },
      "If you gave another answer with a good reason, that’s fine. Ask what the job needs before you ask what is newest. The same question helps when someone says that a country “can’t make chips”: **which chips, and for what?**"
     ]
    },
    {
     h:"Where you’ll see this, and common mistakes",
     body:[
      {
       list:[
        "**In a phone advertisement:** “made with a 3-nanometer process” tells you the generation. It doesn’t tell you whether you need it.",
        "**In the news:** “a new chip factory will open” often means years until the first good chips.",
        "**In your kitchen:** a microwave, a scale and a coffee machine probably all contain mature chips."
       ]
      },
      {
       table:[
        ["Mistake", "Closer to the truth"],
        ["Silicon is rare, so chips are expensive", "Silicon is one of the most common elements on Earth. Purity, machines and know-how cost the money"],
        ["With enough money, any country can make the best chips next year", "Money buys buildings and machines. Good yield takes years of practice"],
        ["An older chip is a bad chip", "For many jobs, it’s the better choice"],
        ["One company or country makes chips alone", "Lesson 2 shows how many it takes"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["tas-lithography", "tas-wafer", "tas-yield", "system-on-chip"]}]}
   ],
   try:[
    {
     id:"t7u7-l1-x1",
     after:1,
     type:"mcq",
     q:"What does a single transistor do?",
     options:[
      {t:"It stores one whole photo or one song", why:"You need several switches to store even one letter. A photo needs millions."},
      {t:"It works as a tiny electric switch", ok:true, why:"A small voltage turns the transistor on or off. Billions of them together can calculate and store information."},
      {t:"It cools the chip when a program is running", why:"Metal parts and fans around the chip cool it."},
      {t:"It draws the pattern on the silicon with light", why:"Lithography draws the pattern with light. A transistor is a part of the result."}
     ]
    },
    {
     id:"t7u7-l1-x2",
     after:2,
     type:"order",
     q:"Put these steps of making a chip in order.",
     items:[
      {t:"A slice of very pure silicon is prepared", why:"Everything else is built on this slice, so you need it first."},
      {t:"The slice gets a layer that reacts to light", why:"Without this layer, the light would leave no mark."},
      {t:"Light puts a pattern on the layer", why:"The pattern shows where material will be cut away or added in the next step."},
      {t:"Material is cut away or added, following the pattern", why:"Now the pattern becomes a real structure. Then the same steps start again for the next layer."},
      {t:"The finished slice is cut into single chips", why:"The slice is cut only when all the layers are finished."}
     ]
    },
    {
     id:"t7u7-l1-x3",
     after:3,
     type:"mcq",
     q:"Why does EUV light help to print the finest patterns?",
     options:[
      {t:"It is much brighter than the light of the Sun", why:"Brighter light makes the work faster, but it doesn’t make the lines finer."},
      {t:"It passes through glass more easily than other light", why:"Glass actually swallows EUV light, so the machine has to use mirrors."},
      {t:"It melts the silicon into the right shape", why:"The light changes only a thin layer on top. It doesn’t melt the silicon."},
      {t:"Its wavelength is much shorter", ok:true, why:"EUV light has a wavelength of 13.5 nanometers instead of 193, so it can draw finer lines, like a finer pen."}
     ]
    },
    {
     id:"t7u7-l1-x4",
     after:5,
     type:"number",
     q:"Imagine a wafer with room for 500 chips. It costs $9,000, and the yield is 60 percent. What does one good chip cost, in dollars?",
     answer:30,
     tol:0.01,
     unit:"dollars",
     why:"The wafer gives you 500 × 0.6 = 300 good chips. $9,000 ÷ 300 = **$30**.",
     wrongs:[
      {v:18, tol:0.01, why:"You divided $9,000 by all 500 chips. That includes the broken ones, and nobody can sell those."},
      {v:45, tol:0.01, why:"You divided $9,000 by 200, but that’s the number of broken chips."}
     ],
     hint2:"First find the number of good chips. Then divide the cost by it."
    },
    {
     id:"t7u7-l1-x5",
     after:7,
     type:"sort",
     q:"Which jobs need the newest chips, and which work well with mature ones?",
     buckets:["Newest", "Mature"],
     items:[
      {t:"Training a large AI model", b:0, why:"Training needs an enormous number of calculations, and electricity is a large part of the cost."},
      {t:"A thin phone that also films in high quality", b:0, why:"The chip has to do a lot of work with a small battery."},
      {t:"A supercomputer for weather forecasts", b:0, why:"The computer has to finish a huge number of calculations before the weather arrives."},
      {t:"The motor of a garage door", b:1, why:"The motor has a simple job, and its chip must be cheap and strong."},
      {t:"A thermostat on a wall", b:1, why:"A thermostat only measures the temperature a few times a minute."},
      {t:"The brake sensor in a truck", b:1, why:"The sensor must work for years in heat, cold and dirt. So a kind of chip that has worked well for a long time is the best choice here."}
     ]
    },
    {
     id:"t7u7-l1-x6",
     after:5,
     type:"mcq",
     q:"Imagine this news line: “Country X buys the most advanced chip machine, so it will lead the world next year.” What is the main weakness?",
     options:[
      {t:"It forgets the experience that good yield needs", ok:true, why:"A team needs years to learn the right settings. If you only buy the machine, you get few good chips."},
      {t:"It forgets that nobody buys advanced chips today", why:"Companies that make phones or run data centers buy advanced chips in large numbers."},
      {t:"It says “machine”, but chips are carved by hand", why:"The parts are far too small to carve by hand. Chips are printed with light."},
      {t:"It says “the world”, but chips are used in only a few countries", why:"People use chips everywhere, so this isn’t the weak point."}
     ]
    },
    {
     id:"t7u7-l1-x7",
     after:8,
     type:"explain",
     q:"A friend says, “Silicon comes from sand. Why can’t every country just make its own chips?” Explain it kindly in plain words.",
     size:"3–5 sentences",
     model:"You’re right that silicon is common. The hard part is what comes after. The silicon must be extremely pure, and then a factory adds dozens of layers, each one printed with light and placed exactly on top of the last. One speck of dust can ruin a chip. The best machines cost hundreds of millions of dollars, and teams need years to learn how to get enough good chips from each slice. More countries can make simpler chips, and those are useful for cars and machines.",
     points:["Agrees that silicon is common", "Names at least two hard parts, such as purity, layers, machines or experience", "Says that not all chips are the same", "Uses no unexplained technical word"]
    }
   ],
   apply:{
    intro:"Find the chips around you. You don’t need to open anything, and you don’t need a special device.",
    tasks:[
     {
      t:"A chip walk",
      how:[
       "Choose one room. List five things in it that probably contain a chip. A clue: it has a button, a display, a battery or a plug, and it reacts to something.",
       "For each one, write what the chip has to do: calculate, remember, or handle electricity and signals.",
       "Write “newest” or “mature” next to each, with a reason of five words or fewer.",
       "Choose one thing. What would stop in your day if nobody could buy that chip for six months?"
      ],
      write:"Five things… What each chip does… Newest or mature, and why… If one was missing for six months…"
     }
    ],
    proof:"A list of five things with chips, each with its job and a reason, and one sentence about a missing chip."
   },
   read:[
    {
     book:"csy22",
     where:"Section 5.1.2 “The Global Semiconductor Industry”",
     note:"One page: three kinds of chips and the main steps. British spelling."
    },
    {book:"ics", where:"Section 5.1.4 “Hardware Organization of Systems”", note:"Where chips fit inside a computer."}
   ],
   sources:[
    {
     t:"ASML, Light and lasers: how the light for chip printing is made (company page)",
     url:"https://www.asml.com/en/technology/lithography-principles/light-and-lasers"
    },
    {
     t:"ASML, How microchips are made (company page)",
     url:"https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made"
    },
    {
     t:"imec, How are microchips made? (Belgian research center)",
     url:"https://www.imec-int.com/en/what-we-offer/semiconductor-education-and-workforce-development/microchips/how-are-microchips-made"
    },
    {
     t:"Reuters (copy on Yahoo Finance), Explainer: The $250 million ASML “printer” behind Nvidia’s chips",
     url:"https://finance.yahoo.com/news/explainer-250-million-asml-printer-050227041.html"
    },
    {
     t:"Samuel George, Semiconductors, Supply Chains, and the Fate of Taiwan, in China Story Yearbook: Chains (ANU Press, 2023)",
     url:"https://press.anu.edu.au/publications/series/china-story-yearbook/chains"
    }
   ]
  },
  {
   id:"t7u7-l2",
   title:"The chip supply chain, country by country",
   minutes:55,
   hook:{
    q:"In September 2024, a storm hit a small mountain town in the United States. Why did chip makers all over the world watch the news?",
    options:["The town has the world’s largest chip factory", "The town’s mines supply a very pure stone that chip making needs", "The town’s internet cable connects America with Asia", "The town is the home of a famous chip designer"],
    answer:1,
    reveal:"**Its mines supply very pure quartz.** Melted silicon is held in pots made of this stone. Spruce Pine in North Carolina is one of very few places that sell it. The mines were working again within weeks. The question stayed: how many towns like this are there?"
   },
   goals:["Name the main steps between an idea and a finished chip, with places for each", "Explain what a foundry and a fabless company do", "Use three questions to find a chokepoint in any supply chain", "Weigh the reasons for and against bringing production home"],
   learn:[
    {
     h:"The stone for the silicon pots",
     body:[
      {
       lead:"Late in September 2024, the rain of Hurricane Helene flooded towns in the mountains of North Carolina. One of them was Spruce Pine, home to a few thousand people."
      },
      "The town has two quartz mines. Their quartz is so pure that it’s used to make the pots, called crucibles, in which silicon is melted. If the pot isn’t pure, the silicon isn’t either, and the chips fail.",
      "For days, there was no electricity and the roads were broken. Headlines asked if a small town could stop the world’s chip industry. The largest mine started again in October, and factories had some stock. This time, the chain held.",
      "The people of Spruce Pine had lost homes and neighbors. For the rest of the world, the storm showed something else: a phone depends on places that most of its owners have never heard of. This lesson walks along the whole chain."
     ]
    },
    {
     h:"Six steps, many countries",
     body:[
      {
       fig:"<svg viewBox='0 0 340 430'><defs><marker id='t7u7l2-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-lup' x='14' y='8' width='312' height='46' rx='8' stroke-width='2'/><text x='170' y='27' text-anchor='middle'>Design and design software</text><text class='s' x='170' y='44' text-anchor='middle'>United States, United Kingdom, India</text><path class='d-ink' d='M170 56V72' fill='none' stroke-width='2' marker-end='url(#t7u7l2-a)'/><rect class='d-soft' x='14' y='76' width='312' height='46' rx='8' stroke-width='2'/><text x='170' y='95' text-anchor='middle'>Pure silicon and chemicals</text><text class='s' x='170' y='112' text-anchor='middle'>Japan, Germany, South Korea</text><path class='d-ink' d='M170 124V140' fill='none' stroke-width='2' marker-end='url(#t7u7l2-a)'/><rect class='d-soft' x='14' y='144' width='312' height='46' rx='8' stroke-width='2'/><text x='170' y='163' text-anchor='middle'>Machines</text><text class='s' x='170' y='180' text-anchor='middle'>Netherlands, Japan, United States</text><path class='d-ink' d='M170 192V208' fill='none' stroke-width='2' marker-end='url(#t7u7l2-a)'/><rect class='d-gold' x='14' y='212' width='312' height='46' rx='8' stroke-width='2'/><text x='170' y='231' text-anchor='middle'>Making the chips</text><text class='s' x='170' y='248' text-anchor='middle'>Taiwan, South Korea, China, US, Japan</text><path class='d-ink' d='M170 260V276' fill='none' stroke-width='2' marker-end='url(#t7u7l2-a)'/><rect class='d-sage' x='14' y='280' width='312' height='46' rx='8' stroke-width='2'/><text x='170' y='299' text-anchor='middle'>Packaging and testing</text><text class='s' x='170' y='316' text-anchor='middle'>China, Taiwan, Malaysia, Philippines</text><path class='d-ink' d='M170 328V344' fill='none' stroke-width='2' marker-end='url(#t7u7l2-a)'/><rect class='d-rose' x='14' y='348' width='312' height='46' rx='8' stroke-width='2'/><text x='170' y='367' text-anchor='middle'>Into a finished device</text><text class='s' x='170' y='384' text-anchor='middle'>China, India, Vietnam, Mexico</text><text class='s' x='170' y='416' text-anchor='middle'>Main places only. Many others take part.</text></svg>",
       alt:"Six steps from top to bottom with example places. Design and design software: United States, United Kingdom, India. Pure silicon and chemicals: Japan, Germany, South Korea. Machines: Netherlands, Japan, United States. Making the chips: Taiwan, South Korea, China, United States, Japan. Packaging and testing: China, Taiwan, Malaysia, Philippines. Into a finished device: China, India, Vietnam, Mexico.",
       cap:"One chip can cross many borders before it reaches a shop."
      },
      "Look closely at a few of these places:",
      {
       list:[
        "**United States:** many of the largest design companies, and most of the special software for drawing chips.",
        "**Netherlands and Germany:** ASML is the only maker of EUV machines. The mirrors and the laser inside them come from German companies.",
        "**Japan:** many of the special chemicals, the silicon slices and important machines.",
        "**Taiwan:** TSMC makes most of the world’s most advanced logic chips for other companies.",
        "**South Korea:** Samsung and SK Hynix are leaders in memory chips.",
        "**China:** a very large maker of mature chips, a leader in packaging, and the place where much of the world’s electronics is put together.",
        "**Malaysia:** decades of experience in packaging and testing, especially around Penang.",
        "**India:** tens of thousands of chip engineers who design for companies worldwide, and new factories with state support."
       ]
      },
      "Global value chains, and who earns most in them, are the topic of {{global-value-chains}}. Here we ask a different question: what happens when one step stops?"
     ]
    },
    {
     h:"Who draws, and who prints?",
     body:[
      "Until the 1980s, most chip companies did everything themselves. In 1987, Morris Chang founded TSMC in Taiwan with another idea: a factory that makes only other people’s designs and never sells chips under its own name.",
      {
       table:[
        ["Kind of company", "What it does", "Example"],
        ["**[[tas-fabless|Fabless]]**", "Designs chips and owns no factory", "Nvidia, Qualcomm (US), MediaTek (Taiwan)"],
        ["**[[tas-foundry|Foundry]]**", "Makes chips that others designed", "TSMC (Taiwan), SMIC (China), GlobalFoundries (US)"],
        ["**Does both**", "Designs and makes its own chips", "Samsung (South Korea), Infineon (Germany), Intel (US)"]
       ]
      },
      "It works like books. A writer doesn’t need a printing press, and a printer doesn’t need to write novels. A small team with a good idea can order chips without paying billions of dollars for a factory.",
      "There is another side. When most writers use the same printer, a problem at that printer becomes everyone’s problem.",
      "After the chips are made, they still need **[[tas-chip-packaging|packaging]]**: each one is put in a protective case, connected to tiny contacts and tested. It used to be called the simple end of the work. For AI chips, it’s now one of the hard parts."
     ]
    },
    {
     h:"Three questions for a chokepoint",
     body:[
      "A **[[tas-chokepoint|chokepoint]]** in a supply chain is a step that many depend on and few can do. The word first meant a narrow passage for ships. You can find one with three questions:",
      {
       ol:["**How many** can do this step well?", "**How long** would it take to replace them?", "**How soon** would others notice if it stopped?"]
      },
      {
       table:[
        ["Step", "How many?", "How long to replace?", "How soon noticed?"],
        ["EUV machines", "One company", "Many years", "Slowly: the old machines keep running"],
        ["The most advanced logic chips", "Very few", "Years", "Within weeks or months"],
        ["A plastic case for a phone", "Hundreds", "Weeks", "Hardly at all"]
       ]
      },
      "A chokepoint isn’t anyone’s evil plan. It usually grows because one place became very good at something, and buying from the best is cheaper. But it gives power to whoever controls it, and it makes everyone nervous about storms, accidents and politics."
     ]
    },
    {
     h:"Your turn 1: test three steps",
     body:[
      {h:"Your turn 1"},
      "Imagine a company that makes hearing aids. Its team writes down three things it buys. Use the three questions. Which one is a chokepoint, and what could the company do about it?",
      {
       ol:[
        "**Batteries:** nine makers in five countries. Changing takes two weeks.",
        "**A special sound chip:** one maker. A new chip would need two years of design and tests. The company has enough for five weeks.",
        "**Printed boxes:** four printers in the same city."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["What it buys", "How many?", "How long?", "How soon?"],
        ["Batteries", "Nine", "Two weeks", "Soon, but it’s easy to change"],
        ["Sound chip", "One", "Two years", "After five weeks"],
        ["Boxes", "Four", "Days", "Almost never a danger"]
       ]
      },
      {
       ex:"The sound chip is the chokepoint. We can’t replace it quickly, so we should keep more in stock, perhaps for six months. We should also ask the maker whether it can produce the chip in a second factory. For the next model, we could design the board so that two different chips fit.",
       label:"Model answer"
      },
      "Did you notice the boxes? Four printers sound safe, but they’re all in one city. A flood could stop all four. Counting suppliers isn’t enough: **ask what they share**."
     ]
    },
    {
     h:"Should production come home?",
     body:[
      "Governments have started to pay for chip factories. The US CHIPS and Science Act of 2022 gave about 52.7 billion dollars, most of it for building factories. China, Japan, South Korea, India and the European Union have programs too. Is that wise? Serious people disagree.",
      {
       table:[
        ["The case for paying", "The case against paying"],
        ["Chips are needed for hospitals, cars and defense. A country shouldn’t depend on one island or one company for them.", "Full independence is an illusion. A factory at home still needs machines, chemicals and stones from abroad."],
        ["Other governments pay already. Without support, factories will go where the money is.", "If everyone pays, companies collect money for things they would have built anyway."],
        ["It’s like insurance. You pay every year, and you hope that you never need it.", "Insurance has a price. Chips may cost more, and the same money could go to schools or health."],
        ["Skilled jobs and research grow around a factory.", "A few thousand jobs for billions of dollars is a high price for each job."]
       ]
      },
      "Both sides agree that the risk is real. They disagree about how large it is and how best to lower it: at home, with friends, or with larger stocks. **What could change a mind?** For example: what a chip costs from a supported factory after ten years, or how a country with only large stocks came through the next shortage."
     ]
    },
    {
     h:"Your turn 2: what kind of sentence?",
     body:[
      {h:"Your turn 2"},
      "People in this debate mix facts, predictions and values. Decide which is which: (a) “The CHIPS Act was signed in 2022.” (b) “Without support, no new factory will be built here before 2035.” (c) “A country should be able to make the things it can’t live without.”"
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       table:[
        ["Sentence", "Kind", "How to talk about it"],
        ["(a)", "A fact", "Look it up"],
        ["(b)", "A prediction", "Ask what it’s based on, and what happened in similar cases"],
        ["(c)", "A value", "Ask what the person would give up for it, and which things they mean"]
       ]
      },
      "Two people can agree on every fact and still disagree about (c). That’s normal. It helps to say, “We agree on the numbers. We care about different things.”"
     ]
    },
    {
     h:"Where you’ll see this, and common mistakes",
     body:[
      {
       list:[
        "**On the back of a device:** “Assembled in Vietnam” names the last step only.",
        "**In your country’s news:** “a new packaging plant” is about the step after the chip is made.",
        "**When something is sold out:** the missing part may cost less than a cup of coffee."
       ]
      },
      {
       table:[
        ["Mistake", "Closer to the truth"],
        ["“Made in” tells you where a product comes from", "It often names the last of many steps"],
        ["Taiwan makes all the world’s chips", "It leads in advanced logic chips. Memory and mature chips come from many places"],
        ["More suppliers always means more safety", "Only if one event can’t stop them all"],
        ["Poorer countries only do simple work in this chain", "Engineers in India and Malaysia, for example, design and test advanced chips"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["tas-fabless", "tas-foundry", "tas-chip-packaging", "tas-chokepoint", "global-value-chain"]}]}
   ],
   try:[
    {
     id:"t7u7-l2-x1",
     after:1,
     type:"order",
     q:"Put the steps of the chip chain in order, from the idea to your pocket.",
     items:[
      {t:"Engineers draw the design with special software", why:"The factory can’t print anything before there is a design."},
      {t:"A factory prints the design on a wafer, layer by layer", why:"The foundry needs the finished design before it can start."},
      {t:"The wafer is cut, and each chip is packed and tested", why:"A bare chip is too delicate to use, so it has to be packed first."},
      {t:"The chip is put on a board inside a phone", why:"Here the finished chip becomes part of a device."},
      {t:"The phone is sold in a shop", why:"The buyer sees only this last step."}
     ]
    },
    {
     id:"t7u7-l2-x2",
     after:2,
     type:"match",
     q:"Match each company with its kind of work.",
     pairs:[
      ["A company designs a chip for smart watches and orders it from others", "Fabless", "This company has designers but no factory."],
      ["A factory prints chips for sixty different customers", "Foundry", "The factory prints chips that its customers have designed."],
      ["A carmaker’s supplier draws its own power chips and makes them in its own plant", "Does both", "The design and the production are in one company."],
      ["A plant puts finished chips in cases and checks each one", "Packaging and testing", "The plant gets the chips after they’ve been printed."]
     ]
    },
    {
     id:"t7u7-l2-x3",
     after:3,
     type:"mcq",
     q:"A bakery buys flour from one of twelve mills, and yeast from the only maker in the region. New yeast from elsewhere takes four months to approve. Where is the chokepoint?",
     options:[
      {t:"The flour, because the bakery uses much more of it", why:"The bakery uses more flour, but eleven other mills could deliver it."},
      {t:"The flour and the yeast, because bread needs both", why:"The bakery needs both, but only one of them is hard to replace."},
      {t:"There is none, because a bakery isn’t a technology company", why:"A bakery has a supply chain too, and you can ask the three questions about any supply chain."},
      {t:"The yeast", ok:true, why:"There is only one maker, a replacement takes four months, and the bakery would have no bread within days."}
     ]
    },
    {
     id:"t7u7-l2-x4",
     after:8,
     type:"sort",
     q:"Is each sentence a fact that you could look up, a prediction, or a value?",
     buckets:["Fact", "Prediction", "Value"],
     items:[
      {t:"TSMC was founded in 1987.", b:0, why:"You can look up the year in a record."},
      {t:"The US CHIPS and Science Act was signed in 2022.", b:0, why:"You can check the date in the law itself."},
      {t:"In ten years, chips from the new factory will be as cheap as imported ones.", b:1, why:"Nobody can know this yet, so ask what the prediction is based on."},
      {t:"Without public money, the company will build abroad.", b:1, why:"This may be likely, but it’s about the future."},
      {t:"Safety is worth a higher price.", b:2, why:"The sentence says what matters more, and facts alone can’t settle that."},
      {t:"Public money should go to schools before factories.", b:2, why:"The sentence says what a society should put first."}
     ]
    },
    {
     id:"t7u7-l2-x5",
     after:5,
     type:"number",
     q:"Imagine that a company needs 2,000 special chips a week. It has 26,000 in stock. If the only supplier stops today, after how many weeks is the stock empty?",
     answer:13,
     tol:0,
     unit:"weeks",
     why:"The stock lasts for 26,000 ÷ 2,000 = **13 weeks**. If a replacement needs two years, 13 weeks is a warning.",
     wrongs:[
      {v:12, tol:0, why:"Check your division: 12 × 2,000 is only 24,000."},
      {v:52000000, tol:0, why:"You multiplied the two numbers. Divide the stock by the number of chips used in one week."}
     ],
     hint2:"Divide the stock by the number used each week."
    },
    {
     id:"t7u7-l2-x6",
     after:6,
     type:"mcq",
     q:"Which of these is the **strongest** argument that a serious opponent of chip subsidies would make?",
     options:[
      {t:"A factory at home still needs foreign machines and materials", ok:true, why:"This argument asks whether the money really buys the independence that supporters promise."},
      {t:"Chips aren’t important in modern life, so supply doesn’t matter", why:"Serious opponents agree that chips matter. This is a weak version of their view."},
      {t:"The people who support subsidies don’t love their country", why:"This attacks the people who support subsidies and doesn’t answer their argument."},
      {t:"Factories are ugly, and nobody wants to see one from a window", why:"Some neighbors may feel this way, but it isn’t the main argument against subsidies."}
     ]
    },
    {
     id:"t7u7-l2-x7",
     after:6,
     type:"explain",
     q:"Choose the side on chip subsidies that you agree with **less**. Write its best argument in three to five sentences, so that its supporters would say, “Yes, that’s what we mean.”",
     size:"3–5 sentences",
     model:"Supporters of public money for chip factories say that some goods are too important to leave to chance. Hospitals, cars and power stations stop without chips, and a large share of the best ones come from one small region. A storm, an earthquake or a conflict could cut that supply for months. They see the money as insurance: it costs something every year, and its value shows only in a crisis. They also point out that other governments already pay, so a country that does nothing will lose its factories.",
     points:["Names the main reason, not a weak or silly one", "Uses words that the other side would accept", "Gives a concrete example or fact", "Doesn’t add “but they’re wrong”"]
    }
   ],
   apply:{
    intro:"Look for a chokepoint in something ordinary: a school kitchen, a hair salon, a sports club, your own home.",
    tasks:[
     {
      t:"A small supply map",
      how:[
       "Choose the place. List four things it can’t work without for a week.",
       "For each one, answer the three questions: How many can supply it? How long to replace? How soon would you notice?",
       "Circle the chokepoint. Do the suppliers share anything, such as one road, one city or one power line?",
       "Write one cheap step that would make it safer, and one thing you would **not** spend money on."
      ],
      write:"The place… Four things… How many, how long, how soon… The chokepoint… One cheap step… Not worth the money…"
     }
    ],
    proof:"A list of four things with three answers each, one circled chokepoint, and one cheap step."
   },
   read:[
    {
     book:"csy22",
     where:"Section 5.1 “Semiconductors, Supply Chains, and the Fate of Taiwan”",
     note:"One scholar’s view of why Taiwan’s chip makers matter to the US and China."
    },
    {book:"wdr2020", where:"Section 1.1 “What is a global value chain?”", note:"The general idea, with everyday products."}
   ],
   sources:[
    {
     t:"AP (copy on ABC News), October 2024: North Carolina maker of high-purity quartz back operating post-Helene",
     url:"https://abcnews.go.com/US/wireStory/north-carolina-maker-high-purity-quartz-back-operating-114699814"
    },
    {
     t:"OECD (2025), Mapping the semiconductor value chain",
     url:"https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/06/mapping-the-semiconductor-value-chain_5ba52971/4154cdbf-en.pdf"
    },
    {
     t:"OECD (December 2025), The chip landscape",
     url:"https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/12/the-chip-landscape_27ef5d87/02dbd028-en.pdf"
    },
    {t:"Computer History Museum, Morris Chang (founder of TSMC)", url:"https://computerhistory.org/profile/morris-chang/"},
    {
     t:"Bank Negara Malaysia, Malaysia’s Position in the Global E&E Value Chain and Prospects",
     url:"https://www.bnm.gov.my/en/publications/economic-monetary-review/economic-monetary-review-2024/feature-articles/malaysias-position-in-the-global-ee-value-chain-and-prospects/"
    },
    {
     t:"Samuel George, Semiconductors, Supply Chains, and the Fate of Taiwan, in China Story Yearbook: Chains (ANU Press, 2023): the CHIPS Act amounts",
     url:"https://press.anu.edu.au/publications/series/china-story-yearbook/chains"
    }
   ]
  },
  {
   id:"t7u7-l3",
   title:"Export controls, and the push for self-reliance",
   minutes:60,
   hook:{
    q:"In 2022, the United States limited which chips could be sold to China. In 2023, China limited exports of two metals that chip makers need. What reason did the two governments give?",
    options:["The US said jobs, and China said the environment", "Both said that prices were too low", "Both spoke of national security", "Neither government gave any reason"],
    answer:2,
    reveal:"**Both spoke of national security.** That is why this subject is hard to discuss: each side sees its own step as defense. In this lesson you’ll put the steps in order, hear the best arguments, and look at what the evidence can and can’t tell us."
   },
   goals:[
    "Tell the story of the chip controls since 2022 in order, with both countries’ steps",
    "Give each side’s reasons in words that its own supporters would accept",
    "Tell “allowed”, “sold” and “delivered” apart when you read a number",
    "Say what evidence would help to judge whether controls work"
   ],
   learn:[
    {
     h:"A rule with a long reach",
     body:[
      {
       lead:"On October 7, 2022, the US Department of Commerce published new rules. They limited sales to China of advanced computing chips, and of the machines and skills for making them."
      },
      "The rules had a long reach. They could also cover chips made **outside** the United States, if American software or machines had helped to make them. As Lesson 2 showed, almost every advanced chip in the world has passed through such a machine.",
      "The US government said that the goal was national security. Advanced chips can help to design weapons and to run AI for an army. China’s government answered that the US was misusing security as a reason to hold China back.",
      "[[export-controls|Export controls]] are not new, and many countries have them. What was new was the size: a whole level of technology, for a whole country. Since then, the steps have come from both sides."
     ]
    },
    {
     h:"Step by step, 2022 to 2026",
     body:[
      {
       table:[
        ["When", "What happened"],
        ["October 2022", "The US limits advanced chips and chip machines for China. It tightens the rules in 2023 and 2024."],
        ["2023", "Japan and the Netherlands limit exports of some chip machines."],
        ["July 2023", "China announces controls on gallium and germanium, two metals used in chips and solar panels."],
        ["Late September 2025", "The US extends its rules to companies that are at least half owned by a listed company."],
        ["October 2025", "China announces much wider controls on rare earths and other materials."],
        ["November 2025", "After talks, both sides suspend those two new steps for one year."],
        ["December 2025", "The US president says that a stronger AI chip, Nvidia’s H200, may be sold to approved buyers in China. The US government would receive 25 percent."],
        ["January 2026", "The US changes its rule for such chips from “normally no” to “case by case”."],
        ["November 2026", "Both sides extend the pause to January 10, 2027."],
        ["December 2026", "After hearings about smuggled chips, the US Congress passes a bill with stricter limits on AI chips for Chinese companies, including chips that they rent. China’s government says that it will respond with “resolute measures”, and the European Union criticizes the bill too."]
       ]
      },
      "**As of December 22, 2026**, the pause holds. China’s commerce ministry says that both sides will work to extend it again. The US president hasn’t yet signed the new bill, so it isn’t law. Before you use this table, search for the newest state. The dates here have moved more than once.",
      {
       fig:"<svg viewBox='0 0 340 330'><defs><marker id='t7u7l3-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-lup' x='60' y='8' width='220' height='44' rx='8' stroke-width='2'/><text x='170' y='34.5' text-anchor='middle'>A limits what B can buy</text><path class='d-ink' d='M170 54V74' fill='none' stroke-width='2' marker-end='url(#t7u7l3-a)'/><rect class='d-gold' x='60' y='78' width='220' height='44' rx='8' stroke-width='2'/><text x='170' y='104.5' text-anchor='middle'>B pays for its own version</text><path class='d-ink' d='M170 124V144' fill='none' stroke-width='2' marker-end='url(#t7u7l3-a)'/><rect class='d-rose' x='60' y='148' width='220' height='44' rx='8' stroke-width='2'/><text x='170' y='174.5' text-anchor='middle'>B limits something A needs</text><path class='d-ink' d='M170 194V214' fill='none' stroke-width='2' marker-end='url(#t7u7l3-a)'/><rect class='d-gold' x='60' y='218' width='220' height='44' rx='8' stroke-width='2'/><text x='170' y='244.5' text-anchor='middle'>A pays for its own version</text><path class='d-ink' d='M280 240H318V30H284' fill='none' stroke-width='2' marker-end='url(#t7u7l3-a)'/><text class='s' x='170' y='290' text-anchor='middle'>Each step feels like defense to the one</text><text class='s' x='170' y='307' text-anchor='middle'>who takes it, and like attack to the other.</text></svg>",
       alt:"A circle of four steps. Country A limits what country B can buy. B pays for its own version. B limits something that A needs. A pays for its own version. Then it starts again. Each step feels like defense to the one who takes it, and like attack to the other.",
       cap:"A pattern that many observers describe. It isn’t a law of nature: talks can stop it, as in November 2025."
      }
     ]
    },
    {
     h:"The best case for each side",
     body:[
      "Here are the strongest arguments, in words their own supporters would use. They are summaries, not quotations. The word “we” means the speaker, not this lesson.",
      {
       table:[
        ["Supporters of the US controls", "China’s government and its supporters"],
        ["Our best technology shouldn’t make the weapons of a rival stronger. Ordinary trade goes on; only a small, dangerous part is limited.", "Chips are used in hospitals, schools and cars. A rule this wide hurts our people and our right to develop."],
        ["Time matters. Even a delay of a few years helps us to stay ahead and to prepare.", "The rules are changed again and again by one country, for the whole world. That breaks fair trade."],
        ["The other side already wanted to stop buying from us. Its plans for self-reliance are much older than 2022.", "We learned that a supplier can be switched off. Any responsible country would now build its own."],
        ["Our controls on chips are published, with licenses and exceptions.", "Our controls on metals are legal, with licenses too. They don’t target any country."]
       ]
      },
      "There are more than two sides. Some critics **in the United States** say that the controls cost American companies sales, and that this money would pay for research. Others there say that selling the H200 gives too much away, or that security shouldn’t be part of a trade deal.",
      "Companies and governments in third countries, such as the Netherlands, South Korea, Japan and Malaysia, often say, “We’re asked to choose between our two largest partners.”"
     ]
    },
    {
     h:"Do the controls work?",
     body:[
      "It depends on the goal, so ask: work **for what**?",
      {
       list:[
        "**If the goal is delay:** many analysts say that China’s factories still can’t make the most advanced chips in large numbers, mainly because they lack the best machines.",
        "**If the goal is to stop all progress:** that hasn’t happened, and many supporters say that it was never the goal. Chinese companies sell their own AI chips, and more of the machines in Chinese factories are now made in China. Some researchers argue that the controls sped this up. Others answer that Beijing would have done it anyway.",
        "**What did it cost?** Economists at the Federal Reserve Bank of New York studied US companies whose Chinese customers were put on control lists. The value of these suppliers fell, and they didn’t quickly find new customers elsewhere."
       ]
      },
      "Each finding has limits. We can’t see the world in which there were no controls. Companies and governments also have reasons to make progress look larger or smaller than it is.",
      "**What could change a mind?** For supporters: signs that China now makes equal chips in large numbers. For critics: signs that the delay really slowed the military use of AI. Much of that evidence is secret, and an honest speaker on either side will say so."
     ]
    },
    {
     h:"Your turn 1: the same step, two descriptions",
     body:[
      {h:"Your turn 1"},
      "Read two sentences about the same event. Imagine that they come from two newspapers. Which words are facts, and which words judge? Then write one sentence that both governments could accept as true.",
      {
       ex:"Paper 1: “On October 9, Beijing took the world hostage with cruel new limits on rare earths.”\nPaper 2: “On October 9, China took a measured and lawful step to protect its resources from abuse.”",
       label:"Practice text"
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       list:[
        "**Facts:** the date, October 9, 2025; new limits on rare earths; the government of China did it.",
        "**Judging words in paper 1:** “took the world hostage”, “cruel”.",
        "**Judging words in paper 2:** “measured”, “to protect… from abuse”. The word “lawful” is a legal claim that others may dispute."
       ]
      },
      {
       ex:"On October 9, 2025, China’s Ministry of Commerce announced wider export controls on rare earths and related technology. It said the reason was national security. In November, it suspended the new controls for one year after talks with the US.",
       label:"Model answer"
      },
      "A neutral sentence isn’t an empty one. It says who did what and when, and **who gave which reason**."
     ]
    },
    {
     h:"Self-reliance: everyone’s new plan",
     body:[
      "If you can be cut off, you want your own supply. This idea now guides governments that agree on little else.",
      {
       table:[
        ["Where", "What it does"],
        ["China", "Two state funds from 2014 and 2019, with 343 billion yuan together, plus tax help and later funds"],
        ["United States", "The CHIPS and Science Act, 2022"],
        ["European Union", "A Chips Act since 2023"],
        ["Japan", "State money for new factories and a new national chip company, Rapidus"],
        ["India", "A national program that pays part of the cost of new chip plants"]
       ]
      },
      "Economists have a warning and a reply. The warning: if everyone builds everything, the world pays several times for the same thing. The reply: a low price isn’t really cheap if a supply can be used against you. Most plans look for a middle way, such as [[friend-shoring|friend-shoring]], stocks and shared projects."
     ]
    },
    {
     h:"Your turn 2: allowed, sold, delivered",
     body:[
      {h:"Your turn 2"},
      "Late in 2026, three numbers about AI chips for China were in the news. They seem to disagree.",
      {
       list:[
        "**More than 879,000** AI chips: sales that the US Commerce Department had approved, according to a leading member of Congress (November 19).",
        "**About 600,000** H200 chips: reportedly waiting in Hong Kong for permission from China’s side (November).",
        "**127,000** H200 chips: the number that Nvidia has US licenses to sell to China, according to the US Secretary of Commerce (December 17)."
       ]
      },
      "What does each one count? Which two fit together easily, and which one is harder to fit? And does any of them answer the question, “How many H200 chips has China received because of the new rule?”"
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       table:[
        ["Number", "What it counts", "What it doesn’t tell you"],
        ["879,000", "Permission, for several kinds of AI chips", "Whether anyone bought or received them"],
        ["600,000", "Chips of one kind, waiting outside mainland China, according to reports", "Whether they’ll ever arrive"],
        ["127,000", "Permission, for one kind of chip", "How many were sold or delivered"]
       ]
      },
      "The first and the third fit easily: one counts several kinds of chips, the other only one kind. The 600,000 is harder, because it’s larger than the number of licenses. It comes from news reports, so one of the two figures may be incomplete. That is a question to keep open.",
      "**None of the three answers the question.** Nobody in this list counts deliveries. Even headlines about the same speech differed: some said that 127,000 chips were “licensed”, others that they were “sold”. When numbers disagree, check first whether they count the same step. As for the waiting chips, news reports say that Beijing held back its permission because it wants companies to buy Chinese chips."
     ]
    },
    {
     h:"Where you’ll see this, and common mistakes",
     body:[
      {
       list:[
        "**In an online shop:** some products carry the note “not available for export”.",
        "**At a university or company:** staff may need a check before they share technology with partners abroad. Ask the office that is responsible.",
        "**In the news:** “restricts”, “bans” and “requires a license” are three different things."
       ]
      },
      {
       table:[
        ["Mistake", "Closer to the truth"],
        ["An export control is always a ban", "Often it means that you need a license, and some are granted"],
        ["Only the US does this", "China, Japan, the EU and many others control exports"],
        ["“National security” is always just an excuse, or always the full reason", "It can be real and useful at the same time. Look at what exactly is limited"],
        ["Announced means in force", "Steps are often delayed, suspended or changed"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["export-controls", "tas-chokepoint", "tas-self-reliance", "friend-shoring", "economic-security"]}]}
   ],
   try:[
    {
     id:"t7u7-l3-x1",
     after:1,
     type:"order",
     q:"Put these steps in the US–China fight over chips and minerals in order, from the earliest to the latest.",
     items:[
      {t:"The US limits advanced chips and chip machines for China", why:"The US introduced these limits in October 2022."},
      {t:"China announces controls on gallium and germanium", why:"China announced these controls in July 2023."},
      {t:"China announces much wider controls on rare earths", why:"China announced the wider controls in October 2025."},
      {t:"Both sides suspend their newest steps for one year", why:"Both sides agreed to this in November 2025, after talks."},
      {t:"The US starts to decide on H200 chips case by case", why:"The case-by-case decisions started in January 2026."}
     ]
    },
    {
     id:"t7u7-l3-x2",
     after:2,
     type:"sort",
     q:"The US limits exports of advanced chips to China. Is each argument for these controls or against them?",
     buckets:["For the US controls", "Against them"],
     items:[
      {t:"A few years of delay can matter a lot for safety", b:0, why:"Supporters want the delay. It’s one of their main goals."},
      {t:"China planned to rely on itself long before 2022", b:0, why:"Critics say that the controls caused this plan, and supporters answer with this argument."},
      {t:"Only a small part of trade is limited", b:0, why:"Supporters stress that most trade goes on as before."},
      {t:"Lost sales mean less money for research at home", b:1, why:"American critics of the controls often say this."},
      {t:"The rules teach every buyer to look for another supplier", b:1, why:"Critics say that the seller becomes weaker in the long run if buyers look elsewhere."},
      {t:"One country shouldn’t set rules for factories in other countries", b:1, why:"China’s government and some companies in third countries say this."}
     ]
    },
    {
     id:"t7u7-l3-x3",
     after:5,
     type:"spot",
     q:"Imagine this newspaper text. Tap the parts that **judge**, instead of saying who did what.",
     ask:"judges",
     parts:[
      {t:"In January 2026,", flag:false, why:"You can check a date."},
      " ",
      {t:"the US Commerce Department changed its rule for some AI chips.", flag:false, why:"This part says who did what."},
      " ",
      {t:"This foolish gift", flag:true, why:"“Foolish” and “gift” are the writer’s opinions."},
      " ",
      {t:"means that each request is now decided case by case.", flag:false, why:"This part describes how the rule works."},
      " ",
      {t:"The ministry gave its reasons in a press release.", flag:false, why:"You can look for the press release and read it."},
      " ",
      {t:"Every sensible person can see the danger.", flag:true, why:"The writer puts pressure on the reader here but gives no evidence."}
     ]
    },
    {
     id:"t7u7-l3-x4",
     after:8,
     type:"mcq",
     q:"A headline says, “US approves 500,000 chips for export.” Another says, “Only 80,000 chips arrived.” What should you think first?",
     options:[
      {t:"One of the two newspapers must be lying", why:"Both newspapers can be right if they count different steps."},
      {t:"The true number is in the middle, about 290,000", why:"The two numbers may count different things, so their average means nothing."},
      {t:"The larger number is right, because it is official", why:"The government gave its permission, but that doesn’t show that any chips arrived."},
      {t:"They may count different things", ok:true, why:"First a sale is allowed, then the chips are sold, and only then are they delivered. The headlines may count different steps."}
     ]
    },
    {
     id:"t7u7-l3-x5",
     after:3,
     type:"match",
     q:"Match each question with the evidence that would help most to answer it.",
     pairs:[
      ["Did US chip controls slow Chinese chip makers?", "Numbers of advanced chips made each year", "You could compare these numbers with the plans and with other countries."],
      ["Did the controls cost US companies money?", "Sales and research budgets of suppliers", "You could compare the numbers from before and after the rule."],
      ["Would China have built its own chips anyway?", "Plans and budgets from before 2022", "Plans from before 2022 show what China had already decided."],
      ["Is a delay for China worth the cost?", "No evidence alone can settle this", "The answer depends partly on people’s values."]
     ]
    },
    {
     id:"t7u7-l3-x6",
     after:0,
     type:"mcq",
     q:"Why could a US rule cover a chip made in a factory outside the United States?",
     options:[
      {t:"US software or machines had helped to make it", ok:true, why:"The rule looks at the technology that was used, and not only at the place."},
      {t:"The factory’s workers had studied in the United States", why:"The rule is about the technology used in production. It doesn’t matter where the workers studied."},
      {t:"All chip factories belong to the US government", why:"Chip factories belong to many companies in many countries."},
      {t:"The United Nations asked the US to control all chips", why:"The US government decided this alone."}
     ]
    },
    {
     id:"t7u7-l3-x7",
     after:3,
     type:"explain",
     q:"Someone tells you, “The chip controls failed.” Someone else says, “The chip controls succeeded.” Write a short reply that helps both of them to talk more clearly.",
     size:"3–5 sentences",
     model:"Could you each say what the goal was? If the goal was to stop China from making its own AI chips, the controls didn’t do that. If the goal was to gain a few years, there’s evidence that the most advanced chips are still hard to make there. We should also ask what it cost, for example in lost sales. And some of the evidence, about military use, isn’t public, so none of us can be fully sure.",
     points:["Asks what “work” or “fail” means here", "Gives at least one point for each view", "Mentions cost or missing evidence", "Doesn’t call either person foolish"]
    }
   ],
   apply:{
    intro:"Follow one export control in the news. It can be about chips, food, medicine, metals or software, from any country.",
    tasks:[
     {
      t:"A fair file on one measure",
      how:[
       "Find two reports about the same measure, if possible from two countries. Use search words such as “export ban” or “export license” with a product.",
       "Write the facts: who, what, when. Is it announced, in force or suspended?",
       "Write the reason that the government gave, and how another government or a company answered.",
       "Find one number. Does it count permission, sales or deliveries?",
       "End with one question that you still can’t answer."
      ],
      write:"The measure… Announced, in force or suspended… The reason given… The answer from the other side… One number, and what it counts… My open question…"
     }
    ],
    proof:"Six short lines about one real measure, with both sides’ reasons and one open question."
   },
   read:[
    {book:"csy22", where:"Section 5.1.5 “Towards Decoupling”", note:"How the controls of 2022 came about."},
    {
     book:"osecon",
     where:"Section 34.3 “Arguments in Support of Restricting Imports”",
     note:"Look for the national interest argument, and the doubts about it."
    }
   ],
   sources:[
    {
     t:"Congressional Research Service (December 2, 2026), R48642 on US export controls and China (copy on EveryCRSReport)",
     url:"https://www.everycrsreport.com/files/2026-12-02_R48642_4669e0b3dfc3d3e41628409ea90b59e7fd8138e3.html"
    },
    {
     t:"US Bureau of Industry and Security (October 7, 2022), new export controls on advanced computing and semiconductor manufacturing items",
     url:"https://www.bis.gov/press-release/commerce-implements-new-export-controls-advanced-computing-semiconductor-manufacturing-items-peoples"
    },
    {
     t:"US Bureau of Industry and Security (January 2026), revised license review policy for semiconductors exported to China",
     url:"https://www.bis.gov/press-release/department-commerce-revises-license-review-policy-semiconductors-exported-china"
    },
    {
     t:"China Daily (July 6, 2023), report on the officials’ reasons for the gallium and germanium controls",
     url:"https://www.chinadaily.com.cn/a/202307/06/WS64a673f5a310bf8a75d6da31.html"
    },
    {
     t:"Federal Reserve Bank of New York, Staff Report 1096: Geopolitical Risk and Decoupling: Evidence from U.S. Export Controls",
     url:"https://www.newyorkfed.org/research/staff_reports/sr1096"
    },
    {
     t:"CNBC (November 19, 2026), Commerce approved sales of more than 879,000 AI chips to China: Mast",
     url:"https://www.cnbc.com/2026/11/19/nvidia-amd-china-chip-sales-congress.html"
    },
    {
     t:"MarketScreener (December 2026), Nvidia sold 127,000 H200 AI chips to China, US Commerce Secretary Lutnick says (compare this headline with the next one)",
     url:"https://uk.marketscreener.com/news/nvidia-sold-127-000-h200-ai-chips-to-china-us-commerce-secretary-lutnick-says-ce7850ddda8bf221"
    },
    {
     t:"Yahoo Finance (December 17, 2026), Nvidia Received US Licenses To Sell 127K H200 Chips To China, Highlights Lutnick",
     url:"https://finance.yahoo.com/technology/ai/articles/nvidia-received-us-licenses-sell-174519810.html"
    },
    {
     t:"US Federal Register (November 9, 2026), Extension of the Suspension of Expansion of End-User Controls for Affiliates of Certain Listed Entities",
     url:"https://www.federalregister.gov/documents/2026/11/09/2026-22793/extension-of-the-suspension-of-expansion-of-end-user-controls-for-affiliates-of-certain-listed"
    },
    {
     t:"NPR (December 21, 2026), Congress just made it harder to sell Nvidia chips to China. Here’s what’s in the bill",
     url:"https://www.npr.org/2026/12/21/nx-s1-6087207/congress-nvidia-china-export-control-bill"
    },
    {
     t:"Free Malaysia Today (December 21, 2026), China vows “resolute measures” in response to US chip legislation",
     url:"https://www.freemalaysiatoday.com/category/world/2026/12/21/china-vows-resolute-measures-in-response-to-us-chip-legislation"
    }
   ]
  },
  {
   id:"t7u7-l4",
   title:"Critical minerals",
   minutes:55,
   hook:{
    q:"In February 2025, the country that digs up most of the world’s cobalt stopped all exports of it. Why?",
    options:["The mines were empty", "The price had fallen too low, because there was too much", "Another country had bought all of it", "Batteries no longer needed any metal"],
    answer:1,
    reveal:"**There was too much cobalt, and the price had crashed.** The Democratic Republic of the Congo stopped exports, later allowed a fixed amount, and in November 2026 stopped them again. A seller with most of the supply can do what a small seller can’t. But owning the ground isn’t the whole story, as you’ll see."
   },
   goals:[
    "Follow a mineral from the ground to a battery, and name who does each step",
    "Explain why refining can matter more than mining",
    "Compare three governments’ plans for keeping more of the value",
    "Weigh the benefits and costs for people who live near a mine"
   ],
   learn:[
    {
     h:"A seller closes the door",
     body:[
      {lead:"On February 22, 2025, the Democratic Republic of the Congo stopped the export of cobalt."},
      "Cobalt is a blue-gray metal. It helps many batteries to last longer and to stay safe. About two thirds of the world’s supply, or more, has been mined in this one country in Central Africa.",
      "So much had been dug up that the price had fallen to one of its lowest levels in years. The government lost income, and so did miners. After eight months, it replaced the ban with quotas: from October 16, 2025, each company could export a fixed amount. The plan was made to run through 2027.",
      "At first, the price rose sharply. Then it slid to not much more than half of its peak, while stocks grew. So the regulator stopped all exports again from November 30, 2026, until further notice. Its reason was the same as before: too much cobalt, and a price that was too low.",
      "Some battery makers, meanwhile, look for ways to use less cobalt. That is the difficult part of such a plan: **a high price pays the seller, and it teaches the buyer to need less.**"
     ]
    },
    {
     h:"What makes a mineral “critical”",
     body:[
      "[[critical-minerals|Critical minerals]] are the ones that an economy needs and could lose. Each government makes its own list, so the lists differ. The word describes a **risk**. It doesn’t tell you how rare something is.",
      {
       table:[
        ["Mineral", "What it does in your things"],
        ["Lithium", "Carries the charge in most phone and car batteries"],
        ["Cobalt", "Keeps many batteries stable"],
        ["Nickel", "Lets batteries hold more energy; also used in steel"],
        ["Graphite", "The other side of almost every lithium battery"],
        ["Rare earths", "Strong small magnets in speakers, motors and wind turbines"],
        ["Gallium and germanium", "Special chips, chargers, sensors, fiber cables"]
       ]
      },
      "The name “rare earths” is misleading. These 17 elements are found in many countries. What’s hard is to separate them from the rock and from each other. It takes many steps and strong chemicals, and it leaves waste that must be handled with care."
     ]
    },
    {
     h:"Digging is one step, refining is another",
     body:[
      "Stone from a mine is not yet a useful material. It must be cleaned and changed into a pure form. This is called **[[tas-refining|refining]]**. Compare the two columns.",
      {
       fig:"<svg viewBox='0 0 340 322'><defs><marker id='t7u7l4-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><text x='88' y='20' text-anchor='middle'>Where it is mined</text><text x='252' y='20' text-anchor='middle'>Who refines most</text><rect class='d-gold' x='8' y='32' width='160' height='50' rx='8' stroke-width='2'/><text x='88' y='53' text-anchor='middle'>Cobalt</text><text class='s' x='88' y='70' text-anchor='middle'>DR Congo</text><rect class='d-rose' x='172' y='32' width='160' height='50' rx='8' stroke-width='2'/><text x='252' y='61.5' text-anchor='middle'>China</text><rect class='d-gold' x='8' y='92' width='160' height='50' rx='8' stroke-width='2'/><text x='88' y='113' text-anchor='middle'>Nickel</text><text class='s' x='88' y='130' text-anchor='middle'>Indonesia</text><rect class='d-sage' x='172' y='92' width='160' height='50' rx='8' stroke-width='2'/><text x='252' y='121.5' text-anchor='middle'>Indonesia, China</text><rect class='d-gold' x='8' y='152' width='160' height='50' rx='8' stroke-width='2'/><text x='88' y='173' text-anchor='middle'>Lithium</text><text class='s' x='88' y='190' text-anchor='middle'>Australia, Chile, China</text><rect class='d-rose' x='172' y='152' width='160' height='50' rx='8' stroke-width='2'/><text x='252' y='181.5' text-anchor='middle'>China</text><rect class='d-gold' x='8' y='212' width='160' height='50' rx='8' stroke-width='2'/><text x='88' y='233' text-anchor='middle'>Rare earths</text><text class='s' x='88' y='250' text-anchor='middle'>China, Myanmar, US</text><rect class='d-rose' x='172' y='212' width='160' height='50' rx='8' stroke-width='2'/><text x='252' y='241.5' text-anchor='middle'>China</text><text class='s' x='170' y='288' text-anchor='middle'>Digging is spread over many countries.</text><text class='s' x='170' y='305' text-anchor='middle'>Cleaning and separating is not.</text></svg>",
       alt:"Two columns. Cobalt is mined mainly in the DR Congo and refined mostly in China. Nickel is mined mainly in Indonesia and refined mostly in Indonesia and China. Lithium is mined in Australia, Chile and China and refined mostly in China. Rare earths are mined in China, Myanmar and the United States and refined mostly in China. Digging is spread over many countries. Cleaning and separating is not.",
       cap:"The right side is where today’s chokepoint is."
      },
      "The International Energy Agency says that China refines more than 90 percent of the world’s gallium, graphite, manganese and rare earths. Reports on its 2026 outlook say that the top three countries together refine 86 percent of the key energy minerals, on average.",
      "How did that happen? China’s government planned it over decades. Its companies built large, efficient plants, energy was cheap, and for years environmental rules were weaker. Other countries closed plants of their own, because buying was cheaper and the pollution was then somewhere else. **Many decisions, in many countries, led here.**"
     ]
    },
    {
     h:"Three governments, three plans",
     body:[
      "Countries with minerals ask a fair question: why do we sell stones cheaply, and buy batteries at a high price? Here are three answers.",
      {
       table:[
        ["Country", "Plan", "What happened"],
        ["**DR Congo**", "Limit exports, so that the price rises", "The price rose, then lost almost half of its peak value. Since November 30, 2026, exports are stopped again"],
        ["**Indonesia**", "No export of raw nickel ore since 2020. Refine it at home", "Large new plants, many with Chinese owners. The EU complained at the World Trade Organization, and a panel agreed with the EU in 2022. Indonesia appealed"],
        ["**Chile**", "The state takes part", "In December 2025, the state company Codelco and the private company SQM started a joint lithium company, planned to run until 2060"]
       ]
      },
      "The appeal of Indonesia has no judges: the WTO’s appeals body stopped working in 2019, because the US blocked the choice of new members. The US says that the body had gone beyond its powers. So the case stands still, and the ban continues.",
      "Such plans are often called [[resource-nationalism|resource nationalism]]. The governments themselves speak of using their own resources for their own development."
     ]
    },
    {
     h:"Your turn 1: be the adviser",
     body:[
      {h:"Your turn 1"},
      "Imagine that you advise a country with a lot of one battery mineral. It exports the raw stone. The government is thinking about a ban on such exports, so that companies must refine at home. Write two good reasons for the ban, two good reasons against it, and one question you would ask first."
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["For the ban", "Against the ban"],
        ["Refined metal sells at a higher price than stone", "Refining needs a lot of cheap electricity and water, which we may not have"],
        ["Workers learn skills, and other factories may follow", "Buyers may move to another country or another material"],
        ["Indonesia attracted large investments this way", "Foreign owners may take much of the profit, and pollution stays here"]
       ]
      },
      {
       ex:"My first question: how large is our share of the world’s supply? If we have half of it, buyers must come to us. If we have three percent, they’ll go elsewhere.",
       label:"Model answer"
      },
      "Other questions are good too: Who will own the plants? Where will the electricity come from? What do people who live there want?"
     ]
    },
    {
     h:"Who lives next to the mine?",
     body:[
      "A mine changes the life around it. Good reporting shows more than one picture.",
      {
       list:[
        "**Work:** in the DR Congo, many tens of thousands of people dig cobalt by hand. For many families, it’s the best income they can find. It’s also dangerous, and children have been found working there. Some local groups ask for safe, legal zones for small miners, because a ban would leave them with nothing.",
        "**Water:** in the salt flats of Chile and Argentina, salty water is pumped up and dries in the sun until lithium is left. One estimate says that this takes about 2.2 million liters for each ton. Companies answer that it’s mostly salty water that nobody can drink. Researchers and local communities reply that salty and fresh water are connected underground.",
        "**A voice:** Indigenous communities near the Atacama salt flat have made agreements with companies, received payments, and also gone to court and blocked roads. They don’t all agree with each other.",
        "**Air and forest:** many of Indonesia’s nickel plants run on coal, and forest is cut for the mines."
       ]
      },
      "Batteries also replace oil, which has its own long record of harm. A fair comparison looks at **both** chains. [[human-rights-due-diligence|Checking a supply chain]] for abuses is now a duty for some large companies."
     ]
    },
    {
     h:"Your turn 2: what can lower the risk?",
     body:[
      {h:"Your turn 2"},
      "Four ideas can make a country less dependent on one supplier. For each, write one strength and one weakness: (a) open new mines at home, (b) build refining plants with partner countries, (c) recycle old batteries, (d) use materials that are easier to get."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       table:[
        ["Idea", "Strength", "Weakness"],
        ["(a) New mines", "More supply under your own rules", "Often takes more than ten years, and neighbors may object"],
        ["(b) Refining with partners", "Works on the real chokepoint", "Hard to compete with cheap, large plants"],
        ["(c) Recycling", "Needs no new mine", "Works well only when enough old batteries come back"],
        ["(d) Other materials", "Can change demand quickly", "May create a new dependence"]
       ]
      },
      "Idea (d) is already real. Many cars now use lithium batteries with iron, without any cobalt or nickel. That surprised people who, ten years ago, predicted a great lack of cobalt."
     ]
    },
    {
     h:"Where you’ll see this, and common mistakes",
     body:[
      {
       list:[
        "**In a drawer:** old phones contain cobalt, lithium, copper and gold. Bring them to a collection point.",
        "**In a phone maker’s yearly report:** look for “cobalt” or “responsible sourcing”, and check who did the checking.",
        "**On a map:** a country’s name on a mineral map tells you where it’s dug up, and nothing about who refines it."
       ]
      },
      {
       table:[
        ["Mistake", "Closer to the truth"],
        ["Rare earths are rare", "Many countries have them. Separating them is the hard part"],
        ["The country with the mine has the power", "Often the country with the refinery has more"],
        ["Boycotting cobalt helps the miners", "It may take away their income. Many of them ask for safer work and fair prices"],
        ["Clean technology has no dirty side, or is as dirty as oil", "It has real costs. Compare the whole life of both"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["critical-minerals", "tas-refining", "tas-export-quota", "resource-nationalism"]}]}
   ],
   try:[
    {
     id:"t7u7-l4-x1",
     after:1,
     type:"match",
     q:"Match each mineral with its job.",
     pairs:[
      ["Lithium", "Carries the charge in a battery", "Lithium moves from one side of the battery to the other when you charge it."],
      ["Rare earths", "Strong small magnets", "You can find these magnets in speakers and motors."],
      ["Gallium", "Special chips and chargers", "Gallium is one of the metals that China limited in 2023."],
      ["Graphite", "One side of almost every lithium battery", "Graphite is a form of carbon."]
     ]
    },
    {
     id:"t7u7-l4-x2",
     after:2,
     type:"mcq",
     q:"Imagine that Country M digs 60 percent of a metal, and Country R refines 85 percent of it. A conflict stops all trade between R and the rest of the world. What happens?",
     options:[
      {t:"Nothing much, because Country M still has the mines", why:"The mines still work, but the ore must be refined before anyone can use it."},
      {t:"Country M can sell pure metal to everyone from the next day", why:"Country M would have to build refineries first, and that takes years."},
      {t:"The metal becomes useless for all products forever", why:"Other countries can build new refineries, and people may find other materials."},
      {t:"Most of the pure metal is missing, although the mines work", ok:true, why:"Nobody can use the ore before it’s refined, and 85 percent of the refining is in Country R. That’s the chokepoint."}
     ]
    },
    {
     id:"t7u7-l4-x3",
     after:2,
     type:"number",
     q:"Imagine a world that needs 200,000 tons of a pure metal each year. One country refines 172,000 tons. What share is that, in percent?",
     answer:86,
     tol:0.01,
     unit:"percent",
     why:"Divide the part by the total: 172,000 ÷ 200,000 = 0.86, which is **86 percent**.",
     wrongs:[
      {v:14, tol:0.01, why:"You found the share of all the other countries together."},
      {v:116.28, tol:0.5, why:"You divided the total by the part. Do it the other way around."}
     ],
     hint2:"Divide the part by the whole, then multiply by 100."
    },
    {
     id:"t7u7-l4-x4",
     after:3,
     type:"sort",
     q:"Which government did this?",
     buckets:["DR Congo", "Indonesia", "Chile"],
     items:[
      {t:"Stopped exports of cobalt, then set quotas", b:0, why:"The DR Congo replaced its stop with quotas in October 2025."},
      {t:"Hoped to raise a price that had crashed", b:0, why:"There was too much cobalt on the market, and that had pushed the price down."},
      {t:"Banned the export of raw nickel ore", b:1, why:"Because of the ban, companies must refine the nickel in Indonesia."},
      {t:"Lost a WTO case against the EU, then appealed", b:1, why:"Nobody can decide the appeal, because the WTO’s appeals body has no judges."},
      {t:"Started a lithium company with a private partner", b:2, why:"Codelco and SQM started this company in December 2025."}
     ]
    },
    {
     id:"t7u7-l4-x5",
     after:6,
     type:"mcq",
     q:"A campaign says, “Never buy anything with cobalt from Congo.” Which reply uses the lesson best?",
     options:[
      {t:"“Ask small miners what they want; many need the income”", ok:true, why:"Safer work and fair prices may help the miners more than losing their buyers."},
      {t:"“Good idea, because nobody there wants to work in mining”", why:"For many families, mining is the best income they can get."},
      {t:"“This doesn’t matter, because phones don’t contain cobalt”", why:"Many phone batteries do contain cobalt."},
      {t:"“Cobalt mining is safe, so there is nothing to discuss”", why:"It’s dangerous to dig by hand, and serious groups on all sides say so."}
     ]
    },
    {
     id:"t7u7-l4-x6",
     after:6,
     type:"spot",
     q:"Read this short practice text about a lithium project. Tap the claims that need a source before you believe them.",
     ask:"needs a source",
     parts:[
      {t:"The company wants to pump salty water from under the salt flat.", flag:false, why:"This sentence only describes the company’s plan."},
      " ",
      {t:"This will have no effect on fresh water.", flag:true, why:"Researchers and communities dispute this, so ask for measurements."},
      " ",
      {t:"Three villages are nearby.", flag:false, why:"You can check this on a map."},
      " ",
      {t:"Everybody in the villages supports the project.", flag:true, why:"“Everybody” is a strong claim. People in one community often disagree with each other."},
      " ",
      {t:"The project needs a permit from the ministry.", flag:false, why:"You can easily check this in the law."},
      " ",
      {t:"It will create 5,000 permanent jobs.", flag:true, why:"Ask who made the estimate, and whether the 5,000 jobs are there only while they build or also later."}
     ]
    },
    {
     id:"t7u7-l4-x7",
     after:3,
     type:"explain",
     q:"Explain to a friend why Indonesia banned the export of nickel ore, and why the European Union complained. Be fair to both.",
     size:"3–5 sentences",
     model:"Indonesia has a large part of the world’s nickel. Its government wanted companies to refine the metal in Indonesia, so that more money, jobs and skills stay in the country. The European Union said that the ban breaks trade rules that Indonesia had accepted, because steel makers in Europe can’t buy the ore on equal terms. A WTO panel agreed with the EU in 2022, and Indonesia appealed. Indonesia’s supporters say that rich countries once protected their own industries too.",
     points:["Gives Indonesia’s reason: more value at home", "Gives the EU’s reason: agreed trade rules and equal access", "Says what the WTO panel decided, or that there was an appeal", "Doesn’t call either side greedy or foolish"]
    }
   ],
   apply:{
    intro:"Follow one mineral. Choose lithium, cobalt, nickel, graphite, copper or a rare earth.",
    tasks:[
     {
      t:"A mineral card",
      how:[
       "Search for the mineral’s name with “USGS Mineral Commodity Summaries 2026”. This free US government report gives two pages for each mineral.",
       "Write the top three countries in mining, and the year of the figures.",
       "Search for who refines it. Is it the same country?",
       "Name one thing you own that probably contains it.",
       "Write one good thing and one harm that mining it brings, each for a named group of people."
      ],
      write:"The mineral… Top three in mining (year)… Who refines it… In my home… A benefit, and for whom… A harm, and for whom…"
     }
    ],
    proof:"A card with six lines, a year for the figures, and one benefit and one harm."
   },
   read:[
    {
     book:"csy22",
     where:"Section 2.1 “Supercharging China: Cars, Batteries, and Lithium”",
     note:"How one country built its strength in batteries, with the costs."
    },
    {
     book:"wdr2020",
     where:"Section 7.3 “Policies for upgrading”",
     note:"How countries try to move from raw materials to better-paid steps."
    }
   ],
   sources:[
    {
     t:"International Energy Agency (2026), Global Critical Minerals Outlook 2026: Outlook",
     url:"https://www.iea.org/reports/global-critical-minerals-outlook-2026/outlook"
    },
    {
     t:"IEA policy database, DRC ARECOMS Decision No. 004/2025: Cobalt Quota System",
     url:"https://www.iea.org/policies/29138-drc-arecoms-decision-no-0042025-cobalt-quota-system"
    },
    {
     t:"CNBC Africa (November 2026), Congo halts cobalt exports again to tackle oversupply, support prices, industry regulator says",
     url:"https://www.cnbcafrica.com/2026/congo-halts-cobalt-exports-again-to-tackle-oversupply-support-prices-industry-regulator-says"
    },
    {t:"US Geological Survey (2026), Mineral Commodity Summaries 2026", url:"https://pubs.usgs.gov/periodicals/mcs2026/mcs2026.pdf"},
    {
     t:"World Trade Organization, DS592: Indonesia, Measures Relating to Raw Materials",
     url:"https://www.wto.org/english/tratop_e/dispu_e/cases_e/ds592_e.htm"
    },
    {
     t:"Bloomberg (December 27, 2025), Codelco, SQM Seal Lithium Venture in Chile’s Atacama Desert",
     url:"https://www.bloomberg.com/news/articles/2025-12-27/codelco-sqm-seal-lithium-venture-in-chile-s-atacama-desert"
    },
    {
     t:"Barry van Wyk, Supercharging China: Cars, Batteries, and Lithium, in China Story Yearbook: Chains (ANU Press, 2023)",
     url:"https://press.anu.edu.au/publications/series/china-story-yearbook/chains"
    }
   ]
  },
  {
   id:"t7u7-l5",
   title:"Undersea cables and satellites",
   minutes:60,
   hook:{
    q:"Four ships were suspected of breaking cables in 2024 and 2025. What did courts and investigators decide?",
    options:["All four broke them on purpose", "All four cases were accidents", "Four different results", "Nobody ever investigated"],
    answer:2,
    reveal:"**Four different results:** an accident, a prison sentence in Taiwan, a prison sentence in Finland, and a case that was thrown out and then opened again. Headlines about “cable attacks” make these look like one story. This lesson shows how to keep them apart."
   },
   goals:[
    "Tell four steps of evidence apart: broken, by whom, on purpose, on whose orders",
    "Explain why ships in international waters are hard to bring to court",
    "Compare cables and satellites for a place that is far away",
    "Weigh the benefits and risks when one company owns an important link"
   ],
   learn:[
    {
     h:"An anchor on the sea floor",
     body:[
      {
       lead:"On the last day of 2025, a cable between Finland and Estonia stopped working. The Finnish authorities took control of a cargo ship called the Fitburg. Its anchor chain was hanging in the water."
      },
      "Ten months later, a court in Helsinki gave its answer. On November 5, 2026, it sent the captain, a Russian citizen, to prison for three and a half years. The boatswain, a citizen of Azerbaijan, got two years and ten months.",
      "According to the court, the chain had dragged along the sea floor for about 130 kilometers. It damaged two telecom cables and put other cables and a gas pipe in danger. The court found that the two men must have known. Both say that they’re innocent, and news reports say that they have appealed. So the judgment isn’t final: a higher court may still change it.",
      "What about the big question, whether a government gave an order? Reports of the verdict mention no finding about that. Keep that gap in mind. It’s the center of this lesson."
     ]
    },
    {
     h:"Four steps of evidence",
     body:[
      "How cables work, and how they’re repaired, is in {{cables-data-centres}}. More than a hundred are damaged each year around the world, mostly by fishing and anchors. So a broken cable is normal. An attack is a claim, and it needs proof, step by step.",
      {
       fig:"<svg viewBox='0 0 340 346'><defs><marker id='t7u7l5-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-rose' x='100' y='8' width='232' height='60' rx='8' stroke-width='2'/><text x='216' y='34' text-anchor='middle'>4. Who ordered it?</text><text class='s' x='216' y='51' text-anchor='middle'>orders, messages, witnesses</text><rect class='d-gold' x='70' y='84' width='232' height='60' rx='8' stroke-width='2'/><text x='186' y='110' text-anchor='middle'>3. Was it on purpose?</text><text class='s' x='186' y='127' text-anchor='middle'>ship’s speed, what the crew knew</text><rect class='d-lup' x='40' y='160' width='232' height='60' rx='8' stroke-width='2'/><text x='156' y='186' text-anchor='middle'>2. Which ship or event?</text><text class='s' x='156' y='203' text-anchor='middle'>ship tracks, anchor, sea floor</text><rect class='d-sage' x='10' y='236' width='232' height='60' rx='8' stroke-width='2'/><text x='126' y='262' text-anchor='middle'>1. What is broken, and when?</text><text class='s' x='126' y='279' text-anchor='middle'>measurements in the cable</text><path class='d-ink' d='M24 230V60' fill='none' stroke-width='2' marker-end='url(#t7u7l5-a)'/><text class='s' x='170' y='320' text-anchor='middle'>Each step up needs more evidence.</text><text class='s' x='170' y='337' text-anchor='middle'>Many cases stop at step 2.</text></svg>",
       alt:"A staircase of four questions, from the bottom to the top. One: what is broken, and when? Measurements in the cable show this. Two: which ship or event? Ship tracks, the anchor and the sea floor show this. Three: was it on purpose? The ship’s speed and what the crew knew can show this. Four: who ordered it? Only orders, messages or witnesses can show this. Each step up needs more evidence, and many cases stop at step two.",
       cap:"A headline often jumps from step 1 to step 4."
      },
      {
       table:[
        ["Case", "What was decided"],
        ["**Vezhen**, near Sweden, January 2025", "Swedish prosecutors: the ship did break the cable, by accident. The ship was released"],
        ["**Hong Tai 58**, near Taiwan, February 2025", "A Taiwanese court: the Chinese captain did it on purpose. Three years in prison (June 2025). China’s government said that Taiwan was making politics out of the case"],
        ["**Eagle S**, Gulf of Finland, December 2024", "A Finnish court said in October 2025 that it had no right to judge the case. In August 2026, a higher court said that it does, and sent the case back"],
        ["**Fitburg**, Gulf of Finland, December 2025", "Prison for two crew members (November 2026). Not final"]
       ]
      }
     ]
    },
    {
     h:"Why the sea makes it hard",
     body:[
      "Close to the coast, a country’s own laws apply. Farther out, in the [[exclusive-economic-zone|exclusive economic zone]], it has rights to fish and oil, but other countries’ ships may pass freely. For many events there, only the country where the ship is registered, or a sailor’s own country, can take the crew to court. That country may be far away and may have little interest.",
      "The Eagle S shows the problem. The ship was registered in the Cook Islands, and its officers came from Georgia and India. The first court followed the old rule. The appeal court saw it differently: the damage was felt **in Finland**, where a power line stopped for months. So a Finnish court may judge it.",
      "Both views have serious reasons. If every coastal country could arrest ships, trade would suffer, and strong states could misuse it. If none can, cables have little protection. Lawyers around the world are watching, because the next case may be anywhere."
     ]
    },
    {
     h:"Your turn 1: which step are we on?",
     body:[
      {h:"Your turn 1"},
      "Imagine that a cable near an island breaks. Read four news sentences. Which step of evidence does each one reach?",
      {
       ol:["“The connection stopped at 3:14 in the morning.”", "“A fishing boat crossed the cable at 3:12, and its net was found torn.”", "“The government of a neighboring country has attacked our cable.”", "“The crew had been warned twice by radio and went on.”"]
      },
      "Then write a fair headline that uses sentences 1, 2 and 4, but not 3."
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       ol:["Step 1: something broke, and we know when.", "Step 2: a likely ship. The time and the net fit.", "This claims step 4, with no evidence.", "It helps with step 3. If they were warned and went on, an accident is less likely."]
      },
      {ex:"Fishing boat suspected after island’s cable breaks; crew had been warned by radio", label:"Model headline"},
      "The word “suspected” does honest work here. It tells the reader that the case is open."
     ]
    },
    {
     h:"Signals from the sky",
     body:[
      "Since about 2020, thousands of small satellites have been flying a few hundred kilometers above us. The largest group is Starlink, owned by the US company SpaceX. Others are being built in China, in Europe and by Amazon. For places without a cable, this can change a lot.",
      {
       list:[
        "**Remote islands:** Fiji’s government has reported new satellite connections for islands in the Lau group, far from the main island. Schools and health workers can get online there. A Pacific news service added a warning: without steady electricity, the dish is of little use.",
        "**After a disaster:** satellites can work when cables and towers are down.",
        "**In war:** on February 24, 2022, an attack on the satellite network KA-SAT cut off thousands of modems in Ukraine and in other European countries. It came about an hour before Russia’s invasion. The UK, the US and the EU said that Russia was responsible. Russia has denied such attacks. Soon after, Ukraine’s army and hospitals came to depend on Starlink."
       ]
      },
      "A satellite link doesn’t replace a cable. One cable can carry far more data than a whole group of satellites can bring to one region."
     ]
    },
    {
     h:"One owner, many users",
     body:[
      "Poland pays for a large part of Ukraine’s Starlink service. European governments have also asked an uncomfortable question: what if the owner of the network, or its government, decides to turn it off? Reuters and others have reported disputes about where the service worked during the war.",
      {
       table:[
        ["Good reasons to rely on it", "Good reasons to worry"],
        ["It exists now, it works, and it saved lives. The alternatives are smaller or still years away.", "A private person can decide about a service that an army or a hospital needs."],
        ["The company took a risk and invested when governments didn’t.", "Users in poor or remote places have no second choice, and prices can change."],
        ["Contracts and laws can set limits for a company.", "A contract is weak if you can’t live without the other side."]
       ]
      },
      "Germany has paid for a European satellite service in Ukraine as a second path, and the EU plans a network of its own. The deeper question returns in Lesson 7: **how much dependence is too much?**"
     ]
    },
    {
     h:"Your turn 2: advise an island",
     body:[
      {h:"Your turn 2"},
      "Imagine an island state with 90,000 people. It has one undersea cable. It can afford **one** of these: (a) a second cable, ready in four years, (b) satellite dishes for the hospital, schools and ministries, ready in three months, with a monthly fee. Write three sentences: your advice, your main reason, and what your plan does **not** solve."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ex:"I would buy the dishes first, because the next storm could come this year and the hospital can’t wait four years. The fee would be in every budget, so I’d ask for a contract with a fixed price for five years. My plan doesn’t solve daily life for everyone: if the cable breaks, homes and shops will still be offline, so we should look for partners to share a second cable.",
       label:"Model answer"
      },
      "The other choice can be right too, for example if the dishes already exist or if a development bank would pay for the cable. A good answer names what it leaves unsolved."
     ]
    },
    {
     h:"Where you’ll see this, and common mistakes",
     body:[
      {
       list:[
        "**When your connection to one country is slow:** look for news about cable repairs before you blame your router.",
        "**On a plane or a ship:** the internet there usually comes from a satellite.",
        "**In headlines:** look for the words “suspected”, “accused”, “charged” and “convicted”. They’re four different things."
       ]
      },
      {
       table:[
        ["Mistake", "Closer to the truth"],
        ["A cut cable is sabotage", "Most damage is by accident. Wait for steps 2 and 3"],
        ["No court case means that nothing happened", "Sometimes the court has no right to judge, or the evidence is missing"],
        ["Convicted sailors prove that a government gave the order", "That is step 4, and it needs its own evidence"],
        ["Satellites will soon replace cables", "They’re a good second path. Cables carry almost all data between continents"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["undersea-cable", "tas-flag-state", "exclusive-economic-zone", "it-redundancy"]}]}
   ],
   try:[
    {
     id:"t7u7-l5-x1",
     after:1,
     type:"order",
     q:"A cable under the sea is damaged. Put these questions in order, from the first one evidence can answer to the hardest.",
     items:[
      {t:"What is broken, and when did it happen?", why:"Measurements in the cable can answer this question first."},
      {t:"Which ship or event caused it?", why:"Ship tracks and marks on the sea floor help to answer this."},
      {t:"Was it done on purpose?", why:"To answer this, you have to know what people knew and did."},
      {t:"Did someone else order it?", why:"This is the hardest step, and you need separate evidence for it."}
     ]
    },
    {
     id:"t7u7-l5-x2",
     after:1,
     type:"match",
     q:"Match each case with its result, as of December 2026.",
     pairs:[
      ["Vezhen, near Sweden", "An accident, and the ship was released", "Prosecutors found no sabotage in this case."],
      ["Hong Tai 58, near Taiwan", "The captain got three years in prison", "The court said that he broke the cable on purpose. China’s government criticized the case."],
      ["Eagle S, Gulf of Finland", "Thrown out, then opened again", "The appeal court said that Finland does have the right to judge this case."],
      ["Fitburg, Gulf of Finland", "Two crew members sentenced, not final", "According to news reports, the two crew members deny the crime and have appealed."]
     ]
    },
    {
     id:"t7u7-l5-x3",
     after:2,
     type:"mcq",
     q:"In 2024, the ship Eagle S damaged cables near Finland. Why did the first Finnish court refuse to judge the case?",
     options:[
      {t:"It found that no cable had been damaged", why:"There was clear damage: a power line stopped for months."},
      {t:"It found that the crew had acted by accident", why:"The court didn’t decide whether it was an accident."},
      {t:"It said that ships are more important than cables", why:"No court said this."},
      {t:"It said that Finland had no right to judge it", ok:true, why:"The ship was registered in another country, and it was outside Finland’s own waters."}
     ]
    },
    {
     id:"t7u7-l5-x4",
     after:5,
     type:"sort",
     q:"Would a cable or a satellite link do this better?",
     buckets:["Cable", "Satellite"],
     items:[
      {t:"Carry the video traffic of a city of three million", b:0, why:"Only a cable has enough room for that much traffic."},
      {t:"Join two data centers on two continents", b:0, why:"Data centers exchange huge amounts of data, and only fiber can carry that much."},
      {t:"Reach a research ship in the middle of the ocean", b:1, why:"A ship moves around, and no cable can follow it."},
      {t:"Connect a rescue team the day after an earthquake", b:1, why:"If there is power, a satellite dish can work within an hour."},
      {t:"Give a village of eighty people on a far island its first link", b:1, why:"For so few people, a cable would cost too much."}
     ]
    },
    {
     id:"t7u7-l5-x5",
     after:1,
     type:"spot",
     q:"Imagine this news report. Tap the parts that go **further than the evidence** in it.",
     ask:"goes too far",
     parts:[
      {t:"A data cable stopped working on Friday evening.", flag:false, why:"Measurements can show when the cable stopped working."},
      " ",
      {t:"A tanker had crossed it a few minutes before.", flag:false, why:"Ship tracks can show where the tanker was."},
      " ",
      {t:"The enemy has begun its attack on our internet.", flag:true, why:"The report has no evidence of a purpose or of a government behind it."},
      " ",
      {t:"Police are questioning the crew.", flag:false, why:"This tells you that the police are still investigating."},
      " ",
      {t:"The guilty captain refuses to confess.", flag:true, why:"Nobody has been convicted yet, and only a court can say that someone is guilty."},
      " ",
      {t:"A repair ship is on its way.", flag:false, why:"You can easily check where the repair ship is."}
     ]
    },
    {
     id:"t7u7-l5-x6",
     after:6,
     type:"mcq",
     q:"Imagine a country whose army uses one private satellite network. What is the best summary of a **fair** concern?",
     options:[
      {t:"A service that you can’t replace gives its owner power", ok:true, why:"The dependence is a problem whether the owner is kind or not."},
      {t:"Private companies always want to harm their customers", why:"Most companies want to keep their customers. The concern is that the army depends on one company."},
      {t:"Satellites are useless in war, so the army wasted money", why:"Satellites have been very useful in war, and that’s why armies depend on them."},
      {t:"The country should forbid all satellites above it", why:"A country can’t really forbid this, and it wouldn’t solve the problem."}
     ]
    },
    {
     id:"t7u7-l5-x7",
     after:1,
     type:"explain",
     q:"A relative sends you a message: “Another cable cut! It’s obviously an attack by a foreign government.” Write a kind reply that uses the steps of evidence.",
     size:"3–5 sentences",
     model:"I saw that too, and it’s worrying. So far, we know that the cable broke and that a ship was nearby. More than a hundred cables are damaged every year, mostly by anchors and fishing. In some recent cases, courts found that a crew did it on purpose, and in one case it was an accident. I’d wait until investigators say which it was, and showing that a government ordered it would need even more evidence.",
     points:["Takes the worry seriously", "Says what is known now", "Mentions that most damage is accidental", "Separates “on purpose” from “ordered by a government”"]
    }
   ],
   apply:{
    intro:"Look at the links of a country you care about. You need only a map and a search engine.",
    tasks:[
     {
      t:"How is this place connected?",
      how:[
       "Open the free map at submarinecablemap.com, or search for “undersea cables” with the name of the country.",
       "Count the cables that come ashore. If the country has no coast, find out which neighbors it depends on.",
       "Do several of them come ashore in the same town?",
       "Search for one time when a link broke. Which step of evidence did the reports reach?",
       "Write one sentence of advice for the government."
      ],
      write:"The place… Number of cables, or the neighbors… Where they come ashore… One break, and the step of evidence… My advice…"
     }
    ],
    proof:"Five lines about one country’s links, with one real break and one sentence of advice."
   },
   read:[
    {
     book:"eir",
     where:"Chapter 12 “Connectivity, Communications and Technology”",
     note:"Short: how networks became a topic between states."
    }
   ],
   sources:[
    {
     t:"Yle News (November 5, 2026), report on the Helsinki District Court’s judgment on the Fitburg",
     url:"https://yle.fi/a/74-20255306"
    },
    {
     t:"Daily Northern (2026), Fitburg sailors appeal prison sentences over cable damage",
     url:"https://www.dailynorthern.com/41949/fitburg-sailors-appeal-prison-sentences-over-cable-damage/"
    },
    {
     t:"The Record (August 2026), Finland appeals court revives case against Eagle S officers over cable breaks",
     url:"https://therecord.media/finland-appeals-court-revives-case-against-eagle-s"
    },
    {
     t:"Euronews (February 3, 2025), Sweden releases Bulgarian ship after ruling out sabotage in Baltic Sea cable rupture",
     url:"https://www.euronews.com/2025/02/03/sweden-releases-bulgarian-ship-after-ruling-out-sabotage-in-baltic-sea-cable-rupture"
    },
    {
     t:"Focus Taiwan (June 12, 2025), report on the sentence for the captain of the Hong Tai 58",
     url:"https://focustaiwan.tw/society/202506120025"
    },
    {
     t:"International Telecommunication Union (2026), Submarine cable resilience: background",
     url:"https://www.itu.int/en/mediacentre/backgrounders/Pages/submarine-cable-resilience.aspx"
    },
    {
     t:"UK government (May 10, 2022), Russia behind cyber-attack with Europe-wide impact an hour before Ukraine invasion",
     url:"https://www.gov.uk/government/news/russia-behind-cyber-attack-with-europe-wide-impact-an-hour-before-ukraine-invasion"
    },
    {
     t:"Government of Fiji, Starlink donation brings new connections and new hope to Lau Islands",
     url:"https://www.fiji.gov.fj/Media-Centre/News/STARLINK-DONATION-BRINGS-NEW-CONNECTIONS-AND-NEW-H"
    }
   ]
  },
  {
   id:"t7u7-l6",
   title:"Cyber operations between states",
   minutes:60,
   hook:{
    q:"Investigators find that an attack on a ministry came from computers in Country B. What does this show about Country B’s government?",
    options:["It ordered the attack", "It allowed the attack", "Not much yet", "It has the best hackers"],
    answer:2,
    reveal:"**Not much yet.** Attackers often work through computers that they have taken over in other countries. An address is a trace, like a stolen car near a bank. To say who drove it, you need much more. This lesson shows how such claims are made, and how to judge them."
   },
   goals:["Explain what attribution is, and why it’s hard", "Read an accusation and find its source, its evidence and how sure it is", "Describe the UN’s rules for how states should behave online", "Give three serious views on whether voluntary rules are enough"],
   learn:[
    {
     h:"Eight months to a name",
     body:[
      {
       lead:"On June 27, 2017, computers in Ukraine began to destroy their own data. Banks, ministries and shops stopped. Within hours, companies in many other countries were hit too."
      },
      "The program became known as NotPetya. It looked like [[ransomware]] and asked for money, but paying didn’t help. How the shipping company Maersk brought its systems back is told in another track, in “Keeping an organization safe”. Here we follow a different question: **who did it, and how do we know?**",
      "Security companies studied the code for months. On February 15, 2018, the UK government said in public that the Russian military was “almost certainly” responsible. The US said the same, and other governments followed. Russia denied it.",
      "So it took almost eight months from the attack to the name. The name came from governments, after work that the public could see only in part."
     ]
    },
    {
     h:"Three kinds of “who”",
     body:[
      "To say who is behind an attack is called **[[tas-attribution|attribution]]**. It has three layers, and each one can be wrong on its own.",
      {
       fig:"<svg viewBox='0 0 340 318'><defs><marker id='t7u7l6-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-sage' x='30' y='8' width='280' height='56' rx='8' stroke-width='2'/><text x='170' y='32' text-anchor='middle'>Technical: which computers?</text><text class='s' x='170' y='49' text-anchor='middle'>tools, times, addresses</text><path class='d-ink' d='M170 66V86' fill='none' stroke-width='2' marker-end='url(#t7u7l6-a)'/><rect class='d-gold' x='30' y='90' width='280' height='56' rx='8' stroke-width='2'/><text x='170' y='114' text-anchor='middle'>Human: which group?</text><text class='s' x='170' y='131' text-anchor='middle'>habits, targets, mistakes, sources</text><path class='d-ink' d='M170 148V168' fill='none' stroke-width='2' marker-end='url(#t7u7l6-a)'/><rect class='d-rose' x='30' y='172' width='280' height='56' rx='8' stroke-width='2'/><text x='170' y='196' text-anchor='middle'>Political: say it in public?</text><text class='s' x='170' y='213' text-anchor='middle'>which state, how sure, what next</text><text x='170' y='254' text-anchor='middle'>At every step, ask:</text><text class='s' x='170' y='274' text-anchor='middle'>How sure are they, what can we see,</text><text class='s' x='170' y='291' text-anchor='middle'>and who else agrees?</text></svg>",
       alt:"Three steps from top to bottom. Technical: which computers? Clues are tools, times and addresses. Human: which group? Clues are habits, targets, mistakes and secret sources. Political: should we say it in public? This includes which state, how sure, and what comes next. At every step, ask how sure they are, what we can see, and who else agrees.",
       cap:"The last step is a decision, not a discovery."
      },
      "An example of the first layer: in August 2022, a senior US politician visited Taiwan. According to a study by a scholar of cybercrime, Taiwan’s government counted 23 times more cyberattacks than usual on one day. Many came from addresses in Russia and China. That shows where the messages came from. It doesn’t show who sent them, or why.",
      "The second layer often uses secret sources. A government may say, “We’re sure, but we can’t show you why.” That can be true: showing the evidence may tell the other side how to hide better. It also means that you’re asked to trust someone."
     ]
    },
    {
     h:"Accusations go in many directions",
     body:[
      "News in one country often shows only one direction. Here are three public cases. The table says who accused whom, and what the answer was.",
      {
       table:[
        ["When", "Who said it", "The accused", "The answer"],
        ["2018", "UK, US and others: NotPetya", "Russia’s military", "Russia denied it"],
        ["May 2022", "UK, US and EU: the attack on the satellite network KA-SAT", "Russia", "Russia has denied such attacks"],
        ["October 2025", "China: break-ins at its National Time Service Center", "The US National Security Agency", "No admission. US officials, for their part, accuse groups linked to China, and China denies that"]
       ]
      },
      "Are all three equally proven? The table can’t tell you, and neither can the number of accusations. Look at each case: how much was published, and did others check it? For NotPetya, companies in several countries had studied the code, and in 2020 the US charged six Russian officers over this attack and others. A charge isn’t a verdict: a court would still have to hear both sides. For the time center, China’s agency published a technical report of its own. For any such report, ask whether researchers from other countries could check it.",
      "Spying is also different from destroying. Most states spy, and international law says little about it. Destroying a hospital’s data is another matter."
     ]
    },
    {
     h:"Your turn 1: read an accusation",
     body:[
      {h:"Your turn 1"},
      "Imagine this news text. Find: who makes the claim, how sure they are, what evidence is public, and what the accused says. What’s missing?",
      {
       ex:"Officials in Country A say it is “highly likely” that a group working for Country B stole letters from the health ministry. A security company says the group used the same tools in two earlier cases. Country B’s embassy calls the claim “baseless”. The officials did not publish their evidence.",
       label:"Practice text"
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Question", "Answer"],
        ["Who makes the claim?", "Officials in Country A"],
        ["How sure are they?", "“Highly likely”: strong, but not certain"],
        ["What is public?", "A company’s statement about tools that were used before"],
        ["What does the accused say?", "It denies the claim, and gives no details"],
        ["What’s missing?", "The officials’ evidence, and a view from someone who has no part in the dispute"]
       ]
      },
      "Also ask who the security company works for. A company may be careful and correct, and still have customers on one side. That isn’t a reason to ignore it. It’s a reason to look for a second one."
     ]
    },
    {
     h:"Rules that states have agreed on",
     body:[
      "No world police exists for the internet. But states have agreed on some rules. In 2015, experts from 20 countries, including the US, Russia and China, wrote eleven [[voluntary-cyber-norms|voluntary norms]]. All UN members later supported them. Here are four, in simple words:",
      {
       list:[
        "Don’t damage another country’s hospitals, power or water in peacetime.",
        "Don’t attack the emergency teams that repair computer systems.",
        "Help when another country asks for help with an attack on such services.",
        "Don’t let your territory be used for attacks, if you know about them."
       ]
      },
      "After years of temporary groups, the UN now has a permanent forum. It has a very long name, so people call it the **Global Mechanism**. It held its first full meeting in New York from July 20 to 24, 2026. How the norms grew is told in {{cyber-norms}}.",
      "It isn’t only a talk between large powers. In 2024, the African Union published a common position: international law applies online too, and entering another state’s systems without permission can break its [[sovereignty]]. Smaller states also ask for something practical: training, tools and people."
     ]
    },
    {
     h:"Are voluntary rules enough?",
     body:[
      "Three views are heard in these meetings. Each has serious defenders.",
      {
       table:[
        ["View", "Best argument", "Hard question for it"],
        ["**Use the rules we have**", "We already have international law and eleven norms. A new treaty would take ten years. Let’s name those who break the rules", "Naming hasn’t stopped the attacks. What will?"],
        ["**Write a binding treaty**", "A promise that nobody has to keep is weak. Real law treats large and small states alike", "Who would check it, when attribution is so hard?"],
        ["**Build defenses first**", "Most attacks succeed because of old software and missing staff. Help countries to protect themselves", "Can poor defenses be repaired as fast as attackers find new ways?"]
       ]
      },
      "The US, the EU and Japan have often supported the first view, and Russia the second, with support from some other states. Many developing countries stress the third. A state can hold more than one view, and views change.",
      "**What could change a mind?** For example: a case where naming a state led to fewer attacks, or a treaty in another field that worked although cheating was hard to see."
     ]
    },
    {
     h:"Your turn 2: write it fairly",
     body:[
      {h:"Your turn 2"},
      "Rewrite this headline so that it says only what is known. Use the practice text from Your turn 1.",
      {ex:"COUNTRY B HACKS HOSPITALS", label:"Practice headline"}
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ex:"Country A says group linked to Country B “highly likely” stole health ministry letters; B denies it",
       label:"Model headline"
      },
      "Three things changed. The headline now names **who says it** and **how sure** they are, and it gives the answer of the accused. It also says “ministry letters”, because no hospital was attacked. In a dispute between states, a wrong detail like that can do real damage."
     ]
    },
    {
     h:"Where you’ll see this, and common mistakes",
     body:[
      {
       list:[
        "**In the news:** look for “linked to”, “working for” and “based in”. They mean different things.",
        "**On a phone or computer:** when an update is called urgent, install it. State groups get in through the same weak points as criminals.",
        "**At work or in a club:** if you’re told that “a foreign state” is behind a strange message, do the same as always: don’t click, and report it."
       ]
      },
      {
       table:[
        ["Mistake", "Closer to the truth"],
        ["An address in a country proves that its government did it", "It’s a first clue. Attackers use other people’s computers"],
        ["If the evidence is secret, the claim is false", "It may be true. You’re asked to trust, so ask who else has checked"],
        ["Only two or three countries do this", "Many states spy online, and several have been accused of attacks"],
        ["There are no rules online", "There are: international law and the eleven norms. Making states follow them is the problem"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["tas-attribution", "cyber-conflict", "voluntary-cyber-norms", "ransomware"]}]}
   ],
   try:[
    {
     id:"t7u7-l6-x1",
     after:1,
     type:"sort",
     q:"Which layer of attribution does each clue belong to?",
     buckets:["Technical", "Human", "Political"],
     items:[
      {t:"The messages came through a computer in Brazil", b:0, why:"This clue is only an address, so it says little about the people behind the messages."},
      {t:"The same tool was used in an earlier attack", b:0, why:"Tools leave technical traces. But other people can also copy or buy the same tools."},
      {t:"The group works from 9 to 5 in one time zone", b:1, why:"Working hours are a human habit. They’re a helpful clue, but a group can fake them."},
      {t:"A person inside the group gave information", b:1, why:"The information comes from a person, so this is a human source."},
      {t:"The government decides to name a state on Friday", b:2, why:"The government decides whether to say it in public, and that’s a political decision."},
      {t:"Three allies agree to publish the same sentence", b:2, why:"The allies do this together so that the claim has more weight."}
     ]
    },
    {
     id:"t7u7-l6-x2",
     after:0,
     type:"mcq",
     q:"The UK government said that a state was “almost certainly” behind a cyberattack. Why do those two words matter?",
     options:[
      {t:"They show that the government was only guessing", why:"“Almost certainly” is far stronger than a guess."},
      {t:"They mean that a court had already judged the case", why:"No court had decided the case at that time."},
      {t:"They are polite words that have no meaning", why:"Governments choose words like these with care, so they do have a meaning."},
      {t:"They tell the reader how sure the government was", ok:true, why:"When a government makes a careful claim, it says how sure it is."}
     ]
    },
    {
     id:"t7u7-l6-x3",
     after:5,
     type:"match",
     q:"Imagine these four events. Match each one with the norm that speaks about it.",
     pairs:[
      ["A state shuts down another country’s water works in peacetime", "Don’t damage vital services", "People can’t live without water, so the water works are a vital service."],
      ["Someone attacks the team that repairs a country’s networks", "Leave emergency teams alone", "This team helps when networks fail, a little like medical workers help people."],
      ["A ministry learns that attacks come from its country, and does nothing", "Don’t let your territory be used", "The ministry knows about the attacks, so it has a duty to act."],
      ["A country with a blocked hospital system asks for help", "Help when asked", "According to this norm, states should answer such requests."]
     ]
    },
    {
     id:"t7u7-l6-x4",
     after:4,
     type:"spot",
     q:"Tap the words in this practice text that tell you **how sure** the speaker is, or **who** is speaking.",
     ask:"shows source or confidence",
     parts:[
      {t:"According to the ministry,", flag:true, why:"“According to” tells you who the source is."},
      " ",
      {t:"the attack began on Monday.", flag:false, why:"This part tells you only what the ministry claims."},
      " ",
      {t:"It was probably the same group as last year.", flag:true, why:"“Probably” shows that the speaker isn’t certain."},
      " ",
      {t:"The group sent false invoices.", flag:false, why:"This sentence only describes what happened."},
      " ",
      {t:"Two outside companies reached the same result.", flag:true, why:"You learn here that others have checked the claim."},
      " ",
      {t:"The ministry has 900 employees.", flag:false, why:"Even if this is true, it says nothing about the evidence."}
     ]
    },
    {
     id:"t7u7-l6-x5",
     after:6,
     type:"mcq",
     q:"In a debate about rules for cyberspace, someone says, “A promise that nobody has to keep is weak.” Who argues like this?",
     options:[
      {t:"People who want a binding treaty", ok:true, why:"These people want states to have real duties and not only good intentions."},
      {t:"People who want to use the rules we have", why:"These people say that the law and norms we have are enough if states act on them."},
      {t:"People who want to build defenses first", why:"These people speak mostly about training, tools and staff."},
      {t:"People who think that no rules are possible", why:"If they think that no rules are possible, they wouldn’t ask for a stronger promise."}
     ]
    },
    {
     id:"t7u7-l6-x6",
     after:2,
     type:"mcq",
     q:"China and the US each accuse the other of cyber operations. What is the most careful conclusion?",
     options:[
      {t:"Both must be lying, because each one blames the other", why:"It’s possible that both of them are right."},
      {t:"The one who spoke first is right", why:"Someone can speak first and still be wrong, so this isn’t evidence."},
      {t:"Each case needs its own evidence", ok:true, why:"One accusation doesn’t cancel the other, and it doesn’t prove the other either."},
      {t:"Both must be telling the truth about everything", why:"Some of their claims may be strong, and others may be weak."}
     ]
    },
    {
     id:"t7u7-l6-x7",
     after:1,
     type:"explain",
     q:"A classmate says, “If they know who did it, why don’t they show us the proof?” Give a balanced answer.",
     size:"3–5 sentences",
     model:"Sometimes they have a good reason. If a government shows exactly what it saw, the attackers learn how they were found, and they’ll hide better next time. But secrecy also makes it easy to be wrong, or to accuse someone for political reasons. So I look for other signs: did independent companies find the same thing, and how sure do the officials say they are? I can take a claim seriously and still say that I can’t check it myself.",
     points:["Gives a good reason for secrecy", "Gives a good reason for doubt", "Names one way to check, such as independent researchers", "Doesn’t say that all governments lie or that all tell the truth"]
    }
   ],
   apply:{
    intro:"Choose one real news report in which a government or a company names who was behind a cyberattack.",
    tasks:[
     {
      t:"An attribution card",
      how:[
       "Search for “attributes cyberattack to” or “accuses … of cyberattack” with a year.",
       "Write who makes the claim, and against whom.",
       "Copy the two or three words that show how sure they are.",
       "Write what evidence is public, and who else has checked it.",
       "Write what the accused answered.",
       "Give your own level of trust: low, medium or high, with one reason."
      ],
      write:"Who says it… About whom… How sure (their words)… Public evidence… Who else checked… The answer… My trust, and why…"
     }
    ],
    proof:"A card with seven short lines, and a reason for your level of trust."
   },
   read:[
    {
     book:"csy22",
     where:"Section 5.3 “Psyops and Cyberwar in Taiwan”",
     note:"A short account of August 2022. Notice which claims have a source."
    },
    {
     book:"ospol",
     where:"Section 15.2 “International Law”",
     note:"Why rules between states work differently from rules inside a state."
    }
   ],
   sources:[
    {
     t:"The Register (February 15, 2018), UK names Russia as source of NotPetya, USA follows suit",
     url:"https://www.theregister.com/2018/02/15/uk_names_russian_military_as_source_of_notpetya/"
    },
    {
     t:"Engadget (February 15, 2018), Russia denies UK claim it was behind NotPetya cyberattack",
     url:"https://www.engadget.com/2018/02/15/russia-denies-uk-claim-it-was-behind-notpetya-cyberattack/"
    },
    {
     t:"Radio Free Europe/Radio Liberty (October 2020), U.S. Charges Six Russian Military Officers With “Destructive” Global Hacking Campaign",
     url:"https://www.rferl.org/a/us-charges-six-russian-military-officers-with-destructive-global-hacking-campaign/30901796.html"
    },
    {
     t:"AP (copy on AOL, October 2025), China accuses US of cyberattack on national time center",
     url:"https://www.aol.com/articles/china-accuses-us-cyberattack-national-075339739.html"
    },
    {
     t:"Lennon Chang, Psyops and Cyberwar in Taiwan, in China Story Yearbook: Chains (ANU Press, 2023)",
     url:"https://press.anu.edu.au/publications/series/china-story-yearbook/chains"
    },
    {
     t:"UN Office for Disarmament Affairs, Global Mechanism on ICTs in the Context of International Security: Plenary (2026)",
     url:"https://meetings.unoda.org/-/global-mechanism-on-icts-in-the-context-of-international-security-plenary-2026"
    },
    {
     t:"NATO CCDCOE, Cyber Law Toolkit: Common position of the African Union (2024)",
     url:"https://cyberlaw.ccdcoe.org/wiki/Common_position_of_the_African_Union_(2024)"
    }
   ]
  },
  {
   id:"t7u7-l7",
   title:"Digital sovereignty",
   minutes:60,
   hook:{
    q:"In July 2025, employees of an oil company in India suddenly couldn’t use their email. The company hadn’t broken any Indian law, it said. What had happened?",
    options:["A storm had destroyed the servers", "Their US software supplier had stopped the service after European sanctions", "The employees had forgotten their passwords", "India’s government had blocked the internet"],
    answer:1,
    reveal:"**A US supplier stopped a service in India because of a European decision.** The company, Nayara Energy, went to court in Delhi, and within days the service was back. The case raised a question that governments and companies ask everywhere: who can switch us off?"
   },
   goals:["Explain digital sovereignty with three simple questions", "Compare what Germany, India and Brazil did, and why", "Give the best case for and against “buying at home”", "Judge when a dependence is acceptable, and what a good exit looks like"],
   learn:[
    {
     h:"Switched off from far away",
     body:[
      {lead:"Nayara Energy runs one of India’s largest oil refineries. A Russian oil company owns almost half of it."},
      "In July 2025, the European Union put Nayara on a sanctions list. Soon after, Microsoft stopped some services for the company, including email. Nayara answered that it worked under Indian law and had paid for its licenses. It went to the High Court in Delhi. On July 30, before the court could decide, the service was back and the case was closed.",
      "The story didn’t end there. According to Indian news reports, the same court ordered another supplier, the German company SAP, to restore its services to Nayara in September 2026, and later refused to pause that order.",
      "Each side had a reason. A global supplier must follow the law in several places at once, and those laws can pull in different directions. A customer expects that a paid service keeps running. Who should win? Before you decide, look at what lies under the question."
     ]
    },
    {
     h:"Three questions about control",
     body:[
      "**[[tas-digital-sovereignty|Digital sovereignty]]** means being able to make your own decisions about the technology you depend on. The words are used by governments, companies and also by Indigenous peoples who want a say about their own data. They mean different things to different speakers, so ask three questions:",
      {
       ol:[
        "**Who can switch it off?** A supplier, a foreign government, a broken cable?",
        "**Whose law applies?** Where is the supplier’s home, and who can ask for the data?",
        "**Could we leave?** How long would it take to move to something else, and what would we lose?"
       ]
      },
      "The third question is the most practical one. If leaving is almost impossible, people speak of [[vendor-lock-in]].",
      "Don’t mix this up with [[cyber-sovereignty]]. That is the claim that a state may control what happens online inside its borders, including what people read. A government can want digital sovereignty without that, and some critics fear that one can lead to the other."
     ]
    },
    {
     h:"A German state changes its software",
     body:[
      "Schleswig-Holstein, a state in northern Germany, decided to replace Microsoft’s office programs with free, open ones such as LibreOffice. In December 2025, its government reported that about 80 percent of the workplaces outside the tax offices had changed. It expects to save more than 15 million euros a year in licenses. Against this, it plans one-time costs of about 9 million euros in 2026.",
      "It wasn’t smooth. When email was moved in 2025, a police union spoke of “chaos”, and the responsible minister admitted problems. Special programs still need the old software.",
      "Others are moving in the same direction. In October 2025, news reports said that the International Criminal Court in The Hague would move to a European office system called openDesk. Earlier that year, the US had put sanctions on the court’s prosecutor, and reports said that the prosecutor had lost access to a Microsoft email account. Who decided this is disputed. Microsoft says that it never stopped its services to the court. France is replacing foreign video meeting tools in its public offices with one of its own.",
      {
       fig:"<svg viewBox='0 0 340 352'><defs><marker id='t7u7l7-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><text class='s' x='170' y='18' text-anchor='middle'>More freedom to leave, more work and cost</text><rect class='d-sage' x='110' y='30' width='222' height='56' rx='8' stroke-width='2'/><text x='221' y='54' text-anchor='middle'>Run it yourself</text><text class='s' x='221' y='71' text-anchor='middle'>your staff, your machines</text><rect class='d-sage' x='76' y='98' width='222' height='56' rx='8' stroke-width='2'/><text x='187' y='122' text-anchor='middle'>Open software, local help</text><text class='s' x='187' y='139' text-anchor='middle'>many firms can do the work</text><rect class='d-gold' x='42' y='166' width='222' height='56' rx='8' stroke-width='2'/><text x='153' y='190' text-anchor='middle'>One supplier, tested exit</text><text class='s' x='153' y='207' text-anchor='middle'>your data can move</text><rect class='d-rose' x='8' y='234' width='222' height='56' rx='8' stroke-width='2'/><text x='119' y='258' text-anchor='middle'>One supplier, no exit</text><text class='s' x='119' y='275' text-anchor='middle'>if it stops, you stop</text><path class='d-ink' d='M22 228V40' fill='none' stroke-width='2' marker-end='url(#t7u7l7-a)'/><text class='s' x='170' y='316' text-anchor='middle'>Less work and cost, less freedom to leave</text><text class='s' x='170' y='338' text-anchor='middle'>No step is right for everything.</text></svg>",
       alt:"A staircase with four steps. At the bottom: one supplier and no exit; if it stops, you stop. Next: one supplier with a tested exit; your data can move. Next: open software with local help; many firms can do the work. At the top: run it yourself, with your own staff and machines. Going up gives more freedom to leave, and more work and cost. No step is right for everything.",
       cap:"A choice for each system, not for a whole country at once."
      }
     ]
    },
    {
     h:"India and Brazil: build a public road for payments",
     body:[
      "In 2016, India started UPI. It’s a public system that lets any bank or app send money to any other, by phone, in seconds. In November 2026, it handled 24.7 billion payments. Street sellers use it with a printed code. Much of its traffic runs through two private apps, PhonePe and Google Pay, and both have foreign owners or investors. So India built the road, and private cars drive on it.",
      "Brazil’s central bank started a similar system, Pix, in 2020. It became the most used way to pay in the country. Then it entered a trade dispute. In 2025, the US government began to examine several Brazilian policies, and electronic payments were one of them. In June 2026, it called the policies unfair to American companies. In July 2026, a tariff of 25 percent on many Brazilian goods began.",
      {
       table:[
        ["The US government’s view", "The Brazilian government’s view"],
        ["A central bank that makes the rules **and** runs its own system has an advantage over private card companies.", "Pix is open to every bank and company, including foreign ones. It made payments cheaper for people and shops."],
        ["Trade partners should treat foreign and home companies equally.", "A country may build public services. Brazil calls the tariffs unjustified and has taken the case to the World Trade Organization."]
       ]
      },
      "The tariff also had other reasons on its list, such as ethanol and forest protection. So it’s not correct to say, “There was a tariff because of Pix.” Pix was one part. In December 2026, the World Trade Organization set up a panel to examine the tariffs. As of that month, there was no ruling."
     ]
    },
    {
     h:"Your turn 1: three questions for a school",
     body:[
      {h:"Your turn 1"},
      "Imagine a school with 600 students. All homework, grades and messages are in one online program from a foreign company. Nobody has ever downloaded a copy. Answer the three questions: Who can switch it off? Whose law applies? Could we leave? Then suggest one step that costs almost nothing."
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Question", "Answer for the school"],
        ["Who can switch it off?", "The company, the internet provider, or a new law in either country"],
        ["Whose law applies?", "At least two: the school’s country and the company’s"],
        ["Could we leave?", "Not now. Nobody knows if the grades can be exported"]
       ]
      },
      {
       ex:"Next week, we download all grades and class lists and open the files on another computer. We write down how it was done. From then on, we do it at the end of every month.",
       label:"Model step"
      },
      "The school doesn’t have to change its program. It has moved from “no exit” to “tested exit”, and that may be enough."
     ]
    },
    {
     h:"Should public offices buy at home?",
     body:[
      "In June 2026, the European Commission proposed a law on cloud services and AI. Among other things, it would set levels of independence for services that public offices buy. As of December 2026, it was a proposal and could still change. The debate about it is a good example of two serious sides.",
      {
       table:[
        ["The case for", "The case against"],
        ["A hospital or a ministry must work even if a foreign government is angry with us.", "Large global clouds are among the best protected in the world. A weaker local one could be less safe."],
        ["Public money should also build skills and companies here.", "That is protectionism. It makes services more expensive, and other countries will answer in the same way."],
        ["Without some large first customers, no alternative can ever grow.", "If a local product is good, it doesn’t need a rule. The rule protects the bad ones."],
        ["We don’t have to replace everything, only what we can’t do without.", "Who decides what that is? Such lists tend to grow."]
       ]
      },
      "An association of technology companies, CCIA, called the plan discriminatory. Other critics say that such plans don’t go far enough. The large cloud companies have also answered with offers of their own: data centers with local staff and separate contracts for Europe.",
      "**What could change a mind?** For supporters: signs that local services fail more often or leak more data. For critics: more cases in which a government or a court was cut off for political reasons."
     ]
    },
    {
     h:"Your turn 2: which step for which system?",
     body:[
      {h:"Your turn 2"},
      "Look at the staircase again. Imagine a town. For each system, which step would you choose, and why? (a) the list of who lives where, (b) the program that makes posters for the summer festival, (c) the control of the water pumps."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       table:[
        ["System", "A sensible step", "Reason"],
        ["(a) Residents’ list", "Open software with local help, or a tested exit", "The data is private, and the town can’t work without it"],
        ["(b) Posters", "One supplier is fine", "If it stops, someone uses another program"],
        ["(c) Water pumps", "Run it yourself, with a way to work by hand", "People’s health depends on it, on every day of the year"]
       ]
      },
      "You may have chosen one step higher or lower. The point is that the answer **depends on what happens if the system stops**. The more serious that is, the more an exit is worth."
     ]
    },
    {
     h:"Where you’ll see this, and common mistakes",
     body:[
      {
       list:[
        "**In your own accounts:** many services have a button called “Export” or “Download your data”. It’s your exit.",
        "**In a shop:** a payment code from a public system and a card from a private one may be next to each other at the cash register.",
        "**In a contract at work:** look for the sentence about what happens to your data at the end."
       ]
      },
      {
       table:[
        ["Mistake", "Closer to the truth"],
        ["Digital sovereignty means making everything yourself", "No country does. It means having a real choice"],
        ["Open software costs nothing", "There’s often no license fee, but help, training and moving cost money"],
        ["Data stored in my country is under my country’s law only", "The supplier’s home country may also have a say"],
        ["Everyone who wants this is against foreigners, or everyone who doubts it is paid by large companies", "Both sides have good reasons. Listen to the reasons"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["tas-digital-sovereignty", "vendor-lock-in", "cyber-sovereignty", "protectionism"]}]}
   ],
   try:[
    {
     id:"t7u7-l7-x1",
     after:1,
     type:"match",
     q:"A team talks about an online service. Match each question with the bigger question behind it.",
     pairs:[
      ["“Can the company stop our email if its government says so?”", "Who can switch it off?", "This question asks who has power over the service."],
      ["“Could a court in another country ask for our files?”", "Whose law applies?", "If a court in another country can ask for the files, that country’s law applies to them."],
      ["“Has anyone tried to move the archive to another program?”", "Could we leave?", "This person wants to know whether anyone has tested the exit."]
     ]
    },
    {
     id:"t7u7-l7-x2",
     after:6,
     type:"sort",
     q:"A government wants to buy more technology from local suppliers. Is each argument for this, or against it?",
     buckets:["For", "Against"],
     items:[
      {t:"A ministry must work in any political crisis", b:0, why:"The ministry can’t risk that someone abroad switches off its services."},
      {t:"New local suppliers need a first large customer", b:0, why:"Supporters say that a new market needs help to get started."},
      {t:"Public money can build skills in the region", b:0, why:"This argument is about jobs and knowledge in the region."},
      {t:"Other countries may answer with rules of their own", b:1, why:"Critics warn that countries could answer each other with more and more rules."},
      {t:"A small provider may protect data less well", b:1, why:"Critics say that a bigger provider can often protect data better."},
      {t:"The list of “important” systems may keep growing", b:1, why:"Critics doubt that governments will keep to the limits."}
     ]
    },
    {
     id:"t7u7-l7-x3",
     after:3,
     type:"mcq",
     q:"Which sentence about the tariff on Brazilian goods is the most careful?",
     options:[
      {t:"Payments were one of several reasons the US gave", ok:true, why:"The US also gave other reasons, for example ethanol and forest protection."},
      {t:"The US put a tariff on Brazil because of Pix", why:"This sentence leaves out the other reasons that the US gave."},
      {t:"The tariff had nothing to do with payments", why:"Electronic payments were on the list of reasons."},
      {t:"Brazil put a tariff on itself to protect Pix", why:"The US government put this tariff on Brazilian goods."}
     ]
    },
    {
     id:"t7u7-l7-x4",
     after:2,
     type:"number",
     q:"Imagine an office that pays $240,000 a year for software. Changing to open programs costs $180,000 once, and $150,000 a year after that for help and training. After how many years has the change paid for itself?",
     answer:2,
     tol:0,
     unit:"years",
     why:"The office saves $240,000 − $150,000 = $90,000 a year. $180,000 ÷ $90,000 = **2 years**.",
     wrongs:[
      {v:0.75, tol:0.01, why:"You left out the $150,000 for help and training, which the office pays every year."},
      {v:1.2, tol:0.01, why:"You divided by the yearly cost. Divide the one-time cost by the money that the office saves each year."}
     ],
     hint2:"First find how much the office saves each year."
    },
    {
     id:"t7u7-l7-x5",
     after:1,
     type:"mcq",
     q:"“Our government wants to decide what citizens may read online.” Which idea is this?",
     options:[
      {t:"Digital sovereignty", why:"Digital sovereignty means that you have a real choice about the technology you depend on."},
      {t:"Vendor lock-in", why:"People talk about vendor lock-in when it’s hard to leave a supplier."},
      {t:"Cyber sovereignty", ok:true, why:"This government wants to control the internet inside its own borders."},
      {t:"Open software", why:"Open software means programs whose code everyone can use."}
     ]
    },
    {
     id:"t7u7-l7-x6",
     after:5,
     type:"spot",
     q:"Imagine that a small charity wrote this plan. Tap the parts that make it **easier to leave** its supplier.",
     ask:"helps to leave",
     parts:[
      {t:"We use one program for all our members’ data.", flag:false, why:"This sentence tells you what the charity depends on."},
      " ",
      {t:"On the first day of each month, we save a copy in a common file type.", flag:true, why:"The charity can open this copy in other programs, so its data isn’t stuck."},
      " ",
      {t:"The program has a nice blue design.", flag:false, why:"The design doesn’t help the charity to leave."},
      " ",
      {t:"Last spring, we opened the copy in another program, and it worked.", flag:true, why:"The charity has tested its exit, so it knows that it can really leave."},
      " ",
      {t:"The contract ends every year and can be stopped with a letter.", flag:true, why:"With a short contract, it’s cheaper to leave."},
      " ",
      {t:"We chose the program because a friend likes it.", flag:false, why:"This explains why the charity chose the program. It says nothing about how to leave it."}
     ]
    },
    {
     id:"t7u7-l7-x7",
     after:6,
     type:"explain",
     q:"Two neighbors argue about whether the city should stop using a large foreign cloud. Write what each could say at their best, and one question that both would find fair.",
     size:"3–5 sentences",
     model:"The first neighbor could say that the city keeps private data and must work even if another government puts pressure on the supplier. The second could say that the large cloud is well protected and cheaper, and that a small local one might fail more often. A fair question for both: which three systems would hurt us most if they stopped tomorrow? They may find that they agree on those three and disagree only about the rest.",
     points:["Gives a strong reason for each side", "Doesn’t show which side you prefer", "Asks a question that facts can help to answer", "Mentions that not all systems are equally important"]
    }
   ],
   apply:{
    intro:"Test your own exit. Use an account that isn’t a bank account. Don’t send the file to anyone, and delete it afterward if the device is shared.",
    tasks:[
     {
      t:"Could I leave?",
      how:[
       "Choose one service that holds something you’d miss: photos, notes, contacts or a calendar.",
       "Answer the three questions for it: Who can switch it off? Whose law applies? Could I leave?",
       "Find the button “Export” or “Download your data” in the settings, or in the help pages.",
       "If you like, download a copy and open it. Did everything come with it?",
       "Decide: stay as it is, stay with a yearly copy, or move. Give your reason."
      ],
      write:"The service (general words)… Who can switch it off… Whose law… Could I leave… What I found… My decision, and why…"
     }
    ],
    proof:"Three answers and one decision for one service, with a reason."
   },
   read:[
    {book:"ospol", where:"Section 14.3 “Sovereignty and Anarchy”", note:"Where the word sovereignty comes from in politics."},
    {book:"osecon", where:"Section 34.5 “The Tradeoffs of Trade Policy”", note:"What protection costs, and who pays."}
   ],
   sources:[
    {
     t:"ThePrint (July 2025), Microsoft restores services to Nayara, lawsuit disposed of",
     url:"https://theprint.in/economy/microsoft-restores-services-to-nayara-lawsuit-disposed-of/2707726"
    },
    {
     t:"Business Standard (September 22, 2026), report on the Delhi High Court’s order to SAP about services for Nayara Energy",
     url:"https://www.business-standard.com/india-news/sap-restore-nayara-energy-services-delhi-hc-eu-sanctions-126092200448_1.html"
    },
    {
     t:"Government of Schleswig-Holstein (December 4, 2025), press release on open-source software in the administration (in German)",
     url:"https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/I/Presse/PI/2025/cds/251204_cds_open-source"
    },
    {
     t:"heise online (2025), Open source migration: Schleswig-Holstein’s digital minister admits problems",
     url:"https://www.heise.de/en/news/Open-source-migration-Schleswig-Holstein-s-digital-minister-admits-problems-10667872.html"
    },
    {
     t:"The Register (October 31, 2025), report on the International Criminal Court’s change of office software",
     url:"https://www.theregister.com/2025/10/31/international_criminal_court_ditches_office/"
    },
    {
     t:"Punekar News (December 2026), UPI Transactions Rise 21% to 24.72 Billion in November 2026",
     url:"https://www.punekarnews.in/upi-transactions-rise-21-to-24-72-billion-in-november-2026/"
    },
    {
     t:"US Federal Register (July 20, 2026), Notice of Action: Brazil’s acts, policies, and practices related to digital trade and electronic payment services, and other matters",
     url:"https://www.federalregister.gov/documents/2026/07/20/2026-14542/notice-of-action-brazils-acts-policies-and-practices-related-to-digital-trade-and-electronic-payment"
    },
    {
     t:"World Trade Organization (December 17, 2026), news item on the meeting of the Dispute Settlement Body",
     url:"https://www.wto.org/english/news_e/news26_e/dsb_17dec26_587_e.htm"
    },
    {
     t:"European Parliament Research Service (2026), Cloud and AI development act (briefing)",
     url:"https://www.europarl.europa.eu/RegData/etudes/BRIE/2026/797046/EPRS_BRI(2026)797046_EN.pdf"
    },
    {
     t:"CCIA (June 2026), Discriminatory EU Cloud and AI Development Act Risks Severe Market Fragmentation (view of an industry association)",
     url:"https://ccianet.org/news/2026/06/discriminatory-eu-cloud-and-ai-development-act-risks-severe-market-fragmentation/"
    }
   ]
  },
  {
   id:"t7u7-l8",
   title:"Reading a technology dispute from several sides",
   minutes:70,
   hook:{
    q:"In October 2025, a carmaker stopped a factory in Mexico because it was missing some simple chips. The chips cost a few cents each. What was behind it?",
    options:["A fire in a chip factory", "A dispute about who controls a Dutch company with a Chinese owner", "A strike of truck drivers", "A mistake in the carmaker’s computer"],
    answer:1,
    reveal:"**A fight over a company in the Netherlands called Nexperia.** Governments in three countries, judges in two and carmakers on several continents took part. Each side has a story that makes sense from the inside. In this lesson, you’ll learn to hold them next to each other, and then trace a phone around the world."
   },
   goals:["Build a neutral timeline before you listen to any side", "Tell at least three sides of one dispute, each as its own supporters would", "Sort statements into facts, claims, values and open questions", "Use the whole unit to trace one phone around the world"],
   learn:[
    {
     h:"A few cents each",
     body:[
      {
       lead:"Late in October 2025, Honda stopped making cars in Mexico. Carmakers in Germany and Japan warned that they might be next. What was missing were simple chips, the kind that switch a light or lock a door."
      },
      "Many of them came from **Nexperia**, a company in Nijmegen in the Netherlands. It once belonged to Philips. Its chips are printed in Europe, mainly in Germany and the UK, and most of them are packed and tested in China. Since 2019, the owner has been a Chinese company, Wingtech.",
      "Within a few weeks, a Dutch minister, a Dutch court and China’s Ministry of Commerce had all acted. The chips stopped moving between the two halves of one company.",
      "If you read about it in Dutch, Chinese, German or English, you met four different stories. So we begin with something dull and very useful: a timeline."
     ]
    },
    {
     h:"First, a timeline without adjectives",
     body:[
      {
       table:[
        ["When", "What happened"],
        ["December 2024", "The US puts Wingtech on its Entity List, which limits trade with it"],
        ["September 2025", "The US extends such limits to companies that a listed firm owns by half or more. The Dutch minister uses a law from the Cold War period and orders Nexperia not to move important parts of the business"],
        ["October 2025", "A court in Amsterdam suspends Nexperia’s Chinese director and puts an administrator in charge of the shares. China limits exports from Nexperia’s Chinese plant. Carmakers run short"],
        ["November 2025", "The US and China pause several measures. The minister suspends the order. The court’s measures stay"],
        ["February 2026", "The court orders an investigation into how the company was run. The director stays suspended"],
        ["2026", "A court in China sides with Wingtech’s part of the company on several points and freezes Nexperia’s assets there. In October, Nexperia claims 2 billion dollars from Wingtech"],
        ["November 2026", "The Amsterdam court lets the officials it appointed talk to new investors, and tells Wingtech not to interfere. Wingtech says that it will appeal, and that the order has no effect in China. It also rejects a plan to split up the company"]
       ]
      },
      "**As of December 2026, the dispute is open.** In June, the advocate general, who advises the Dutch Supreme Court, said that the Amsterdam rulings could stand. The Supreme Court doesn’t have to follow this advice, and its own decision was expected in December. Search for “Nexperia” to find the newest state.",
      "Notice what isn’t in the table: “seized”, “stole”, “saved”, “bullied”. All of these words have been used in public. Each one belongs to one side’s story."
     ]
    },
    {
     h:"Four sides, each at its best",
     body:[
      "These are summaries of public arguments in our own words. They aren’t quotations.",
      {
       table:[
        ["Side", "Its strongest case"],
        ["**The Dutch government**", "We don’t mind a Chinese owner. We had signs that knowledge and equipment were about to leave Europe, and carmakers need these chips. So we used a law to keep them available. We suspended the order when talks went well."],
        [
         "**Wingtech and China’s government**",
         "We bought this company legally and invested in it. Then a government and a court took away our control, at a time when Washington was putting pressure on The Hague. If this can happen to us, no foreign investor is safe in Europe."
        ],
        ["**Nexperia’s managers in Europe**", "It isn’t about nationality. Our director mixed up the interests of the company with those of another business he controlled, and he removed managers who objected. A judge looked at it and saw good reasons for doubt."],
        ["**Carmakers and their workers**", "We aren’t part of this. We need parts on Monday morning. Whoever is right, please find a solution before people are sent home."]
       ]
      },
      "There’s a fifth actor in the background: **the US government**. Its rule about owners would have cut Nexperia off from American technology. In its own view, it closed a hole that listed companies had used. A US official told the Dutch side that Nexperia could get an exception if the control of the company changed. For Wingtech, this proves that politics came first. The Dutch minister said that the decision was his own."
     ]
    },
    {
     h:"What each side leaves out",
     body:[
      "A strong story often has a quiet corner. A fair reader looks there, on **every** side.",
      {
       list:[
        "The Dutch side speaks less about how the step surprised carmakers, and what it cost them.",
        "Wingtech speaks less about the court’s doubts, which concern a conflict of interest. The court said that the minister’s order played no role in its decision.",
        "Nexperia’s European managers speak less about the fact that no court has yet decided whether there was mismanagement. An investigation is still going on.",
        "The carmakers speak less about their own choice: many had very small stocks, although 2021 had shown the danger."
       ]
      },
      "What would help a reader to judge? The report of the investigators, the minister’s documents, and the contracts with the director’s other company. Some of this may stay secret. **You can have an opinion before that. Just say what it depends on.**"
     ]
    },
    {
     h:"Your turn 1: sort the sentences",
     body:[
      {h:"Your turn 1"},
      "Use four labels: **fact** (a document shows it), **claim** (one side says it), **value** (what should matter), **open** (not decided yet).",
      {
       ol:[
        "The court suspended the director in October 2025.",
        "The minister acted because Washington wanted it.",
        "A country must be able to protect factories that it can’t replace.",
        "There was mismanagement at Nexperia.",
        "Foreign owners must have the same rights as owners at home."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Sentence", "Label", "Reason"],
        ["1", "Fact", "The court published it"],
        ["2", "Claim", "Wingtech’s side says so. The minister denied it"],
        ["3", "Value", "Many people in many countries would agree with it, as they do with 5"],
        ["4", "Open", "The court had doubts and ordered an investigation"],
        ["5", "Value", "You can agree with 3 **and** 5. Then the hard question is what to do when they collide"]
       ]
      },
      "That last line is the heart of many technology disputes. People on both sides often share the values. They disagree about which one counts more **this time**."
     ]
    },
    {
     h:"A method for any dispute",
     body:[
      {
       ol:[
        "**Timeline first.** Only dates, actors and actions. No adjectives.",
        "**Name the sides.** At least three. Who isn’t in the headline, but pays the price?",
        "**Best case for each.** Would its supporters say, “Yes, that’s it”?",
        "**Sort.** Facts, claims, values, open questions.",
        "**Quiet corners.** What does each side avoid?",
        "**Your view, with a condition.** “At the moment, I think… I’d change my mind if…”"
       ]
      },
      {
       ex:"At the moment, I think the court was right to pause everything and investigate, because a conflict of interest should be cleared up. I’m less sure about the minister’s order, because I haven’t seen the evidence for the danger. I’d change my mind about the court if the investigators find nothing important.",
       label:"Example: a view with a condition"
      },
      {
       ex:"At the moment, I think that the owner’s rights were cut too far, because control was taken away before anything was proven. I’d change my mind if the investigators show that machines or knowledge were really being moved.",
       label:"Example: a different view with a condition"
      },
      "Both views are fair ways to end. Each one says what it rests on, so another person can answer it."
     ]
    },
    {
     h:"Your turn 2: one phone around the world",
     body:[
      {h:"Your turn 2"},
      "Now use the whole unit. Imagine a phone. This is one possible path of its parts:",
      {
       fig:"<svg viewBox='0 0 340 372'><defs><marker id='t7u7l8-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-soft' x='50' y='6' width='240' height='40' rx='8' stroke-width='2'/><text x='170' y='30.5' text-anchor='middle'>Stones: Congo, Chile</text><path class='d-ink' d='M170 48V62' fill='none' stroke-width='2' marker-end='url(#t7u7l8-a)'/><rect class='d-soft' x='50' y='66' width='240' height='40' rx='8' stroke-width='2'/><text x='170' y='90.5' text-anchor='middle'>Pure metal: China</text><path class='d-ink' d='M170 108V122' fill='none' stroke-width='2' marker-end='url(#t7u7l8-a)'/><rect class='d-lup' x='50' y='126' width='240' height='40' rx='8' stroke-width='2'/><text x='170' y='150.5' text-anchor='middle'>Design: US, UK, Taiwan</text><path class='d-ink' d='M170 168V182' fill='none' stroke-width='2' marker-end='url(#t7u7l8-a)'/><rect class='d-gold' x='50' y='186' width='240' height='40' rx='8' stroke-width='2'/><text x='170' y='210.5' text-anchor='middle'>Chips: Taiwan, South Korea</text><path class='d-ink' d='M170 228V242' fill='none' stroke-width='2' marker-end='url(#t7u7l8-a)'/><rect class='d-gold' x='50' y='246' width='240' height='40' rx='8' stroke-width='2'/><text x='170' y='270.5' text-anchor='middle'>Packed, tested: Malaysia</text><path class='d-ink' d='M170 288V302' fill='none' stroke-width='2' marker-end='url(#t7u7l8-a)'/><rect class='d-sage' x='50' y='306' width='240' height='40' rx='8' stroke-width='2'/><text x='170' y='330.5' text-anchor='middle'>Put together: India</text><text class='s' x='170' y='364' text-anchor='middle'>One possible path. Real phones differ.</text></svg>",
       alt:"One possible path from top to bottom. Stones from Congo and Chile. Pure metal from China. Design in the US, the UK and Taiwan. Chips made in Taiwan and South Korea. Packed and tested in Malaysia. Put together in India. Real phones differ.",
       cap:"A practice phone. The machines that print the chips, from the Netherlands, stand beside this path."
      },
      "Choose three stops. For each one, write: what happens there, who earns or works there, and one thing that could stop it. Use one idea from Lessons 1 to 7 each time."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       table:[
        ["Stop", "What happens, and who", "What could stop it"],
        ["Pure metal, China", "Refineries turn lithium and cobalt into battery material. Engineers and plant workers", "An export control (Lesson 3), or a quota at the mine (Lesson 4)"],
        ["Chips, Taiwan", "A foundry prints the processor. Thousands of technicians work day and night", "An earthquake, a power cut, or a conflict (Lesson 2)"],
        ["Put together, India", "Workers in large plants, many of them young women, join the parts. About one in four iPhones was made in India in 2025, according to news reports", "A missing part worth a few cents (this lesson)"]
       ]
      },
      "Your answers may name other stops. Is one phone, then, a good thing or a bad thing? It’s a piece of cooperation among people who will never meet, and also a chain of weak points. **Both are true at the same time**, and now you can explain why."
     ]
    },
    {
     h:"Where you’ll see this, and common mistakes",
     body:[
      {
       list:[
        "**In family talks about the news:** try “What would the other side say?” before you give your own view.",
        "**In a store:** “out of stock” may have a story with three governments in it.",
        "**At work:** a supplier’s email about “a changed situation” is a good moment to ask what your plan B is."
       ]
      },
      {
       table:[
        ["Mistake", "Closer to the truth"],
        ["There are always exactly two sides", "Look for the third and fourth. They’re often the ones who pay"],
        ["Being fair means having no opinion", "It means giving the other side’s best case first"],
        ["The truth is always in the middle", "Sometimes one side has better evidence. Check it, claim by claim"],
        ["A court’s investigation proves guilt", "It shows that there was enough doubt to look closer"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["tas-chokepoint", "tas-foundry", "economic-coercion", "tas-digital-sovereignty"]}]}
   ],
   try:[
    {
     id:"t7u7-l8-x1",
     after:1,
     type:"order",
     q:"Put these events of the Nexperia dispute in order.",
     items:[
      {t:"The US puts Wingtech on its Entity List", why:"Wingtech went on the list in December 2024."},
      {t:"The Dutch minister gives an order to Nexperia", why:"The minister gave this order at the end of September 2025."},
      {t:"Carmakers run short of simple chips", why:"This happened in October 2025, after exports from China were limited."},
      {t:"The minister suspends the order", why:"The minister did this in November 2025, after talks."},
      {t:"The Amsterdam court orders an investigation", why:"The court ordered the investigation in February 2026."}
     ]
    },
    {
     id:"t7u7-l8-x2",
     after:2,
     type:"match",
     q:"The chip maker Nexperia was caught in a dispute between its Chinese owner and others. Match each sentence with who would say it.",
     pairs:[
      ["“We bought it legally, and then we lost control.”", "Wingtech, the Chinese owner", "Wingtech is the owner, so it talks about buying the company and losing control."],
      ["“These chips must stay available in Europe.”", "The Dutch government", "The Dutch government gave this reason for its order."],
      ["“Our director had a conflict of interest.”", "Nexperia’s managers in Europe", "The managers in Europe took the case against their director to the court."],
      ["“We’ll have to send people home on Monday.”", "A carmaker", "The carmaker isn’t part of the dispute, but it has to pay for it."]
     ]
    },
    {
     id:"t7u7-l8-x3",
     after:5,
     type:"sort",
     q:"These sentences are about a dispute over the chip maker Nexperia. Is each one a fact, a claim or a value?",
     buckets:["Fact", "Claim", "Value"],
     items:[
      {t:"A court ordered an investigation in February 2026.", b:0, why:"The court published this decision, so you can look it up."},
      {t:"The minister suspended the order in November 2025.", b:0, why:"The government published this, so you can check it."},
      {t:"Washington was behind the whole thing.", b:1, why:"One side says this, but the minister denied it."},
      {t:"Machines were about to be moved to China.", b:1, why:"The Dutch side says that there were signs of this. The owner disagrees."},
      {t:"An owner’s rights should be protected everywhere.", b:2, why:"This sentence says what should matter."},
      {t:"Supply for hospitals and cars should come first.", b:2, why:"The speaker is saying what should matter most."}
     ]
    },
    {
     id:"t7u7-l8-x4",
     after:1,
     type:"spot",
     q:"Imagine this timeline, written by a student. Tap the words that don’t belong in a neutral timeline.",
     ask:"not neutral",
     parts:[
      {t:"October 2025:", flag:false, why:"A timeline needs dates like this one."},
      " ",
      {t:"A court suspends the director.", flag:false, why:"This line says who did what."},
      " ",
      {t:"China takes revenge", flag:true, why:"“Revenge” is a claim about the motive. You could write: “China limits exports from the plant.”"},
      " ",
      {t:"and exports from the plant stop.", flag:false, why:"This part describes the effect."},
      " ",
      {t:"November 2025: The minister suspends the order.", flag:false, why:"This line tells you who did what, and when."},
      " ",
      {t:"Finally, common sense wins.", flag:true, why:"This is a judgment. Someone else may think that the minister gave in."}
     ]
    },
    {
     id:"t7u7-l8-x5",
     after:6,
     type:"mcq",
     q:"A friend says, “Both sides have a point, so the truth must be exactly in the middle.” What is the best answer?",
     options:[
      {t:"“Let’s check each claim, because one side may have better evidence”", ok:true, why:"To be fair, you check every claim in the same way. In the end, one side may still have the better evidence."},
      {t:"“Yes, in every dispute the middle is the only fair place to stand”", why:"If one side says 2 + 2 = 6, the middle would be 5."},
      {t:"“No, in every dispute one side is completely right”", why:"In most disputes, several sides have both good and weak claims."},
      {t:"“It’s better to have no opinion about anything in the news”", why:"You can have an opinion if you also say what would change it."}
     ]
    },
    {
     id:"t7u7-l8-x6",
     after:3,
     type:"mcq",
     q:"In a chip dispute, carmakers blame others for a shortage. Which question tests something their story says little about?",
     options:[
      {t:"“How many wheels does a normal car have?”", why:"The number of wheels has nothing to do with the dispute."},
      {t:"“Do you agree that you’re the victims here?”", why:"This question repeats the carmakers’ story and doesn’t test it."},
      {t:"“Why did you keep so few chips in stock after 2021?”", ok:true, why:"The carmakers talk a lot about other people’s mistakes, but less about this choice of their own."},
      {t:"“Why did the minister give the order?”", why:"You’d have to ask the Dutch government this question."}
     ]
    },
    {
     id:"t7u7-l8-x7",
     after:6,
     type:"explain",
     q:"Give your own view of the Nexperia case in three to five sentences. Start with the best case of the side you agree with **less**, and end with a condition.",
     size:"3–5 sentences",
     model:"The owner has a strong point: Wingtech bought the company legally, and losing control before anything is proven would worry any investor. Still, I think the court was right to act, because it saw serious signs of a conflict of interest, and a damaged company would help nobody. The court also left the ownership of the shares unchanged. I’d change my mind if the investigators find that there was no real conflict. Someone who puts the owner’s rights first could end differently, and I could respect that.",
     points:["Starts with the other side’s best case", "Uses at least one fact from the timeline", "Gives a view, whichever it is", "Ends with “I’d change my mind if…” or something similar"]
    }
   ],
   apply:{
    intro:"This is the unit’s practice project. Choose one of the two tasks, or do both.",
    tasks:[
     {
      t:"Trace one phone around the world",
      how:[
       "Choose a phone, a laptop or a game console. You don’t need to own it.",
       "Write at least six stops: two materials, design, chips, packaging, putting it together. Use a maker’s supplier list, a repair website or the unit’s examples. Mark each stop “I found a source” or “likely”.",
       "For each stop, name one group of people who work there.",
       "Ask the three chokepoint questions for each stop: How many? How long to replace? How soon noticed?",
       "Mark the weakest stop. What could a company, a government and a customer do about it?"
      ],
      write:"The device… Six stops (source or likely)… People at each stop… The weakest stop, and why… A company could… A government could… A customer could…"
     },
     {
      t:"Tell one dispute from three sides",
      how:[
       "Choose a real technology dispute between countries or companies. It can be from your region.",
       "Write a timeline with four to six lines and no adjectives.",
       "Write the best case for three sides, two sentences each.",
       "List one fact, one claim, one value and one open question.",
       "End with your view and a condition: “I’d change my mind if…”"
      ],
      write:"Timeline… Side 1 at its best… Side 2 at its best… Side 3 at its best… Fact, claim, value, open… My view, and my condition…"
     }
    ],
    proof:"Either a phone’s path with six stops and one marked weak point, or a one-page dispute with a timeline, three sides and a view with a condition."
   },
   read:[
    {
     book:"ospol",
     where:"Section 14.4 “Using Levels of Analysis to Understand Conflict”",
     note:"Another tool: look at persons, states and the whole system."
    },
    {book:"wdr2020", where:"Section 9.1 “The case for cooperation”", note:"Why countries still gain when they agree on rules."}
   ],
   sources:[
    {
     t:"Amsterdam Court of Appeal (February 11, 2026), Enterprise Chamber orders investigation at Nexperia",
     url:"https://www.rechtspraak.nl/organisatie-en-contact/organisatie/gerechtshoven/gerechtshof-amsterdam/nieuws/2026/02/ruling-nexperia-enterprise-chamber"
    },
    {
     t:"Supreme Court of the Netherlands (June 2026), news item on the advocate general’s advice about five Nexperia rulings (in Dutch)",
     url:"https://www.hogeraad.nl/actueel/nieuwsoverzicht/2026/juni/advies-ag-hoge-raad-vijf-uitspraken-ondernemingskamer-nexperia-stand/"
    },
    {
     t:"South China Morning Post (2026), Wingtech rejects Nexperia restructuring, cites “discrimination” towards Chinese investors",
     url:"https://www.scmp.com/tech/tech-war/article/3373244/wingtech-rejects-nexperia-restructuring-cites-discrimination-towards-chinese-investors"
    },
    {
     t:"Government of the Netherlands (October 12, 2025), Minister of Economic Affairs invokes Goods Availability Act",
     url:"https://government.nl/latest/news/2025/10/12/minister-of-economic-affairs-invokes-goods-availability-act"
    },
    {
     t:"Government of the Netherlands (November 19, 2025), Update on invoking Goods Availability Act",
     url:"https://www.government.nl/topics/enterprise-and-innovation/documents/diplomatic-statements/2025/11/19/update-on-invoking-goods-availability-act"
    },
    {
     t:"Squire Patton Boggs (November 2026), New Dutch court orders in the Nexperia dispute (a law firm’s dated overview)",
     url:"https://www.squirepattonboggs.com/insights/publications/new-dutch-court-orders-in-the-nexperia-dispute/"
    },
    {
     t:"Global Times (November 2026), Wingtech to appeal Dutch court’s provisional ruling on Nexperia dispute, says order has no effect in China",
     url:"https://www.globaltimes.cn/page/202611/1374361.shtml"
    },
    {
     t:"AP (copy on Yahoo Finance, October 2025), A crisis at chipmaker Nexperia sent automakers scrambling",
     url:"https://finance.yahoo.com/news/crisis-chipmaker-nexperia-sent-automakers-184824100.html"
    },
    {
     t:"MacRumors (March 10, 2026), report that one in four iPhones is made in India",
     url:"https://www.macrumors.com/2026/03/10/apple-makes-one-four-iphones-india/"
    }
   ]
  }
 ],
 bank:[
  {
   id:"t7u7-q01",
   lesson:"t7u7-l1",
   level:1,
   q:"What is a wafer in chip making?",
   options:[
    {t:"A sheet of glass that protects the finished chip", why:"Finished chips do get a protective case, but that isn’t the wafer."},
    {t:"A list of the settings that a factory uses", why:"A factory needs such settings, but a wafer is a thing that you can touch."},
    {t:"A thin, round slice of very pure silicon", ok:true, why:"A factory builds many chips on one slice and then cuts it up."},
    {t:"A drop of tin that the laser hits", why:"The laser hits the tin to make light. The tin isn’t part of the chip."}
   ]
  },
  {
   id:"t7u7-q02",
   lesson:"t7u7-l1",
   level:1,
   q:"What does “yield” mean in a chip factory?",
   options:[
    {t:"The number of layers that are printed on a wafer", why:"The layers matter for quality, but yield is about how many chips work."},
    {t:"The money that a company earns from a chip", why:"The yield affects how much a company earns, but it isn’t the money itself."},
    {t:"The share of chips that work", ok:true, why:"If 240 of 300 chips work, for example, the yield is 80 percent."},
    {t:"The time from the first step to the last step", why:"You’re thinking of the production time, which is often several months."}
   ]
  },
  {
   id:"t7u7-q03",
   lesson:"t7u7-l1",
   level:2,
   q:"Imagine a company that makes electric toothbrushes. Its engineer suggests the newest kind of chip “because newer is better”. What is the best question to ask?",
   options:[
    {t:"“What does the toothbrush need the chip to do?”", ok:true, why:"The choice depends on what the chip has to do. A timer and a motor need very little."},
    {t:"“Which phone maker also uses this chip in its products?”", why:"A phone needs other things from a chip, so this doesn’t help."},
    {t:"“How many nanometers does the chip measure exactly?”", why:"The number is only the name of a chip generation. It doesn’t tell you what the toothbrush needs."},
    {t:"“Can we print the chip in our own office?”", why:"You need a specialized factory to make chips."}
   ]
  },
  {
   id:"t7u7-q04",
   lesson:"t7u7-l1",
   level:2,
   q:"A wafer has room for 200 chips and costs $4,000. The yield rises from 50 to 80 percent. What happens to the cost of one good chip?",
   options:[
    {t:"It stays at $20, because the wafer still costs $4,000", why:"You divided the cost by all 200 chips, but the factory can sell only the good ones."},
    {t:"It rises from $25 to $40, because more chips are tested", why:"With a higher yield, more good chips share the same cost, so each one gets cheaper."},
    {t:"It falls from $80 to $50, because the yield is higher", why:"You’re right that the cost falls, but check your division: $4,000 ÷ 100 is $40."},
    {t:"It falls from $40 to $25", ok:true, why:"At 50 percent, 100 chips work, and $4,000 ÷ 100 = $40. At 80 percent, 160 chips work, and $4,000 ÷ 160 = $25."}
   ]
  },
  {
   id:"t7u7-q05",
   lesson:"t7u7-l1",
   level:3,
   q:"Two factories own the same machines and use the same design. After three years, one gets far more good chips. What explains this best?",
   options:[
    {t:"Its silicon comes from a country with much better sand", why:"Silicon is purified before a factory uses it, so it doesn’t matter much where the sand came from."},
    {t:"Its team learned to set hundreds of steps correctly", ok:true, why:"A team gets this know-how with practice. It doesn’t come with the machine."},
    {t:"Its chips have a smaller number of nanometers in their name", why:"Both factories use the same design, so the name is the same too."},
    {t:"Its machines use visible light, which is safer", why:"Visible light has a longer wavelength, so it’s worse for fine lines."}
   ]
  },
  {
   id:"t7u7-q06",
   lesson:"t7u7-l1",
   level:3,
   q:"Imagine a report: “Our country makes no 3-nanometer chips, so our industry has no chips of its own.” What is the best comment?",
   options:[
    {t:"It is correct, because older chips are no longer used", why:"Most devices still use older kinds of chips."},
    {t:"It mixes up one kind of chip with all chips", ok:true, why:"A country without 3-nanometer chips may still make many mature chips for cars and machines."},
    {t:"It is correct, because every device needs 3-nanometer parts", why:"Most devices work well with mature chips."},
    {t:"It is wrong, because every country makes 3-nanometer chips", why:"There are very few places in the world that can make 3-nanometer chips."}
   ]
  },
  {
   id:"t7u7-q07",
   lesson:"t7u7-l2",
   level:1,
   q:"What does a foundry do in the chip industry?",
   options:[
    {t:"It sells phones and computers under its own name", why:"A company like this is a device maker. The customers of a foundry are chip companies."},
    {t:"It writes the software that chip designers use", why:"Other companies write this software, and it’s needed at the start of the chain."},
    {t:"It makes chips that other companies designed", ok:true, why:"The customers bring their designs, and the foundry has the factory to make them."},
    {t:"It digs the quartz that chip makers need", why:"This is mining, and it comes much earlier in the chain."}
   ]
  },
  {
   id:"t7u7-q08",
   lesson:"t7u7-l2",
   level:1,
   q:"What is packaging in the chip chain?",
   options:[
    {t:"Placing phones in a box for the shop", why:"The phone is packed for the shop at the very end. Chip packaging happens much earlier."},
    {t:"Sending wafers by plane to another country", why:"Flying wafers to another country is transport between two steps."},
    {t:"Putting chips in a case and testing them", ok:true, why:"A bare chip is delicate, and it needs contacts to the outside."},
    {t:"Selling several chips together at a lower price", why:"This is a sales offer. It isn’t a step in making a chip."}
   ]
  },
  {
   id:"t7u7-q09",
   lesson:"t7u7-l2",
   level:2,
   q:"A label on a tablet says “Assembled in Vietnam”. What do you know for sure?",
   options:[
    {t:"The last step of putting it together was there", ok:true, why:"The label tells you only where the tablet was put together. It says nothing about the design, the chips or the materials."},
    {t:"All of its parts were also made in Vietnam", why:"The parts of a device often come from ten or more countries."},
    {t:"A Vietnamese company designed it", why:"The label doesn’t say who designed the tablet."},
    {t:"Vietnam earned most of the money from the sale", why:"The country that assembles a device often gets only a small part of the price."}
   ]
  },
  {
   id:"t7u7-q10",
   lesson:"t7u7-l2",
   level:2,
   q:"A toy maker buys screws from six suppliers. All six get their steel from one mill. Which question finds the hidden weakness?",
   options:[
    {t:"“Which of these suppliers is the cheapest?”", why:"The price matters, but this question doesn’t show that all six depend on one mill."},
    {t:"“Could we find a seventh supplier?”", why:"A seventh supplier would help only if it gets its steel from another mill."},
    {t:"“How many screws does each toy need?”", why:"The answer helps with ordering, but it doesn’t show the risk."},
    {t:"“What do these suppliers share?”", ok:true, why:"All six share one steel mill. If it stops, none of them can make screws."}
   ]
  },
  {
   id:"t7u7-q11",
   lesson:"t7u7-l2",
   level:3,
   q:"Two ministers agree on all the figures about a new chip factory. One supports it and one doesn’t. What is the most likely reason?",
   options:[
    {t:"One of them must have read the figures wrongly", why:"The ministers agree on all the figures. If two people disagree, that doesn’t prove that one has made a mistake."},
    {t:"They give different weight to safety and cost", ok:true, why:"When people agree on the facts but still disagree, the reason is often their values."},
    {t:"One of them doesn’t know what a chip is", why:"Nothing suggests this, and it would be unfair to assume it."},
    {t:"Figures can never help in a political decision", why:"Figures do help, because they show what each choice costs."}
   ]
  },
  {
   id:"t7u7-q12",
   lesson:"t7u7-l2",
   level:3,
   q:"A country has its own chip factory. It buys the machines from one company abroad, and the chemicals from two. A politician says, “We are now fully independent.” What is the best reply?",
   options:[
    {t:"“We are independent, because the factory is on our land.”", why:"The factory is in the country, but the machines and chemicals still come from abroad."},
    {t:"“We moved the dependence to earlier steps.”", ok:true, why:"The factory still stops if it doesn’t get machines, parts and chemicals from abroad."},
    {t:"“The factory is useless unless we make everything ourselves.”", why:"The factory may still lower some risks, and no country makes everything itself."},
    {t:"“Independence is a word that has no meaning in trade.”", why:"The word does have a meaning. You have to ask how independent a country is, and in which step."}
   ]
  },
  {
   id:"t7u7-q13",
   lesson:"t7u7-l3",
   level:1,
   q:"What does “case by case” mean for an export license?",
   options:[
    {t:"All requests are accepted after a short time", why:"If all requests were accepted, that would be a general permission."},
    {t:"All requests are refused, with no exceptions", why:"If all requests were refused, that would be a ban."},
    {t:"Each request is looked at on its own", ok:true, why:"Someone looks at each request and can say yes or no, or say yes with conditions."},
    {t:"Goods must be sent in separate cases or boxes", why:"In this phrase, a “case” is a single request, not a box."}
   ]
  },
  {
   id:"t7u7-q14",
   lesson:"t7u7-l3",
   level:1,
   q:"China’s government limited exports of gallium and germanium in 2023. Which reason did it give?",
   options:[
    {t:"Both metals had completely run out", why:"Exporters can still sell both metals abroad if they have a license."},
    {t:"The United Nations had asked for it", why:"China’s government decided this itself."},
    {t:"National security", ok:true, why:"The government also said that the step didn’t target any country."},
    {t:"Other countries had stopped buying them", why:"Chip and solar makers in many countries still need these metals."}
   ]
  },
  {
   id:"t7u7-q15",
   lesson:"t7u7-l3",
   level:2,
   q:"A company reads, “The new limits are suspended until January 10.” What does this mean today?",
   options:[
    {t:"They don’t apply for now, but they could return", ok:true, why:"A suspended rule isn’t gone. It’s only on pause, so it could start again."},
    {t:"They have been ended for good by both governments", why:"If the limits had ended for good, the text would say “withdrawn” or “repealed.”"},
    {t:"They apply only to goods sent on January 10", why:"The date shows when the pause ends."},
    {t:"They have become stricter until January 10", why:"During a pause, the limits don’t apply, so things are easier for now."}
   ]
  },
  {
   id:"t7u7-q16",
   lesson:"t7u7-l3",
   level:2,
   q:"Two governments disagree about an export rule. Which sentence about it could **both** accept as true?",
   options:[
    {t:"“The ministry was finally brave enough to protect its people.”", why:"With “finally” and “brave,” the writer shows approval."},
    {t:"“The ministry used security as a cheap excuse for the measure.”", why:"“Cheap excuse” judges the ministry’s motives."},
    {t:"“The ministry has no idea how world trade works.”", why:"This sentence insults the ministry. It doesn’t report what happened."},
    {t:"“The ministry announced it and said that security was the reason.”", ok:true, why:"This sentence says who did what, and it makes clear who gave the reason."}
   ]
  },
  {
   id:"t7u7-q17",
   lesson:"t7u7-l3",
   level:3,
   q:"Chinese chip production grew after the US limited chip exports in 2022. A researcher writes, “So the controls caused the growth.” What is missing?",
   options:[
    {t:"A photo of the factories that made the additional chips", why:"A photo can show the factories, but not why production grew."},
    {t:"A look at what was planned and growing before 2022", ok:true, why:"The growth may have come from older plans. If something happens after the controls, that doesn’t mean the controls caused it."},
    {t:"A statement that chips are important for the world", why:"Chips are important, but this doesn’t help her to find the cause."},
    {t:"A larger number of chips in her table", why:"A larger number would show how much production grew, but not why."}
   ]
  },
  {
   id:"t7u7-q18",
   lesson:"t7u7-l3",
   level:3,
   q:"Two people agree that a control delayed a rival by three years and cost $5 billion in sales. They still disagree about it. What would help them most?",
   options:[
    {t:"Finding a third person who shouts at both of them", why:"A loud voice doesn’t give them any new evidence."},
    {t:"Saying what three years are worth to each of them", ok:true, why:"They already agree on the facts. They disagree about how much three years are worth."},
    {t:"Collecting ten more reports that repeat the two figures", why:"Both of them already accept the two figures."},
    {t:"Agreeing that the figures must be wrong", why:"They both accept the figures, and there’s no reason to think that they’re wrong."}
   ]
  },
  {
   id:"t7u7-q19",
   lesson:"t7u7-l4",
   level:1,
   q:"What does refining do to a mineral?",
   options:[
    {t:"It finds new places where the mineral can be dug up", why:"This first step is called exploration."},
    {t:"It decides how much of the mineral can be exported", why:"A limit like this is called a quota, and a government sets it."},
    {t:"It turns raw stone into a pure, useful material", ok:true, why:"Factories can’t use raw stone, so they need the mineral in its pure form."},
    {t:"It collects old batteries and puts them in a store", why:"Collecting old batteries is part of recycling."}
   ]
  },
  {
   id:"t7u7-q20",
   lesson:"t7u7-l4",
   level:1,
   q:"What does the word “critical” in “critical minerals” tell you?",
   options:[
    {t:"The mineral is very rare everywhere on Earth", why:"Some critical minerals are quite common on Earth."},
    {t:"The mineral is dangerous to touch or to breathe", why:"Some of these minerals are dangerous, but the word “critical” isn’t about that."},
    {t:"The supply is needed and at risk", ok:true, why:"Each government decides what it needs and makes its own list."},
    {t:"The mineral has been criticized by many experts", why:"In this phrase, “critical” means very important. It has nothing to do with criticism."}
   ]
  },
  {
   id:"t7u7-q21",
   lesson:"t7u7-l4",
   level:2,
   q:"Imagine that a country owns two percent of the world’s supply of a metal. It stops all exports to raise the price. What will probably happen?",
   options:[
    {t:"Buyers go elsewhere, and the price hardly moves", ok:true, why:"Buyers can easily replace two percent. A step like this works better for a seller with a very large share."},
    {t:"The world price doubles within a few weeks", why:"The country sells only two percent of the metal, and that’s too little to double the price."},
    {t:"All other countries stop their exports too", why:"The other countries would probably be happy to sell more."},
    {t:"The country becomes the world’s main refiner", why:"A country needs years, energy and customers before it can refine a lot of metal."}
   ]
  },
  {
   id:"t7u7-q22",
   lesson:"t7u7-l4",
   level:2,
   q:"“Our car battery contains no cobalt and no nickel.” Which idea for lowering dependence is this?",
   options:[
    {t:"Opening new mines at home", why:"The sentence doesn’t mention any mines."},
    {t:"Refining with partner countries", why:"The sentence doesn’t mention a refining plant."},
    {t:"Recycling old batteries", why:"The sentence doesn’t say that anything comes from old batteries."},
    {t:"Using other materials", ok:true, why:"The company changed the design of the battery, so it no longer needs these two metals."}
   ]
  },
  {
   id:"t7u7-q23",
   lesson:"t7u7-l4",
   level:3,
   q:"A lithium company says, “We don’t harm drinking water, because we pump only salty water.” Which question goes to the center of the dispute?",
   options:[
    {t:"“How many liters does a person drink each day?”", why:"The answer wouldn’t show whether pumping changes the fresh water."},
    {t:"“Are the salty and the fresh water connected?”", ok:true, why:"If the two are connected, there may be less fresh water when the company pumps out salty water."},
    {t:"“Is the company’s head office close to the mine?”", why:"It makes no difference to the water underground where the office is."},
    {t:"“Does the salty water taste bad to people and animals?”", why:"Everyone already agrees that people can’t drink the salty water."}
   ]
  },
  {
   id:"t7u7-q24",
   lesson:"t7u7-l4",
   level:3,
   q:"Imagine that a country limits its exports of a metal, and the price rises. One newspaper calls it a success, another a mistake. Which finding would make the **second** view stronger?",
   options:[
    {t:"The government earned more money in the first year", why:"More money for the government supports the first view, that it was a success."},
    {t:"Battery makers changed to other materials for good", ok:true, why:"If the battery makers never come back, the higher price costs the seller customers in the long run."},
    {t:"Miners were paid more for each ton than before", why:"Better pay for miners also supports the first view."},
    {t:"The rule was published in French and not in English", why:"The language of the rule tells you nothing about its effect."}
   ]
  },
  {
   id:"t7u7-q25",
   lesson:"t7u7-l5",
   level:1,
   q:"What causes most damage to undersea cables?",
   options:[
    {t:"Attacks that governments have planned", why:"Some cases are being investigated, but attacks aren’t the usual cause."},
    {t:"Sharks and other large animals in the sea", why:"Animals have bitten cables, but this is rare."},
    {t:"Fishing and ships’ anchors", ok:true, why:"More than a hundred cables are damaged each year, mostly by fishing and anchors."},
    {t:"Too much data from video services", why:"A cable doesn’t break because a lot of data goes through it."}
   ]
  },
  {
   id:"t7u7-q26",
   lesson:"t7u7-l5",
   level:1,
   q:"What is a ship’s flag state?",
   options:[
    {t:"The country where the captain was born", why:"The captain can come from a different country than the ship."},
    {t:"The country that the ship is sailing to", why:"A ship visits many countries, but it’s registered in one."},
    {t:"The country where the ship is registered", ok:true, why:"If something happens far from the coast, the courts of this country are often responsible."},
    {t:"The country whose cable the ship has damaged", why:"This is the country that was harmed. In some cases, it wants to judge the case too."}
   ]
  },
  {
   id:"t7u7-q27",
   lesson:"t7u7-l5",
   level:2,
   q:"“The captain has been **charged**.” What does this tell you?",
   options:[
    {t:"A court will look at the case, and nothing is decided yet", ok:true, why:"When a prosecutor charges someone, that’s an accusation. The court hasn’t decided anything yet."},
    {t:"The court has found that the captain did it", why:"If a court had found this, the text would say “convicted.”"},
    {t:"The captain must pay money for the ship’s journey", why:"“Charged” can also mean that someone has to pay, but it doesn’t mean that here."},
    {t:"The police have no idea who did it", why:"There is a suspect, the captain, and a prosecutor has taken the case."}
   ]
  },
  {
   id:"t7u7-q28",
   lesson:"t7u7-l5",
   level:2,
   q:"A mountain village has no cable. It gets a satellite dish, but the electricity stops for hours every day. What should be planned first?",
   options:[
    {t:"A second dish next to the first one", why:"Without electricity, both dishes would stop at the same moment."},
    {t:"A faster plan from the satellite company", why:"A faster plan doesn’t help when the dish has no power."},
    {t:"A cable to the nearest continent", why:"A cable like this would cost far too much for a village."},
    {t:"Solar panels or a battery for the dish", ok:true, why:"Without its own power, the link would be off for hours every day, maybe when the village needs it most."}
   ]
  },
  {
   id:"t7u7-q29",
   lesson:"t7u7-l5",
   level:3,
   q:"A court convicts two sailors of breaking a cable on purpose. A newspaper writes, “Court proves that Country Z ordered it.” What is wrong?",
   options:[
    {t:"Courts aren’t allowed to judge what sailors do", why:"Courts may do this if they have the right to judge the case."},
    {t:"Purpose and orders are two different steps", ok:true, why:"The court decided only what the sailors did. You’d need other evidence to show that Country Z gave an order."},
    {t:"The sailors must be innocent, because Country Z is guilty", why:"The text gives no reason to believe this."},
    {t:"The newspaper should have waited for the repair of the cable", why:"The repair won’t show whether anyone gave an order."}
   ]
  },
  {
   id:"t7u7-q30",
   lesson:"t7u7-l5",
   level:3,
   q:"Some lawyers say that any coastal state should be able to arrest ships that harm cables far from its coast. What is the best argument **against** this?",
   options:[
    {t:"Cables don’t matter, because satellites carry all data", why:"Cables carry almost all of the data between continents."},
    {t:"Strong states could misuse it to stop ships they dislike", ok:true, why:"When ships can pass freely, this protects trade, and it protects small states too."},
    {t:"Ships never damage cables outside a country’s own waters", why:"Ships do damage cables there, as the recent cases show."},
    {t:"Coastal states have no police and no courts at all", why:"Coastal states have both. The lawyers disagree about where they may use them."}
   ]
  },
  {
   id:"t7u7-q31",
   lesson:"t7u7-l6",
   level:1,
   q:"What does attribution mean when people talk about cyberattacks?",
   options:[
    {t:"Repairing a system after an attack", why:"Repairing a system after an attack is called recovery."},
    {t:"Copying the tools of an attacker", why:"Someone who used the copied tools would be starting a new attack."},
    {t:"Saying who is behind an attack", ok:true, why:"To find out who is behind an attack, people look at technical, human and political clues."},
    {t:"Writing the name of the author under a photo", why:"The word can also be used for photo credits, but not when people talk about cyberattacks."}
   ]
  },
  {
   id:"t7u7-q32",
   lesson:"t7u7-l6",
   level:1,
   q:"What is the UN’s Global Mechanism on cyber security?",
   options:[
    {t:"A permanent forum for all member states", ok:true, why:"The forum held its first full meeting in July 2026."},
    {t:"A police force that can arrest attackers", why:"The UN doesn’t have a police force like this."},
    {t:"A computer program that finds attackers", why:"The Global Mechanism is a place where states talk. It isn’t a computer program."},
    {t:"A treaty that punishes states for attacks", why:"The norms that states discuss there are voluntary, and there is no treaty like this."}
   ]
  },
  {
   id:"t7u7-q33",
   lesson:"t7u7-l6",
   level:2,
   q:"A report says, “The attack was carried out from servers in Chile.” What do you know?",
   options:[
    {t:"Chile’s government ordered the attack", why:"The place of a server doesn’t show who ordered the attack."},
    {t:"Chilean citizens wrote the program", why:"You can’t tell from the place of a server who wrote the program."},
    {t:"Chile was the target of the attack", why:"The report says where the attack came from, not who the target was."},
    {t:"Computers in Chile were used", ok:true, why:"The attackers used these computers, but they could be anywhere in the world."}
   ]
  },
  {
   id:"t7u7-q34",
   lesson:"t7u7-l6",
   level:2,
   q:"Country B is accused of a cyberattack on a ministry. Which headline is the fairest?",
   options:[
    {t:"“B attacks ministry in shameless act of cyber war”", why:"This headline treats the claim as a fact, and it also judges B."},
    {t:"“Ministry says group linked to B was behind attack; B denies it”", ok:true, why:"The headline says who made the claim, and it also gives B’s answer."},
    {t:"“Ministry blames others for its own weak passwords”", why:"This headline takes a side, and the facts don’t support it."},
    {t:"“Attack on ministry: nobody will ever know the truth”", why:"Some cases do become clear after a while."}
   ]
  },
  {
   id:"t7u7-q35",
   lesson:"t7u7-l6",
   level:3,
   q:"Two independent companies and one government name the same group. All three use only one shared source. How strong is this?",
   options:[
    {t:"As strong as three separate investigations", why:"For this, each of the three would need its own evidence."},
    {t:"Weaker than it looks, because it’s one source", ok:true, why:"If three voices repeat the same source, you still have only one source."},
    {t:"Worthless, because companies can’t be trusted", why:"Companies can do careful and useful work. The problem here is that all three use the same source."},
    {t:"Fully proven, because three is more than two", why:"The number of voices doesn’t show how good the evidence is."}
   ]
  },
  {
   id:"t7u7-q36",
   lesson:"t7u7-l6",
   level:3,
   q:"Someone says, “A cyber treaty is useless, because nobody could check it.” Which fact would challenge this view most?",
   options:[
    {t:"Many countries have signed a large number of other treaties", why:"Countries can sign a treaty that doesn’t work later."},
    {t:"Cyberattacks became more common in the last ten years", why:"More attacks show that something is needed, but not that a treaty would work."},
    {t:"Some diplomats work on the topic for many years", why:"They may work hard for years, but that doesn’t show a result."},
    {t:"A treaty in another field worked although checking was hard", ok:true, why:"This would show that a treaty can be useful even if nobody can check it perfectly."}
   ]
  },
  {
   id:"t7u7-q37",
   lesson:"t7u7-l7",
   level:1,
   q:"What does digital sovereignty mean?",
   options:[
    {t:"Making every program and device in your own country", why:"No country makes everything itself."},
    {t:"Blocking all websites from other countries", why:"Blocking websites is about controlling what people can see."},
    {t:"Having real choices about the technology you depend on", ok:true, why:"You ask who can switch the technology off, whose law applies, and whether you can leave."},
    {t:"Giving every citizen a free computer", why:"A free computer gives people access to technology, but that’s another topic."}
   ]
  },
  {
   id:"t7u7-q38",
   lesson:"t7u7-l7",
   level:1,
   q:"What kind of system are India’s UPI and Brazil’s Pix?",
   options:[
    {t:"Public systems for sending money quickly", ok:true, why:"Banks and apps connect to these systems, and people pay by phone."},
    {t:"Private card companies with foreign owners", why:"Card companies compete with UPI and Pix."},
    {t:"New coins that replace the national money", why:"With these systems, people still pay in rupees and reais."},
    {t:"Programs for writing letters in public offices", why:"These would be office programs, not systems for sending money."}
   ]
  },
  {
   id:"t7u7-q39",
   lesson:"t7u7-l7",
   level:2,
   q:"A museum’s online ticket system belongs to one company. Which step gives it a tested exit?",
   options:[
    {t:"Asking the company to promise that it will never stop", why:"A promise doesn’t help much if the company closes or a law changes."},
    {t:"Paying for ten years in advance to get a lower price", why:"With a contract for ten years, it’s harder for the museum to leave."},
    {t:"Writing the word “sovereign” on its website", why:"The museum’s data stays where it is, whatever the website says."},
    {t:"Exporting the data and opening it in another system", ok:true, why:"The museum has tried it, so it knows that it could leave."}
   ]
  },
  {
   id:"t7u7-q40",
   lesson:"t7u7-l7",
   level:2,
   q:"“If we require local suppliers, they will require theirs, and in the end everybody pays more.” What kind of argument is this?",
   options:[
    {t:"A serious argument for buying-at-home rules", why:"The sentence warns about a cost of such rules, so it isn’t an argument for them."},
    {t:"A serious argument against buying-at-home rules", ok:true, why:"Critics fear that countries will keep answering each other with new rules."},
    {t:"An insult to local suppliers", why:"The sentence doesn’t say anything bad about local suppliers."},
    {t:"A fact that can be looked up in a table", why:"The sentence predicts how others will react, and you can’t look that up."}
   ]
  },
  {
   id:"t7u7-q41",
   lesson:"t7u7-l7",
   level:3,
   q:"Office A stays with a large foreign supplier and tests its exit twice a year. Office B uses a local supplier and has never checked if its data can be moved. Which statement is best?",
   options:[
    {t:"B has more control, because its supplier is nearby", why:"The supplier is near, but if B can’t leave, it’s locked in too."},
    {t:"A may have more real control than B", ok:true, why:"Office A knows that it can leave. That can matter more than where the supplier is."},
    {t:"Both have the same control, because both use a supplier", why:"Only Office A has tested its exit, and that makes a difference."},
    {t:"Neither has any control, because both use computers", why:"You still have choices when you use technology."}
   ]
  },
  {
   id:"t7u7-q42",
   lesson:"t7u7-l7",
   level:3,
   q:"A report says, “Free office software saved the state 15 million euros.” Which question is the most useful?",
   options:[
    {t:"“Is the software’s logo better than the old one?”", why:"A logo doesn’t change what the software costs."},
    {t:"“Why didn’t the state save 16 million euros?”", why:"The question is whether the 15 million is right, not whether it could be a little more."},
    {t:"“Do the employees also use this software at home?”", why:"What employees use at home says little about the state’s costs."},
    {t:"“Does this include the costs of moving, training and help?”", ok:true, why:"The state no longer pays for licenses, but moving, training and help cost money too."}
   ]
  },
  {
   id:"t7u7-q43",
   lesson:"t7u7-l8",
   level:1,
   q:"What should you write first when you study a dispute?",
   options:[
    {t:"Your opinion, so that you don’t forget it", why:"If you start with your opinion, you may look only for facts that fit it."},
    {t:"A list of the bad people in the story", why:"With this list, you’d decide who is wrong before you know the case."},
    {t:"A timeline of who did what, and when", ok:true, why:"With a timeline, you know the basic facts before you hear each side’s story."},
    {t:"A headline that many people will share", why:"Write a headline at the end, if you need one at all."}
   ]
  },
  {
   id:"t7u7-q44",
   lesson:"t7u7-l8",
   level:1,
   q:"What does a “view with a condition” contain?",
   options:[
    {t:"An opinion, and what would change it", ok:true, why:"Other people then know what kind of evidence could change your mind."},
    {t:"An opinion that you repeat until others agree", why:"You don’t give a reason when you repeat your opinion."},
    {t:"A rule that others must follow to talk to you", why:"The condition is about evidence. It doesn’t tell other people how to behave."},
    {t:"No opinion at all, because the case is open", why:"You may have an opinion while a case is open, if you say what it’s based on."}
   ]
  },
  {
   id:"t7u7-q45",
   lesson:"t7u7-l8",
   level:2,
   q:"“The company’s owner acted out of pure greed.” How should this appear in a neutral timeline?",
   options:[
    {t:"As it is, because greed explains many disputes", why:"The word “greed” judges the owner’s motive."},
    {t:"With the word “allegedly” before every noun", why:"The text would be hard to read, and it would still be about a motive."},
    {t:"In capital letters, because it is important", why:"Capital letters don’t make a sentence neutral."},
    {t:"Not at all, only what the owner did", ok:true, why:"A motive belongs in the list of claims, together with the name of the person who says it."}
   ]
  },
  {
   id:"t7u7-q46",
   lesson:"t7u7-l8",
   level:2,
   q:"A court orders an investigation into a company. What does this show?",
   options:[
    {t:"The company’s director is guilty", why:"The court hasn’t decided whether anyone is guilty."},
    {t:"There was enough doubt to look closer", ok:true, why:"The court had enough doubt to order a closer look. The result comes later, from the investigators and the court."},
    {t:"The government told the court what to do", why:"The order doesn’t show that the government was involved."},
    {t:"The company will have to close", why:"Many companies keep working during an investigation."}
   ]
  },
  {
   id:"t7u7-q47",
   lesson:"t7u7-l8",
   level:3,
   q:"In a dispute, side A says, “Property must be protected.” Side B says, “Vital supplies must be protected.” You agree with both. What is the real question for you?",
   options:[
    {t:"Which side has the better speakers and nicer photos", why:"Good speakers and nice photos don’t give you a reason."},
    {t:"Which one matters more in this case, and why", ok:true, why:"Both values are good, but here you can’t fully have both, so you have to weigh them."},
    {t:"How to prove that one of the values is false", why:"You can check whether a date is true or false, but not a value."},
    {t:"How to avoid both and talk about something else", why:"If you avoid both, the question stays open."}
   ]
  },
  {
   id:"t7u7-q48",
   lesson:"t7u7-l8",
   level:3,
   q:"You’ve read ten articles about a dispute. All ten are from the two countries that are arguing. What is the best next step?",
   options:[
    {t:"Read ten more articles from the same two countries", why:"You may only hear the same two stories again."},
    {t:"Choose the country that published more articles", why:"A country can publish many articles without having better evidence."},
    {t:"Stop, because ten articles are always enough", why:"Ten articles can still leave something out. Look at who is speaking in them."},
    {t:"Look for people who are affected elsewhere", ok:true, why:"Workers, customers or people in a third country may tell you what both sides leave out."}
   ]
  }
 ],
 codex:[
  {
   id:"tas-chip-making",
   title:"How chips are made, and why it’s hard",
   aka:["semiconductor manufacturing", "EUV", "chip factory", "fab", "3-nanometer chip"],
   tags:["chips", "technology", "industry"],
   summary:"From a slice of silicon to a working chip: layers, light, yield, and why know-how matters as much as machines.",
   levels:{
    starter:[
     "A chip is a small piece of silicon with a huge number of tiny electric switches, called transistors. Together, the switches calculate and remember.",
     "Making one is like printing a very tall building, floor by floor, on something the size of a fingernail. A factory takes a round slice of silicon, covers it with a layer that reacts to light, and shines a pattern onto it. Then it cuts away or adds material and starts again. This is repeated dozens of times, and each floor must fit exactly on the one below.",
     {
      list:["**It must be clean.** A speck of dust can break a chip.", "**It must be exact.** The lines are far thinner than a hair.", "**It takes long.** A wafer spends months in the factory."]
     },
     "Some chips on each slice don’t work. The share that does is the **yield**. A team needs years to raise it.",
     {key:"A machine can be bought. The experience that makes it useful has to grow."}
    ],
    builder:[
     {h:"The main steps"},
     {
      ol:[
       "**Wafer:** very pure silicon is melted, pulled into a large crystal and cut into thin round slices.",
       "**Layers:** a thin film is added.",
       "**Lithography:** light draws a pattern in a layer that reacts to it.",
       "**Etching and doping:** material is cut away, or tiny amounts of other elements are added.",
       "**Measuring:** errors are found early, before more work is wasted.",
       "**Cutting, packaging and testing:** each chip gets a case and contacts."
      ]
     },
     {h:"Two kinds of light"},
     {
      table:[
       ["", "DUV", "EUV"],
       ["Wavelength", "193 nanometers (a common kind)", "13.5 nanometers"],
       ["Optics", "Lenses and mirrors", "Only mirrors, in a vacuum"],
       ["Typical use", "Most layers of most chips", "The finest layers of advanced chips"],
       ["Makers", "ASML, Nikon, Canon", "ASML only"]
      ]
     },
     {h:"Reading the numbers in advertisements"},
     "Names such as “3 nm” or “5 nm” are generations. In the past, the number was close to a real length on the chip. Today, companies choose the names, and two companies’ “3 nm” chips can differ in size and speed.",
     {h:"Choosing a chip for a job"},
     "Ask four questions: How much must it calculate? How much electricity is available? How hot, cold or dirty is the place? How many years must it be available? For cars, medical devices and home machines, the last two often decide. That is why older, “mature” chips stay important."
    ],
    pro:[
     {h:"Why cost and yield belong together"},
     "The cost of a good chip is the cost of the processed wafer divided by the number of good chips. Yield falls when a chip’s area grows, because a larger chip is more likely to contain a defect. This is one reason that designers now join several small chips (“chiplets”) in one package instead of making a single large one.",
     {h:"How DUV reaches beyond its wavelength"},
     "Water between the lens and the wafer (immersion) makes finer lines possible. Another method is multiple patterning: a dense pattern is split into two or more simpler ones that are printed one after another. It works, but each extra step adds time, cost and the risk that the patterns don’t line up. Some analysts explain with this method how factories without EUV can still make fairly advanced chips, at a higher cost.",
     {h:"What EUV demands"},
     "EUV light is absorbed by air and by glass. So the path is a vacuum, the pattern is on a reflecting plate (a mask), and mirrors with many very thin layers send the light on. Each mirror loses part of it, so the source must be extremely strong. In ASML’s machines, a laser hits small drops of tin about 50,000 times a second. The newer “High NA” machines collect light at a wider angle and draw finer lines.",
     {h:"Experience as an advantage"},
     "Process knowledge is partly written down and partly in people’s hands. Economists call this **tacit knowledge**. It explains why leading factories keep their lead, why new plants abroad often send staff to train at the parent plant first, and why controls on machines are often combined with controls on services and skilled support.",
     {h:"Limits of this entry"},
     "Memory, power and sensor chips follow partly different rules. Figures on cost and yield are business secrets, so public numbers are mostly estimates."
    ]
   },
   related:["cpu", "gpu", "tas-tech-chokepoints"],
   read:[
    {book:"csy22", where:"Section 5.1.2 “The Global Semiconductor Industry”"},
    {book:"ics", where:"Section 5.1.4 “Hardware Organization of Systems”"}
   ],
   sources:[
    {t:"ASML, How microchips are made", url:"https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made"},
    {t:"ASML, Light and lasers", url:"https://www.asml.com/en/technology/lithography-principles/light-and-lasers"},
    {
     t:"imec, How are microchips made?",
     url:"https://www.imec-int.com/en/what-we-offer/semiconductor-education-and-workforce-development/microchips/how-are-microchips-made"
    }
   ],
   checked:"2026-12"
  },
  {
   id:"tas-tech-chokepoints",
   title:"Chokepoints in technology supply chains",
   aka:["supply chain risk", "chip war", "export controls on chips", "critical minerals", "technology dependence"],
   tags:["supply chain", "geopolitics", "trade"],
   summary:"How to find the step that everyone depends on, what happens when a government uses it, and why the power can fade.",
   levels:{
    starter:[
     "A chokepoint is a step that many depend on and few can do. If it stops, a lot stops with it.",
     {
      ol:["**How many** can do this step well?", "**How long** would it take to replace them?", "**How soon** would we notice if it stopped?"]
     },
     "Think of a village with ten bakeries and one mill. The bakeries look like a safe choice, but all the bread depends on the mill.",
     "Technology has several such mills. One Dutch company makes the most advanced printing machines for chips. Most of the finest logic chips come from one company in Taiwan. China refines most of the world’s rare earths.",
     "A chokepoint gives its owner power. When the power is used, others start to look for a way around it. That can take years, and it can succeed.",
     {key:"Don’t only count suppliers. Ask what they share."}
    ],
    builder:[
     {h:"A one-page check"},
     {
      ol:[
       "List what a product or service can’t work without.",
       "For each item, answer the three questions.",
       "Look one step further back: who supplies the supplier?",
       "Look for shared weak points: one city, one power line, one law.",
       "Choose a cheap step: a larger stock, a second approved supplier, a design that accepts two parts."
      ]
     },
     {h:"Examples"},
     {
      table:[
       ["Step", "Where it is concentrated", "What makes it hard to replace"],
       ["EUV machines", "ASML, Netherlands", "Decades of work with special suppliers"],
       ["Advanced logic chips", "Mainly TSMC, Taiwan", "Experience and high yield"],
       ["Refined rare earths, graphite, gallium", "China, more than 90 percent according to the IEA", "Large plants, know-how, low prices"],
       ["Very pure quartz", "Spruce Pine, United States", "The stone itself"]
      ]
     },
     {h:"When a government uses it"},
     "Since October 2022, the US has limited sales of advanced chips and chip machines to China. China has limited exports of gallium, germanium, rare earths and other materials since 2023. Both governments give national security as the reason. As of December 2026, several steps from late 2025 were paused on both sides until January 10, 2027. The US Congress had also passed a stricter bill, which the president hadn’t yet signed on December 22.",
     {h:"What the other side does"},
     {
      list:["Builds its own version, often with public money.", "Buys from another country, or through one.", "Changes the design. Many car batteries now need no cobalt.", "Answers with a limit of its own."]
     }
    ],
    pro:[
     {h:"The idea in research"},
     "Henry Farrell and Abraham Newman (2019) describe how states that control the hubs of global networks can watch others or cut them off. The entry {{geoeconomics}} explains this theory. A useful addition for technology is **time**: the same position is strong this year and weaker in five years, if others can learn the step.",
     {h:"Do controls work?"},
     "The answer depends on the goal. A study from the Federal Reserve Bank of New York (Staff Report 1096) looks at US suppliers after their Chinese customers were put on control lists. It finds losses in market value for the suppliers, and little sign that they soon found new customers. It measures costs to companies. It doesn’t measure the effect on security, which was the official goal.",
     "On the other side, researchers disagree about how much the controls sped up China’s own industry. China’s self-reliance plans are older: two state funds, from 2014 and 2019, had 343 billion yuan together. So growth after 2022 can’t simply be called a result of the controls.",
     {h:"Mining or refining?"},
     "Reports about new mines often miss that the chokepoint is in processing. The IEA’s 2026 outlook puts China’s share of refined gallium, graphite, manganese and rare earths above 90 percent. News reports on it give 86 percent as the average share of the top three refining countries for key energy minerals.",
     {h:"Common errors in arguments"},
     {
      list:[
       "Comparing permissions for one group of chips with deliveries of another.",
       "Taking “announced” for “in force”.",
       "Treating a high share as proof of bad intent. Low prices and other countries’ choices helped to create it.",
       "Forgetting third countries, which often pay part of the cost."
      ]
     }
    ]
   },
   related:["geoeconomics", "global-value-chains", "tas-chip-making", "tas-digital-sovereignty-guide"],
   read:[
    {book:"csy22", where:"Section 5.1.5 “Towards Decoupling”"},
    {book:"osecon", where:"Section 34.3 “Arguments in Support of Restricting Imports”"}
   ],
   sources:[
    {
     t:"Congressional Research Service (December 2, 2026), R48642 (copy on EveryCRSReport)",
     url:"https://www.everycrsreport.com/files/2026-12-02_R48642_4669e0b3dfc3d3e41628409ea90b59e7fd8138e3.html"
    },
    {
     t:"International Energy Agency (2026), Global Critical Minerals Outlook 2026: Outlook",
     url:"https://www.iea.org/reports/global-critical-minerals-outlook-2026/outlook"
    },
    {t:"Federal Reserve Bank of New York, Staff Report 1096", url:"https://www.newyorkfed.org/research/staff_reports/sr1096"}
   ],
   checked:"2026-12"
  },
  {
   id:"tas-cable-cuts",
   title:"When a cable breaks: accident, crime or attack?",
   aka:["cable sabotage", "Baltic Sea cables", "Eagle S", "Fitburg", "undersea cable damage"],
   tags:["cables", "evidence", "law"],
   summary:"Four steps of evidence, the recent court cases side by side, and why the law of the sea makes them difficult.",
   levels:{
    starter:[
     "Undersea cables break more than a hundred times a year, mostly because of fishing nets and anchors. So a broken cable alone tells you very little.",
     "Ask four questions, in this order:",
     {
      ol:["What is broken, and when did it happen?", "Which ship or event caused it?", "Was it done on purpose?", "Did someone else order it?"]
     },
     "It’s like a broken window on your street. First you see the glass. Then you find the ball. Then you ask if the child aimed at the window. And if someone says that a neighbor paid the child to do it, you’d want to see very good evidence.",
     "In recent years, ships have been investigated in the Baltic Sea and near Taiwan. One case was an accident. In two cases, courts sent crew members to prison. One case was thrown out and then opened again.",
     {key:"Suspected, charged and convicted are three different words. Use the right one."}
    ],
    builder:[
     {h:"Four cases side by side (as of December 2026)"},
     {
      table:[
       ["Ship and place", "What happened in law"],
       ["**Vezhen**, near Sweden, January 2025", "Prosecutors: an accident. The ship was released in February 2025"],
       ["**Hong Tai 58**, near Taiwan, February 2025", "Captain sentenced to three years in June 2025. China’s government said Taiwan was making politics out of it"],
       ["**Eagle S**, Gulf of Finland, December 25, 2024", "District court, October 2025: no right to judge. Appeal court, August 27, 2026: Finland may judge. Back to the first court; a further appeal was possible"],
       ["**Fitburg**, Gulf of Finland, December 31, 2025", "Captain three and a half years, boatswain two years and ten months (November 5, 2026). Both deny it, and reports say that they have appealed. Not final"]
      ]
     },
     {h:"Reading a report"},
     {
      list:["Find the word: suspected, detained, charged, convicted, or acquitted.", "Find the court, and whether the judgment is final.", "Look for a finding about orders from a state. If there’s none, say so.", "Compare with the number of ordinary breaks in a year."]
     },
     {h:"What protects cables"},
     "Better protection is mostly unexciting: several cables with different landing places, spare parts and repair ships, clear maps for sailors, quick permits for repairs, and radio warnings to ships that slow down in strange places."
    ],
    pro:[
     {h:"The legal problem"},
     "In its own waters, a state applies its own criminal law. In the exclusive economic zone, other states’ ships have freedom of navigation. Article 113 of the UN Convention on the Law of the Sea asks states to punish the breaking of cables by **their own** ships and people. Article 97 says that after “a collision or any other incident of navigation”, only the flag state or the person’s home state may prosecute.",
     {h:"The Eagle S decisions"},
     "The defendants said that only the flag state, the Cook Islands, or their home states, Georgia and India, could judge them. The Helsinki Court of Appeal disagreed in August 2026. It said that the damage and its effects on the supply of power and data were in Finland, and that this wasn’t a maritime accident of the kind the Convention means. In its view, the first fall of the anchor may have been an accident, but not what followed. The owners of the power cable are asking for about 105 million euros.",
     {h:"The Fitburg judgment"},
     "The District Court found that the chain was dragged for about 130 kilometers, that two telecom cables were damaged and that others were put in danger. It said that the two men must have known, and that it could judge the case because the acts were intentional and felt in Finland. The report we used mentions no finding on a state’s role.",
     {h:"The policy debate"},
     {
      table:[
       ["More power for coastal states", "Keep freedom of navigation strong"],
       ["Cables are vital, and flag states often do little", "Wider powers could be used to stop ships for political reasons"],
       ["Effects on land should count", "Small trading states depend on free passage"]
      ]
     },
     "New treaty rules would take years. Until then, single judgments like these will shape practice, and other countries’ courts aren’t bound by them."
    ]
   },
   related:["cables-data-centres", "tas-cyber-attribution"],
   read:[{book:"eir", where:"Chapter 12 “Connectivity, Communications and Technology”"}],
   sources:[
    {t:"Yle News (November 5, 2026), report on the Fitburg judgment", url:"https://yle.fi/a/74-20255306"},
    {
     t:"The Record (August 2026), Finland appeals court revives case against Eagle S officers over cable breaks",
     url:"https://therecord.media/finland-appeals-court-revives-case-against-eagle-s"
    },
    {
     t:"EJIL: Talk!, Has the Eagle Landed? Criminal Jurisdiction for Submarine Cable Damage in the EEZ at the Helsinki Court of Appeal",
     url:"https://www.ejiltalk.org/has-the-eagle-landed-criminal-jurisdiction-for-submarine-cable-damage-in-the-eez-at-the-helsinki-court-of-appeal/"
    }
   ],
   checked:"2026-12"
  },
  {
   id:"tas-cyber-attribution",
   title:"Attribution: who was behind a cyberattack?",
   aka:["cyberattack blame", "NotPetya", "state hackers", "hacking accusations"],
   tags:["security", "evidence", "geopolitics"],
   summary:"How governments and companies decide whom to name, how to read their words, and what a careful reader can conclude.",
   levels:{
    starter:[
     "After a cyberattack, people ask, “Who was it?” Saying who is called **attribution**.",
     "It’s hard, because attackers hide. They use computers that belong to other people, often in other countries. An address on the internet is like a stolen car near a bank: it’s a clue, but it doesn’t name the driver.",
     "So investigators collect many small clues: tools, habits, working hours, mistakes and secret information. In the end, a government may decide to name another state in public.",
     {
      list:["**Who says it?** A government, a company, or both?", "**How sure are they?** Look for “probably” or “almost certainly”.", "**What can we see?** Is there evidence that others have checked?", "**What does the accused say?**"]
     },
     {key:"You can take an accusation seriously and still say that you can’t check it yourself."}
    ],
    builder:[
     {h:"Three layers"},
     {
      table:[
       ["Layer", "Question", "Typical clue", "How it can mislead"],
       ["Technical", "Which computers and tools?", "Addresses, code, times", "Tools are copied, addresses are borrowed"],
       ["Human", "Which group?", "Habits, targets, sources", "Attackers can leave false signs"],
       ["Political", "Which state, and do we say it?", "Secret reports, talks with allies", "The timing may serve a purpose"]
      ]
     },
     {h:"A known case"},
     "NotPetya destroyed data in Ukraine and in many other countries on June 27, 2017. On February 15, 2018, the UK said that the Russian military was almost certainly responsible. The US and others agreed. Russia denied it.",
     {h:"Useful distinctions"},
     {
      list:["**“Based in”** a country isn’t the same as **“working for”** its government.", "**Spying** copies data. **Sabotage** changes or destroys it. States treat them differently.", "**Several voices** may repeat one source. Count the sources."]
     },
     {h:"Judging a report"},
     {
      list:[
       "Strong: several independent teams, published details, careful words, and a clear answer to doubts.",
       "Medium: one careful team with some details, and no outside check yet.",
       "Weak: no named source, no details, or a claim that goes from an address straight to a government."
      ]
     },
     {h:"Writing about it"},
     "A fair sentence has four parts: who claims it, against whom, how sure they are, and what the accused answers. “Country A says a group linked to Country B was ‘highly likely’ responsible; B denies it.”"
    ],
    pro:[
     {h:"Levels of confidence"},
     "Intelligence services use fixed words. In the UK, for example, a “yardstick” connects words such as “likely” and “almost certain” with ranges of probability. The words describe the judgment of the people who wrote the report. They don’t describe a measurement.",
     {h:"Legal and political attribution"},
     "In international law, a state is responsible for its own organs, and for others who act on its instructions or under its direction or control. Showing such control is far harder than showing where a tool came from. A public accusation doesn’t need to meet the standard of a court. States have also not agreed on how much evidence they owe the public. Several say that they have no legal duty to publish it.",
     {h:"The UN track"},
     "The 2015 report of a UN group of experts says that states should consider all relevant information when an incident happens, including the difficulty of attribution. It is one of eleven voluntary norms. A permanent forum, the Global Mechanism, took over the UN talks in 2026 and held its first full meeting from July 20 to 24. The African Union’s common position of 2024 is a sign that many states want to shape how the law applies.",
     {h:"What does naming achieve?"},
     {
      table:[
       ["Supporters say", "Skeptics say"],
       ["It warns possible victims and builds a shared view among states", "It has not clearly reduced attacks"],
       ["It prepares the way for sanctions or criminal charges", "It can become routine, so that nobody listens"],
       ["Silence would look like acceptance", "Without evidence, it may weaken trust"]
      ]
     },
     "Good evidence on this question is rare, because nobody can count the attacks that didn’t happen."
    ]
   },
   related:["cyber-norms", "tas-cable-cuts"],
   read:[{book:"csy22", where:"Section 5.3 “Psyops and Cyberwar in Taiwan”"}, {book:"ospol", where:"Section 15.2 “International Law”"}],
   sources:[
    {
     t:"The Register (February 15, 2018), UK names Russia as source of NotPetya, USA follows suit",
     url:"https://www.theregister.com/2018/02/15/uk_names_russian_military_as_source_of_notpetya/"
    },
    {
     t:"UN Office for Disarmament Affairs, Global Mechanism on ICTs in the Context of International Security: Plenary (2026)",
     url:"https://meetings.unoda.org/-/global-mechanism-on-icts-in-the-context-of-international-security-plenary-2026"
    },
    {
     t:"NATO CCDCOE, Cyber Law Toolkit: Common position of the African Union (2024)",
     url:"https://cyberlaw.ccdcoe.org/wiki/Common_position_of_the_African_Union_(2024)"
    }
   ],
   checked:"2026-12"
  },
  {
   id:"tas-digital-sovereignty-guide",
   title:"Digital sovereignty: three questions and a staircase",
   aka:["tech sovereignty", "leaving Microsoft", "sovereign cloud", "UPI", "Pix", "open source in government"],
   tags:["policy", "software", "trade"],
   summary:"Who can switch it off, whose law applies, could we leave? A practical way to judge dependence, with cases from Europe, India and Brazil.",
   levels:{
    starter:[
     "Digital sovereignty means having a real choice about the technology you depend on. A country can want it, and so can a school or a club.",
     {ol:["**Who can switch it off?**", "**Whose law applies?**", "**Could we leave?**"]},
     "Think of a rented home. Renting is fine, and often better than building. But you want to know who has the keys, which rules apply, and whether you could move out with your own furniture.",
     "The word doesn’t mean that you make everything yourself. No country does that. It means that you know your dependences, and that you’ve chosen them.",
     "A cheap first step is to export your data once and to open the file somewhere else. If it works, you have an exit.",
     {key:"The more harm a stop would do, the more a tested exit is worth."}
    ],
    builder:[
     {h:"The staircase"},
     {
      table:[
       ["Step", "Good for", "Price"],
       ["One supplier, no exit", "Things that nobody would miss for a week", "Cheap now, risky later"],
       ["One supplier, tested exit", "Most everyday systems", "A few hours of testing a year"],
       ["Open software, local help", "Systems with private data and a long life", "Training and support"],
       ["Run it yourself", "A few vital systems", "Skilled staff, day and night"]
      ]
     },
     {h:"Three real paths"},
     {
      list:[
       "**Schleswig-Holstein (Germany)** is replacing Microsoft office programs with open software. In December 2025, it reported about 80 percent of workplaces outside the tax offices as changed, and expected to save over 15 million euros a year in licenses. The move of email caused problems.",
       "**India** built UPI, a public system for payments between all banks. In November 2026, it handled 24.7 billion payments. Private apps use it.",
       "**Brazil’s** central bank runs Pix. The US named electronic payments among several reasons for a 25 percent tariff in July 2026. Brazil rejects the reasons, and a WTO panel was set up in December 2026."
      ]
     },
     {h:"Questions before a change"},
     {
      list:["What happens to daily work during the move?", "Which special programs still need the old system?", "Who will help users in the first month?", "What will it cost in five years, including people?"]
     }
    ],
    pro:[
     {h:"Several meanings of one word"},
     "Speakers use “digital sovereignty” for at least four aims: security of supply, legal control over data, industrial policy, and values such as privacy. A proposal can serve one aim and harm another. A local provider may answer to local law only, and still be weaker against attacks. Indigenous data sovereignty is a separate and older claim of peoples over information about them. See {{digital-divide}} for unequal access, which is another question again.",
     {h:"Whose law?"},
     "Where data is stored isn’t the only thing that counts. Some laws reach suppliers wherever they store data. The US CLOUD Act of 2018, for example, lets US authorities demand data from US providers, with a court’s order, even if it is stored abroad. Providers answer that they examine such requests and can refuse or challenge them.",
     {h:"Sanctions"},
     "The Nayara Energy case in India (July 2025) shows a different risk: a global supplier follows one country’s or region’s sanctions, and a customer elsewhere loses a service. The supplier restored it before the Delhi High Court decided. Contracts can reduce this risk. They can’t remove it, because a contract doesn’t stand above the law.",
     {h:"The trade question"},
     "Rules that prefer local suppliers may conflict with trade agreements. Many agreements allow exceptions for security, and states disagree about how wide these are. In June 2026, the European Commission proposed the Cloud and AI Development Act, with levels of independence for public buyers. An industry group, CCIA, called it discriminatory. Supporters say that public buyers may set conditions, as any customer does. As of December 2026, it was still a proposal."
    ]
   },
   related:["tas-tech-chokepoints", "sovereignty"],
   read:[{book:"osecon", where:"Section 34.5 “The Tradeoffs of Trade Policy”"}],
   sources:[
    {
     t:"Government of Schleswig-Holstein (December 4, 2025), press release on open-source software (in German)",
     url:"https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/I/Presse/PI/2025/cds/251204_cds_open-source"
    },
    {
     t:"US Federal Register (July 20, 2026), Notice of Action on Brazil",
     url:"https://www.federalregister.gov/documents/2026/07/20/2026-14542/notice-of-action-brazils-acts-policies-and-practices-related-to-digital-trade-and-electronic-payment"
    },
    {
     t:"European Parliament Research Service (2026), Cloud and AI development act",
     url:"https://www.europarl.europa.eu/RegData/etudes/BRIE/2026/797046/EPRS_BRI(2026)797046_EN.pdf"
    }
   ],
   checked:"2026-12"
  }
 ],
 terms:[
  {
   id:"tas-lithography",
   term:"Lithography",
   def:"Using light to draw a pattern on a surface. In chip making, it prints one layer after another on a slice of silicon.",
   codex:"tas-chip-making"
  },
  {
   id:"tas-wafer",
   term:"Wafer",
   def:"A thin, round slice of very pure silicon. Many chips are built on it, and then it is cut up.",
   codex:"tas-chip-making"
  },
  {
   id:"tas-yield",
   term:"Yield (chips)",
   def:"The share of chips on a wafer that work. A higher yield makes each good chip cheaper.",
   codex:"tas-chip-making"
  },
  {
   id:"tas-foundry",
   term:"Foundry",
   def:"A company that makes chips that other companies have designed, such as TSMC in Taiwan.",
   codex:"tas-tech-chokepoints"
  },
  {
   id:"tas-fabless",
   term:"Fabless",
   def:"Used for a company that designs chips but has no chip factory (“fab”) of its own.",
   codex:"tas-tech-chokepoints"
  },
  {
   id:"tas-chip-packaging",
   term:"Packaging (chips)",
   def:"Putting a finished chip in a protective case, connecting it to contacts and testing it.",
   codex:"tas-chip-making"
  },
  {
   id:"tas-chokepoint",
   term:"Chokepoint (supply chain)",
   def:"A step that many depend on and few can do. If it stops, a lot stops with it. The word first meant a narrow sea passage.",
   codex:"tas-tech-chokepoints"
  },
  {
   id:"tas-self-reliance",
   term:"Self-reliance (technology)",
   def:"A policy of making important technology at home, so that other countries can’t cut off the supply.",
   codex:"tas-tech-chokepoints"
  },
  {
   id:"tas-refining",
   term:"Refining (minerals)",
   def:"Cleaning raw stone or metal and changing it into the pure form that factories need.",
   codex:"tas-tech-chokepoints"
  },
  {
   id:"tas-export-quota",
   term:"Export quota",
   def:"A limit on how much of a product may be sold abroad in a certain time, for example one year.",
   codex:"tas-tech-chokepoints"
  },
  {
   id:"tas-flag-state",
   term:"Flag state",
   def:"The country where a ship is registered. For many events far from the coast, its law and its courts are responsible.",
   codex:"tas-cable-cuts"
  },
  {
   id:"tas-attribution",
   term:"Attribution (cyber)",
   def:"Saying who is behind a cyberattack. It has a technical, a human and a political side, and each one can be wrong.",
   codex:"tas-cyber-attribution"
  },
  {
   id:"tas-digital-sovereignty",
   term:"Digital sovereignty",
   def:"Being able to make your own decisions about the technology you depend on. Speakers use the word for different aims.",
   codex:"tas-digital-sovereignty-guide"
  }
 ]
});
