/* Making with Code · Unit 12 · Build a small app yourself. The code blocks are cut from dev/app/stages; see dev/app/t2u12-log.md. */
ICA.addUnit({id:"t2u12", track:"t2", n:12, title:"Build a small app yourself", icon:"📱", 
 blurb:"Plan, build and publish a real app, alone. You start with one person’s problem and end with an app that saves its data, works without a connection and has its own icon. We build a lending list for shared tools together, line by line. Next to it, you build an app of your own.", 
 goals:[
  "Turn a real problem into a small plan: what the app does, what it doesn’t do, and when it is done",
  "Sketch a screen, and decide which facts the app must remember",
  "Build an app with HTML, CSS and JavaScript, one complete feature at a time",
  "Save data in the browser, make backups, and handle unexpected input kindly",
  "Make the app work offline and on a home screen",
  "Test the app with a person and with code, publish it, and plan version 2"
 ], 
 read:[
  {book:"mdn", where:"Dynamic scripting with JavaScript → DOM scripting introduction", note:"The best page to read again while you build."},
  {book:"ejs", where:"Chapter 14, “The Document Object Model” and Chapter 15, “Handling Events”", note:"More depth on the two ideas that you use in every lesson from 5 on."}
 ], 
 checkpoint:["t2u12-q02", "t2u12-q06", "t2u12-q09", "t2u12-q17", "t2u12-q21", "t2u12-q24", "t2u12-q27", "t2u12-q34", "t2u12-q42", "t2u12-q45", "t2u12-q52", "t2u12-q59"], 
 cpBank:[
  {id:"t2u12-cp01", lesson:"t2u12-l1", level:1, q:"Which sentence has a person, a moment and an obstacle?", 
   options:[
    {t:"The library should have an app for all its readers", why:"An app for everyone is already a solution, and the sentence doesn’t name a moment."},
    {t:"When I close the café, I can’t see which milk is old", ok:true, why:"The person is “I”, the moment is closing time, and the obstacle is that you can’t see which milk is old."},
    {t:"Many people waste food, and this is bad for the planet", why:"That may be true, but the sentence doesn’t name one person or one moment."},
    {t:"A fridge with a screen would be useful in a café", why:"A fridge with a screen is a machine. The sentence doesn’t say what goes wrong in the café."}
   ]},
  {id:"t2u12-cp02", lesson:"t2u12-l3", level:1, q:"A new user opens a reading log for the first time. Which text is best on the empty screen?", 
   options:[
    {t:"No data", why:"“No data” sounds like a mistake, and it doesn’t tell the new user what to do."},
    {t:"Error: the list has 0 items", why:"Nothing went wrong here. The list is only empty because it’s new."},
    {t:"Which book are you reading now? Add it above.", ok:true, why:"This text is friendly, and it shows the new user the first step."},
    {t:"Welcome to version 1 of this application for the web", why:"The text greets the person, but it doesn’t tell them what to do next."}
   ]},
  {id:"t2u12-cp03", lesson:"t2u12-l6", level:1, q:"Where is the list of the tool library after you close the browser?", 
   options:[
    {t:"In the browser’s storage on your device", ok:true, why:"`localStorage` keeps the list on your device, and only for this address."},
    {t:"In your GitHub repository, next to the file `app.js`", why:"The repository holds the code of the app. Your list never goes there."},
    {t:"On a computer in a data center that belongs to the browser’s maker", why:"The app doesn’t send your list to any other computer."},
    {t:"Nowhere: it is built again from the page the next day", why:"The app builds the page from the list, so the list itself has to be stored somewhere."}
   ]},
  {id:"t2u12-cp04", lesson:"t2u12-l2", level:2, 
   q:"An app answers one question: “Which library books must go back this week?” You have time for three features. Which three?", 
   options:[
    {t:"Add a book with its date, save, and show the next dates first", ok:true, why:"You can add the books, find them again later, and see at once which ones must go back first."},
    {t:"Add a book, rate it with stars, and share the stars with friends", why:"Stars tell you how good a book was, but not when it must go back."},
    {t:"Show covers, choose a color, and add a book without a date", why:"If you don’t save the dates, the app can’t say what must go back this week."},
    {t:"Save, log in, and send an email on the day before", why:"You couldn’t add a book with these three, and accounts are too much for a first version."}
   ]},
  {id:"t2u12-cp05", lesson:"t2u12-l4", level:2, q:"A plant app saves the day of the last watering: `\"2026-12-20\"`. Today is December 23. Where does “3 days ago” come from?", 
   options:[
    {t:"It is saved with the plant and changed by hand each morning", why:"You’d have to change the text for every plant each morning, and nobody would remember to do that."},
    {t:"The browser adds this text to every date by itself", why:"A browser shows the date as it was saved. It doesn’t add any text to it."},
    {t:"A rule compares the saved day with today, each time you look", ok:true, why:"The app saves only the day of the watering. It works out the number of days again each time you look."},
    {t:"It is saved every day at midnight, when the page loads again by itself", why:"The page doesn’t load again by itself at midnight, so a saved text would soon be out of date."}
   ]},
  {id:"t2u12-cp06", lesson:"t2u12-l5", level:2, 
   q:"In your app, a new note is written on the page with `textContent`, but not added to `notes`. You add a second note. `update` draws the list from `notes`. What do you see?", 
   options:[
    {t:"Both notes, because the first one is already on the page", why:"Before `update` draws anything, it empties the list on the page."},
    {t:"No notes at all, because nothing was put into the data", ok:true, why:"`update` builds the page from `notes`. You never added anything to `notes`, so there’s nothing to show."},
    {t:"Only the first note, because the second one replaced nothing", why:"The first note disappears too, because `update` empties the page before it draws the list again."},
    {t:"An error message in the Console, because the two don’t match", why:"You won’t get an error, because JavaScript doesn’t compare the page with the data."}
   ]},
  {id:"t2u12-cp07", lesson:"t2u12-l7", level:2, q:"A cinema form says: “Invalid seat!” Which message is better?", 
   options:[
    {t:"Invalid seat! Try again!", why:"The person still doesn’t know what is wrong with the seat."},
    {t:"You made a mistake in field 3", why:"This message blames the person, and nobody knows which field is “field 3”."},
    {t:"Seat error 22, see our help pages", why:"Someone who is choosing a seat doesn’t want to look up an error number on another page."},
    {t:"Row F ends at seat 18. Please choose 1 to 18.", ok:true, why:"The person learns what the problem is and which seats they can choose."}
   ]},
  {id:"t2u12-cp08", lesson:"t2u12-l8", level:2, 
   q:"You open your recipe app in a cabin without a signal. The page appears, but the soup that you added this morning in another browser isn’t there. What explains both facts?", 
   options:[
    {t:"The files have a copy here, but the soup is in the other browser", ok:true, why:"Each browser keeps its own copy of the files and its own drawer for data. You saved the soup in the other browser’s drawer."},
    {t:"The service worker deleted the soup, because there was no signal", why:"The service worker only handles the app’s files. It never touches the drawer with your data."},
    {t:"Without a signal, an app shows only half of its saved list", why:"The app always reads the whole saved list, with or without a signal."},
    {t:"The soup was too long to be saved, so only the page was kept", why:"A recipe is only a small text, so there’s plenty of room for it."}
   ]},
  {id:"t2u12-cp09", lesson:"t2u12-l7", level:3, 
   q:"A learner has this rule for a study log: `if (minutes === \"\") { return \"Please type the minutes.\"; }`. Someone types `-20`. What happens, and what is missing?", 
   options:[
    {t:"The message appears, because -20 can’t be a real number of minutes", why:"The rule only looks for an empty field, and `-20` isn’t empty."},
    {t:"The browser changes it to 20, so nothing is missing here", why:"A browser leaves the minus sign where it is."},
    {t:"It is accepted, and a check for numbers of 0 or less is missing", ok:true, why:"The rule only stops an empty field, so `-20` gets through and makes the total for the week too small."},
    {t:"It is accepted, and that is right, because -20 is a number", why:"`-20` is a number, but nobody can study for minus 20 minutes."}
   ]},
  {id:"t2u12-cp10", lesson:"t2u12-l9", level:3, 
   q:"During a test, a tester stops at the word “Archive” and asks, “Is it gone now?” Later, all tests on the tests page pass. What do you do?", 
   options:[
    {t:"Nothing, because the tests prove that the feature works", why:"The tests check the rules in the code. They can’t tell you if people understand a word."},
    {t:"Write a longer README that explains the word “Archive” to all new users", why:"Someone who is in the middle of using the app won’t stop to read the README."},
    {t:"Tell the tester what the word means and test the next feature", why:"This helps one tester, but the next user will have the same problem."},
    {t:"Change the word or show a clear message, and watch someone new", ok:true, why:"The code works, but the word “Archive” isn’t clear. When you watch someone new, you’ll see if your change helped."}
   ]},
  {id:"t2u12-cp11", lesson:"t2u12-l10", level:3, 
   q:"Your water log has three wishes: “Correct a wrong entry” (four people), “Share with my doctor” (one person), “Change the blue” (two people). What becomes version 2?", 
   options:[
    {t:"Correct a wrong entry", ok:true, why:"Four people need this, it repairs the main job of the app, and it’s safe to build."},
    {t:"Share with my doctor, because health is the most important topic", why:"The app would send health data to someone else, and you need experts for that."},
    {t:"All three, because seven people will be happy at the same time", why:"Three changes take longer than one, and one of these three isn’t safe."},
    {t:"Change the blue, because it’s the fastest one of the three", why:"A new blue is quick to make, but it doesn’t help anyone with the main job of the app."}
   ]},
  {id:"t2u12-cp12", lesson:"t2u12-l6", level:3, 
   q:"Two of your apps are on GitHub Pages under the same username. In both, you wrote `const KEY = \"list\"` and `const CACHE = \"files\"`. What should you change, and why?", 
   options:[
    {t:"Only `KEY`, because the files of two apps are never mixed up", why:"The box for files belongs to the shared address too, so the files can also get mixed up."},
    {t:"Both, because the two apps share one address and one storage", ok:true, why:"Both apps have the same address, so they share `localStorage` and the boxes for files. Each app needs its own names."},
    {t:"Nothing, because each repository has its own storage on GitHub", why:"Your apps save their data in the visitor’s browser, not on GitHub."},
    {t:"Only `CACHE`, because `localStorage` belongs to one folder", why:"`localStorage` belongs to the whole address, with all its folders."}
   ]}
 ], 
 lessons:[
  {id:"t2u12-l1", title:"One problem, one person: an app worth building", minutes:50, 
   hook:{q:"In 2021, a software engineer finished a small word game for one person: a partner who loved word games. What happened next?", 
    options:[
     "The partner didn’t like it, so it was deleted",
     "It stayed a private family game for ten years",
     "About two months after it went public, it had hundreds of thousands of players",
     "A company bought it before anyone had played it"
    ], answer:2, 
    reveal:"**Hundreds of thousands of players.** The game was Wordle. It was made for one person, so it did one thing very well. Your first app doesn’t need a big audience either. In this lesson you find one person with one problem, and check that an app is the right answer."}, 
   goals:[
    "Describe a problem with a person, a moment and an obstacle",
    "Ask questions about what happened, not about opinions",
    "Decide if a small app is a better answer than paper or a spreadsheet",
    "Choose your own app for this unit, and check that it is safe to build alone"
   ], 
   learn:[
    {h:"A game for one person", 
     body:[
      {lead:"Josh Wardle’s partner, Palak Shah, loves word games. So Wardle, a software engineer, made one."},
      "In the game, you guess one five-letter word a day. The first word list had about 12,000 words, and many of them were strange. The New York Times reported in January 2022 that Shah went through the list and kept about 2,500 words that people know.",
      "For a long time, the couple played alone. Then their relatives played. In October 2021, Wardle put the game on a simple website. On November 1, according to the same report, 90 people played. Two months later, it was more than 300,000 in one day.",
      "Most small apps never become famous, and they don’t need to. Notice how this one began: with one real person, whom the maker knew well and could watch."
     ]},
    {h:"What you will make", 
     body:[
      "In this unit you build a working app by yourself, with the HTML, CSS and JavaScript that you already know. At the end, it is on the web, it saves its data, and it works without a connection.",
      "In fact you build two. The first is the **tool library**, which we build together, line by line. The second is **your own app**. Every lesson ends with one step for it.",
      {table:[
        ["Lessons", "What you do"],
        ["1 to 4", "Plan: the person, the smallest version, the screen, the data"],
        ["5 to 8", "Build: one feature, saving, checks, phone and offline"],
        ["9 and 10", "Watch someone use it, improve it, publish it"]
       ]},
      "Everything works on a phone, a tablet or a computer. You use the Web Lab for quick tries, and your GitHub account from Unit 5 to keep and publish the files."
     ]},
    {h:"Our example app", 
     body:[
      "**Our example app** in this unit is a lending list for shared tools. Some streets, clubs and buildings share a drill, a ladder or a saw, and one person looks after them. The app is for that person. It answers two questions: *Who has it, and when is it due back?*",
      "Such a list is often kept in a paper notebook, and paper has weak points. You must turn the pages to find one tool. A date can be hard to read: is it the 3rd or the 8th? And a notebook never tells you that the day has already passed.",
      "It is easy to say now, “We need an app!” Stop there. That sentence has a solution in it, but no problem. The lending list is an example that we made up for this unit. Your own app starts with a real problem."
     ]},
    {h:"A problem in one sentence", 
     body:[
      "A useful problem has three parts: a **person**, a **moment** and an **obstacle**. Web designers call this a [[user-need|user need]]. Put the parts into one sentence:",
      {ex:"When (moment), (person) needs to (do something), but (obstacle).", label:"The pattern"},
      {ex:"When someone asks for a tool, you need to see who has it and when it is due back, but the notebook is slow to search and hard to read.", label:"Our example app"},
      "This sentence will decide things for you later. Does a feature help at that moment? If it doesn’t, it can wait.",
      {table:[
        ["Too vague", "With a person, a moment and an obstacle"],
        ["An app for travelers", "When you pack for a trip, you need to see what is still missing, but your list is on an old envelope."],
        ["Something for students", "When you plan your evening, you need to know how long you studied this week, but you never write it down."]
       ]}
     ]},
    {h:"Is an app the right answer?", 
     body:[
      "Sometimes the best app is a pencil. Ask these questions before you write any code.",
      {fig:"<svg viewBox=\"0 0 340 400\"><defs><marker id=\"u12a1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"10\" y=\"8\" width=\"200\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"110\" y=\"32\" text-anchor=\"middle\">Does it happen</text><text x=\"110\" y=\"50\" text-anchor=\"middle\">again and again?</text><rect class=\"d-lup\" x=\"10\" y=\"108\" width=\"200\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"110\" y=\"132\" text-anchor=\"middle\">Is paper or a</text><text x=\"110\" y=\"150\" text-anchor=\"middle\">spreadsheet too slow?</text><rect class=\"d-lup\" x=\"10\" y=\"208\" width=\"200\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"110\" y=\"232\" text-anchor=\"middle\">Can one person use it</text><text x=\"110\" y=\"250\" text-anchor=\"middle\">on one device?</text><rect class=\"d-sage\" x=\"10\" y=\"308\" width=\"200\" height=\"60\" rx=\"8\" stroke-width=\"2\"/><text x=\"110\" y=\"333\" text-anchor=\"middle\">A good first app</text><text class=\"s\" x=\"110\" y=\"353\" text-anchor=\"middle\">Start planning</text><path class=\"d-ink\" d=\"M110 66L110 104\" stroke-width=\"2\" marker-end=\"url(#u12a1)\"/><path class=\"d-ink\" d=\"M110 166L110 204\" stroke-width=\"2\" marker-end=\"url(#u12a1)\"/><path class=\"d-ink\" d=\"M110 266L110 304\" stroke-width=\"2\" marker-end=\"url(#u12a1)\"/><text class=\"s\" x=\"120\" y=\"90\">yes</text><text class=\"s\" x=\"120\" y=\"190\">yes</text><text class=\"s\" x=\"120\" y=\"290\">yes</text><path class=\"d-ink\" d=\"M212 36L242 36\" stroke-width=\"2\" marker-end=\"url(#u12a1)\"/><path class=\"d-ink\" d=\"M212 136L242 136\" stroke-width=\"2\" marker-end=\"url(#u12a1)\"/><path class=\"d-ink\" d=\"M212 236L242 236\" stroke-width=\"2\" marker-end=\"url(#u12a1)\"/><text class=\"s\" x=\"227\" y=\"28\" text-anchor=\"middle\">no</text><text class=\"s\" x=\"227\" y=\"128\" text-anchor=\"middle\">no</text><text class=\"s\" x=\"227\" y=\"228\" text-anchor=\"middle\">no</text><rect class=\"d-gold\" x=\"246\" y=\"10\" width=\"90\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"291\" y=\"32\" text-anchor=\"middle\">Do it once,</text><text class=\"s\" x=\"291\" y=\"48\" text-anchor=\"middle\">by hand</text><rect class=\"d-gold\" x=\"246\" y=\"110\" width=\"90\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"291\" y=\"132\" text-anchor=\"middle\">Keep the</text><text class=\"s\" x=\"291\" y=\"148\" text-anchor=\"middle\">paper</text><rect class=\"d-gold\" x=\"246\" y=\"210\" width=\"90\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"291\" y=\"232\" text-anchor=\"middle\">Not a first</text><text class=\"s\" x=\"291\" y=\"248\" text-anchor=\"middle\">app</text></svg>", 
       alt:"Three questions, one after another. Does it happen again and again? If no, do it once, by hand. Is paper or a spreadsheet too slow? If no, keep the paper. Can one person use it on one device? If no, it is not a first app. Three times yes: a good first app, start planning.", cap:"Three questions before the first line of code."},
      "Our example app passes. People borrow tools every week. Paper gets wet, and it can’t tell you that today is after the due date. And one person, on one phone, keeps the list.",
      "A spreadsheet would also work here. An honest plan says so. But if you use a phone, with one hand, in a doorway, small cells are hard to use. A button that says “Return Ladder” is easy."
     ]},
    {h:"Ask about last time", 
     body:[
      "You may think that you know the problem already. Ask anyway. But be careful with the question. “Would you use an app for this?” invites a polite yes.",
      "People often guess wrong about what they will do. It is easier to tell you what happened. So ask about the last time.",
      {table:[
        ["This question gets a polite answer", "This one gets a story"],
        ["Would you use an app for the tools?", "Tell me about the last time you couldn’t find a tool."],
        ["Is the notebook annoying?", "What did you do when you couldn’t read the page?"],
        ["Should it have reminders?", "What happened the last time a tool came back late?"]
       ]},
      "The answers can surprise you. Suppose someone answers the last question like this: “I rang the bell, and I got the ladder.” Then nobody needs an automatic reminder. The person needs to **see** that something is late."
     ]},
    {h:"Your turn 1", 
     body:[
      "Here are three ideas. For each one, write a problem sentence with a person, a moment and an obstacle. You may invent the details. Then decide: app, paper, or not a first app?",
      {ol:[
        "“An app for my grandmother’s recipes.”",
        "“An app to split the cost of one birthday present.”",
        "“An app where patients of a clinic share test results with their doctor.”"
       ]}
     ]},
    {h:"Check Your turn 1", 
     body:[
      {table:[
        ["Idea", "A possible sentence", "Decision"],
        [
         "Recipes",
         "When you cook for guests, you need to find one soup quickly, but the old recipe cards are in three boxes.",
         "A good first app: it happens often, and one person uses it"
        ],
        ["One present", "When four friends buy one present, you need to know who has paid, but the messages are mixed up.", "Paper, or one message. It happens once"],
        ["Test results", "When a patient gets a result, the doctor needs to see it safely.", "Not a first app. Health data needs experts"]
       ]},
      "Your sentences are different, and that is fine. Check that each one has all three parts."
     ]},
    {h:"What not to build alone", 
     body:[
      "This unit teaches real skills, but not all the skills. Some apps can hurt people when they go wrong. Don’t build these alone as a beginner:",
      {table:[
        ["The app needs…", "Why it’s different", "Who to ask"],
        ["Accounts and passwords", "A mistake shows one person’s data to another", "A web developer with security experience"],
        ["Payments", "Law, fraud and refunds", "A payment company’s ready-made service"],
        ["Health data, or data about children", "Strict laws in many countries", "A lawyer or a data protection office, before any code"],
        ["Many people changing the same data", "It needs a server and a database", "A developer. Or use a shared spreadsheet"]
       ]},
      {key:"A good first app: one person, one device, one list, and nothing that could seriously hurt someone if it were lost or seen."}
     ]},
    {h:"Now your own app", 
     body:[
      "Choose an idea for your own app. Take a problem that you or someone near you really has. If nothing comes to mind, take a ready-made idea. All four are small lists, like the tool library, so the same code patterns fit.",
      {table:[
        ["Ready-made idea", "The problem"],
        ["Habit tracker", "When you go to bed, you need to see if you did your stretches today, but you forget."],
        ["Packing list", "When you pack, you need to see what is still missing."],
        ["Study timer", "When you plan your evening, you need to know how long you studied this week. (First version: you type the minutes. A clock can come later.)"],
        ["Recipe box", "When you cook, you need to find one recipe quickly."]
       ]},
      "**Done looks like this:** one problem sentence with a person, a moment and an obstacle, three times “yes” in the diagram, and one true story from that person about the last time."
     ]},
    {h:"Where you’ll see this", 
     body:[
      {list:[
        "**In shops and offices:** some useful programs began as one worker’s spreadsheet for one annoying job.",
        "**In app stores:** the first line of a good description often names a person and a moment.",
        "**In meetings:** when someone says “we need an app”, you can now ask, “Who needs it, and when?”"
       ]}
     ]},
    {h:"Common mistakes", 
     body:[
      {table:[
        ["Mistake", "Better"],
        ["“Everyone could use it”", "Name one person. Others can come later"],
        ["Starting with a feature, such as a map", "Start with a moment that goes wrong"],
        ["Asking friends if they like the idea", "Ask what they did last time"],
        ["Building an app for something you do once", "Use paper and enjoy your evening"]
       ]}
     ]},
    {h:"Key terms", body:[{terms:["user-need", "app-problem-sentence", "web-app"]}]}
   ], 
   try:[
    {id:"t2u12-l1-x1", type:"spot", after:3, q:"Here is a practice sentence about a problem in a school garden. Tap the part that is a solution, not a part of the problem.", ask:"is a solution", 
     parts:[
      {t:"When the children arrive on Monday,", flag:false, why:"The children’s arrival on Monday is the moment when the problem happens."},
      " ",
      {t:"the teacher needs to know which beds are dry,", flag:false, why:"This part names the person and says what they need to know."},
      " ",
      {t:"but the watering list is at the other end of the school,", flag:false, why:"The list is far away when the teacher needs it, so this is the obstacle."},
      " ",
      {t:"so the teacher needs an app with a map and photos.", flag:true, why:"An app is already a solution. A note on the garden door might be enough, so leave this part out until you understand the problem."}
     ]},
    {id:"t2u12-l1-x2", type:"sort", after:4, q:"Which jobs are good first apps, and which are better done another way?", 
     buckets:["A good first app", "Better another way"], 
     items:[
      {t:"A singer marks which songs were practiced each week", b:0, why:"The singer does this every week and is the only user. If the list is lost, nothing serious happens."},
      {t:"Counting the votes for one lunch on Friday", b:1, why:"This vote happens only once, and people can raise their hands faster than they can open an app."},
      {t:"A runner writes down each run and wants to see the total for the month", b:0, why:"The runner writes something down after each run, and the app can add up the total."},
      {t:"A small shop takes card payments", b:1, why:"A shop should use a ready-made service from a payment company for this."},
      {t:"A beekeeper notes the date of the last check of each hive", b:0, why:"There’s only one person and one list, and the dates make it easy to see which hive is next."},
      {t:"Forty volunteers change one timetable at the same time", b:1, why:"When many people change the same data, you need a server. A shared spreadsheet can already do this."}
     ]},
    {id:"t2u12-l1-x3", type:"mcq", after:5, q:"You want to make an app for a friend who forgets to water plants. Which question will teach you the most?", 
     options:[
      {t:"Would you open a plant app every day if I made one for you?", why:"You’re asking your friend to predict the future. A kind friend says yes and then forgets the app too."},
      {t:"What happened the last time one of your plants died, and why?", ok:true, why:"Your friend will tell you about something that really happened. You may find the true obstacle, such as a week away from home."},
      {t:"Do you agree that forgetting plants is a big problem?", why:"This question already tells your friend which answer you want to hear."},
      {t:"Which colors and which icons would you like best in the app?", why:"Colors and icons are about the look of a solution, and you don’t know the problem yet."}
     ]},
    {id:"t2u12-l1-x4", type:"match", after:8, q:"Each plan has a problem for a first app. Match the plan with the reason to stop.", 
     pairs:[
      ["Neighbors log in with a password", "A mistake could show one person’s data to another", "To build safe accounts, you need security skills that this track doesn’t teach."],
      ["Parents pay for school trips", "Money brings laws, fraud and refunds", "Leave the payments to a payment company that offers this as a service."],
      ["A coach stores players’ injuries", "Health data has strict laws in many countries", "Ask an expert before you collect any information about injuries."],
      ["Ten cooks change one shopping list together", "The same data on many devices needs a server", "The cooks can use a shared document, which already works on many devices."]
     ]},
    {id:"t2u12-l1-x5", type:"mcq", after:5, 
     q:"You ask a friend who lends tools, “What happened the last time one came back late?” They say, “I rang the borrower’s doorbell, and I got it back.” What does an app for them need?", 
     options:[
      {t:"A message that is sent to the borrower every morning until it’s answered", why:"The borrower brought the tool back after one ring at the door. Nobody asked for messages."},
      {t:"A list of rules and a fine for people who are late", why:"The person didn’t say anything about rules or fines."},
      {t:"A way to see at once that a tool is late, and who has it", ok:true, why:"This person knew what to do once they knew that the tool was late. The app needs to show them that sooner."},
      {t:"A map that shows where each of the borrowers lives", why:"This person found the right door without any trouble, so a map wouldn’t help."}
     ]},
    {id:"t2u12-l1-x6", type:"explain", after:3, 
     q:"Suppose a friend says, “I want to make an app for people who like cooking.” Explain in two or three sentences what is missing, and give an example of a better sentence.", size:"2–3 sentences", 
     model:"There is no single person, no moment and no obstacle, so you can’t decide what the app should do. A better sentence is: “When I stand in the shop, I need to know which ingredients are missing for tonight’s soup, but the recipe card is at home.” Now we know that the app is a list on a phone, not a video channel.", 
     points:["Says that a specific person is missing", "Says that a moment or an obstacle is missing", "Gives a new sentence with a person, a moment and an obstacle"]}
   ], 
   apply:{intro:"Find the person and the problem for your own app.", 
    tasks:[
     {t:"Write your problem sentence", 
      how:[
       "Choose a person. It can be you.",
       "Ask, or remember: what happened the last time this went wrong? Write two sentences about it.",
       "Write one problem sentence: When…, … needs to…, but….",
       "Go through the three questions in the diagram. If one answer is no, choose another idea or a ready-made one."
      ], write:"When …, … needs to …, but …. Last time, …"}
    ], proof:"One problem sentence with a person, a moment and an obstacle, and a short true story behind it."}, 
   read:[{book:"gdppf", where:"Chapter 2, Section 2.2 “Design Research and Concept Generation”", note:"How designers find out what people need before they make anything."}], 
   sources:[
    {t:"The New York Times, Daniel Victor (January 3, 2022), “Wordle Is a Love Story”", url:"https://www.nytimes.com/2022/01/03/technology/wordle-word-game-creator.html"},
    {t:"NPR (January 12, 2022), “Here’s what’s behind the Wordle c-r-a-z-e”", url:"https://www.npr.org/2022/01/12/1071840091/wordle-word-game-tips"},
    {t:"TIME (2022), interview with Josh Wardle", url:"https://time.com/6143715/wordle-sale-josh-wardle-interview"}
   ]},
  {id:"t2u12-l2", title:"Say no: the smallest version that helps", minutes:50, 
   hook:{q:"In 2010, two founders had an app with check-ins, plans, points and photos. They removed almost everything and kept photos, comments and likes. What was the result?", 
    options:["Instagram", "YouTube", "Wikipedia", "Google Maps"], answer:0, 
    reveal:"**Instagram.** The first app was called Burbn. It did many things, and people found it confusing. The makers saw that people did use the photos. In this lesson you do the same with your own idea: you decide what version 1 does, and what it doesn’t do."}, 
   goals:[
    "Write a “does” list and a “doesn’t” list for version 1",
    "Judge each feature by one question: can the person do the job without it?",
    "Write a done sentence that anyone can check",
    "Say no to a good idea in a kind way, and keep it for later"
   ], 
   learn:[
    {h:"The app that did too much", 
     body:[
      {lead:"In 2010, Kevin Systrom and Mike Krieger had an app called Burbn."},
      "People could check in at a place, make plans, earn points and share pictures. It did a lot. According to a 2011 report by CNN, it was also too complicated.",
      "So the two looked at what people really did with it. People shared photos. The founders kept photos, comments and likes, and cut the rest. They gave the small app a new name, Instagram, and published it in October 2010.",
      "Cutting is hard, because each feature was someone’s good idea and someone’s work. It is much easier to cut on paper, before you write the code. That is today’s job."
     ]},
    {h:"Version 1", 
     body:[
      "The smallest version that really helps your person is called **[[app-version-one|version 1]]**. Many teams call it a *minimum viable product*, or MVP. *Viable* means that it can do its job.",
      "Small doesn’t mean broken. A bicycle without a bell is a small version of a bicycle. A bicycle with one wheel is not a version at all.",
      "Why start small?",
      {list:[
        "You finish it. Many first projects stop halfway because they were too big.",
        "You learn sooner. A person can only show you what is wrong when there is something to use.",
        "Each feature costs time twice: once to build, and again every time you change something near it."
       ]}
     ]},
    {h:"One question for each feature", 
     body:[
      "Back to our example app, the lending list for shared tools. Imagine this list of wishes. Ask one question about each wish:",
      {key:"Can I answer “Who has it, and when is it due back?” without this feature?"},
      "If you can’t, the feature is in version 1. If you can, it waits.",
      {table:[
        ["Wish", "Without it?", "Decision"],
        ["Add a tool", "Nothing works", "Version 1"],
        ["Lend a tool: name and date", "Nothing works", "Version 1"],
        ["Return a tool", "The list becomes wrong", "Version 1"],
        ["Overdue tools first", "You must search for them", "Version 1"],
        ["Save the list", "It’s gone tomorrow", "Version 1"],
        ["Open without a connection", "With no signal, you can’t see the list", "Version 1"],
        ["Photos of the tools", "Everyone knows what a ladder looks like", "Later, or never"],
        ["Reminders to borrowers", "You can ask them yourself", "Later, or never"],
        ["Borrowers log in themselves", "One person keeps the list anyway", "No"]
       ]},
      "Three different kinds of “no” are in that table. **Later** means that it is useful, but not first. **Never** means that nobody has the problem. **No** can also mean that it isn’t safe for a first app, like accounts (Lesson 1)."
     ]},
    {h:"Less data is also a feature", 
     body:[
      "Here is a small idea: add phone numbers, so that you can call people.",
      "Ask the question. Can you see who has the ladder without a phone number? Yes. And now think about what could go wrong. If someone finds your phone, they also find a list of names, numbers and habits.",
      "Data that you never collect can’t be lost, stolen or shown to the wrong person. So the tool library remembers a first name and a date, and nothing else."
     ]},
    {h:"The two lists", 
     body:[
      "Write the result as two lists. The second one is as useful as the first. When a new idea comes in week two, you don’t need to discuss it again. You look at the list.",
      {table:[
        ["Our example app does", "Our example app doesn’t"],
        ["Add, lend and return a tool", "Have accounts or passwords"],
        ["Show overdue tools first", "Send reminders"],
        ["Save by itself, and make a backup file", "Share the list between phones"],
        ["Work without a connection", "Store phone numbers or photos"]
       ]},
      {fig:"<svg viewBox=\"0 0 340 330\"><rect class=\"d-panel\" x=\"4\" y=\"4\" width=\"332\" height=\"322\" rx=\"10\" stroke-width=\"1.5\"/><text x=\"170\" y=\"28\" text-anchor=\"middle\">Every idea you had</text><rect class=\"d-gold\" x=\"24\" y=\"42\" width=\"292\" height=\"270\" rx=\"10\" stroke-width=\"2\"/><text x=\"170\" y=\"66\" text-anchor=\"middle\">Later: useful, but not first</text><text class=\"s\" x=\"170\" y=\"86\" text-anchor=\"middle\">remove a tool · sort by date</text><rect class=\"d-sage\" x=\"50\" y=\"104\" width=\"240\" height=\"190\" rx=\"10\" stroke-width=\"2\"/><text x=\"170\" y=\"130\" text-anchor=\"middle\">Version 1</text><text class=\"s\" x=\"170\" y=\"152\" text-anchor=\"middle\">add · lend · return</text><text class=\"s\" x=\"170\" y=\"170\" text-anchor=\"middle\">overdue first · save · offline</text><rect class=\"d-rose\" x=\"76\" y=\"190\" width=\"188\" height=\"84\" rx=\"10\" stroke-width=\"2\"/><text x=\"170\" y=\"214\" text-anchor=\"middle\">The one job</text><text class=\"s\" x=\"170\" y=\"236\" text-anchor=\"middle\">Who has it, and when</text><text class=\"s\" x=\"170\" y=\"254\" text-anchor=\"middle\">is it due back?</text></svg>", 
       alt:"Four boxes inside each other. The outside box: every idea you had. Inside it, Later: useful but not first, such as remove a tool and sort by date. Inside that, Version 1: add, lend, return, overdue first, save, offline. In the center, the one job: who has it, and when is it due back?", cap:"Start from the center. Each box must help the one inside it."}
     ]},
    {h:"What does “done” mean?", 
     body:[
      "“The app is easy to use” can’t be checked. Is it done? Who knows? Write a **done sentence** instead: something that you can watch and answer with yes or no.",
      {ex:"Someone who has never seen the app can lend a tool on a phone without help, and the next day the list still shows who has it.", label:"Example: the done sentence"},
      "There are no feelings in this sentence. You could stand next to the person and check it. You use it again in Lesson 9."
     ]},
    {h:"Your turn 1", 
     body:[
      "Imagine that you want an app for packing. Your sentence is: *When I pack for a trip, I need to see what is still missing.* Here are your wishes. Choose version 1 with at most four features. Then write a done sentence.",
      {list:[
        "Add a thing to the list",
        "Mark a thing as packed",
        "A weather forecast for the city",
        "See the things that aren’t packed first",
        "Share the list with a coworker",
        "Save the list",
        "A photo of the suitcase",
        "Mark everything as “not packed” for the next trip"
       ]}
     ]},
    {h:"Check Your turn 1", 
     body:[
      {table:[["Version 1", "Later", "No"], ["Add a thing · Mark it as packed · Not packed first · Save the list", "Mark everything as “not packed”", "Weather · Sharing · Photo"]]},
      "“Mark everything as not packed” is a hard one. On the second trip it is very useful. But on the first trip you can do it by hand, so it is the best candidate for version 2. If you put it in version 1, you must take something else out.",
      {ex:"On the evening before a trip, I can see in a few seconds which things are missing, and the list is still there in the morning.", label:"Example: a done sentence"}
     ]},
    {h:"Saying no kindly", 
     body:[
      "People who love your idea will bring you more ideas. That is a gift, so say thank you. Then ask about the moment, and write the wish down.",
      {ex:"A friend: Can it show the weather? Then I know if I need the ladder.\nYou: Good thought! When did you last need that?\nA friend: Hmm. Never, really. I look out of the window.\nYou: Then I’ll put it on the later list.", label:"Example: a kind no"},
      "When small extra wishes keep getting in, a project never ends. Designers call this [[scope-creep|scope creep]]. A visible “later” list is the best protection, because nobody feels ignored."
     ]},
    {h:"Now your own app", 
     body:[
      "Write the two lists for your app. The first has at most five lines. For the ready-made ideas, the center could be:",
      {table:[
        ["Idea", "The one job", "A good “no” for version 1"],
        ["Habit tracker", "Did I do it today?", "Charts and prizes"],
        ["Packing list", "What is still missing?", "Weather"],
        ["Study timer", "How many minutes this week?", "A clock that runs"],
        ["Recipe box", "Where is that recipe?", "Photos and nutrition"]
       ]},
      "**Done looks like this:** a “does” list with at most five lines, a “doesn’t” list with at least three, and one done sentence that another person could check."
     ]},
    {h:"Where you’ll see this", 
     body:[
      {list:[
        "**On software pages:** a public “roadmap” is a later list. “Not planned” is a kind no.",
        "**In your phone:** look at an app that you like. Can you say its one job in five words?",
        "**At work:** “out of scope” in a contract means “this isn’t in the price”. It protects both sides."
       ]}
     ]},
    {h:"Common mistakes", 
     body:[
      {table:[
        ["Mistake", "Better"],
        ["Version 1 with ten features, each half finished", "Four features that work completely"],
        ["A “doesn’t” list that is empty", "Write down at least three real temptations"],
        ["Cutting the part that saves the data", "A list that is gone tomorrow doesn’t help"],
        ["“It’s only one small field”", "Each field must be explained, checked and saved"]
       ]}
     ]},
    {h:"Key terms", body:[{terms:["app-version-one", "app-done-sentence", "scope-creep"]}]}
   ], 
   try:[
    {id:"t2u12-l2-x1", type:"mcq", after:1, q:"Which is the best version 1 of a recipe box, if you need to find one recipe quickly?", 
     options:[
      {t:"Add a recipe, see the titles of all recipes, and open one of them", ok:true, why:"This version looks plain, but you can already do the whole job with it from start to finish."},
      {t:"A beautiful start page with photos, and recipes that come next month", why:"The page looks finished, but you can’t find a recipe with it. It’s like a bicycle with only one wheel, which you can’t ride yet."},
      {t:"Recipes, a shopping list, a meal plan and nutrition facts for the family", why:"You’d be building four apps at once, and you’d wait a long time before you could use the first one."},
      {t:"A survey that asks your friends which recipes they would like to see", why:"You may learn something from a survey, but it doesn’t help you find the soup recipe."}
     ]},
    {id:"t2u12-l2-x2", type:"sort", after:2, q:"A habit tracker has one job: “Did I do my stretches today?” Is each feature version 1, or not?", 
     buckets:["Version 1", "Not now"], 
     items:[
      {t:"A button that says “Done today”", b:0, why:"You need this button to tell the app that you did your stretches. Without it, there’s nothing to show."},
      {t:"A chart of the last twelve months", b:1, why:"A chart gets interesting after a year. You can see if you did your stretches today without it."},
      {t:"The habit’s name on the screen", b:0, why:"You need the name to know what the button is about."},
      {t:"Still showing “done” when you open the app again in the evening", b:0, why:"If the app forgets what you tapped in the morning, it gives you the wrong answer in the evening."},
      {t:"A list of your friends’ habits", b:1, why:"You’d need accounts and other people’s data for this, and it doesn’t tell you if you did your stretches."},
      {t:"Ten color themes", b:1, why:"One design that’s easy to read is enough for this job."}
     ]},
    {id:"t2u12-l2-x3", type:"mcq", after:3, q:"An app keeps a list of who has borrowed your tools. Why is it better not to store their phone numbers?", 
     options:[
      {t:"Text like a phone number can’t be saved by an app in a browser", why:"An app can save a phone number like any other text, so there must be another reason."},
      {t:"Phone numbers would make the app too slow on most older phones", why:"Phone numbers are tiny, so they wouldn’t slow the app down."},
      {t:"You don’t need them, and other people could see them", ok:true, why:"The app does its job without phone numbers. If you don’t collect them, nobody can steal or see them."},
      {t:"It is against the law in every country to write down a phone number", why:"You’re allowed to write down a phone number. But many countries have rules about personal data, so collect only what you need."}
     ]},
    {id:"t2u12-l2-x4", type:"match", after:5, q:"A “done” sentence says when an app is finished. Match each weak one with a version that someone could check.", 
     pairs:[
      ["It’s easy to use", "A first-time user adds a run without asking for help", "You can watch someone try this and then say yes or no."],
      ["It’s fast", "The list is on the screen before you can count to two", "Counting to two gives you a clear limit that you can test."],
      ["It saves things", "After the phone restarts, all runs are still there", "You can restart the phone and check whether the runs are still there."],
      ["It’s for everyone", "It can be used with only a keyboard", "You can put the mouse away and try this yourself. It checks the app for one group of users."]
     ]},
    {id:"t2u12-l2-x5", type:"spot", after:4, 
     q:"This is a “does” list for version 1 of a study log. Its job: “How many minutes did I study this week?” Tap what should move to the later list.", ask:"should wait", 
     parts:[
      {t:"Type a subject and the minutes", flag:false, why:"Without the subjects and minutes, the app has nothing to add up."},
      " · ",
      {t:"Compare your week with other students", flag:true, why:"You’d need a server and other people’s data for this, and it doesn’t tell you how many minutes you studied."},
      " · ",
      {t:"Show this week’s total", flag:false, why:"The total for this week is the one thing that you want to know from the app."},
      " · ",
      {t:"Play music while you study", flag:true, why:"Music is nice, but you can already play it on your phone without this app."},
      " · ",
      {t:"Save the list on this device", flag:false, why:"The app can only show a total for the week if it still has the data from every day."}
     ]},
    {id:"t2u12-l2-x6", type:"explain", after:8, 
     q:"Suppose a friend likes your packing list and asks, “Can you add a chat, so that we can talk while we pack?” Write a kind answer of two or three sentences.", size:"2–3 sentences", 
     model:"Thanks, I like that you’d use it with a friend! For now the app does one thing: it shows what is still missing. I’ll put the chat on my later list. When did you last want to talk to someone while you were packing?", 
     points:[
      "Thanks the person or takes the idea seriously",
      "Says what the app is for, or says clearly that it isn’t in version 1",
      "Writes it down for later, or asks about a real moment"
     ]}
   ], 
   apply:{intro:"Make the smallest useful version of your own app, on paper.", 
    tasks:[
     {t:"Write your two lists", 
      how:[
       "Write down every feature you can think of. Don’t judge yet.",
       "For each one, ask: can my person do the job without it?",
       "Keep at most five features for version 1. Move the others to later or never.",
       "Write one done sentence that another person could check."
      ], write:"Does: …\nDoesn’t: …\nDone when: …"}
    ], proof:"At most five features in version 1, at least three things that it doesn’t do, and one done sentence."}, 
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"The part on defining the problem fits this lesson."}], 
   sources:[
    {t:"CNN Money (September 13, 2011), “The startup that died so Instagram could live”", url:"https://money.cnn.com/2011/09/13/technology/startups/instagram_burbn/index.htm"},
    {t:"TechCrunch (September 20, 2010), on Burbn becoming Instagram", url:"https://techcrunch.com/2010/09/20/instagram/"}
   ]},
  {id:"t2u12-l3", title:"Sketch the screens and the path between them", minutes:70, 
   hook:{q:"In the 1990s, before the first PalmPilot existed, its inventor carried a pretend one in a shirt pocket. What was it made of?", 
    options:["Two phones taped together", "A block of wood", "A paper notebook with a battery", "Glass and steel"], answer:1, 
    reveal:"**A block of wood.** Jeff Hawkins took it out in meetings and tapped on it, as if the calendar were really there. It cost almost nothing, and it showed what people need a pocket computer for. Today you make your own “block of wood”: a sketch. Then you turn it into a real page."}, 
   goals:[
    "Draw a screen as simple boxes, with real words in them",
    "Follow the path of one job, step by step, and count the steps",
    "Plan for the empty list and for things that go wrong",
    "Turn the sketch into a real HTML page with its own CSS file"
   ], 
   learn:[
    {h:"A computer made of wood", 
     body:[
      {lead:"Would you carry a piece of wood in your pocket and call it a computer?"},
      "Jeff Hawkins did. The block had the size of the computer that Hawkins wanted to build. According to the Computer History Museum, he carried it in his pocket and pretended to use it. When someone wanted a meeting, he took out the block and “checked” his calendar.",
      "So he could feel if the size was right, and see which jobs come up in a normal day. The real device went on sale in 1996.",
      "A sketch does the same for you. You can change it in ten seconds, and nobody is sad when you throw it away."
     ]},
    {h:"Boxes with real words", 
     body:[
      "Take a pencil and paper. Draw a tall phone screen. Don’t draw colors or icons. Draw boxes, and write the **real words** in them: “Borrower’s name”, not “text here”. Words show problems early.",
      {fig:"<svg viewBox=\"0 0 340 430\"><rect class=\"d-panel\" x=\"40\" y=\"6\" width=\"260\" height=\"418\" rx=\"18\" stroke-width=\"2\"/><text x=\"58\" y=\"34\">Tool library</text><rect class=\"d-lup\" x=\"54\" y=\"46\" width=\"232\" height=\"82\" rx=\"8\" stroke-width=\"2\"/><text x=\"64\" y=\"66\">Add a tool</text><text class=\"s\" x=\"64\" y=\"84\">Tool name</text><rect class=\"d-panel\" x=\"132\" y=\"72\" width=\"144\" height=\"18\" rx=\"3\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"64\" y=\"98\" width=\"92\" height=\"22\" rx=\"5\" stroke-width=\"1.5\"/><text class=\"s\" x=\"110\" y=\"113\" text-anchor=\"middle\">Add tool</text><rect class=\"d-lup\" x=\"54\" y=\"138\" width=\"232\" height=\"126\" rx=\"8\" stroke-width=\"2\"/><text x=\"64\" y=\"158\">Lend a tool</text><text class=\"s\" x=\"64\" y=\"178\">Tool to lend</text><rect class=\"d-panel\" x=\"152\" y=\"165\" width=\"124\" height=\"18\" rx=\"3\" stroke-width=\"1.5\"/><text class=\"s\" x=\"64\" y=\"200\">Borrower</text><rect class=\"d-panel\" x=\"152\" y=\"187\" width=\"124\" height=\"18\" rx=\"3\" stroke-width=\"1.5\"/><text class=\"s\" x=\"64\" y=\"222\">Due back</text><rect class=\"d-panel\" x=\"152\" y=\"209\" width=\"124\" height=\"18\" rx=\"3\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"64\" y=\"234\" width=\"92\" height=\"22\" rx=\"5\" stroke-width=\"1.5\"/><text class=\"s\" x=\"110\" y=\"249\" text-anchor=\"middle\">Lend tool</text><rect class=\"d-lup\" x=\"54\" y=\"274\" width=\"232\" height=\"140\" rx=\"8\" stroke-width=\"2\"/><text x=\"64\" y=\"294\">All tools</text><rect class=\"d-rose\" x=\"64\" y=\"302\" width=\"212\" height=\"58\" rx=\"5\" stroke-width=\"1.5\"/><text class=\"s\" x=\"72\" y=\"318\">Ladder · Overdue: Aoi has it</text><rect class=\"d-sage\" x=\"72\" y=\"328\" width=\"108\" height=\"24\" rx=\"5\" stroke-width=\"1.5\"/><text class=\"s\" x=\"126\" y=\"344\" text-anchor=\"middle\">Return Ladder</text><rect class=\"d-panel\" x=\"64\" y=\"368\" width=\"212\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text class=\"s\" x=\"72\" y=\"389\">Drill · On the shelf</text></svg>", 
       alt:"A sketch of one phone screen. Title: Tool library. First box, Add a tool: a field for the tool name and the button Add tool. Second box, Lend a tool: fields for the tool, the borrower and the due date, and the button Lend tool. Third box, All tools: Ladder, overdue, Aoi has it, with a button Return Ladder; and Drill, on the shelf.", cap:"Our example app: one screen, three boxes, one box for each job."},
      "The names in this app are sample data.",
      "Why only one screen? The app has three small jobs. A menu would add a tap to every job. If your app needs a second screen, draw it too, and draw an arrow from the button that opens it."
     ]},
    {h:"The path of one job", 
     body:[
      "Now walk through the sketch with a finger. A **[[app-screen-path|path]]** is everything a person does, from the reason to the result.",
      {ex:"Someone wants the ladder.\n1. Open the app.\n2. Choose “Ladder”.\n3. Type the borrower’s name.\n4. Choose the day it is due back.\n5. Tap “Lend tool”.\n6. See the ladder in the list, with the name and the date.", label:"Example: the path for lending", mono:true},
      "Look at step 6. Beginners often forget it. The path ends when the person **sees** that it worked, not when the button is tapped.",
      "Do this for each job in version 1. If a path has more than about seven steps, ask which step the app could do for the person."
     ]},
    {h:"The screens people forget", 
     body:[
      "Most sketches show a perfect day: five tools and neat names. Real life has more [[app-screen-state|states]] than that. Draw a small box for each one.",
      {table:[
        ["State", "What you see"],
        ["Empty: the first time", "“No tools yet. Add your first one above.”"],
        ["Normal", "Each tool, and who has it"],
        ["Late", "The tool is first, in red, and with the word “Overdue”"],
        ["A problem", "A message that says what to do"]
       ]},
      "The first one is called the [[empty-state|empty state]], and it’s the first thing that every new user sees. A blank page looks broken. One friendly sentence fixes that.",
      "And why red *and* a word? Some people can’t see the difference between red and green. Never use color alone."
     ]},
    {h:"Your turn 1", 
     body:[
      "Imagine a packing list with four features: add a thing, mark it as packed, show missing things first, and save. On paper:",
      {ol:[
        "Draw one phone screen with boxes and real words.",
        "Write the path for “mark the charger as packed”.",
        "Write the words for the empty state, and for the state “everything is packed”."
       ]}
     ]},
    {h:"Check Your turn 1", 
     body:[
      {ex:"Packing list\n[ Thing to pack ________ ] [Add]\n2 things are missing\n  Charger          [Packed]\n  Rain jacket      [Packed]\n  Passport ✓       [Not packed]", label:"Example: one possible sketch", mono:true},
      "The path has three steps: open the app, tap **Packed** next to “Charger”, and see it move down with a check mark.",
      "Empty state: “Nothing here yet. What do you need first?” All packed: “Everything is packed. Have a good trip!” The second one is easy to forget, and it is the moment that everyone who packs is waiting for."
     ]},
    {h:"A home for your files", 
     body:[
      "The sketch is ready, so now you make the page. Your files need one place. We use a repository on GitHub, as in {{github-pages|Unit 5}}.",
      {ol:[
        "On github.com, make a new **public** repository with the name `tool-library`. Turn on **Add README**.",
        "For each file in this unit: **Add file → Create new file**, type the name, paste or type the code, and **Commit changes…** with a short message."
       ]},
      "How do you try things quickly? Use the **Blank page** in the Web Lab. It has a tab for HTML, a tab for CSS and a tab for JavaScript. When something works in the Lab, save it in the repository.",
      {table:[
        ["Place", "Use it for"],
        ["Web Lab, Blank page", "Quick tries. You see the result while you type"],
        ["GitHub repository", "The real files. Every commit is a safe copy"]
       ]},
      {tip:"On a computer, you can also keep the files in a folder and open `index.html` with a double-click. It works until Lesson 8."}
     ]},
    {h:"The page: the top", 
     body:[
      "Make the file `index.html`. The first part has nothing on it that people can see.",
      {code:"<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Tool library</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n  <script src=\"rules.js\" defer><\/script>\n  <script src=\"app.js\" defer><\/script>\n</head>\n<body>", lang:"html", label:"index.html, part 1"},
      {list:[
        "You know the first lines from Unit 2.",
        "There are **two** script files. `rules.js` will hold the rules, such as “when is a tool late?”. `app.js` will work with the page. Lesson 4 explains why we keep them apart.",
        "`defer` means: run the script after the whole page has been read. Scripts with `defer` run in the order that you write them, so `rules.js` comes first."
       ]}
     ]},
    {h:"The page: two forms", 
     body:[
      "Each job from the sketch is a `<section>`, and the first two are forms.",
      {code:"  <header>\n    <h1>Tool library</h1>\n    <p>Who has which tool, and when it’s due back.</p>\n  </header>\n  <main>\n    <section>\n      <h2>Add a tool</h2>\n      <form id=\"add-form\">\n        <label for=\"tool-name\">Tool name</label>\n        <input id=\"tool-name\" type=\"text\" maxlength=\"60\" autocomplete=\"off\" required>\n        <button type=\"submit\">Add tool</button>\n      </form>\n    </section>", lang:"html", label:"index.html, part 2", weblab:"wl-scratch"},
      {list:[
        "Every field has a `<label>`. Its `for` is the same as the field’s `id`.",
        "`maxlength=\"60\"` stops typing after 60 letters, so one long name can’t break the page.",
        "`autocomplete=\"off\"` tells the browser not to suggest old entries.",
        "`required` means that the form can’t be sent while the field is empty."
       ]},
      {code:"    <section>\n      <h2>Lend a tool</h2>\n      <form id=\"lend-form\">\n        <label for=\"tool-choice\">Tool to lend</label>\n        <select id=\"tool-choice\" required></select>\n        <label for=\"borrower\">Borrower’s name</label>\n        <input id=\"borrower\" type=\"text\" maxlength=\"60\" autocomplete=\"off\" required>\n        <label for=\"due\">Due back</label>\n        <input id=\"due\" type=\"date\" max=\"9999-12-31\" required>\n        <button type=\"submit\">Lend tool</button>\n      </form>\n    </section>", lang:"html", label:"index.html, part 3"},
      {list:[
        "`<select>` is a drop-down list. It is empty now. JavaScript will fill it with the tools that are on the shelf.",
        "`type=\"date\"` shows a calendar. So nobody has to guess if 3/8 is in March or in August.",
        "`max=\"9999-12-31\"` stops years with more than four digits."
       ]}
     ]},
    {h:"The page: the list", 
     body:[
      {code:"    <section class=\"wide\">\n      <h2>All tools</h2>\n      <p id=\"summary\"></p>\n      <ul id=\"tool-list\"></ul>\n    </section>\n  </main>", lang:"html", label:"index.html, part 4"},
      "The paragraph `summary` will show the number of tools, or the empty state. The list `tool-list` is empty, because JavaScript will build it. The class `wide` has a job in Lesson 8.",
      {code:"</body>\n</html>", lang:"html", label:"index.html, part 5"},
      "Put the five parts under each other in one file, and commit it with the message `Add the page`."
     ]},
    {h:"The look", 
     body:[
      "Now make the file `style.css`. It has four parts. The first part names the colors and sets up the page.",
      {code:":root {\n  --ink: #1f2a24;\n  --soft: #4d5a52;\n  --paper: #f6f3ea;\n  --card: #ffffff;\n  --green: #1f5c43;\n  --line: #7a857e;\n  --late: #9a2a14;\n}\n\n*, *::before, *::after {\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0 auto;\n  max-width: 48rem;\n  padding: 1rem;\n  background-color: var(--paper);\n  color: var(--ink);\n  font-family: system-ui, sans-serif;\n  line-height: 1.5;\n}", lang:"css", label:"style.css, part 1", weblab:"wl-scratch"},
      "These are custom properties from Unit 3: a color has one name, and you can change it in one place. The dark text on the light background has strong contrast, so it is easy to read outside.",
      {code:"h1, h2, h3, p {\n  margin: 0;\n  overflow-wrap: anywhere;\n}\n\nheader p, #summary {\n  color: var(--soft);\n}\n\nsection {\n  margin-top: 1rem;\n  padding: 1rem;\n  background-color: var(--card);\n  border-radius: 0.75rem;\n}", lang:"css", label:"style.css, part 2"},
      "`overflow-wrap: anywhere` breaks a very long word instead of pushing the page wider than the phone.",
      {code:"label {\n  display: block;\n  margin-top: 0.75rem;\n  font-weight: bold;\n}\n\ninput, select, button {\n  width: 100%;\n  padding: 0.6rem;\n  border: 1px solid var(--line);\n  border-radius: 0.5rem;\n  background-color: var(--card);\n  color: var(--ink);\n  font: inherit;\n}\n\nbutton {\n  margin-top: 0.75rem;\n  border-color: var(--green);\n  background-color: var(--green);\n  color: var(--card);\n  font-weight: bold;\n  overflow-wrap: anywhere;\n}\n\n:focus-visible {\n  outline: 3px solid var(--late);\n  outline-offset: 2px;\n}", lang:"css", label:"style.css, part 3"},
      {list:[
        "`font: inherit` gives fields and buttons the same font as the page. Browsers don’t do that by themselves.",
        "`:focus-visible` draws a thick line around the button or field that a keyboard user has reached. Never remove it without a replacement."
       ]},
      {code:"ul {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\nli {\n  margin-top: 0.75rem;\n  padding: 0.75rem;\n  border: 1px solid var(--line);\n  border-left: 6px solid var(--green);\n  border-radius: 0.5rem;\n}\n\n.overdue {\n  border-left-color: var(--late);\n}\n\n.overdue p {\n  color: var(--late);\n  font-weight: bold;\n}", lang:"css", label:"style.css, part 4"},
      "Each tool gets a thick green edge on the left. The class `overdue` changes the edge and the text to red. Commit this file too."
     ]},
    {h:"Your turn 2: see it", 
     body:[
      {h:"Your turn 2"},
      {ol:[
        "Open the **Blank page** in the Web Lab and tap **Start again**.",
        "**HTML** tab: delete everything and put in parts 2, 3 and 4. The Lab adds the top and the end of the page by itself.",
        "**CSS** tab: delete everything and put in the four parts of `style.css`.",
        "**JavaScript** tab: delete everything."
       ]},
      "You see your sketch as a real page: three white boxes on a light background. The list is empty. To see how tools will look, put these lines between `<ul id=\"tool-list\">` and `</ul>`, only in the Lab:",
      {code:"<li class=\"overdue\">\n  <h3>Ladder</h3>\n  <p>Overdue: Aoi has it. It was due Dec 20, 2026.</p>\n  <button type=\"button\">Return Ladder</button>\n</li>\n<li>\n  <h3>Drill</h3>\n  <p>On the shelf</p>\n</li>", lang:"html", label:"Only for a moment, in the Lab"},
      "Two boxes appear: Ladder with red text and a button, and Drill with a green edge. Compare them with the sketch. Then delete these lines again. The app will write them for you in Lesson 5."
     ]},
    {h:"Now your own app", 
     body:[
      "Sketch your own app: one phone screen, the path of its main job, and the words for the empty state. Then make a second repository, for example `packing-list`, and write its `index.html`. Copy the tool library’s page and change it:",
      {table:[
        ["Idea", "The first form", "The list shows"],
        ["Habit tracker", "Habit name", "Each habit, and “Done today” or “Not yet”"],
        ["Packing list", "Thing to pack", "Missing things first"],
        ["Study timer", "Subject, date, minutes", "Each session, and the total this week"],
        ["Recipe box", "Title, ingredients, steps", "Each title, then the recipe"]
       ]},
      "Delete the second form if you don’t need it. You can keep `style.css` as it is, or change the colors at the top.",
      "**Done looks like this:** a sketch with real words, one path that ends with something to see, and a page in your own repository that looks like the sketch. The buttons don’t work yet."
     ]},
    {h:"Where you’ll see this", 
     body:[
      {list:[
        "**In offices:** teams draw on a whiteboard, take a photo, and build from the photo.",
        "**In apps:** look at an empty inbox or an empty shopping cart. Someone wrote those words.",
        "**In forms on paper:** the same rules help there. Real words, one job in each box."
       ]}
     ]},
    {h:"Common mistakes", 
     body:[
      {table:[
        ["Mistake", "Better"],
        ["Choosing colors before the words are right", "Pencil first, color last"],
        ["A path that ends with “taps the button”", "End with what the person sees"],
        ["Only the perfect day in the sketch", "Draw empty, late and wrong too"],
        ["A label only as gray text inside the field", "A real `<label>` above the field"]
       ]}
     ]},
    {h:"Key terms", body:[{terms:["app-screen-path", "app-screen-state", "empty-state", "paper-prototype"]}]}
   ], 
   try:[
    {id:"t2u12-l3-x1", type:"mcq", after:1, q:"You sketch an app for bird notes. In each field you write “text”. What should you do next?", 
     options:[
      {t:"Choose the colors, because they show where the fields are", why:"Colors don’t show if the fields make sense. You can choose them at the end."},
      {t:"Write the HTML, because the words are easy to change later on", why:"Words in HTML are easy to change, but a sketch is even easier. You may still find that a field is missing."},
      {t:"Write the real words in the fields, such as “Bird” and “Place”", ok:true, why:"When you write the real words, you see at once if something is missing or unclear."},
      {t:"Draw the whole sketch again on a computer, so that it looks more serious", why:"A neater sketch has the same problem. Nobody can tell what the fields are for."}
     ]},
    {id:"t2u12-l3-x2", type:"order", after:2, q:"How does returning a late tool work with a tool library app? Put the steps in order.", 
     items:[
      {t:"Someone brings the ladder back", why:"The path starts with something that happens in real life."},
      {t:"You open the app", why:"Now that the ladder is back, you need the app to write it down."},
      {t:"You find “Ladder” at the top, because it is overdue", why:"The app shows overdue tools first, so you don’t have to search."},
      {t:"You tap “Return Ladder”", why:"You only need this one tap to return the ladder."},
      {t:"You see “On the shelf” next to the ladder", why:"At the end of the path, you can see that it worked."}
     ]},
    {id:"t2u12-l3-x3", type:"match", after:3, q:"Match the state with the best words on the screen of a study log.", 
     pairs:[
      ["Empty", "No sessions yet. What did you study today?", "These words are friendly, and they tell a new user what to do first."],
      ["Normal", "This week: 95 minutes", "The total for the week is what people open a study log for."],
      ["A problem", "Please type the minutes as a number, such as 25", "The message tells the person what to type and gives an example."],
      ["Success", "Saved: Spanish, 25 minutes", "The person can see that the tap worked and what was saved."]
     ]},
    {id:"t2u12-l3-x4", type:"mcq", after:3, q:"In a tool library app, late tools are red **and** have the word “Overdue”. Why both?", 
     options:[
      {t:"Some people can’t see the difference between red and green or other colors", ok:true, why:"Everyone can read the word, and people who use a screen reader can hear it."},
      {t:"The browser can only show red when a word stands next to it", why:"CSS can color anything, with or without a word next to it. Think about the people who use the app."},
      {t:"Two signals are more beautiful than one on a small phone screen", why:"Beauty isn’t the reason. Some people would miss the first signal if it were the only one."},
      {t:"The word is only for the sketch, and it is removed in the real app later", why:"The word stays in the real app. Never use color alone for something important."}
     ]},
    {id:"t2u12-l3-x5", type:"spot", after:8, q:"Someone wrote this field for a packing list. Tap the part that breaks the label.", ask:"is wrong", mono:true, 
     parts:[
      {t:"<label for=\"thing\">", flag:false, why:"This label belongs to an element with the id “thing”."},
      {t:"Thing to pack", flag:false, why:"The words “Thing to pack” are clear, so everyone knows what to type."},
      "</label>\n<input ",
      {t:"id=\"item\"", flag:true, 
       why:"The label looks for “thing”, but this field is called “item”. If you tap the label, nothing happens, and a screen reader doesn’t say the name of the field."},
      " ",
      {t:"type=\"text\"", flag:false, why:"A text field is the right choice for the name of a thing."},
      " ",
      {t:"maxlength=\"60\"", flag:false, why:"People can type up to 60 characters here, and that’s fine."},
      ">"
     ]},
    {id:"t2u12-l3-x6", type:"code", after:8, q:"Type the line for a date field with the id `start`. It must not stay empty.", lang:"html", code:"<input id=\"start\" type=\"date\" required>", why:"The browser shows a calendar for `type=\"date\"`, and `required` stops the form while the field is empty.", 
     wrongs:[{v:"<input id=\"start\" type=\"text\" required>", why:"With `type=\"text\"`, people can type anything, such as “next week”. You need the type `date` here."}]}
   ], 
   apply:{intro:"Bring your own app from paper to a page.", 
    tasks:[
     {t:"Sketch, path and page", 
      how:[
       "Draw one phone screen with real words.",
       "Write the path of the main job. The last step is what the person sees.",
       "Write the words for the empty state.",
       "Make a repository for your app, with `index.html` and `style.css`. Look at it in the Web Lab."
      ], write:"The path: 1 … 2 … 3 …\nEmpty state: “…”"}
    ], proof:"A sketch, one path that ends with something to see, and two repositories with a page and a stylesheet."}, 
   read:[
    {book:"mdn", where:"Structuring content with HTML → “Forms and buttons in HTML”", note:"All the fields of this lesson, with examples."},
    {book:"mdn", where:"Core learning modules → Accessibility → “HTML: A good basis for accessibility”"}
   ], 
   sources:[
    {t:"Computer History Museum, Revolution exhibition: The PalmPilot", url:"https://www.computerhistory.org/revolution/mobile-computing/18/321"},
    {t:"Computer History Museum: PalmPilot wooden model", url:"https://www.computerhistory.org/revolution/mobile-computing/18/321/1648"},
    {t:"MDN Web Docs: Forms and buttons in HTML", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_forms"}
   ]},
  {id:"t2u12-l4", title:"Data first: what the app must remember", minutes:70, 
   hook:{q:"A tool is due back on December 24. Which of these should the app NOT save?", 
    options:["The tool’s name", "The borrower’s name", "The due date", "The word “overdue”"], answer:3, 
    reveal:"**The word “overdue”.** It is true tomorrow, but not today. If the app saved it, someone would have to change it at midnight. The app has the date, so it can work out the answer each time you look. In this lesson you decide what to save, and you write the rules that work out the rest."}, 
   goals:[
    "Choose the few facts that your app must remember",
    "Describe one item as a JavaScript object, and the whole list as an array of objects",
    "Tell facts that you save from facts that the app can work out",
    "Write and try the rules file, with dates that are always right"
   ], 
   learn:[
    {h:"One page from the notebook", 
     body:[
      {lead:"Before there is an app, a lending list is often on paper. Three lines in a notebook could look like this."},
      {ex:"Ladder – Toby – back Sat.\ndrill, Kaito, 3/8\nThe big saw!! ask Toby", label:"Example: three lines in a notebook", mono:true},
      "The names in this app are sample data.",
      "Which Saturday? Is 3/8 the 8th of March or the 3rd of August? Does Toby have the saw, or does Toby only know where it is? A person can ask. A program can’t.",
      "Before you write the first button, decide exactly what the app remembers, and in which form. This plan is called a **[[app-data-model|data model]]**. If the data is clear, the code is short. If it’s unclear, every function has to guess."
     ]},
    {h:"One tool, three facts", 
     body:[
      "Start from the question of the app: *Who has it, and when is it due back?* For each tool we need three facts. In Unit 4 you met objects, values with named parts. One tool is one object:",
      {code:"{ name: \"Ladder\", borrower: \"Aoi\", due: \"2026-12-24\" }", lang:"js", label:"One tool that somebody has"},
      {code:"{ name: \"Drill\", borrower: \"\", due: \"\" }", lang:"js", label:"One tool on the shelf"},
      {table:[
        ["Part", "What it holds", "On the shelf"],
        ["`name`", "The tool’s name", "Always filled in"],
        ["`borrower`", "The first name of the person", "`\"\"`, empty text"],
        ["`due`", "The day it is due back", "`\"\"`, empty text"]
       ]},
      "The whole library is an array of these objects, one for each tool."
     ]},
    {h:"Don’t save the same fact twice", 
     body:[
      "You may want a fourth part, `lent: true`. It looks useful. But what happens if one day the app has this?",
      {code:"{ name: \"Ladder\", lent: false, borrower: \"Aoi\", due: \"2026-12-24\" }", lang:"js", label:"Two facts that disagree"},
      "Is the ladder on the shelf, or does Aoi have it? Nobody can say. The borrower’s name already tells you: if it is empty, the tool is on the shelf. One fact, in one place, can’t disagree with itself.",
      "The same is true for “overdue”. The app has the due date, and the device has today’s date. So it can **work out** the answer each time.",
      {fig:"<svg viewBox=\"0 0 340 300\"><defs><marker id=\"u12d1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"8\" y=\"8\" width=\"158\" height=\"106\" rx=\"8\" stroke-width=\"2\"/><text x=\"87\" y=\"30\" text-anchor=\"middle\">Saved</text><text class=\"s\" x=\"20\" y=\"54\">name: Ladder</text><text class=\"s\" x=\"20\" y=\"74\">borrower: Aoi</text><text class=\"s\" x=\"20\" y=\"94\">due: 2026-12-24</text><rect class=\"d-gold\" x=\"182\" y=\"8\" width=\"150\" height=\"106\" rx=\"8\" stroke-width=\"2\"/><text x=\"257\" y=\"30\" text-anchor=\"middle\">From the device</text><text class=\"s\" x=\"257\" y=\"60\" text-anchor=\"middle\">today:</text><text class=\"s\" x=\"257\" y=\"80\" text-anchor=\"middle\">2026-12-25</text><path class=\"d-ink\" d=\"M87 116L140 146\" stroke-width=\"2\" marker-end=\"url(#u12d1)\"/><path class=\"d-ink\" d=\"M257 116L204 146\" stroke-width=\"2\" marker-end=\"url(#u12d1)\"/><rect class=\"d-panel\" x=\"70\" y=\"150\" width=\"200\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"170\" text-anchor=\"middle\">Is due before today?</text><text class=\"s\" x=\"170\" y=\"187\" text-anchor=\"middle\">a rule in rules.js</text><path class=\"d-ink\" d=\"M170 198L170 226\" stroke-width=\"2\" marker-end=\"url(#u12d1)\"/><rect class=\"d-rose\" x=\"40\" y=\"230\" width=\"260\" height=\"60\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"254\" text-anchor=\"middle\">Overdue: Aoi has it.</text><text class=\"s\" x=\"170\" y=\"276\" text-anchor=\"middle\">worked out each time, never saved</text></svg>", 
       alt:"Two boxes at the top. Saved: name Ladder, borrower Aoi, due 2026-12-24. From the device: today, 2026-12-25. Both go into a rule in rules.js: is due before today? The result is “Overdue: Aoi has it”, which is worked out each time and never saved.", cap:"Save the facts. Work out the rest."},
      {key:"Save what you can’t work out. Work out what you can."}
     ]},
    {h:"A date that sorts itself", 
     body:[
      "We write dates as year, month, day: `2026-12-24`. A date field gives you exactly this text, in every country. It has two big advantages.",
      {list:[
        "Nobody can mix up the day and the month.",
        "The biggest part comes first. So text in this form is in the right order by itself: `\"2026-12-24\" < \"2026-12-25\"` is `true`."
       ]},
      "For people we write it in another way: Dec 24, 2026. The app saves one form and shows another. A rule changes one into the other."
     ]},
    {h:"Your turn 1", 
     body:[
      "Imagine a study log. It must answer: “How many minutes did I study this week?”",
      {ol:[
        "Which facts do you save for one study session?",
        "Write one session as an object.",
        "Which of these should the app work out, and not save: the subject, the total for this week, the date, the number of sessions?"
       ]}
     ]},
    {h:"Check Your turn 1", 
     body:[
      {code:"{ subject: \"Spanish\", date: \"2026-12-22\", minutes: 25 }", lang:"js", label:"One study session"},
      "The minutes are a number, without quotation marks, because we want to add them. The total for the week and the number of sessions are worked out. If you saved the total, it would be wrong after the next session, or on Monday.",
      "Did you add “teacher” or “room”? Ask the question from Lesson 2: do you need it for the answer?"
     ]},
    {h:"A file only for rules", 
     body:[
      "Now you write the first JavaScript of the app. It goes in `rules.js`. This file never touches the page. It takes data and gives an answer. So you can try each rule alone, before there is any button to tap.",
      "The first rule turns a date into our text form.",
      {code:"// The rules of the tool library. Nothing in this file touches the page.\n// A tool looks like this: { name: \"Ladder\", borrower: \"Aoi\", due: \"2026-12-24\" }\n// On the shelf, borrower and due are both \"\".\n\n// A Date becomes text such as \"2026-12-24\", using the date on this device.\nfunction toDateText(date) {\n  const year = String(date.getFullYear());\n  const month = String(date.getMonth() + 1).padStart(2, \"0\");\n  const day = String(date.getDate()).padStart(2, \"0\");\n  return `${year}-${month}-${day}`;\n}", lang:"js", label:"rules.js, part 1"},
      {list:[
        "A `Date` is an object that holds a day and a time. JavaScript has methods to ask it for its parts.",
        "`getMonth()` counts from **0**. January is 0, and December is 11. So we add 1.",
        "`String(…)` turns the number into text. `padStart(2, \"0\")` puts a zero in front until the text has 2 characters: `\"5\"` becomes `\"05\"`."
       ]},
      "The next two rules go in the other direction.",
      {code:"// \"2026-12-24\" becomes a Date at the start of that day on this device.\nfunction toDate(dateText) {\n  const parts = dateText.split(\"-\");\n  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));\n}\n\nfunction showDate(dateText) {\n  const style = { year: \"numeric\", month: \"short\", day: \"numeric\" };\n  return toDate(dateText).toLocaleDateString(\"en-US\", style);\n}", lang:"js", label:"rules.js, part 2"},
      {list:[
        "`split(\"-\")` cuts the text at each hyphen and gives an array: `[\"2026\", \"12\", \"24\"]`.",
        "`new Date(2026, 11, 24)` makes the date from three numbers. Again, 11 is December.",
        "`toLocaleDateString` writes the date for people. `style` says how: the full year, a short month name, and the day."
       ]},
      {warn:"Don’t write `new Date(\"2026-12-24\")`. JavaScript reads that as midnight in UTC, the world’s standard time. In the Americas, that moment is still December 23, so people there would see the wrong day."}
     ]},
    {h:"Lent? Overdue?", 
     body:[
      "These rules answer yes or no.",
      {code:"function isLent(tool) {\n  return tool.borrower !== \"\";\n}\n\nfunction isOverdue(tool, today) {\n  return isLent(tool) && tool.due < today;\n}", lang:"js", label:"rules.js, part 3"},
      "`&&` means *and*, as in Unit 4. A tool is overdue if someone has it **and** the due date is before today. On December 24 itself, it isn’t overdue. The borrower has the whole day.",
      "Why does `isOverdue` get `today` as a parameter, and not ask the device? Because now you can try it with any day you like. You don’t have to wait for Christmas.",
      "The next rule writes the sentence for the list.",
      {code:"function describe(tool, today) {\n  if (!isLent(tool)) {\n    return \"On the shelf\";\n  }\n  if (isOverdue(tool, today)) {\n    return `Overdue: ${tool.borrower} has it. It was due ${showDate(tool.due)}.`;\n  }\n  return `${tool.borrower} has it. Due back ${showDate(tool.due)}.`;\n}", lang:"js", label:"rules.js, part 4"},
      "`!isLent(tool)` means *not lent*. As soon as one `return` runs, the function stops. So the last line runs only if the tool is lent and not late."
     ]},
    {h:"Late tools first", 
     body:[
      {code:"function overdueFirst(list, today) {\n  const late = list.filter((tool) => isOverdue(tool, today));\n  const others = list.filter((tool) => !isOverdue(tool, today));\n  return late.concat(others);\n}", lang:"js", label:"rules.js, part 5"},
      "**[[app-filter|`filter`]]** is new. It goes through a list and asks a question about each item. Here the question is the small arrow function `(tool) => isOverdue(tool, today)`. When the answer is `true`, the item goes into a new list. The old list doesn’t change.",
      "So `late` gets the overdue tools, and `others` gets the rest. `!` turns the answer around. Then `late.concat(others)` puts the second list behind the first one.",
      "The last rule is the sentence above the list. When there are no tools, it gives the words of the empty state from Lesson 3.",
      {code:"function summary(total) {\n  if (total === 0) {\n    return \"No tools yet. Add your first one above.\";\n  }\n  return `Number of tools: ${total}`;\n}", lang:"js", label:"rules.js, part 6"}
     ]},
    {h:"Your turn 2: try the rules", 
     body:[
      {h:"Your turn 2"},
      "Open the Blank page in the Web Lab. In the **JavaScript** tab, delete everything and put in the six parts of `rules.js`. Under them, add these lines, only in the Lab:",
      {code:"const drill = { name: \"Drill\", borrower: \"\", due: \"\" };\nconst ladder = { name: \"Ladder\", borrower: \"Aoi\", due: \"2026-12-24\" };\nconsole.log(describe(drill, \"2026-12-23\"));\nconsole.log(describe(ladder, \"2026-12-23\"));\nconsole.log(describe(ladder, \"2026-12-24\"));\nconsole.log(describe(ladder, \"2026-12-25\"));\nconsole.log(overdueFirst([drill, ladder], \"2026-12-25\")[0].name);\nconsole.log(toDateText(new Date()));", lang:"js", label:"Only in the Lab: under the rules"},
      "Look at the **Console** under the Preview:",
      {ex:"On the shelf\nAoi has it. Due back Dec 24, 2026.\nAoi has it. Due back Dec 24, 2026.\nOverdue: Aoi has it. It was due Dec 24, 2026.\nLadder", label:"Console output", mono:true},
      "After these five lines you see one more: today’s date, in the form `2026-12-24`. Now change `\"2026-12-25\"` in the line with `describe` to a day in 2027. The ladder is still overdue. Good: the rule doesn’t care which year it is.",
      "If you see an error, read its line number and compare that line with the part above. Then commit `rules.js` to your repository, without the test lines."
     ]},
    {h:"Now your own app", 
     body:[
      "Choose the facts for one item of your app. Then write your own `rules.js`.",
      {table:[
        ["Idea", "One item", "Worked out"],
        ["Habit tracker", "`{ name: \"Stretch\", last: \"2026-12-22\" }`", "Done today? (`last` is today)"],
        ["Packing list", "`{ name: \"Charger\", packed: false }`", "How many are missing"],
        ["Study timer", "`{ subject: \"Spanish\", date: \"2026-12-22\", minutes: 25 }`", "The total this week"],
        ["Recipe box", "`{ title: \"Soup\", items: \"…\", steps: \"…\" }`", "The number of recipes"]
       ]},
      "Copy `toDateText`, `toDate` and `showDate` if your app has dates. They work anywhere. Then write one rule like `describe` for your own item, for example:",
      {code:"function describe(thing) {\n  if (thing.packed) {\n    return \"Packed\";\n  }\n  return \"Still missing\";\n}", lang:"js", label:"A rule for the packing list"},
      "**Done looks like this:** one item as an object, a list of what the app works out, and at least two rules that print the right text in the Console."
     ]},
    {h:"Where you’ll see this", 
     body:[
      {list:[
        "**In shops online:** “Only 2 left” is worked out from a number that changes all day.",
        "**In spreadsheets:** you type the prices, and a formula works out the total. It’s the same idea.",
        "**On forms:** some forms ask for your birth date, not your age. A birth date stays true."
       ]}
     ]},
    {h:"Common mistakes", 
     body:[
      {table:[
        ["Mistake", "Better"],
        ["Saving age, total or “overdue”", "Save the date or the separate numbers, and work out the rest"],
        ["`new Date(2026, 12, 24)` for December", "`new Date(2026, 11, 24)`. Months count from 0"],
        ["Dates as `24/12/2026`", "`2026-12-24`, which sorts in the right order"],
        ["One long text for everything: `\"Ladder, Aoi, Saturday\"`", "An object with named parts"]
       ]}
     ]},
    {h:"Key terms", body:[{terms:["app-data-model", "app-worked-out-value", "app-filter", "object"]}]}
   ], 
   try:[
    {id:"t2u12-l4-x1", type:"sort", after:2, q:"An app for a small lending library of books. Which facts should it save, and which should it work out?", 
     buckets:["Save it", "Work it out"], 
     items:[
      {t:"The title of the book", b:0, why:"The app can’t guess the title, so somebody has to type it."},
      {t:"How many books are lent today", b:1, why:"The app can count the books that have a borrower. This number changes from day to day."},
      {t:"The day a book is due back", b:0, why:"A person chose this day, so the app can’t work it out."},
      {t:"“3 days late”", b:1, why:"The app can compare the due date with today. If you saved “3 days late”, it would be wrong tomorrow."},
      {t:"The first name of the borrower", b:0, why:"The app only knows who has the book if a person types the name."},
      {t:"Whether the book is on the shelf", b:1, why:"A book without a borrower is on the shelf. If you saved this too, the two facts could disagree."}
     ]},
    {id:"t2u12-l4-x2", type:"mcq", after:3, q:"What does `\"2027-01-05\" < \"2026-12-24\"` give, and is that right for the calendar?", 
     options:[
      {t:"`true`, and it is wrong, because 01 is smaller than 12 in the text", why:"JavaScript compares the text from the left, so it reaches the year first. 2027 isn’t smaller than 2026."},
      {t:"`false`, and it is right, because the year comes first in this form", ok:true, why:"January 5, 2027 comes after December 24, 2026. The year is at the start of the text, so JavaScript gets the order right."},
      {t:"An error, because two pieces of text can’t be compared with this sign", why:"You can compare two pieces of text with `<`. JavaScript goes through them character by character."},
      {t:"`false`, but only by luck, because dates must always be numbers", why:"You don’t need luck for this. Dates in the form year-month-day always sort in the order of the calendar."}
     ]},
    {id:"t2u12-l4-x3", type:"number", after:6, q:"You want the date March 9, 2027 with `new Date(2027, ?, 9)`. Which number goes in place of the question mark?", answer:2, tol:0, unit:"", why:"JavaScript counts the months from 0. January is 0, February is 1, and March is 2.", 
     wrongs:[{v:3, why:"In JavaScript, 3 means April, because January is 0."}, {v:4, why:"You added 1, but you need to take 1 away. March is the third month, so its number is 2."}]},
    {id:"t2u12-l4-x4", type:"match", after:6, q:"Match the code with its result.", 
     pairs:[
      ["`String(7).padStart(2, \"0\")`", "`\"07\"`", "`padStart` adds zeros in front until the text has 2 characters."],
      ["`\"2026-12-24\".split(\"-\")`", "`[\"2026\", \"12\", \"24\"]`", "`split` cuts the text at each hyphen, so you get three pieces."],
      ["`[\"a\"].concat([\"b\"])`", "`[\"a\", \"b\"]`", "`concat` puts the second list after the first one."],
      ["`Number(\"12\") - 1`", "`11`", "`Number` turns the text into a number, and then you take 1 away."]
     ]},
    {id:"t2u12-l4-x5", type:"mcq", after:8, 
     q:"`tools` has 5 items. After `const late = tools.filter((tool) => isOverdue(tool, today));`, `late` has 2 items. How many items does `tools` have now?", 
     options:[
      {t:"3, because the two late tools were moved to the new list", why:"The late tools don’t move. They’re in both lists now."},
      {t:"2, because the list keeps only the items that passed the question", why:"The list `late` has only these 2 items, but the question is about `tools`."},
      {t:"5, because `filter` makes a new list and leaves the old one alone", ok:true, why:"`filter` puts the late tools into a new list. The old list still has all its items."},
      {t:"7, because the two late tools were added again at the end of the list", why:"`filter` never adds anything to the old list."}
     ]},
    {id:"t2u12-l4-x6", type:"code", after:8, q:"Type the line that makes a new list, `missing`, with all the things that aren’t packed.", lang:"js", code:"const missing = things.filter((thing) => !thing.packed);", why:"For each thing, the code asks, “Is it not packed?” If the answer is `true`, the thing goes into `missing`.", 
     wrongs:[{v:"const missing = things.filter((thing) => thing.packed);", why:"This line finds the things that **are** packed. Put `!` in front, which means “not”."}]},
    {id:"t2u12-l4-x7", type:"explain", after:7, q:"Explain to a friend why the app doesn’t save the word “overdue”, and how it knows anyway.", size:"2–3 sentences", 
     model:"“Overdue” changes with time: a tool that is fine today is late tomorrow, although nobody touched the app. So a saved word would soon be wrong. The app saves the due date, compares it with today’s date each time it shows the list, and works out the answer.", 
     points:["Says that the answer changes from day to day", "Says that the due date is saved", "Says that the app compares it with today when it shows the list"]}
   ], 
   apply:{intro:"Decide what your own app remembers.", 
    tasks:[
     {t:"Write your data model and two rules", 
      how:[
       "Write one item as an object, with a name for each part.",
       "Write what is empty, `false` or 0 at the start.",
       "List two things that the app works out.",
       "Write two rules in `rules.js`, try them in the Web Lab with `console.log`, and commit the file."
      ], write:"One item: { … }\nWorked out: …"}
    ], 
    proof:"`rules.js` for the tool library with all six parts, and a `rules.js` for your own app with at least two rules that you have tried."}, 
   read:[{book:"ejs", where:"Chapter 4, “Data Structures: Objects and Arrays”"}, {book:"mdn", where:"Dynamic scripting with JavaScript → JavaScript object basics"}], 
   sources:[
    {t:"MDN Web Docs: Date (months from 0, and how date text is read)", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date"},
    {t:"MDN Web Docs: Array.prototype.filter()", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter"},
    {t:"MDN Web Docs: input type=\"date\" (the value is always yyyy-mm-dd)", url:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/date"}
   ]},
  {id:"t2u12-l5", title:"Build one feature from start to finish", minutes:80, 
   hook:{q:"You have three features to build: add, lend and return. You have two hours today. What is the best plan?", 
    options:[
     "Write all the buttons first, then all the rules, then the list",
     "Finish “add” completely, try it, and then start “lend”",
     "Start with the most difficult one",
     "Write everything, and try it at the end"
    ], answer:1, 
    reveal:"**Finish one feature completely.** After one hour you have an app that does one thing, and you know that it works. If you write everything first, a mistake can be anywhere. In this lesson you take one word, “Drill”, all the way from the keyboard to the list."}, 
   goals:[
    "Follow one piece of data from the form to the list",
    "Build page elements with JavaScript, and show typed text safely",
    "Explain the pattern: change the data, then draw everything again",
    "Try a feature before you start the next one"
   ], 
   learn:[
    {h:"Three half buttons, or one whole feature", 
     body:[
      {lead:"Imagine that you write the code for three buttons before you try the first one."},
      "Then you tap a button. Nothing happens. The Console shows an error, and you fix it. Then there is another one. Was the first fix wrong, or was the list never right? You can’t say, because nothing has ever worked.",
      "There is a calmer way. Start with one word: *Drill*. Type it, tap **Add tool**, see it in the list. When that works, build the second feature. It goes faster, because it follows the same way.",
      "This is how you build today. One feature, from the first tap to the last pixel. Then the next one."
     ]},
    {h:"The path of the word “Drill”", 
     body:[
      {fig:"<svg viewBox=\"0 0 340 420\"><defs><marker id=\"u12b1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"60\" y=\"8\" width=\"220\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"30\" text-anchor=\"middle\">1. The form</text><text class=\"s\" x=\"170\" y=\"48\" text-anchor=\"middle\">You type Drill and tap Add tool</text><path class=\"d-ink\" d=\"M170 62L170 86\" stroke-width=\"2\" marker-end=\"url(#u12b1)\"/><rect class=\"d-gold\" x=\"60\" y=\"90\" width=\"220\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"112\" text-anchor=\"middle\">2. addTool</text><text class=\"s\" x=\"170\" y=\"130\" text-anchor=\"middle\">reads the field</text><path class=\"d-ink\" d=\"M170 144L170 168\" stroke-width=\"2\" marker-end=\"url(#u12b1)\"/><rect class=\"d-sage\" x=\"60\" y=\"172\" width=\"220\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"194\" text-anchor=\"middle\">3. tools</text><text class=\"s\" x=\"170\" y=\"212\" text-anchor=\"middle\">the list gets one more object</text><path class=\"d-ink\" d=\"M170 226L170 250\" stroke-width=\"2\" marker-end=\"url(#u12b1)\"/><rect class=\"d-gold\" x=\"60\" y=\"254\" width=\"220\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"276\" text-anchor=\"middle\">4. update</text><text class=\"s\" x=\"170\" y=\"294\" text-anchor=\"middle\">draws everything again</text><path class=\"d-ink\" d=\"M170 308L170 332\" stroke-width=\"2\" marker-end=\"url(#u12b1)\"/><rect class=\"d-lup\" x=\"60\" y=\"336\" width=\"220\" height=\"72\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"358\" text-anchor=\"middle\">5. The page</text><text class=\"s\" x=\"170\" y=\"378\" text-anchor=\"middle\">Drill · On the shelf</text><text class=\"s\" x=\"170\" y=\"396\" text-anchor=\"middle\">built from the list in step 3</text></svg>", 
       alt:"Five steps from top to bottom. 1, the form: you type Drill and tap Add tool. 2, addTool reads the field. 3, tools: the list gets one more object. 4, update draws everything again. 5, the page shows Drill, on the shelf, built from the list in step 3.", cap:"Change the data first. Then draw the page from the data."},
      "The important step is number 3. The button never writes on the page itself. It changes the **data**. Then the app draws the whole list again from the data.",
      "It sounds wasteful to draw everything again for one word. For a small list, you will never notice it. And the page can’t disagree with the data, because it is always built from it."
     ]},
    {h:"Find the parts of the page", 
     body:[
      "Make the file `app.js`. First it finds every part of the page that it needs.",
      {code:"// The page of the tool library: it reads what people type and shows the list.\n// The rules (dates, checks, messages) are in rules.js, which loads first.\n\nconst addForm = document.querySelector(\"#add-form\");\nconst toolName = document.querySelector(\"#tool-name\");\nconst lendForm = document.querySelector(\"#lend-form\");\nconst toolChoice = document.querySelector(\"#tool-choice\");\nconst borrowerName = document.querySelector(\"#borrower\");\nconst dueDate = document.querySelector(\"#due\");\nconst toolList = document.querySelector(\"#tool-list\");\nconst listSummary = document.querySelector(\"#summary\");\n\nlet tools = [];", lang:"js", label:"app.js, part 1"},
      "You know `querySelector` from Unit 4. The last line is the data: an empty list. It is `let` and not `const`, because in Lesson 6 we’ll put a saved list in its place."
     ]},
    {h:"Build one row", 
     body:[
      "The page has no rows yet. This function makes one `<li>` for one tool.",
      {code:"function makeItem(tool, today) {\n  const item = document.createElement(\"li\");\n  const name = document.createElement(\"h3\");\n  const state = document.createElement(\"p\");\n  name.textContent = tool.name;\n  state.textContent = describe(tool, today);\n  item.append(name, state);\n  if (isOverdue(tool, today)) {\n    item.classList.add(\"overdue\");\n  }\n  if (isLent(tool)) {\n    const button = document.createElement(\"button\");\n    button.type = \"button\";\n    button.textContent = `Return ${tool.name}`;\n    button.addEventListener(\"click\", () => returnTool(tool));\n    item.append(button);\n  }\n  return item;\n}", lang:"js", label:"app.js, part 2"},
      {list:[
        "`document.createElement(\"li\")` makes a new element. It exists, but it isn’t on the page yet.",
        "`name.textContent = tool.name` writes the typed text **as text**. If somebody types `<b>Saw</b>`, you see exactly those characters. Unit 4 showed why `innerHTML` would be dangerous here.",
        "`item.append(name, state)` puts the heading and the paragraph inside the `<li>`.",
        "`describe` and `isOverdue` come from `rules.js`. This file asks them and doesn’t know how they work.",
        "If the tool is lent, it also gets a button. `type = \"button\"` means that the button only does what our code says.",
        "`() => returnTool(tool)` is a small function that waits for the click. If you write `returnTool(tool)` without the arrow, it runs at once, before anybody taps."
       ]}
     ]},
    {h:"Draw the list", 
     body:[
      {code:"function showList() {\n  const today = toDateText(new Date());\n  toolList.textContent = \"\";\n  for (const tool of overdueFirst(tools, today)) {\n    toolList.append(makeItem(tool, today));\n  }\n  listSummary.textContent = summary(tools.length);\n}", lang:"js", label:"app.js, part 3"},
      {list:[
        "`new Date()` is this moment. `toDateText` turns it into text such as `2026-12-22`.",
        "`toolList.textContent = \"\"` empties the list on the page. Without this line, you’d see every tool twice after the second tap.",
        "The loop makes one row for each tool, with late tools first."
       ]},
      "The drop-down list shows only the tools on the shelf.",
      {code:"// Fills the drop-down list with the tools that are on the shelf.\nfunction showChoices() {\n  toolChoice.textContent = \"\";\n  toolChoice.append(new Option(\"Choose a tool\", \"\"));\n  for (let i = 0; i < tools.length; i++) {\n    if (!isLent(tools[i])) {\n      toolChoice.append(new Option(tools[i].name, i));\n    }\n  }\n}", lang:"js", label:"app.js, part 4"},
      {list:[
        "`new Option(text, value)` makes one line of a drop-down list. People see the text, and the code gets the value.",
        "The value is `i`, the position of the tool in `tools`. Remember that the first position is 0.",
        "The first option has an empty value. So `required` can see that nobody has chosen yet."
       ]},
      {code:"function update() {\n  showList();\n  showChoices();\n}", lang:"js", label:"app.js, part 5"},
      "Whenever the data changes, we call `update`. One name for “draw everything again”."
     ]},
    {h:"Add a tool", 
     body:[
      {code:"function addTool(event) {\n  event.preventDefault();\n  const name = toolName.value.trim();\n  tools.push({ name: name, borrower: \"\", due: \"\" });\n  addForm.reset();\n  update();\n}", lang:"js", label:"app.js, part 6"},
      {list:[
        "`event.preventDefault()` is new. Normally, a form that is sent loads a new page, and our list would be gone. This line says: don’t do that, I’ll handle it.",
        "`trim()` removes spaces at both ends.",
        "`push` puts the new object at the end of the list. A new tool is on the shelf, so the borrower and the date are empty.",
        "`addForm.reset()` empties the form for the next tool."
       ]},
      "Now connect the form with the function, and draw the page for the first time.",
      {code:"addForm.addEventListener(\"submit\", addTool);\nshowList();\nshowChoices();", lang:"js", label:"app.js, the last lines"},
      "We listen for `\"submit\"` on the form, not for `\"click\"` on the button. A form is also sent when someone presses [[kbd:Enter]]. With `\"submit\"`, you get both."
     ]},
    {h:"Your turn 1: try “add”", 
     body:[
      {h:"Your turn 1"},
      {ol:[
        "On the Blank page, fill the **HTML** tab and the **CSS** tab as in Lesson 3 (HTML parts 2, 3 and 4).",
        "**JavaScript** tab: first all of `rules.js`, and under it all of `app.js`.",
        "The Preview shows: *No tools yet. Add your first one above.*",
        "Type `Drill` and tap **Add tool**. The field is empty again, and the list shows *Drill, On the shelf*.",
        "Add `Ladder` by pressing [[kbd:Enter]].",
        "Open the drop-down list **Tool to lend**. Both tools are there."
       ]},
      "One feature works, from start to finish. In the Lab, the list is empty again after every change in your code, because the page starts again. That’s normal: nothing is saved yet.",
      "If nothing happens, look at the Console. “… is not defined” often means that `rules.js` is missing, or that a name has a typo."
     ]},
    {h:"The same path again: lend and return", 
     body:[
      "Put these two functions between `addTool` and the last lines.",
      {code:"function lendTool(event) {\n  event.preventDefault();\n  const tool = tools[Number(toolChoice.value)];\n  tool.borrower = borrowerName.value.trim();\n  tool.due = dueDate.value;\n  lendForm.reset();\n  update();\n}\n\nfunction returnTool(tool) {\n  tool.borrower = \"\";\n  tool.due = \"\";\n  update();\n}", lang:"js", label:"app.js, part 7: under addTool"},
      {list:[
        "The value of a drop-down list is always text, such as `\"1\"`. `Number(…)` makes a number from it, and `tools[1]` is the second tool.",
        "`tool` is the same object that is in the list. When you change `tool.borrower`, you change the list.",
        "`returnTool` empties both parts. The tool is on the shelf again."
       ]},
      "In the last lines, add one line for the second form, under the first one:",
      {code:"lendForm.addEventListener(\"submit\", lendTool);", lang:"js", label:"app.js, one new line under addForm.addEventListener"}
     ]},
    {h:"Your turn 2: try everything", 
     body:[
      {h:"Your turn 2"},
      "The names in this app are sample data.",
      {ol:[
        "Add `Drill` and `Ladder`.",
        "Lend the ladder to `Aoi`, with a day in the **past**. It moves to the top. It is red, and you read “Overdue”.",
        "Lend the drill to `Toby` with a day next week. It isn’t red.",
        "Look at the drop-down list. It is empty now, except for “Choose a tool”.",
        "Tap **Return Ladder**. It is on the shelf, and you can lend it again.",
        "Type `<b>Saw</b>` as a tool name. You see the letters, and nothing is bold."
       ]},
      "All right? Commit `app.js` to your repository. Then turn on GitHub Pages: **Settings → Pages → Deploy from a branch → main → Save**. When the check mark in **Actions** is green, open `https://your-username.github.io/tool-library/`. This is your **test address**. You don’t need to tell anybody about it yet.",
      {warn:"Use sample names while you are testing. And look at your app after each commit: it may take some minutes until the new version is there."}
     ]},
    {h:"Now your own app", 
     body:[
      "Build one feature of your own app: the first one on its path. Copy `app.js` and change it. For a packing list, the changes are small:",
      {table:[
        ["Tool library", "Packing list"],
        ["`tools`", "`things`, everywhere"],
        ["`{ name: name, borrower: \"\", due: \"\" }`", "`{ name: name, packed: false }`"],
        ["`const today = …`, and `today` in the parentheses", "Delete them. This app has no dates"],
        ["`overdueFirst(tools, today)`", "`things`, or your own rule for “missing first”"],
        ["`if (isOverdue(tool, today))` and its block", "Delete it"],
        ["`if (isLent(tool))` around the button", "No `if`: every row has a button"],
        ["`Return ${tool.name}`", "`Change ${tool.name}`"],
        ["`returnTool(tool)`", "`togglePacked(tool)`"],
        ["`showChoices`, `lendTool` and `returnTool`", "Delete them, and every line that uses them or `lendForm`"]
       ]},
      "Your own `rules.js` needs `describe` from Lesson 4 and a copy of `summary` with your own words. Then add this function to `app.js`:",
      {code:"function togglePacked(thing) {\n  thing.packed = !thing.packed;\n  update();\n}", lang:"js", label:"The packing list: tap to change"},
      "`!` turns `false` into `true`, and `true` into `false`. So one button does both. This is the same pattern as before: change the data, and draw everything again.",
      "**Done looks like this:** you can add an item, see it in the list, and change it with one tap. It works at a test address. It still forgets everything when you reload. We’ll repair that next."
     ]},
    {h:"Where you’ll see this", 
     body:[
      {list:[
        "**In big apps:** many popular tools for building pages, such as React and Vue, use the same idea: change the data, and the page follows.",
        "**On your phone:** pull down a list to refresh it. The app gets the data, and draws the list again.",
        "**At work:** one finished chapter teaches you more than five half chapters."
       ]}
     ]},
    {h:"Common mistakes", 
     body:[
      {table:[
        ["Mistake", "What you see", "Repair"],
        ["No `event.preventDefault()`", "The page blinks, and the tool is gone", "Add it as the first line"],
        ["`addTool()` in `addEventListener`", "An error at the start", "Give the name only: `addTool`"],
        ["`returnTool(tool)` without `() =>`", "An error, or tools that come back by themselves", "`() => returnTool(tool)`"],
        ["No `toolList.textContent = \"\"`", "Every tool appears again and again", "Empty the list before the loop"]
       ]}
     ]},
    {h:"Key terms", body:[{terms:["event", "app-submit-event", "dom", "app-redraw"]}]}
   ], 
   try:[
    {id:"t2u12-l5-x1", type:"order", after:1, q:"In a tool list app, someone taps “Add tool”. Put what the code does in order.", 
     items:[
      {t:"`addTool` reads the text in the field", why:"The code first needs to know what the person typed."},
      {t:"A new object goes into `tools`", why:"The code changes the data first and the page later."},
      {t:"`update` is called", why:"With this one call, the app draws the whole list again."},
      {t:"The old rows are removed from the page", why:"`toolList.textContent = \"\"` empties the list on the page, so there’s room for the new rows."},
      {t:"New rows are built from `tools`", why:"The app always builds the page from the data, so the new tool appears too."}
     ]},
    {id:"t2u12-l5-x2", type:"mcq", after:3, q:"Why does `makeItem` use `textContent` for the tool’s name?", 
     options:[
      {t:"It is the only way in JavaScript to write any words on a page", why:"There are other ways, such as `innerHTML`. That one is risky for text that people type."},
      {t:"It makes the name bold, because the name is inside a heading", why:"The name is bold because of the `<h3>` element. `textContent` doesn’t change how the text looks."},
      {t:"It checks the spelling of the name before the name is shown to other people", why:"`textContent` doesn’t check the spelling. It shows the characters as they are."},
      {t:"It shows typed text as text, even if somebody types something like HTML", ok:true, why:"If somebody types `<b>Saw</b>`, you see those characters on the page. Text that people type can’t become part of the page’s code."}
     ]},
    {id:"t2u12-l5-x3", type:"spot", after:5, q:"This function should add a book to a list. Tap the line that is wrong.", ask:"is wrong", mono:true, 
     parts:[
      "function addBook(event) {\n  ",
      {t:"event.preventDefault();", flag:false, why:"This line is fine. It stops the page from loading again."},
      "\n  ",
      {t:"const title = bookTitle.value.trim();", flag:false, why:"This line reads the field and removes spaces at the start and the end."},
      "\n  ",
      {t:"bookList.textContent = title;", flag:true, 
       why:"This line writes on the page and skips the data, so the next `update` would remove the title. It should be `books.push({ title: title });`."},
      "\n  ",
      {t:"addForm.reset();", flag:false, why:"This line empties the form, so you can type the next book."},
      "\n  ",
      {t:"update();", flag:false, why:"This line draws the whole list again."},
      "\n}"
     ]},
    {id:"t2u12-l5-x4", type:"mcq", after:5, q:"In your tool app, you type “Saw” in the form and press Enter. The page blinks, and the list is empty again. What is missing?", 
     options:[
      {t:"`addForm.reset()`, because the form still has the old text in it", why:"If only this line were missing, “Saw” would stay in the field, and the list would be fine."},
      {t:"`event.preventDefault()`, because the browser has loaded the page again", ok:true, why:"Without this line, the browser sends the form and loads the page again, so the list starts empty."},
      {t:"`required`, because the browser needs to know that the field is important", why:"`required` only stops people from sending an empty field, and you typed “Saw”."},
      {t:"A second button for people who use the Enter key and not the mouse", why:"The Enter key already sends the form. You can tell because the page blinked."}
     ]},
    {id:"t2u12-l5-x5", type:"match", after:7, q:"Match the code with what it does.", 
     pairs:[
      ["`document.createElement(\"p\")`", "Makes a paragraph that isn’t on the page yet", "You can’t see the new paragraph until you add it to the page with `append`."],
      ["`item.append(name)`", "Puts one element inside another", "The element `name` is now inside `item`, so the page shows them together."],
      ["`new Option(\"Saw\", 2)`", "Makes one line for a drop-down list", "People see “Saw” in the list, and the code gets `\"2\"`."],
      ["`addForm.reset()`", "Empties the fields of a form", "After this, the person can type the next entry."]
     ]},
    {id:"t2u12-l5-x6", type:"mcq", after:7, q:"`toolChoice.value` is `\"0\"`. Which tool does `tools[Number(toolChoice.value)]` give?", 
     options:[
      {t:"The first tool in the list `tools`, because positions start at 0", ok:true, why:"Positions in an array start at 0, so 0 means the first tool."},
      {t:"No tool at all, because 0 means that nothing was chosen", why:"When nobody has chosen a tool, the value here is empty text. Position 0 is a real tool."},
      {t:"The last tool in the list, because the list starts again from the end", why:"JavaScript doesn’t count from the end here. The last position is `tools.length - 1`."},
      {t:"The tool that is at the top of the list on the screen", why:"Be careful, because the order can be different. Late tools move up on the screen, but not in `tools`."}
     ]},
    {id:"t2u12-l5-x7", type:"code", after:7, q:"Type the line that connects the lending form with the function `lendTool`.", lang:"js", code:"lendForm.addEventListener(\"submit\", lendTool);", why:"`\"submit\"` works for the button and for the Enter key. You write the function’s name without parentheses.", 
     wrongs:[
      {v:"lendForm.addEventListener(\"submit\", lendTool());", why:"With `()`, the function runs at once. Write only its name."},
      {v:"lendForm.addEventListener(\"click\", lendTool);", why:"`\"click\"` runs the function at every click inside the form, even when someone only taps a field."}
     ]}
   ], 
   apply:{intro:"Make the first feature of your own app work.", 
    tasks:[
     {t:"One feature, start to finish", 
      how:[
       "Draw the path of one word, from the form to the list, in five steps.",
       "Write the code for this one feature. Try it in the Web Lab.",
       "Commit it, turn on GitHub Pages, and try it at your test address on a phone.",
       "Only then start the second feature."
      ], write:"The path in my app: 1 … 2 … 3 … 4 … 5 …"}
    ], proof:"The tool library adds, lends and returns at your test address. Your own app can add an item and change it."}, 
   read:[{book:"mdn", where:"Dynamic scripting with JavaScript → DOM scripting introduction"}, {book:"ejs", where:"Chapter 14, “The Document Object Model”"}], 
   sources:[
    {t:"MDN Web Docs: HTMLFormElement, submit event", url:"https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event"},
    {t:"MDN Web Docs: Event.preventDefault()", url:"https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault"},
    {t:"MDN Web Docs: Document.createElement()", url:"https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement"}
   ]},
  {id:"t2u12-l6", title:"Save it: data that is still there tomorrow", minutes:75, 
   hook:{q:"In February 2022, Wordle moved to the New York Times website. Some players lost something that they cared about. What was it?", 
    options:["Their accounts", "Their money", "Their streaks: how many days in a row they had won", "Their email addresses"], answer:2, 
    reveal:"**Their streaks.** Wordle had no accounts. Each player’s numbers were saved only in that player’s own browser, for that one website address. When the address changed, the numbers had to be carried across, and for some players it went wrong. Today your app starts to save in the same way. You also build the safety net: a backup file."}, 
   goals:[
    "Turn a list into text and back, with JSON",
    "Save and load the list in the browser with `localStorage`",
    "Use `try` and `catch` for things that can fail",
    "Explain when saved data can disappear, and make a backup file"
   ], 
   learn:[
    {h:"The lost streaks", 
     body:[
      {lead:"For a few days in February 2022, some Wordle players were upset."},
      "The New York Times had bought the game, and that month it moved to a new address. Technology sites such as Tom’s Guide and PC Gamer reported that some players had lost their statistics. The newspaper worked on repairs.",
      "Why could that happen? Wordle asked for no name and no password. So there was no list of players on a server. Your streak was saved in one place only: the browser on your own device.",
      "This way of saving has a big advantage. Nobody else has your data. It also has a price: nobody else has your data. Your app will have both."
     ]},
    {h:"A small drawer in the browser", 
     body:[
      "Every browser can keep a little text for each website. It’s called **[[app-localstorage|localStorage]]**. Imagine a cabinet with a drawer for each site. In the drawer there are small boxes. Each box has a name, the **key**, and some text in it, the **value**.",
      {table:[
        ["Code", "What it does"],
        ["`localStorage.setItem(\"color\", \"green\")`", "Puts the text “green” in the box “color”"],
        ["`localStorage.getItem(\"color\")`", "Gives you the text in the box, or `null` if there is no such box"],
        ["`localStorage.removeItem(\"color\")`", "Throws this one box away"]
       ]},
      "The text stays there when you close the page, and when you turn off the phone.",
      "One drawer belongs to one **[[app-origin|origin]]**: the first part of the address, such as `https://your-username.github.io`. All your GitHub Pages projects have the same first part, so they share **one** drawer. Give each app its own key. Otherwise your packing list writes over your tools."
     ]},
    {h:"From a list to text, and back", 
     body:[
      "There is one problem. The drawer holds only text, and our tools are an array of objects. So we need [[json|JSON]], a way to write data as text. You saw it in Unit 9.",
      {table:[["Code", "From", "To"], ["`JSON.stringify(tools)`", "A list", "Text"], ["`JSON.parse(text)`", "Text", "A list"]]},
      {h:"Your turn 1"},
      "On the Blank page, tap **Start again**. In the **JavaScript** tab, delete everything and type this:",
      {code:"const list = [{ name: \"Drill\", borrower: \"\", due: \"\" }];\nconst text = JSON.stringify(list);\nconsole.log(text);\nconsole.log(typeof text);\nconst back = JSON.parse(text);\nconsole.log(back[0].name);", lang:"js", label:"Only in the Lab", weblab:"wl-scratch"},
      {ex:"[{\"name\":\"Drill\",\"borrower\":\"\",\"due\":\"\"}]\nstring\nDrill", label:"Console output", mono:true},
      "`typeof` tells you what kind of value something is. The second line shows that it is text now, a string. The last line shows that `JSON.parse` made a real list again."
     ]},
    {h:"Try, and catch the errors", 
     body:[
      "Saving can fail. The drawer can be full. Some people block storage in their browser settings. Then `setItem` stops with an error, and the rest of the function doesn’t run.",
      "**[[app-try-catch|`try` and `catch`]]** are made for this. JavaScript tries the first block. If something in it stops with an error, it jumps to the second block and goes on from there.",
      {fig:"<svg viewBox=\"0 0 340 290\"><defs><marker id=\"u12s1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"80\" y=\"8\" width=\"180\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"32\" text-anchor=\"middle\">try</text><text class=\"s\" x=\"170\" y=\"50\" text-anchor=\"middle\">put the text in the drawer</text><path class=\"d-ink\" d=\"M120 66L82 104\" stroke-width=\"2\" marker-end=\"url(#u12s1)\"/><path class=\"d-ink\" d=\"M220 66L258 104\" stroke-width=\"2\" marker-end=\"url(#u12s1)\"/><text class=\"s\" x=\"60\" y=\"86\" text-anchor=\"middle\">it worked</text><text class=\"s\" x=\"272\" y=\"86\" text-anchor=\"middle\">an error</text><rect class=\"d-sage\" x=\"8\" y=\"108\" width=\"150\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"83\" y=\"132\" text-anchor=\"middle\">return true</text><text class=\"s\" x=\"83\" y=\"150\" text-anchor=\"middle\">catch doesn’t run</text><rect class=\"d-rose\" x=\"182\" y=\"108\" width=\"150\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"257\" y=\"132\" text-anchor=\"middle\">catch</text><text class=\"s\" x=\"257\" y=\"150\" text-anchor=\"middle\">return false</text><path class=\"d-ink\" d=\"M83 166L83 204\" stroke-width=\"2\" marker-end=\"url(#u12s1)\"/><path class=\"d-ink\" d=\"M257 166L257 204\" stroke-width=\"2\" marker-end=\"url(#u12s1)\"/><rect class=\"d-panel\" x=\"8\" y=\"208\" width=\"150\" height=\"70\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"83\" y=\"238\" text-anchor=\"middle\">“Added Drill.”</text><rect class=\"d-panel\" x=\"182\" y=\"208\" width=\"150\" height=\"70\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"257\" y=\"230\" text-anchor=\"middle\">“Added Drill. But this</text><text class=\"s\" x=\"257\" y=\"246\" text-anchor=\"middle\">browser couldn’t save</text><text class=\"s\" x=\"257\" y=\"262\" text-anchor=\"middle\">the list…”</text></svg>", 
       alt:"The app tries to put the text in the drawer. If it worked, the function returns true, catch doesn’t run, and the person reads “Added Drill.” If there is an error, catch runs and returns false, and the person reads “Added Drill. But this browser couldn’t save the list…”", cap:"The app goes on in both cases, and it tells the truth in both cases."}
     ]},
    {h:"Save and load", 
     body:[
      "Open `app.js`. First, give the box a name. Put this line above `const addForm`:",
      {code:"const KEY = \"tool-library\";", lang:"js", label:"app.js: above const addForm"},
      "Now put three new functions under `let tools = [];`.",
      {code:"function save() {\n  try {\n    localStorage.setItem(KEY, JSON.stringify(tools));\n    return true;\n  } catch (error) {\n    return false;\n  }\n}\n\nfunction load() {\n  try {\n    return JSON.parse(localStorage.getItem(KEY) || \"[]\");\n  } catch (error) {\n    return [];\n  }\n}", lang:"js", label:"app.js: under let tools = [];"},
      {list:[
        "`save` returns `true` if it worked and `false` if it didn’t. So the app knows what to tell people.",
        "`getItem` gives `null` on the first visit. `|| \"[]\"` means: *or, if there is nothing, take the text of an empty list*.",
        "If the text in the drawer is damaged, `JSON.parse` stops with an error, and `load` gives an empty list."
       ]},
      "The third function shows a short message.",
      {code:"// Shows one message, and clears the old ones.\nfunction say(place, text) {\n  for (const message of document.querySelectorAll(\".message\")) {\n    message.textContent = \"\";\n  }\n  document.querySelector(place).textContent = text;\n}", lang:"js", label:"app.js: under the function load"},
      "It goes through all message lines and empties them. Then it writes the new text in one of them. `place` is a selector, such as `\"#add-message\"`. So there is never an old message next to a new one."
     ]},
    {h:"Tell people what happened", 
     body:[
      "The messages need places on the page. In `index.html`, add one line in three places:",
      {code:"      <p id=\"add-message\" class=\"message\" aria-live=\"polite\"></p>", lang:"html", label:"index.html: under the first </form>"},
      {code:"      <p id=\"lend-message\" class=\"message\" aria-live=\"polite\"></p>", lang:"html", label:"index.html: under the second </form>"},
      {code:"      <p id=\"list-message\" class=\"message\" aria-live=\"polite\"></p>", lang:"html", label:"index.html: under <h2>All tools</h2>"},
      "`aria-live=\"polite\"` asks a screen reader to read the text aloud when it changes. In `style.css`, add this at the end:",
      {code:".message {\n  color: var(--green);\n  font-weight: bold;\n}", lang:"css", label:"style.css: at the end"},
      "Now `update` can do its complete job: draw, save, and say what happened. Put this in place of the old `update`:",
      {code:"function update(place, text) {\n  showList();\n  showChoices();\n  if (save()) {\n    say(place, text);\n  } else {\n    say(place, `${text} But this browser couldn’t save the list. Download a backup before you close this page.`);\n  }\n}", lang:"js", label:"app.js: in place of the function update"},
      "`update` needs two things now: the place of the message, and its text. So change the last line of these three functions:",
      {code:"  update(\"#add-message\", `Added ${name}.`);", lang:"js", label:"app.js: in addTool, in place of update();"},
      {code:"  update(\"#lend-message\", `${tool.borrower} now has ${tool.name}.`);", lang:"js", label:"app.js: in lendTool, in place of update();"},
      {code:"  update(\"#list-message\", `${tool.name} is back on the shelf.`);", lang:"js", label:"app.js: in returnTool, in place of update();"}
     ]},
    {h:"A backup file", 
     body:[
      "The list is now saved in one browser on one device. Phones fall into rivers. So people need a copy that they can keep somewhere else. In `index.html`, add a fourth box, above `</main>`:",
      {code:"    <section class=\"wide\">\n      <h2>Backup</h2>\n      <p>Your list is saved only in this browser. A backup file is a copy you can keep somewhere else.</p>\n      <button id=\"download\" type=\"button\">Download a backup</button>\n      <p id=\"backup-message\" class=\"message\" aria-live=\"polite\"></p>\n    </section>", lang:"html", label:"index.html: above </main>"},
      {code:"function downloadBackup() {\n  const file = new Blob([JSON.stringify(tools)], { type: \"application/json\" });\n  const link = document.createElement(\"a\");\n  link.href = URL.createObjectURL(file);\n  link.download = `tool-library-${toDateText(new Date())}.json`;\n  link.click();\n  say(\"#backup-message\", \"Your backup file is on its way to your downloads.\");\n}", lang:"js", label:"app.js: under the function returnTool"},
      {list:[
        "A `Blob` is a file in the memory of the device. It isn’t in your downloads yet.",
        "`URL.createObjectURL(file)` gives this file a short-lived address.",
        "The code makes a link to the address. `link.download` says: don’t open it, save it under this name. The date is part of the name, so you can see which backup is the newest.",
        "`link.click()` taps the link for you."
       ]},
      "Last step: connect the button, and load the saved list at the start. Put these two lines under `lendForm.addEventListener(…)`:",
      {code:"document.querySelector(\"#download\").addEventListener(\"click\", downloadBackup);\ntools = load();", lang:"js", label:"app.js: under lendForm.addEventListener"},
      "The order matters. First load the list, then draw it."
     ]},
    {h:"Your turn 2: reload", 
     body:[
      {h:"Your turn 2"},
      "Commit the three files. Wait for the green check mark, and open your test address.",
      {tip:"Does the page look half old and half new? A browser may reuse a file from GitHub Pages for about ten minutes. Wait, and then reload. This can happen after every commit in this unit."},
      {ol:[
        "Add `Drill`. You read *Added Drill.*",
        "Reload the page. The drill is still there.",
        "Close the browser completely, and open it again. Still there.",
        "Tap **Download a backup**. Find the file in your downloads and open it with a text editor. You can read your list.",
        "Open the same address in a **private tab**. The list is empty, because a private tab has its own drawer."
       ]},
      "You can also try the app on the Blank page. Saving works there, but downloads are blocked in the Lab. To begin again with an empty list, type this line at the top of the JavaScript tab, look at the Preview, and delete the line again:",
      {code:"localStorage.removeItem(\"tool-library\");", lang:"js", label:"Throw away only this app’s box"},
      {warn:"Remove only your own box, by its name. The Web Lab uses the same drawer as this Academy, and your course progress is in there too."}
     ]},
    {h:"When the drawer is emptied", 
     body:[
      "`localStorage` is good for a small app, but it doesn’t guarantee much. The list disappears when:",
      {table:[
        ["What happens", "What helps"],
        ["Someone deletes the browser’s data", "A backup file"],
        ["The list was made in a private tab, and the tab is closed", "Don’t use a private tab for real data"],
        ["The phone is lost or broken", "A backup file in another place"],
        ["You open the app in another browser or on another device", "Nothing goes across by itself. Open the backup there (Lesson 7)"],
        ["The site isn’t used for a while, in Safari", "Open the app regularly, or add it to the home screen (Lesson 8)"]
       ]},
      "About the last line: WebKit, the team behind Safari’s engine, explained in 2020 that Safari deletes such data after seven days of Safari use, if you haven’t tapped or typed anything on that site in this time. Rules like this change, so don’t trust any browser forever.",
      "And one more limit: the text isn’t locked. Anyone who can use this browser can read it. For first names and ladders, that’s acceptable. For passwords or health notes, it isn’t."
     ]},
    {h:"Now your own app", 
     body:[
      "Your app needs the same five parts, with small changes:",
      {ol:[
        "`const KEY` with **its own name**, such as `\"packing-list\"`.",
        "`save`, `load` and `say`. You can copy them. Only the name of the list changes.",
        "Message lines in the HTML.",
        "An `update` that saves and says what happened.",
        "The backup button, with its own file name."
       ]},
      "**Done looks like this:** add something, close the browser, come back, and it’s still there. A backup file is in your downloads, and you can read it."
     ]},
    {h:"Where you’ll see this", 
     body:[
      {list:[
        "**“Remember me on this device”** and dark-mode settings are often saved in the browser, too.",
        "**On a new phone:** some games start at level 1 again. Their data was only on the old device.",
        "**In settings:** “Clear browsing data” also empties these drawers. Now you know what the warning means."
       ]}
     ]},
    {h:"Common mistakes", 
     body:[
      {table:[
        ["Mistake", "What you see", "Repair"],
        ["`setItem(KEY, tools)` without `JSON.stringify`", "The text `[object Object]`", "Turn the list into text first"],
        ["Drawing before loading", "The list is empty until the first tap", "`tools = load();` comes first"],
        ["The same key in two apps", "One app shows the data of the other", "A key with the app’s name"],
        ["No backup, because “it’s saved”", "An empty list one day", "Download one after big changes"]
       ]}
     ]},
    {h:"Key terms", body:[{terms:["app-localstorage", "app-origin", "json", "app-try-catch", "backup"]}]}
   ], 
   try:[
    {id:"t2u12-l6-x1", type:"match", after:4, q:"Match the code with the result.", 
     pairs:[
      ["`JSON.stringify([1, 2])`", "The text `[1,2]`", "`JSON.stringify` turns the list into text."],
      ["`JSON.parse(\"[1,2]\")`", "A list with two numbers", "`JSON.parse` turns the text back into a list."],
      ["`localStorage.getItem(\"nothing-here\")`", "`null`", "Nothing is saved under this key, so you get `null`."],
      ["`null || \"[]\"`", "The text `[]`", "`null` counts as false, so JavaScript gives you the part after `||`."]
     ]},
    {id:"t2u12-l6-x2", type:"mcq", after:1, 
     q:"You have two apps at `your-username.github.io/recipes/` and `your-username.github.io/runs/`. Both use the key `\"list\"` in `localStorage`. What happens?", 
     options:[
      {t:"Nothing bad, because the two apps are in two different folders", why:"The browser’s storage belongs to the whole address `your-username.github.io`, so different folders don’t help."},
      {t:"The browser asks which of the two lists should be shown", why:"The browser doesn’t ask. It writes the new text over the old one."},
      {t:"Each app writes its own list over the list of the other app", ok:true, why:"The two apps share one storage, and with the same key they also share one entry. Use the keys `\"recipes\"` and `\"runs\"`."},
      {t:"GitHub refuses to publish the second app with the same key", why:"GitHub doesn’t check your keys. The lists are saved in the visitor’s browser."}
     ]},
    {id:"t2u12-l6-x3", type:"order", after:4, q:"A tool list app that saved its list last week is opened again. Put the steps in order.", 
     items:[
      {t:"`getItem` reads the saved text in `localStorage`", why:"The app can’t do anything until it has the saved text."},
      {t:"`JSON.parse` turns the text into a list", why:"After this step, the app has an array of objects again."},
      {t:"The list goes into `tools`", why:"The list is now in the variable `tools`, so the rest of the code can use it."},
      {t:"`showList` and `showChoices` draw the page", why:"Both functions draw what is in `tools`, so they have to come last."}
     ]},
    {id:"t2u12-l6-x4", type:"mcq", after:5, q:"A tool app adds a tool to its list and then saves it inside `try` and `catch`. Storage is full. The app checks if saving worked. What does the person see after “Add tool”?", 
     options:[
      {t:"The tool in the list, and a message that it couldn’t be saved", ok:true, why:"`setItem` stops with an error, and `catch` returns `false`. Then the app tells the person that the tool isn’t saved."},
      {t:"A blank page, because an error always stops the whole app", why:"The code handles this error with `catch`, so the app goes on."},
      {t:"“Added Saw.” and nothing else, because the error is hidden from everyone", why:"The person would believe that the tool was saved, and that would be the worst case. The app checks whether saving worked, so it can warn them."},
      {t:"The list without the new tool, because adding is undone after an error", why:"The tool is already in `tools`, and it stays there. Only the saving failed."}
     ]},
    {id:"t2u12-l6-x5", type:"sort", after:8, q:"An app saves a list in `localStorage` in your browser. After each of these, is the list still there?", 
     buckets:["Still there", "Gone or not there"], 
     items:[
      {t:"You restart the phone", b:0, why:"The phone stores the text on the device, so a restart doesn’t delete it."},
      {t:"You open the app in another browser on the same laptop", b:1, why:"Each browser keeps its own storage, so the other one doesn’t know your list."},
      {t:"You publish a new version of `style.css`", b:0, why:"A new version changes the files of the app, but not the saved data."},
      {t:"You delete all browser data", b:1, why:"When you delete all browser data, you delete the saved list too."},
      {t:"You close the tab and come back in an hour", b:0, why:"`localStorage` keeps your list when you close a normal tab."},
      {t:"You made the list in a private tab and closed it", b:1, why:"The browser throws away a private tab’s storage when you close it."}
     ]},
    {id:"t2u12-l6-x6", type:"spot", after:4, q:"Someone wrote this function to save a list of runs. Tap the part that is wrong.", ask:"is wrong", mono:true, 
     parts:[
      "function save() {\n  ",
      {t:"try {", flag:false, why:"Saving can fail, so it’s right to put it in `try`."},
      "\n    ",
      {t:"localStorage.setItem(\"runs\", runs);", flag:true, why:"The drawer can only hold text, so the list must be changed to text first with `JSON.stringify(runs)`."},
      "\n    ",
      {t:"return true;", flag:false, why:"The code only gets to this line if saving worked."},
      "\n  } ",
      {t:"catch (error) {", flag:false, why:"This block runs if something in `try` stopped with an error."},
      "\n    return false;\n  }\n}"
     ]},
    {id:"t2u12-l6-x7", type:"explain", after:8, q:"Suppose a user of your app says, “It’s saved, so I don’t need a backup.” What do you answer?", size:"2–4 sentences", 
     model:"It’s saved only in this browser on this phone. If you lose the phone or someone clears the browser data, the list is gone, and there is no copy on a server. So tap “Download a backup” after big changes, and keep the file in another place.", 
     points:["Says that the list is only in one browser on one device", "Gives an example of how it can disappear", "Says to keep a backup file somewhere else"]}
   ], 
   apply:{intro:"Make your own app remember.", 
    tasks:[
     {t:"Save, load, back up", 
      how:[
       "Give your app its own key.",
       "Add `save`, `load`, `say` and the message lines, and change `update`.",
       "Add the backup button.",
       "At your test address, do the test: add, close the browser, open it again. Then open the backup file and read it."
      ], write:"My key: …\nWhat I tested: …\nWhat happened: …"}
    ], proof:"Both apps keep their lists after you close the browser, and you have one readable backup file."}, 
   read:[
    {book:"ejs", where:"Chapter 8, “Bugs and Errors”", note:"The part on exceptions explains `try` and `catch` in more depth."},
    {book:"mdn", where:"Dynamic scripting with JavaScript → JavaScript debugging and error handling"}
   ], 
   sources:[
    {t:"Tom’s Guide (February 2022), on Wordle players who lost their streaks", url:"https://www.tomsguide.com/news/wordle-disaster-some-players-lose-their-streaks-in-transfer-to-nyt"},
    {t:"PC Gamer (February 2022), on the repair of the streaks", url:"https://www.pcgamer.com/wordle-streak-glitch-fixed-after-move-to-new-york-times-website"},
    {t:"MDN Web Docs: Window, localStorage property", url:"https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"},
    {t:"MDN Web Docs: Storage quotas and eviction criteria", url:"https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria"},
    {t:"WebKit blog (March 24, 2020): Full Third-Party Cookie Blocking and More, on the seven-day limit", url:"https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/"}
   ]},
  {id:"t2u12-l7", title:"When people type the unexpected: checks and kind error messages", minutes:80, 
   hook:{q:"Joseph Tartaro bought a car license plate with the word NULL on it. In programming, `null` means “nothing here”. What arrived in the mail?", 
    options:["Nothing, ever", "A thank-you card", "Fines for other people’s cars", "A new job"], answer:2, 
    reveal:"**Fines for other people’s cars**, about $12,000 in total, according to reports from 2019. Tickets with no plate number seem to have been saved as “NULL”, and then they were matched to this car. The program couldn’t tell a word from nothing at all. In this lesson your app learns to look carefully at what comes in."}, 
   goals:[
    "Find inputs that break an app, before other people do",
    "Write checks that return a kind, useful message",
    "Read a file that somebody chooses, and refuse a wrong one safely",
    "Run tests that check your rules in one second"
   ], 
   learn:[
    {h:"The man with no plate", 
     body:[
      {lead:"It began as a joke between computer people."},
      "Joseph Tartaro, a security researcher in California, wanted a funny license plate and chose NULL. Then the letters began to arrive: fines that had nothing to do with this car. Tartaro told this story at a security conference in Las Vegas in August 2019. News reports gave a total of about $12,000.",
      "The most likely reason is simple. When an officer left the plate field empty, a system stored that as “null”. And now there was a real car with that name.",
      "Nobody was evil or stupid here. Someone just never asked: what if this field is empty? What if somebody types something we didn’t expect?"
     ]},
    {h:"Break your own app", 
     body:[
      "Your app has the same kind of holes. Find them before your users do.",
      {h:"Your turn 1"},
      "Open the tool library at your test address and try these:",
      {ol:["Type three spaces as the tool name, and tap **Add tool**.", "Add `Drill`. Then add `drill`.", "Lend a tool to someone whose name is three spaces."]},
      "What does the list look like now?"
     ]},
    {h:"Check Your turn 1", 
     body:[
      {table:[
        ["What you typed", "What happened", "Why"],
        ["Three spaces", "A tool with no name", "`required` accepts spaces. Then `trim()` removes them"],
        ["Drill and drill", "Two drills. Which one is which?", "No code compares the names"],
        ["A borrower of spaces", "The tool stays on the shelf, and the app says that somebody has it", "An empty borrower means “on the shelf”"]
       ]},
      "`required` helps honest people who forget a field. It doesn’t understand your app. The rules of your app must be in your own code."
     ]},
    {h:"A check that explains", 
     body:[
      {fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"u12c1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"60\" y=\"8\" width=\"220\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"29\" text-anchor=\"middle\">Someone types a name</text><text class=\"s\" x=\"170\" y=\"47\" text-anchor=\"middle\">spaces at the ends are removed</text><path class=\"d-ink\" d=\"M170 60L170 86\" stroke-width=\"2\" marker-end=\"url(#u12c1)\"/><rect class=\"d-gold\" x=\"60\" y=\"90\" width=\"220\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"111\" text-anchor=\"middle\">checkName</text><text class=\"s\" x=\"170\" y=\"129\" text-anchor=\"middle\">Empty? Already in the list?</text><path class=\"d-ink\" d=\"M120 142L84 194\" stroke-width=\"2\" marker-end=\"url(#u12c1)\"/><path class=\"d-ink\" d=\"M220 142L256 194\" stroke-width=\"2\" marker-end=\"url(#u12c1)\"/><text class=\"s\" x=\"58\" y=\"172\" text-anchor=\"middle\">a message</text><text class=\"s\" x=\"282\" y=\"172\" text-anchor=\"middle\">empty text</text><rect class=\"d-rose\" x=\"24\" y=\"198\" width=\"138\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"93\" y=\"221\" text-anchor=\"middle\">Show it and stop</text><text class=\"s\" x=\"93\" y=\"240\" text-anchor=\"middle\">The text stays</text><text class=\"s\" x=\"93\" y=\"255\" text-anchor=\"middle\">in the field</text><rect class=\"d-sage\" x=\"178\" y=\"198\" width=\"154\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"255\" y=\"221\" text-anchor=\"middle\">Everything is fine</text><text class=\"s\" x=\"255\" y=\"240\" text-anchor=\"middle\">The tool goes</text><text class=\"s\" x=\"255\" y=\"255\" text-anchor=\"middle\">into the list</text><path class=\"d-ink\" d=\"M93 266L93 290L10 290L10 33L56 33\" stroke-width=\"2\" stroke-dasharray=\"5 4\" marker-end=\"url(#u12c1)\"/><text class=\"s\" x=\"102\" y=\"308\">The person repairs it and tries again</text></svg>", 
       alt:"Someone types a name, and spaces at the ends are removed. checkName asks: is it empty, is it already in the list? If it returns a message, the app shows it and stops, and the text stays in the field, so the person can repair it and try again. If it returns empty text, everything is fine and the tool goes into the list.", cap:"The check comes before the data changes."},
      "In `rules.js`, we write [[app-input-check|checks]]. Each one returns a message for the person, or empty text if everything is fine. So one function gives you the answer **and** the words. Add this at the end of the file:",
      {code:"// The check functions return a message, or \"\" when everything is fine.\nfunction checkName(name, list) {\n  if (name === \"\") {\n    return \"Please type the tool’s name first.\";\n  }\n  for (const tool of list) {\n    if (tool.name.toLowerCase() === name.toLowerCase()) {\n      return `“${tool.name}” is already in the list. For a second one, add a number, such as “${name} 2”.`;\n    }\n  }\n  return \"\";\n}", lang:"js", label:"rules.js: at the end (check the name)"},
      "`toLowerCase` makes both names small, so “DRILL” and “drill” are the same. The message uses the name that is already in the list.",
      {code:"function isRealDate(dateText) {\n  return dateText.length === 10 && toDateText(toDate(dateText)) === dateText;\n}\n\nfunction checkLoan(choice, borrower, due) {\n  if (choice === \"\") {\n    return \"Please choose a tool to lend.\";\n  }\n  if (borrower === \"\") {\n    return \"Please type the borrower’s name, so you know who to ask.\";\n  }\n  if (!isRealDate(due)) {\n    return \"Please choose the day it is due back.\";\n  }\n  return \"\";\n}", lang:"js", label:"rules.js: at the end (check a loan)"},
      "`isRealDate` uses a small trick. It turns the text into a date and back again. For `2027-02-30`, JavaScript makes March 2, because February has no 30th. So the text that comes back is different, and we know that the date isn’t real."
     ]},
    {h:"Kind words", 
     body:[
      "A good [[form-error-message|error message]] says what is wrong and what to do now. It never blames the person. The web accessibility rules (WCAG) ask for the same two things: name the problem in words, and suggest a repair.",
      {table:[
        ["Unkind or useless", "Kind and useful"],
        ["Error 14", "Please type the tool’s name first."],
        ["Invalid input!", "Please choose the day it is due back."],
        ["Duplicate entry", "“Drill” is already in the list. For a second one, add a number, such as “Drill 2”."]
       ]},
      "Read your message aloud, as if the person stood in front of you. Would you say it like that?",
      "Now use the checks. In `app.js`, put these functions in place of the old ones:",
      {code:"function addTool(event) {\n  event.preventDefault();\n  const name = toolName.value.trim();\n  const problem = checkName(name, tools);\n  if (problem !== \"\") {\n    say(\"#add-message\", problem);\n    return;\n  }\n  tools.push({ name: name, borrower: \"\", due: \"\" });\n  addForm.reset();\n  update(\"#add-message\", `Added ${name}.`);\n}", lang:"js", label:"app.js: in place of addTool"},
      "If there is a problem, the function says it and stops with `return`. The form isn’t emptied, so the person can repair the text and doesn’t have to start again.",
      {code:"function lendTool(event) {\n  event.preventDefault();\n  const borrower = borrowerName.value.trim();\n  const problem = checkLoan(toolChoice.value, borrower, dueDate.value);\n  if (problem !== \"\") {\n    say(\"#lend-message\", problem);\n    return;\n  }\n  const tool = tools[Number(toolChoice.value)];\n  tool.borrower = borrower;\n  tool.due = dueDate.value;\n  lendForm.reset();\n  update(\"#lend-message\", `${tool.borrower} now has ${tool.name}.`);\n}", lang:"js", label:"app.js: in place of lendTool"}
     ]},
    {h:"Don’t trust a file either", 
     body:[
      "People don’t only type. In a moment they will open backup files. Such a file can contain anything: a shopping list, a photo, half a list. The text in the browser’s drawer can be damaged too. So we look at every part before we use it.",
      {code:"// A list from a file or from storage can contain anything, so look at every part.\nfunction isTool(item) {\n  if (typeof item.name !== \"string\" || typeof item.borrower !== \"string\" || typeof item.due !== \"string\") {\n    return false;\n  }\n  return item.name !== \"\" && (item.borrower === \"\" || isRealDate(item.due));\n}\n\n// Turns saved text back into a list, or returns null if it isn’t one.\nfunction readList(text) {\n  try {\n    const list = JSON.parse(text);\n    if (Array.isArray(list) && list.every(isTool)) {\n      return list;\n    }\n  } catch (error) {\n    // Not JSON, or something in the list isn’t a tool: the answer is null.\n  }\n  return null;\n}", lang:"js", label:"rules.js: at the end (check a file)"},
      {list:[
        "`typeof item.name !== \"string\"` means: the name isn’t text. `||` means *or*.",
        "`Array.isArray(list)` asks: is it a list at all?",
        "`list.every(isTool)` asks `isTool` about each item. The answer is `true` only if **every** item passes.",
        "If the text isn’t JSON, `JSON.parse` stops with an error. `catch` does nothing here, and the function goes on to its last line, `return null`."
       ]},
      "So `readList` gives a good list, or `null`. An empty list, `[]`, is fine: it’s what you have on the first day.",
      "Now `load` can use it. Put this in place of the old `load`:",
      {code:"// Returns the saved list, or null if there is one but it can’t be read.\nfunction load() {\n  try {\n    return readList(localStorage.getItem(KEY) || \"[]\");\n  } catch (error) {\n    return null;\n  }\n}", lang:"js", label:"app.js: in place of load"}
     ]},
    {h:"Open a backup", 
     body:[
      "In `index.html`, change the text in the backup box, and add two lines under the button:",
      {code:"      <p>Your list is saved only in this browser. A backup file is a copy you can keep somewhere else, or open on another device.</p>", lang:"html", label:"index.html: in place of the first paragraph under <h2>Backup</h2>"},
      {code:"      <label for=\"backup-file\">Open a backup</label>\n      <input id=\"backup-file\" type=\"file\" accept=\".json,application/json\">", lang:"html", label:"index.html: under the download button"},
      "`type=\"file\"` shows a button that opens your files. `accept` suggests files that end in `.json`. In `app.js`, find the new field. Put this line above the empty line and `let tools`:",
      {code:"const backupFile = document.querySelector(\"#backup-file\");", lang:"js", label:"app.js: under const listSummary"},
      "Then add two functions under `downloadBackup`:",
      {code:"async function openBackup() {\n  const file = backupFile.files[0];\n  if (file === undefined) {\n    return;\n  }\n  const list = readList(await file.text());\n  backupFile.value = \"\";\n  if (list === null) {\n    say(\"#backup-message\", \"That file isn’t a tool library backup. Your list hasn’t changed.\");\n    return;\n  }\n  if (window.confirm(`Replace your list (${tools.length}) with the list in this file (${list.length})?`)) {\n    tools = list;\n    update(\"#backup-message\", \"Your backup is open.\");\n  }\n}", lang:"js", label:"app.js: under the function downloadBackup"},
      {list:[
        "`backupFile.files[0]` is the file that the person chose. If they closed the window without choosing, it is `undefined`, and we stop.",
        "Reading a file takes a moment. `await` waits for it. It only works inside a function that begins with `async`.",
        "`backupFile.value = \"\"` empties the field. Without it, choosing the same file a second time would do nothing.",
        "`window.confirm` asks a question with OK and Cancel, and gives `true` or `false`. We ask, because a new list replaces the old one."
       ]},
      {code:"function openSavedList() {\n  const saved = load();\n  if (saved === null) {\n    say(\"#backup-message\", \"Your saved list couldn’t be read. If you have a backup file, you can open it here.\");\n  } else {\n    tools = saved;\n  }\n  showList();\n  showChoices();\n}", lang:"js", label:"app.js: under the function openBackup"},
      "At the very end of `app.js`, delete the three lines `tools = load();`, `showList();` and `showChoices();`. Put these two in their place:",
      {code:"backupFile.addEventListener(\"change\", openBackup);\nopenSavedList();", lang:"js", label:"app.js: the last two lines"}
     ]},
    {h:"A test that never gets tired", 
     body:[
      "You have many rules now. After each change, you would have to try them all again by hand. Let the browser do it. You know the idea from Unit 10: a test compares what you get with what you expect.",
      "First, a small page for the results:",
      {code:"<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Tests for the tool library</title>\n  <script src=\"rules.js\" defer><\/script>\n  <script src=\"tests.js\" defer><\/script>\n</head>\n<body>\n  <h1>Tests for the tool library</h1>\n  <p id=\"score\">Nothing has run yet. Look in the Console for an error.</p>\n  <ul id=\"results\"></ul>\n</body>\n</html>", lang:"html", label:"tests.html"},
      "It loads `rules.js`, but not `app.js`. That is why the rules have a file of their own. Then the test tool, in `tests.js`:",
      {code:"// Tests for rules.js. Open tests.html to run them.\nlet passed = 0;\nlet total = 0;\n\nfunction check(label, actual, expected) {\n  const line = document.createElement(\"li\");\n  total = total + 1;\n  if (actual === expected) {\n    passed = passed + 1;\n    line.textContent = `Pass: ${label}`;\n  } else {\n    line.textContent = `FAIL: ${label}. Expected ${expected}, but got ${actual}.`;\n  }\n  document.querySelector(\"#results\").append(line);\n  document.querySelector(\"#score\").textContent = `${passed} of ${total} tests passed`;\n}", lang:"js", label:"tests.js, part 1"},
      "`check` has three parameters: a label, what the rule really gives (`actual`), and what we want (`expected`). It writes one line for each test, and counts.",
      {code:"const drill = { name: \"Drill\", borrower: \"\", due: \"\" };\nconst ladder = { name: \"Ladder\", borrower: \"Aoi\", due: \"2026-12-24\" };\n\n// Dates\ncheck(\"late evening is still the same day\", toDateText(new Date(2026, 11, 24, 23, 30)), \"2026-12-24\");\ncheck(\"one-digit months and days get a zero\", toDateText(new Date(2027, 0, 5)), \"2027-01-05\");\ncheck(\"a date is shown on the right day\", showDate(\"2026-12-24\"), \"Dec 24, 2026\");\ncheck(\"February 30 isn’t a real date\", isRealDate(\"2027-02-30\"), false);\ncheck(\"February 29 is real in a leap year\", isRealDate(\"2028-02-29\"), true);\ncheck(\"a word isn’t a date\", isRealDate(\"tomorrow\"), false);\n\n// Overdue or not?\ncheck(\"the day before it’s due: not overdue\", isOverdue(ladder, \"2026-12-23\"), false);\ncheck(\"on the day it’s due: not overdue\", isOverdue(ladder, \"2026-12-24\"), false);\ncheck(\"the day after: overdue\", isOverdue(ladder, \"2026-12-25\"), true);\ncheck(\"a tool on the shelf is never overdue\", isOverdue(drill, \"2026-12-25\"), false);\ncheck(\"overdue tools come first\", overdueFirst([drill, ladder], \"2026-12-25\")[0].name, \"Ladder\");\n\n// Who has it?\ncheck(\"on the shelf\", describe(drill, \"2026-12-23\"), \"On the shelf\");\ncheck(\"lent\", describe(ladder, \"2026-12-23\"), \"Aoi has it. Due back Dec 24, 2026.\");\ncheck(\"overdue\", describe(ladder, \"2026-12-25\"), \"Overdue: Aoi has it. It was due Dec 24, 2026.\");\n\n// What people type\ncheck(\"a new name is fine\", checkName(\"Saw\", [drill, ladder]), \"\");\ncheck(\"an empty name gets a message\", checkName(\"\", [drill]) !== \"\", true);\ncheck(\"the same name in capitals gets a message\", checkName(\"DRILL\", [drill]) !== \"\", true);\ncheck(\"a complete loan is fine\", checkLoan(\"0\", \"Aoi\", \"2026-12-24\"), \"\");\ncheck(\"no tool chosen gets a message\", checkLoan(\"\", \"Aoi\", \"2026-12-24\") !== \"\", true);\ncheck(\"no borrower gets a message\", checkLoan(\"0\", \"\", \"2026-12-24\") !== \"\", true);\ncheck(\"no date gets a message\", checkLoan(\"0\", \"Aoi\", \"\") !== \"\", true);\n\n// Saved lists and backup files\ncheck(\"a saved list can be read back\", readList(JSON.stringify([drill, ladder])).length, 2);\ncheck(\"a shopping list isn’t a backup\", readList(\"eggs, milk\"), null);\ncheck(\"a list of other things isn’t a backup\", readList('[{ \"song\": \"Blue\" }]'), null);\ncheck(\"a loan with a broken date isn’t accepted\", readList('[{ \"name\": \"Saw\", \"borrower\": \"Aoi\", \"due\": \"soon\" }]'), null);", lang:"js", label:"tests.js, part 2"},
      "The names in this app are sample data.",
      "Read some of these lines aloud. They are also a description of your app: *on the day it’s due: not overdue*."
     ]},
    {h:"Your turn 2: test it", 
     body:[
      {h:"Your turn 2"},
      "Commit all five files: `index.html`, `rules.js`, `app.js`, `tests.html` and `tests.js`. When the new version is there:",
      {ol:[
        "Open `https://your-username.github.io/tool-library/tests.html`. You read **25 of 25 tests passed**.",
        "Now break a rule on purpose. In `rules.js`, change `tool.due < today` to `tool.due <= today`, and commit. One line says **FAIL**, and it tells you which rule is broken. Repair it, and commit again.",
        "In the app, repeat the three tries from Your turn 1. You get three kind messages.",
        "Download a backup. Return or add some tools. Then open the backup. The app asks first, and the old list is back.",
        "Try to open a photo as a backup. The app says no, and your list hasn’t changed."
       ]},
      {tip:"In the Web Lab, you can try the messages, but not the backup. The Lab blocks downloads and questions with OK and Cancel."}
     ]},
    {h:"Now your own app", 
     body:[
      "Write one check for each thing that people type into your app. These questions help:",
      {table:[
        ["Ask", "Habit tracker", "Study timer"],
        ["Empty, or only spaces?", "“Please type the habit first.”", "“Please type the subject first.”"],
        ["Twice?", "“You already have this habit.”", "Fine: two sessions in one day are normal"],
        ["Too much, or not possible?", "A very long name", "0 minutes, or 5,000"],
        ["Not the right kind?", "", "“Please type the minutes as a number, such as 25.”"]
       ]},
      "Did you copy `readList`? Then `isTool` must ask for the parts of **your** item. For the packing list, it looks like this. (`\"boolean\"` is the kind of value that is `true` or `false`.)",
      {code:"function isTool(item) {\n  return typeof item.name === \"string\" && item.name !== \"\" && typeof item.packed === \"boolean\";\n}", lang:"js", label:"The packing list: its own check for a file"},
      "Copy `tests.html` and the function `check`. Then write at least five tests for your own rules, with one test for something empty.",
      "**Done looks like this:** you can’t break your app with spaces, a double name or a wrong file, and your tests page says that everything passed."
     ]},
    {h:"Where you’ll see this", 
     body:[
      {list:[
        "**In forms online:** a good one keeps your text when something is wrong. A bad one empties all twelve fields.",
        "**In your spreadsheet:** a rule that allows only dates in a column is the same kind of check.",
        "**Names:** some systems refuse real names, such as *O’Neil* or *Nguyễn*. Our check allows every name that isn’t empty."
       ]}
     ]},
    {h:"Common mistakes", 
     body:[
      {table:[
        ["Mistake", "Better"],
        ["“Wrong!” in red capital letters", "Say what to do now"],
        ["Emptying the form after an error", "Keep what the person typed"],
        ["Allowing only the letters A to Z in names", "Allow every letter that people have"],
        ["Changing a test so that it passes", "Ask first which one is wrong: the rule or the test"]
       ]}
     ]},
    {h:"Key terms", body:[{terms:["app-input-check", "form-error-message", "app-async", "unit-test", "null-value"]}]}
   ], 
   try:[
    {id:"t2u12-l7-x1", type:"mcq", after:2, q:"A field has `required`. Someone types two spaces and sends the form. What does the browser do?", 
     options:[
      {t:"It sends the form, because for the browser the field isn’t empty", ok:true, why:"For the browser, two spaces are also text. That’s why your own check must use `trim()` first."},
      {t:"It shows “Please fill out this field” and stops the form", why:"The browser only stops the form if the field is completely empty."},
      {t:"It removes the spaces and then says that the field is empty", why:"The browser doesn’t remove spaces from a text field."},
      {t:"It sends the form, but it writes a warning in the Console", why:"The browser doesn’t write a warning, because the two spaces look like a normal entry."}
     ]},
    {id:"t2u12-l7-x2", type:"match", after:4, q:"Match each bad message with a kind one.", 
     pairs:[
      ["Date invalid", "Please choose the day of your run.", "The new message tells the person what to do."],
      ["Error: duplicate", "“Lentil soup” is already here. Give this one another name, such as “Lentil soup 2”.", "The new message names the problem and suggests a way to fix it."],
      ["NaN", "Please type the minutes as a number, such as 25.", "The example shows the person how to type the minutes."],
      ["File error", "This isn’t a recipe backup. Your recipes haven’t changed.", "The new message also says that no recipes were lost."]
     ]},
    {id:"t2u12-l7-x3", type:"mcq", after:3, q:"`checkName` compares names in small letters. It returns a message about a problem, or `\"\"` if the name is fine. What does `checkName(\"SAW\", tools)` return if “Saw” is in the list?", 
     options:[
      {t:"`true`, because the name was found in the list", why:"`checkName` doesn’t give `true` or `false`. It returns a message or empty text."},
      {t:"`\"\"`, because capital letters make it a different name", why:"The function changes both names to small letters first, so they’re the same."},
      {t:"A message which says that “Saw” is already in the list", ok:true, why:"In small letters, both names are “saw”. The function finds the name in the list and returns the message."},
      {t:"`null`, because there is a problem with this name", why:"`null` isn’t used here. `checkName` returns either a message or empty text."}
     ]},
    {id:"t2u12-l7-x4", type:"sort", after:5, q:"Someone opens these files as a tool library backup. What does `readList` give?", 
     buckets:["A list", "`null`"], 
     items:[
      {t:"`[]`", b:0, why:"An empty list is still a list, so `readList` accepts it."},
      {t:"`eggs, milk`", b:1, why:"This text isn’t JSON, so `JSON.parse` stops with an error."},
      {t:"`[{\"name\":\"Saw\",\"borrower\":\"\",\"due\":\"\"}]`", b:0, why:"The list has one tool on the shelf, and the tool has all three parts."},
      {t:"`[{\"song\":\"Blue\"}]`", b:1, why:"This is a list, but the item in it isn’t a tool, so `every` gives `false`."},
      {t:"`{\"name\":\"Saw\"}`", b:1, why:"The file has one object in it, but no list around it."}
     ]},
    {id:"t2u12-l7-x5", type:"order", after:6, q:"In an app, you open a backup file to get your list back. Put the steps in order.", 
     items:[
      {t:"You choose a file", why:"When you choose a file, the `change` event of the field starts the code."},
      {t:"The app reads the text in the file", why:"The code waits at `await file.text()` until the whole file has been read."},
      {t:"`readList` checks every item", why:"The app checks the items before it uses any of them."},
      {t:"The app asks if it may replace the list", why:"The old list would be lost, so the app lets the person decide."},
      {t:"The new list is shown and saved", why:"The code sets `tools = list` and then calls `update`."}
     ]},
    {id:"t2u12-l7-x6", type:"mcq", after:7, 
     q:"You changed a rule, and one test says: “FAIL: on the day it’s due: not overdue. Expected false, but got true.” What do you do first?", 
     options:[
      {t:"Change `false` to `true` in the test, so that all the tests pass again", why:"Then the test would accept a wrong rule, and people would see red one day too early."},
      {t:"Delete this test, because the other tests all pass without a problem", why:"This test has just found a mistake for you, so keep it."},
      {t:"Look at the rule in `rules.js`: is it right on the due date itself?", ok:true, why:"The message tells you where to look. Probably `<` became `<=` when you changed the rule."},
      {t:"Reload the page some times, because tests sometimes fail for no reason", why:"These tests always give the same result for the same code, so reloading won’t help."}
     ]},
    {id:"t2u12-l7-x7", type:"explain", after:4, 
     q:"A form says “Invalid name!” when someone types the name Zoë O’Neil. Explain what is wrong with the check and with the message.", size:"2–4 sentences", 
     model:"The check probably allows only the letters A to Z, so it refuses the ë and the apostrophe. But people really have such names, so the check is wrong and not the name. The message also blames the person and doesn’t say what to do. A better check only asks if the field is empty.", 
     points:["Says that the check refuses real letters or signs in names", "Says that the message doesn’t help or blames the person", "Suggests a better check or a better message"]}
   ], 
   apply:{intro:"Make your own app strong and kind.", 
    tasks:[
     {t:"Break it, then repair it", 
      how:[
       "Try to break your own app in five ways: empty, spaces, double, very long, wrong kind.",
       "Write one check, with a kind message, for each real problem.",
       "Read the messages aloud.",
       "Write at least five tests, and open your tests page."
      ], write:"I tried … and saw …\nNew message: “…”"}
    ], proof:"Kind messages in both apps, a tests page where everything passes, and a backup that you have opened again."}, 
   read:[{book:"mdn", where:"Structuring content with HTML → “Forms and buttons in HTML”"}, {book:"ejs", where:"Chapter 8, “Bugs and Errors”"}], 
   sources:[
    {t:"IOActive (2019), How a ‘NULL’ license plate landed one hacker in ticket hell", url:"https://www.ioactive.com/article/how-a-null-license-plate-landed-one-hacker-in-ticket-hell"},
    {t:"Schneier on Security (August 2019), License Plate “NULL”", url:"https://www.schneier.com/blog/archives/2019/08/license_plate_n.html"},
    {t:"W3C, Understanding WCAG 2.2, 3.3.1 Error Identification", url:"https://www.w3.org/WAI/WCAG22/Understanding/error-identification"},
    {t:"W3C, Understanding WCAG 2.2, 3.3.3 Error Suggestion", url:"https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion"},
    {t:"MDN Web Docs: Blob.text()", url:"https://developer.mozilla.org/en-US/docs/Web/API/Blob/text"}
   ]},
  {id:"t2u12-l8", title:"Make it feel like an app: phone screens, an icon, and working offline", minutes:85, 
   hook:{q:"You open a website once, and then you switch on airplane mode. Can the page still open?", 
    options:[
     "No, a website always needs a connection",
     "Yes, if the site has saved a copy of its files in your browser",
     "Only on a computer, never on a phone",
     "Only if you pay for hosting"
    ], answer:1, 
    reveal:"**Yes, if the site has saved its files in your browser.** A small script called a service worker can do this. After the first visit, the page opens on a plane or in a cellar. Today your tool library learns this, and it gets its own icon on the home screen."}, 
   goals:[
    "Make buttons and fields big enough for a thumb, and use wide screens well",
    "Make icons and describe the app in a manifest",
    "Add a service worker, and explain what it does in simple words",
    "Test that the app opens with no connection"
   ], 
   learn:[
    {h:"No signal, no app", 
     body:[
      {lead:"Your app has one big weakness left: it needs a connection to open."},
      "In a cellar, on a plane or in a building with thick walls, a phone often has no signal. Open your test address there, and the browser only tells you that you are offline.",
      "The list isn’t lost. It is in the browser’s drawer, as you know from Lesson 6. But the **files** of the app, `index.html` and the others, come from the web each time. Without a connection, there is no app that could show the list.",
      "So the files need a copy on the phone too. That is the biggest step today. First, two smaller ones."
     ]},
    {h:"Thumbs and wide screens", 
     body:[
      "A mouse is exact. A thumb isn’t. Add this at the end of `style.css`:",
      {code:"/* Big enough for a thumb */\ninput, select, button {\n  min-height: 3rem;\n}", lang:"css", label:"style.css: at the end (thumbs)"},
      "`3rem` is normally 48 pixels, about as wide as a fingertip. On a computer there is room for two boxes side by side. Add this too:",
      {code:"/* On wide screens, the two forms stand side by side */\n@media (min-width: 40rem) {\n  main {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 1rem;\n    margin-top: 1rem;\n  }\n\n  section {\n    margin-top: 0;\n  }\n\n  .wide {\n    grid-column: 1 / -1;\n  }\n\n  button {\n    width: auto;\n    padding: 0.6rem 1.5rem;\n  }\n}", lang:"css", label:"style.css: at the end (wide screens)"},
      {list:[
        "You know the media query from Unit 3: these rules work only if the screen is at least 40rem wide.",
        "`grid-template-columns: 1fr 1fr` makes two columns of the same width.",
        "`grid-column: 1 / -1` means: from the first line to the last. So the boxes with the class `wide` use both columns."
       ]}
     ]},
    {h:"An icon of your own", 
     body:[
      "An app on a home screen needs a picture, in three sizes. This page draws it for you: one letter on your color. Make the file `make-icons.html` in your repository.",
      {code:"<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Icon maker</title>\n</head>\n<body>\n  <h1>Icon maker</h1>\n  <script>\n    const sign = \"T\";\n    const background = \"#1f5c43\";\n\n    for (const size of [180, 192, 512]) {\n      const canvas = document.createElement(\"canvas\");\n      canvas.width = size;\n      canvas.height = size;\n      const pen = canvas.getContext(\"2d\");\n      pen.fillStyle = background;\n      pen.fillRect(0, 0, size, size);\n      pen.fillStyle = \"#ffffff\";\n      pen.font = `bold ${size / 2}px sans-serif`;\n      pen.textAlign = \"center\";\n      pen.textBaseline = \"middle\";\n      pen.fillText(sign, size / 2, size / 2);\n\n      const link = document.createElement(\"a\");\n      link.href = canvas.toDataURL(\"image/png\");\n      link.download = `icon-${size}.png`;\n      link.textContent = `Download icon-${size}.png`;\n      const line = document.createElement(\"p\");\n      line.append(link);\n      document.body.append(line);\n    }\n  <\/script>\n</body>\n</html>", lang:"html", label:"make-icons.html"},
      "A `<canvas>` is an area for drawing with code. You don’t have to learn it now. Change two lines if you like: the letter or emoji in `sign`, and the color in `background`.",
      {h:"Your turn 1"},
      {ol:[
        "Commit the file, wait for the green check mark, and open `https://your-username.github.io/tool-library/make-icons.html`.",
        "Tap the three links. You get `icon-180.png`, `icon-192.png` and `icon-512.png`. If your phone opens the picture instead, touch and hold the link to download it.",
        "In your repository, make a folder `icons` and upload the three files, as you did with photos in Unit 5. Check the names letter by letter.",
        "Delete `make-icons.html` from the repository. Its work is done."
       ]}
     ]},
    {h:"The app’s name card", 
     body:[
      "A **[[app-manifest|web app manifest]]** is a small file that tells the phone about your app. Make the file `manifest.webmanifest`:",
      {code:"{\n  \"name\": \"Tool library\",\n  \"short_name\": \"Tools\",\n  \"start_url\": \"./\",\n  \"scope\": \"./\",\n  \"display\": \"standalone\",\n  \"background_color\": \"#f6f3ea\",\n  \"theme_color\": \"#1f5c43\",\n  \"icons\": [\n    { \"src\": \"icons/icon-192.png\", \"sizes\": \"192x192\", \"type\": \"image/png\" },\n    { \"src\": \"icons/icon-512.png\", \"sizes\": \"512x512\", \"type\": \"image/png\" },\n    { \"src\": \"icons/icon-512.png\", \"sizes\": \"512x512\", \"type\": \"image/png\", \"purpose\": \"maskable\" }\n  ]\n}", lang:"txt", label:"manifest.webmanifest"},
      {table:[
        ["Line", "What it says"],
        ["`short_name`", "The word under the icon"],
        ["`start_url` and `scope`", "`\"./\"` means: this folder. The app starts here and stays here"],
        ["`display`", "`standalone`: open without an address bar, like other apps"],
        ["The two colors", "The background while it opens, and the color of the bar"],
        ["`icons`", "The pictures and their sizes"]
       ]},
      "One icon is `maskable`: the phone may cut it into a circle, or another shape. That’s why the letter is in the middle, with space around it.",
      "The file is JSON, so every quotation mark and comma counts. There is no comma after the last line. In `index.html`, add four lines under `<title>`:",
      {code:"  <meta name=\"theme-color\" content=\"#1f5c43\">\n  <link rel=\"manifest\" href=\"manifest.webmanifest\">\n  <link rel=\"icon\" href=\"icons/icon-192.png\">\n  <link rel=\"apple-touch-icon\" href=\"icons/icon-180.png\">", lang:"html", label:"index.html: under <title>"},
      "iPhones use the picture in the last line. The third line is the small icon in the browser tab."
     ]},
    {h:"A helper at the door", 
     body:[
      "Now the big step. A **[[app-service-worker|service worker]]** is a script that stands between your page and the network, like a helper at the door. Every time the page asks for a file, the helper goes to get it.",
      {fig:"<svg viewBox=\"0 0 340 370\"><defs><marker id=\"u12w1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"90\" y=\"8\" width=\"160\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"28\" text-anchor=\"middle\">The page</text><text class=\"s\" x=\"170\" y=\"45\" text-anchor=\"middle\">“I need app.js”</text><path class=\"d-ink\" d=\"M170 56L170 88\" stroke-width=\"2\" marker-end=\"url(#u12w1)\"/><rect class=\"d-gold\" x=\"70\" y=\"92\" width=\"200\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"114\" text-anchor=\"middle\">Service worker</text><text class=\"s\" x=\"170\" y=\"132\" text-anchor=\"middle\">tries the network first</text><path class=\"d-ink\" d=\"M120 146L82 198\" stroke-width=\"2\" marker-end=\"url(#u12w1)\"/><path class=\"d-ink\" d=\"M220 146L258 198\" stroke-width=\"2\" marker-end=\"url(#u12w1)\"/><text class=\"s\" x=\"52\" y=\"176\" text-anchor=\"middle\">connection</text><text class=\"s\" x=\"296\" y=\"168\" text-anchor=\"middle\">no</text><text class=\"s\" x=\"296\" y=\"183\" text-anchor=\"middle\">connection</text><rect class=\"d-sage\" x=\"8\" y=\"202\" width=\"150\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"83\" y=\"226\" text-anchor=\"middle\">The web</text><text class=\"s\" x=\"83\" y=\"244\" text-anchor=\"middle\">sends the newest</text><text class=\"s\" x=\"83\" y=\"259\" text-anchor=\"middle\">file</text><rect class=\"d-rose\" x=\"182\" y=\"202\" width=\"150\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"257\" y=\"226\" text-anchor=\"middle\">The box</text><text class=\"s\" x=\"257\" y=\"244\" text-anchor=\"middle\">gives the saved</text><text class=\"s\" x=\"257\" y=\"259\" text-anchor=\"middle\">copy</text><path class=\"d-ink\" d=\"M160 236L178 236\" stroke-width=\"2\" marker-end=\"url(#u12w1)\"/><text class=\"s\" x=\"170\" y=\"290\" text-anchor=\"middle\">each new file is also copied into the box</text><path class=\"d-ink\" d=\"M83 298L140 324\" stroke-width=\"2\" marker-end=\"url(#u12w1)\"/><path class=\"d-ink\" d=\"M257 298L200 324\" stroke-width=\"2\" marker-end=\"url(#u12w1)\"/><rect class=\"d-lup\" x=\"90\" y=\"326\" width=\"160\" height=\"36\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"349\" text-anchor=\"middle\">The page opens</text></svg>", 
       alt:"The page says: I need app.js. The service worker tries the network first. With a connection, the web sends the newest file, and a copy also goes into the box. With no connection, the box gives the saved copy. In both cases the page opens.", cap:"The network first. If there is no connection, the copy in the box."},
      "Make the file `sw.js` in the same place as `index.html`. The first part fills a box with copies.",
      {code:"// The service worker: it keeps a copy of the app, so the app opens without a connection.\nconst CACHE = \"tool-library-files\";\nconst FILES = [\"./\", \"index.html\", \"style.css\", \"rules.js\", \"app.js\", \"manifest.webmanifest\", \"icons/icon-192.png\"];\n\n// First visit: save a copy of every file.\nself.addEventListener(\"install\", (event) => {\n  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));\n});", lang:"js", label:"sw.js, part 1"},
      {list:[
        "`CACHE` is the name of the box. `FILES` lists everything that the app needs. `\"./\"` is the address without a file name, which is what people open.",
        "`self` is the service worker itself. `\"install\"` happens at the first visit, and again after you change `sw.js`.",
        "`caches.open` opens the box, and `addAll` downloads all the files into it. `.then(…)` means: when the first step is done, do this with the result.",
        "`event.waitUntil(…)` means: you’re not finished before all this is done."
       ]},
      {warn:"If **one** file in the list is missing, or has a typo in its name, nothing is saved at all. Check the list against your repository."}
     ]},
    {h:"With and without a connection", 
     body:[
      "The second part answers the page.",
      {code:"// Every request: try the network and refresh the copy. If there is no connection, use the copy.\nasync function answer(request) {\n  const cache = await caches.open(CACHE);\n  try {\n    const response = await fetch(request);\n    if (response.ok) {\n      await cache.put(request, response.clone());\n    }\n    return response;\n  } catch (error) {\n    return cache.match(request);\n  }\n}\n\nself.addEventListener(\"fetch\", (event) => {\n  event.respondWith(answer(event.request));\n});", lang:"js", label:"sw.js, part 2"},
      {list:[
        "`fetch(request)` asks the network. If this works, a fresh copy goes into the box, and the page gets the file.",
        "An answer can be read only once. So `response.clone()` makes a second one for the box.",
        "Without a connection, `fetch` stops with an error. `catch` then gives the page the copy from the box.",
        "`\"fetch\"` in the last lines is the event “the page asks for something”. `respondWith` says: I’ll answer this."
       ]},
      "Last step: the page must start the helper. Add three lines at the very end of `app.js`:",
      {code:"if (\"serviceWorker\" in navigator) {\n  navigator.serviceWorker.register(\"sw.js\");\n}", lang:"js", label:"app.js: at the end"},
      "The `if` asks if this browser has service workers. If it doesn’t, the app still works, but only online.",
      "Service workers need an address that starts with `https://`. GitHub Pages gives you one. They don’t run in the Web Lab, or when you open a file with a double-click."
     ]},
    {h:"Your turn 2: airplane mode", 
     body:[
      {h:"Your turn 2"},
      "Commit everything. When the check mark is green:",
      {ol:[
        "Open your test address, and wait about ten seconds. The box is filled now.",
        "Add a tool.",
        "Switch on **airplane mode**. Check that Wi-Fi is off too.",
        "Reload the page. The app opens, and your tool is there.",
        "Lend the tool, and reload again. It is still lent.",
        "Switch airplane mode off."
       ]},
      "If the page doesn’t open, a file name in `FILES` is probably wrong. Go online and open each address by hand, for example `…/tool-library/rules.js`. The one that shows a 404 is the problem."
     ]},
    {h:"On the home screen", 
     body:[
      "Now put the app where you can find it quickly. The words in the menus change from time to time. These were common in December 2026:",
      {table:[
        ["Device", "Steps"],
        ["iPhone, Safari", "**Share** button (you may have to tap **⋯** first) → **Add to Home Screen** → leave **Open as Web App** on, if you see it → **Add**"],
        ["Android, Chrome", "**⋮** menu → **Add to home screen** or **Install app**"],
        ["Computer, Chrome or Edge", "The install icon in the address bar, or the menu"]
       ]},
      "The app opens with its own icon and without an address bar.",
      {warn:"On an iPhone, the app on the home screen may keep its own list, separate from Safari. So put the app on the home screen **first**, and then type the tools. If you already have a list, download a backup in Safari and open it in the app. Its copy of the files may be separate too: open the app from its icon once **with** a connection before you test it offline."}
     ]},
    {h:"When you change the app", 
     body:[
      "Many examples on the web take the copy from the box first. That is fast, but after an update people still see the old version, sometimes for days. We ask the network first. So a new version normally appears at the next visit with a connection. GitHub Pages lets a browser reuse a file for about ten minutes, so wait a little before you look.",
      "This has a price. With a very weak signal, the app waits for the network before it uses the box. For a small app, that’s a fair exchange."
     ]},
    {h:"Now your own app", 
     body:[
      "Do the same for your own app. Change these five things:",
      {ol:[
        "The letter and the color of the icon.",
        "`name`, `short_name` and the colors in the manifest.",
        "`CACHE` in `sw.js`, for example `\"packing-list-files\"`. Your projects share one address, so each box needs its own name.",
        "`FILES`, if your files have other names.",
        "The four lines in the `<head>`, and the three lines at the end of `app.js`."
       ]},
      "**Done looks like this:** your app has its own icon on a home screen, it opens in airplane mode, and your data is there."
     ]},
    {h:"Where you’ll see this", 
     body:[
      {list:[
        "**In browsers:** when a site offers “Install app”, it usually has a manifest like yours.",
        "**On a train:** some news sites and maps still open in a tunnel. Now you know who the helper is.",
        "**In settings:** under site data, a browser shows how much space each site uses. Your app’s box is in that number."
       ]}
     ]},
    {h:"Common mistakes", 
     body:[
      {table:[
        ["Mistake", "What you see", "Repair"],
        ["`sw.js` is in a folder such as `js/`", "Offline doesn’t work for the page", "Put it next to `index.html`"],
        ["Paths that begin with `/`", "404 on GitHub Pages", "`icons/icon-192.png`, without a slash at the start"],
        ["`Icon-192.PNG` in the repository", "Nothing is saved for offline", "The name must match exactly"],
        ["Testing offline at once", "The page doesn’t open", "Open it online first, and wait a moment"]
       ]}
     ]},
    {h:"Key terms", body:[{terms:["app-manifest", "app-service-worker", "cache", "offline-mode", "media-query"]}]}
   ], 
   try:[
    {id:"t2u12-l8-x1", type:"mcq", after:0, q:"Your phone has no signal. Before this lesson, why couldn’t you see the list?", 
     options:[
      {t:"The list was deleted when the connection stopped", why:"The list was still safe in the browser’s drawer."},
      {t:"The list is on a server that the phone couldn’t reach", why:"Our app doesn’t keep the list on a server. The list is on the phone."},
      {t:"The files of the app couldn’t be loaded without a connection", ok:true, why:"The list was on the phone, but without `index.html` and `app.js`, nothing could read the drawer and show it."},
      {t:"The browser hides all saved data while it is offline", why:"A browser can read saved data offline, as long as the page itself opens."}
     ]},
    {id:"t2u12-l8-x2", type:"match", after:3, q:"Match each line in a tool app’s manifest with what a person sees.", 
     pairs:[
      ["`\"short_name\": \"Tools\"`", "The word under the icon", "Choose a short word, or the phone will cut it off."],
      ["`\"display\": \"standalone\"`", "No address bar at the top", "Without the address bar, the app looks like the other apps on the phone."],
      ["`\"purpose\": \"maskable\"`", "An icon that fits in a circle", "The phone may cut the edges of this icon to make it round."],
      ["`\"start_url\": \"./\"`", "The tool list, right after the tap", "The app starts in its own folder, where the page with the list is."]
     ]},
    {id:"t2u12-l8-x3", type:"order", after:5, q:"A web app has a network-first service worker. Someone opens the app offline, a day after the first visit. Put the steps in order.", 
     items:[
      {t:"The browser asks for the page of the app", why:"Someone tapped the icon, so the browser needs the page."},
      {t:"The service worker tries the network", why:"A network-first service worker always tries the network before it looks for a copy."},
      {t:"`fetch` stops with an error", why:"The phone has no connection, so `fetch` can’t get the page."},
      {t:"`catch` takes the saved copy from the cache", why:"The copy was saved during an earlier visit."},
      {t:"The page opens and reads the list from `localStorage`", why:"Now `app.js` can run, and `localStorage` works offline too."}
     ]},
    {id:"t2u12-l8-x4", type:"mcq", after:4, q:"A service worker saves the files in its list `FILES` with `addAll`. `FILES` contains `\"styles.css\"`, but the file is called `style.css`. What happens at the first visit?", 
     options:[
      {t:"All files are saved except the stylesheet, so the app looks plain offline", why:"That would be nice, but `addAll` only works if every file is found."},
      {t:"The browser notices the small typo and saves `style.css` in its place", why:"A browser doesn’t guess file names, so it won’t see what you meant."},
      {t:"The app stops working, also when there is a connection", why:"With a connection, the page loads its files as usual. Only the offline part is missing."},
      {t:"No file at all is saved, and the app doesn’t open without a connection", ok:true, why:"If one file is missing, `addAll` doesn’t save any of them. Correct the name and visit the page again."}
     ]},
    {id:"t2u12-l8-x5", type:"sort", after:5, q:"Where is it stored: in `localStorage` or in the cache for the app’s files?", 
     buckets:["`localStorage`", "The cache"], 
     items:[
      {t:"The name of the person who has the ladder", b:0, why:"Somebody typed this name into the app, so it’s data."},
      {t:"`rules.js`", b:1, why:"`rules.js` is one of the files that the app is made of."},
      {t:"The picture `icon-192.png`", b:1, why:"The app needs this picture, so it’s one of the files saved in the cache."},
      {t:"The date when the saw is due back", b:0, why:"Somebody typed this date into the app, so it’s data."},
      {t:"`style.css`", b:1, why:"This file is a part of the app, and it’s the same for everyone."}
     ]},
    {id:"t2u12-l8-x6", type:"mcq", after:8, 
     q:"An app has a network-first service worker. You change a color in `style.css` and publish it. Then someone opens the app with a good connection. What does this person see?", 
     options:[
      {t:"The new color, right away", ok:true, why:"The service worker asks the network first, so this person gets the new file. It also puts the new file into the cache."},
      {t:"The old color until the app is deleted and installed again", why:"This can happen if a service worker looks in the cache first. A network-first one asks the network first."},
      {t:"The old color until you change the name of the cache in `sw.js`", why:"Some other service workers need this step, but a network-first one doesn’t."},
      {t:"No colors at all, because the copy doesn’t match the new file", why:"The app never compares the two files. It uses the new one."}
     ]},
    {id:"t2u12-l8-x7", type:"explain", after:5, q:"Explain to someone who doesn’t write code how the app can open without a connection.", size:"2–3 sentences", 
     model:"When you open the app for the first time, it puts a copy of its own pages on your phone. The next time, a small helper looks for the newest version on the internet. If there is no connection, it gives you the copy, and your list is on the phone anyway.", 
     points:["Says that a copy of the app’s files is on the phone", "Says that this happens at a visit with a connection", "Says that the copy is used when there is no connection"]}
   ], 
   apply:{intro:"Make your own app ready for a home screen.", 
    tasks:[
     {t:"Icon, manifest, offline", 
      how:[
       "Make three icons and upload them to the folder `icons`.",
       "Add the manifest and the four lines in the `<head>`.",
       "Add `sw.js`, with its own name for the box, and the three lines at the end of `app.js`.",
       "Put the app on a home screen and test it in airplane mode."
      ], write:"Offline test on (device): …\nWhat I saw: …"}
    ], proof:"Both apps open in airplane mode with their data, and at least one has its icon on a home screen."}, 
   read:[{book:"mdn", where:"CSS layout → “CSS grid layout”"}, {book:"ghdocs", where:"Repositories → Working with files → “Adding a file to a repository”"}], 
   sources:[
    {t:"MDN Web Docs: Using Service Workers", url:"https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers"},
    {t:"MDN Web Docs: Making PWAs installable", url:"https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable"},
    {t:"web.dev, Learn PWA: Web app manifest", url:"https://web.dev/learn/pwa/web-app-manifest"},
    {t:"Apple, iPhone User Guide: Turn a website into an app in Safari on iPhone", url:"https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios"}
   ]},
  {id:"t2u12-l9", title:"Watch someone use it, and say nothing", minutes:75, 
   hook:{q:"While Apple’s Lisa computer was being tested, some people got stuck at a button with the words “Do It”. How did they read it?", 
    options:["As “Do 1t”, a secret code", "As “dolt”, a word for a stupid person", "As the name of the program", "They didn’t see it at all"], answer:1, 
    reveal:"**As “dolt”.** On that screen, the space was easy to miss, and a capital I looked like a small l. One tester was rather angry, and asked why the software was calling people that. The button became “OK”. The makers knew what the words said, so they never saw the problem. In this lesson you find your own “dolt” by watching one person."}, 
   goals:[
    "Plan a short test with one person and three tasks",
    "Watch and take notes without helping",
    "Sort what you saw into must fix, could fix and later",
    "Turn notes into small changes in the code, with tests"
   ], 
   learn:[
    {h:"The insulting button", 
     body:[
      {lead:"In the early 1980s, Apple’s Lisa team watched people try their new computer."},
      "Larry Tesler ran many of these tests. When the program needed an answer, it showed two buttons, *Cancel* and *Do It*. Some people got stuck there, and nobody knew why. Andy Hertzfeld, who worked at Apple at that time, tells how one tester became angry. Asked about the problem, the tester wanted to know why the software was calling people a dolt.",
      "The team changed it to *OK*. A search in the code would never have found this problem, because nothing in the code was wrong. Only a new pair of eyes could see it.",
      "You are in the same position now. You know exactly where every button is. You can’t use your app for the first time again. So you need someone who can."
     ]},
    {h:"One person, three tasks", 
     body:[
      "Ask someone who hasn’t seen the app. It can be a coworker, a friend or an aunt. A child can also be a great tester, if a parent agrees. One person already shows you a lot. You learn more about [[usability-test|usability tests]] in {{small-budget-testing}}.",
      "Write three tasks from real life. Don’t use the words that are on your buttons, because then you give the answer away.",
      {table:[
        ["Gives it away", "Better"],
        ["Tap “Add tool” and type a name.", "You have bought a rake. Put it in the list."],
        ["Use “Lend a tool” for the rake.", "A friend takes the rake until Saturday."],
        ["Find the overdue tools.", "Is there anybody whom you should ask for a tool today?"]
       ]},
      "Use sample names, and put about fifteen tools in the list before the test. An app with two tools always looks easy."
     ]},
    {h:"Say nothing", 
     body:[
      "Read this to your person before you start:",
      {ex:"Thank you for helping me. I’m testing the app, not you. If something is hard, that’s the app’s mistake, and it helps me a lot. Please say aloud what you’re thinking. I’ll be quiet, and I won’t help. You can stop whenever you like.", label:"What to say at the start"},
      "Then give the first task, and close your mouth. This is the hard part. Your friend looks for a button, and it’s *right there*. Your finger wants to point. Put your hands in your pockets.",
      "If they ask, “Do I tap here?”, answer with a question: “What would you do if I weren’t here?” Users at home don’t have you next to them.",
      {fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"u12t1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"20\" y=\"8\" width=\"300\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"29\" text-anchor=\"middle\">Give one task</text><text class=\"s\" x=\"170\" y=\"47\" text-anchor=\"middle\">in everyday words</text><path class=\"d-ink\" d=\"M170 60L170 82\" stroke-width=\"2\" marker-end=\"url(#u12t1)\"/><rect class=\"d-gold\" x=\"20\" y=\"86\" width=\"300\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"107\" text-anchor=\"middle\">Watch, and say nothing</text><text class=\"s\" x=\"170\" y=\"125\" text-anchor=\"middle\">Where do they stop? What do they say?</text><path class=\"d-ink\" d=\"M170 138L170 160\" stroke-width=\"2\" marker-end=\"url(#u12t1)\"/><rect class=\"d-gold\" x=\"20\" y=\"164\" width=\"300\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"185\" text-anchor=\"middle\">Write what you see</text><text class=\"s\" x=\"170\" y=\"203\" text-anchor=\"middle\">not what you think about it</text><path class=\"d-ink\" d=\"M170 216L170 238\" stroke-width=\"2\" marker-end=\"url(#u12t1)\"/><rect class=\"d-sage\" x=\"20\" y=\"242\" width=\"300\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"265\" text-anchor=\"middle\">Choose one to three changes</text><text class=\"s\" x=\"170\" y=\"284\" text-anchor=\"middle\">change them, test them,</text><text class=\"s\" x=\"170\" y=\"300\" text-anchor=\"middle\">and watch the next person</text></svg>", 
       alt:"Four steps. Give one task in everyday words. Watch and say nothing: where do they stop, what do they say? Write what you see, not what you think about it. Choose one to three changes, make them, test them, and watch the next person.", cap:"One round. You can repeat it with a new person."}
     ]},
    {h:"Notes that help", 
     body:[
      "Write what you **see** and **hear**. Keep your explanation for later.",
      {table:[
        ["An opinion", "A note"],
        ["The tester doesn’t like the list.", "Scrolls down and up twice. “Where is the saw?”"],
        ["The date is confusing.", "Waits, then asks, “Is that the day I take it?”"],
        ["The app is good.", "Task 1: done, no stop. Task 2: done after one wrong tap."]
       ]},
      "After the test, ask two questions: “What was the hardest moment?” and “What did you expect to happen there?” Then say thank you."
     ]},
    {h:"Notes from two tests", 
     body:[
      "Here are notes as they could look after two tests of our example app:",
      {ex:"Tester 1, task 3 (Who has the saw?): scrolls through 15 tools, twice. “Can’t I just type it?”\nTester 2 uses the keyboard. After Return, presses Tab and is at the top of the page again. “Where am I?”\nMonday morning: the app is still open from Sunday. The drill was due back on Sunday. The app doesn’t say “Overdue”.\nTester 2: “Green is boring. Make it blue!”", label:"Example: the notes", mono:true},
      {h:"Your turn 1"},
      "Sort the four notes: **must fix** (someone can’t do the job, or gets a wrong answer), **could fix**, or **later**."
     ]},
    {h:"Check Your turn 1", 
     body:[
      {table:[
        ["Note", "Decision", "Reason"],
        ["Searching 15 tools", "Must fix", "“Who has it?” is the one job of the app"],
        ["Lost with the keyboard", "Must fix", "Some people can’t use a mouse or a touchscreen"],
        ["Yesterday’s date", "Must fix", "The app gives a wrong answer"],
        ["Blue, not green", "Later, or never", "It’s taste. Nobody was stopped"]
       ]},
      "Notice what the first tester asked for: a place to type. Nobody said “sort by date” or “add pages”. Repair the problem that you saw, and don’t add three more ideas."
     ]},
    {h:"Fix 1: search", 
     body:[
      "In `index.html`, change two places in the box **All tools**:",
      {code:"      <h2 id=\"list-title\" tabindex=\"-1\">All tools</h2>\n      <label for=\"search\">Search tools or borrowers</label>\n      <input id=\"search\" type=\"search\" autocomplete=\"off\">", lang:"html", label:"index.html: in place of <h2>All tools</h2>"},
      {code:"      <p id=\"summary\" aria-live=\"polite\"></p>", lang:"html", label:"index.html: in place of <p id=\"summary\"></p>"},
      "In `rules.js`, put these two functions in place of the old `summary`:",
      {code:"function matches(tool, searchText) {\n  const wanted = searchText.trim().toLowerCase();\n  return tool.name.toLowerCase().includes(wanted) || tool.borrower.toLowerCase().includes(wanted);\n}\n\nfunction summary(shown, total) {\n  if (total === 0) {\n    return \"No tools yet. Add your first one above.\";\n  }\n  return `Showing ${shown} of ${total} tools`;\n}", lang:"js", label:"rules.js: in place of summary"},
      "`includes` is `true` if one text is somewhere inside another. An empty search is inside every text, so an empty field shows all tools.",
      "In `app.js`, find the two new parts of the page:",
      {code:"const listTitle = document.querySelector(\"#list-title\");\nconst searchBox = document.querySelector(\"#search\");", lang:"js", label:"app.js: under const dueDate"},
      {code:"function showList() {\n  const today = toDateText(new Date());\n  const found = tools.filter((tool) => matches(tool, searchBox.value));\n  toolList.textContent = \"\";\n  for (const tool of overdueFirst(found, today)) {\n    toolList.append(makeItem(tool, today));\n  }\n  listSummary.textContent = summary(found.length, tools.length);\n}", lang:"js", label:"app.js: in place of showList"},
      "First `filter` keeps the tools that match. Then late tools go first, as before. In `addTool`, add one line under `addForm.reset();`. It empties the search, so that the new tool can’t be hidden:",
      {code:"  searchBox.value = \"\";", lang:"js", label:"app.js: in addTool, under addForm.reset();"}
     ]},
    {h:"Fix 2 and 3: focus and a new day", 
     body:[
      "When someone taps **Return**, that button disappears, and the keyboard loses its place. So we give it a new one: the title of the list. In `returnTool`, add this as the last line:",
      {code:"  listTitle.focus();", lang:"js", label:"app.js: in returnTool, as the last line"},
      "`tabindex=\"-1\"` on the title, which you added in fix 1, makes this possible. Code can put the [[focus-indicator|focus]] there, but the Tab key doesn’t stop at it.",
      "The list is now also built while someone is choosing a tool. So the drop-down list must remember the choice:",
      {code:"function showChoices() {\n  const chosen = toolChoice.value;\n  toolChoice.textContent = \"\";\n  toolChoice.append(new Option(\"Choose a tool\", \"\"));\n  for (let i = 0; i < tools.length; i++) {\n    if (!isLent(tools[i])) {\n      toolChoice.append(new Option(tools[i].name, i));\n    }\n  }\n  toolChoice.value = chosen;\n}", lang:"js", label:"app.js: in place of showChoices"},
      "And Monday morning? The app must read today’s date again when someone comes back to it. Put these two lines under `backupFile.addEventListener(…)`:",
      {code:"searchBox.addEventListener(\"input\", showList);\ndocument.addEventListener(\"visibilitychange\", openSavedList);", lang:"js", label:"app.js: under backupFile.addEventListener"},
      {list:[
        "`\"input\"` happens at every letter that you type, so the list follows your typing.",
        "`\"visibilitychange\"` happens when you leave the page and when you come back. Then `openSavedList` reads the list and the date again."
       ]}
     ]},
    {h:"Tests for the new rule", 
     body:[
      "The new rule needs tests too. In `tests.js`, put these lines above `// What people type`:",
      {code:"// Search\ncheck(\"search ignores capitals and spaces\", matches(ladder, \" LAD \"), true);\ncheck(\"search finds a borrower\", matches(ladder, \"aoi\"), true);\ncheck(\"an empty search finds everything\", matches(drill, \"\"), true);\ncheck(\"search can find nothing\", matches(drill, \"saw\"), false);", lang:"js", label:"tests.js: above // What people type"},
      {h:"Your turn 2"},
      "The names in this app are sample data.",
      {ol:[
        "Commit the four files, and open your tests page. You read **29 of 29 tests passed**.",
        "Type `aoi` in the search field. You see only the tools that Aoi has, and *Showing 1 of 3 tools*, or your own numbers.",
        "Return a tool with the keyboard only: [[kbd:Tab]] to the button, then [[kbd:Enter]]. A thick line appears around **All tools**.",
        "Repeat the task that stopped your person. If you can, ask a new person."
       ]},
      {tip:"One change at a time, one commit at a time. If something breaks, you know which change it was."}
     ]},
    {h:"Now your own app", 
     body:[
      "Test your own app with one real person and three tasks. If nobody is near you, do a “stranger test”: wait two days, take another device, and do the three tasks yourself, very slowly, speaking aloud. It’s weaker, but it still finds things.",
      "How many people do you need? Jakob Nielsen, a usability expert, recommends small rounds with about five people, and then a new round after the repairs. A study from 2003 showed that five people can also miss a lot. So don’t think “I tested it, it’s perfect”. Think “I found some problems, and I’ll look again”.",
      "**Done looks like this:** notes with at least five things that you saw or heard, a decision for each one, and one to three changes in the code."
     ]},
    {h:"Where you’ll see this", 
     body:[
      {list:[
        "**On doors:** if a door has a sign that says “PUSH”, someone probably watched people pull it.",
        "**In a new job:** in your first week, you see what everybody else no longer sees. Write it down.",
        "**In instructions:** give your recipe to a friend, and watch. The missing step appears at once."
       ]}
     ]},
    {h:"Common mistakes", 
     body:[
      {table:[
        ["Mistake", "Better"],
        ["Explaining the app before the test", "Give a task, not a tour"],
        ["“Do you like it?”", "“Please do this task”"],
        ["Helping after three seconds", "Count slowly to thirty first"],
        ["Changing ten things after one test", "Repair the one to three worst problems"]
       ]}
     ]},
    {h:"Key terms", body:[{terms:["usability-test", "think-aloud-test", "focus-indicator", "regression-test"]}]}
   ], 
   try:[
    {id:"t2u12-l9-x1", type:"mcq", after:1, q:"Your recipe app has a button “New recipe”. Which task is best for a test?", 
     options:[
      {t:"Please tap the button “New recipe” and fill in the three fields below it", why:"You’re telling the person what to do step by step, so you won’t learn if they would find the button."},
      {t:"A friend has just told you how to make a good soup. Keep it for later.", ok:true, why:"The person can imagine this situation, and the task doesn’t use the words on the screen."},
      {t:"Please look at the app and tell me honestly if you like how it looks", why:"You’re asking for an opinion, and friends are often too polite to tell you about problems."},
      {t:"How would you improve the button at the top of my recipe app?", why:"This question turns the person into a designer. Watch what they do first."}
     ]},
    {id:"t2u12-l9-x2", type:"sort", after:3, q:"Which lines are useful notes, and which are opinions?", 
     buckets:["A note", "An opinion"], 
     items:[
      {t:"Taps the title three times. Nothing happens.", b:0, why:"You saw this happen. The title seems to look like a button."},
      {t:"This tester is not good with phones.", b:1, why:"This line judges the person, and it hides the problem in the app."},
      {t:"“Is it saved now?”", b:0, why:"You wrote down the person’s own words. A message is probably missing."},
      {t:"The tester loved it!", b:1, why:"“Loved” is your explanation. Write down what the tester did or said."},
      {t:"Task 2: finished after 40 seconds, one wrong tap", b:0, why:"You measured this, so you can compare it with the next person."}
     ]},
    {id:"t2u12-l9-x3", type:"mcq", after:2, q:"During the test, the tester asks, “Should I press Enter now?” What do you say?", 
     options:[
      {t:"“Yes, exactly, and after that you only need to choose the date.”", why:"Now you’re giving the instructions, and you won’t learn if the app is clear without you."},
      {t:"“No, that’s wrong, please think about it a little more.”", why:"You’re judging the person and helping at the same time. People may feel that they are being tested."},
      {t:"“Good question. What would you do if I weren’t sitting here?”", ok:true, why:"You’re friendly, and the tester still decides alone. So you see what a user at home would do."},
      {t:"Nothing at all, and you look out of the window until the test goes on", why:"It’s right to be quiet while a person works, but a direct question needs a kind answer."}
     ]},
    {id:"t2u12-l9-x4", type:"sort", after:5, q:"Tests of a study log gave these results. Must fix, or later?", 
     buckets:["Must fix", "Later or never"], 
     items:[
      {t:"The total for the week counts Sunday twice", b:0, why:"The total for the week is the main thing people want to know, and the app gets it wrong."},
      {t:"One person wants a rounder font", b:1, why:"A rounder font is a matter of taste, and the old one didn’t stop anybody."},
      {t:"Two people couldn’t find how to save", b:0, why:"These two people couldn’t do what the app is made for."},
      {t:"Someone suggests a version for smart watches", b:1, why:"A version for watches is a big new idea, so put it on the later list."},
      {t:"With a screen reader, the date field has no name", b:0, why:"Some people can’t use the app at all if they don’t know what this field is for."}
     ]},
    {id:"t2u12-l9-x5", type:"mcq", after:6, q:"What does `matches(tool, \"\")` give, and what does it mean for the list?", 
     options:[
      {t:"`true`, so all tools are shown when the search field is empty", ok:true, why:"Every text contains the empty text, so the app doesn’t hide any tools until someone types."},
      {t:"`false`, so the list is empty until someone types a name", why:"`includes(\"\")` is always `true`, so an empty search field doesn’t hide anything."},
      {t:"An error, because a search needs at least one letter to work", why:"The search also works with empty text, and the tests check this."},
      {t:"`null`, so the app shows a message that asks for a word", why:"`matches` can only give `true` or `false`."}
     ]},
    {id:"t2u12-l9-x6", type:"spot", after:2, q:"A learner reads this text to a tester. Tap the parts that should be removed.", ask:"should go", 
     parts:[
      {t:"Thanks for helping me.", flag:false, why:"It’s kind to start with a thank-you."},
      " ",
      {t:"It’s really easy, my little brother did it in a minute.", flag:true, why:"If the tester has a problem now, they’ll feel stupid and may hide it."},
      " ",
      {t:"I’m testing the app, not you.", flag:false, why:"This sentence helps people relax."},
      " ",
      {t:"The green button at the bottom adds a book.", flag:true, why:"You’re giving a tour here, but you wanted to see if they find the button themselves."},
      " ",
      {t:"Please say aloud what you’re thinking.", flag:false, why:"When people think aloud, you can understand what they do."},
      " ",
      {t:"You can stop at any time.", flag:false, why:"It’s fair to tell people this, and it’s true."}
     ]},
    {id:"t2u12-l9-x7", type:"explain", after:0, 
     q:"Suppose a friend says, “I tested my app for two hours, and I didn’t find any problems. I don’t need other people.” What do you answer?", size:"2–4 sentences", 
     model:"You built it, so you know what every button means and where it is. You can’t see it for the first time again. Apple’s team didn’t notice that “Do It” looked like “dolt” until someone new sat in front of it. Ask one person to do three tasks, and watch.", 
     points:["Says that the maker already knows how the app works", "Says that a new person sees other things, perhaps with an example", "Suggests a small test with tasks"]}
   ], 
   apply:{intro:"Watch one person use your own app.", 
    tasks:[
     {t:"One test, three tasks", 
      how:[
       "Write three tasks without the words on your buttons.",
       "Ask one person. Read the text from “What to say at the start”.",
       "Watch, say nothing, and write at least five notes. Don’t write the person’s full name.",
       "Sort the notes, change one to three things, run your tests, and commit."
      ], write:"Task 1: …\nI saw / heard: …\nI will change: …"}
    ], proof:"Five notes with a decision for each, and one to three changes that are now in your repository."}, 
   read:[{book:"mdn", where:"Core learning modules → Accessibility → “What is accessibility?”"}], 
   sources:[
    {t:"Andy Hertzfeld, Folklore.org: “Do It” (on Larry Tesler’s user tests of the Lisa)", url:"https://www.folklore.org/Do_It.html"},
    {t:"Computer History Museum: Oral history of Lawrence G. “Larry” Tesler", url:"https://archive.computerhistory.org/resources/access/text/2014/08/102746675-05-01-acc.pdf"},
    {t:"Nielsen Norman Group: Why You Only Need to Test with 5 Users", url:"https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/"},
    {t:"Faulkner (2003), Beyond the five-user assumption (PubMed)", url:"https://pubmed.ncbi.nlm.nih.gov/14587545/"}
   ]},
  {id:"t2u12-l10", title:"Publish it, write the README and plan version 2", minutes:75, 
   hook:{q:"In August 1991, a student in Helsinki told an internet group about a free operating system that he was writing. How did he describe it?", 
    options:["As the system that would change the world", "As just a hobby that wouldn’t be big", "As a finished product, ready to sell", "As a secret university project"], answer:1, 
    reveal:"**As just a hobby.** The student was Linus Torvalds, and the hobby became Linux. Today it runs on a huge number of servers and, inside Android, on billions of phones. He didn’t wait until it was perfect. He said what it was, what it wasn’t, and asked people what they wanted. You can do the same today."}, 
   goals:[
    "Check your app with a short list before other people use it",
    "Write a README for users, with what the app doesn’t do",
    "Tell a first user about your app in a clear, honest message",
    "Choose one feature for version 2, build it, and publish it safely"
   ], 
   learn:[
    {h:"Just a hobby", 
     body:[
      {lead:"On August 25, 1991, Linus Torvalds wrote a short message to a group of computer users."},
      "Torvalds was a student at the University of Helsinki, and had been working on a small operating system since April. The message said that it was only a hobby and wouldn’t be big and professional. It said what already worked. Then it asked a question: what would people like to see in it?",
      "Read it again as a plan. It says **what it is**, **what it isn’t**, and **what you want to know**. There is no promise that can’t be kept.",
      "Your app has had a test address since Lesson 5. Today it becomes something that you give to a person."
     ]},
    {h:"The last check", 
     body:[
      "A pilot with thirty years of experience still uses a checklist. Go through this one slowly, on a phone.",
      {table:[
        ["Check", "How"],
        ["All tests pass", "Open `tests.html`"],
        ["The main job works", "Do the done sentence from Lesson 2, word for word"],
        ["It is saved", "Close the browser and open the app again"],
        ["It works offline", "Airplane mode, reload"],
        ["It works with a keyboard", "Tab, Enter and the arrow keys, on a computer"],
        ["Wrong input gets a kind answer", "Spaces, a double name, a photo as a backup"],
        ["No forgotten files", "Look at the file list in the repository"]
       ]},
      "The last line is about privacy. Everything in a public repository can be read by everyone. The **list** in your app isn’t there: it is only in the visitor’s browser. But a **backup file** in the repository would show the names of real people to the world. Never upload one. If you have done it, delete it, and remember that the history still has it ({{gitignore-secrets}})."
     ]},
    {h:"Compare your files", 
     body:[
      "Your repository should have these files:",
      {ex:"tool-library/\n  README.md\n  index.html\n  style.css\n  rules.js\n  app.js\n  tests.html\n  tests.js\n  manifest.webmanifest\n  sw.js\n  icons/\n    icon-180.png\n    icon-192.png\n    icon-512.png", label:"The finished project", mono:true},
      "Is something strange, and you can’t find the reason? The complete `index.html`, `rules.js` and `app.js` are in the Codex: {{app-tool-library-code|The tool library: complete files}}. Compare them with yours, one function at a time. If you want, copy a whole file into your repository. That isn’t cheating. It’s how you find the one line that is different."
     ]},
    {h:"A README for people", 
     body:[
      "The [[readme|README]] is the first page that visitors of your repository see. You wrote one in Unit 10 ({{project-structure}}). This one is for users first.",
      {code:"# Tool library\n\nAn example app: a lending list for shared tools.\nWho has which tool, and when is it due back?\n\nOpen it: https://your-username.github.io/tool-library/\n\n## What it does\n\n- Add, lend and return a tool\n- Show overdue tools first\n- Save by itself in your browser\n- Download and open a backup file\n- Work without a connection after the first visit\n\n## What it doesn't do\n\n- No accounts, no reminders\n- No sharing between devices\n\nYour list stays in your browser. It isn't sent to anyone.\n\n## How it was made\n\nA guided project from Making with Code, Unit 12.\n\n## Test\n\nOpen tests.html. Every line should say \"Pass\".\n\n## Ideas for version 2\n\n- Remove a tool", lang:"txt", label:"README.md"},
      "Put your own username in the address. In a README, a line with `#` is a heading, and a line with `-` is a list item.",
      "Look at the part **What it doesn’t do**. It is your list from Lesson 2. It saves a visitor from looking for something that isn’t there, and it saves you from ten questions.",
      "The part **How it was made** is honest: this app follows a lesson. For your own app, you could write, “My own idea and design. Some functions come from a guided project.”",
      "If other people may use your code, add a license. {{software-licenses}} helps you choose."
     ]},
    {h:"Your turn 1", 
     body:[
      "Write the README for your own app, with the same six parts. Then write a message to your first user. It needs four things: what it does, the address, one honest limit, and one question. Use at most sixty words."
     ]},
    {h:"Check Your turn 1", 
     body:[
      {ex:"Hi! I made the packing list that we talked about: https://your-username.github.io/packing-list/\nIt shows what is still missing, and it works on the plane too. The list stays on your phone, so please download a backup sometimes. After your next trip, could you tell me what you were still looking for?", label:"Example: a message to the first user"},
      "The limit is honest: the list is only on one phone. And the question asks about a real moment, not “Do you like it?”. You will get a story, and stories help you make good plans.",
      "Is your message longer? Look for sentences about how hard you worked. They are true, but your reader needs the address."
     ]},
    {h:"Version 2 starts with a list", 
     body:[
      "Your first user will write back. Some wishes come from you, too. Collect them in one place, for example as **issues** in your repository (Unit 7). Then ask the question from Lesson 2 again: which one helps most with the one job?",
      "Imagine this list of wishes for our example app:",
      {table:[
        ["Wish", "How often?", "Decision"],
        ["The old drill is broken. How do I remove it?", "Two people asked", "Version 2"],
        ["Sort by due date", "Once", "Later"],
        ["Send a message to people who are late", "Every week", "No: it needs a server and phone numbers"]
       ]},
      "One wish becomes version 2. One, not three."
     ]},
    {h:"Version 2: remove a tool", 
     body:[
      "First, think about what could go wrong. If you remove a tool that someone still has, nobody knows where it is. So only a tool **on the shelf** gets the new button. And one wrong tap must not delete anything, so the app asks first.",
      "In `app.js`, put this function above `downloadBackup`:",
      {code:"function removeTool(tool) {\n  if (window.confirm(`Remove ${tool.name} from the list?`)) {\n    tools = tools.filter((other) => other !== tool);\n    update(\"#list-message\", `Removed ${tool.name}.`);\n    listTitle.focus();\n  }\n}", lang:"js", label:"app.js: above the function downloadBackup"},
      "`filter` keeps every tool that is **not** this one. `!==` means *not the same*. Then `update` draws, saves and says it, as always.",
      "In `makeItem`, put this above `return item;`:",
      {code:"  if (!isLent(tool)) {\n    const removeButton = document.createElement(\"button\");\n    removeButton.type = \"button\";\n    removeButton.textContent = `Remove ${tool.name}`;\n    removeButton.addEventListener(\"click\", () => removeTool(tool));\n    item.append(removeButton);\n  }", lang:"js", label:"app.js: in makeItem, above return item;"},
      {h:"Your turn 2"},
      {ol:[
        "Before you change anything, open `tests.html`. Everything passes. This is your safe starting point.",
        "Add the two pieces, and commit with the message `Add: remove a tool`.",
        "Try it: a tool on the shelf has the button **Remove**. A lent tool doesn’t.",
        "Tap **Remove**, and then **Cancel**. Nothing changes. Tap again, and then **OK**.",
        "Open `tests.html` again. Did something old break? This is what tests are for.",
        "In the README, move “Remove a tool” from the ideas to “What it does”."
       ]},
      "If version 2 goes wrong, you can go back. Every commit is a safe copy, and Unit 7 showed how to undo one ({{commits-history}})."
     ]},
    {h:"What you can do, and what comes next", 
     body:[
      {fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"u12p1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"95\" y=\"8\" width=\"150\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"30\" text-anchor=\"middle\">Listen</text><text class=\"s\" x=\"170\" y=\"47\" text-anchor=\"middle\">to one person</text><rect class=\"d-gold\" x=\"182\" y=\"100\" width=\"150\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"257\" y=\"122\" text-anchor=\"middle\">Choose one thing</text><text class=\"s\" x=\"257\" y=\"139\" text-anchor=\"middle\">the others wait</text><rect class=\"d-gold\" x=\"182\" y=\"192\" width=\"150\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"257\" y=\"214\" text-anchor=\"middle\">Build and test</text><text class=\"s\" x=\"257\" y=\"231\" text-anchor=\"middle\">start to finish</text><rect class=\"d-sage\" x=\"95\" y=\"272\" width=\"150\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"294\" text-anchor=\"middle\">Publish</text><text class=\"s\" x=\"170\" y=\"311\" text-anchor=\"middle\">say what is new</text><rect class=\"d-rose\" x=\"8\" y=\"146\" width=\"150\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"83\" y=\"168\" text-anchor=\"middle\">Watch</text><text class=\"s\" x=\"83\" y=\"185\" text-anchor=\"middle\">and say nothing</text><path class=\"d-ink\" d=\"M220 60L250 96\" stroke-width=\"2\" marker-end=\"url(#u12p1)\"/><path class=\"d-ink\" d=\"M257 152L257 188\" stroke-width=\"2\" marker-end=\"url(#u12p1)\"/><path class=\"d-ink\" d=\"M250 244L222 270\" stroke-width=\"2\" marker-end=\"url(#u12p1)\"/><path class=\"d-ink\" d=\"M118 270L90 200\" stroke-width=\"2\" marker-end=\"url(#u12p1)\"/><path class=\"d-ink\" d=\"M90 144L118 62\" stroke-width=\"2\" marker-end=\"url(#u12p1)\"/></svg>", 
       alt:"A circle of five steps: listen to one person in one moment; choose one thing, the others wait; build and test from start to finish; publish and say what is new; watch and say nothing; then listen again.", cap:"Every version goes around the circle once."},
      "If you finished **your own** app, you have planned, built, tested and published a small app. That is a real skill, and you may say so. Be exact when you do:",
      {table:[
        ["Fair to say", "Too much"],
        ["I built and published a small web app with HTML, CSS and JavaScript", "I’m a professional app developer"],
        ["I tested it with one person, and on the devices that I name", "It works for everyone, on every device"],
        ["The tool library is a guided project, and the packing list is my own", "I wrote every line without help"]
       ]},
      "This skill also has limits. Don’t build the things on the right side of this table alone.",
      {table:[
        ["You can build this now", "Get help first"],
        ["Lists, logs, trackers and calculators for one person", "Accounts and passwords"],
        ["Small tools for a club, on one device", "Payments"],
        ["A demo that shows an idea to a developer", "Health data, or data about children"],
        ["", "One list for many people at the same time"]
       ]},
      "For the right side, talk to a web developer. For laws about personal data, ask a data protection office or a lawyer. You will be a good partner in this conversation, because you know the words now.",
      "Unit 13 is optional. There, you see what changes when an AI tool writes the code."
     ]},
    {h:"Now your own app", 
     body:[
      "Finish it: the last check, the README, and the message to one real person. Then take a photo of that person using it, if they agree, or write down the first thing they said. In a year, you’ll be glad that you did.",
      "**Done looks like this:** a stranger can open your address, understand the app without you, use it, and find it again tomorrow with their data in it. And you have a list with the first idea for version 2."
     ]},
    {h:"Where you’ll see this", 
     body:[
      {list:[
        "**In app updates:** “What’s new” is a message to users. The good ones say what changed in plain words.",
        "**In job applications:** a link to **your own** small, finished app shows what you can do. Be ready to explain any line of it.",
        "**At work:** a small tool for one annoying job can come from the person who has that job."
       ]}
     ]},
    {h:"Common mistakes", 
     body:[
      {table:[
        ["Mistake", "Better"],
        ["Waiting until it is perfect", "Give it to one person when the checklist is done"],
        ["A README about you", "A README about what the user can do"],
        ["Building every wish", "One per version"],
        ["A real backup file in the repository", "Keep it on your own device"]
       ]}
     ]},
    {h:"Key terms", body:[{terms:["readme", "github-issue", "regression-test", "app-version-one"]}]}
   ], 
   try:[
    {id:"t2u12-l10-x1", type:"sort", after:1, q:"Which of these may be in a public repository?", 
     buckets:["Fine", "Keep it out"], 
     items:[
      {t:"`tests.html`", b:0, why:"The file contains only sample names, so it doesn’t harm anyone."},
      {t:"`tool-library-2026-12-22.json` with the names of real people", b:1, why:"The names are personal data, and everyone could read them in a public repository."},
      {t:"The icons that you made", b:0, why:"The app needs its icons, and you made them yourself."},
      {t:"A screenshot with sample tools and names", b:0, why:"The picture helps visitors, and it doesn’t show anybody’s real data."},
      {t:"A screenshot of a list with real names", b:1, why:"The names are still personal data when they’re in a picture."},
      {t:"A text file with your GitHub password", b:1, why:"Never put a password in a repository. If it ever happens, change the password at once."}
     ]},
    {id:"t2u12-l10-x2", type:"mcq", after:3, q:"Why does the README have a part “What it doesn’t do”?", 
     options:[
      {t:"To say sorry to the visitors for a project that isn’t finished yet", why:"The app already does its one job, so you don’t have to say sorry for anything."},
      {t:"So that visitors know at once if the app fits what they need", ok:true, why:"Someone who needs accounts can look for another app right away, and nobody is disappointed later."},
      {t:"GitHub publishes a project only if this part is in the README file", why:"GitHub publishes your project without checking what the README says."},
      {t:"To show other developers which work they still have to do for you", why:"Other developers don’t have to do anything for you. Your ideas for later have their own part in the README."}
     ]},
    {id:"t2u12-l10-x3", type:"mcq", after:6, q:"Your study log has five wishes for version 2. Its job: “How many minutes did I study this week?” Which wish comes first?", 
     options:[
      {t:"A dark design, which one friend finds more beautiful", why:"A dark design is a matter of taste, and the number of minutes stays the same."},
      {t:"Correcting a session with a typo, which three people asked for", ok:true, why:"One wrong entry makes the total for the week wrong, and this happens often."},
      {t:"Accounts, so that people can study together in groups", why:"Accounts need a server and security skills, and studying in groups would be a different app."},
      {t:"All five of them, because users don’t like to wait for a long time", why:"If you start all five, nothing will be finished for a long time. Choose one."}
     ]},
    {id:"t2u12-l10-x4", type:"order", after:7, q:"You add a feature to an app that people already use. Put the steps in order.", 
     items:[
      {t:"Run the tests: everything passes", why:"If all tests pass now, you know that you’re starting with an app that works."},
      {t:"Ask what could go wrong with the feature", why:"The answer changes the code that you write. For example, you may add a question before something is deleted."},
      {t:"Write the code for this one feature", why:"Work on this one feature from start to finish before you begin another."},
      {t:"Run the tests again, and try the feature by hand", why:"The tests show you if something old broke. When you try the feature by hand, you find new problems."},
      {t:"Publish, and tell people what is new", why:"You update the README and write the message at the end, when everything works."}
     ]},
    {id:"t2u12-l10-x5", type:"mcq", after:7, q:"Why does a tool that somebody has get no **Remove** button?", 
     options:[
      {t:"`filter` can only remove objects that have an empty borrower", why:"`filter` could remove any object, so the code isn’t the reason."},
      {t:"The button would be too close to the Return button on a phone", why:"You could move the button with CSS. The real reason is about the data."},
      {t:"The app would forget the tool, and also the person who has it", ok:true, why:"The app would delete the borrower’s name together with the tool. Return the tool first, and then remove it."},
      {t:"Removing it would also delete the name of this person in the phone’s contacts", why:"The app can’t get to the contacts in the phone, so it can’t delete anything there."}
     ]},
    {id:"t2u12-l10-x6", type:"spot", after:5, q:"This is a message to a first user. Tap the parts that you would take out or change.", ask:"should change", 
     parts:[
      {t:"Hi, here is the plant log that we talked about.", flag:false, why:"The reader knows at once what you’re sending."},
      " ",
      {t:"I worked on it for five weeks and slept very little.", flag:true, why:"This sentence is about you. The reader needs to know what the app does."},
      " ",
      {t:"It shows which plants need water today.", flag:false, why:"The reader learns what the app is for."},
      " ",
      {t:"It never loses anything.", flag:true, why:"You can’t promise this, because the list is only in one browser. Say that a backup is a good idea."},
      " ",
      {t:"What was the last plant that you forgot, and would this have helped?", flag:false, why:"This question asks the user for a real story."}
     ]},
    {id:"t2u12-l10-x7", type:"explain", after:8, 
     q:"Suppose a friend who runs a small gym has seen your app. “Great! Can you make one where my members log in, pay, and write down their injuries?” What do you answer?", size:"3–4 sentences", 
     model:"Thank you! But I can’t build that safely. Logging in and paying need security skills and a server, and injuries are health data, which has strict laws in many countries. For payments and accounts, look for a ready-made service for gyms, or ask a web developer. I could make a small tool for you alone, for example a list of the equipment that needs repair.", 
     points:["Says no clearly to accounts, payments or health data", "Gives a reason", "Says who to ask, or offers something small and safe"]}
   ], 
   apply:{intro:"Give your app to one person.", 
    tasks:[
     {t:"Publish version 1", 
      how:[
       "Do the last check on a phone. Write down what you repaired.",
       "Write the README with its six parts.",
       "Send your message to one real person.",
       "Write down three ideas for version 2, and choose one."
      ], write:"Address: …\nFirst user: (first name only)\nWhat they said: …\nVersion 2: …"}
    ], proof:"A public address, a README, one real user, and a first idea for version 2."}, 
   read:[
    {book:"missing", where:"“Packaging and Shipping Code”", note:"How bigger projects do what you did today."},
    {book:"ghdocs", where:"GitHub Pages → “Creating a GitHub Pages site” and “GitHub Pages limits”"}
   ], 
   sources:[
    {t:"Linus Torvalds, message to comp.os.minix (August 25, 1991), posted again for its 30th anniversary", url:"https://lore.kernel.org/lkml/30th.anniversary.repost@klaava.Helsinki.FI/"},
    {t:"The same message and the replies, comp.os.minix archive", url:"https://groups.google.com/g/comp.os.minix/c/dlNtH7RRrGA"},
    {t:"GitHub Docs: About the repository README file", 
     url:"https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"}
   ]}
 ], 
 bank:[
  {id:"t2u12-q01", lesson:"t2u12-l1", level:1, q:"Which sentence describes a problem, and not a solution?", 
   options:[
    {t:"We need an app with photos for the choir", why:"This sentence names an app and a feature, but nobody knows yet what goes wrong."},
    {t:"When I leave choir practice, I can’t remember which songs to learn", ok:true, why:"This sentence names a person, a moment and an obstacle."},
    {t:"The choir should have a website with a calendar and a login", why:"A website is one possible answer, but the sentence doesn’t say what the problem is."},
    {t:"It would be modern to have the songs on a phone", why:"“Modern” is only an opinion. The sentence doesn’t say what goes wrong."}
   ]},
  {id:"t2u12-q02", lesson:"t2u12-l1", level:1, q:"What are the three parts of the problem sentence in this lesson?", 
   options:[
    {t:"A color, a name and an icon", why:"Colors, names and icons belong to the look of an app, and that comes much later."},
    {t:"A person, a moment and an obstacle", ok:true, why:"When you know who has the problem, when it happens and what is in the way, you can decide what helps."},
    {t:"An idea, a price and a market", why:"You’d find an idea, a price and a market in a business plan."},
    {t:"A question, an answer and a test", why:"These words are useful in other places, but they aren’t the parts of this sentence."}
   ]},
  {id:"t2u12-q03", lesson:"t2u12-l1", level:2, q:"You want to help a friend who runs a bakery. Which question is best for the start?", 
   options:[
    {t:"What went wrong the last time you ordered flour?", ok:true, why:"Your friend will tell you about something that really happened, and you’ll see where the obstacle is."},
    {t:"Would you pay for an app?", why:"People can only guess the answer, and a friend wants to be kind to you."},
    {t:"Don’t you think that ordering by phone is old and slow?", why:"You’re telling your friend what to think, so you won’t learn anything from the answer."},
    {t:"Which functions should a perfect bakery app have in your opinion?", why:"Your friend bakes bread and doesn’t design apps. Ask about a normal day in the bakery."}
   ]},
  {id:"t2u12-q04", lesson:"t2u12-l1", level:2, q:"For which job is paper better than an app?", 
   options:[
    {t:"A list of plants that need water on different days, all year", why:"This job repeats all year, and the dates change. An app can work them out for you."},
    {t:"Lending books to other people every week", why:"You lend books again and again, and you need to know the dates."},
    {t:"One list of who brings which dish to Friday’s dinner", ok:true, why:"The dinner happens only once, and everyone can read the same sheet of paper."},
    {t:"The minutes that you practice the guitar every evening", why:"You practice every evening, and you want to see the totals."}
   ]},
  {id:"t2u12-q05", lesson:"t2u12-l1", level:3, 
   q:"Suppose someone asks you, a beginner, for an app where twenty teachers write notes about pupils who are ill. What do you do?", 
   options:[
    {t:"Build it, but keep the address secret so that nobody finds it", why:"A secret address doesn’t lock anything, so the pupils’ data would still be in danger."},
    {t:"Build it with first names only, because then no rule applies", why:"Even with only a first name, an illness can still show who the child is."},
    {t:"Stop, and ask a data protection office before you write code", ok:true, why:"This app would have health data, children and many users. You need an expert for each of these."},
    {t:"Start with the login page, because it’s the safest part", why:"Mistakes in the login are the most dangerous ones of all."}
   ]},
  {id:"t2u12-q06", lesson:"t2u12-l1", level:3, 
   q:"You ask someone about gardening. The first answer is, “I’d love a gardening app!” The second is, “Last spring I planted the beans too early again, because I’d lost my note.” Which answer is more useful?", 
   options:[
    {t:"The first one, because it shows that this person would use the app", why:"This person is making a friendly prediction, but doesn’t tell you what goes wrong."},
    {t:"The second one, because it tells about something that really happened", ok:true, why:"You learn when it happened (in spring) and what the obstacle was (a lost note)."},
    {t:"Neither, because one person isn’t enough for a decision", why:"One person with a real problem is a fine start for a first small app."},
    {t:"The first one, because it already says that it should be an app", why:"An app is a solution. You decide on that after you understand the problem."}
   ]},
  {id:"t2u12-q07", lesson:"t2u12-l2", level:1, q:"What is version 1 of an app?", 
   options:[
    {t:"A drawing of the app that is made before anyone writes code", why:"A drawing like this is called a sketch. People can already use version 1."},
    {t:"The smallest version that really helps one person do the job", ok:true, why:"Version 1 does its one job completely, and it doesn’t do anything else."},
    {t:"The version with all the features, but with some mistakes left", why:"It would take very long to build all the features, and the mistakes would be hard to find."},
    {t:"A free version that is replaced by a paid one after a month", why:"Version 1 can be free or cost money. The price doesn’t matter here."}
   ]},
  {id:"t2u12-q08", lesson:"t2u12-l2", level:1, q:"A plan for an app has two lists, “does” and “doesn’t”. What is the “doesn’t” list for?", 
   options:[
    {t:"To show the mistakes that the app still has", why:"You repair mistakes when you find them. This list is about your own choices."},
    {t:"To remember what users are not allowed to do", why:"The list is for you. It doesn’t give any rules to your users."},
    {t:"To write down which features you decided to leave out", ok:true, why:"When your decisions are written down, you don’t have to discuss them again next week."},
    {t:"To explain to a teacher why the project isn’t finished yet", why:"A small app can be completely finished, even if there are many things that it doesn’t do."}
   ]},
  {id:"t2u12-q09", lesson:"t2u12-l2", level:2, q:"An app answers: “When did I last change the water filter?” Which feature belongs in version 1?", 
   options:[
    {t:"Save the date when you last changed the filter", ok:true, why:"Without this date, the app can’t answer the question."},
    {t:"Compare the prices of new filters in the shops nearby", why:"Comparing prices is a different job."},
    {t:"A photo of the filter from three different sides", why:"You can look at the filter itself, and a photo doesn’t tell you when you changed it."},
    {t:"A choice of five languages for the buttons", why:"Only one person uses this app, so one language is enough."}
   ]},
  {id:"t2u12-q10", lesson:"t2u12-l2", level:2, q:"A “done” sentence says when an app is finished. Which one is the best?", 
   options:[
    {t:"The app is modern, fast and easy for everybody to use", why:"Nobody can check “modern” or “easy” with a clear yes or no."},
    {t:"A user can add a book in the shop, and it’s in the list at home", ok:true, why:"You can try this and see if the book appears in the list at home."},
    {t:"All the code is written, and there is no line left to type", why:"You can finish all the code and still have an app that doesn’t help anyone."},
    {t:"Three of my friends say that they like the new app", why:"Friends are polite, so watch what they can do with the app."}
   ]},
  {id:"t2u12-q11", lesson:"t2u12-l2", level:3, 
   q:"Suppose a running club wants an app that shows who runs on Sunday. In version 1, the organizer types the names. Then someone says, “Let people sign up on their own phones!” What is the best answer for now?", 
   options:[
    {t:"Yes, because an app without sign-up doesn’t help anyone at all", why:"The app already helps the organizer, who can see all the names in one place."},
    {t:"Yes, but only for the runners who promise to be careful with it", why:"You’d still need a server and security, even if everybody promises to be careful."},
    {t:"No, and we shouldn’t talk about features again until next year", why:"Good ideas are always welcome. You can write them on a list."},
    {t:"Later, because it needs a server, accounts and much more work", ok:true, why:"The organizer can already do the job without this feature. With it, the project would be much bigger."}
   ]},
  {id:"t2u12-q12", lesson:"t2u12-l2", level:3, 
   q:"You cut “save the list” from version 1 to finish earlier. The app shows today’s tasks and forgets them at night. Was this a good cut?", 
   options:[
    {t:"No, because a list that is gone tomorrow helps nobody", ok:true, why:"The app has to remember the tasks to do its one job, so saving belongs in version 1."},
    {t:"Yes, because fewer features are always the better choice for a first version", why:"A small version is only good if people can still do the job with it."},
    {t:"Yes, because users can take a photo of the screen every evening", why:"If people need a trick every evening, the app doesn’t help them enough."},
    {t:"No, because every app must also have accounts before it can save", why:"An app can save data on the device without any accounts."}
   ]},
  {id:"t2u12-q13", lesson:"t2u12-l3", level:1, q:"What should you write in the boxes of a sketch?", 
   options:[
    {t:"The words “text here”, so that nobody reads too much into them", why:"If every box says “text here”, you won’t notice problems with the words."},
    {t:"The names of the colors that you want to use later", why:"You choose the colors at the end, so they don’t belong in the boxes of a sketch."},
    {t:"The real words that people will read, such as “Due back”", ok:true, why:"When you read the real words, you see if something is missing or unclear."},
    {t:"The HTML code of each element, so you can copy it afterward", why:"You draw a sketch for people to look at. It should take minutes, not hours."}
   ]},
  {id:"t2u12-q14", lesson:"t2u12-l3", level:1, q:"What is an empty state?", 
   options:[
    {t:"What people see on a screen when there is no data yet", ok:true, why:"Every new user sees this screen first, so it should say what to do."},
    {t:"A page that didn’t load, because the connection was too slow", why:"A page that doesn’t load is a different problem. You plan an empty state yourself."},
    {t:"A form in which someone forgot to fill in a field", why:"The person needs an error message in that case."},
    {t:"The white space between two boxes on the screen", why:"The space between two boxes is part of the layout."}
   ]},
  {id:"t2u12-q15", lesson:"t2u12-l3", level:2, q:"You write this path: open the app, type “Milk”, tap Add. What is missing?", 
   options:[
    {t:"The color of the button that you tap at the end", why:"A path lists what people do and see. The color of a button doesn’t change that."},
    {t:"The name of the shop where you want to buy the milk", why:"You can add milk to a list without choosing a shop."},
    {t:"A step where you log in with a user name and a long password", why:"If a list is only on one device, you don’t need a login."},
    {t:"What you see after the tap, so that you know it worked", ok:true, why:"A path ends when the person can see that it worked."}
   ]},
  {id:"t2u12-q16", lesson:"t2u12-l3", level:2, q:"In an app, unpaid bills are marked only with red text. What is the best improvement?", 
   options:[
    {t:"A brighter red, so that everyone notices the bills at once", why:"Someone who can’t see red won’t notice a brighter red either."},
    {t:"Add the word “Unpaid” to each bill that is still open", ok:true, why:"Everyone can read the word without seeing the color, and a screen reader can say it."},
    {t:"Green for the paid bills, so that there are two clear colors", why:"Many people mix up red and green, so these two colors don’t help them."},
    {t:"A sentence in the README that explains the red text", why:"Few users read the README, so the screen itself should be clear."}
   ]},
  {id:"t2u12-q17", lesson:"t2u12-l3", level:3, 
   q:"The label is `<label for=\"minutes\">Minutes</label>`, and the field is `<input id=\"min\" type=\"number\">`. What does a person notice?", 
   options:[
    {t:"The field accepts letters, because the label and the field don’t match", why:"The field takes only numbers because its type is `number`. The label doesn’t change that."},
    {t:"The page doesn’t open at all, because the id is wrong", why:"HTML doesn’t stop for a wrong id, so this mistake is easy to miss."},
    {t:"Tapping the word “Minutes” doesn’t put the cursor in the field", ok:true, why:"`for` and `id` must be the same, and here they aren’t. A screen reader can’t find the name of the field either."},
    {t:"Nothing at all, because labels are only for decoration on a page", why:"A label names the field and makes it easier to tap."}
   ]},
  {id:"t2u12-q18", lesson:"t2u12-l3", level:3, 
   q:"A sketch for a running log has a menu page with three buttons: Add, List, Total. Each opens its own page. You add a run every day. What would help you most?", 
   options:[
    {t:"A fourth page that explains what the three buttons do", why:"If people need an explanation for a menu, make the menu simpler."},
    {t:"Bigger pictures on the menu, so that each button looks different", why:"The menu would look different, but you’d still need the extra tap each day."},
    {t:"An animation between the pages, so that waiting feels shorter", why:"An animation takes time too, so you’d wait even longer."},
    {t:"One page with the form on top and the list and total below", ok:true, why:"You save one tap every day, and you see at once that your run was added."}
   ]},
  {id:"t2u12-q19", lesson:"t2u12-l4", level:1, q:"In an app that tracks borrowed tools, which value should you work out, and not save?", 
   options:[
    {t:"The name of the tool", why:"The app can’t work out a name, so somebody has to type it."},
    {t:"The day the tool is due back", why:"A person chose this day, so the app can’t work it out."},
    {t:"Whether the tool is overdue", ok:true, why:"The app can compare the due date with today’s date. The answer changes with time, so don’t save it."},
    {t:"The first name of the borrower", why:"The app can’t know who has the tool until somebody types the name."}
   ]},
  {id:"t2u12-q20", lesson:"t2u12-l4", level:1, q:"What does `filter` do with a list?", 
   options:[
    {t:"It makes a new list with the items that pass a test", ok:true, why:"You get a new list, and the old one stays as it is."},
    {t:"It deletes the items that don’t pass a test from the old list", why:"`filter` doesn’t change the old list."},
    {t:"It puts the items of the list in the order of the alphabet", why:"Putting items in the order of the alphabet is called sorting."},
    {t:"It counts the items and gives you a number", why:"If you want the number of items, use `length`."}
   ]},
  {id:"t2u12-q21", lesson:"t2u12-l4", level:2, q:"Which form of a date sorts correctly as text?", 
   options:[
    {t:"`05/01/2027`", why:"The day or the month is at the start of this text, so the years would be mixed up."},
    {t:"`Jan 5, 2027`", why:"The words would be sorted by the alphabet, so “Apr” would come before “Jan”."},
    {t:"`5.1.2027`", why:"This text starts with the day, and numbers with only one digit cause trouble too."},
    {t:"`2027-01-05`", ok:true, why:"The year is the biggest part and comes first, and all parts have a fixed length."}
   ]},
  {id:"t2u12-q22", lesson:"t2u12-l4", level:2, q:"What does `new Date(2027, 0, 5)` mean?", 
   options:[
    {t:"May 1, 2027, because the month comes last in this form", why:"The order is year, month, day, so the month is in the middle."},
    {t:"January 5, 2027, because JavaScript counts the months from 0", ok:true, why:"The months start at 0, so 0 is January and 11 is December."},
    {t:"An error, because there is no month with the number 0", why:"JavaScript has a month with the number 0. It’s the first month of the year."},
    {t:"December 5, 2026, because 0 is the last month before this January", why:"You’d be right if January were 1. But in JavaScript, January is 0."}
   ]},
  {id:"t2u12-q23", lesson:"t2u12-l4", level:3, q:"A recipe app saves `{ title: \"Soup\", ingredients: [\"lentils\", \"salt\"], count: 3 }`. What is the problem?", 
   options:[
    {t:"`count` and the list disagree, and nobody can say which one of them is right", ok:true, why:"The list has two ingredients, but `count` says 3. Don’t save `count`, because `ingredients.length` always gives the true number."},
    {t:"A list can’t be inside an object, so this will stop with an error", why:"An object can hold a list, so this part is fine."},
    {t:"The title should be a number, because numbers are faster to find", why:"A title is text, and the speed doesn’t matter in such a small app."},
    {t:"Every ingredient must be a separate object with its own due date", why:"This app doesn’t need a due date for each ingredient."}
   ]},
  {id:"t2u12-q24", lesson:"t2u12-l4", level:3, q:"`isOverdue(tool, today)` gets `today` from outside and doesn’t ask the device itself. What is the main advantage?", 
   options:[
    {t:"The rule works faster, because it doesn’t need the clock", why:"The rule may be a tiny bit faster, but you’d never notice it."},
    {t:"You can try the rule with any date, without waiting for that day", ok:true, why:"For example, you can try the day before, the day itself and the day after."},
    {t:"The device’s clock can’t be read inside a function in JavaScript", why:"You can read the clock inside a function. `new Date()` works in any function."},
    {t:"The person who uses the app can choose a different date for every day", why:"The app passes in the real date, so the person doesn’t have to choose one."}
   ]},
  {id:"t2u12-q25", lesson:"t2u12-l5", level:1, q:"What does `event.preventDefault()` do in a form’s `submit` listener?", 
   options:[
    {t:"It checks that all fields are filled in", why:"`required` and your own checks look for empty fields."},
    {t:"It empties the fields after sending", why:"You empty the fields with `reset()`."},
    {t:"It stops people from pressing the button twice in a row", why:"If someone taps the button twice, the function still runs twice."},
    {t:"It stops the browser from loading a new page", ok:true, why:"The page stays open, so your own code can handle the form."}
   ]},
  {id:"t2u12-q26", lesson:"t2u12-l5", level:1, q:"An app keeps its list in JavaScript and shows it on the page. What is the safest way to keep the two the same?", 
   options:[
    {t:"Change the page first, and then copy the page into the data", why:"The page only shows a picture of the data, and it’s difficult to read the data back from it."},
    {t:"Change the data first, and then draw everything again from it", ok:true, why:"When you draw everything from the data, the page always shows what is in it."},
    {t:"Draw the page once, and never change it again", why:"If you never changed the page, nobody would see a new tool."},
    {t:"Change the data and the page at two different places in the code", why:"If you change them in two places, sooner or later they won’t match."}
   ]},
  {id:"t2u12-q27", lesson:"t2u12-l5", level:2, q:"After each new item, the list on the page shows all older items twice. What is missing?", 
   options:[
    {t:"`list.textContent = \"\"` before the loop, to remove the old rows", ok:true, why:"The old rows are still on the page, and the loop adds all of them again."},
    {t:"`push`, because the new item isn’t in the data yet", why:"Without `push`, the new item would be missing, but you wouldn’t see anything twice."},
    {t:"`event.preventDefault()` as the first line of the function", why:"Without this line, the page would load again, and the list would be empty."},
    {t:"`trim()`, because the spaces make every item appear twice", why:"Extra spaces can’t make a row appear twice."}
   ]},
  {id:"t2u12-q28", lesson:"t2u12-l5", level:2, q:"Someone types `<i>Rake</i>` as a name, and the app uses `textContent`. What appears in the list?", 
   options:[
    {t:"*Rake* in slanted letters", why:"You’d see slanted letters if the app used `innerHTML`."},
    {t:"An empty row, because the browser hides the unknown text", why:"`textContent` shows everything that was typed, so the row isn’t empty."},
    {t:"`<i>Rake</i>`, exactly as typed", ok:true, why:"`textContent` shows the characters as text, and the browser doesn’t read them as HTML."},
    {t:"An error in the Console, and the page stops working", why:"For the app, `<i>Rake</i>` is a normal piece of text, so there’s no error."}
   ]},
  {id:"t2u12-q29", lesson:"t2u12-l5", level:3, q:"`button.addEventListener(\"click\", removeRun(run));` All runs disappear when the page opens. Why?", 
   options:[
    {t:"`removeRun` runs at once for every row, before anyone has clicked", ok:true, why:"The parentheses call the function right away. Write `() => removeRun(run)` instead."},
    {t:"`\"click\"` also happens when a page is opened in a browser", why:"Opening a page doesn’t count as a click."},
    {t:"The button is created before the list has been emptied", why:"The problem has nothing to do with the order of the list and the button."},
    {t:"`run` isn’t known inside the function, so the function takes all of them", why:"The function gets the right run each time, but it runs at the wrong moment."}
   ]},
  {id:"t2u12-q30", lesson:"t2u12-l5", level:3, q:"You have written the code for five features and tried none of them. Now nothing works. What should you do first?", 
   options:[
    {t:"Write the sixth feature, because it may solve the problem", why:"With even more untested code, it gets harder to find the mistake."},
    {t:"Ask someone to write the app again from the beginning", why:"You already have useful code. What you need is a way to test it."},
    {t:"Change several lines at the same time until something works", why:"If it works in the end, you won’t know which line helped."},
    {t:"Make one feature work without the others, and only then add the next one", ok:true, why:"When you test only one feature, there are just a few places where the mistake can be."}
   ]},
  {id:"t2u12-q31", lesson:"t2u12-l6", level:1, q:"What can `localStorage` hold?", 
   options:[
    {t:"Only text, so a list has to be changed into text first", ok:true, why:"You can use `JSON.stringify` to turn the list into text."},
    {t:"Any kind of file, such as your photos and videos in full size", why:"`localStorage` is made for small amounts of text, so your photos and videos don’t belong there."},
    {t:"Lists and objects, exactly as they are in JavaScript", why:"You have to turn lists and objects into text first, with `JSON.stringify`."},
    {t:"The data of all visitors of a website together", why:"Each browser holds only the data of its own visitor."}
   ]},
  {id:"t2u12-q32", lesson:"t2u12-l6", level:1, q:"What does `JSON.parse` do?", 
   options:[
    {t:"It saves a list in the browser under a key", why:"You save something under a key with `setItem`."},
    {t:"It checks if there is a mistake in your JavaScript code", why:"`JSON.parse` only reads JSON text. It doesn’t check your code."},
    {t:"It turns JSON text into a value such as a list", ok:true, why:"`JSON.stringify` turns a list into text, and `JSON.parse` turns the text back into a list."},
    {t:"It sends the list to a server as a piece of text", why:"`JSON.parse` works in the browser and doesn’t send anything."}
   ]},
  {id:"t2u12-q33", lesson:"t2u12-l6", level:2, q:"On the first visit, `localStorage.getItem(\"runs\")` gives `null`. What does `getItem(\"runs\") || \"[]\"` give?", 
   options:[
    {t:"`null`, because nothing is saved under this name yet", why:"`null` counts as false. In that case, `||` gives you the second value."},
    {t:"The text `[]`, because the left side counts as false", ok:true, why:"`null` counts as false, so you get the text `[]`. `JSON.parse` can turn it into an empty list."},
    {t:"An error that `catch` has to handle", why:"The code runs without an error, because `null` is a normal answer from `getItem`."},
    {t:"`true`, because one of the two sides isn’t empty", why:"`||` gives you one of the two values here, not `true`."}
   ]},
  {id:"t2u12-q34", lesson:"t2u12-l6", level:2, q:"Your app’s `save` function returns `true` or `false`. But the app says “Saved!” even when the browser blocks storage. What should you change?", 
   options:[
    {t:"Show the message only if `save` returns `true`, and a warning if not", ok:true, why:"`save` tells you with `true` or `false` if it worked, so your message can always be right."},
    {t:"Remove the message, so that the app doesn’t say anything wrong", why:"Without any message, people don’t know if their data is safe."},
    {t:"Show the message twice, before and after saving", why:"If the browser blocks storage, both messages would be wrong."},
    {t:"Write “Saved!” in red, so that people read it carefully", why:"The message would still be wrong, even in red."}
   ]},
  {id:"t2u12-q35", lesson:"t2u12-l6", level:3, q:"You use a habit app on your laptop that saves in `localStorage`. On your phone, the same address shows an empty list. What is the reason?", 
   options:[
    {t:"The phone is too old to show a list that is saved as text", why:"If the phone were too old, you’d see an error and not a clean, empty list."},
    {t:"You must reload the page a few times until the list arrives", why:"The laptop doesn’t send the list, so it will never arrive on the phone."},
    {t:"The list is only in the browser on the laptop, and nothing is sent", ok:true, why:"To move the list, you can download a backup on the laptop and open it on the phone."},
    {t:"The server sends the list only to the first device that asks", why:"Your list isn’t on any server, so no device can get it from there."}
   ]},
  {id:"t2u12-q36", lesson:"t2u12-l6", level:3, 
   q:"`function save() { localStorage.setItem(KEY, JSON.stringify(list)); }` has no `try`. The storage is full. What happens after a tap on “Add”?", 
   options:[
    {t:"The browser makes more space and then saves the list as usual", why:"The browser doesn’t make more space. `setItem` stops with an error."},
    {t:"The function stops with an error, and later lines don’t run", ok:true, why:"If you had a message after `save()`, it would never appear."},
    {t:"The oldest items are deleted, so that the new one fits", why:"The browser doesn’t delete anything here. The old text stays in storage."},
    {t:"The app asks the person if it may use more space", why:"The browser doesn’t ask the person. Your code has to handle the problem."}
   ]},
  {id:"t2u12-q37", lesson:"t2u12-l7", level:1, q:"What should an error message do?", 
   options:[
    {t:"Say what is wrong, and what the person can do now to repair it", ok:true, why:"With a message like this, people can go on without asking for help."},
    {t:"Show the number of the error, so that people can look it up", why:"People don’t want to look up a number. Tell them the problem in words."},
    {t:"Remind people to be more careful the next time they type", why:"The problem isn’t their fault, and a reminder doesn’t help them fix it."},
    {t:"Disappear after one second, so that it doesn’t disturb the person for long", why:"One second is too short. Many people couldn’t read the message in time."}
   ]},
  {id:"t2u12-q38", lesson:"t2u12-l7", level:1, q:"A check function in an app always returns text, and the app shows that text to the user. What should it return if everything is fine?", 
   options:[
    {t:"`true`", why:"Many programs do it this way, but `true` isn’t text, and this function always returns text."},
    {t:"`null`", why:"`null` isn’t text, and this function always returns text."},
    {t:"The word “OK”", why:"The app shows the text that it gets from a check, so “OK” would look like a problem."},
    {t:"`\"\"`", ok:true, why:"Empty text means that the check didn’t find a problem."}
   ]},
  {id:"t2u12-q39", lesson:"t2u12-l7", level:2, q:"What does `[\"a\", 5, \"b\"].every((x) => typeof x === \"string\")` give?", 
   options:[
    {t:"`true`, because most of the items are text", why:"Most of the items aren’t enough, because `every` needs all of them to pass."},
    {t:"`false`, because the 5 isn’t text", ok:true, why:"The 5 is a number, and `every` only gives `true` if all items pass."},
    {t:"`[\"a\", \"b\"]`, the two items that are text", why:"You’d get this list from `filter`."},
    {t:"`2`, the number of items that are text", why:"`every` doesn’t count. It can only give `true` or `false`."}
   ]},
  {id:"t2u12-q40", lesson:"t2u12-l7", level:2, q:"Why should an app keep the text in a field when a check finds a problem with it?", 
   options:[
    {t:"The browser doesn’t allow a form to be emptied after an error", why:"You can empty a form at any time with `reset()`."},
    {t:"The text is needed later to count how often people make mistakes", why:"The app doesn’t count what people do wrong."},
    {t:"So people can repair the one mistake and don’t have to type it all again", ok:true, why:"This is kinder to people, above all in a long form."},
    {t:"Because the text has already been saved in the list by then", why:"The text hasn’t been saved yet, because the check found a problem first."}
   ]},
  {id:"t2u12-q41", lesson:"t2u12-l7", level:3, 
   q:"Tests pass at 5 p.m. You change one line in `rules.js`. Now the test “February 29 is real in a leap year” fails. What do you know?", 
   options:[
    {t:"The test is old, and its result should now be changed to the new one", why:"The calendar is still the same. Only your rule has changed."},
    {t:"The change in `rules.js` broke the rule that looks for real dates", ok:true, why:"The test points you to `isRealDate` or to a function that it uses."},
    {t:"The whole app is broken and must be written again", why:"Only one rule is wrong, and the test tells you which one."},
    {t:"The test only works in years that have a February 29", why:"The test always uses the date 2028-02-29, so it gives the same result every year."}
   ]},
  {id:"t2u12-q42", lesson:"t2u12-l7", level:3, q:"An app keeps a list of tools. It reads a backup file with `JSON.parse` and no other check. A user opens a file with `[1, 2, 3]`. What can happen?", 
   options:[
    {t:"`JSON.parse` stops with an error, because these aren’t tools", why:"`[1, 2, 3]` is correct JSON, so `JSON.parse` doesn’t stop here."},
    {t:"The browser refuses the file, because its name isn’t right", why:"The browser doesn’t know what your app needs, so it lets the person open any file."},
    {t:"Three rows without names may take the place of the real list of tools", ok:true, why:"The file has a list in it, but not a list of tools. That’s why you should check every item first."},
    {t:"Nothing at all, because the app ignores all the numbers in a list like this", why:"The app doesn’t ignore the numbers. It would try to use them."}
   ]},
  {id:"t2u12-q43", lesson:"t2u12-l8", level:1, q:"What is the job of the manifest?", 
   options:[
    {t:"It tells the device the app’s name, icons and start page", ok:true, why:"You can think of the manifest as the app’s name card."},
    {t:"It keeps a copy of all files for use without a connection", why:"The service worker keeps the copies of the files."},
    {t:"It saves the list that people have typed into the app", why:"The app saves this list in `localStorage`."},
    {t:"It counts how many people have installed the app", why:"The manifest is only a file with information, so it can’t count anything."}
   ]},
  {id:"t2u12-q44", lesson:"t2u12-l8", level:1, q:"Where does a service worker run?", 
   options:[
    {t:"On GitHub’s server, next to the files of the project", why:"GitHub only sends the file to the visitor."},
    {t:"In the visitor’s browser, separate from the page", ok:true, why:"The service worker stands between the page and the network."},
    {t:"Inside the page, as a part of `app.js`", why:"A service worker has a file of its own, and it can’t touch the page."},
    {t:"In the Web Lab, as soon as the code is pasted there", why:"The Web Lab can’t start service workers."}
   ]},
  {id:"t2u12-q45", lesson:"t2u12-l8", level:2, q:"A web app with a service worker works online, but it doesn’t open in airplane mode. What do you check first?", 
   options:[
    {t:"Whether the saved list has too many items in it", why:"The app opens with a short list or a long one. The files are the problem here."},
    {t:"Whether the phone has the newest version of its browser and its system", why:"An old browser could be the reason, but a typo is much more likely."},
    {t:"Whether the colors in the manifest are written correctly", why:"The offline copy also works if a color is wrong."},
    {t:"Whether each name in the list `FILES` is exactly the name of a real file", ok:true, why:"If only one file in the list can’t be found, the browser doesn’t save any of them."}
   ]},
  {id:"t2u12-q46", lesson:"t2u12-l8", level:2, q:"Why does each of your apps on GitHub Pages need its own name for its service worker’s cache?", 
   options:[
    {t:"They share one address, so they would share one cache", ok:true, why:"All your project sites are at `your-username.github.io`, so with the same name they’d use the same cache."},
    {t:"GitHub deletes a project if the name is used two times", why:"GitHub doesn’t look at this name, so it won’t delete anything."},
    {t:"A cache can hold only one file of each kind, such as one script", why:"One cache can hold many files, even several of the same kind."},
    {t:"The name appears under the icon on the home screen", why:"The name under the icon is `short_name` in the manifest."}
   ]},
  {id:"t2u12-q47", lesson:"t2u12-l8", level:3, 
   q:"You make a list in Safari on an iPhone. Then you add the app to the home screen, and the list is empty there. What helps?", 
   options:[
    {t:"Delete the app and add it to the home screen a second time", why:"The list would be empty again, for the same reason as before."},
    {t:"Switch on airplane mode, so that the phone uses its own copy", why:"The phone’s copy holds the files of the app, but not your list."},
    {t:"Download a backup in Safari, and open this file in the app on the home screen", ok:true, why:"The app on the home screen can have its own storage. With the backup file, you can carry the list from one to the other."},
    {t:"Wait one day, because the phone copies the list during the night", why:"The phone doesn’t copy the list by itself, even if you wait."}
   ]},
  {id:"t2u12-q48", lesson:"t2u12-l8", level:3, 
   q:"Suppose a service worker gives the copy from the cache first and doesn’t ask the network. What will users notice after you update the app?", 
   options:[
    {t:"They lose their data, because the cache is emptied at each update", why:"The cache holds only files. The users’ data is in `localStorage`, so they don’t lose it."},
    {t:"The app stops opening until they have a good connection again", why:"The app can always open from the cache, even without a connection."},
    {t:"Nothing, because all browsers replace all of their files every day by themselves", why:"A browser doesn’t replace the files in this cache by itself."},
    {t:"They may still see the old version of the app, perhaps for several days", ok:true, why:"This service worker always finds the old copy first. A network-first one asks the network first, so it doesn’t have this problem."}
   ]},
  {id:"t2u12-q49", lesson:"t2u12-l9", level:1, q:"What do you do while a tester is working on a task?", 
   options:[
    {t:"Point at the right button after a few seconds, to save time", why:"If you point at the button, you won’t learn if they would find it themselves."},
    {t:"Watch quietly, and write down what they do and what they say aloud", ok:true, why:"When you watch what people do, you see where the app is unclear."},
    {t:"Explain the plan of the app, so that they understand it better", why:"Users at home don’t get this explanation, so the app must be clear without it."},
    {t:"Correct the code on your own laptop as soon as you see that something is wrong", why:"Watch the whole test first, and decide after that what to change."}
   ]},
  {id:"t2u12-q50", lesson:"t2u12-l9", level:1, q:"Apple’s team tested the Lisa computer with users and then changed a button from “Do It” to “OK”. Why?", 
   options:[
    {t:"“OK” was shorter, and there was no space left on the screen", why:"The size of the button wasn’t the reason. The team changed it because of what people did in the tests."},
    {t:"The code of the button had an error that nobody could repair", why:"The code was fine, but there was a problem with the words."},
    {t:"Some of the testers read it as “dolt”, a word for a stupid person", ok:true, why:"The team only found this out because they watched people use the computer."},
    {t:"A law said that every button must have an international word", why:"This had nothing to do with a law. The team changed the button because of what people did in the tests."}
   ]},
  {id:"t2u12-q51", lesson:"t2u12-l9", level:2, q:"You’re testing a screen with the button “Mark as packed”. Which task for a tester doesn’t give the answer away?", 
   options:[
    {t:"Mark the socks as packed", why:"The task uses the same words as the button, so the person only has to look for them."},
    {t:"Find the button for all the things that are packed now", why:"You’re telling the person that there’s a button, and also what it’s called."},
    {t:"Tap the button on the right, next to the socks", why:"You’re telling the person where to tap."},
    {t:"You’ve just put your socks in the bag. What now?", ok:true, why:"The person can imagine this moment and has to find the way alone."}
   ]},
  {id:"t2u12-q52", lesson:"t2u12-l9", level:2, q:"What is `tabindex=\"-1\"` on the title of a list good for?", 
   options:[
    {t:"Code can move the focus to the title, but Tab doesn’t stop there", ok:true, why:"For example, after a button disappears, the code can move the focus here, so people who use the keyboard have a clear place again."},
    {t:"The title is removed from the page for people who use a screen reader", why:"The title stays on the page, and a screen reader can read it."},
    {t:"The title becomes the first stop when someone presses the Tab key", why:"With the number -1, the Tab key doesn’t stop at the title."},
    {t:"The title gets smaller, so that more tools fit on the screen", why:"`tabindex` doesn’t change how the title looks."}
   ]},
  {id:"t2u12-q53", lesson:"t2u12-l9", level:3, 
   q:"In a test of a tool list app, two people tap a tool’s name, nothing happens, and they go on without a problem. One person can’t find the search and never finds the tool. What do you repair first?", 
   options:[
    {t:"The names, because more people had this experience", why:"These two people could go on without a problem. Write it down as “could fix”."},
    {t:"The search, because one person couldn’t do the main job", ok:true, why:"This person couldn’t do the main job without help, so the search is more urgent."},
    {t:"Both of them together, and also the colors of the page", why:"If you change everything at once, you don’t know which change helped."},
    {t:"Nothing yet, because three people aren’t enough for a decision", why:"If even one person is stuck, you have a good reason to repair something."}
   ]},
  {id:"t2u12-q54", lesson:"t2u12-l9", level:3, q:"An app for lent tools was left open all night. In the morning, a tool that was due yesterday isn’t marked as overdue. Why?", 
   options:[
    {t:"The due date was saved in the wrong form, so it can’t be compared", why:"If the form were wrong, you’d see mistakes at other times as well."},
    {t:"The phone’s clock stops while the screen is off at night", why:"The phone’s clock goes on while the screen is off."},
    {t:"The tests were not opened again after midnight", why:"Tests can show you a problem, but they don’t change the page."},
    {t:"The page was drawn yesterday and hasn’t been drawn again", ok:true, why:"The page still shows how things were yesterday. With `visibilitychange`, the app can draw it again when someone comes back."}
   ]},
  {id:"t2u12-q55", lesson:"t2u12-l10", level:1, q:"Who is a README for?", 
   options:[
    {t:"For the browser, which must read this file before it can open the app", why:"The browser can open the app without a README."},
    {t:"Only for the person who wrote the code", why:"The README helps you too, but above all it’s for other people."},
    {t:"For anyone who opens the project and wants to know what it does", ok:true, why:"A README tells people what the project does and how to use it."},
    {t:"For GitHub, which checks the project with it", why:"GitHub shows the README on the project’s page, but doesn’t check it."}
   ]},
  {id:"t2u12-q56", lesson:"t2u12-l10", level:1, q:"In 1991, Linus Torvalds posted a short message about the system that became Linux. What was in it?", 
   options:[
    {t:"That it was a hobby, and a question about people’s wishes", ok:true, why:"Torvalds wrote openly about the limits of the system and asked people for ideas."},
    {t:"A price list for companies that wanted to buy the system", why:"Torvalds didn’t want to sell the system. It was free."},
    {t:"A promise that the system would soon be on every computer", why:"Torvalds said the opposite: it wouldn’t be big."},
    {t:"A request for money, so that the work could go on", why:"Torvalds asked for opinions, not for money."}
   ]},
  {id:"t2u12-q57", lesson:"t2u12-l10", level:2, q:"Which file must never go into your public repository?", 
   options:[
    {t:"`tests.js`", why:"`tests.js` holds only sample names."},
    {t:"`sw.js`", why:"The app needs this file, and there’s no personal data in it."},
    {t:"`manifest.webmanifest`", why:"The manifest holds only the name, colors and icons."},
    {t:"A backup of your real list", ok:true, why:"Your backup holds the names of real people, and everyone could read them."}
   ]},
  {id:"t2u12-q58", lesson:"t2u12-l10", level:2, q:"Which sentence is the best question for a first user?", 
   options:[
    {t:"Did you like the app, and would you give it five stars?", why:"A friendly person says yes, and you don’t learn anything."},
    {t:"What were you looking for when you last opened the app?", ok:true, why:"The user thinks of a real moment, and you find out what is missing."},
    {t:"Do you agree that the app is easier than your notebook?", why:"Your question already contains the answer that you want."},
    {t:"Which ten features should I add in the next few weeks?", why:"You’ll get a long list of features, but you still won’t know what goes wrong."}
   ]},
  {id:"t2u12-q59", lesson:"t2u12-l10", level:3, q:"In version 2 of your app, the new **Remove** button works. But one test fails now: “overdue tools come first”. What should you do?", 
   options:[
    {t:"Publish it, because the new button is what people asked for", why:"People would lose a feature that they already use."},
    {t:"Find the change that broke the old rule before you publish", ok:true, why:"A new feature shouldn’t break an old one, and here the test noticed it in time."},
    {t:"Delete the test, because it belongs to version 1", why:"People still need this rule in version 2, so keep the test."},
    {t:"Rename the test to “overdue tools come last”", why:"With this name, the test would describe an app that works the wrong way."}
   ]},
  {id:"t2u12-q60", lesson:"t2u12-l10", level:3, 
   q:"Suppose a small hotel asks you for an app: guests log in, see their bill, and pay. You have only made your first small app. What is the best answer?", 
   options:[
    {t:"Yes, and I’ll save the card numbers in `localStorage`", why:"Never save card numbers there. Anyone who uses that browser could read them."},
    {t:"Yes, if the guests accept that there may be mistakes", why:"Payments don’t become safe because you warn people about mistakes."},
    {t:"No, because apps for hotels are never allowed on GitHub", why:"Hotels aren’t the problem. The guests’ accounts and payments are."},
    {t:"No, but I can help you to describe what you need for a developer", ok:true, why:"Only an experienced developer should build accounts and payments, but you can help the hotel make a clear plan."}
   ]}
 ], 
 codex:[
  {id:"app-small-app-plan", title:"Planning a small app", 
   aka:["MVP", "minimum viable product", "scope", "version 1", "data model"], 
   tags:["apps", "planning", "projects"], summary:"From one person’s problem to the smallest version that helps, with a sketch and a data model.", 
   levels:{starter:[
     "A small app begins with one person who has one problem. Write it in one sentence: *When (moment), (person) needs to (do something), but (obstacle).*",
     "Then choose the **smallest version that helps**. Ask about each feature: can the person do the job without it? If yes, it can wait.",
     "Think of a tent. Two people, one night: you need the tent, two bags and a lamp. A table would be nice. Leave it at home.",
     {ol:[
       "Write the problem sentence.",
       "Make two lists: what the app does, and what it doesn’t do.",
       "Draw one screen with real words.",
       "Write down what the app must remember."
      ]},
     {key:"Only then write code. Paper is much faster to change."}
    ], 
    builder:[
     {h:"One page is enough"},
     {table:[
       ["Part", "Question", "Example: a lending list"],
       ["Problem", "Who, when, what is in the way?", "You can’t see who has the ladder"],
       ["Does", "What must version 1 do?", "Add, lend, return, late first, save"],
       ["Doesn’t", "What did you decide to leave out?", "Accounts, reminders, phone numbers"],
       ["Done when", "What could another person check?", "A new user lends a tool alone, and it’s still there tomorrow"],
       ["Screen", "Which boxes, which words?", "Three boxes on one page"],
       ["Data", "Which facts for one item?", "Name, borrower, due date"]
      ]},
     {h:"Choosing features"},
     "Put each wish in one of three groups: **version 1**, **later** and **no**. Three questions help. Does it answer the main question? How often is it needed? What does it cost, now and at each later change?",
     "A feature that needs a server, accounts or payments is never “small”, even if it is only one button.",
     {h:"The data"},
     "Describe one item as an object. Save facts that only a person can give. Work out the rest: totals, ages, “late”. Write dates as `2026-12-24`, so that they sort in the right order.",
     {h:"The states of a screen"},
     "Plan for four states: empty, normal, late or special, and a problem. The empty one is the first thing that each new user sees. See {{html-forms}} for the fields."
    ], 
    pro:[
     {h:"Where the words come from"},
     "*Minimum viable product* became popular with Eric Ries’s book *The Lean Startup* (2011). There it means a version that lets a team learn as much as possible about customers with as little work as possible. In everyday use, people often mean “a small first release”. In a team, ask which of the two is meant.",
     {h:"Outcome before output"},
     "“Ten new features” is output. “You find the borrower in five seconds” is an outcome. Plan with outcomes, and features become easier to cut, because several features may lead to the same outcome.",
     {h:"Vertical slices"},
     "Build a feature through all layers: form, data, saving, message. This is a *vertical slice*. The other way, all forms first and then all data, gives you nothing to test until late.",
     {h:"Normalized data"},
     "Database designers have a rule: store each fact once. Two copies can disagree after a mistake in the code. Big systems sometimes break the rule on purpose, for speed, and then need extra work to keep the copies equal. For a list with fifty items there is no reason to do so.",
     {h:"Changing the data later"},
     "Version 2 may need a new part, such as `note`. Old saved items don’t have it. Give it a default when you load, for example `item.note || \"\"`, or change old items once at the start. Test this with an old backup that holds only sample names.",
     {h:"Personal data"},
     "Collecting less is also a legal principle. The GDPR calls it *data minimisation*: data should be limited to what is necessary for the purpose. See {{data-protection-laws}}."
    ]}, 
   related:["app-browser-storage", "app-tool-library-code", "small-budget-testing"], 
   sources:[
    {t:"GDPR, Article 5 (principles, including data minimisation), EUR-Lex", url:"https://eur-lex.europa.eu/eli/reg/2016/679/oj"},
    {t:"GOV.UK Service Standard, point 1: Understand users and their needs", url:"https://www.gov.uk/service-manual/service-standard/point-1-understand-user-needs"}
   ], checked:"2026-12"},
  {id:"app-browser-storage", title:"Saving data in the browser", 
   aka:["localStorage", "web storage", "JSON.stringify", "backup file"], 
   tags:["javascript", "storage", "apps"], summary:"How a web app saves text in the browser, when it can disappear, and why a backup file matters.", 
   levels:{starter:[
     "A web app can save small pieces of text in the browser. The place is called `localStorage`. The text is still there after you close the page or turn off the device.",
     "Think of a cabinet with one drawer for each website. In the drawer there are boxes with names. An app puts text in a box, and the next day it takes the text out again.",
     {code:"localStorage.setItem(\"city\", \"Lima\");\nconst city = localStorage.getItem(\"city\");", lang:"js", label:"Save and read"},
     "Three things to remember:",
     {list:["It holds only **text**.", "It is only in **this browser on this device**.", "It can **disappear**, for example when someone deletes the browser data."]},
     {key:"For everything you’d be sad to lose, make a backup file too."}
    ], 
    builder:[
     {h:"Lists and objects"},
     "Turn them into text with `JSON.stringify`, and back with `JSON.parse`.",
     {code:"function save() {\n  try {\n    localStorage.setItem(\"runs\", JSON.stringify(runs));\n    return true;\n  } catch (error) {\n    return false;\n  }\n}", lang:"js", label:"Saving that can fail"},
     "`setItem` stops with an error if the storage is full or blocked. With `try` and `catch`, the app can go on and tell the person.",
     {h:"Loading"},
     "`getItem` gives `null` if there is nothing. So write `getItem(\"runs\") || \"[]\"`. Check the result before you use it: is it a list, and does each item have the right parts?",
     {h:"One drawer for each origin"},
     "The origin is the first part of the address: `https://name.github.io`. All project sites under one username share it. Use a key with the app’s name, such as `\"packing-list\"`.",
     {warn:"Remove only your own box: `removeItem(\"packing-list\")`. There is also a command that empties the whole drawer. It would delete the data of all your other apps at that address."},
     {h:"What not to store"},
     "The text isn’t locked. Everybody who can use this browser can read it, and so can every script on the page. Never store passwords, card numbers or health data."
    ], 
    pro:[
     {h:"Limits"},
     "Browsers allow about 5 MiB of `localStorage` for each origin. All calls are synchronous: the page waits while the browser reads or writes. For a few hundred small items you won’t notice it. For more data, or for files, use IndexedDB.",
     {h:"How long does it last?"},
     "By default, storage is “best effort”. A browser may delete it when the device is short of space. `navigator.storage.persist()` asks for stronger protection, and the browser decides. Private windows forget everything when they are closed.",
     "WebKit announced in March 2020 that Safari deletes script-writable storage after seven days of browser use without interaction with the site. Web apps on the home screen count their own days of use. Check the current rules before you depend on them.",
     {h:"Two windows"},
     "Two open windows of one app share the drawer, but not the variables. The last one that saves wins. The `storage` event tells the **other** windows about a change. A simple solution is to load the list again when the page becomes visible.",
     {h:"Security"},
     "Any script that runs on the page can read `localStorage`. This is one more reason to show typed text with `textContent`, and to add no unknown scripts. Never use it for login tokens without expert advice.",
     {h:"Privacy law"},
     "In the EU, the rules about cookies also cover other storage on a visitor’s device. Storage that is strictly necessary for something the user asked for, such as the user’s own list, normally needs no consent. Tracking does. This is general information, not legal advice."
    ]}, 
   related:["app-offline-installable", "app-small-app-plan", "cookies-cache", "js-objects"], 
   sources:[
    {t:"MDN Web Docs: Window, localStorage property", url:"https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"},
    {t:"MDN Web Docs: Storage quotas and eviction criteria", url:"https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria"},
    {t:"WebKit blog (March 24, 2020): Full Third-Party Cookie Blocking and More", url:"https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/"}
   ], checked:"2026-12"},
  {id:"app-offline-installable", title:"Web apps that work offline and install", 
   aka:["PWA", "progressive web app", "service worker", "web app manifest", "add to home screen"], 
   tags:["web", "apps", "offline"], summary:"What a manifest and a service worker do, and how to test a web app without a connection.", 
   levels:{starter:[
     "A website normally needs a connection each time you open it. A web app can do more: it can have an icon on the home screen, and open without a connection. Such apps are often called **progressive web apps**, or PWAs.",
     "Two small files make this possible.",
     {table:[["File", "Its job"], ["The manifest", "The name card: name, icon, colors, start page"], ["The service worker", "The helper at the door: it keeps copies of the files"]]},
     "At the first visit, the helper saves a copy of each file. Later, if there is no connection, it gives the page the copy.",
     "Your own data, such as a list, is stored in another place ({{app-browser-storage}}).",
     {key:"Open the app online once before you need it offline."}
    ], 
    builder:[
     {h:"What you need"},
     {list:[
       "An address with `https://`. On your own computer, `localhost` also works.",
       "`manifest.webmanifest` with `name`, `short_name`, `start_url`, `display` and icons of 192 and 512 pixels.",
       "`sw.js` next to `index.html`. It can only help pages in its own folder and in the folders below.",
       "A line in the page’s script that starts it: `navigator.serviceWorker.register(\"sw.js\")`."
      ]},
     {h:"Network first or copy first?"},
     {table:[
       ["", "Network first", "Copy first"],
       ["After an update", "New version at once", "Old version until the copy is replaced"],
       ["With a weak signal", "May be slow", "Fast"],
       ["Good for", "Small apps that change often", "Files that never change"]
      ]},
     {h:"Testing"},
     {ol:["Open the app online and wait a few seconds.", "Switch on airplane mode.", "Reload. The app should open with your data."]},
     "On a computer, the developer tools of Chrome and Edge have a panel called **Application**. It shows the manifest, the service worker and the copies.",
     {h:"Common problems"},
     "One wrong name in the list of files, and `addAll` saves nothing. On GitHub Pages, a path that starts with `/` leaves your project’s folder. And all your projects share one address, so give each box its own name."
    ], 
    pro:[
     {h:"The life of a service worker"},
     "It goes through *install*, *activate* and then handles *fetch* events. A new version normally waits until all pages that use the old one are closed. After the very first installation, the page that is already open isn’t controlled until the next load. Our simple worker avoids most trouble, because it asks the network first and has little to change.",
     {h:"Installability"},
     "Each browser has its own rules for when it offers installation. Chromium browsers look at the manifest: a name or short name, icons, a start URL and a fitting display mode. In Safari on iPhone and iPad, people add the app by hand from the Share menu. Recent versions show a switch for opening it as a web app.",
     {h:"Masked icons"},
     "With `\"purpose\": \"maskable\"`, a device may cut the picture into its own shape. The safe area is a circle in the middle with a diameter of 80% of the icon. Everything important should be inside it.",
     {h:"Limits of caches"},
     "The Cache API belongs to the same origin and the same storage limits as other site data. If a browser removes the data of a site, the copies go too. The app then needs a connection once to fill the box again.",
     {h:"When things go wrong"},
     "A broken service worker can keep people on an old version. To repair it, publish a new `sw.js` at the same address. Don’t delete the file and hope that it helps: a worker that is already installed can stay for a while. In your own browser, you can unregister it in the developer tools, or delete the site’s data. Make a backup of your list first."
    ]}, 
   related:["app-browser-storage", "cookies-cache", "https-certificates", "github-pages"], 
   sources:[
    {t:"MDN Web Docs: Using Service Workers", url:"https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers"},
    {t:"MDN Web Docs: Making PWAs installable", url:"https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable"},
    {t:"MDN Web Docs: Define your app icons", url:"https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/How_to/Define_app_icons"}
   ], checked:"2026-12"},
  {id:"app-tool-library-code", title:"The tool library: complete files", 
   aka:["tool library code", "lending list", "index.html", "rules.js", "app.js"], 
   tags:["apps", "javascript", "project"], summary:"The finished code of the app from “Build a small app yourself”, to compare with your own.", 
   levels:{starter:[
     "This is the finished example app from Unit 12, a lending list for shared tools, before you add your own version 2. The names in this app are sample data. Use it to compare, or as a start for a new app.",
     {table:[
       ["File", "Its job"],
       ["`index.html`", "The page: forms, list, backup box"],
       ["`style.css`", "The look"],
       ["`rules.js`", "Dates, checks and sentences. It never touches the page"],
       ["`app.js`", "Reads the forms, saves, and draws the list"],
       ["`tests.html` and `tests.js`", "Check the rules"],
       ["`manifest.webmanifest`", "Name, icons and colors"],
       ["`sw.js`", "Keeps copies of the files for offline use"]
      ]},
     "Read them in this order: `rules.js`, `index.html`, `app.js`. In `app.js`, start at the end. The last lines show what happens when the page opens, and which function runs after which tap.",
     "If your app does something strange, compare one function at a time. The complete `index.html` and `rules.js` are in **Builder**, and `app.js` is in **Pro**."
    ], 
    builder:[
     "The page and the rules. The only parts of the page that JavaScript changes are the drop-down list, the messages, the summary and the list.",
     {code:"<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Tool library</title>\n  <meta name=\"theme-color\" content=\"#1f5c43\">\n  <link rel=\"manifest\" href=\"manifest.webmanifest\">\n  <link rel=\"icon\" href=\"icons/icon-192.png\">\n  <link rel=\"apple-touch-icon\" href=\"icons/icon-180.png\">\n  <link rel=\"stylesheet\" href=\"style.css\">\n  <script src=\"rules.js\" defer><\/script>\n  <script src=\"app.js\" defer><\/script>\n</head>\n<body>\n  <header>\n    <h1>Tool library</h1>\n    <p>Who has which tool, and when it’s due back.</p>\n  </header>\n  <main>\n    <section>\n      <h2>Add a tool</h2>\n      <form id=\"add-form\">\n        <label for=\"tool-name\">Tool name</label>\n        <input id=\"tool-name\" type=\"text\" maxlength=\"60\" autocomplete=\"off\" required>\n        <button type=\"submit\">Add tool</button>\n      </form>\n      <p id=\"add-message\" class=\"message\" aria-live=\"polite\"></p>\n    </section>\n\n    <section>\n      <h2>Lend a tool</h2>\n      <form id=\"lend-form\">\n        <label for=\"tool-choice\">Tool to lend</label>\n        <select id=\"tool-choice\" required></select>\n        <label for=\"borrower\">Borrower’s name</label>\n        <input id=\"borrower\" type=\"text\" maxlength=\"60\" autocomplete=\"off\" required>\n        <label for=\"due\">Due back</label>\n        <input id=\"due\" type=\"date\" max=\"9999-12-31\" required>\n        <button type=\"submit\">Lend tool</button>\n      </form>\n      <p id=\"lend-message\" class=\"message\" aria-live=\"polite\"></p>\n    </section>\n\n    <section class=\"wide\">\n      <h2 id=\"list-title\" tabindex=\"-1\">All tools</h2>\n      <label for=\"search\">Search tools or borrowers</label>\n      <input id=\"search\" type=\"search\" autocomplete=\"off\">\n      <p id=\"list-message\" class=\"message\" aria-live=\"polite\"></p>\n      <p id=\"summary\" aria-live=\"polite\"></p>\n      <ul id=\"tool-list\"></ul>\n    </section>\n\n    <section class=\"wide\">\n      <h2>Backup</h2>\n      <p>Your list is saved only in this browser. A backup file is a copy you can keep somewhere else, or open on another device.</p>\n      <button id=\"download\" type=\"button\">Download a backup</button>\n      <label for=\"backup-file\">Open a backup</label>\n      <input id=\"backup-file\" type=\"file\" accept=\".json,application/json\">\n      <p id=\"backup-message\" class=\"message\" aria-live=\"polite\"></p>\n    </section>\n  </main>\n</body>\n</html>", lang:"html", label:"index.html"},
     {code:"// The rules of the tool library. Nothing in this file touches the page.\n// A tool looks like this: { name: \"Ladder\", borrower: \"Aoi\", due: \"2026-12-24\" }\n// On the shelf, borrower and due are both \"\".\n\n// A Date becomes text such as \"2026-12-24\", using the date on this device.\nfunction toDateText(date) {\n  const year = String(date.getFullYear());\n  const month = String(date.getMonth() + 1).padStart(2, \"0\");\n  const day = String(date.getDate()).padStart(2, \"0\");\n  return `${year}-${month}-${day}`;\n}\n\n// \"2026-12-24\" becomes a Date at the start of that day on this device.\nfunction toDate(dateText) {\n  const parts = dateText.split(\"-\");\n  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));\n}\n\nfunction showDate(dateText) {\n  const style = { year: \"numeric\", month: \"short\", day: \"numeric\" };\n  return toDate(dateText).toLocaleDateString(\"en-US\", style);\n}\n\nfunction isLent(tool) {\n  return tool.borrower !== \"\";\n}\n\nfunction isOverdue(tool, today) {\n  return isLent(tool) && tool.due < today;\n}\n\nfunction describe(tool, today) {\n  if (!isLent(tool)) {\n    return \"On the shelf\";\n  }\n  if (isOverdue(tool, today)) {\n    return `Overdue: ${tool.borrower} has it. It was due ${showDate(tool.due)}.`;\n  }\n  return `${tool.borrower} has it. Due back ${showDate(tool.due)}.`;\n}\n\nfunction overdueFirst(list, today) {\n  const late = list.filter((tool) => isOverdue(tool, today));\n  const others = list.filter((tool) => !isOverdue(tool, today));\n  return late.concat(others);\n}\n\nfunction matches(tool, searchText) {\n  const wanted = searchText.trim().toLowerCase();\n  return tool.name.toLowerCase().includes(wanted) || tool.borrower.toLowerCase().includes(wanted);\n}\n\nfunction summary(shown, total) {\n  if (total === 0) {\n    return \"No tools yet. Add your first one above.\";\n  }\n  return `Showing ${shown} of ${total} tools`;\n}\n\n// The check functions return a message, or \"\" when everything is fine.\nfunction checkName(name, list) {\n  if (name === \"\") {\n    return \"Please type the tool’s name first.\";\n  }\n  for (const tool of list) {\n    if (tool.name.toLowerCase() === name.toLowerCase()) {\n      return `“${tool.name}” is already in the list. For a second one, add a number, such as “${name} 2”.`;\n    }\n  }\n  return \"\";\n}\n\nfunction isRealDate(dateText) {\n  return dateText.length === 10 && toDateText(toDate(dateText)) === dateText;\n}\n\nfunction checkLoan(choice, borrower, due) {\n  if (choice === \"\") {\n    return \"Please choose a tool to lend.\";\n  }\n  if (borrower === \"\") {\n    return \"Please type the borrower’s name, so you know who to ask.\";\n  }\n  if (!isRealDate(due)) {\n    return \"Please choose the day it is due back.\";\n  }\n  return \"\";\n}\n\n// A list from a file or from storage can contain anything, so look at every part.\nfunction isTool(item) {\n  if (typeof item.name !== \"string\" || typeof item.borrower !== \"string\" || typeof item.due !== \"string\") {\n    return false;\n  }\n  return item.name !== \"\" && (item.borrower === \"\" || isRealDate(item.due));\n}\n\n// Turns saved text back into a list, or returns null if it isn’t one.\nfunction readList(text) {\n  try {\n    const list = JSON.parse(text);\n    if (Array.isArray(list) && list.every(isTool)) {\n      return list;\n    }\n  } catch (error) {\n    // Not JSON, or something in the list isn’t a tool: the answer is null.\n  }\n  return null;\n}", lang:"js", label:"rules.js"},
     "All functions here take data and return an answer. That’s why `tests.html` can check them without the page."
    ], 
    pro:[
     "The page’s script. The pattern is always the same: read the form, check, change `tools`, and call `update`, which draws, saves and shows a message.",
     {code:"// The page of the tool library: it reads what people type and shows the list.\n// The rules (dates, checks, messages) are in rules.js, which loads first.\n\nconst KEY = \"tool-library\";\nconst addForm = document.querySelector(\"#add-form\");\nconst toolName = document.querySelector(\"#tool-name\");\nconst lendForm = document.querySelector(\"#lend-form\");\nconst toolChoice = document.querySelector(\"#tool-choice\");\nconst borrowerName = document.querySelector(\"#borrower\");\nconst dueDate = document.querySelector(\"#due\");\nconst listTitle = document.querySelector(\"#list-title\");\nconst searchBox = document.querySelector(\"#search\");\nconst toolList = document.querySelector(\"#tool-list\");\nconst listSummary = document.querySelector(\"#summary\");\nconst backupFile = document.querySelector(\"#backup-file\");\n\nlet tools = [];\n\nfunction save() {\n  try {\n    localStorage.setItem(KEY, JSON.stringify(tools));\n    return true;\n  } catch (error) {\n    return false;\n  }\n}\n\n// Returns the saved list, or null if there is one but it can’t be read.\nfunction load() {\n  try {\n    return readList(localStorage.getItem(KEY) || \"[]\");\n  } catch (error) {\n    return null;\n  }\n}\n\n// Shows one message, and clears the old ones.\nfunction say(place, text) {\n  for (const message of document.querySelectorAll(\".message\")) {\n    message.textContent = \"\";\n  }\n  document.querySelector(place).textContent = text;\n}\n\nfunction makeItem(tool, today) {\n  const item = document.createElement(\"li\");\n  const name = document.createElement(\"h3\");\n  const state = document.createElement(\"p\");\n  name.textContent = tool.name;\n  state.textContent = describe(tool, today);\n  item.append(name, state);\n  if (isOverdue(tool, today)) {\n    item.classList.add(\"overdue\");\n  }\n  if (isLent(tool)) {\n    const button = document.createElement(\"button\");\n    button.type = \"button\";\n    button.textContent = `Return ${tool.name}`;\n    button.addEventListener(\"click\", () => returnTool(tool));\n    item.append(button);\n  }\n  return item;\n}\n\nfunction showList() {\n  const today = toDateText(new Date());\n  const found = tools.filter((tool) => matches(tool, searchBox.value));\n  toolList.textContent = \"\";\n  for (const tool of overdueFirst(found, today)) {\n    toolList.append(makeItem(tool, today));\n  }\n  listSummary.textContent = summary(found.length, tools.length);\n}\n\n// Fills the drop-down list with the tools that are on the shelf.\nfunction showChoices() {\n  const chosen = toolChoice.value;\n  toolChoice.textContent = \"\";\n  toolChoice.append(new Option(\"Choose a tool\", \"\"));\n  for (let i = 0; i < tools.length; i++) {\n    if (!isLent(tools[i])) {\n      toolChoice.append(new Option(tools[i].name, i));\n    }\n  }\n  toolChoice.value = chosen;\n}\n\nfunction update(place, text) {\n  showList();\n  showChoices();\n  if (save()) {\n    say(place, text);\n  } else {\n    say(place, `${text} But this browser couldn’t save the list. Download a backup before you close this page.`);\n  }\n}\n\nfunction addTool(event) {\n  event.preventDefault();\n  const name = toolName.value.trim();\n  const problem = checkName(name, tools);\n  if (problem !== \"\") {\n    say(\"#add-message\", problem);\n    return;\n  }\n  tools.push({ name: name, borrower: \"\", due: \"\" });\n  addForm.reset();\n  searchBox.value = \"\";\n  update(\"#add-message\", `Added ${name}.`);\n}\n\nfunction lendTool(event) {\n  event.preventDefault();\n  const borrower = borrowerName.value.trim();\n  const problem = checkLoan(toolChoice.value, borrower, dueDate.value);\n  if (problem !== \"\") {\n    say(\"#lend-message\", problem);\n    return;\n  }\n  const tool = tools[Number(toolChoice.value)];\n  tool.borrower = borrower;\n  tool.due = dueDate.value;\n  lendForm.reset();\n  update(\"#lend-message\", `${tool.borrower} now has ${tool.name}.`);\n}\n\nfunction returnTool(tool) {\n  tool.borrower = \"\";\n  tool.due = \"\";\n  update(\"#list-message\", `${tool.name} is back on the shelf.`);\n  listTitle.focus();\n}\n\nfunction downloadBackup() {\n  const file = new Blob([JSON.stringify(tools)], { type: \"application/json\" });\n  const link = document.createElement(\"a\");\n  link.href = URL.createObjectURL(file);\n  link.download = `tool-library-${toDateText(new Date())}.json`;\n  link.click();\n  say(\"#backup-message\", \"Your backup file is on its way to your downloads.\");\n}\n\nasync function openBackup() {\n  const file = backupFile.files[0];\n  if (file === undefined) {\n    return;\n  }\n  const list = readList(await file.text());\n  backupFile.value = \"\";\n  if (list === null) {\n    say(\"#backup-message\", \"That file isn’t a tool library backup. Your list hasn’t changed.\");\n    return;\n  }\n  if (window.confirm(`Replace your list (${tools.length}) with the list in this file (${list.length})?`)) {\n    tools = list;\n    update(\"#backup-message\", \"Your backup is open.\");\n  }\n}\n\nfunction openSavedList() {\n  const saved = load();\n  if (saved === null) {\n    say(\"#backup-message\", \"Your saved list couldn’t be read. If you have a backup file, you can open it here.\");\n  } else {\n    tools = saved;\n  }\n  showList();\n  showChoices();\n}\n\naddForm.addEventListener(\"submit\", addTool);\nlendForm.addEventListener(\"submit\", lendTool);\ndocument.querySelector(\"#download\").addEventListener(\"click\", downloadBackup);\nbackupFile.addEventListener(\"change\", openBackup);\nsearchBox.addEventListener(\"input\", showList);\ndocument.addEventListener(\"visibilitychange\", openSavedList);\nopenSavedList();\nif (\"serviceWorker\" in navigator) {\n  navigator.serviceWorker.register(\"sw.js\");\n}", lang:"js", label:"app.js"},
     {h:"Things to notice"},
     {list:[
       "`tools` is the only place where the data is kept while the page is open.",
       "Typed text reaches the page only through `textContent` and `new Option`, so it is never read as HTML.",
       "The return button uses the tool itself, not its position. The order on the screen is different from the order in `tools`.",
       "If saving fails, the page still shows the change, and the message says that it wasn’t saved. When you come back to the page, the app reads the last list that **was** saved."
      ]},
     {h:"Known limits"},
     "It is made for one person and one device. Two visible windows don’t talk to each other. A tool can be lent only as a whole: two drills need two names. And nobody is told when a tool is late, except the person who opens the app."
    ]}, 
   related:["app-browser-storage", "app-offline-installable", "dom-basics", "js-events"], 
   sources:[
    {t:"MDN Web Docs: Document Object Model (DOM)", url:"https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model"},
    {t:"MDN Web Docs: Array", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array"}
   ], checked:"2026-12"}
 ], 
 terms:[
  {id:"app-problem-sentence", term:"Problem sentence", 
   def:"One sentence with a person, a moment and an obstacle: When…, … needs to…, but…. It helps you decide what an app should do.", codex:"app-small-app-plan"},
  {id:"app-version-one", term:"Version 1 (minimum viable product)", def:"The smallest version of an app that really does its job for one person. Everything else waits.", codex:"app-small-app-plan"},
  {id:"app-done-sentence", term:"Done sentence", def:"A sentence that describes a finished app in a way that you can watch and answer with yes or no.", codex:"app-small-app-plan"},
  {id:"app-screen-path", term:"Path (user flow)", def:"All the steps of one job in an app, from the reason to the moment when the person sees that it worked.", codex:"app-small-app-plan"},
  {id:"app-screen-state", term:"State of a screen", def:"One of the ways a screen can look, for example empty, normal, late, or with a problem."},
  {id:"app-data-model", term:"Data model", def:"The plan of what an app remembers, and in which form: which facts each item has, and what kind of value each one is.", codex:"app-small-app-plan"},
  {id:"app-worked-out-value", term:"Worked-out value (derived data)", def:"Something that the app calculates from saved facts each time, such as “overdue” or a total. It isn’t saved."},
  {id:"app-filter", term:"filter", def:"A method of a list. It asks a question about each item and gives a new list with the items for which the answer is true."},
  {id:"app-submit-event", term:"submit event", 
   def:"What happens when a form is sent, by a tap on its button or by the Enter key. `event.preventDefault()` stops the browser from loading a new page."},
  {id:"app-redraw", term:"Draw again (render)", def:"To build a part of the page new from the data. The data changes first, and then the page follows."},
  {id:"app-localstorage", term:"localStorage", def:"A small store for text in the browser, separate for each website address. The text stays after the page is closed.", codex:"app-browser-storage"},
  {id:"app-origin", term:"Origin", def:"The first part of a web address, such as `https://name.github.io`. Pages with the same origin share one localStorage.", codex:"app-browser-storage"},
  {id:"app-try-catch", term:"try and catch", def:"JavaScript tries the first block of code. If something there stops with an error, it runs the second block and goes on."},
  {id:"app-input-check", term:"Input check (validation)", def:"Code that looks at what someone typed or opened, before the app uses it. A good check also says how to repair a problem."},
  {id:"app-async", term:"async and await", 
   def:"`await` waits for something that takes a moment, such as reading a file. It works inside a function that begins with `async`."},
  {id:"app-manifest", term:"Web app manifest", def:"A small JSON file with the name, icons, colors and start page of a web app. Phones use it for the home screen.", codex:"app-offline-installable"},
  {id:"app-service-worker", term:"Service worker", 
   def:"A script in the browser that stands between a page and the network. It can keep copies of files, so that the page opens without a connection.", codex:"app-offline-installable"}
 ]});
