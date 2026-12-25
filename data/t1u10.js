/* Track 1 · Unit 10 · Presentations people remember (redone Dec 2026: 13 lessons, phone-first) */
ICA.addUnit({
 "id": "t1u10",
 "track": "t1",
 "n": 10,
 "title": "Presentations people remember",
 "icon": "🎤",
 "apps": {
  "ms": "PowerPoint",
  "google": "Google Slides",
  "libre": "LibreOffice Impress",
  "apple": "Keynote"
 },
 "blurb": "Plan a short talk around one clear message, then build it step by step in a slides app, on your phone or a computer. Make slides people can read, use pictures and charts honestly, rehearse with a timer, present in a room or online, and share a deck that everyone can use.",
 "goals": [
  "Plan a presentation from its audience, purpose and one main message, and storyboard it on paper before opening an app",
  "Build a deck in a slides app with a theme, layouts and placeholders, and make text readable with enough contrast",
  "Choose pictures you are allowed to use, make charts that show one point, and add alt text and captions",
  "Rehearse with speaker notes and a timer, connect to a projector, present online, and handle nerves and questions",
  "Check a deck for accessibility, then share it the right way: as a link, a PDF or a handout, at a size people can open"
 ],
 "read": [
  {
   "book": "wss",
   "where": "Chapter 6, “Preparing Presentations”: Section 6.1 “Presentation and Design Essentials” and Section 6.3 “Formatting Microsoft PowerPoint Slides: Layout and Design Principles”",
   "note": "Planning, audience and purpose, storyboards, and the design principles of alignment, repetition, contrast and white space."
  },
  {
   "book": "wss",
   "where": "Chapter 7, “Advanced Presentation Skills”: Section 7.1 “Effective Presentation Skills” and Section 7.3 “Preparing a Microsoft PowerPoint Collection for Presentation”",
   "note": "Openings, closings, presenting skills, rehearsing, speaker notes, accessibility checks and virtual or hybrid audiences. Some menu names have changed since 2023; the lessons give current ones."
  }
 ],
 "lessons": [
  {
   "id": "t1u10-l1",
   "title": "Plan the talk: audience, purpose and one message",
   "minutes": 80,
   "hook": {
    "q": "Many weak presentations go wrong at one particular moment. When?",
    "options": [
     "Before the first slide is made",
     "In the first nervous minute",
     "During the questions at the end",
     "When the projector fails"
    ],
    "answer": 0,
    "reveal": "**Before the first slide is made.** The speaker opens the app, picks a design and starts typing. Nobody decided what the talk is for. This lesson plans the talk first: who is listening, what should change for them, and the one sentence you want them to remember."
   },
   "goals": [
    "Explain why slides support a speaker instead of replacing one",
    "Describe an audience and the purpose of a talk in a few plain sentences",
    "Tell a main message apart from a topic, and write one for your own talk",
    "Start a practice deck in a slides app, with your main message on the first slide"
   ],
   "learn": [
    {
     "h": "What you need for this unit",
     "body": [
      {
       "lead": "In this unit you plan, build and give one short talk of 5 to 10 minutes, step by step. Each lesson adds one part to the same practice deck."
      },
      "You need a slides app. A **slides app** (also called a presentation app) is an app for making and showing slides. The best-known are Microsoft PowerPoint, Google Slides, LibreOffice Impress and Apple Keynote. They look different, but they share the same ideas.",
      {
       "table": [
        [
         "You have",
         "What works"
        ],
        [
         "An Android phone or an iPhone",
         "The free **Google Slides** app. Most Your turn tasks can be done in it."
        ],
        [
         "Any computer with a web browser",
         "Google Slides at slides.google.com, or the free PowerPoint for the web (sign in at office.com with a free Microsoft account; the start page may say “Microsoft 365 Copilot”, which is the same place). On a Windows 11 laptop, Google Slides in the browser is the easiest start."
        ],
        [
         "A Windows, Mac or Linux computer",
         "**LibreOffice Impress**, free to download."
        ],
        [
         "A Mac, iPad or iPhone",
         "**Keynote**, free from Apple. It may offer paid extras; you don’t need them."
        ]
       ]
      },
      "This unit uses Google Slides for its examples, because it is free on phones and computers and saves your deck online, so the same deck opens on both. Tasks marked **needs a computer** use a feature that the phone app doesn’t have. If you only have a phone, each of those tasks has a **Phone only?** line that says what to do instead. You can answer every Try and check question without a computer. When a lesson’s Apply part uses an app, it has steps for all four apps.",
      "In the Google Slides phone app, you will use a few buttons again and again: **+** (Insert), **⋮** (More: three dots), the **pencil** (Edit), and **Present** or **▶** (Play), which shows your slides full screen. Icons move a little between app versions, so look for these names if a picture looks different."
     ]
    },
    {
     "h": "Slides support the speaker",
     "body": [
      "A [[presentation]] is a person speaking to an audience for a set time, usually with [[slide|slides]] behind them. A set of slides is called a **deck**. The slides are a **visual aid**: something people look at while you talk, like the map a tour guide holds up. They show what is easier to see than to hear, such as a photo, a chart or a short list. The guide does the explaining.",
      "If the slides could replace the speaker, the audience might as well read them at home. The OpenStax textbook for this unit makes the same point: a digital presentation should support the presenter, not do the presenting. So you plan the **talk** first, and build the slides last.",
      "Sometimes nobody will present at all: a deck is sent by email to be read alone. That is really a document, and it works differently.",
      {
       "table": [
        [
         "",
         "Slides for a talk",
         "A deck people read alone"
        ],
        [
         "Who explains?",
         "You do, out loud",
         "The page has to"
        ],
        [
         "Words on screen",
         "Few: headlines, labels, key numbers",
         "Full sentences, like a report"
        ],
        [
         "Best format",
         "Slides, with your own notes",
         "Often a short document or a PDF instead"
        ]
       ]
      },
      {
       "tip": "If someone asks you for “slides” that nobody will present, ask whether a short document would do the job better. It usually does."
      }
     ]
    },
    {
     "h": "Who is listening, and what should change?",
     "body": [
      "Start with the audience, not the topic. Write short answers to four questions:",
      {
       "list": [
        "**Who are they?** Their roles, how many, and how they will attend (in the room, online, or both).",
        "**What do they already know?** Beginners need terms explained. Experts get bored by basics.",
        "**What do they care about?** Their worries, their goals, what they will ask.",
        "**What should they do, think or feel afterward?** Approve a budget, follow a new step, sign up, understand a result."
       ]
      },
      "That last answer is your **purpose**. The textbook defines it from the audience’s side: the purpose is the action you want the audience to take. It sorts presentations into four broad kinds, and the kind shapes the tone and the slides:",
      {
       "table": [
        [
         "Kind",
         "Purpose",
         "Example"
        ],
        [
         "Informational",
         "Share facts so people understand",
         "A clinic team’s update on new opening hours"
        ],
        [
         "Instructional",
         "Teach people to do something",
         "Training volunteers to use a booking system"
        ],
        [
         "Persuasive",
         "Convince people to act or decide",
         "Asking a neighborhood group to pay for a playground repair"
        ],
        [
         "Inspirational",
         "Motivate or move people",
         "A coach’s end-of-season talk to a youth team"
        ]
       ]
      },
      {
       "ex": "Imagine Priya, who chairs a community garden. She has 10 minutes at the residents’ meeting.\n\nAudience: about 40 neighbors, mixed ages, in a hall. Most have walked past the garden; few have worked in it.\nThey care about: their free time, fresh food, a tidy street.\nPurpose (persuasive): at least six people sign up to volunteer on Saturdays.\n\nNotice what is missing: the garden’s whole history, the full budget and the planting calendar. They interest Priya, but they don’t serve the purpose.",
       "label": "Example: an audience and purpose card"
      },
      {
       "fig": "<svg viewBox=\"0 0 340 330\"><defs><marker id=\"m10a1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><rect class=\"d-lup\" x=\"20\" y=\"8\" width=\"300\" height=\"58\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"31\" text-anchor=\"middle\">1. Audience</text><text class=\"s\" x=\"170\" y=\"52\" text-anchor=\"middle\">who · what they know · what they care about</text><path class=\"d-ink\" d=\"M170,67 L170,88\" stroke-width=\"2\" marker-end=\"url(#m10a1)\"/><rect class=\"d-gold\" x=\"20\" y=\"90\" width=\"300\" height=\"58\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"113\" text-anchor=\"middle\">2. Purpose</text><text class=\"s\" x=\"170\" y=\"134\" text-anchor=\"middle\">what should change for them afterward</text><path class=\"d-ink\" d=\"M170,149 L170,170\" stroke-width=\"2\" marker-end=\"url(#m10a1)\"/><rect class=\"d-rose\" x=\"20\" y=\"172\" width=\"300\" height=\"58\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"195\" text-anchor=\"middle\">3. Main message</text><text class=\"s\" x=\"170\" y=\"216\" text-anchor=\"middle\">one sentence that makes a claim</text><path class=\"d-ink\" d=\"M170,231 L170,252\" stroke-width=\"2\" marker-end=\"url(#m10a1)\"/><rect class=\"d-sage\" x=\"20\" y=\"254\" width=\"300\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"277\" text-anchor=\"middle\">4. Everything else</text><text class=\"s\" x=\"170\" y=\"298\" text-anchor=\"middle\">points, slides, pictures: only what</text><text class=\"s\" x=\"170\" y=\"314\" text-anchor=\"middle\">supports the message</text></svg>",
       "alt": "Four boxes in a column, joined by arrows pointing down. Box 1 is the audience: who they are, what they know and what they care about. Box 2 is the purpose: what should change for them afterward. Box 3 is the main message: one sentence that makes a claim. Box 4 is everything else: points, slides and pictures, but only what supports the message.",
       "cap": "Each step comes from the one above it. The slides come last."
      },
      {
       "h": "Your turn 1"
      },
      "Choose a real talk you could give in 5 to 10 minutes: a club update, a work procedure, a family trip plan, a school project. Open your phone’s notes app (or use paper) and write your own card in the same shape as Priya’s: **Audience**, **They care about**, **Purpose**. Keep each answer to one or two lines.",
      "**Expected result:** three short answers. The purpose says what the audience should do, think or feel afterward, not what you will talk about. Keep this note: you will use it in every lesson of this unit."
     ]
    },
    {
     "h": "One main message",
     "body": [
      "Now squeeze the talk into a single sentence: the one thing you want people to remember if they forget everything else. This is your [[key-message|main message]]. It isn’t a topic (“volunteering”). It is a claim about the topic (“Six more volunteers would keep the garden open on Saturdays”).",
      {
       "table": [
        [
         "A topic (too vague)",
         "A main message (clear)"
        ],
        [
         "Our new booking system",
         "From March 1, book rooms online; paper forms stop"
        ],
        [
         "Bakery sales",
         "Opening on Sundays would pay for itself within a year"
        ],
        [
         "Shift handovers",
         "A one-page handover sheet means nothing gets missed between shifts"
        ]
       ]
      },
      "A test: could someone who heard your talk repeat the message to a friend in one breath? If you can’t write it in one sentence, the talk probably has two messages. Choose one, or plan two talks.",
      {
       "warn": "A main message is a claim, so it must be true. The rows above only show the *shape* of a message. In a real talk, every finding or number in your message needs evidence you can show or name."
      },
      {
       "h": "Your turn 2"
      },
      "Rewrite each topic below as a main message: one sentence that makes a claim. You may invent the details. Write your three sentences in your notes app, then read on.",
      {
       "list": [
        "“The office printer”",
        "“Our class trip”",
        "“Recycling at the café”"
       ]
      }
     ]
    },
    {
     "h": "Answer to Your turn 2",
     "body": [
      "Your sentences will be different. Check that each one makes a claim that someone could agree with, question or act on. These are examples:",
      {
       "table": [
        [
         "Topic",
         "One possible main message"
        ],
        [
         "The office printer",
         "From Monday, print in black and white unless a client needs color"
        ],
        [
         "Our class trip",
         "A trip to the science museum costs less than the zoo and fits the course better"
        ],
        [
         "Recycling at the café",
         "A second recycling bin by the door would halve what goes into the trash"
        ]
       ]
      },
      "If one of yours still reads like a title (“Printer rules”), add what should change: who does what, from when, and why."
     ]
    },
    {
     "h": "Start your practice deck",
     "body": [
      "Now put your main message where you will see it every time you open your deck: on the first slide.",
      {
       "h": "Your turn 3"
      },
      "Start the practice deck that you will build through the whole unit. Open the Google Slides app and tap **+** (bottom right), then **New presentation** (some versions offer a template list first: choose a blank one). The first slide has two boxes. Tap the top one (it says **Tap to add title**) and type your main message. Tap the lower box and type your name. Then name the deck **Practice talk**: tap **⋮** and look for **Rename** (in some versions it is under **Share & export**). If you can’t find it, rename it later from the app’s file list (**⋮** next to the deck → **Rename**).",
      "**Expected result:** a one-slide deck called Practice talk, with your main message as the large title and your name under it. It saves by itself, so you can close the app and come back. On a computer, the same deck is at slides.google.com."
     ]
    },
    {
     "h": "Common misconceptions",
     "body": [
      {
       "list": [
        "**“More slides means more effort, so the audience will be impressed.”** Audiences remember clear messages, not slide counts.",
        "**“The slides should contain everything, so people can read them later.”** Then you are reading a document aloud. Put the detail in a [[handout]] or a document, and keep the slides for the talk.",
        "**“I’ll work out what I’m saying while I build the slides.”** That produces slides about a topic, not a talk that makes a point. Decide the message first.",
        "**“Planning is for long talks.”** A two-minute update needs it most: there is no time to go off the subject."
       ]
      },
      {
       "key": "Audience first, then purpose, then one main message. Open the app only to write that message down."
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t1u10-l1-x7",
     "type": "mcq",
     "q": "Lucía’s manager wants “a deck” summarizing a policy change that staff will read on their own, with no meeting. What should she suggest?",
     "options": [
      {
       "t": "A short document or PDF written in full sentences",
       "ok": true,
       "why": "Staff will read this alone, so nobody will be there to explain the slides. Slides for a talk rely on the speaker. A document can hold the complete explanations that readers need."
      },
      {
       "t": "Normal presentation slides with one word per slide, so it looks modern",
       "why": "There’s no speaker to explain them, so readers would have to guess what the single words mean."
      },
      {
       "t": "Slides with the full text in tiny type",
       "why": "Full text on slides is really a document squeezed into the wrong shape. Tiny type is also hard to read, especially on phones."
      },
      {
       "t": "A video of the slides with music and no narration",
       "why": "Music doesn’t help anyone understand a policy, and the staff still wouldn’t get an explanation."
      }
     ],
     "after": 1
    },
    {
     "id": "t1u10-l1-x9",
     "after": 2,
     "type": "match",
     "q": "Match each talk with its kind of presentation.",
     "pairs": [
      [
       "A nurse shows new staff how to use the ward’s booking screen",
       "Instructional",
       "After the talk, the new staff should be able to use the booking screen themselves."
      ],
      [
       "A treasurer reports this year’s income and spending to club members",
       "Informational",
       "The members should understand the numbers. They don’t have to decide anything or learn a new skill."
      ],
      [
       "A parent asks the school board to add a pedestrian crossing",
       "Persuasive",
       "The parent wants the school board to do something: add the crossing."
      ],
      [
       "A retiring coach thanks the team and encourages them for next season",
       "Inspirational",
       "The coach wants to motivate the team."
      ]
     ]
    },
    {
     "id": "t1u10-l1-x10",
     "after": 2,
     "type": "mcq",
     "q": "Kenji will explain a new expense form to 12 managers who already use the old one every week. Which note on his audience card helps him plan most?",
     "options": [
      {
       "t": "“They know the old form well. They care about saving time.”",
       "ok": true,
       "why": "Now Kenji knows what he can skip (the basics they already know) and what to stress (what changes, and how it saves time)."
      },
      {
       "t": "“Audience: managers.”",
       "why": "“Managers” is true, but it’s too little to plan with. What do they know already, and what do they care about?"
      },
      {
       "t": "“I want to use the blue theme.”",
       "why": "The theme is a design choice, and it tells Kenji nothing about his audience. Design comes much later."
      },
      {
       "t": "“The form has 14 fields.”",
       "why": "The number of fields is a fact about the form. It doesn’t tell Kenji what these managers need from the talk."
      }
     ]
    },
    {
     "id": "t1u10-l1-x1",
     "type": "sort",
     "q": "Sort each line: is it a clear main message, or only a topic?",
     "buckets": [
      "Main message",
      "Only a topic"
     ],
     "items": [
      {
       "t": "“Moving the bake sale to Saturday mornings doubled our sales last year, so let’s do it again.”",
       "b": 0,
       "why": "The sentence says that Saturday mornings work better and that the club should do this again. Everybody can remember it."
      },
      {
       "t": "“The bake sale”",
       "b": 1,
       "why": "You learn what the talk is about, but nothing more. What should the audience think or do afterward?"
      },
      {
       "t": "“New patient handover sheet”",
       "b": 1,
       "why": "This is only the topic. A message would say what changes, for example: “From Monday, use the new sheet for every handover.”"
      },
      {
       "t": "“From Monday, every shift handover uses the new one-page sheet.”",
       "b": 0,
       "why": "The audience knows exactly what changes and when."
      },
      {
       "t": "“Some thoughts about our website”",
       "b": 1,
       "why": "The audience can’t tell what the speaker wants from them."
      },
      {
       "t": "“Our website loses most visitors at the payment page, and a shorter form should fix that.”",
       "b": 0,
       "why": "The sentence names a problem and a solution, and the audience can discuss both."
      }
     ],
     "after": 4
    },
    {
     "id": "t1u10-l1-x8",
     "type": "explain",
     "q": "Explain why you should decide a talk’s main message before you open the slides app.",
     "hint": "What do slides do in a talk? What tends to happen if you start by choosing a design?",
     "model": "Slides are a visual aid that supports the speaker; they don’t do the presenting. If you start in the app, you pick a design and start typing, and you end up with slides about a topic instead of a talk that makes a point. The main message is one sentence, a claim rather than a topic, that the audience should remember if they forget everything else. For example: “Six more volunteers would keep the garden open on Saturdays.” Once it is written, it decides what goes in and what stays out, so every slide supports it.",
     "points": [
      "Says slides support the speaker rather than replace them",
      "Says the main message is one sentence that makes a claim, not a topic",
      "Says the message decides what to include and what to leave out",
      "Says starting in the app leads to slides about a topic or time spent on design"
     ],
     "after": 4
    }
   ],
   "apply": {
    "intro": "Finish the planning card for your own talk, and start the deck in the app you will use. Choose your app below.",
    "tasks": [
     {
      "t": "Write your audience and purpose card",
      "write": "Audience · What they already know · What they care about · Purpose · Main message in one sentence",
      "how": [
       "Use the talk you chose in Your turn 1, or choose another real one.",
       "Add the answer you skipped in Your turn 1: **What do they already know?**",
       "Write your main message as one sentence that makes a claim. Read it aloud: could a listener repeat it in one breath?",
       "Copy the five lines into the box below, or keep them in your notes app."
      ]
     },
     {
      "t": "Start the deck with your message on the first slide",
      "app": {
       "google": [
        "**Phone:** in the Google Slides app, tap **+** → **New presentation**. **Computer:** go to slides.google.com and click **Blank presentation** (a **+** tile).",
        "Type your main message in the title box (**Click to add title** on a computer) and your name in the box under it.",
        "Name the deck **Practice talk**. **Phone:** **⋮** → **Rename** (or **Share & export** → **Rename**). **Computer:** click the name at the top left."
       ],
       "ms": [
        "Open PowerPoint (desktop, or PowerPoint for the web at office.com with a free Microsoft account) and choose **Blank presentation**.",
        "Click **Click to add title** and type your main message. Type your name in the subtitle box.",
        "Save it as **Practice talk**. PowerPoint for the web saves to OneDrive by itself; rename it by clicking the name at the top."
       ],
       "libre": [
        "Open LibreOffice Impress. If a template window opens, close it to get a blank presentation.",
        "Click **Click to add Title** and type your main message, then add your name in the text box under it.",
        "Choose **File → Save** and name it **Practice talk**."
       ],
       "apple": [
        "Open Keynote (Mac, iPad or iPhone) and choose a plain theme.",
        "Double-click (or tap) the title and type your main message; put your name in the subtitle.",
        "Save it as **Practice talk**."
       ]
      }
     }
    ],
    "proof": "A card with your audience, purpose and one-sentence main message, and a deck called Practice talk whose first slide shows that message."
   },
   "read": [
    {
     "book": "wss",
     "where": "Chapter 6, Section 6.1 “Presentation and Design Essentials”: “Understanding Your Audience and Purpose” and “Create a Plan Before Getting Started”"
    }
   ]
  },
  {
   "id": "t1u10-l6",
   "title": "Shape, storyboard and time",
   "minutes": 85,
   "hook": {
    "q": "You have a 20-minute slot. The organizer keeps 5 minutes for questions. Roughly how many ordinary slides should you plan?",
    "options": [
     "About 15",
     "About 20",
     "About 25",
     "About 40"
    ],
    "answer": 0,
    "reveal": "**About 15.** Questions come out of the slot, so you have 15 minutes of talking. A common starting guide is about one minute per slide. This lesson gives your talk a shape (an opening, a few points and a close), sketches it on paper, and fits it to the time."
   },
   "goals": [
    "Build an opening, three to five key points and a close with a call to action around your main message",
    "Choose an order that suits the purpose of the talk",
    "Storyboard a talk on paper, with a headline, a sketch and a speaking note per slide",
    "Work out your talking time and a rough slide count"
   ],
   "learn": [
    {
     "h": "Open, three to five points, close",
     "body": [
      {
       "lead": "With the main message written, you can give the talk a simple shape."
      },
      {
       "list": [
        "**Opening.** Earn attention in the first minute. An opening that does this is often called a **hook**. The textbook suggests a short story, a question, or a striking number, then one sentence that says what the talk will cover.",
        "**Key points.** Usually three to five ideas that support the message, in a sensible order. Each gets a few slides at most.",
        "**Close.** Repeat the message in different words, sum up the points, and end with a [[call-to-action|call to action]]: exactly what you want people to do next, such as “Sign up on the sheet by the door tonight”. Don’t end on a slide that only says “Questions?”. Questions can follow the close."
       ]
      },
      {
       "tip": "“Three to five points” is a common rule of thumb (the textbook uses it for closings), not a law. A few clear points are better than many rushed ones."
      }
     ]
    },
    {
     "h": "Pick an order that suits the purpose",
     "body": [
      "The kind of talk from Lesson 1 suggests an order for the points:",
      {
       "table": [
        [
         "Order",
         "Good for"
        ],
        [
         "Problem → cause → solution → next step",
         "Persuasive talks and proposals"
        ],
        [
         "Step 1 → step 2 → step 3",
         "Instructions and training"
        ],
        [
         "Past → present → future",
         "Updates and progress reports"
        ],
        [
         "Option A vs option B → recommendation",
         "Helping a group decide"
        ],
        [
         "Story → lesson → what it means for you",
         "Inspirational talks"
        ]
       ]
      },
      {
       "ex": "Imagine Priya’s talk about her community garden. It’s persuasive, so she uses a shorter form of the first order: the problem, then the solution, then the next step.\n\nOpening: “Last Saturday the garden gate was locked by 11.”\nPoint 1: Saturdays are at risk: only four regular volunteers.\nPoint 2: Six more people, two hours a month each, would cover it.\nPoint 3: No experience needed, and volunteers take food home.\nClose: “Six of us can keep it open. Sign up on the sheet by the door tonight.”",
       "label": "Example: a shape for a 10-minute talk"
      },
      {
       "h": "Your turn 1"
      },
      "Open the note with your card from Lesson 1. Under it, choose an order from the table and write five lines: an **opening**, **three key points** and a **close** that ends with a call to action. One line each.",
      "**Expected result:** five lines in the same shape as Priya’s. The close names one clear action: who does what, and when."
     ]
    },
    {
     "h": "Storyboard on paper first",
     "body": [
      "A [[storyboard]] is a sketch of the talk, with one box per slide, made before you build anything. Film makers use storyboards to plan scenes. For slides, each box holds three things:",
      {
       "list": [
        "a **headline**: ideally a short sentence that makes the slide’s point;",
        "a **rough sketch** of the picture, chart or number the slide will show;",
        "**what you will say**: one line."
       ]
      },
      "Paper or sticky notes work better than the app at this stage. You can move them in seconds and throw one away without regret. You also aren’t tempted to spend an hour on fonts before the story works. When the order feels right, the boxes become your slides.",
      {
       "fig": "<svg viewBox=\"0 0 340 430\"><text x=\"170\" y=\"20\" text-anchor=\"middle\">One sticky note per slide</text><rect class=\"d-gold\" x=\"8\" y=\"34\" width=\"156\" height=\"92\" rx=\"6\" stroke-width=\"2\"/><text x=\"86\" y=\"56\" text-anchor=\"middle\">Saturdays at risk</text><rect class=\"d-panel\" x=\"22\" y=\"68\" width=\"128\" height=\"46\" rx=\"4\"/><text class=\"s\" x=\"86\" y=\"95\" text-anchor=\"middle\">photo: empty beds</text><text class=\"s\" x=\"86\" y=\"144\" text-anchor=\"middle\">1 · Say: last Saturday</text><rect class=\"d-gold\" x=\"176\" y=\"34\" width=\"156\" height=\"92\" rx=\"6\" stroke-width=\"2\"/><text x=\"254\" y=\"56\" text-anchor=\"middle\">We need 6 people</text><rect class=\"d-panel\" x=\"190\" y=\"68\" width=\"128\" height=\"46\" rx=\"4\"/><text class=\"s\" x=\"254\" y=\"95\" text-anchor=\"middle\">big number: 6</text><text class=\"s\" x=\"254\" y=\"144\" text-anchor=\"middle\">2 · Say: who helps now</text><rect class=\"d-gold\" x=\"8\" y=\"170\" width=\"156\" height=\"92\" rx=\"6\" stroke-width=\"2\"/><text x=\"86\" y=\"192\" text-anchor=\"middle\">2 hours a month</text><rect class=\"d-panel\" x=\"22\" y=\"204\" width=\"128\" height=\"46\" rx=\"4\"/><text class=\"s\" x=\"86\" y=\"231\" text-anchor=\"middle\">calendar sketch</text><text class=\"s\" x=\"86\" y=\"280\" text-anchor=\"middle\">3 · Say: the schedule</text><rect class=\"d-gold\" x=\"176\" y=\"170\" width=\"156\" height=\"92\" rx=\"6\" stroke-width=\"2\"/><text x=\"254\" y=\"192\" text-anchor=\"middle\">No experience needed</text><rect class=\"d-panel\" x=\"190\" y=\"204\" width=\"128\" height=\"46\" rx=\"4\"/><text class=\"s\" x=\"254\" y=\"231\" text-anchor=\"middle\">photo: tools</text><text class=\"s\" x=\"254\" y=\"280\" text-anchor=\"middle\">4 · Say: we train you</text><rect class=\"d-gold\" x=\"8\" y=\"306\" width=\"156\" height=\"92\" rx=\"6\" stroke-width=\"2\"/><text x=\"86\" y=\"328\" text-anchor=\"middle\">What you get back</text><rect class=\"d-panel\" x=\"22\" y=\"340\" width=\"128\" height=\"46\" rx=\"4\"/><text class=\"s\" x=\"86\" y=\"367\" text-anchor=\"middle\">basket of food</text><text class=\"s\" x=\"86\" y=\"416\" text-anchor=\"middle\">5 · Say: food, friends</text><rect class=\"d-gold\" x=\"176\" y=\"306\" width=\"156\" height=\"92\" rx=\"6\" stroke-width=\"2\"/><text x=\"254\" y=\"328\" text-anchor=\"middle\">Sign up today</text><rect class=\"d-panel\" x=\"190\" y=\"340\" width=\"128\" height=\"46\" rx=\"4\"/><text class=\"s\" x=\"254\" y=\"367\" text-anchor=\"middle\">link + QR code</text><text class=\"s\" x=\"254\" y=\"416\" text-anchor=\"middle\">6 · Say: pass the sheet</text></svg>",
       "alt": "Six sticky notes in two columns, one per planned slide. Each has a headline, a rough sketch and what to say. 1: Saturdays at risk, photo of empty beds, say: last Saturday. 2: We need 6 people, a big number 6, say: who helps now. 3: 2 hours a month, a calendar sketch, say: the schedule. 4: No experience needed, photo of tools, say: we train you. 5: What you get back, a basket of food, say: food, friends. 6: Sign up today, a link and QR code, say: pass the sheet.",
       "cap": "Priya’s storyboard: a headline, a sketch and a speaking note per slide. The order can change before any slide is built."
      },
      "Read the headlines alone, top to bottom: “Saturdays at risk. We need 6 people. 2 hours a month. No experience needed. What you get back. Sign up today.” They tell the whole story. That is a good sign: if the headlines make sense on their own, the structure works.",
      {
       "h": "Your turn 2"
      },
      "Fold a sheet of paper into six or eight boxes, or use sticky notes. Make one box per slide for your own talk: a headline, a quick sketch, and one line of what you’ll say. Start with the opening and end with the close. Then read only the headlines aloud, in order. If they don’t tell the story, move boxes or rewrite headlines. Take a photo of the finished storyboard with your phone.",
      "**Expected result:** five to eight boxes. Read alone, the headlines make the main message clear, and the last box contains the call to action."
     ]
    },
    {
     "h": "Fit the talk to the time",
     "body": [
      "Time is part of the plan, not something to discover on the day. Three habits help:",
      {
       "list": [
        "**Subtract first.** Take the time slot, then remove the time for questions, introductions and any changeover. What is left is your **talking time**.",
        "**Estimate slides from talking time.** The textbook suggests about **one minute per slide** as a starting guide, and fifteen to twenty seconds for a slide that is only a picture. Treat it as a rough guide: some slides take three minutes, some five seconds.",
        "**Rehearse aloud and time it** (Lesson 9 shows how). Timing a silent read-through usually gives too short a time."
       ]
      },
      {
       "ex": "Dmitri has a 20-minute slot at a staff training day. The organizer wants 5 minutes for questions, and the chair needs 1 minute to introduce him.\n\nTalking time: 20 − 5 − 1 = 14 minutes.\nAt roughly one minute per slide, that is about 14 slides at most. His first storyboard had 26 boxes, so he merges or cuts about half before building anything.",
       "label": "Example: from time slot to slide count"
      },
      {
       "h": "Your turn 3"
      },
      "Work these out in your head or with your phone’s calculator, and write the answers down. (a) Hana has a 30-minute slot, with 8 minutes kept for questions and 2 minutes for a welcome. What is her talking time, and roughly how many ordinary slides? (b) Do the same for your own talk: your slot, minus questions and introductions. Compare the result with the number of boxes in your storyboard."
     ]
    },
    {
     "h": "Answer to Your turn 3",
     "body": [
      "(a) 30 − 8 − 2 = **20 minutes** of talking time, so about **20 slides** at most. If some of her slides are picture-only, she can have a few more of those.",
      "(b) Your own numbers. If your storyboard has more boxes than talking minutes, merge two boxes that make the same point, or cut the weakest point. Don’t plan to talk faster: a rushed talk is hard to follow.",
      {
       "key": "Shape, storyboard and time are all decided on paper. The app comes next."
      }
     ]
    },
    {
     "h": "Common misconceptions",
     "body": [
      {
       "list": [
        "**“A good opening is a joke.”** It can be, if it fits. A short story, a question or one striking number works just as well, as long as it leads to the message.",
        "**“The last slide should say ‘Questions?’”** End on your message and your call to action. Questions can follow, with that slide still on screen.",
        "**“One minute per slide is a rule.”** It is a starting guide for planning. Only a timed rehearsal tells you the real length.",
        "**“If it runs long, I’ll talk faster.”** Cut a whole point instead. A rushed talk is hard to follow."
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t1u10-l1-x2",
     "type": "mcq",
     "q": "Fatima will train six new volunteers to use the food bank’s stock app. Which purpose and structure fit best?",
     "options": [
      {
       "t": "Instructional, structured step by step, with practice",
       "ok": true,
       "why": "After the training, the volunteers need to be able to *do* something. Going step by step matches how they’ll use the app."
      },
      {
       "t": "Inspirational, built around a moving story",
       "why": "A story might open the session well, but the volunteers are there to learn a skill. Without the steps, they won’t be able to use the app."
      },
      {
       "t": "Persuasive, structured as problem → solution",
       "why": "The volunteers don’t need to be convinced to use the app. They need to learn how it works."
      },
      {
       "t": "Informational, a history of how the food bank chose the stock app",
       "why": "The history may be interesting, but it won’t help anyone use the app on Monday."
      }
     ],
     "after": 1
    },
    {
     "id": "t1u10-l1-x5",
     "type": "match",
     "q": "Match each situation with the structure that suits it best.",
     "pairs": [
      [
       "Ana asks her team to choose between two delivery companies.",
       "Option A vs option B → recommendation",
       "The team has to choose. Show both options fairly, and then recommend one."
      ],
      [
       "Dmitri reports how a six-month project is going.",
       "Past → present → future",
       "In an update, you say what’s been done, where the project is now and what comes next."
      ],
      [
       "Mei teaches parents to set up a school app.",
       "Step 1 → step 2 → step 3",
       "The parents should see the steps in the order in which they’ll do them."
      ],
      [
       "Sione asks the council to fix a dangerous crossing.",
       "Problem → cause → solution → next step",
       "The council has to understand the problem first. Then it will listen to the solution."
      ]
     ],
     "after": 1
    },
    {
     "id": "t1u10-l1-x3",
     "type": "order",
     "q": "Put the steps of planning a presentation in a sensible order.",
     "items": [
      {
       "t": "Describe the audience and the purpose (what they should do or think afterward)",
       "why": "First, think about who will listen and what should change for them. All the other steps depend on this."
      },
      {
       "t": "Write the main message in one sentence",
       "why": "When you know the purpose, you can write the message. The whole talk supports this one sentence."
      },
      {
       "t": "Choose three to five key points and an order for them",
       "why": "The key points support the message, so you need the message first."
      },
      {
       "t": "Storyboard on paper: one box per slide with a headline, a sketch and what you’ll say",
       "why": "On paper, you can see the structure of the talk, and you can still change it quickly."
      },
      {
       "t": "Build the slides in the app",
       "why": "Start the app only when the talk works on paper."
      },
      {
       "t": "Rehearse aloud with a timer, and cut if needed",
       "why": "When you practice aloud, you see if the talk fits into your time."
      }
     ],
     "after": 4
    },
    {
     "id": "t1u10-l1-x4",
     "type": "number",
     "q": "Tomás has a 15-minute slot and must leave 4 minutes for questions. Using the textbook’s rough guide of about one minute per slide, how many slides should he plan, at most?",
     "answer": 11,
     "tol": 0,
     "unit": "slides",
     "why": "Tomás can talk for 15 − 4 = 11 minutes. With about one minute per slide, that’s 11 slides at most.",
     "wrongs": [
      {
       "v": 15,
       "why": "You used all 15 minutes, so there’s no time for the questions."
      },
      {
       "v": 19,
       "why": "You added the time for questions. Subtract it, because the questions are part of the 15 minutes."
      },
      {
       "v": 44,
       "why": "You calculated with 15 seconds per slide. The textbook says that only for slides with nothing but a picture. For normal slides, plan about a minute each."
      }
     ],
     "after": 4
    },
    {
     "id": "t1u10-l1-x6",
     "type": "spot",
     "q": "Here is Oluwaseun’s plan for a 10-minute talk to the small business owners’ group. Tap the parts that need fixing.",
     "ask": "needs fixing",
     "parts": [
      "Audience: ",
      {
       "t": "“everyone”",
       "flag": true,
       "why": "“Everyone” is too vague to plan with. Who will be there: store owners or their staff? How many? What do they already know?"
      },
      ". Purpose: ",
      {
       "t": "get at least five businesses to join the shared delivery scheme",
       "flag": false,
       "why": "This goal is clear and he can measure it. After the talk, he’ll know whether it worked."
      },
      ". Main message: ",
      {
       "t": "sharing one van cuts each store’s delivery costs",
       "flag": false,
       "why": "This is a clear claim in one sentence, and it supports his purpose. He’ll need his figures to back it up."
      },
      ". Slides: ",
      {
       "t": "30 slides, including the full 12-month spreadsheet",
       "flag": true,
       "why": "Thirty slides are far too many for 10 minutes (about one a minute is a common starting point), and nobody can read a full spreadsheet on a slide. He should show the one number that matters."
      },
      ". Opening: ",
      {
       "t": "a quick question: “Who paid for a half-empty van this week?”",
       "flag": false,
       "why": "This question is a good hook. It’s short and relevant, and it gets the audience thinking about the problem."
      },
      ". Ending: ",
      {
       "t": "a slide that just says “Questions?”",
       "flag": true,
       "why": "His close should repeat the message and ask people to do something, such as “Sign up by Friday”. Questions can come after that."
      }
     ],
     "after": 4
    }
   ],
   "apply": {
    "intro": "Turn your plan into a storyboard and a slide count. This is all paper and a notes app, so it works anywhere.",
    "tasks": [
     {
      "t": "Storyboard your talk and fit it to the time",
      "write": "Time slot · minus questions and introductions · talking time · number of boxes · what I cut or merged",
      "how": [
       "Use your storyboard from Your turn 2, or make one now: one box per slide with a headline, a sketch and what you’ll say.",
       "Check the shape: an opening, three to five key points, and a close with a call to action.",
       "Read only the headlines aloud. If they don’t tell the story, rearrange or rewrite.",
       "Work out your talking time and compare it with the number of boxes. Cut or merge until they roughly match.",
       "Take a photo of the storyboard. You will build the slides from it in the next lesson."
      ]
     }
    ],
    "proof": "A photographed storyboard whose headlines tell the story and end with a call to action. Your talking time roughly matches the number of boxes."
   },
   "read": [
    {
     "book": "wss",
     "where": "Chapter 7, Section 7.1 “Effective Presentation Skills”: “Opening a Presentation” and “Closing a Presentation”"
    },
    {
     "book": "wss",
     "where": "Chapter 6, Section 6.1 “Presentation and Design Essentials”: “Create a Plan Before Getting Started”"
    }
   ]
  },
  {
   "id": "t1u10-l7",
   "title": "Build the first slides",
   "minutes": 85,
   "hook": {
    "q": "Your storyboard has seven boxes. What is the quickest way to start the slides?",
    "options": [
     "One slide per box, with the box’s headline typed as the slide’s title",
     "Choose a design first, then decide what each slide says",
     "Copy all your notes onto one long slide, then split it up",
     "Ask an AI tool to write the whole talk, then read it"
    ],
    "answer": 0,
    "reveal": "**One slide per box, headline as the title.** The story is already decided, so building is quick. This lesson shows the moves you need in the app: add, move, copy and delete slides, write notes only you can see, undo mistakes, and play the deck the way the audience will see it."
   },
   "goals": [
    "Name the main parts of a slides app’s screen: the slide, the slide list and the notes area",
    "Add, move, duplicate and delete slides, and undo a mistake",
    "Put what you will say into speaker notes",
    "Play the deck full screen, and use AI drafting tools with care"
   ],
   "learn": [
    {
     "h": "From storyboard to slides",
     "body": [
      {
       "lead": "Building the slides is now mostly copying: one storyboard box becomes one slide."
      },
      "Every slides app has the same three areas. The big one is the **slide** you are editing. Beside it (or below it on a phone) is the **slide list**: small pictures of every slide, called **thumbnails**, in order. Under the slide on a computer is the **notes area**, where you type what you want to say. On a phone the notes area is hidden until you open it.",
      {
       "fig": "<svg viewBox=\"0 0 340 300\"><rect class=\"d-panel\" x=\"70\" y=\"6\" width=\"200\" height=\"288\" rx=\"18\" stroke-width=\"2\"/><rect class=\"d-lup\" x=\"84\" y=\"30\" width=\"172\" height=\"100\" rx=\"4\" stroke-width=\"2\"/><text x=\"170\" y=\"72\" text-anchor=\"middle\">Slide you</text><text x=\"170\" y=\"90\" text-anchor=\"middle\">are editing</text><rect class=\"d-sage\" x=\"84\" y=\"140\" width=\"172\" height=\"58\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"164\" text-anchor=\"middle\">Speaker notes:</text><text class=\"s\" x=\"170\" y=\"183\" text-anchor=\"middle\">only you see these</text><rect class=\"d-gold\" x=\"84\" y=\"210\" width=\"50\" height=\"34\" rx=\"3\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"145\" y=\"210\" width=\"50\" height=\"34\" rx=\"3\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"206\" y=\"210\" width=\"50\" height=\"34\" rx=\"3\" stroke-width=\"2\"/><text x=\"109\" y=\"232\" text-anchor=\"middle\">1</text><text x=\"170\" y=\"232\" text-anchor=\"middle\">2</text><text x=\"231\" y=\"232\" text-anchor=\"middle\">3</text><text class=\"s\" x=\"170\" y=\"266\" text-anchor=\"middle\">Slide list (thumbnails):</text><text class=\"s\" x=\"170\" y=\"283\" text-anchor=\"middle\">touch and hold one to move it</text></svg>",
       "alt": "A phone screen with three areas. At the top, a large box: the slide you are editing. Under it, a box labeled speaker notes, only you see these. At the bottom, three small numbered boxes, 1, 2 and 3, labeled slide list (thumbnails): touch and hold one to move it.",
       "cap": "The three areas of a slides app. On a computer the slide list is usually on the left, and the notes are under the slide."
      },
      "Each new slide comes with boxes ready for you to type in. The top one, the **title box**, says **Tap to add title** (on a computer, **Click to add title**). Type your storyboard headline there. Lesson 4 explains why that box matters more than a text box you draw yourself.",
      {
       "h": "Your turn 1"
      },
      "Open your **Practice talk** deck in the Google Slides app and tap the **pencil** if you see one. Add one slide for each storyboard box after the first: tap the **New slide** button (a **+** beside or below the slide list; in some versions it is under **+** Insert → **New slide**). If the app asks you to choose a layout, pick **Title and body**. Tap **Tap to add title** and type the box’s headline. Repeat for every box.",
      "**Expected result:** one slide per storyboard box, each with its headline as the title. The slide list shows them in order. On a computer, a new slide is **Slide → New slide**, or [[kbd:Ctrl]] + [[kbd:M]] ([[kbd:Cmd]] + [[kbd:M]] on a Mac)."
     ]
    },
    {
     "h": "Move, copy, delete and undo",
     "body": [
      "Your order will change as you work. Four moves cover almost everything:",
      {
       "table": [
        [
         "To…",
         "Phone (Google Slides app)",
         "Computer (Google Slides)"
        ],
        [
         "Move a slide",
         "Touch and hold its thumbnail, then drag it",
         "Drag its thumbnail in the slide list"
        ],
        [
         "Copy a slide",
         "Touch and hold the thumbnail → **Duplicate**",
         "Right-click the thumbnail → **Duplicate slide**, or [[kbd:Ctrl]] + [[kbd:D]]"
        ],
        [
         "Delete a slide",
         "Touch and hold the thumbnail → **Delete**",
         "Select the thumbnail and press [[kbd:Delete]]"
        ],
        [
         "Undo the last change",
         "The curved **Undo** arrow at the top",
         "[[kbd:Ctrl]] + [[kbd:Z]] ([[kbd:Cmd]] + [[kbd:Z]] on a Mac)"
        ]
       ]
      },
      "Menus differ a little between versions. If you don’t see **Duplicate** after touching and holding, tap the slide once and look under **⋮**. To see all slides at once on a computer, choose **View → Grid view** (PowerPoint calls it **Slide Sorter**). Big changes in order are easier there.",
      {
       "h": "Your turn 2"
      },
      "Practice each move once on your deck. Duplicate slide 2. Delete the copy. Drag slide 3 so it becomes slide 2. Then tap **Undo** once.",
      "**Expected result:** after Undo, slide 3 is back where it was, because Undo reverses only the last change. The copy you deleted stays deleted. Nothing else has changed."
     ]
    },
    {
     "h": "Your notes go under the slide",
     "body": [
      "The third line of each storyboard box, what you will say, goes into the [[speaker-notes|speaker notes]]: text attached to a slide that you can see while presenting and the audience can’t. Lesson 9 shows how to write good notes and practice with them. For now, copy your storyboard line.",
      {
       "warn": "Notes are saved in the deck. If you share the deck later, other people can read them. Never write anything in notes that you wouldn’t say to the audience."
      },
      "**Playing** the deck shows it full screen, as the audience will see it. In the phone app, tap **Present** or **▶** at the top. Swipe left for the next slide, and use your phone’s Back gesture (or tap the screen and choose **Exit**) to stop. On a computer, click **Slideshow**; arrow keys move between slides and [[kbd:Esc]] stops.",
      {
       "h": "Your turn 3"
      },
      "Open the speaker notes on two of your slides and type your “what I’ll say” line in each. In the phone app, tap **⋮** and turn on **Speaker notes** (some versions show a notes button under the slide instead). Then play the deck from slide 1 to the end.",
      "**Expected result:** your notes appear under the slide while you edit, but not on the full-screen slides when you play the deck. Every headline is readable full screen. If a headline wraps onto three lines, write a shorter one."
     ]
    },
    {
     "h": "AI drafting tools: helpful, with care",
     "body": [
      "PowerPoint, Google Slides and Keynote can offer to write slides or suggest designs for you, using AI (artificial intelligence: software that writes text or makes pictures from examples it has learned). The names and limits change often, and some need a paid plan. Used with care, they can save time on wording and layout.",
      {
       "list": [
        "**The tool can’t know your audience or your message.** Give it your plan from Lessons 1 and 2, with the audience and the message, as well as the topic. Otherwise you get slides about a topic again.",
        "**Check every fact, name and number it writes.** AI tools can state wrong things confidently. Your name is on the talk.",
        "**Think before you paste.** Don’t give a tool private details about people, or work information you aren’t allowed to share.",
        "**Label made-up pictures.** If you use an AI-generated image, say so (Lesson 6 covers this)."
       ]
      },
      {
       "key": "The plan still comes first. A tool can help you build slides faster; it can’t decide what your talk is for."
      }
     ]
    },
    {
     "h": "Common misconceptions",
     "body": [
      {
       "list": [
        "**“I have to finish one slide before starting the next.”** Put all the headlines in first. Then you can see the whole talk and fix the order.",
        "**“Deleting a slide is permanent.”** Undo brings it back right away. In Google Slides, **File → Version history** also keeps older versions of the whole deck.",
        "**“The audience will see my notes.”** Not when you play the deck. They can read them only if you share the file itself.",
        "**“An AI tool can plan the talk for me.”** It can draft wording. Only you know who is listening and what should change for them."
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t1u10-l7-x1",
     "after": 1,
     "type": "match",
     "q": "Match each job with the move that does it in a slides app.",
     "pairs": [
      [
       "Slide 5 belongs before slide 2",
       "Drag its thumbnail in the slide list",
       "The slide list shows the slides in order. When you drag a thumbnail, you change that order."
      ],
      [
       "You need a second slide like slide 3, with small changes",
       "Duplicate the slide",
       "The copy has the same layout and text, so you only change what’s different."
      ],
      [
       "You just deleted the wrong slide",
       "Undo",
       "Undo takes back the last thing you did, even if you deleted a slide."
      ],
      [
       "You want to see the slides as the audience will",
       "Play the deck (Present or Slideshow)",
       "When you play the deck, each slide fills the screen, without notes or menus."
      ]
     ]
    },
    {
     "id": "t1u10-l7-x2",
     "after": 2,
     "type": "mcq",
     "q": "Mei types “Tell the story about the locked gate” on her slide, under the headline, so she won’t forget it. What is the better place for it?",
     "options": [
      {
       "t": "The speaker notes for that slide",
       "ok": true,
       "why": "Speaker notes are for Mei. She sees them while she’s presenting, and the audience sees only the slide."
      },
      {
       "t": "A second slide straight after it",
       "why": "The audience would see her reminder on that slide. Prompts for the speaker don’t belong on any slide."
      },
      {
       "t": "The slide’s title, so it is bigger",
       "why": "A title should tell the audience what the slide’s point is, and this is only a reminder to herself."
      },
      {
       "t": "Nowhere: speakers shouldn’t need reminders",
       "why": "Plenty of speakers use short prompts, and they’re useful. Mei only needs to put hers in the notes."
      }
     ]
    },
    {
     "id": "t1u10-l7-x3",
     "after": 3,
     "type": "sort",
     "q": "Sort each way of using an AI drafting tool: sensible, or risky?",
     "buckets": [
      "Sensible",
      "Risky"
     ],
     "items": [
      {
       "t": "Giving it your audience, purpose and main message, then editing what it writes",
       "b": 0,
       "why": "The tool follows your plan, and you decide how the final text sounds."
      },
      {
       "t": "Asking it to suggest shorter headlines for slides you wrote",
       "b": 0,
       "why": "This is a small job, and you see right away if a headline is better."
      },
      {
       "t": "Using the statistics it adds without checking where they come from",
       "b": 1,
       "why": "AI tools can make up numbers. For every figure in your talk, you need a source you can name."
      },
      {
       "t": "Pasting in a colleague’s health details so the slides sound personal",
       "b": 1,
       "why": "You’d give private information to an outside service. Leave personal details out."
      },
      {
       "t": "Checking every name and date it wrote against your own notes",
       "b": 0,
       "why": "You’re responsible for the facts, no matter who or what wrote the first draft."
      },
      {
       "t": "Letting it choose the talk’s purpose for you",
       "b": 1,
       "why": "Only you know who will listen and what should change for them, and the whole talk depends on that."
      }
     ]
    },
    {
     "id": "t1u10-l7-x4",
     "after": 2,
     "type": "mcq",
     "q": "Tomás drags slide 4 to the wrong place and then deletes slide 6 by mistake. He taps Undo once. What happens?",
     "options": [
      {
       "t": "Slide 6 comes back; slide 4 stays in the wrong place",
       "ok": true,
       "why": "Undo takes back the most recent change first, and that was the deletion. If he taps Undo again, slide 4 moves back too."
      },
      {
       "t": "Both changes are reversed at once",
       "why": "One tap on Undo takes back one change, starting with the last one."
      },
      {
       "t": "Slide 4 moves back; slide 6 stays deleted",
       "why": "Deleting slide 6 was the last thing Tomás did, so Undo takes that back first."
      },
      {
       "t": "Nothing: deleted slides can’t be recovered",
       "why": "Undo can bring back a deleted slide. Version history can also bring back older versions of the deck."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Build your whole storyboard as slides, with notes, in the app you use. Choose your app below.",
    "tasks": [
     {
      "t": "Turn every storyboard box into a slide",
      "app": {
       "google": [
        "**Phone:** tap the **New slide** button (a **+** by the slide list), choose **Title and body** if asked, and type each headline in **Tap to add title**.",
        "**Computer:** use **Slide → New slide** ([[kbd:Ctrl]] + [[kbd:M]]) and type each headline in **Click to add title**.",
        "Type the “what I’ll say” line in the speaker notes (phone: **⋮** → **Speaker notes**; computer: the area under the slide, or **View → Show speaker notes**).",
        "Check the order in the slide list (computer: **View → Grid view**) and drag slides to fix it."
       ],
       "ms": [
        "For each box, choose **Home → New Slide** and type the headline into **Click to add title**.",
        "Desktop PowerPoint also has **View → Outline View**: type one headline per line and press [[kbd:Enter]] to start the next slide.",
        "Type the “what I’ll say” line in the notes area under each slide (if it is hidden, choose **View → Notes**).",
        "Check the order in **View → Slide Sorter** and drag slides to fix it."
       ],
       "libre": [
        "Choose **View → Outline**. Type one headline per line; each line becomes a new slide.",
        "Return with **View → Normal** and add your “what I’ll say” line in **View → Notes**.",
        "Use **View → Slide Sorter** to see and rearrange all slides."
       ],
       "apple": [
        "Choose **View → Outline** (Mac) to type headlines one per line; each becomes a slide. On iPhone or iPad, tap **+** at the bottom of the slide list for each new slide.",
        "Choose **View → Show Presenter Notes** and add your “what I’ll say” line for each slide.",
        "Choose **View → Light Table** (Mac) to see all slides at once and drag to rearrange."
       ]
      }
     },
     {
      "t": "Play the deck from start to finish",
      "write": "Slides whose headline was too long · slides in the wrong order · what I changed",
      "how": [
       "Play the deck from the first slide: **Present** or **▶** on a phone, **Slideshow** (Google Slides) or **Slide Show → From Beginning** (PowerPoint) on a computer.",
       "Read each headline as if you were in the audience. Note any that are too long or out of order.",
       "Stop the show (Back gesture on a phone, [[kbd:Esc]] on a computer) and fix what you noted."
      ]
     }
    ],
    "proof": "A deck with one slide per storyboard box, a headline in each title box, notes on at least two slides, and an order you have checked by playing it."
   },
   "read": [
    {
     "book": "wss",
     "where": "Chapter 6, Section 6.2 “Designing a Presentation in Microsoft PowerPoint” and Section 6.5 “Designing a Presentation in Google Slides”"
    }
   ]
  },
  {
   "id": "t1u10-l2",
   "title": "Themes, layouts and slide shape",
   "minutes": 85,
   "hook": {
    "q": "Kenji changes his deck to a new design. Most slides update, but on some the old text stays in the old font and place. Why?",
    "options": [
     "Those slides used text boxes he drew himself",
     "The new design was installed wrongly",
     "Designs can change colors but never fonts",
     "His phone is too old"
    ],
    "answer": 0,
    "reveal": "**He drew his own text boxes on those slides.** Text typed into the boxes that come with each slide follows the design. Boxes you draw yourself keep their own font and place. This lesson shows how a design is stored once for the whole deck, and how to make every slide follow it."
   },
   "goals": [
    "Choose the slide shape (16:9 or 4:3) before you build, and explain what happens when it doesn’t match the screen",
    "Explain how a theme, the slide master, layouts and placeholders fit together",
    "Type into placeholders instead of drawing loose text boxes, and change a slide’s layout",
    "Make one deck-wide change on the master (or theme) and watch every slide follow"
   ],
   "learn": [
    {
     "h": "Pick the slide shape first",
     "body": [
      {
       "lead": "Before you design anything, check the shape of your slides, because changing it later affects every slide."
      },
      "The [[aspect-ratio|aspect ratio]] is a slide’s shape: its width compared with its height. **16:9** (widescreen) matches most modern TVs, laptops and projectors, and it is the default in PowerPoint, Google Slides and most other apps. **4:3** is squarer. It suits some older projectors. Google Slides also offers 16:10 (common on laptops) and custom sizes.",
      {
       "fig": "<svg viewBox=\"0 0 340 360\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">16:9 slide on a 4:3 screen</text><rect class=\"d-panel\" x=\"70\" y=\"28\" width=\"200\" height=\"150\" stroke-width=\"2\"/><rect class=\"d-softf\" x=\"70\" y=\"28\" width=\"200\" height=\"19\"/><rect class=\"d-softf\" x=\"70\" y=\"159\" width=\"200\" height=\"19\"/><rect class=\"d-lup\" x=\"70\" y=\"47\" width=\"200\" height=\"112\" stroke-width=\"2\"/><text x=\"170\" y=\"108\" text-anchor=\"middle\">slide</text><text x=\"170\" y=\"206\" text-anchor=\"middle\">4:3 slide on a 16:9 screen</text><rect class=\"d-panel\" x=\"50\" y=\"216\" width=\"240\" height=\"135\" stroke-width=\"2\"/><rect class=\"d-softf\" x=\"50\" y=\"216\" width=\"30\" height=\"135\"/><rect class=\"d-softf\" x=\"260\" y=\"216\" width=\"30\" height=\"135\"/><rect class=\"d-lup\" x=\"80\" y=\"216\" width=\"180\" height=\"135\" stroke-width=\"2\"/><text x=\"170\" y=\"288\" text-anchor=\"middle\">slide</text></svg>",
       "alt": "Two screens. Top: a widescreen 16 by 9 slide shown on a squarer 4 by 3 screen fills the width but leaves empty bands above and below. Bottom: a 4 by 3 slide shown on a widescreen 16 by 9 screen fills the height but leaves empty bands at the left and right.",
       "cap": "A mismatched slide still shows everything, but with empty bands, so the slide looks smaller than it could."
      },
      "A mismatch doesn’t hide content. The screen adds empty bands, and the slide looks smaller. Changing the shape *after* building is the real problem. Every slide changes at once, and the app must stretch, shrink or move things. PowerPoint asks whether to **Maximize** (content may spill off the slide) or **Ensure Fit** (content shrinks). Either way, check every slide afterward.",
      {
       "tip": "Ask about the screen before you build. Choose 16:9 unless you know the screen is 4:3. In Google Slides on a computer, the shape is under **File → Page setup**. The phone app may not have this setting, so check it on a computer."
      }
     ]
    },
    {
     "h": "Design is decided once, not on every slide",
     "body": [
      "Think of printed letterhead paper. The organization’s name, logo and colors are printed once, and every letter written on that paper shares them. Slides apps work the same way, in four layers:",
      {
       "list": [
        "A [[theme]] is a ready-made set of colors, fonts, background and layouts for the whole deck.",
        "The [[slide-master|slide master]] is the top-level slide that stores the theme’s settings. Change the font or logo there, and every slide that uses it changes.",
        "A [[slide-layout|layout]] is one arrangement of boxes for a kind of slide: a title slide, “title and body”, two columns, a section header.",
        "A [[placeholder]] is one of those labeled boxes (“Click to add title”) waiting for your text or picture. The title box you used in Lesson 3 is a placeholder."
       ]
      },
      {
       "fig": "<svg viewBox=\"0 0 340 344\"><defs><marker id=\"m1021\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><rect class=\"d-lup\" x=\"30\" y=\"10\" width=\"280\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"32\" text-anchor=\"middle\">Slide master (theme)</text><text class=\"s\" x=\"170\" y=\"52\" text-anchor=\"middle\">fonts · colors · background · logo</text><path class=\"d-ink\" d=\"M60,65 L60,96\" stroke-width=\"2\" marker-end=\"url(#m1021)\"/><path class=\"d-ink\" d=\"M170,65 L170,96\" stroke-width=\"2\" marker-end=\"url(#m1021)\"/><path class=\"d-ink\" d=\"M280,65 L280,96\" stroke-width=\"2\" marker-end=\"url(#m1021)\"/><rect class=\"d-gold\" x=\"8\" y=\"98\" width=\"104\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"60\" y=\"118\" text-anchor=\"middle\">Title</text><text x=\"60\" y=\"135\" text-anchor=\"middle\">slide</text><text class=\"s\" x=\"60\" y=\"155\" text-anchor=\"middle\">layout</text><rect class=\"d-gold\" x=\"118\" y=\"98\" width=\"104\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"118\" text-anchor=\"middle\">Title and</text><text x=\"170\" y=\"135\" text-anchor=\"middle\">content</text><text class=\"s\" x=\"170\" y=\"155\" text-anchor=\"middle\">layout</text><rect class=\"d-gold\" x=\"228\" y=\"98\" width=\"104\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"280\" y=\"118\" text-anchor=\"middle\">Two</text><text x=\"280\" y=\"135\" text-anchor=\"middle\">columns</text><text class=\"s\" x=\"280\" y=\"155\" text-anchor=\"middle\">layout</text><path class=\"d-ink\" d=\"M60,165 L60,194\" stroke-width=\"2\" marker-end=\"url(#m1021)\"/><path class=\"d-ink\" d=\"M170,165 L170,194\" stroke-width=\"2\" marker-end=\"url(#m1021)\"/><path class=\"d-ink\" d=\"M280,165 L280,194\" stroke-width=\"2\" marker-end=\"url(#m1021)\"/><rect class=\"d-panel\" x=\"8\" y=\"196\" width=\"104\" height=\"62\" rx=\"6\" stroke-width=\"2\"/><rect class=\"d-softf\" x=\"18\" y=\"214\" width=\"84\" height=\"14\" rx=\"2\"/><rect class=\"d-softf\" x=\"33\" y=\"234\" width=\"54\" height=\"8\" rx=\"2\"/><rect class=\"d-panel\" x=\"118\" y=\"196\" width=\"104\" height=\"62\" rx=\"6\" stroke-width=\"2\"/><rect class=\"d-softf\" x=\"128\" y=\"204\" width=\"84\" height=\"12\" rx=\"2\"/><rect class=\"d-softf\" x=\"128\" y=\"222\" width=\"84\" height=\"28\" rx=\"2\"/><rect class=\"d-panel\" x=\"228\" y=\"196\" width=\"104\" height=\"62\" rx=\"6\" stroke-width=\"2\"/><rect class=\"d-softf\" x=\"238\" y=\"204\" width=\"84\" height=\"12\" rx=\"2\"/><rect class=\"d-softf\" x=\"238\" y=\"222\" width=\"40\" height=\"28\" rx=\"2\"/><rect class=\"d-softf\" x=\"282\" y=\"222\" width=\"40\" height=\"28\" rx=\"2\"/><text class=\"s\" x=\"60\" y=\"278\" text-anchor=\"middle\">slide 1</text><text class=\"s\" x=\"170\" y=\"278\" text-anchor=\"middle\">slides 2 to 6</text><text class=\"s\" x=\"280\" y=\"278\" text-anchor=\"middle\">slide 7</text><text x=\"170\" y=\"312\" text-anchor=\"middle\">Edit the master once:</text><text class=\"s\" x=\"170\" y=\"332\" text-anchor=\"middle\">every slide that uses it updates</text></svg>",
       "alt": "A diagram in three rows. Top: the slide master, holding fonts, colors, background and logo. Arrows lead down to three layouts: Title slide, Title and content, and Two columns. Arrows lead from each layout to slides built from it: slide 1 uses the title layout, slides 2 to 6 use title and content, slide 7 uses two columns. Each slide shows gray placeholder boxes. Caption at the bottom: edit the master once and every slide that uses it updates.",
       "cap": "The master holds the design, layouts arrange the boxes, and slides fill the placeholders."
      },
      {
       "table": [
        [
         "App",
         "Where the master and layouts are"
        ],
        [
         "PowerPoint",
         "**View → Slide Master**, in desktop PowerPoint only. Microsoft’s help said in November 2026 that PowerPoint for the web can’t open the slide master."
        ],
        [
         "Google Slides",
         "**Slide → Edit theme** on a computer opens the theme builder: the theme at the top, layouts below"
        ],
        [
         "LibreOffice Impress",
         "**View → Master Slide**; layouts are chosen from **Slide → Layout**"
        ],
        [
         "Keynote",
         "Called **slide layouts**; edit them with **View → Edit Slide Layouts**"
        ]
       ]
      },
      {
       "h": "Your turn 1"
      },
      "Change the theme of your Practice talk deck. In the Google Slides app, tap **⋮** and look for **Change theme** (or **Theme**). Pick a plain theme with dark text on a light background, or light text on a dark one. If your app version has no theme option, do this step at slides.google.com with **Slide → Change theme**.",
      "**Expected result:** every slide changes colors and fonts at the same moment, and your headlines stay in their places. That is the theme doing the repeating for you."
     ]
    },
    {
     "h": "Placeholders beat loose text boxes",
     "body": [
      "You can type into a placeholder, or draw your own **text box** anywhere (**+** Insert → **Text box**). They look the same on screen, but they behave differently:",
      {
       "table": [
        [
         "",
         "Placeholder (from the layout)",
         "Loose text box (drawn by you)"
        ],
        [
         "Changing theme or layout",
         "Moves and restyles to match",
         "Stays where you drew it, in its own style"
        ],
        [
         "Slide title",
         "Becomes the slide’s real title",
         "Not treated as a title"
        ],
        [
         "Outline view and navigation",
         "Shows up",
         "Usually missing"
        ],
        [
         "Screen readers",
         "Read in a predictable order",
         "Read in the order you drew them, which may be wrong"
        ]
       ]
      },
      "The “Slide title” and “Screen readers” rows matter more than they look. A [[screen-reader|screen reader]], as Unit 8 showed, is software that reads the screen aloud. It announces each slide by its title. Microsoft’s accessibility guidance asks for a unique, descriptive title on every slide. A title typed into a loose box doesn’t count.",
      {
       "ex": "Kenji built 20 slides by deleting the placeholders and drawing his own text boxes, because he liked placing things by hand. His society then asked everyone to switch to the official theme. The colors changed, but every one of his boxes stayed where it was, in the old font, on top of the new logo. He spent an evening fixing slides by hand.\n\nWith placeholders, the theme change would have taken seconds. In PowerPoint, **Home → Reset** puts a slide’s placeholders back to the layout’s positions and formatting.",
       "label": "Example: why placeholders pay off"
      },
      "To change how a slide is arranged, change its **layout** instead of moving boxes by hand. The text you typed moves into the new layout’s placeholders.",
      {
       "h": "Your turn 2"
      },
      "On one slide of your deck, change the layout to **Section header** and then to **Title and two columns**. In the phone app, touch and hold the slide’s thumbnail (or tap **⋮**) and look for **Change layout** or **Layout**. On a computer, click **Layout** in the toolbar. Finish with the layout you like best.",
      "**Expected result:** your headline moves with each layout and stays the slide’s title. A two-column layout adds a second empty placeholder. Empty placeholders don’t show when you play the deck."
     ]
    },
    {
     "h": "Change the master once",
     "body": [
      "Fonts, colors, a logo or slide numbers that should appear on every slide belong on the master (in Google Slides, the theme at the top of the theme builder). You change them once, and every slide follows.",
      {
       "h": "Your turn 3 · needs a computer"
      },
      "Open your deck at slides.google.com. Choose **Slide → Edit theme**. In the left column, click the large theme slide at the top (not a layout under it). Click its title text and choose a different font from the toolbar. Then close the theme builder with the **✕** at the top right.",
      "**Expected result:** every slide title in the deck now uses the new font, although you changed only one slide. If one title didn’t change, it is in a text box you drew, or it was given its own font by hand. Select it and choose **Format → Clear formatting** to let it follow the theme again.",
      "**Phone only?** The phone app can’t open the theme builder. Read the steps and the expected result now, and do them next time you’re at a computer (a library computer is fine). On the phone, swipe through your deck and look at the titles: write down any slide whose title is in a different place, size or font from the others. That slide isn’t following the master, and the computer steps will fix it.",
      {
       "key": "Decide the shape first. Put design on the master, content in placeholders, and change the layout instead of struggling against it."
      }
     ]
    },
    {
     "h": "Common misconceptions",
     "body": [
      {
       "list": [
        "**“Placeholders limit me, so I delete them.”** They carry titles, reading order and theme changes for you. Change the layout instead.",
        "**“The theme only changes colors.”** A theme includes fonts and layouts too. That is why loose boxes look wrong after a change.",
        "**“A 16:9 deck will be cut off on a 4:3 screen.”** It shows in full, with empty bands above and below.",
        "**“I’ll fix the slide size at the end.”** Changing it later moves or shrinks content on every slide. Choose it first."
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t1u10-l5-x5",
     "type": "mcq",
     "q": "Priya’s 16:9 deck is shown on an older 4:3 projector at the village hall. What will happen?",
     "options": [
      {
       "t": "The whole slide shows, with empty bands above and below",
       "ok": true,
       "why": "A 16:9 slide is wider than a 4:3 screen, so it’s shrunk to fit the width. That leaves bands at the top and bottom and makes the slide look a little smaller, but nothing is cut off."
      },
      {
       "t": "The left and right edges of every single slide are cut off",
       "why": "Presentation software shrinks or enlarges the slide until it fits. It doesn’t cut off the edges."
      },
      {
       "t": "The slides won’t display at all",
       "why": "Slides still show when the shapes don’t match. They just don’t fill the whole screen."
      },
      {
       "t": "All her text will be stretched taller",
       "why": "The slide keeps its proportions, so her text won’t be stretched."
      }
     ],
     "after": 0
    },
    {
     "id": "t1u10-l2-x3",
     "type": "mcq",
     "q": "Amara switched her deck to a new theme. The colors changed everywhere, but on some slides the old text stayed in the old font and position. What is the most likely reason?",
     "options": [
      {
       "t": "That text was in text boxes she drew, not placeholders",
       "ok": true,
       "why": "Placeholders follow the theme and layout. If you draw a text box yourself, it keeps its own position and formatting."
      },
      {
       "t": "The new theme is broken and should be downloaded and reinstalled",
       "why": "The theme worked on her other slides, so it isn’t broken. Think about how the slides that didn’t change were built."
      },
      {
       "t": "Themes can only change colors, never fonts",
       "why": "A theme includes fonts as well as colors. On the slides where Amara’s text did change, the new fonts came from the theme too."
      },
      {
       "t": "She needs a faster computer to apply themes fully",
       "why": "A faster computer wouldn’t change anything here. The old text isn’t linked to the theme."
      }
     ],
     "after": 2
    },
    {
     "id": "t1u10-l2-x1",
     "type": "sort",
     "q": "Where should each change be made: once on the slide master (or theme), or on the individual slide?",
     "buckets": [
      "Slide master or theme",
      "Individual slide"
     ],
     "items": [
      {
       "t": "The club’s logo in the bottom corner of every slide",
       "b": 0,
       "why": "The logo is on every slide, so put it on the master once. Then it’s always in the same place."
      },
      {
       "t": "The font used for all slide titles",
       "b": 0,
       "why": "All the titles should look the same. If you set the font on the master, you can change it for all of them at once."
      },
      {
       "t": "A photo of this year’s harvest on slide 4",
       "b": 1,
       "why": "The photo belongs only to slide 4, so add it there, in a picture placeholder if there is one."
      },
      {
       "t": "Slide numbers on every slide",
       "b": 0,
       "why": "The numbers are on every slide. In most apps, you add them on the master or in a setting for headers and footers."
      },
      {
       "t": "The chart of last month’s sign-ups",
       "b": 1,
       "why": "The chart belongs to one slide, so it shouldn’t be on all the others."
      },
      {
       "t": "The background color of the whole deck",
       "b": 0,
       "why": "The background is the same for the whole deck, so set it in the theme or the master."
      }
     ],
     "after": 3
    },
    {
     "id": "t1u10-l2-x7",
     "type": "mcq",
     "q": "Dmitri uses PowerPoint for the web with a free account. He wants to change the title font on every slide at once, but he can’t find Slide Master. Why?",
     "options": [
      {
       "t": "The web version can’t edit the slide master",
       "ok": true,
       "why": "Microsoft’s help says you can’t view the slide master in PowerPoint for the web; you need a desktop app. Dmitri can choose a different theme or variant on the Design tab, or open the file in a desktop app, or in another app, to edit the master."
      },
      {
       "t": "He has to switch on Slide Master in his account settings",
       "why": "There’s no setting for this in his account, because the web version doesn’t have the feature."
      },
      {
       "t": "Slide masters only exist in Google Slides",
       "why": "PowerPoint does have slide masters. You’ll find them in the desktop apps, under View → Slide Master."
      },
      {
       "t": "He must first delete all his slides",
       "why": "If he deleted his slides, he’d lose his work and still not have the feature."
      }
     ],
     "after": 3
    },
    {
     "id": "t1u10-l2-x4",
     "type": "order",
     "q": "Put these setup steps for a new deck in the order that saves the most rework.",
     "items": [
      {
       "t": "Choose the slide shape and a theme",
       "why": "The shape and the theme change every slide, so choose them first. In Keynote, both choices are on the same screen."
      },
      {
       "t": "Adjust the master: fonts, colors, logo, slide numbers",
       "why": "Do this before you have many slides. Then you only have to do it once."
      },
      {
       "t": "Add slides, each with the right layout",
       "why": "With the right layout, the boxes for text and pictures are already there."
      },
      {
       "t": "Type your headlines and add pictures into the placeholders",
       "why": "If the design changes later, everything in the placeholders changes with it."
      },
      {
       "t": "Play the deck and fix anything that looks wrong",
       "why": "When the real content is there, you see problems that you couldn’t see before."
      }
     ],
     "after": 3
    }
   ],
   "apply": {
    "intro": "Give your Practice talk deck its shape and design. Choose your app below.",
    "tasks": [
     {
      "t": "Set the slide shape and choose a theme (needs a computer for the shape)",
      "app": {
       "ms": [
        "Choose **Design → Slide Size** and check that **Widescreen (16:9)** is selected (it is the default). This works in desktop PowerPoint and PowerPoint for the web.",
        "On the **Design** tab, pick a theme from the gallery. A different theme changes fonts and colors; the **Variants** next to it mostly change colors.",
        "Prefer a plain theme with strong contrast between text and background."
       ],
       "google": [
        "On a computer, choose **File → Page setup** and pick **Widescreen 16:9**, then **Apply**.",
        "Choose **Slide → Change theme** and pick a theme from the panel on the right (on a phone: **⋮** → **Change theme**, if your version has it).",
        "Prefer a plain theme with strong contrast between text and background."
       ],
       "libre": [
        "Choose **Slide → Slide Properties** and, on the **Slide** tab, set **Format** to a 16:9 screen size.",
        "Open the **Master Slides** panel in the sidebar and click a design to apply it.",
        "Prefer a plain design with strong contrast between text and background."
       ],
       "apple": [
        "When you create a presentation, Keynote shows the theme chooser; pick **Wide** (16:9) at the top if offered, then a theme.",
        "To change it later, choose **File → Change Theme**.",
        "To check the size, click **Document** in the toolbar and look at **Slide Size**."
       ]
      }
     },
     {
      "t": "Make one deck-wide change on the master (needs a computer)",
      "app": {
       "ms": [
        "Desktop PowerPoint only: choose **View → Slide Master**.",
        "Click the large thumbnail at the top of the left pane (the master itself, not a layout under it).",
        "Change the title font, or insert a small logo with **Insert → Pictures**. Watch the layouts below update.",
        "Choose **Close Master View**. Every slide using those layouts now shows the change.",
        "PowerPoint for the web can’t open the slide master. There, choose a different theme on the **Design** tab, or open the file in Google Slides or LibreOffice Impress, which can open PowerPoint files."
       ],
       "google": [
        "Choose **Slide → Edit theme**. The theme builder opens.",
        "Click the theme at the top of the left column (not a layout below it).",
        "Change the title font, or add a logo with **Insert → Image**.",
        "Close the theme builder with the **✕** at the top right. Every slide updates."
       ],
       "libre": [
        "Choose **View → Master Slide**.",
        "Click the title area and change its font, or add a logo with **Insert → Image**.",
        "Click **Close Master View** on the Master View toolbar (or choose **View → Normal**). Every slide using that master updates."
       ],
       "apple": [
        "On a Mac, choose **View → Edit Slide Layouts**.",
        "Select a layout in the left pane and change its title font, or add a logo.",
        "Click **Done** at the bottom of the window. Slides using that layout update."
       ]
      }
     },
     {
      "t": "Check every slide uses placeholders",
      "how": [
       "Go through each slide. Is the headline in the title placeholder, or in a box you drew?",
       "If it is in a drawn box, cut the text, delete the box, change the slide to a layout with a title, and paste the text into the title placeholder.",
       "In desktop PowerPoint, **Home → Reset** puts moved placeholders back where the layout wants them."
      ]
     }
    ],
    "proof": "A 16:9 deck with a theme, one change made on the master or theme (or a note on why your app couldn’t), and every slide titled in its placeholder."
   },
   "read": [
    {
     "book": "wss",
     "where": "Chapter 6, Section 6.2 “Designing a Presentation in Microsoft PowerPoint” and Section 6.6 “Creating Google Slides: Layout and Text”"
    }
   ]
  },
  {
   "id": "t1u10-l8",
   "title": "Slides people can read",
   "minutes": 90,
   "hook": {
    "q": "Which usually helps an audience learn more?",
    "options": [
     "Spoken words plus a relevant picture",
     "Spoken words, with the same words printed on the slide",
     "A slide full of text to read in silence",
     "Bullet points, read aloud one by one"
    ],
    "answer": 0,
    "reveal": "**Spoken words plus a relevant picture.** In experiments by the psychologist Richard Mayer and colleagues, people generally learned better that way than when the spoken words were also printed on screen. A slide full of sentences also tempts people to read ahead and stop listening. This lesson covers what makes a slide easy to read: contrast, size, space and fewer words."
   },
   "goals": [
    "Check text contrast against the WCAG 4.5:1 and 3:1 minimums, and allow extra for projectors",
    "Choose type sizes, fonts and alignment that work in a room or on a small screen",
    "Use alignment, grouping, repetition and white space to make a slide easy to scan",
    "Turn a text-heavy slide into a headline sentence and one visual"
   ],
   "learn": [
    {
     "h": "Contrast: a reminder, then the projector problem",
     "body": [
      {
       "lead": "Unit 8 measured contrast in documents. Slides have the same rules, plus one extra problem: projectors."
      },
      "[[contrast|Contrast]] is the difference in brightness between text and its background. A **contrast ratio** measures it, from 1:1 (the same color, invisible) to 21:1 (black on white). [[wcag|WCAG]], the Web Content Accessibility Guidelines, sets minimums. WCAG has three levels: **A** (the basics), **AA** (the level most laws and organizations ask for) and **AAA** (stricter). At level AA:",
      {
       "list": [
        "**4.5:1** for normal text;",
        "**3:1** for large text, which WCAG defines as at least **18 point**, or **14 point bold**;",
        "**3:1** for the parts of charts, icons and diagrams people need to see."
       ]
      },
      {
       "fig": "<svg viewBox=\"0 0 340 310\"><text x=\"170\" y=\"20\" text-anchor=\"middle\">Contrast ratio: higher is easier to read</text><rect class=\"d-sage\" x=\"10\" y=\"34\" width=\"320\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"24\" y=\"61\">21:1</text><text x=\"96\" y=\"53\">Black on white</text><text class=\"s\" x=\"96\" y=\"70\">the highest possible</text><rect class=\"d-sage\" x=\"10\" y=\"86\" width=\"320\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"24\" y=\"113\">7:1</text><text x=\"96\" y=\"105\">Enhanced level (AAA)</text><text class=\"s\" x=\"96\" y=\"122\">normal-size text</text><rect class=\"d-lup\" x=\"10\" y=\"138\" width=\"320\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"24\" y=\"165\">4.5:1</text><text x=\"96\" y=\"157\">Minimum (AA)</text><text class=\"s\" x=\"96\" y=\"174\">normal-size text</text><rect class=\"d-gold\" x=\"10\" y=\"190\" width=\"320\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"24\" y=\"217\">3:1</text><text x=\"96\" y=\"209\">Minimum (AA): large text</text><text class=\"s\" x=\"96\" y=\"226\">also chart lines, icons, shapes</text><rect class=\"d-rose\" x=\"10\" y=\"242\" width=\"320\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"24\" y=\"269\">1:1</text><text x=\"96\" y=\"261\">Same as background</text><text class=\"s\" x=\"96\" y=\"278\">invisible</text><text class=\"s\" x=\"170\" y=\"304\" text-anchor=\"middle\">Large text: at least 18 pt, or 14 pt bold</text></svg>",
       "alt": "A ladder of contrast ratios from highest to lowest. 21 to 1: black on white, the highest possible. 7 to 1: enhanced level AAA for normal-size text. 4.5 to 1: minimum level AA for normal-size text. 3 to 1: minimum AA for large text, and also for chart lines, icons and shapes. 1 to 1: same color as the background, invisible. Note: large text means at least 18 point, or 14 point bold.",
       "cap": "The WCAG thresholds. Aim well above the minimum for slides: projectors and bright rooms make colors look pale."
      },
      "The minimums are strict: WCAG says not to round, so 4.47:1 fails 4.5:1. You can’t judge ratios by eye, so use a **contrast checker**, such as WebAIM’s free one on the web. You type in the two colors as [[hex-code|hex codes]]: a # sign and six characters that give the amount of red, green and blue, such as #FFFFFF for white and #000000 for black.",
      {
       "tip": "WCAG was written for screens seen up close, not projectors. A projector in a bright room can make a 4.5:1 pair look much weaker, so aim well above the minimum. Dark text on a light background, or the reverse, is safest. Avoid mid-tone backgrounds."
      },
      {
       "warn": "Text over a photo is the classic trap: part of the photo may be light and part dark. Put the text on a solid band of color, or darken the photo behind it, then check the worst spot. Microsoft says its own accessibility checker misses some contrast problems like this."
      },
      {
       "h": "Your turn 1"
      },
      "In your phone’s browser, search for **WebAIM contrast checker** and open it. Before you test each pair below, guess: pass or fail for normal text? Then type the two codes (text color as the **Foreground**, background as the **Background**) and write down the ratio.",
      {
       "list": [
        "(a) white text **FFFFFF** on orange **ED7D31**",
        "(b) black text **000000** on the same orange **ED7D31**",
        "(c) white text **FFFFFF** on dark orange **C55A11**"
       ]
      }
     ]
    },
    {
     "h": "Answer to Your turn 1",
     "body": [
      {
       "table": [
        [
         "Pair",
         "Ratio (rounded)",
         "Normal text (4.5:1)",
         "Large text (3:1)"
        ],
        [
         "(a) White on orange",
         "2.77:1",
         "Fails",
         "Fails"
        ],
        [
         "(b) Black on orange",
         "7.58:1",
         "Passes",
         "Passes"
        ],
        [
         "(c) White on dark orange",
         "4.34:1",
         "Fails",
         "Passes"
        ]
       ]
      },
      "The same orange fails with white text and passes easily with black. Many people guess the opposite, because white on orange looks bright. That is why you measure. Pair (c) is fine for a big title but not for body text, and on a projector it would look weaker still. WebAIM may show the last digit slightly differently; the pass and fail results are what matter."
     ]
    },
    {
     "h": "Type size for the room",
     "body": [
      "Text has to be readable by the person furthest away, or by someone watching on a phone. There is no single right size, because it depends on the room and the screen. These are sensible starting points:",
      {
       "list": [
        "Microsoft’s accessibility guidance: use **18 point or larger**, a [[sans-serif]] font, and plenty of space. A sans serif font, such as Arial, Calibri or Verdana, has no small strokes (“serifs”) at the ends of letters. It is generally easier to read on screens.",
        "Avoid long stretches in ALL CAPITALS, heavy italics, or underlining that isn’t a link. Use bold or a bigger size for emphasis.",
        "Line body text up on the left. Google’s accessibility help notes that **justified** text (spread out to touch both edges) is harder to read, because of the uneven gaps between words.",
        "Use the theme’s fonts: one or two font families for the whole deck is plenty."
       ]
      },
      {
       "h": "Your turn 2"
      },
      "Play your Practice talk deck on your phone. Hold the phone at arm’s length, the way a person at the back of a room sees a screen. Note any slide where you have to squint. Make that text bigger, or cut words so it fits at a bigger size.",
      "**Expected result:** every headline is readable at arm’s length without squinting. If a headline only fits at a small size, it is too long: shorten it."
     ]
    },
    {
     "h": "Line up, group, leave space",
     "body": [
      "The textbook lists a handful of design principles that designers use. On a slide they mean:",
      {
       "table": [
        [
         "Principle",
         "What it means on a slide"
        ],
        [
         "Alignment",
         "Line things up on shared edges. The guide lines that appear as you drag help; nothing should be “nearly” in line."
        ],
        [
         "Proximity",
         "Put related things close together (a photo and its caption) and unrelated things apart."
        ],
        [
         "Repetition",
         "Same title position, colors and fonts on every slide, so people know where to look. The theme does this."
        ],
        [
         "Contrast (emphasis)",
         "Make the important thing look different: bigger, bolder, a stronger color. Unimportant things fade back."
        ],
        [
         "White space",
         "Leave empty space. It isn’t wasted; it lets the important thing stand out."
        ]
       ]
      },
      "[[white-space|White space]] is the one beginners resist most. A slide doesn’t need to be full. One chart with a one-line headline usually says more than the same chart squeezed beside four bullet points."
     ]
    },
    {
     "h": "Less text on each slide",
     "body": [
      "A slide full of sentences sets up a competition. The audience reads ahead (people read faster than you speak), stops listening, and finishes before you do. You become a narrator reading aloud, facing the screen instead of the room.",
      "Research on learning from words and pictures points the same way. In experiments by Richard Mayer and colleagues, people generally learned better from spoken words plus relevant pictures. They learned less well when the spoken words were also printed on screen. Microsoft’s rehearsal tool, Speaker Coach, even warns presenters who read their slide text aloud.",
      {
       "ex": "Before: imagine a slide titled “Volunteering” with nine bullet points copied from the garden’s handbook, each a full sentence.\n\nAfter: the headline “Two hours a month keeps the garden open”, a photo of three volunteers at work, and nothing else. Priya says the details aloud; the nine bullet points move to a one-page handout people can take home.",
       "label": "Example: from document to slide"
      },
      "This doesn’t mean “no words”. Headlines, labels, key numbers and short lists help, especially for people who are deaf, hard of hearing or listening in a second language. Write a **headline sentence** that states the slide’s point, show the evidence, and keep the paragraphs for your notes or a handout.",
      {
       "h": "Your turn 3"
      },
      "Imagine this text-heavy slide in a library talk. Rewrite it in your notes app: one **headline sentence**, one **visual** (describe it in a few words), and the details you would move to the speaker notes.",
      {
       "ex": "Title: Opening hours\n• The library is currently open from 9:00 to 17:00 on weekdays.\n• Many people have told us that they cannot visit during the working day.\n• We surveyed 200 members in March.\n• 64% of them said they would visit on weekday evenings.\n• We are therefore proposing to open until 20:00 on Tuesdays and Thursdays.\n• This would need two extra staff hours each evening.",
       "label": "Practice slide: too much text",
       "mono": true
      }
     ]
    },
    {
     "h": "Answer to Your turn 3",
     "body": [
      "One good version (yours may differ):",
      {
       "ex": "Headline: Late opening on Tuesdays and Thursdays would bring in working members\nVisual: one large number, “64%”, with the label “of 200 members would come on weekday evenings”\nSpeaker notes: hours now 9–17 on weekdays; March survey; proposal: open until 20:00 two nights; cost: two extra staff hours each evening",
       "label": "Model answer",
       "mono": true
      },
      "Check yours: does the headline make a claim, instead of naming a topic? Is there one visual, not six bullets? Did the details move to the notes instead of disappearing? Now do the same for the most crowded slide in your own deck.",
      {
       "key": "Readable slides have strong contrast, large plain text, space, and a headline that states the point. The details go in your voice, your notes or a handout."
      }
     ]
    },
    {
     "h": "Common misconceptions",
     "body": [
      {
       "list": [
        "**“Design means decoration.”** Most good design is consistency, contrast and space.",
        "**“If I can read it on my laptop, everyone can.”** You are 50 cm from your laptop. The back row is many meters from the screen, and projectors lower contrast.",
        "**“There’s a rule: never more than six bullets.”** Tips like “6×6” are rules of thumb, not standards. The standards that exist, such as WCAG’s contrast ratios, are about whether people can read the content.",
        "**“Fewer words means less information.”** The information moves to your voice, your notes and a handout, where it is easier to follow."
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t1u10-l2-x2",
     "type": "sort",
     "q": "Using WCAG level AA, does each text pass or fail its contrast minimum? (Large text means at least 18 pt, or 14 pt bold.)",
     "buckets": [
      "Passes AA",
      "Fails AA"
     ],
     "items": [
      {
       "t": "24 pt regular title at 3.4:1",
       "b": 0,
       "why": "24 pt is large text, so it needs at least 3:1. With 3.4:1, it passes. On a projector, more contrast would be even better."
      },
      {
       "t": "16 pt regular body text at 4.0:1",
       "b": 1,
       "why": "16 pt isn’t large text, so it needs 4.5:1. With 4.0:1, it fails."
      },
      {
       "t": "14 pt bold label at 3.2:1",
       "b": 0,
       "why": "Bold text counts as large text from 14 pt, so it needs 3:1. With 3.2:1, it passes."
      },
      {
       "t": "12 pt footnote at 4.47:1",
       "b": 1,
       "why": "Normal text needs 4.5:1, and WCAG doesn’t allow rounding up. With 4.47:1, it fails."
      },
      {
       "t": "20 pt regular text at 2.8:1",
       "b": 1,
       "why": "20 pt is large text, but large text also needs at least 3:1. With 2.8:1, it fails."
      },
      {
       "t": "18 pt regular text at 7.2:1",
       "b": 0,
       "why": "A ratio of 7.2:1 passes every level, even the stricter AAA level for normal text."
      }
     ],
     "after": 1
    },
    {
     "id": "t1u10-l2-x5",
     "type": "spot",
     "q": "Mei describes one slide of her talk on a new recycling scheme. Tap the design choices likely to cause problems.",
     "ask": "cause problems",
     "parts": [
      "The headline ",
      {
       "t": "“Food waste now goes in the compost bin”",
       "flag": false,
       "why": "This headline is a full sentence that makes the slide’s point, so it’s a good choice."
      },
      " is typed ",
      {
       "t": "in the layout’s title placeholder",
       "flag": false,
       "why": "Text in the title placeholder becomes the slide’s real title. Screen readers, navigation and theme changes all use it."
      },
      ". Below it, ",
      {
       "t": "light gray text on a white background",
       "flag": true,
       "why": "Light gray on white often falls well below 4.5:1. Mei can test it with a contrast checker. Dark gray or black would be safer."
      },
      " explains the scheme in ",
      {
       "t": "five full paragraphs, justified to both edges",
       "flag": true,
       "why": "The audience can’t read five paragraphs and listen to Mei too, and justified text is harder to read. She can move the detail to her notes or a handout."
      },
      ", using ",
      {
       "t": "a common sans serif font from the theme",
       "flag": false,
       "why": "A common sans serif font is easy to read on screens, and because it comes from the theme, it matches the rest of the deck."
      },
      ". A key warning is ",
      {
       "t": "written in 11 pt ALL CAPITALS",
       "flag": true,
       "why": "In most rooms, 11 pt is too small to read, and all capitals make it harder. Mei should make the text larger and use bold for emphasis."
      }
     ],
     "after": 5
    },
    {
     "id": "t1u10-l2-x6",
     "type": "mcq",
     "q": "Hana’s slide has eight bullet points, each a full sentence, and she reads them aloud. What change would help her audience most?",
     "options": [
      {
       "t": "Use a headline that makes the point, plus one visual",
       "ok": true,
       "why": "With less text on the slide, people can listen to Hana instead of reading ahead. The details aren’t lost, because she can put them in her notes or a handout."
      },
      {
       "t": "Keep the text but make the font smaller so it all fits with a picture",
       "why": "Smaller text is harder to read, and people would still be trying to read and listen at the same time."
      },
      {
       "t": "Add a spinning entrance animation to each bullet",
       "why": "The slide would still have too much text, and the spinning could distract people even more."
      },
      {
       "t": "Read faster so she finishes before the audience does",
       "why": "If Hana rushes, she’s harder to follow, and people are still trying to read and listen at the same time."
      }
     ],
     "after": 5
    },
    {
     "id": "t1u10-l2-x8",
     "type": "explain",
     "q": "Explain why a slide full of sentences works against the speaker. Include what research on multimedia learning found, and say what to put on the slide instead.",
     "hint": "Who finishes first: the reader or the speaker?",
     "model": "A slide full of sentences sets up a competition. People read faster than you speak. So the audience reads ahead, stops listening and finishes before you. You turn into a narrator reading aloud with your back to the room. Research by Richard Mayer and colleagues found that people generally learned better from spoken words with relevant pictures than when the same words were also printed on screen. Instead, write one headline sentence that makes the slide’s point. Show a visual as evidence, and move the details to your notes or a handout.",
     "points": [
      "Says the audience reads ahead and stops listening",
      "Says the speaker ends up reading the slide aloud",
      "Mentions the research finding (spoken words plus relevant pictures)",
      "Suggests a headline sentence plus a visual, with details in notes or a handout"
     ],
     "after": 5
    }
   ],
   "apply": {
    "intro": "Make your Practice talk deck easy to read. These checks work in any app.",
    "tasks": [
     {
      "t": "Check your text and background colors",
      "write": "Color pair · ratio · pass or fail · what I changed",
      "how": [
       "Find the hex code of your title color and your background color. In Google Slides on a computer, select the text, click the **Text color** button (an **A**), then **Custom** (under **+**). In PowerPoint, choose **Font Color → More Colors → Custom**. For the background: in Google Slides, click **Background** in the toolbar (or **Slide → Change background**), then **Color → Custom**; in PowerPoint, **Design → Format Background → Color → More Colors**. If you can’t find the codes on a phone, use a computer, or test the theme’s colors by eye and choose a plainer theme.",
       "Enter both codes in a contrast checker. Aim for at least 4.5:1 for normal text and 3:1 for text that is 18 point or larger (14 point if bold), and higher for a projector.",
       "If a pair fails, change the text color or the theme, and test again."
      ]
     },
     {
      "t": "Fix your most crowded slide",
      "how": [
       "Find the slide with the most words.",
       "Rewrite its title as a headline sentence that states the point.",
       "Keep at most one short list or one visual on the slide. Move the rest into the speaker notes.",
       "Play the deck at arm’s length and check that every slide is readable."
      ]
     }
    ],
    "proof": "A written contrast check for your main color pairs, and a deck where the most crowded slide now has a headline sentence and its details in the notes."
   },
   "read": [
    {
     "book": "wss",
     "where": "Chapter 6, Section 6.3 “Formatting Microsoft PowerPoint Slides: Layout and Design Principles”: “Formatting Layout”, “Alignment Guides” and “Design Principles”"
    }
   ]
  },
  {
   "id": "t1u10-l3",
   "title": "Pictures you may use, with alt text",
   "minutes": 85,
   "hook": {
    "q": "Your slides app has a built-in image search. You find a perfect photo there. May you use it in your talk?",
    "options": [
     "Not until you check its license on the page it came from",
     "Yes: anything the app finds is free to use",
     "Yes, if the talk is free to attend",
     "Yes, if you make it smaller"
    ],
    "answer": 0,
    "reveal": "**Not until you check its license.** A search finds pictures; it doesn’t give you permission. Google’s own help says it has no way of knowing whether your use is allowed. This lesson covers which pictures you may use, how to credit them in one line, and how to describe them for people who can’t see them."
   },
   "goals": [
    "Tell a picture that does a job from one that only decorates",
    "Choose pictures you have permission to use, and credit them in one line",
    "Insert a picture on a slide and write alt text for it, or mark it as decorative"
   ],
   "learn": [
    {
     "h": "Does this picture do a job?",
     "body": [
      {
       "lead": "A good visual shows something words can’t: what a thing looks like, how big one number is next to another, how steps connect. A weak one only fills empty space."
      },
      "Before adding any picture, ask: **what would the audience lose if it weren’t there?** If the answer is “nothing”, it is decoration. A little decoration is harmless. But research on [[seductive-details|seductive details]] (interesting but unrelated pictures or stories) has found that they can pull attention away from the main point and reduce what people learn.",
      {
       "table": [
        [
         "Visual",
         "Does a job?",
         "Why"
        ],
        [
         "Photo of the broken playground swing",
         "Yes",
         "It shows the problem the talk asks people to fix"
        ],
        [
         "Photo of smiling people in suits, from a stock library",
         "Usually no",
         "It says nothing about this topic; the audience has seen it before"
        ],
        [
         "Map of the new bus route",
         "Yes",
         "Easier to see than to hear described"
        ],
        [
         "Cartoon light bulb next to “Ideas”",
         "Rarely",
         "It repeats the word without adding meaning"
        ]
       ]
      },
      {
       "tip": "A plain slide with a strong headline is better than a slide with an unrelated photo. White space is allowed."
      }
     ]
    },
    {
     "h": "Pictures you are allowed to use",
     "body": [
      "Unit 5 explained that almost every photo, drawing and video online is protected by copyright from the moment it is made (see {{copyright-basics}}). Being able to download an image doesn’t give you permission to reuse it. For slides, you have four safe sources:",
      {
       "list": [
        "**Your own photos and drawings.** If they show people, ask before you put a recognizable face, especially a child’s, on a slide that will be shared.",
        "**Openly licensed images**, such as those under a [[creative-commons|Creative Commons]] license, from sources like Wikimedia Commons or Openverse. Follow the license’s conditions. **BY** means you must credit the creator. **NC** means non-commercial use only: not for use that is mainly about making money, such as an ad for a business or a course people pay for. **ND** means no changes, such as cropping.",
        "**Public domain images**, which have no copyright restrictions ([[public-domain]]). Crediting them is still good practice.",
        "**The stock library built into your app**, used within its terms. Google, for example, says its stock media can be used for personal, educational or commercial purposes inside its apps, but not resold or used in a logo."
       ]
      },
      {
       "fig": "<svg viewBox=\"0 0 340 352\"><rect class=\"d-panel\" x=\"8\" y=\"6\" width=\"324\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"31\" text-anchor=\"middle\">Where did the picture come from?</text><rect class=\"d-sage\" x=\"8\" y=\"58\" width=\"324\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"20\" y=\"80\">You took or drew it</text><text class=\"s\" x=\"20\" y=\"100\">Use it. Ask people shown in it first.</text><rect class=\"d-sage\" x=\"8\" y=\"122\" width=\"324\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"20\" y=\"144\">Open license (CC) or public domain</text><text class=\"s\" x=\"20\" y=\"164\">Use it, follow the conditions, credit it.</text><rect class=\"d-gold\" x=\"8\" y=\"186\" width=\"324\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"20\" y=\"208\">Your app’s stock library</text><text class=\"s\" x=\"20\" y=\"228\">Use it inside the app, within its terms.</text><rect class=\"d-rose\" x=\"8\" y=\"250\" width=\"324\" height=\"94\" rx=\"8\" stroke-width=\"2\"/><text x=\"20\" y=\"272\">An image search or a website</text><text class=\"s\" x=\"20\" y=\"292\">Open the source page and read the license.</text><text class=\"s\" x=\"20\" y=\"311\">No license, or you can’t tell?</text><text class=\"s\" x=\"20\" y=\"330\">Don’t use it. Find another picture.</text></svg>",
       "alt": "Four colored boxes under the question: where did the picture come from? You took or drew it: use it, and ask people shown in it first. Open license (Creative Commons) or public domain: use it, follow the conditions and credit it. Your app’s stock library: use it inside the app, within its terms. An image search or a website: open the source page and read the license; if there is no license or you can’t tell, don’t use it and find another picture.",
       "cap": "A quick check before any picture goes on a slide."
      },
      {
       "warn": "An image search inside a slides app is not a license. Google’s help for Slides says it “has no way of knowing whether your use is permitted” for web images, and leaves checking the license to you."
      }
     ]
    },
    {
     "h": "Credit it in one line",
     "body": [
      "A credit can be one line of small text beside the picture, or a final “Image credits” slide. Unit 5’s TASL method covers what to include: **T**itle, **A**uthor, **S**ource (where you found it, ideally a link) and **L**icense ({{attribution-tasl}}).",
      "The **source** is the website that holds the picture and its license, such as Wikimedia Commons or Flickr. A search engine, such as Google Images, only helps you find pictures, so it is never the source. Click through from the search result to the picture’s own page, and name that site in your credit.",
      {
       "ex": "Photo: “Garden plot in spring” by K. Osei, Wikimedia Commons, CC BY 4.0",
       "label": "Example: a one-line credit for a practice picture",
       "mono": true
      },
      "For your own photo, a short “Photo: your name” is enough. If you use an AI-generated image, say so in the credit, for example “Image made with an AI tool”. Never use one in place of real evidence, such as a “photo” of an event that didn’t happen ({{ai-generated-content}}).",
      {
       "h": "Your turn 1"
      },
      "Write a one-line credit for this picture in your notes app. Then read on. Imagine you found it on Openverse and its page says: title “Bus stop at dawn”, by Lucía Romero, from Flickr, license CC BY-SA 4.0."
     ]
    },
    {
     "h": "Answer to Your turn 1",
     "body": [
      {
       "ex": "Photo: “Bus stop at dawn” by Lucía Romero, Flickr, CC BY-SA 4.0",
       "label": "Model answer",
       "mono": true
      },
      "Check that yours has all four parts: the title in quotation marks, the author, the source and the license. If the slide will be shared online, make the source a link to the picture’s page. (SA, “share alike”, means that if you change the picture and share the result, you must use the same license.)"
     ]
    },
    {
     "h": "Add your own photo",
     "body": [
      "Your own photos are the easiest pictures to use: you own them, so the credit is just your name.",
      {
       "h": "Your turn 2"
      },
      "Add one of your own photos to a slide of your Practice talk deck. In the Google Slides app, tap **+** (Insert) → **Image** → **From photos** and choose a photo that does a job for that slide. Then add a small credit line: **+** → **Text box**, type “Photo: ” and your name, and drag the box under the picture.",
      "**Expected result:** a slide with your photo and a small credit line under it. If the photo shows other people, check with them before you share the deck."
     ]
    },
    {
     "h": "Alt text for every picture that matters",
     "body": [
      "Unit 8 introduced [[alt-text|alt text]] (alternative text): a short description of a picture that a screen reader reads aloud in its place. On slides it matters just as much. Without it, a screen reader user hears “picture” or a file name and misses what the picture shows.",
      "Microsoft’s guidance gives a good shape for alt text:",
      {
       "list": [
        "Keep it to **a short sentence or two**, about what matters on this slide.",
        "Don’t start with “An image of”: screen readers already say it is an image.",
        "If the picture contains text, include that text.",
        "For a chart, give its point and the key numbers, not the colors and bars. Lesson 7 covers charts.",
        "Some apps write alt text for you. Always check it: it may describe the wrong detail, or be wrong.",
        "Purely decorative items (a border, a background pattern) can be **marked as decorative**, so screen readers skip them."
       ]
      },
      {
       "ex": "Photo on Priya’s slide: “Three volunteers weeding raised beds on a sunny Saturday.”\n\nScreenshot on a training slide: “The Share button is at the top right, next to the profile picture.”\n\nChart on a sales slide: “Bar chart of bread sales by day. Sunday sells the most, 140 loaves.”\n\nDecorative leaf border: marked as decorative.",
       "label": "Example: alt text that does the job"
      },
      {
       "h": "Your turn 3"
      },
      "Write alt text for the photo you added in Your turn 2. In the Google Slides app, tap the photo, then **⋮** → **Alt text** (in some versions it is in the menu that appears when you touch and hold the photo). On a computer, right-click the photo and choose **Alt text**. Type one sentence about what matters in the photo for this slide.",
      "**Expected result:** one sentence, with no “Image of”, that would let someone who can’t see the photo understand why it is on the slide."
     ]
    },
    {
     "h": "Common misconceptions",
     "body": [
      {
       "list": [
        "**“If it’s on the internet, it’s free to use.”** Most of it is protected by copyright. Look for a license.",
        "**“Giving credit makes any picture OK.”** Credit is one condition of some licenses. It doesn’t replace permission.",
        "**“Any picture makes a slide more memorable.”** Unrelated pictures can distract from the point.",
        "**“Alt text should describe every detail.”** Describe what matters on this slide, in a sentence or two."
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t1u10-l3-x9",
     "after": 0,
     "type": "mcq",
     "q": "Ana’s slide says “Our new opening hours: 8:00 to 18:00”. Which picture does a job on it?",
     "options": [
      {
       "t": "A clock-face sign showing the new hours, as it will hang on the door",
       "ok": true,
       "why": "People will see this same sign on the door, so the picture helps them remember the new hours."
      },
      {
       "t": "A stock photo of people shaking hands",
       "why": "A handshake says nothing about opening hours. The photo is only decoration, and it may distract people."
      },
      {
       "t": "A cartoon sun to show it is daytime",
       "why": "The words already say when the shop is open, and a sun adds nothing to that."
      },
      {
       "t": "Three photos of the building, taken from different sides of the street",
       "why": "The photos may be nice, but they don’t show the hours, and the hours are the point of the slide."
      }
     ]
    },
    {
     "id": "t1u10-l3-x1",
     "type": "sort",
     "q": "Sione is preparing slides for a free community workshop. Can he use each image as it is, or does he need to check or ask first?",
     "buckets": [
      "Fine to use (with credit if required)",
      "Check or ask first"
     ],
     "items": [
      {
       "t": "A photo he took himself of the river path",
       "b": 0,
       "why": "Sione took the photo himself, so he owns the copyright. (If there are people in it, that’s a different question.)"
      },
      {
       "t": "A Wikimedia Commons photo licensed CC BY 4.0, credited on the slide",
       "b": 0,
       "why": "With CC BY, he can use the photo for anything if he gives credit, and he does."
      },
      {
       "t": "A photo from a news website’s article",
       "b": 1,
       "why": "News photos are usually protected by copyright, so he needs permission or a license."
      },
      {
       "t": "An image from a web search inside his slides app, license unknown",
       "b": 1,
       "why": "The search only finds the picture. It doesn’t tell him if he may use it, and Google’s help says the same. He has to open the original page and check."
      },
      {
       "t": "A close-up photo of a neighbor’s children from a street party",
       "b": 1,
       "why": "He should ask the parents first, even if he took the photo himself. People could recognize the children, and he’ll share the slides."
      },
      {
       "t": "An image from the app’s built-in stock library, used within the library’s terms",
       "b": 0,
       "why": "The library in the app gives you permission to use its pictures there, as long as you follow its rules."
      }
     ],
     "after": 1
    },
    {
     "id": "t1u10-l3-x10",
     "after": 3,
     "type": "spot",
     "q": "Kenji wrote this credit under a photo. Tap the parts that need fixing.",
     "ask": "need fixing",
     "parts": [
      {
       "t": "Photo:",
       "flag": false,
       "why": "A short label like “Photo:” is fine. It tells people that this line is a credit."
      },
      " ",
      {
       "t": "“Harbor at night”",
       "flag": false,
       "why": "The credit gives the photo’s title and puts it in quotation marks, as it should."
      },
      " by ",
      {
       "t": "unknown",
       "flag": true,
       "why": "If Kenji doesn’t know the author, he probably hasn’t found the real source page. The license page names the author, so he should find it or choose another picture."
      },
      ", ",
      {
       "t": "Google Images",
       "flag": true,
       "why": "Google Images is a search engine, so it isn’t the source. The source is the page where the picture is kept, such as Wikimedia Commons."
      },
      ", ",
      {
       "t": "CC BY 4.0",
       "flag": false,
       "why": "“CC BY 4.0” tells people clearly which license the photo has."
      }
     ]
    },
    {
     "id": "t1u10-l3-x4",
     "type": "match",
     "q": "Match each visual with the best alt text approach.",
     "pairs": [
      [
       "A decorative swirl along the edge of every slide",
       "Mark it as decorative",
       "The swirl doesn’t tell anybody anything, so screen readers should skip it."
      ],
      [
       "A bar chart showing Sunday sales are highest",
       "State the point and the key numbers",
       "A person who hears the alt text needs to know what the chart shows, and not what color the bars are."
      ],
      [
       "A photo of the team that runs the clinic",
       "Say who is shown and what matters about it",
       "You could write, for example, “The four nurses of the evening clinic team.”"
      ],
      [
       "A screenshot showing where the Share button is",
       "Describe what the screenshot shows the user to do",
       "You could write, for example, “The Share button is at the top right, next to the profile picture.”"
      ],
      [
       "The organization’s logo on the title slide",
       "The organization’s name",
       "A logo shows which organization it is, so its name is enough."
      ]
     ],
     "after": 5
    }
   ],
   "apply": {
    "intro": "Add a picture that does a job to your deck, credit it, and describe it. Choose your app below.",
    "tasks": [
     {
      "t": "Insert a picture you may use, and credit it",
      "app": {
       "google": [
        "**Phone:** **+** → **Image** → **From photos** for your own photo. **Computer:** **Insert → Image → Upload from computer**.",
        "For stock or web images on a computer: **Insert → Image → Search the web** or **Stock & web** (names vary). Google says stock media is licensed for use in its apps, but for web images you must check the license on the source page yourself.",
        "Add a small credit line under the picture: title, author, source and license."
       ],
       "ms": [
        "For your own photo: **Insert → Pictures** and choose your device.",
        "Other sources under **Insert → Pictures** (such as stock images or online pictures) vary by version and subscription. For any image found online, open its source page and check the license before using it.",
        "Add a small credit line under the picture, in this shape: “Photo: “Title” by Author, Wikimedia Commons, CC BY 4.0”."
       ],
       "libre": [
        "Find an openly licensed image (for example on Wikimedia Commons or Openverse) and note its title, author and license. Download it.",
        "Choose **Insert → Image** and pick the file.",
        "Add a small credit line with a text box under the picture: title, author, source and license."
       ],
       "apple": [
        "Drag a photo onto the slide, or choose **Insert → Choose** and pick a file. On iPhone or iPad, tap **+** → the photo icon.",
        "For images from the web, check the license on the source page first.",
        "Add a small credit line under the picture: title, author, source and license."
       ]
      }
     },
     {
      "t": "Write alt text for the picture, or mark decoration as decorative",
      "app": {
       "google": [
        "**Phone:** tap the picture, then **⋮** → **Alt text**. **Computer:** right-click the picture and choose **Alt text**, or press [[kbd:Ctrl]] + [[kbd:Alt]] + [[kbd:Y]] ([[kbd:Cmd]] + [[kbd:Option]] + [[kbd:Y]] on a Mac).",
        "Type one or two sentences about what matters in the picture.",
        "If the app has already filled in alt text for you, check it and correct it."
       ],
       "ms": [
        "Right-click the picture and choose **View Alt Text** (in some versions **Edit Alt Text**).",
        "Type one or two sentences about what matters in the picture. If PowerPoint wrote a description for you, check and correct it.",
        "For a purely decorative item, check **Mark as decorative** instead."
       ],
       "libre": [
        "Select the picture and choose **Format → Alt Text** (in older versions it is called **Description**, also on the right-click menu).",
        "Type one or two sentences about what matters in the picture, then **OK**."
       ],
       "apple": [
        "Select the picture and open the **Format** sidebar.",
        "On the **Image** tab, find **Description** and type one or two sentences about what matters in the picture."
       ]
      }
     }
    ],
    "proof": "A slide with a picture you are allowed to use, a one-line credit, and alt text you wrote yourself."
   },
   "read": [
    {
     "book": "wss",
     "where": "Chapter 6, Section 6.4 “Adding Visuals and Features to Microsoft PowerPoint Slides” and Section 6.7 “Adding Visuals and Features to Google Slides”"
    },
    {
     "book": "wss",
     "where": "Chapter 7, Section 7.1 “Effective Presentation Skills”: “Spotlight on Ethics: Inclusivity and Presentations”"
    }
   ]
  },
  {
   "id": "t1u10-l9",
   "title": "Charts and diagrams that make one point",
   "minutes": 90,
   "hook": {
    "q": "Slide decks often claim that “the brain processes images 60,000 times faster than text”. Where does that number come from?",
    "options": [
     "Nobody has found a study that measured it",
     "A well-known brain-scan study",
     "A large survey of teachers",
     "Edgar Dale’s 1946 research on learning"
    ],
    "answer": 0,
    "reveal": "**Nobody has found the study.** The figure is repeated in countless decks, but no one has been able to point to research that measured it. What the evidence does support is more modest: relevant pictures usually help, and unrelated ones can distract. This lesson shows how to make a chart or diagram that makes one clear point, and how to check numbers before you put them on a slide."
   },
   "goals": [
    "Turn a table of numbers into a chart slide that makes one point",
    "Remove clutter, highlight what matters and state the point in the headline",
    "Build a simple diagram from shapes and arrows",
    "Recognize popular myths about memory and pictures, and check claims before repeating them"
   ],
   "learn": [
    {
     "h": "One point per chart",
     "body": [
      {
       "lead": "A spreadsheet chart is built for exploring data. A slide chart is built for making one point in the few seconds the audience looks at it."
      },
      "So the main rule for slide charts is to take things away:",
      {
       "ol": [
        "**Decide the one point.** “Sundays sell the most” is a point; “sales by day” is a topic.",
        "**Pick the simplest chart that shows it.** Bars to compare amounts, a line for change over time. With only a few time points, such as six months, columns (upright bars, one per month) also work, and they make it easy to color one month. Avoid 3D effects, which change how big things look.",
        "**Remove clutter:** heavy gridlines, decimal places nobody needs, and a **legend** (the key that matches colors to names) when there is only one set of bars.",
        "**Highlight what matters.** One bar in a strong color, the rest pale. Label it directly instead of making people match colors to a legend.",
        "**Write the point as the headline**, so nobody has to work it out."
       ]
      },
      {
       "fig": "<svg viewBox=\"0 0 340 420\"><rect class=\"d-panel\" x=\"6\" y=\"6\" width=\"328\" height=\"196\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"18\" y=\"26\">Before</text><text x=\"150\" y=\"26\" text-anchor=\"middle\">Sales data</text><path class=\"d-soft\" d=\"M30,50 L250,50 M30,80 L250,80 M30,110 L250,110 M30,140 L250,140\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M30,170 L250,170\" stroke-width=\"2\"/><rect class=\"d-lup\" x=\"36\" y=\"122\" width=\"20\" height=\"48\"/><rect class=\"d-lup\" x=\"66\" y=\"126\" width=\"20\" height=\"44\"/><rect class=\"d-lup\" x=\"96\" y=\"124\" width=\"20\" height=\"46\"/><rect class=\"d-lup\" x=\"126\" y=\"120\" width=\"20\" height=\"50\"/><rect class=\"d-lup\" x=\"156\" y=\"106\" width=\"20\" height=\"64\"/><rect class=\"d-lup\" x=\"186\" y=\"94\" width=\"20\" height=\"76\"/><rect class=\"d-lup\" x=\"216\" y=\"58\" width=\"20\" height=\"112\"/><text class=\"s\" x=\"46\" y=\"188\" text-anchor=\"middle\">M</text><text class=\"s\" x=\"76\" y=\"188\" text-anchor=\"middle\">T</text><text class=\"s\" x=\"106\" y=\"188\" text-anchor=\"middle\">W</text><text class=\"s\" x=\"136\" y=\"188\" text-anchor=\"middle\">T</text><text class=\"s\" x=\"166\" y=\"188\" text-anchor=\"middle\">F</text><text class=\"s\" x=\"196\" y=\"188\" text-anchor=\"middle\">S</text><text class=\"s\" x=\"226\" y=\"188\" text-anchor=\"middle\">S</text><rect class=\"d-lup\" x=\"262\" y=\"98\" width=\"12\" height=\"12\"/><text class=\"s\" x=\"280\" y=\"109\">Series 1</text><rect class=\"d-panel\" x=\"6\" y=\"214\" width=\"328\" height=\"200\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"18\" y=\"234\">After</text><text x=\"170\" y=\"254\" text-anchor=\"middle\">Sundays now sell the most</text><path class=\"d-ink\" d=\"M40,380 L304,380\" stroke-width=\"2\"/><rect class=\"d-soft\" x=\"52\" y=\"337\" width=\"24\" height=\"43\" stroke-width=\"2\"/><rect class=\"d-soft\" x=\"88\" y=\"341\" width=\"24\" height=\"39\" stroke-width=\"2\"/><rect class=\"d-soft\" x=\"124\" y=\"339\" width=\"24\" height=\"41\" stroke-width=\"2\"/><rect class=\"d-soft\" x=\"160\" y=\"336\" width=\"24\" height=\"44\" stroke-width=\"2\"/><rect class=\"d-soft\" x=\"196\" y=\"323\" width=\"24\" height=\"57\" stroke-width=\"2\"/><rect class=\"d-soft\" x=\"232\" y=\"312\" width=\"24\" height=\"68\" stroke-width=\"2\"/><rect class=\"d-rose\" x=\"268\" y=\"280\" width=\"24\" height=\"100\" stroke-width=\"3\"/><text class=\"s\" x=\"280\" y=\"273\" text-anchor=\"middle\">140</text><text class=\"s\" x=\"64\" y=\"398\" text-anchor=\"middle\">Mon</text><text class=\"s\" x=\"100\" y=\"398\" text-anchor=\"middle\">Tue</text><text class=\"s\" x=\"136\" y=\"398\" text-anchor=\"middle\">Wed</text><text class=\"s\" x=\"172\" y=\"398\" text-anchor=\"middle\">Thu</text><text class=\"s\" x=\"208\" y=\"398\" text-anchor=\"middle\">Fri</text><text class=\"s\" x=\"244\" y=\"398\" text-anchor=\"middle\">Sat</text><text class=\"s\" x=\"280\" y=\"398\" text-anchor=\"middle\">Sun</text></svg>",
       "alt": "Two bar charts of the same daily bread sales. Before: titled Sales data, with gridlines, seven bars all in one color, single-letter day labels and a legend saying Series 1. After: headlined Sundays now sell the most, with no gridlines or legend, six pale bars for Monday to Saturday and one highlighted bar for Sunday labeled 140.",
       "cap": "The same data twice. The second chart makes its point at a glance: a headline, one highlighted bar, a direct label."
      },
      "Keep the honesty rules from Unit 6 ({{misleading-numbers}}): bar charts start at zero, scales are labeled, and you don’t hide the data that would spoil your point. A chart that misleads on a slide misleads a whole room at once.",
      {
       "h": "Your turn 1"
      },
      "Imagine a repair café that counted its visitors each month. In May it moved to the market square. In your notes app, write: (a) the one point a slide chart should make; (b) the chart type; (c) the headline; (d) what you would highlight.",
      {
       "table": [
        [
         "Month",
         "Visitors"
        ],
        [
         "January",
         "18"
        ],
        [
         "February",
         "21"
        ],
        [
         "March",
         "19"
        ],
        [
         "April",
         "22"
        ],
        [
         "May",
         "41"
        ],
        [
         "June",
         "44"
        ]
       ]
      }
     ]
    },
    {
     "h": "Answer to Your turn 1",
     "body": [
      {
       "list": [
        "**(a) The point:** visits about doubled after the move to the market square.",
        "**(b) Chart type:** a line chart, the usual choice for change over time, or a column chart (one bar per month). With only six months, columns work too, and they make it easy to color May and June, so Your turn 2 uses columns.",
        "**(c) Headline:** “Visits doubled after we moved to the market square”.",
        "**(d) Highlight:** the May and June bars in a strong color, the other months pale, with a short label such as “after the move”. No legend: there is only one set of bars."
       ]
      },
      "A headline such as “Visitors by month” would be a topic. The audience would have to find the jump themselves."
     ]
    },
    {
     "h": "Build the chart in the app",
     "body": [
      "Google Slides makes a chart from a small Google Sheets spreadsheet that it creates for you. The chart stays **linked**: when you change the numbers in the sheet, the chart on the slide shows an **Update** button. PowerPoint stores the numbers inside the deck instead, in a small sheet that opens when you insert the chart.",
      "The Google Slides phone app can’t make a new chart, so this part needs a computer.",
      {
       "h": "Your turn 2 · needs a computer"
      },
      "Build the repair café chart in your deck at slides.google.com.",
      {
       "ol": [
        "Add a new slide with a **Title only** layout. Choose **Insert → Chart → Column**. A sample chart appears.",
        "Click the chart. Click the small arrow or **⋮** at its top right and choose **Open source**. The chart’s spreadsheet opens in a new tab.",
        "Keep row 1 for headings: type **Month** in A1 and **Visitors** in B1. Type the six months in A2 to A7 and the visitor numbers in B2 to B7. If the sample has more columns of numbers, delete them (right-click the column letter → **Delete column**), and delete any sample rows below your data.",
        "Double-click the chart in the sheet to open the **Chart editor**. On the **Setup** tab, check that **Data range** is **A1:B7**, so all six months are in the chart. Then, on the **Customize** tab, open **Legend** and set **Position** to **None**.",
        "Still on **Customize**, open **Series**. Next to **Format data point**, click **Add**, choose **May**, and give it a strong color. Do the same for **June**.",
        "Go back to the Slides tab and click **Update** on the chart. Type the headline from Your turn 1 into the title placeholder."
       ]
      },
      "**Expected result:** six columns with May and June standing out, no legend, and a headline that states the point. If **Update** doesn’t appear, click the chart and look for it at its top right.",
      "**Phone only?** Draw the chart on paper or describe it in your notes app instead: six columns, May and June dark, the other months pale, and your headline from Your turn 1 above them. Read the steps above now, and build the slide next time you’re at a computer (a library computer is fine)."
     ]
    },
    {
     "h": "Simple diagrams and icons",
     "body": [
      "Some ideas are relationships rather than numbers: steps in a process, a cycle, a before-and-after. A few boxes and arrows often beat a paragraph. Apps have tools for this: **SmartArt** in PowerPoint (**Insert → SmartArt**), **Insert → Diagram** in Google Slides on a computer, and shapes with arrows in every app.",
      {
       "list": [
        "**Fewer boxes, shorter labels.** Three to five steps can be read at a glance; twelve need a handout.",
        "**Arrows mean something.** Use them only for flow or cause, and keep them pointing one way.",
        "**One icon style.** Mixing cartoon icons, photos and line drawings looks accidental. Use one set throughout.",
        "**Icons need words.** An icon alone can be misread (is a floppy disk “save” or “old computers”?). Label it."
       ]
      },
      {
       "h": "Your turn 3"
      },
      "Make a three-step diagram on a new slide of your deck: three boxes in a row joined by two arrows. Use any process from your own talk, or “Sign up → Get trained → Join a Saturday”. In the phone app, tap **+** (Insert) → **Shape**, choose a rectangle, then type in it; add arrows from **+** → **Shape** (arrows) or **Line**. To make the other boxes the same size, copy the first one: tap the box and choose **Copy** from the menu that appears, then tap an empty part of the slide (in some versions, touch and hold it) and choose **Paste**. Drag the copy into place.",
      "**Expected result:** three boxes of the same size, lined up, with short labels and arrows pointing the same way. If lining them up by finger is fiddly, finish it on a computer, where guide lines appear as you drag."
     ]
    },
    {
     "h": "Myths about memory and pictures",
     "body": [
      "Presentation advice is full of confident numbers. Two you may meet:",
      {
       "list": [
        "**“People remember 10% of what they read, 20% of what they hear, 30% of what they see…”** This chart, often called the learning pyramid, is often credited to the educator Edgar Dale. But Dale’s 1946 “Cone of Experience” contained **no percentages**. Researchers who traced the figures (Subramony, Molenda, Betrus and Thalheimer, writing in 2014) found no research behind them. The neat round numbers are themselves a clue.",
        "**“The brain processes images 60,000 times faster than text.”** Repeated in countless slide decks, but nobody has been able to point to a study that measured it."
       ]
      },
      "A related idea is that each person has a “learning style” (visual, auditory and so on) and learns best when teaching matches it. The psychologist Harold Pashler and colleagues reviewed this idea in 2008. They found little evidence that matching teaching to a preferred style improves learning.",
      "The evidence supports something more modest. Words combined with **relevant** pictures usually help understanding more than words alone. Unrelated extras can get in the way. That is reason enough to choose visuals carefully, without inventing numbers.",
      {
       "key": "Before you put a statistic on a slide, find where it came from. If you can’t trace it to a real study or official source, leave it out. Unit 6’s {{lateral-reading}} works for presentation “facts” too."
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t1u10-l3-x3",
     "type": "spot",
     "q": "Kenji describes his chart slide. Tap the choices that make the chart harder to understand.",
     "ask": "harder to understand",
     "parts": [
      "Headline: ",
      {
       "t": "“Sales data”",
       "flag": true,
       "why": "“Sales data” names the topic but doesn’t make a point. A headline such as “Online orders overtook store sales in June” tells people what to look for."
      },
      ". Chart: ",
      {
       "t": "a 3D column chart with nine columns",
       "flag": true,
       "why": "A 3D effect changes how tall the columns look, and nine columns in one color are hard to compare. In a flat chart with one highlighted column, people would see the point clearly."
      },
      ", ",
      {
       "t": "each column labeled with its value",
       "flag": false,
       "why": "With a value on each column, people can read the numbers and don’t have to guess them from the heights."
      },
      ", with ",
      {
       "t": "a legend in a separate box at the bottom",
       "flag": true,
       "why": "People have to look back and forth to match the colors, and with only one set of columns, a legend adds nothing. Kenji can put the labels on the chart itself."
      },
      " and ",
      {
       "t": "alt text that states the main finding and key numbers",
       "flag": false,
       "why": "With this alt text, people who use a screen reader get the main finding and the key numbers too."
      }
     ],
     "after": 1
    },
    {
     "id": "t1u10-l3-x6",
     "type": "order",
     "q": "Put the steps for turning a table of figures into a chart slide in order.",
     "items": [
      {
       "t": "Decide the one point the chart must make",
       "why": "First, know what the chart should show. The type of chart and everything else depend on this."
      },
      {
       "t": "Choose the simplest chart type that shows it (bars for comparing, a line for change over time)",
       "why": "Choose a chart that fits your point. Don’t choose the chart first."
      },
      {
       "t": "Remove clutter: extra gridlines, an unneeded legend, needless decimals",
       "why": "First, remove everything that doesn’t help. Then you can highlight what’s important."
      },
      {
       "t": "Highlight the key bar or line, label it directly, and write the point as the slide’s headline",
       "why": "On a clean chart, the highlighted bar or line is easy to see, and the headline says in words what it means."
      },
      {
       "t": "Add alt text with the finding and the key numbers",
       "why": "With alt text, people who can’t see the chart get the same information. Write it at the end, because it describes the finished chart."
      }
     ],
     "after": 1
    },
    {
     "id": "t1u10-l3-x8",
     "type": "explain",
     "q": "A colleague pastes a busy spreadsheet chart onto a slide: seven bars all the same color, heavy gridlines, a legend saying “Series 1” and the title “Sales data”. Explain how to turn it into a chart that works on a slide.",
     "hint": "A slide chart has a few seconds to make one point. The main rule is to take things away.",
     "model": "A spreadsheet chart is for exploring data; a slide chart has a few seconds to make one point. So first decide the point, such as “Sundays sell the most”, and write it as the headline instead of “Sales data”. Then subtract: remove the heavy gridlines and the pointless single-series legend. Highlight the bar that matters in a strong color, make the rest pale, and label it directly. Keep it honest: the bars still start at zero and the scale is labeled.",
     "points": [
      "Says a slide chart should make one point",
      "Puts the point in the headline",
      "Removes clutter such as gridlines or a single-series legend",
      "Highlights the key bar and labels it directly",
      "Keeps it honest (bars start at zero)"
     ],
     "after": 2
    },
    {
     "id": "t1u10-l3-x2",
     "type": "mcq",
     "q": "Ana wants to open her training session with the slide “People remember 10% of what they read but 90% of what they do”. What should she do?",
     "options": [
      {
       "t": "Drop it: no study has been found behind these numbers",
       "ok": true,
       "why": "These figures have been traced and found to be invented, and they were wrongly credited to Edgar Dale. A training session shouldn’t start with a myth. Ana could also replace it with a claim she can trace to a real source."
      },
      {
       "t": "Keep it, because it is widely quoted so it must be true",
       "why": "A claim doesn’t become true because many people repeat it. This one has been traced and debunked."
      },
      {
       "t": "Keep it but change the numbers to look more precise, such as 11.5%",
       "why": "Precise-looking numbers would make an invented statistic seem even more trustworthy. Rounding isn’t the problem here. There’s no evidence behind the numbers."
      },
      {
       "t": "Credit it to Edgar Dale so it sounds authoritative",
       "why": "There were no percentages in Dale’s Cone of Experience. If Ana credited him, she’d add a false citation to a false claim."
      }
     ],
     "after": 4
    }
   ],
   "apply": {
    "intro": "Add one chart slide or one diagram to your own deck. Choose your app below.",
    "tasks": [
     {
      "t": "Build one chart slide that makes one point (needs a computer)",
      "app": {
       "google": [
        "Add a slide with a **Title only** layout, then **Insert → Chart → Column** (or **Bar**).",
        "Click the chart, then the arrow or **⋮** at its top right → **Open source**. In the sheet, type your headings in row 1 and your numbers below them, and delete any sample columns or rows you don’t need. In the **Chart editor** (double-click the chart), check that **Setup → Data range** covers all your rows.",
        "Double-click the chart in the sheet. **Customize → Legend → Position: None**. **Customize → Series → Format data point → Add** to color one bar.",
        "Back in Slides, click **Update** on the chart. Type the point as the headline, then add alt text (right-click the chart → **Alt text**)."
       ],
       "ms": [
        "Choose **Insert → Chart** and pick a **Clustered Column** chart. Type your numbers into the small sheet that opens, and delete the sample columns you don’t need. (This is reliable in desktop PowerPoint; PowerPoint for the web may not offer it, depending on your version.)",
        "Click the legend and press [[kbd:Delete]]. Click the gridlines and press [[kbd:Delete]].",
        "Click one bar, then click it again to select only that bar. Give it a stronger color with **Format → Shape Fill**.",
        "Type the point as the slide title, then add alt text to the chart (right-click → **View Alt Text**)."
       ],
       "libre": [
        "Choose **Insert → Chart**. A sample column chart appears. Choose **View → Data Table** (or right-click → **Data Table**) and type your numbers; delete the sample rows and columns you don’t need.",
        "Choose **Insert → Legend** and uncheck **Display legend**.",
        "Click the bars once (all are selected), then click one bar again to select only it. Right-click → **Format Data Point** and choose a stronger color.",
        "Click outside the chart. Type the point as the slide title, then add alt text (**Format → Alt Text**)."
       ],
       "apple": [
        "Click **Chart** in the toolbar and choose a 2D column chart. Click **Edit Chart Data** and type your numbers.",
        "In the **Format** sidebar, turn off the legend.",
        "Keynote colors a whole set of bars at once, not a single bar. Make the key bar stand out another way: a value label, or a short arrow and note beside it.",
        "Type the point as the slide title. Add a short line of text that states the point too, in case your version has no description field for charts."
       ]
      }
     },
     {
      "t": "Or: build a three-step diagram",
      "how": [
       "Pick a process, cycle or before-and-after from your talk.",
       "Draw three to five boxes of the same size with short labels, joined by arrows that point one way.",
       "Write a headline that states what the diagram shows, and add alt text that lists the steps in order."
      ]
     }
    ],
    "proof": "A chart slide whose headline states the point and whose key bar stands out (or a clear three-step diagram), with alt text."
   },
   "read": [
    {
     "book": "wss",
     "where": "Chapter 6, Section 6.4 “Adding Visuals and Features to Microsoft PowerPoint Slides” and Section 6.7 “Adding Visuals and Features to Google Slides”"
    }
   ]
  },
  {
   "id": "t1u10-l10",
   "title": "Video, sound and movement",
   "minutes": 85,
   "hook": {
    "q": "Tomás’s video played perfectly at home. At the venue, on a different computer, the slide shows a blank box. What is the most likely reason?",
    "options": [
     "The deck only pointed to the video file, which stayed on his laptop",
     "Venue computers can’t play video",
     "The video was too short",
     "He forgot to add a transition"
    ],
    "answer": 0,
    "reveal": "**The deck only pointed to the video.** Some ways of adding a video keep it inside the deck; others only point to it. This lesson explains the three ways, how big a video makes your deck, how to add captions, and when movement on a slide helps."
   },
   "goals": [
    "Tell embedded, linked and online video apart, and know the main risk of each",
    "Work out roughly how much space a video adds to a deck",
    "Get captions on a video in your slides",
    "Use transitions and animations only when the movement means something"
   ],
   "learn": [
    {
     "h": "Three ways to add a video",
     "body": [
      {
       "lead": "A short clip can show a process or a voice better than any slide. It is also where presentations most often go wrong on the day."
      },
      {
       "table": [
        [
         "Kind",
         "How it works",
         "Main risk"
        ],
        [
         "[[embedded-media|Embedded]] file",
         "The video is stored inside the deck file",
         "Large files that are slow to share"
        ],
        [
         "[[linked-media|Linked]] file",
         "The deck points to a video stored elsewhere on your computer",
         "Breaks if the deck moves to another computer without the video"
        ],
        [
         "Online video (for example from YouTube)",
         "The deck plays it from the internet",
         "No internet, no video; ads, or a video that has been removed"
        ]
       ]
      },
      {
       "fig": "<svg viewBox=\"0 0 340 300\"><defs><marker id=\"m10v1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><text x=\"8\" y=\"18\">Embedded</text><rect class=\"d-lup\" x=\"8\" y=\"26\" width=\"150\" height=\"62\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"83\" y=\"44\" text-anchor=\"middle\">Deck file</text><rect class=\"d-gold\" x=\"38\" y=\"52\" width=\"90\" height=\"28\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"83\" y=\"71\" text-anchor=\"middle\">video inside</text><text class=\"s\" x=\"170\" y=\"52\">Big file, but plays</text><text class=\"s\" x=\"170\" y=\"70\">on any computer</text><text x=\"8\" y=\"118\">Linked</text><rect class=\"d-lup\" x=\"8\" y=\"126\" width=\"100\" height=\"50\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"58\" y=\"156\" text-anchor=\"middle\">Deck file</text><path class=\"d-ink\" d=\"M110,151 L180,151\" stroke-width=\"2\" marker-end=\"url(#m10v1)\"/><rect class=\"d-gold\" x=\"184\" y=\"126\" width=\"148\" height=\"50\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"258\" y=\"147\" text-anchor=\"middle\">Video file on</text><text class=\"s\" x=\"258\" y=\"165\" text-anchor=\"middle\">your laptop</text><text class=\"s\" x=\"8\" y=\"196\">Breaks if only the deck is copied</text><text x=\"8\" y=\"226\">Online</text><rect class=\"d-lup\" x=\"8\" y=\"234\" width=\"100\" height=\"50\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"58\" y=\"264\" text-anchor=\"middle\">Deck file</text><path class=\"d-ink\" d=\"M110,259 L180,259\" stroke-width=\"2\" marker-end=\"url(#m10v1)\"/><rect class=\"d-sage\" x=\"184\" y=\"234\" width=\"148\" height=\"50\" rx=\"25\" stroke-width=\"2\"/><text class=\"s\" x=\"258\" y=\"255\" text-anchor=\"middle\">Video on the</text><text class=\"s\" x=\"258\" y=\"273\" text-anchor=\"middle\">internet</text><text class=\"s\" x=\"8\" y=\"296\">Needs a working internet connection</text></svg>",
       "alt": "Three rows. Embedded: the deck file has the video inside it; a big file, but it plays on any computer. Linked: an arrow goes from the deck file to a separate video file on your laptop; it breaks if only the deck is copied. Online: an arrow goes from the deck file to a video on the internet; it needs a working internet connection.",
       "cap": "Where the video is stored decides what can go wrong."
      },
      {
       "list": [
        "**Test on the presenting computer**, in the room, with the sound on. Check the volume before the audience arrives.",
        "**Keep clips short**, and say before it starts what to watch for.",
        "**Have a backup**: a still picture from the video and one sentence about what it shows."
       ]
      },
      "Google Slides on a computer adds video with **Insert → Video**, from YouTube or from your Google Drive; it plays from the internet in both cases."
     ]
    },
    {
     "h": "How big is an embedded video?",
     "body": [
      "An embedded video adds its whole size to the deck. You can estimate the size from its **bit rate**: how much data the video uses each second, usually given in megabits per second ([[mbps|Mbps]]). Unit 1 showed that there are 8 bits in a byte, so you divide by 8 to get megabytes (MB).",
      {
       "ex": "Ana embeds a 2-minute video that plays at 8 megabits per second (Mbps).\n\n2 minutes = 120 seconds.\n120 s × 8 megabits per second = 960 megabits.\n960 megabits ÷ 8 bits per byte = 120 megabytes (MB).\n\nThat one video makes the deck about 120 MB: far too big for most email attachments. She uploads the video to the cloud and links to it, or trims and compresses it.",
       "label": "Example: seconds × Mbps ÷ 8 = MB"
      },
      "Sums like this are easy to get wrong by hand, so you can let a computer do them. The **Python Lab** runs real Python, a programming language, inside this app. In Python, `*` means multiply and `/` means divide, and `print( )` shows the result. Each **Try in Python Lab** button opens the Lab’s **Scratchpad**, a blank page for trying any code, with that sample already in it. Nothing there is checked or graded.",
      {
       "code": "print(120 * 8 / 8)\nprint(45 * 16 / 8)",
       "lang": "py",
       "label": "video_size.py",
       "pylab": "pl-hello"
      },
      {
       "h": "Your turn 1"
      },
      "Tap **Try in Python Lab** above the code. The two lines are already in the editor. Press **▶ Run**; the result appears below, under **Output**. Then tap **‹ Back to the lesson** at the top to return here.",
      {
       "ex": "120.0\n90.0",
       "label": "Expected output",
       "mono": true
      },
      "The first line checks Ana’s video: 120 MB. The second is a 45-second clip at 16 Mbps: 90 MB. Python shows `.0` because `/` always gives a decimal number. If you see an error, check that each line has both parentheses."
     ]
    },
    {
     "h": "Captions for video",
     "body": [
      "Videos with speech need **captions**: the spoken words shown as text on screen. They help people who are deaf or hard of hearing, people listening in a second language, and everyone in a noisy room.",
      "The simplest route is to use an online video that already has captions, and switch them on. Many video sites, YouTube among them, can also make captions automatically when a video is uploaded; check them, because automatic captions get names and terms wrong.",
      "For a video file on your computer, PowerPoint for Windows and Mac can attach a [[caption-file|caption file]]: a plain text file of the words with the time each line should appear. Choose the video, then **Insert Captions** on the **Accessibility** tab (or the **Playback** tab, depending on version). The file must be in **WebVTT** or **SRT** format; these are two common caption file types, and video sites can usually download one for you.",
      {
       "warn": "Microsoft says PowerPoint’s **Compress Media** and **Optimize Media Compatibility** remove caption files and extra audio tracks from videos. Compress first, then add captions, or keep an uncompressed copy."
      },
      {
       "h": "Your turn 2 · needs a computer"
      },
      "In your deck at slides.google.com, add a slide and choose **Insert → Video**. Search YouTube for a short talk or lesson on your topic, choose one, and click **Insert**. Play the deck (**Slideshow**), start the video, and click the **CC** (captions) button in the video player.",
      "**Expected result:** the words appear at the bottom of the video as people speak. If there is no **CC** button, or it is grayed out, that video has no captions: choose another one. If no video shows a **CC** button inside your slide show, open the same video on youtube.com and turn its captions on there. Write down one word the captions got wrong, if any.",
      "**Phone only?** Do the caption part in the YouTube app. Find a short talk on your topic, play it, and tap the **CC** button on the video (in some versions, tap the video, then **⚙** or **⋮** → **Captions**). Write down one word the captions got wrong, if any. Add the video to your deck next time you’re at a computer."
     ]
    },
    {
     "h": "Transitions and animations: with a purpose",
     "body": [
      "A [[transition]] is the effect between one slide and the next (a fade, a push). An [[animation]] makes an object on a slide appear, move or disappear. Both can help when the movement means something: revealing a process one step at a time so people don’t read ahead, or showing a bar growing.",
      "Both hurt when they are decoration. Spinning, bouncing or flying text slows the talk and draws the eye to the effect instead of the content. PowerPoint even groups its gentlest transitions under the heading **Subtle**. That is good default advice: one gentle transition used throughout, and animation only where it explains.",
      {
       "warn": "Never use anything that flashes more than three times a second. WCAG treats this as a seizure risk (its rule is called “Three Flashes or Below Threshold”). Large, fast movement can also make some people feel ill; keep movement small and slow."
      },
      {
       "h": "Your turn 3"
      },
      "Give your whole deck one gentle transition. On a computer in Google Slides, choose **Slide → Transition**, pick **Dissolve** or **Fade** in the panel, and click **Apply to all slides**. In the phone app, tap **⋮** and look for **Transition**; if your version doesn’t have it, use a computer.",
      "**Expected result:** when you play the deck, each slide fades gently into the next, the same way every time. Nothing spins or flies."
     ]
    },
    {
     "h": "Common misconceptions",
     "body": [
      {
       "list": [
        "**“If it plays on my laptop, it will play at the venue.”** Linked and online videos depend on files and a connection the venue may not have. Test there.",
        "**“Automatic captions are always right.”** They often get names, terms and accents wrong. Check them.",
        "**“Movement keeps people interested.”** Movement with no meaning pulls attention to the effect instead of your point.",
        "**“A short video can’t make a big file.”** At 16 Mbps, every minute adds about 120 MB."
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t1u10-l3-x5",
     "type": "mcq",
     "q": "Tomás inserted a video from his laptop’s Downloads folder as a link, then copied only the deck file to the venue’s computer. The video won’t play. What went wrong?",
     "options": [
      {
       "t": "The deck only linked to the video, which wasn’t copied",
       "ok": true,
       "why": "A linked video isn’t inside the deck. The deck only knows where it was on Tomás’s laptop, so on another computer the link leads nowhere. He can embed the video, or copy it along with the deck and relink it, and then test it on the computer he’ll present from."
      },
      {
       "t": "Presentation apps can’t play video at all",
       "why": "Presentation apps can play video. The problem is where this particular video was stored."
      },
      {
       "t": "The venue’s screen has the wrong aspect ratio for video",
       "why": "The aspect ratio changes the shape of the picture, but it doesn’t decide whether a video plays."
      },
      {
       "t": "He needed to add captions first",
       "why": "Captions matter for accessibility, but a video plays without them."
      }
     ],
     "after": 0
    },
    {
     "id": "t1u10-l5-x2",
     "type": "number",
     "q": "Dmitri embeds a 3-minute video that plays at 6 megabits per second. Roughly how many megabytes (MB) does it add to his deck?",
     "answer": 135,
     "tol": 2,
     "unit": "MB",
     "why": "Three minutes is 180 seconds, and 180 × 6 megabits per second = 1,080 megabits. There are 8 bits in a byte, so divide by 8: 1,080 ÷ 8 = 135 MB.",
     "wrongs": [
      {
       "v": 1080,
       "tol": 5,
       "why": "1,080 is the size in megabits. Divide it by 8, because a byte has 8 bits."
      },
      {
       "v": 18,
       "tol": 1,
       "why": "You multiplied 3 minutes by 6, but the speed is per second. Use 180 seconds."
      },
      {
       "v": 2.25,
       "tol": 0.1,
       "why": "You didn’t turn the minutes into seconds (3 × 6 = 18), and then you divided by 8. Use 180 seconds."
      }
     ],
     "after": 1
    },
    {
     "id": "t1u10-l10-x1",
     "after": 2,
     "type": "mcq",
     "q": "Fatima wants captions on a short clip in her talk. She has no caption file and little time. What is the easiest route?",
     "options": [
      {
       "t": "Use an online version of the clip that already has captions",
       "ok": true,
       "why": "Many online videos already have captions. Fatima only needs to turn them on and check that they’re accurate."
      },
      {
       "t": "Type every word into the speaker notes",
       "why": "Only the speaker sees the notes, so the captions would never reach the audience."
      },
      {
       "t": "Use Compress Media first, so captions are added automatically",
       "why": "Compress Media never adds captions. It even removes caption files."
      },
      {
       "t": "Turn the volume up so captions aren’t needed",
       "why": "A louder clip doesn’t help people who are deaf or hard of hearing, or people in a noisy room."
      }
     ]
    },
    {
     "id": "t1u10-l3-x7",
     "type": "mcq",
     "q": "Where is an animation most likely to help the audience rather than distract?",
     "options": [
      {
       "t": "Revealing the four steps of a process one at a time as Mei explains each",
       "ok": true,
       "why": "The animation has a purpose here. People follow Mei’s explanation instead of reading ahead to step four."
      },
      {
       "t": "Making every title spin in from a different direction",
       "why": "When every title spins in differently, people watch the effects instead of the content, and the talk slows down."
      },
      {
       "t": "A flashing “Important!” banner that blinks five times a second",
       "why": "Under WCAG, anything that flashes more than three times a second is a seizure risk. It also distracts everyone else."
      },
      {
       "t": "Bouncing clip art on the closing slide",
       "why": "On the closing slide, people should notice the call to action, and bouncing clip art pulls their eyes away from it."
      }
     ],
     "after": 3
    }
   ],
   "apply": {
    "intro": "Add a clip with captions, or a gentle transition, to your own deck, and check how it affects the file. Choose your app below.",
    "tasks": [
     {
      "t": "Add a short clip and check it plays, with captions (needs a computer)",
      "app": {
       "google": [
        "Choose **Insert → Video** and pick a YouTube video or a video from your Google Drive.",
        "Play the deck and check the clip starts, with sound and captions (**CC**) on.",
        "Remember: both kinds play from the internet. Plan a still picture as a backup if the venue’s connection may fail."
       ],
       "ms": [
        "Choose **Insert → Video** and pick a file from your device (embedded) or an online video.",
        "For a video file with a caption file: select the video, then **Insert Captions** (on the **Accessibility** or **Playback** tab). Choose the WebVTT or SRT file.",
        "Play the slide show and check the clip, its sound and its captions. If you compress media later, add the captions again afterward."
       ],
       "libre": [
        "Choose **Insert → Audio or Video** and pick a file. LibreOffice links to the file by default in many versions; keep the video in the same folder as the deck.",
        "Play the show and check the clip and its sound.",
        "Impress has no caption tool: use a video whose captions are part of the picture, or show key words on the slide."
       ],
       "apple": [
        "Drag a video onto the slide, or use the **Media** button in the toolbar.",
        "Play the slideshow and check the clip and its sound.",
        "If the clip has speech, use a version with captions, or show key words on the slide."
       ]
      }
     },
     {
      "t": "Estimate the size a clip would add",
      "write": "Clip length in seconds · bit rate in Mbps · my sum · size in MB · embed, link or online?",
      "how": [
       "Pick a clip you might use. If you don’t know its bit rate, assume 8 Mbps for ordinary HD video.",
       "Work out seconds × Mbps ÷ 8 in the Python Lab (as in Your turn 1) or with a calculator.",
       "Decide: is it small enough to embed, or should you link to an online copy?"
      ]
     }
    ],
    "proof": "A clip that you have tested on the computer you will present from, with captions on, or a written size estimate and a decision about how to add it."
   },
   "read": [
    {
     "book": "wss",
     "where": "Chapter 6, Section 6.4 “Adding Visuals and Features to Microsoft PowerPoint Slides” and Section 6.7 “Adding Visuals and Features to Google Slides”"
    }
   ]
  },
  {
   "id": "t1u10-l4",
   "title": "Speaker notes and rehearsal",
   "minutes": 100,
   "hook": {
    "q": "You’re nervous while giving a talk. How visible are your nerves to the audience?",
    "options": [
     "Much more visible than you think",
     "About as visible as they feel to you",
     "Less visible than you think",
     "Completely invisible to everyone"
    ],
    "answer": 2,
    "reveal": "**Less visible than you think.** Psychologists call this the illusion of transparency: we overestimate how much others can see what we feel. Most confidence comes from preparation. This lesson covers notes you can glance at, rehearsing aloud with a timer, cutting a talk that runs long, and what helps with nerves."
   },
   "goals": [
    "Write speaker notes as short prompts, not a script",
    "Rehearse aloud with a timer, and cut a talk that runs long",
    "Record a rehearsal and spot habits to fix",
    "Use ways of handling nerves that have evidence behind them"
   ],
   "learn": [
    {
     "h": "Speaker notes: prompts, not a script",
     "body": [
      {
       "lead": "In Lesson 3 you copied a line from your storyboard into the speaker notes. Now make the notes useful."
      },
      "Notes work best as **prompts**: the point of the slide, the example you’ll use, a number you might forget, and the words that lead to the next slide. A full word-for-word script tempts you to read, and reading in a flat voice makes people stop listening faster than any bad slide. Many speakers write the opening and the closing in full (those are the moments nerves hit hardest) and use prompts for the rest.",
      {
       "ex": "Slide 2 · “We need 6 people”\n• Now: 4 regulars, 2 moving away in spring\n• Story: last Saturday, gate locked by 11\n• Ask: “Who walked past and saw it closed?”\n→ Next: “The good news: it’s only two hours…”\n[2 min]",
       "label": "Example: notes for one slide",
       "mono": true
      },
      {
       "warn": "Notes are saved in the file. If you share the deck, people can read them. Never write anything in notes that you wouldn’t say to the audience."
      },
      {
       "h": "Your turn 1"
      },
      "Open your Practice talk deck. Rewrite the notes on two slides as prompts, in the shape of the example: the point, one example or number, and a “Next:” line. Write your opening slide’s first two sentences in full.",
      "**Expected result:** each prompt fits on three to five short lines you could read at a glance. Nothing in the notes would embarrass you if the audience read it."
     ]
    },
    {
     "h": "Rehearse out loud, with a timer",
     "body": [
      "Reading notes silently is not rehearsing. Say the whole talk aloud, standing if you will stand, moving through the slides, with a timer running. The first full run is usually longer than you expect. The places where you stumble show which links between slides need work.",
      {
       "list": [
        "**Rehearse at least once from start to finish without stopping**, even after mistakes. On the day you won’t get a second try.",
        "**Use a tool if you like.** Your phone’s stopwatch is enough. PowerPoint’s **Rehearse Timings** (desktop), LibreOffice’s **Slide Show → Rehearse Timings** and Keynote’s **Play → Rehearse Slideshow** time each slide. Google Slides’ presenter view (Lesson 10) has a timer. PowerPoint’s **Rehearse with Coach** (Speaker Coach) listens and reports on pace, filler words and reading slide text aloud. Microsoft says it understands English only, and your speech is sent to Microsoft to process it.",
        "**If the talk is too long, cut content; don’t speak faster.** Remove a whole point or merge slides. Rushed talks are harder to follow."
       ]
      },
      {
       "ex": "Lucía’s slot is 15 minutes, with 3 minutes kept for questions, so she has 12 minutes of talking time. Her first timed run took 15 minutes 45 seconds. 45 seconds is three quarters of a minute, so that is 15.75 minutes.\n\n15.75 − 12 = 3.75 minutes to cut. Her slide times show the history section takes 3 minutes and adds little to her message, so it goes. She shortens one example to save the rest.",
       "label": "Example: cutting to fit"
      },
      {
       "h": "Your turn 2"
      },
      "Rehearse your whole talk once, aloud, from start to finish. Play the deck on your phone (**Present** or **▶**) and start your phone’s stopwatch as you begin. Don’t stop for mistakes. Then write down: your time, your talking time from Lesson 2, and how many minutes you need to cut (if any). Mark which point you would cut or merge.",
      "**Expected result:** three numbers and one decision. Most first runs are too long. If yours fits, check that you didn’t rush."
     ]
    },
    {
     "h": "Record yourself once",
     "body": [
      "A recording shows things you can’t notice while speaking: filler words (“um”, “so”, “basically”), speed, and habits such as turning away from the audience. The textbook recommends it too. One viewing is enough; you are looking for one or two things to change, not a list of faults.",
      {
       "h": "Your turn 3"
      },
      "Prop your phone up and record a video of yourself giving the first minute of your talk. Watch it once. Count your filler words, and note one thing you did well and one thing to change. Delete the video afterward if you like.",
      "**Expected result:** a number of filler words, one strength and one change. A pause feels long to you but normal to the audience, so the most common change is to pause instead of saying “um”."
     ]
    },
    {
     "h": "Nerves: what helps",
     "body": [
      "Feeling nervous before speaking is very common, including among experienced speakers. Nerves aren’t a sign you’ll do badly. Some things have reasonable evidence behind them:",
      {
       "list": [
        "**Prepare and rehearse in realistic conditions.** Practice makes the talk familiar, so less of your attention goes to remembering what comes next. The textbook advises practicing in the same space, with the same technology, where possible.",
        "**Know that nerves show less than you think.** Psychologists call this the “illusion of transparency”: we overestimate how visible our feelings are to others. In a 2003 study by Kenneth Savitsky and Thomas Gilovich, speakers who were simply told this gave speeches that observers rated better, and they felt calmer.",
        "**Call the feeling excitement.** A racing heart is the same body response as excitement. In a 2014 study by Alison Wood Brooks, people said “I am excited” or “I am calm” before giving a speech. Observers rated the “excited” speakers as more persuasive and more competent. It is one line of research, but it is free to try.",
        "**Learn your first minute well.** Nerves are strongest at the start; a well-practiced opening gets you moving.",
        "**Pause and breathe.** A pause also replaces filler words."
       ]
      },
      {
       "tip": "If fear of speaking is severe, stops you doing things you need to do, or comes with panic attacks, talk to a doctor or counselor. It is common, and there are effective treatments; you don’t have to deal with it alone."
      },
      {
       "key": "Confidence comes mostly from preparation: notes you can glance at, a talk you have said aloud and timed, and a first minute you know well."
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t1u10-l4-x9",
     "after": 0,
     "type": "mcq",
     "q": "Which set of speaker notes for one slide will help Sione most while he presents?",
     "options": [
      {
       "t": "“Point: costs fell 20%. Example: the March invoice. Next: why it matters.”",
       "ok": true,
       "why": "Sione can read these short prompts at a glance. They give him the point, an example and the link to the next slide."
      },
      {
       "t": "A full paragraph of 150 words to read aloud",
       "why": "With a full script, he’ll be tempted to read it aloud, and it’s easy to lose your place in a long paragraph."
      },
      {
       "t": "An exact copy of the slide’s text",
       "why": "Sione can already see the slide. His notes should add what isn’t on it."
      },
      {
       "t": "“Don’t look at Kenji, he always argues.”",
       "why": "Notes are saved in the file, so other people may see them. Never write anything there that you wouldn’t say aloud."
      }
     ]
    },
    {
     "id": "t1u10-l4-x4",
     "type": "number",
     "q": "Lucía’s slot is 12 minutes, of which 2 minutes are for questions. Her timed rehearsal took 14 minutes 30 seconds. How many minutes of content must she cut? (Give a decimal, such as 1.5.)",
     "answer": 4.5,
     "tol": 0.05,
     "unit": "minutes",
     "why": "Lucía can talk for 12 − 2 = 10 minutes. 14 minutes 30 seconds is 14.5 minutes, so she has to cut 14.5 − 10 = 4.5 minutes.",
     "wrongs": [
      {
       "v": 2.5,
       "tol": 0.05,
       "why": "You compared her 14.5 minutes with all 12 minutes, but 2 of those are for questions."
      },
      {
       "v": 4.3,
       "tol": 0.05,
       "why": "Thirty seconds is half a minute, so 14 minutes 30 seconds is 14.5 minutes, not 14.3."
      },
      {
       "v": 2.3,
       "tol": 0.05,
       "why": "There are two mistakes here. 30 seconds is 0.5 minutes, not 0.3, and you didn’t subtract the time for questions."
      }
     ],
     "after": 1
    },
    {
     "id": "t1u10-l4-x8",
     "type": "explain",
     "q": "Explain why rehearsing a talk aloud with a timer works better than reading your notes silently, and what to do if the talk runs long.",
     "size": "2–3 sentences",
     "hint": "Is speaking faster or slower than reading in your head? Should you speed up?",
     "model": "Speaking takes longer than reading silently, so a silent read-through usually underestimates the time. Do a first full run aloud, clicking through the slides with a timer. It is usually longer than you expect, and the stumbles show which transitions need work. If the talk is too long, cut content rather than speaking faster. Remove a whole point or merge slides. Rushed talks are harder to follow.",
     "points": [
      "Says silent reading underestimates how long the talk takes",
      "Says rehearsing aloud reveals stumbles or weak transitions",
      "Says to cut content, such as a whole point, if it runs long",
      "Says not to speak faster"
     ],
     "after": 1
    },
    {
     "id": "t1u10-l4-x3",
     "type": "sort",
     "q": "Sort these approaches to nerves: likely to help, or likely to make things worse?",
     "buckets": [
      "Likely to help",
      "Likely to make things worse"
     ],
     "items": [
      {
       "t": "Rehearsing aloud from start to finish with a timer",
       "b": 0,
       "why": "When you know your talk well, you have to think less while you speak. You also see how long it really takes."
      },
      {
       "t": "Skipping rehearsal to stay “fresh”",
       "b": 1,
       "why": "If you don’t practice, you find out in front of the audience that the talk is too long or that a sentence doesn’t work."
      },
      {
       "t": "Reminding yourself that nerves show much less than they feel",
       "b": 0,
       "why": "People think that everybody sees how nervous they are, but that isn’t true. In one experiment, people gave better speeches after they learned this."
      },
      {
       "t": "Telling yourself “I am excited” instead of “calm down”",
       "b": 0,
       "why": "In a study by Brooks (2014), people who did this seemed more convincing and more competent to their listeners."
      },
      {
       "t": "Memorizing the whole talk word for word",
       "b": 1,
       "why": "If you forget one sentence, you may get stuck. With short notes, you can always continue."
      },
      {
       "t": "Speaking faster when running late",
       "b": 1,
       "why": "If you speak faster, it’s harder to follow you, and you get more nervous. Leave out a point instead."
      },
      {
       "t": "Testing the room or the meeting software beforehand",
       "b": 0,
       "why": "If you’ve tested everything, there’s less that can surprise you. The textbook also says that you should practice in the same room if you can."
      }
     ],
     "after": 3
    }
   ],
   "apply": {
    "intro": "Get your talk ready to give: prompts in the notes and a timed run that fits. Choose your app below.",
    "tasks": [
     {
      "t": "Write prompts in the notes for every slide",
      "app": {
       "google": [
        "**Phone:** tap **⋮** → **Speaker notes** (or the notes button under the slide). **Computer:** type in the area under the slide (**View → Show speaker notes** if it is hidden).",
        "For each slide, write the point, one example or number, and a “Next:” line."
       ],
       "ms": [
        "Show the notes area under the slide with **View → Notes**.",
        "For each slide, write the point, one example or number, and a “Next:” line."
       ],
       "libre": [
        "Choose **View → Notes** and type prompts under each slide. Return with **View → Normal**."
       ],
       "apple": [
        "Choose **View → Show Presenter Notes** and type prompts for each slide."
       ]
      }
     },
     {
      "t": "Rehearse with a timer, then cut if you run long",
      "write": "Run 1 time · talking time · minutes to cut · what I cut · Run 2 time",
      "app": {
       "google": [
        "Play the deck (**Present** on a phone, **Slideshow** on a computer) and time the whole talk with your phone’s stopwatch, or use the timer in presenter view on a computer.",
        "Compare your time with your talking time. Cut or merge a whole point if you are over, then run it again."
       ],
       "ms": [
        "Desktop PowerPoint: **Slide Show → Rehearse Timings** starts the show with a timer for each slide. At the end, choose **No** if you don’t want the timings saved to the slides.",
        "For feedback on pace and filler words, choose **Slide Show → Rehearse with Coach**. It is also in PowerPoint for the web with a free account. It works in English only, and Microsoft processes your speech.",
        "Compare your total with your talking time, cut if needed, and run it again."
       ],
       "libre": [
        "Choose **Slide Show → Rehearse Timings**. A timer shows in the corner; click it to move to the next slide.",
        "The timings are saved to the slides for automatic advance. If you don’t want that, choose **Slide Show → Slide Show Settings** → **Change slides manually**.",
        "Compare your total with your talking time, cut if needed, and run it again."
       ],
       "apple": [
        "Choose **Play → Rehearse Slideshow**. The presenter display shows a timer.",
        "Compare your total with your talking time, cut if needed, and run it again."
       ]
      }
     }
    ],
    "proof": "Prompts in the notes of every slide, and two timed runs written down, the second within your talking time."
   },
   "read": [
    {
     "book": "wss",
     "where": "Chapter 7, Section 7.1 “Effective Presentation Skills”: “Key Presentation Skills”"
    },
    {
     "book": "wss",
     "where": "Chapter 7, Section 7.3 “Preparing a Microsoft PowerPoint Collection for Presentation”: “Speaker’s Notes”"
    }
   ]
  },
  {
   "id": "t1u10-l11",
   "title": "In the room: screens, presenter view and questions",
   "minutes": 105,
   "hook": {
    "q": "You connect your laptop to a projector. Both screens show exactly the same picture, so you can’t see your notes. Which setting gives you your notes on the laptop and only the slide on the projector?",
    "options": [
     "Extend",
     "Mirror",
     "Second screen only",
     "Airplane mode"
    ],
    "answer": 0,
    "reveal": "**Extend.** Mirroring (also called duplicating) shows the same picture on both screens. Extending treats the projector as a second screen, so your slides app can show the slide there and your notes on the laptop. This lesson covers getting the slides onto the big screen, presenter view, backups, questions, and giving your talk to a real person."
   },
   "goals": [
    "Connect a computer to a projector or TV, and choose between mirror and extend",
    "Use presenter view to see your notes, the next slide and a timer while the audience sees only the slide",
    "Prepare backups and arrive early enough to test",
    "Handle questions calmly, and get feedback from a real listener"
   ],
   "learn": [
    {
     "h": "Getting your slides onto the big screen",
     "body": [
      {
       "lead": "In a room, your laptop usually connects to a projector or a TV with a cable. Most problems on the day happen here, so practice it before."
      },
      "Your turn 3 at the end of this lesson asks you to give your talk to a real listener. Ask someone early, so they have time to agree.",
      "The usual cable is [[hdmi|HDMI]]. Many newer laptops have only [[usb-c|USB-C]] ports, so they need an adapter or a USB-C to HDMI cable. Ask the venue what they have, and bring your own adapter if your laptop needs one.",
      "Once connected, the computer can use the second screen in two ways. [[mirror-display|Mirror]] (Windows calls it **Duplicate**) shows the same picture on both screens. [[extend-display|Extend]] treats the projector as a second screen next to yours, so different things can appear on each.",
      {
       "fig": "<svg viewBox=\"0 0 340 300\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Mirror (Duplicate)</text><rect class=\"d-panel\" x=\"10\" y=\"30\" width=\"140\" height=\"92\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"80\" y=\"48\" text-anchor=\"middle\">Your laptop</text><rect class=\"d-lup\" x=\"24\" y=\"58\" width=\"112\" height=\"54\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"80\" y=\"90\" text-anchor=\"middle\">Slide 3</text><rect class=\"d-panel\" x=\"190\" y=\"30\" width=\"140\" height=\"92\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"260\" y=\"48\" text-anchor=\"middle\">Projector</text><rect class=\"d-lup\" x=\"204\" y=\"58\" width=\"112\" height=\"54\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"260\" y=\"90\" text-anchor=\"middle\">Slide 3</text><text class=\"s\" x=\"170\" y=\"140\" text-anchor=\"middle\">Same picture on both: no private notes</text><text x=\"170\" y=\"172\" text-anchor=\"middle\">Extend</text><rect class=\"d-panel\" x=\"10\" y=\"184\" width=\"140\" height=\"92\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"80\" y=\"202\" text-anchor=\"middle\">Your laptop</text><rect class=\"d-sage\" x=\"24\" y=\"212\" width=\"112\" height=\"54\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"80\" y=\"235\" text-anchor=\"middle\">Notes, timer,</text><text class=\"s\" x=\"80\" y=\"253\" text-anchor=\"middle\">next slide</text><rect class=\"d-panel\" x=\"190\" y=\"184\" width=\"140\" height=\"92\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"260\" y=\"202\" text-anchor=\"middle\">Projector</text><rect class=\"d-lup\" x=\"204\" y=\"212\" width=\"112\" height=\"54\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"260\" y=\"244\" text-anchor=\"middle\">Slide 3</text><text class=\"s\" x=\"170\" y=\"294\" text-anchor=\"middle\">Two different pictures: presenter view works</text></svg>",
       "alt": "Two rows. Mirror, also called Duplicate: the laptop and the projector both show slide 3, the same picture on both, so there are no private notes. Extend: the laptop shows notes, a timer and the next slide, while the projector shows slide 3; two different pictures, so presenter view works.",
       "cap": "Extend lets you see your notes while the room sees only the slide."
      },
      {
       "table": [
        [
         "Computer",
         "Switch between mirror and extend"
        ],
        [
         "Windows 11",
         "Press [[kbd:Win]] + [[kbd:P]] and choose **Duplicate** or **Extend**. Or **Settings → System → Display**, under **Multiple displays**."
        ],
        [
         "Mac",
         "**System Settings → Displays**: select the projector and choose **Extended display** or **Mirror** in the **Use as** menu."
        ],
        [
         "Chromebook",
         "**Settings → Device → Displays**: check or clear **Mirror Built-in display**."
        ]
       ]
      },
      "If in doubt on the day, choose mirror and keep a printed copy of your notes. The audience sees the slides either way.",
      {
       "h": "Your turn 1 · needs a computer"
      },
      "You can do this without a projector. On a Windows 11 laptop, press [[kbd:Win]] + [[kbd:P]]. Read the options in the panel that opens, then press [[kbd:Esc]] to close it without changing anything. On a Mac or Chromebook, open the display settings from the table and find where mirror and extend would appear.",
      "**Expected result (Windows):** four options: **PC screen only**, **Duplicate**, **Extend** and **Second screen only**. With no second screen connected, choosing one changes nothing, which is why it is safe to practice.",
      "**Phone only?** Read the table and the expected result now, and press [[kbd:Win]] + [[kbd:P]] next time you’re at a computer (a library computer is fine). If you will present from the venue’s computer, ask the host to set up the screens, and keep your notes printed or on your phone."
     ]
    },
    {
     "h": "Presenter view: two screens, two jobs",
     "body": [
      "[[presenter-view|Presenter view]] shows *you* a control screen while the audience sees only the slide. In PowerPoint it shows the current slide, the next slide, your notes, a timer you can pause and reset, and the time of day. It also has tools such as a pen, zoom, an overview of all slides and a button that makes the screen black. It needs the screens set to **Extend**.",
      {
       "fig": "<svg viewBox=\"0 0 340 380\"><defs><marker id=\"m1041\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><rect class=\"d-panel\" x=\"6\" y=\"6\" width=\"328\" height=\"200\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"26\" text-anchor=\"middle\">Your screen: presenter view</text><rect class=\"d-lup\" x=\"18\" y=\"40\" width=\"170\" height=\"96\" rx=\"4\" stroke-width=\"2\"/><text x=\"103\" y=\"92\" text-anchor=\"middle\">Current slide</text><rect class=\"d-gold\" x=\"200\" y=\"40\" width=\"122\" height=\"66\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"261\" y=\"77\" text-anchor=\"middle\">Next slide</text><rect class=\"d-sage\" x=\"200\" y=\"114\" width=\"122\" height=\"22\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"261\" y=\"130\" text-anchor=\"middle\">Timer 07:42</text><rect class=\"d-panel\" x=\"18\" y=\"146\" width=\"304\" height=\"50\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"28\" y=\"166\">Notes: story about the locked gate</text><text class=\"s\" x=\"28\" y=\"186\">Tools: pen · zoom · black screen</text><path class=\"d-ink\" d=\"M170,208 L170,236\" stroke-width=\"2\" marker-end=\"url(#m1041)\"/><text class=\"s\" x=\"180\" y=\"226\">audience sees only this</text><rect class=\"d-panel\" x=\"36\" y=\"240\" width=\"268\" height=\"134\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"260\" text-anchor=\"middle\">Projector or shared window</text><rect class=\"d-lup\" x=\"66\" y=\"272\" width=\"208\" height=\"92\" rx=\"4\" stroke-width=\"2\"/><text x=\"170\" y=\"323\" text-anchor=\"middle\">Current slide</text></svg>",
       "alt": "Two screens. Top: your screen in presenter view, showing the current slide large, the next slide smaller, a timer reading 7 minutes 42, your notes (story about the locked gate) and tools (pen, zoom, black screen). An arrow points down to the second screen, labeled: audience sees only this. Bottom: the projector or shared window, showing only the current slide.",
       "cap": "Presenter view on your screen; the slide alone on the projector, or in the window you share online."
      },
      {
       "table": [
        [
         "App",
         "How it works"
        ],
        [
         "PowerPoint (desktop)",
         "Check **Use Presenter View** on the **Slide Show** tab. With a second display set to extend, it starts by itself. With one screen, start the show and open it from the **…** button on the control bar. **Display Settings → Swap Presenter View and Slide Show** fixes it if the screens come up the wrong way around."
        ],
        [
         "Google Slides",
         "Click the arrow next to **Slideshow** and choose **Presenter view**. Your notes and a timer open in a separate window that you can move to your own screen."
        ],
        [
         "LibreOffice Impress",
         "The **Presenter Console** appears when two displays are connected and extended. Set it in **Slide Show → Slide Show Settings**."
        ],
        [
         "Keynote",
         "With a second display, Keynote shows a presenter display on your screen; **Play → Rehearse Slideshow** shows it on one screen for practice."
        ]
       ]
      },
      {
       "tip": "Three keys work in most apps on a computer. The arrow keys move between slides. Type a slide number and press [[kbd:Enter]] to jump to it. Press [[kbd:B]] to make the screen black (press it again to return), which pulls attention back to you for a story or a discussion."
      },
      {
       "h": "Your turn 2 · needs a computer"
      },
      "Open your deck at slides.google.com. Click the arrow next to **Slideshow** and choose **Presenter view**. Two windows open: the slide show, and a smaller window with your notes and a timer. Click the slide show window and press the right arrow key twice: the notes in the smaller window change with each slide. Then press [[kbd:B]], and press it again. Press [[kbd:Esc]] to finish.",
      "**Expected result:** the notes change with each slide, the timer runs, and [[kbd:B]] turns the slide black and back. If the notes window doesn’t appear, your browser may have blocked a pop-up window: allow pop-ups for docs.google.com and try again.",
      "**Phone only?** Look at the picture of presenter view above: it shows what you would see. Then play your deck with **Present** on your phone and swipe through every slide, forward and back, saying the first line of your notes for each one. Do the computer steps next time you’re at one."
     ]
    },
    {
     "h": "Backups and the room",
     "body": [
      "Something will go wrong one day: a missing adapter, no internet, a laptop that won’t wake up. A backup turns a crisis into a short pause.",
      {
       "list": [
        "**Keep a PDF copy** of your slides on your phone and on a USB stick (Lesson 13 shows how to make one). Almost any computer can show a PDF full screen.",
        "**Make the deck work offline.** Google Slides needs the internet unless you turn on offline use in Chrome (**File → Make available offline**), or download a copy (**File → Download → Microsoft PowerPoint**).",
        "**Arrive early.** The textbook suggests arriving well before the start to test the equipment. Check the cable, the screen setting, the sound of any video, and the slide clicker if there is one.",
        "**Print your notes**, or keep them on your phone, in case presenter view fails."
       ]
      },
      "Then think about your voice and body. Face the audience, not the screen. Look at different people around the room. Speak a little slower than in conversation, and pause after important points. If there is a microphone, use it, even in a small room: it helps people at the back and anyone who is hard of hearing. When a slide shows a picture or a chart, say in a few words what it shows, for anyone who can’t see it well."
     ]
    },
    {
     "h": "Questions and answers",
     "body": [
      "Questions show the audience was listening. Prepare for them like any other part of the talk:",
      {
       "list": [
        "**Guess the obvious questions** and prepare short answers. The textbook suggests a list of frequently asked questions. A **backup slide** after your closing slide (a detailed table, a map) can answer the question you are sure will come.",
        "**Repeat or rephrase the question** before answering, so the whole room, any online audience and any recording hear it.",
        "**Answer briefly**, then check: “Does that answer it?”",
        "**It is fine not to know.** “I don’t know, but I’ll find out and email you by Friday” is a professional answer, as long as you follow up. Guessing is not."
       ]
      }
     ]
    },
    {
     "h": "Give the talk to a real person",
     "body": [
      "Rehearsing alone shows the timing. Only a listener shows whether the message gets through. Ask one person, a friend, a family member or a colleague, to listen to your talk and answer five questions afterward:",
      {
       "ol": [
        "What was my main message, in one sentence?",
        "Which slide was hardest to read or understand?",
        "Did I speak too fast, too slowly, or about right?",
        "Was it clear what you should do at the end?",
        "What one thing should I change?"
       ]
      },
      {
       "h": "Your turn 3"
      },
      "Give your talk (or at least the first three minutes and the close) to one person, in the room or by a video call on your phone. Show the slides on your phone or share them. Then ask the five questions and write down the answers.",
      "**Expected result:** five short answers. Compare the first answer with your main message from Lesson 1. If they don’t match, your message needs to be clearer, or said more than once.",
      {
       "key": "Practice the setup, keep a backup, and test the talk on a real listener before the day."
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t1u10-l11-x1",
     "after": 0,
     "type": "mcq",
     "q": "Hana connects her laptop to the meeting room TV. Presenter view won’t start, and the TV shows her notes too. What should she change?",
     "options": [
      {
       "t": "Set the screens to Extend instead of Duplicate",
       "ok": true,
       "why": "Duplicate (mirror) shows the same picture on both screens. With Extend, the TV becomes a separate screen, so presenter view can put the slide there and keep the notes on her laptop."
      },
      {
       "t": "Turn the TV off and on again",
       "why": "The TV works fine and is showing what the laptop sends it. Hana needs to change a setting on the laptop."
      },
      {
       "t": "Change the slide shape to 4:3",
       "why": "The slide shape changes the empty bands around the slide. It has no effect on which screen shows the notes."
      },
      {
       "t": "Use a longer HDMI cable",
       "why": "The TV shows a picture, so the cable works. The screen setting decides what appears on the TV."
      }
     ]
    },
    {
     "id": "t1u10-l4-x1",
     "type": "match",
     "q": "Match each part of presenter view with what it helps you do.",
     "pairs": [
      [
       "Next slide preview",
       "Lead smoothly into the next point",
       "You know what’s coming, so you can say “Now let’s look at the cost…” before the slide appears."
      ],
      [
       "Timer",
       "Keep to your time slot",
       "At every slide, you can see whether you’re ahead or behind."
      ],
      [
       "Speaker notes",
       "Remember examples and numbers without reading the slide",
       "Your notes are next to the slide, and only you can see them."
      ],
      [
       "Black screen button",
       "Pull attention back to you for a story or discussion",
       "When the screen goes blank, people look at the speaker."
      ],
      [
       "Slide overview (see all slides)",
       "Jump to a backup slide during questions",
       "If someone asks a question, you can go straight to the slide that answers it."
      ]
     ],
     "after": 3
    },
    {
     "id": "t1u10-l11-x2",
     "after": 2,
     "type": "sort",
     "q": "Oluwaseun will present his Google Slides deck at a community hall with unreliable Wi-Fi. Sort each step: a useful backup, or not much help?",
     "buckets": [
      "Useful backup",
      "Not much help"
     ],
     "items": [
      {
       "t": "A PDF of the slides on his phone and on a USB stick",
       "b": 0,
       "why": "Almost any computer can open a PDF, even without internet."
      },
      {
       "t": "Turning on offline use, or downloading a PowerPoint copy",
       "b": 0,
       "why": "He can open the slides even if the hall’s Wi-Fi doesn’t work."
      },
      {
       "t": "Printed notes in his pocket",
       "b": 0,
       "why": "If presenter view or the laptop fails, Oluwaseun can still give the talk from his printed notes."
      },
      {
       "t": "Arriving five minutes before the start",
       "b": 1,
       "why": "Five minutes aren’t enough to test the cable, the screen and the sound, or to fix a problem."
      },
      {
       "t": "Relying on the hall’s Wi-Fi because it worked last month",
       "b": 1,
       "why": "The Wi-Fi worked last month, but it may not work today. He needs a backup that works without Wi-Fi."
      }
     ]
    },
    {
     "id": "t1u10-l4-x7",
     "type": "mcq",
     "q": "During questions, someone asks Kenji for a figure he doesn’t have. What is the most professional response?",
     "options": [
      {
       "t": "“I don’t have that figure with me. I’ll check and email it to you by Thursday.” Then he does.",
       "ok": true,
       "why": "Kenji admits what he doesn’t know, says when he’ll answer, and then does it. People will trust the rest of his talk more because of that."
      },
      {
       "t": "Give his best guess as if it were the real figure",
       "why": "If he presents a guess as fact, people may make bad decisions with it. And if it turns out to be wrong, they’ll trust him less."
      },
      {
       "t": "Say the question is off-topic and move on",
       "why": "The question may well be relevant. If Kenji brushes it off, people will be less willing to ask anything else."
      },
      {
       "t": "Skip ahead to finish early so there’s no time for questions",
       "why": "If he avoids questions, he loses the chance to clear up doubts about his message."
      }
     ],
     "after": 3
    }
   ],
   "apply": {
    "intro": "Practice the setup and give the talk to someone. Choose your app below for presenter view.",
    "tasks": [
     {
      "t": "Open presenter view and practice the keys (needs a computer)",
      "app": {
       "ms": [
        "Desktop PowerPoint: on the **Slide Show** tab, check **Use Presenter View**, then choose **From Beginning**. With only one screen, start the show, click the **…** button on the control bar at the bottom left and choose **Show Presenter View**.",
        "PowerPoint for the web: recent versions offer **Slide Show → Presenter View**, which opens in a separate browser window. If you don’t see it, rehearse from printed notes or use the desktop app.",
        "Practice the arrow keys, a slide number then [[kbd:Enter]], and [[kbd:B]]. Press [[kbd:Esc]] to end the show."
       ],
       "google": [
        "Click the arrow next to **Slideshow** (top right) and choose **Presenter view**. A separate window shows your notes and a timer.",
        "Practice the arrow keys, a slide number then [[kbd:Enter]], and [[kbd:B]]. Press [[kbd:Esc]] to end the show."
       ],
       "libre": [
        "Choose **Slide Show → Slide Show Settings** and set **Presenter console** to **Full screen** or **Windowed**.",
        "Connect a second display (a monitor or TV), set it to extend, and press [[kbd:F5]]. The Presenter Console only appears when two displays are connected.",
        "Press [[kbd:Esc]] to end the show."
       ],
       "apple": [
        "Choose **Play → Rehearse Slideshow** to see the presenter display (current and next slide, notes, clock and timer) on one screen.",
        "With a second display connected, click **Play** in the toolbar: the presenter display appears on your screen and the slides on the other.",
        "Press [[kbd:Esc]] to end."
       ]
      }
     },
     {
      "t": "Give your talk to one listener and collect feedback",
      "write": "Their one-sentence message · hardest slide · speed · clear action? · one change",
      "how": [
       "Ask a friend, family member or colleague to listen, in person or on a video call.",
       "Give the whole talk, with your slides on a screen or shared in the call.",
       "Ask the five questions from this lesson and write down the answers.",
       "Make the one change they suggest that best serves your main message."
      ]
     }
    ],
    "proof": "Presenter view opened and the keys practiced (or the mirror and extend options found on your computer), and five written answers from a real listener."
   },
   "read": [
    {
     "book": "wss",
     "where": "Chapter 7, Section 7.3 “Preparing a Microsoft PowerPoint Collection for Presentation”: “Finalizing Your Slideshow”, “Audience Interaction and Questions” and “Room Setup and Technology”"
    }
   ]
  },
  {
   "id": "t1u10-l12",
   "title": "Presenting online with captions",
   "minutes": 100,
   "hook": {
    "q": "In an online meeting, you share your whole screen. A private message pops up in the corner. Who sees it?",
    "options": [
     "Everyone in the meeting",
     "Only you",
     "Only the meeting host",
     "Nobody, because pop-ups are never shared"
    ],
    "answer": 0,
    "reveal": "**Everyone.** When you share your whole screen, the audience sees everything on it, including pop-ups. This lesson shows how to share only your slides, silence notifications, share video sound, and turn on live captions."
   },
   "goals": [
    "Share only the window or tab with your slides, never your whole screen",
    "Silence notifications and share sound when a slide plays video",
    "Practice a share with a second device and check what the audience sees",
    "Turn on live captions in your slides app, your meeting app or your device"
   ],
   "learn": [
    {
     "h": "Share a window, not your whole screen",
     "body": [
      {
       "lead": "Online, the audience sees exactly what you share and nothing else. The common mistakes are sharing too much (your whole screen, with messages popping up) or the wrong thing (your notes instead of the slides)."
      },
      "Most meeting apps let you choose what to share. Google Meet, for example, lets you present a browser tab, a single window or your entire screen. Choose the tab or window that shows the slide show, not presenter view.",
      {
       "fig": "<svg viewBox=\"0 0 340 290\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Share the whole screen</text><rect class=\"d-panel\" x=\"40\" y=\"28\" width=\"260\" height=\"100\" rx=\"6\" stroke-width=\"2\"/><rect class=\"d-lup\" x=\"54\" y=\"40\" width=\"160\" height=\"76\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"134\" y=\"82\" text-anchor=\"middle\">Slide show</text><rect class=\"d-rose\" x=\"222\" y=\"40\" width=\"68\" height=\"34\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"256\" y=\"62\" text-anchor=\"middle\">Message</text><rect class=\"d-gold\" x=\"222\" y=\"82\" width=\"68\" height=\"34\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"256\" y=\"104\" text-anchor=\"middle\">Email</text><text class=\"s\" x=\"170\" y=\"146\" text-anchor=\"middle\">Audience sees all of it, pop-ups too</text><text x=\"170\" y=\"178\" text-anchor=\"middle\">Share one window or tab</text><rect class=\"d-panel\" x=\"40\" y=\"188\" width=\"260\" height=\"76\" rx=\"6\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><rect class=\"d-lup\" x=\"90\" y=\"196\" width=\"160\" height=\"60\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"231\" text-anchor=\"middle\">Slide show</text><text class=\"s\" x=\"170\" y=\"282\" text-anchor=\"middle\">Audience sees only the slides</text></svg>",
       "alt": "Two pictures. Top, sharing the whole screen: the screen holds the slide show, a message pop-up and an email window, and the audience sees all of it, pop-ups too. Bottom, sharing one window or tab: only the slide show window is shared, and the audience sees only the slides.",
       "cap": "Share the window or tab, not the screen."
      },
      "With one screen, run the slide show **in a window** so you can still see the meeting:",
      {
       "table": [
        [
         "App",
         "Slide show in a window"
        ],
        [
         "Google Slides, PowerPoint for the web",
         "Present in the browser tab, and share that tab"
        ],
        [
         "PowerPoint (desktop)",
         "**Slide Show → Set Up Slide Show → Browsed by an individual (window)**"
        ],
        [
         "Keynote",
         "**Play → In Window**, then **Play** (older versions: **Play Slideshow in Window**)"
        ],
        [
         "LibreOffice Impress",
         "**Slide Show → Slide Show Settings**, then choose the option to show it **In a window** (the wording varies by version)"
        ]
       ]
      },
      {
       "warn": "Close or hide anything private before sharing: other tabs, desktop files, open documents. Even a window you share can show a list of recent files, or a message inside it."
      }
     ]
    },
    {
     "h": "Silence notifications and share sound",
     "body": [
      "Turn notifications off before you share. Use [[do-not-disturb|Do not disturb]]: a setting that silences notifications while you present. Messages still arrive; you see them afterward.",
      {
       "table": [
        [
         "Device",
         "Do not disturb"
        ],
        [
         "Windows 11",
         "**Settings → System → Notifications → Do not disturb**, or the bell in the corner of the taskbar"
        ],
        [
         "Mac",
         "**Control Center → Focus → Do Not Disturb**"
        ],
        [
         "Android, Chromebook",
         "Swipe down (Chromebook: click the clock) and tap **Do Not Disturb** in quick settings"
        ],
        [
         "iPhone, iPad",
         "**Control Center → Focus → Do Not Disturb**"
        ]
       ]
      },
      "**Sound from videos needs an extra step.** In Google Meet, presenting a Chrome tab shares that tab’s sound by default; for a window or your whole screen, you have to turn on system audio. Other meeting apps have a similar “share sound” option.",
      "**Check before you start.** Ask one person, “Can you see the first slide?” When you make a key point, look at the camera, not at your own face on the screen.",
      {
       "h": "Your turn 1 · needs a computer and a phone"
      },
      "Practice sharing with yourself, using your phone as the audience. On the computer, open your deck in Chrome and click **Slideshow**. In another tab, go to meet.google.com, click **New meeting → Start an instant meeting**, and copy the meeting link. Join the same meeting from the Google Meet app on your phone, and turn the phone’s microphone and sound off to avoid echo. On the computer, click **Share screen** (or **Present now**), choose to share a tab (**Chrome Tab** or **A tab**, depending on the version), and pick the tab with your slides.",
      "**Expected result:** your phone shows the slide, and only the slide: no other tabs, no email. Move to the next slide on the computer and watch the phone follow, a moment later. Then stop sharing and leave the meeting on both devices. If you have no Google account, any meeting app with a share button works the same way.",
      "**Phone only?** Read the steps and the expected result now, and do the sharing practice next time you’re at a computer, with your phone as the audience. On your phone now, turn on Do Not Disturb (see the table above), ask a friend to send you a message, and check that nothing pops up on the screen. Then turn it off again."
     ]
    },
    {
     "h": "Live captions and subtitles",
     "body": [
      "[[live-captions|Live captions]] turn speech into on-screen text as you talk. They help people who are deaf or hard of hearing, people listening in a second language, and anyone on a poor connection. Two of the four slides apps have them built in:",
      {
       "table": [
        [
         "App",
         "Live captions"
        ],
        [
         "PowerPoint",
         "**Slide Show → Subtitle Settings** sets your spoken language, the caption language (a different one gives a translation) and the microphone. **Always Use Subtitles** turns them on for every show. Press [[kbd:J]] to turn them on or off during a show. Microsoft lists more than 20 spoken languages (some still in preview). It needs a reliable internet connection, and your speech is sent to Microsoft."
        ],
        [
         "Google Slides",
         "While presenting, use **More options → Captions preferences → Toggle captions**, or press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:C]] ([[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:C]] on a Mac). Needs Chrome, Edge or Safari, a microphone and the internet. Google says captions aren’t stored and have no punctuation. Its help doesn’t list which spoken languages work, so test yours first."
        ],
        [
         "LibreOffice Impress and Keynote",
         "No built-in live captions. Use your meeting app’s captions, or your computer’s: on Windows 11, **Live captions** ([[kbd:Win]] + [[kbd:Ctrl]] + [[kbd:L]]); on Macs with Apple’s own chips (made since late 2020), **Live Captions** in **System Settings → Accessibility**, not in every language or region."
        ]
       ]
      },
      "Your computer’s and phone’s own captions appear on your own screen. They reach the audience only if that screen is shown or shared. In an online meeting, remind people that they can turn on the meeting app’s captions for themselves.",
      "Automatic captions make mistakes, especially with names, technical terms and accents. Put key names and terms on your slides so people can check spellings, and speak clearly into a decent microphone.",
      {
       "h": "Your turn 2"
      },
      "Try your phone’s own captions. On many Android phones, press a volume button and tap the captions icon under the volume bar, or open **Settings** and search for **Live Caption**. On an iPhone, search **Settings** for **Live Captions** (not on every model or in every language). Play any video with speech, or a voice message, and watch the captions. Turn them off afterward if you like.",
      "**Expected result:** words appear on screen as people speak. Note one word the captions got wrong; names are the usual problem.",
      {
       "h": "Your turn 3 · needs a computer"
      },
      "In your deck at slides.google.com, click **Slideshow** and press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:C]]. Allow the microphone if asked. Say one sentence with a person’s name and a technical term in it, such as “Priya will show the slide master”.",
      "**Expected result:** your words appear at the bottom of the slide, without punctuation. If a name comes out wrong, that is a good reason to show key names on the slide.",
      "**Phone only?** Use your phone’s voice typing instead. Open your notes app, tap the microphone on the keyboard, and say the same sentence. Check how it wrote the name and the technical term. Try the slides version next time you’re at a computer."
     ]
    }
   ],
   "try": [
    {
     "id": "t1u10-l4-x2",
     "type": "mcq",
     "q": "Oluwaseun presents online with one laptop and a second monitor. Presenter view is on his laptop; the slides fill the monitor. When the meeting app asks what to share, what should he choose?",
     "options": [
      {
       "t": "The monitor, or the slide show window, that shows only the slides",
       "ok": true,
       "why": "The online audience should see what people in a room would see on a projector. That’s the slide alone, without his notes."
      },
      {
       "t": "His laptop screen, so that the audience can see his notes too",
       "why": "His notes are only for him. If he shares presenter view, people see his prompts and the next slide, and the current slide gets smaller."
      },
      {
       "t": "His entire desktop across both screens",
       "why": "With the entire desktop shared, everyone sees his notifications and private windows too. The slide also becomes tiny."
      },
      {
       "t": "Nothing; he should send the file and talk over it",
       "why": "Everyone would click through the file at their own pace, so he couldn’t guide the talk."
      }
     ],
     "after": 0
    },
    {
     "id": "t1u10-l4-x6",
     "type": "order",
     "q": "Put Amara’s steps for presenting online in a sensible order.",
     "items": [
      {
       "t": "Close email and chat apps, and turn on Do not disturb",
       "why": "Amara should do this first, so that nothing pops up once she starts sharing."
      },
      {
       "t": "Open the deck and start the slide show in a window",
       "why": "The slide show has to be running before she can choose its window to share."
      },
      {
       "t": "Join the call and check her microphone and camera",
       "why": "She checks sound and picture before the talk starts, while the slides are already waiting."
      },
      {
       "t": "Share the slide show window (with sound on if she will play a video)",
       "why": "Amara shares only the slide show window, so the rest of her screen stays private."
      },
      {
       "t": "Ask one person whether they can see the first slide",
       "why": "One quick question tells her if she’s sharing the wrong window or if the picture is frozen, before the talk is under way."
      },
      {
       "t": "Present, with a colleague watching the chat for questions",
       "why": "A colleague reads the chat, so Amara can concentrate on her talk."
      }
     ],
     "after": 1
    },
    {
     "id": "t1u10-l4-x5",
     "type": "mcq",
     "q": "Fatima will present her Google Slides deck in a meeting room. One colleague is hard of hearing. Which plan helps most?",
     "options": [
      {
       "t": "Turn on Slides’ live captions and put key terms on slides",
       "ok": true,
       "why": "Live captions show Fatima’s words as she speaks, and written terms help when captions get names wrong. She should test the microphone first, because good sound makes captions more accurate. If Slides doesn’t support her spoken language, she can use the captions in the meeting app or on the computer."
      },
      {
       "t": "Speak louder and skip the captions",
       "why": "A louder voice may not be enough, and shouting is tiring for everyone. With captions, her colleague can read what she says."
      },
      {
       "t": "Turn on captions and rely on them completely without checking",
       "why": "Automatic captions make mistakes, especially with names and technical terms. They need a good microphone, and key terms on the slides help too."
      },
      {
       "t": "Email the slides afterward instead",
       "why": "It’s useful to send the slides later, but her colleague would still miss the talk itself as it happens."
      }
     ],
     "after": 2
    },
    {
     "id": "t1u10-l12-x1",
     "after": 2,
     "type": "mcq",
     "q": "Amara turns on Windows 11 Live captions on her laptop while she presents online. A colleague who is hard of hearing says he sees no captions. Why?",
     "options": [
      {
       "t": "Live captions appear on her own screen, and she is sharing only the slide window",
       "ok": true,
       "why": "Windows shows these captions on Amara’s own screen, outside the window she’s sharing. Her colleague can turn on the meeting app’s own captions, or she can use the captions in her slides app, which appear on the slide."
      },
      {
       "t": "Live captions only work in English",
       "why": "Language isn’t the problem, because the captions do work on her screen. They just aren’t part of what she’s sharing."
      },
      {
       "t": "Her colleague’s internet is too slow for captions",
       "why": "Her colleague can see the slides, so the connection is good enough. The captions were never part of what she shared."
      },
      {
       "t": "Live captions only start after the meeting ends",
       "why": "Live captions appear while people are speaking, so she doesn’t have to wait for the end. But only she can see them."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Get ready to present online: a window-only share, silence, and captions. Choose your app below.",
    "tasks": [
     {
      "t": "Run the slide show in a window and share only that (needs a computer)",
      "app": {
       "google": [
        "Open the deck in a browser tab and click **Slideshow**.",
        "In your meeting app, choose to share **a tab** (or a window) and pick the slides tab. In Google Meet, a shared Chrome tab includes its sound."
       ],
       "ms": [
        "Desktop PowerPoint: **Slide Show → Set Up Slide Show → Browsed by an individual (window)** → **OK**, then **From Beginning**.",
        "PowerPoint for the web: start the slide show in the browser tab and share that tab.",
        "In the meeting app, share only that window or tab."
       ],
       "libre": [
        "Choose **Slide Show → Slide Show Settings** and choose the option to show the presentation in a window (the wording varies by version), then press [[kbd:F5]].",
        "In the meeting app, share only that window."
       ],
       "apple": [
        "Choose **Play → In Window**, then click **Play** (older versions: **Play Slideshow in Window**).",
        "In the meeting app, share only that window."
       ]
      }
     },
     {
      "t": "Do a practice share and check it from another device (needs a computer and a phone)",
      "write": "What the other device showed · sound OK? · anything private visible? · what I’ll change",
      "how": [
       "Turn on Do not disturb. On Windows 11: **Settings → System → Notifications → Do not disturb**. On a Mac: **Control Center → Focus**. On iPhone or Android: Do Not Disturb in quick settings.",
       "Start a meeting on the computer and join it from your phone (or ask a friend to join). Mute the phone to avoid echo.",
       "Share only the slide show window or tab. On the phone, check that the slide is readable and nothing private shows. If your deck has a video, check its sound comes through.",
       "Stop sharing and note anything to fix."
      ]
     },
     {
      "t": "Try live captions (needs a computer)",
      "appNote": "LibreOffice Impress and Keynote don’t have built-in live captions. Try your computer’s instead. On Windows 11, press [[kbd:Win]] + [[kbd:Ctrl]] + [[kbd:L]] for **Live captions** (allow it to include microphone audio in its settings). On a Mac with Apple’s own chips, turn on **Live Captions** in **System Settings → Accessibility**. Or try the captions in your meeting app during the practice share.",
      "app": {
       "ms": [
        "Choose **Slide Show → Subtitle Settings** and set **Spoken Language**, **Subtitle Language** and your microphone. (In PowerPoint for the web, use the arrow next to **Slide Show → Always Use Subtitles**.)",
        "Start the slide show and press [[kbd:J]] (or use the subtitles button on the control bar) to turn subtitles on and off.",
        "Say a sentence with a name or technical term in it, and note what the captions got wrong."
       ],
       "google": [
        "Start presenting (**Slideshow**).",
        "At the bottom left, choose **More options → Captions preferences → Toggle captions**, or press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:C]] ([[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:C]] on a Mac). Allow microphone access if asked.",
        "Say a sentence with a name or technical term in it, and note what the captions got wrong."
       ]
      }
     }
    ],
    "proof": "A practice share that showed only the slides on another device, with notifications off, and one test of live captions with a note of what they got wrong."
   },
   "read": [
    {
     "book": "wss",
     "where": "Chapter 7, Section 7.3 “Preparing a Microsoft PowerPoint Collection for Presentation”: “Fully Virtual Meetings”"
    }
   ]
  },
  {
   "id": "t1u10-l5",
   "title": "Accessible decks: check before you share",
   "minutes": 85,
   "hook": {
    "q": "A screen reader user moves through your deck. What do they hear first on each slide?",
    "options": [
     "Whatever object was added to the slide first",
     "Always the biggest text",
     "Always the title, wherever it is",
     "The slide number only"
    ],
    "answer": 0,
    "reveal": "**Whatever was added first.** A screen reader follows the slide’s reading order, which usually matches the order objects were added, not where they appear. This lesson shows how to check a deck for the problems that shut people out: missing titles, a wrong reading order, missing alt text, and meaning carried by color alone."
   },
   "goals": [
    "Run your app’s accessibility checker, and check by hand what it can’t",
    "Give every slide a unique title and a sensible reading order",
    "Make sure color is never the only signal, and test your slides in grayscale"
   ],
   "learn": [
    {
     "h": "Who accessible slides are for",
     "body": [
      {
       "lead": "Your deck will meet more people than the ones in the room. Some will read it later on a phone. Some will use a screen reader. Some can’t tell red from green. Some will watch a recording without sound."
      },
      "Accessible slides work for all of them. You have already met most of the habits in this unit: titles in placeholders (Lesson 4), strong contrast (Lesson 5), alt text (Lesson 6) and captions (Lesson 8). This lesson adds the checks.",
      {
       "table": [
        [
         "Who",
         "What helps"
        ],
        [
         "People using screen readers",
         "Slide titles, alt text, a sensible reading order, link text that makes sense"
        ],
        [
         "People with low vision",
         "Large text, strong contrast, slides that work when zoomed"
        ],
        [
         "People with color vision deficiency",
         "Color plus a label, pattern or shape"
        ],
        [
         "People who are deaf or hard of hearing",
         "Captions on videos, live captions, key words on slides"
        ],
        [
         "Everyone, later, on a small screen",
         "A PDF or link that opens anywhere, with readable text"
        ]
       ]
      }
     ]
    },
    {
     "h": "Run the checker, then check what it can’t",
     "body": [
      "Some apps have an [[accessibility-checker|accessibility checker]] that scans the deck for common problems:",
      {
       "table": [
        [
         "App",
         "Built-in checker"
        ],
        [
         "PowerPoint",
         "Yes: **Review → Check Accessibility** opens the Accessibility pane, in desktop PowerPoint and PowerPoint for the web. Microsoft says it also runs in the background."
        ],
        [
         "LibreOffice Impress",
         "No full checker. Exporting a PDF with **Universal Accessibility (PDF/UA)** checked makes a more accessible PDF and, in some versions, warns about problems."
        ],
        [
         "Google Slides",
         "No built-in checker; check by hand (the list below)"
        ],
        [
         "Keynote",
         "No built-in checker; check by hand (the list below)"
        ]
       ]
      },
      "A checker finds what a computer can detect: a picture with no alt text, a slide with no title, a complicated table. It can’t judge meaning, and Microsoft says even its checker misses some contrast problems. So every deck needs a short human check:",
      {
       "list": [
        "Does every slide have a **unique title** that says what the slide is about?",
        "Does each piece of **alt text** describe what matters, correctly?",
        "Is any meaning carried **by color alone**?",
        "Is all text readable: **contrast** at least 4.5:1 (3:1 for large text), and big enough?",
        "Do **videos have captions**, and are they accurate?",
        "Does **link text** say where it goes (“the volunteer schedule”) rather than “click here”?",
        "Are **tables** simple, with a header row? Microsoft’s advice is to avoid tables where you can, and to avoid merged or split cells when you can’t."
       ]
      },
      {
       "h": "Your turn 1"
      },
      "Go through your Practice talk deck slide by slide with the seven human checks from the list in this section: titles, alt text, color alone, contrast and size, captions, link text and tables. In your notes app, write each problem you find and the slide number. Fix two of them now.",
      "**Expected result:** a short list such as “Slide 4: title only says ‘Chart’; slide 6: no alt text”, and two fixes done. Finding problems is the point; a first check almost always finds some."
     ]
    },
    {
     "h": "Titles and reading order",
     "body": [
      "Screen reader users often move through a deck by slide titles, the way sighted people skim headings. Microsoft recommends **a unique, descriptive title on every slide, even if it isn’t visible**. Sometimes a design needs a slide with no visible title, such as a full-screen photo. Then keep the title placeholder, but move it just off the edge of the slide. It still counts as the title, but nobody sees it.",
      "Within a slide, a screen reader reads objects in its [[reading-order|reading order]]. This is usually the order the objects were **added**, not where they appear. A caption added first is read before the title. Loose text boxes and pasted pictures make this worse.",
      {
       "fig": "<svg viewBox=\"0 0 340 386\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">In the order they were added</text><rect class=\"d-panel\" x=\"10\" y=\"28\" width=\"320\" height=\"140\" rx=\"6\" stroke-width=\"2\"/><rect class=\"d-lup\" x=\"24\" y=\"38\" width=\"292\" height=\"28\" rx=\"3\"/><text class=\"s\" x=\"170\" y=\"57\" text-anchor=\"middle\">Title</text><rect class=\"d-panel\" x=\"24\" y=\"74\" width=\"130\" height=\"50\" rx=\"3\" stroke-width=\"2\"/><text class=\"s\" x=\"96\" y=\"103\" text-anchor=\"middle\">Photo</text><rect class=\"d-gold\" x=\"166\" y=\"74\" width=\"150\" height=\"80\" rx=\"3\"/><text class=\"s\" x=\"248\" y=\"118\" text-anchor=\"middle\">Body text</text><rect class=\"d-sage\" x=\"24\" y=\"130\" width=\"130\" height=\"24\" rx=\"3\"/><text class=\"s\" x=\"96\" y=\"147\" text-anchor=\"middle\">Caption</text><circle class=\"d-rose\" cx=\"40\" cy=\"52\" r=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"40\" y=\"56\" text-anchor=\"middle\">4</text><circle class=\"d-rose\" cx=\"40\" cy=\"88\" r=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"40\" y=\"92\" text-anchor=\"middle\">1</text><circle class=\"d-rose\" cx=\"182\" cy=\"88\" r=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"182\" y=\"92\" text-anchor=\"middle\">3</text><circle class=\"d-rose\" cx=\"40\" cy=\"142\" r=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"40\" y=\"146\" text-anchor=\"middle\">2</text><text class=\"s\" x=\"170\" y=\"186\" text-anchor=\"middle\">Heard: photo, caption, body, title</text><text x=\"170\" y=\"208\" text-anchor=\"middle\">After fixing the reading order</text><rect class=\"d-panel\" x=\"10\" y=\"218\" width=\"320\" height=\"140\" rx=\"6\" stroke-width=\"2\"/><rect class=\"d-lup\" x=\"24\" y=\"228\" width=\"292\" height=\"28\" rx=\"3\"/><text class=\"s\" x=\"170\" y=\"247\" text-anchor=\"middle\">Title</text><rect class=\"d-panel\" x=\"24\" y=\"264\" width=\"130\" height=\"50\" rx=\"3\" stroke-width=\"2\"/><text class=\"s\" x=\"96\" y=\"293\" text-anchor=\"middle\">Photo</text><rect class=\"d-gold\" x=\"166\" y=\"264\" width=\"150\" height=\"80\" rx=\"3\"/><text class=\"s\" x=\"248\" y=\"308\" text-anchor=\"middle\">Body text</text><rect class=\"d-sage\" x=\"24\" y=\"320\" width=\"130\" height=\"24\" rx=\"3\"/><text class=\"s\" x=\"96\" y=\"337\" text-anchor=\"middle\">Caption</text><circle class=\"d-sage\" cx=\"40\" cy=\"242\" r=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"40\" y=\"246\" text-anchor=\"middle\">1</text><circle class=\"d-sage\" cx=\"182\" cy=\"278\" r=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"182\" y=\"282\" text-anchor=\"middle\">2</text><circle class=\"d-sage\" cx=\"40\" cy=\"278\" r=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"40\" y=\"282\" text-anchor=\"middle\">3</text><circle class=\"d-sage\" cx=\"40\" cy=\"332\" r=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"40\" y=\"336\" text-anchor=\"middle\">4</text><text class=\"s\" x=\"170\" y=\"376\" text-anchor=\"middle\">Heard: title, body, photo, caption</text></svg>",
       "alt": "The same slide twice, with a title across the top, a photo on the left, body text on the right and a caption under the photo. Numbers on each object show the order a screen reader reads them. Top, in the order they were added: 1 photo, 2 caption, 3 body text, 4 title, so a listener hears the title last. Bottom, after fixing the reading order: 1 title, 2 body text, 3 photo, 4 caption.",
       "cap": "The slide looks identical both times. Only the reading order changed, and only a listener would notice."
      },
      "In **desktop PowerPoint**, you can fix the order in the **Reading Order** pane: **Review → Check Accessibility**, then under **Warnings** choose **Check reading order**, and from a slide’s drop-down arrow choose **Verify object order**. (If **Check reading order** isn’t listed, click the arrow under **Check Accessibility** and choose **Reading Order Pane**.) Drag items, or use **Move Up** and **Move Down**. Clearing an item’s check box marks it as decorative, so it is skipped.",
      "PowerPoint for the web and the other apps have no reading order pane. There, the safest habit is to use layouts and placeholders, and to add objects in the order they should be read: title first, then the main content, then captions and notes.",
      {
       "tip": "Testing with a real screen reader is useful, but on a phone it changes how every gesture works, which can be hard to undo. Learn how to turn it off before you turn it on. On Windows 11, [[kbd:Win]] + [[kbd:Ctrl]] + [[kbd:Enter]] turns Narrator on and off."
      },
      {
       "h": "Your turn 2"
      },
      "Mei built a slide in this order: (1) the organization’s logo in a corner, (2) a chart, (3) the slide title, (4) a small text box with the data source. In your notes app, write: the order a screen reader will read them, and the order they should be read. Then read on."
     ]
    },
    {
     "h": "Answer to Your turn 2",
     "body": [
      "**Read now:** logo, chart, title, source, the order they were added.",
      "**Better:** title, chart, source. The logo is on every slide and adds nothing here, so mark it as decorative (or put it on the master, where it isn’t read on every slide).",
      "In desktop PowerPoint, Mei can drag the items in the Reading Order pane. In other apps, she can cut the chart and the source box and paste them back after the title, so they are added later."
     ]
    },
    {
     "h": "Color is never the only signal",
     "body": [
      "Color vision deficiency (often called color blindness) is common, especially among men. It most often makes reds and greens hard to tell apart. A chart where “on target” is green and “behind” is red, with no other difference, tells them nothing. Neither does a projector that makes colors look pale, or a black-and-white printout.",
      {
       "list": [
        "**Add a second signal**: a label (“behind”), a symbol (✓ ✗), a pattern, a position or bold text.",
        "**Label chart lines and bars directly**, instead of relying on a color legend.",
        "**Make links clear without color**: underline them, and use link text that says where it goes.",
        "**Test in grayscale.** Microsoft suggests a color filter. On Windows 11: **Settings → Accessibility → Color filters**, turn them on and choose **Grayscale**. On a Mac: **System Settings → Accessibility → Display → Color filters**. If something stops making sense, color was the only thing carrying the meaning."
       ]
      },
      {
       "h": "Your turn 3"
      },
      "Look at your deck in grayscale on your phone. On many Android phones, open **Settings** and search for **grayscale** (it is often under **Accessibility → Color correction**, or in **Digital Wellbeing** as part of bedtime mode). On an iPhone: **Settings → Accessibility → Display & Text Size → Color Filters → Grayscale**. Play your deck, then turn grayscale off again.",
      "**Expected result:** every slide still makes sense in gray. If a chart or a status depends on color, add a label or a symbol to it.",
      {
       "key": "Run the checker if your app has one, then do the human checks. Titles first, a sensible reading order, and never color alone."
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t1u10-l5-x1",
     "type": "sort",
     "q": "PowerPoint’s Accessibility Checker is running. Which of these problems can it find for you, and which must a person check?",
     "buckets": [
      "The checker can flag it",
      "A person must check"
     ],
     "items": [
      {
       "t": "A picture with no alt text at all",
       "b": 0,
       "why": "The checker looks for pictures without alt text, so it finds this one."
      },
      {
       "t": "A slide with no title",
       "b": 0,
       "why": "Screen reader users move from title to title, so the checker looks for slides that don’t have one."
      },
      {
       "t": "A table with merged cells",
       "b": 0,
       "why": "Microsoft says that the checker can find split, merged and nested cells."
      },
      {
       "t": "Alt text that describes the wrong part of the picture",
       "b": 1,
       "why": "The checker only sees that there’s alt text. It can’t know if the text is right."
      },
      {
       "t": "A chart where red and green are the only difference between two lines",
       "b": 1,
       "why": "The checker can’t know what the colors mean. Look at the slide in shades of gray to test it."
      },
      {
       "t": "Automatic captions that misspell people’s names",
       "b": 1,
       "why": "Only a person can hear if the captions are right."
      }
     ],
     "after": 1
    },
    {
     "id": "t1u10-l5-x6",
     "type": "mcq",
     "q": "A screen reader user says Mei’s slide is read as “photo, caption, body text, title”. What should she do?",
     "options": [
      {
       "t": "Change the reading order so the title is read first",
       "ok": true,
       "why": "Screen readers follow the reading order, which comes from the order the objects were added in. In PowerPoint, Mei can fix it in the Reading Order pane (in other apps, she can rebuild the slide with placeholders). The title is then read first, and the slide looks the same."
      },
      {
       "t": "Move the title to a different position on the slide",
       "why": "The place of the title on the slide doesn’t set the reading order. Moving it changes how the slide looks but not what people hear."
      },
      {
       "t": "Make the title bigger and bold",
       "why": "Bigger, bold text looks different, but the screen reader still reads everything in the same order."
      },
      {
       "t": "Delete the caption",
       "why": "Without the caption, some information is lost, and the title is still read after the photo."
      }
     ],
     "after": 3
    },
    {
     "id": "t1u10-l5-x7",
     "type": "mcq",
     "q": "Kenji’s chart shows “on track” projects in green and “late” projects in red, and nothing else. What is the best fix?",
     "options": [
      {
       "t": "Add a second signal, such as words or ✓ and ✗",
       "ok": true,
       "why": "With the words “on track” and “late”, or a ✓ and ✗, next to each bar, nobody has to rely on color. The chart stays clear for people with color vision deficiency, on washed-out projectors and in grayscale printouts."
      },
      {
       "t": "Use brighter red and green",
       "why": "Brighter colors don’t help people who can’t tell red from green. They’d still have only color to go by."
      },
      {
       "t": "Add a color legend in the corner of the chart",
       "why": "To use a legend, people still have to match the colors, and that’s the problem here."
      },
      {
       "t": "Swap red and green",
       "why": "If people can’t tell red from green, swapping them doesn’t help."
      }
     ],
     "after": 4
    },
    {
     "id": "t1u10-l5-x8",
     "type": "explain",
     "q": "A map slide shows bus routes: the express route is a red line and the local route is a green line, with no other labels. Explain why that is a problem and how to fix it.",
     "size": "2–3 sentences",
     "hint": "Who can’t tell red from green? What about a black-and-white printout?",
     "model": "Color vision deficiency is common, and it most often makes reds and greens hard to tell apart. Some people can’t tell which route is which. A projector that makes colors pale or a black-and-white printout loses the meaning too. Color should never be the only signal. Add a second one: label each line directly (“Express”, “Local”), make one line dashed, or add symbols. Then check the slide in grayscale.",
     "points": [
      "Says some people can’t tell red from green",
      "Mentions another case where color is lost, such as printing or projection",
      "Says color must not be the only signal",
      "Adds a second signal such as a direct label, a pattern or a symbol"
     ],
     "after": 4
    }
   ],
   "apply": {
    "intro": "Check your whole deck for accessibility. Choose your app below.",
    "tasks": [
     {
      "t": "Run an accessibility check and fix what it finds",
      "app": {
       "ms": [
        "Choose **Review → Check Accessibility** (desktop PowerPoint or PowerPoint for the web).",
        "Work through the **Errors** and **Warnings** in the pane. Select an item to jump to it; many have a suggested fix.",
        "Then do the human checks: titles that say what each slide is about, correct alt text, nothing shown by color alone, captions on videos."
       ],
       "google": [
        "Google Slides has no built-in checker, so check by hand, on a phone or a computer.",
        "Go to each slide: does it have its own title in the title placeholder?",
        "Check each picture’s alt text (phone: tap it → **⋮** → **Alt text**; computer: right-click → **Alt text**).",
        "Check contrast with a contrast checker, look for anything shown by color alone, and check that link text says where it goes."
       ],
       "libre": [
        "Impress has no full checker, so check by hand. (A PDF export with **Universal Accessibility (PDF/UA)** checked may also warn about some problems, depending on your version.)",
        "Go to each slide: does it have its own title in the title placeholder? Select each picture and check its alt text (**Format → Alt Text**, or **Description** in older versions).",
        "Then do the other human checks: nothing shown by color alone, captions on videos, link text that says where it goes."
       ],
       "apple": [
        "Keynote has no built-in checker, so check by hand.",
        "Go to each slide: does it have a title?",
        "Select each picture and check its **Description** on the **Image** tab of the **Format** sidebar.",
        "Check contrast with a contrast checker, look for anything shown by color alone, and check that link text says where it goes."
       ]
      }
     },
     {
      "t": "Fix the reading order on your busiest slide (needs a computer for desktop PowerPoint)",
      "how": [
       "Pick the slide with the most objects.",
       "Desktop PowerPoint: open the Reading Order pane and drag the title to the top. The path is **Review → Check Accessibility → Check reading order → Verify object order**.",
       "Other apps: cut the objects that should be read after the title, and paste them back in the right order. Or rebuild the slide from a layout with placeholders."
      ]
     }
    ],
    "proof": "A checked deck: the checker run (or the hand list completed), the problems you found written down and fixed, and one slide whose reading order starts with its title."
   },
   "read": [
    {
     "book": "wss",
     "where": "Chapter 7, Section 7.3 “Preparing a Microsoft PowerPoint Collection for Presentation”: “Accessibility and Languages”"
    }
   ]
  },
  {
   "id": "t1u10-l13",
   "title": "Sharing: links, PDFs, handouts and file size",
   "minutes": 85,
   "hook": {
    "q": "You email a deck that uses an unusual font, and the other person’s computer doesn’t have it. What usually happens?",
    "options": [
     "The app swaps in another font, and text can spill out of its boxes",
     "The deck refuses to open",
     "The font downloads itself automatically",
     "Every letter shows as an empty box"
    ],
    "answer": 0,
    "reveal": "**The app swaps in another font**, and text can overflow its boxes. Common fonts or a PDF, which keeps fonts fixed, avoid it. This lesson covers the choices you make when a deck leaves your hands: a link or a file, a PDF or a handout, what to remove first, and how to keep the file small."
   },
   "goals": [
    "Choose between sharing a link, the file, a PDF or a handout",
    "Share a view-only link and save a PDF from your slides app",
    "Check notes and comments before sharing, and keep the file small enough to send",
    "Keep one current version instead of many copies"
   ],
   "learn": [
    {
     "h": "Share a link or send a file?",
     "body": [
      {
       "lead": "When a deck leaves your hands, choose the form that fits how people will use it."
      },
      "Unit 2 covered cloud sharing and permissions ({{sharing-permissions}}). For decks, the choice looks like this:",
      {
       "table": [
        [
         "",
         "Share a link",
         "Send a file or PDF"
        ],
        [
         "Copies",
         "One live copy; everyone sees the latest",
         "A snapshot; copies multiply and become different"
        ],
        [
         "Control",
         "You choose view, comment or edit, and can remove access later",
         "Once sent, you can’t take it back or update it"
        ],
        [
         "Needs",
         "Internet, and sometimes an account",
         "Only an app or a PDF reader; works offline"
        ],
        [
         "Good for",
         "Working together, decks that will change",
         "A final version, people outside your organization, keeping a record"
        ]
       ]
      },
      {
       "fig": "<svg viewBox=\"0 0 340 250\"><defs><marker id=\"m10s1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><text x=\"170\" y=\"18\" text-anchor=\"middle\">A link: one live copy</text><rect class=\"d-lup\" x=\"120\" y=\"30\" width=\"100\" height=\"44\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"57\" text-anchor=\"middle\">The deck</text><path class=\"d-ink\" d=\"M70,104 L130,76\" stroke-width=\"2\" marker-end=\"url(#m10s1)\"/><path class=\"d-ink\" d=\"M170,104 L170,78\" stroke-width=\"2\" marker-end=\"url(#m10s1)\"/><path class=\"d-ink\" d=\"M270,104 L210,76\" stroke-width=\"2\" marker-end=\"url(#m10s1)\"/><text class=\"s\" x=\"60\" y=\"118\" text-anchor=\"middle\">Ana</text><text class=\"s\" x=\"170\" y=\"118\" text-anchor=\"middle\">Kenji</text><text class=\"s\" x=\"280\" y=\"118\" text-anchor=\"middle\">Mei</text><text x=\"170\" y=\"156\" text-anchor=\"middle\">Files: copies become different</text><rect class=\"d-gold\" x=\"10\" y=\"168\" width=\"96\" height=\"44\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"58\" y=\"195\" text-anchor=\"middle\">final.pptx</text><rect class=\"d-gold\" x=\"122\" y=\"168\" width=\"96\" height=\"44\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"195\" text-anchor=\"middle\">final2.pptx</text><rect class=\"d-rose\" x=\"234\" y=\"168\" width=\"96\" height=\"44\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"282\" y=\"195\" text-anchor=\"middle\">final-new.pptx</text><text class=\"s\" x=\"170\" y=\"238\" text-anchor=\"middle\">Which one is current?</text></svg>",
       "alt": "Top: a link. Ana, Kenji and Mei each have an arrow pointing to the same single deck, one live copy. Bottom: files. Three copies called final, final2 and final-new, with the question: which one is current?",
       "cap": "A link keeps one copy everyone shares. Attachments multiply."
      },
      "Google Slides, PowerPoint (saved in OneDrive) and Keynote (through iCloud) all share by link, and each lets you choose whether people can view or edit. LibreOffice has no sharing service of its own: save the file to any cloud storage and share it from there. Check the link setting: “anyone with the link” means anyone the link reaches.",
      {
       "tip": "A **view-only link** to the live deck, plus a **PDF** for people who prefer a file, covers almost everyone."
      }
     ]
    },
    {
     "h": "PDFs and handouts",
     "body": [
      "A **PDF** is the usual way to share a deck for reading. It opens on almost any device, the layout and fonts stay fixed, and it can’t be changed by accident. But animations, transitions, video and sound are lost, and how accessible it is depends on how it was made. Desktop PowerPoint’s PDF options include **Document structure tags for accessibility**, which keep the titles, reading order and alt text a screen reader needs. LibreOffice’s PDF export has a **Universal Accessibility (PDF/UA)** option.",
      "A [[handout]] is a version for people to keep or print: several slides per page, or each slide with its notes or lines for writing. The details you moved off your slides can go here.",
      {
       "table": [
        [
         "App",
         "PDF",
         "Handout"
        ],
        [
         "PowerPoint",
         "Windows: **File → Export → Create PDF/XPS Document**. Mac: **File → Export**, set **File Format** to **PDF**. Web: **File → Print**, or **Download as PDF** if your version offers it",
         "Windows: in the PDF **Options**, set **Publish what** to **Handouts**. Mac: **File → Print → Layout: Handouts**, then save as PDF"
        ],
        [
         "Google Slides",
         "**File → Download → PDF document**",
         "**File → Print settings and preview**, then **Handout** or **1 slide with notes**"
        ],
        [
         "LibreOffice Impress",
         "**File → Export as → Export as PDF**",
         "**File → Print**, **LibreOffice Impress** tab, set **Document** to **Handouts**"
        ],
        [
         "Keynote",
         "**File → Export To → PDF** (option to include presenter notes)",
         "**File → Print**, then choose **Handout**"
        ]
       ]
      },
      "Google Slides has one more option. Its **HTML view** shows the whole deck as one scrolling web page, which some screen reader users find easier. Press [[kbd:Ctrl]] + [[kbd:Alt]] + [[kbd:Shift]] + [[kbd:P]] on Windows and ChromeOS, or [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:Shift]] + [[kbd:P]] on a Mac.",
      {
       "warn": "Before sharing any version, look through the speaker notes, comments and any hidden slides. They are saved in the file, and notes also appear in PDFs and handouts if you choose a layout with notes. In desktop PowerPoint for Windows, **File → Info → Check for Issues → Inspect Document** finds and removes notes, comments and personal information."
      },
      {
       "h": "Your turn 1"
      },
      "Share your Practice talk deck as a view-only link. In the Google Slides app, open the deck and tap the **Share** button (a person with a **+**) or **⋮** → **Share & export** → **Share**. Find the link setting (it may say **Restricted**, under **General access** or **Manage access**), change it to **Anyone with the link**, and set the role to **Viewer**. Tap **Copy link**.",
      "**Expected result:** a link you could paste into a message. Anyone who opens it can see the deck, but can’t change it. Set it back to **Restricted** afterward if you don’t want to share it yet.",
      {
       "h": "Your turn 2"
      },
      "Save a PDF of your deck. In the phone app, tap **⋮** → **Share & export**, then **Save as** or **Send a copy**, and choose **PDF** (the names vary a little by version). Save it to your phone or to Google Drive. On a computer, choose **File → Download → PDF document**. Open the PDF.",
      "**Expected result:** one page per slide, with your fonts and pictures in place. Your speaker notes are not in it, and any transition is gone."
     ]
    },
    {
     "h": "Keep the file small",
     "body": [
      "Photos straight from a phone camera and embedded videos are what make decks huge. Big files are slow to open and to sync, and they are often too big to email: many email services stop attachments at about 20 to 25 MB.",
      {
       "list": [
        "**Shrink pictures.** Desktop PowerPoint: select a picture, then **Picture Format → Compress Pictures**. LibreOffice: right-click a picture → **Compress**, or for the whole deck **Tools → Minimize Presentation** (called **Presentation Minimizer** in some versions). Keynote: **File → Reduce File Size**.",
        "**Link large videos** instead of embedding them (Lesson 8), or trim them first.",
        "**Use common fonts.** If the other computer doesn’t have your font, the app swaps in another and text can spill out of its boxes. Desktop PowerPoint for Windows can store fonts in the file (**File → Options → Save → Embed fonts in the file**). A PDF keeps fonts fixed."
       ]
      },
      {
       "h": "Your turn 3"
      },
      "Find the size of the PDF you saved in Your turn 2. Open your phone’s **Files** app (or Google Drive), find the PDF, and look at its details. iPhone: touch and hold the file, then tap **Get Info**. Android: tap **⋮** next to the file, then **File info** or **Details**. Write down the size, and compare it with a 25 MB email limit.",
      "**Expected result:** a size in KB or MB. A short deck with a few photos is usually well under 25 MB. If yours is larger, the photos are the likely cause: shrink them and save the PDF again."
     ]
    },
    {
     "h": "One current version",
     "body": [
      "Attachments multiply into “final”, “final2” and “final-new”. One shared link with version history ({{version-history}}) avoids that: everyone opens the same deck, and older versions can still be restored. If you must send files, put the date in the file name, as Unit 2 suggests ({{file-naming}}), and say in the message which version is current.",
      {
       "key": "Share a view-only link to the live deck, add a PDF for people who need a file, and check the notes before either leaves your hands."
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t1u10-l5-x3",
     "type": "match",
     "q": "Match each goal with the best way to share the deck.",
     "pairs": [
      [
       "Three volunteers will keep editing the slides together this week",
       "A link with edit permission",
       "There’s only one copy, so everybody works on the newest version."
      ],
      [
       "The committee should be able to look but not change anything",
       "A view-only link",
       "With this link, the committee always sees the newest version but can’t change it."
      ],
      [
       "The final version must be archived exactly as presented",
       "A PDF",
       "In a PDF, the layout and the fonts stay the same, and nobody changes it by accident."
      ],
      [
       "People want to take notes on paper during the talk",
       "A printed handout with lines for notes",
       "A handout shows several slides on one page and leaves space to write."
      ]
     ],
     "after": 0
    },
    {
     "id": "t1u10-l13-x1",
     "after": 1,
     "type": "mcq",
     "q": "Kenji prints his deck as a PDF handout for a partner organization. They reply that they can read his private reminders. What went wrong?",
     "options": [
      {
       "t": "He chose a layout with notes, and his reminders were in the speaker notes",
       "ok": true,
       "why": "Some handout and PDF layouts include the speaker notes. Kenji should check his notes before he prints, or choose a layout without notes."
      },
      {
       "t": "PDFs always include everything the presenter typed",
       "why": "If you save only the slides as a PDF, the notes are left out. The layout Kenji chose added them."
      },
      {
       "t": "The partner used a special program to reveal hidden text",
       "why": "The partner didn’t need a special program, because the notes were printed right there in the handout."
      },
      {
       "t": "Speaker notes are shown to the audience on the big screen during every presentation",
       "why": "During a show, notes stay on the presenter’s screen. The problem is what Kenji put in the file he shared."
      }
     ]
    },
    {
     "id": "t1u10-l5-x4",
     "type": "spot",
     "q": "Hana is about to email her deck to a partner organization. Tap the problems she should fix first.",
     "ask": "fix first",
     "parts": [
      "Attached: ",
      {
       "t": "the 180 MB deck with two embedded videos",
       "flag": true,
       "why": "A 180 MB file is far over the limit of most email services. Hana can share a link to the deck, link the videos or compress them."
      },
      ". ",
      {
       "t": "Every slide has its own title",
       "flag": false,
       "why": "Slide titles help people who use a screen reader, and anyone who’s skimming the deck."
      },
      ". Speaker notes still say ",
      {
       "t": "“don’t mention the budget cut yet”",
       "flag": true,
       "why": "Speaker notes travel with the file. Hana should remove anything the partner shouldn’t see, or send a PDF without notes."
      },
      ". ",
      {
       "t": "Alt text written for every chart",
       "flag": false,
       "why": "Alt text tells people who use a screen reader what each chart shows."
      },
      ". The link on the last slide says ",
      {
       "t": "“click here”",
       "flag": true,
       "why": "A link should say where it goes, such as “the partnership agreement”. Then it makes sense even when it’s read on its own."
      },
      "."
     ],
     "after": 2
    },
    {
     "id": "t1u10-l13-x2",
     "after": 2,
     "type": "number",
     "q": "Mei’s deck has 15 photos straight from her phone, about 4 MB each, plus about 2 MB of everything else. Roughly how big is the file, in MB?",
     "answer": 62,
     "tol": 1,
     "unit": "MB",
     "why": "15 photos × 4 MB = 60 MB, and 60 + 2 = 62 MB. Most email services don’t allow files this big. With smaller photos, the file would be much smaller.",
     "wrongs": [
      {
       "v": 60,
       "tol": 0.5,
       "why": "You only counted the photos. Add the 2 MB for everything else."
      },
      {
       "v": 21,
       "tol": 1,
       "why": "You added 15 + 4 + 2. Every one of the 15 photos has 4 MB, so multiply: 15 × 4."
      },
      {
       "v": 6,
       "tol": 0.5,
       "why": "You only counted one photo (4 MB) and the rest (2 MB). There are 15 photos."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Get your deck ready to leave your hands. Choose your app below.",
    "tasks": [
     {
      "t": "Export a PDF and a handout",
      "app": {
       "ms": [
        "Windows: **File → Export → Create PDF/XPS Document → Create PDF/XPS**. Click **Options**, make sure **Document structure tags for accessibility** is checked, then **Publish**. For a handout, repeat with **Options → Publish what → Handouts**.",
        "Mac: **File → Export**, set **File Format** to **PDF**. For a handout: **File → Print**, set **Layout** to **Handouts**, then choose **PDF → Save as PDF**.",
        "PowerPoint for the web: **File → Print** makes a printable PDF you can save; some versions also have **Download as PDF**."
       ],
       "google": [
        "**Computer:** **File → Download → PDF document**. **Phone:** **⋮** → **Share & export** → **Save as** or **Send a copy** → **PDF**.",
        "For a handout (computer): **File → Print settings and preview**, choose **Handout** (or **1 slide with notes**), then **Print**, and choose **Save as PDF** as the printer."
       ],
       "libre": [
        "**File → Export as → Export as PDF**. On the **General** tab, check **Universal Accessibility (PDF/UA)**, then **Export**. If it lists any accessibility problems, fix them and export again.",
        "For a handout: **File → Print**, open the **LibreOffice Impress** tab, set **Document** to **Handouts** and choose the slides per page. Print to PDF if you want a file."
       ],
       "apple": [
        "**File → Export To → PDF**. Choose whether to include presenter notes, then **Save**.",
        "For a handout: **File → Print**, choose **Handout** and the number of slides per page. Use **PDF** in the print dialog to save it as a file."
       ]
      }
     },
     {
      "t": "Share a link with the right permission",
      "appNote": "LibreOffice Impress has no sharing service of its own. Save the file as .odp, or as .pptx if the other person uses PowerPoint, in a cloud storage service such as Google Drive, OneDrive or iCloud Drive. Then share it from there with view or edit permission.",
      "app": {
       "ms": [
        "Save the deck to OneDrive (PowerPoint for the web does this by itself).",
        "Click **Share**. Choose who the link works for, and whether they **can view** or **can edit**.",
        "Click **Copy link** and paste it where you need it."
       ],
       "google": [
        "Click or tap **Share**.",
        "Under **General access**, choose **Restricted** (only people you add) or **Anyone with the link**. Then set **Viewer**, **Commenter** or **Editor**.",
        "Click **Copy link**."
       ],
       "apple": [
        "Click the **Share** button in the toolbar (called **Collaborate** in some older versions). The deck must be saved in iCloud Drive to share a live link.",
        "Choose to share a live link rather than send a copy. Set who can open it (**Only invited people** or **Anyone with the link**) and the permission (**Can make changes** or **View only**).",
        "Send the invitation, or copy the link."
       ]
      }
     },
     {
      "t": "Check notes, comments and size before sending",
      "write": "Notes or comments I removed · file size before · file size after",
      "how": [
       "Read through every slide’s speaker notes and any comments. Remove anything not meant for the people you are sending to.",
       "Find the file size (for a Google Slides deck, check the size of the PDF you exported).",
       "If it is too big to email, shrink the pictures (see the list in this lesson) or link large videos, then check the size again."
      ]
     }
    ],
    "proof": "A PDF (and, on a computer, a handout) of your deck, a link shared with the right permission, notes checked, and the file size written down."
   },
   "read": [
    {
     "book": "wss",
     "where": "Chapter 7, Section 7.3 “Preparing a Microsoft PowerPoint Collection for Presentation”: “Printing a Presentation”"
    },
    {
     "book": "wss",
     "where": "Chapter 7, Section 7.4 “Preparing a Google Slides Collection for Presentation”"
    }
   ]
  }
 ],
 "checkpoint": [
  "t1u10-q02",
  "t1u10-q05",
  "t1u10-q51",
  "t1u10-q13",
  "t1u10-q14",
  "t1u10-q21",
  "t1u10-q61",
  "t1u10-q24",
  "t1u10-q67",
  "t1u10-q31",
  "t1u10-q38",
  "t1u10-q44"
 ],
 "cpBank": [
  {
   "id": "t1u10-cp01",
   "lesson": "t1u10-l1",
   "level": 1,
   "q": "A library worker will show colleagues how to check in returned books with a new scanner, step by step. Which kind of presentation is this?",
   "options": [
    {
     "t": "Persuasive",
     "why": "A persuasive talk tries to convince people to act or decide. Here, the scanner has already been chosen."
    },
    {
     "t": "Instructional",
     "ok": true,
     "why": "An instructional talk teaches people to do something, so it works well to go step by step and let them practice."
    },
    {
     "t": "Inspirational",
     "why": "An inspirational talk aims to motivate or move people. This one teaches a task."
    },
    {
     "t": "Informational",
     "why": "An informational talk shares facts so that people understand something. Here, the colleagues need to be able to do the task."
    }
   ]
  },
  {
   "id": "t1u10-cp02",
   "lesson": "t1u10-l8",
   "level": 1,
   "q": "On Nuno’s slide, a photo is in the top-left corner and its caption is in the bottom-right corner. Which design principle does this break?",
   "options": [
    {
     "t": "Repetition",
     "why": "Repetition means keeping titles, fonts and colors the same across slides. On Nuno’s slide, the problem is distance."
    },
    {
     "t": "Contrast",
     "why": "Contrast makes important things look different. On Nuno’s slide, the problem is that related things are far apart."
    },
    {
     "t": "Proximity",
     "ok": true,
     "why": "Proximity means putting related things close together, like a photo and its caption."
    },
    {
     "t": "White space",
     "why": "White space is useful empty space. On Nuno’s slide, the problem is that the caption is far from its photo."
    }
   ]
  },
  {
   "id": "t1u10-cp03",
   "lesson": "t1u10-l11",
   "level": 1,
   "q": "In the middle of her talk, Aiko wants the audience to stop looking at the slide and listen to a short story. Which key, in most presentation apps, blacks out the screen?",
   "options": [
    {
     "t": "B",
     "ok": true,
     "why": "Press B and the screen goes black, so people look at the speaker again. Press it once more and the slide comes back."
    },
    {
     "t": "J",
     "why": "In PowerPoint, J turns live subtitles on and off. The screen doesn’t go black."
    },
    {
     "t": "Enter",
     "why": "Enter takes you to the next slide, or to a certain slide if you type its number first. The screen doesn’t go black."
    },
    {
     "t": "Esc",
     "why": "Esc ends the slide show. Aiko only wants to pause on a black screen."
    }
   ]
  },
  {
   "id": "t1u10-cp04",
   "lesson": "t1u10-l1",
   "level": 2,
   "q": "Tunde will present a new shift system to nurses who used the old one for years. His draft has five slides explaining basic terms they already use daily. What should he do?",
   "options": [
    {
     "t": "Keep them all, because more slides show more effort",
     "why": "People remember a clear message, not the number of slides. Experts get bored when you repeat the basics."
    },
    {
     "t": "Move all five to the start so nobody gets lost",
     "why": "These nurses don’t need the basics, wherever Tunde puts them. It’s better to spend the time on what changes."
    },
    {
     "t": "Cut or shorten them, and focus on what changes for the nurses",
     "ok": true,
     "why": "Tunde should think about what the nurses already know and what they care about. They use the basic terms every day, so five slides about them would be boring."
    },
    {
     "t": "Turn them into a long handout for the nurses to read during the talk",
     "why": "It’s hard to read a handout and listen at the same time. And these nurses don’t need the basics at all."
    }
   ]
  },
  {
   "id": "t1u10-cp05",
   "lesson": "t1u10-l8",
   "level": 2,
   "q": "PowerPoint’s accessibility checker reports no problems. But in rehearsal, Leila’s white title over a photo of a bright sky is hard to read. Why did the checker miss it, and what helps?",
   "options": [
    {
     "t": "The checker can miss text over photos; put the title on a solid color band",
     "ok": true,
     "why": "A photo can be light in one place and dark in another, so the contrast changes behind the text. On a solid band of color (or a darkened photo), the contrast is steady and Leila can check it."
    },
    {
     "t": "The checker is always right, so the room’s lights are the only problem",
     "why": "Microsoft says that its checker misses some contrast problems, so a person needs to look at the slides too."
    },
    {
     "t": "Make the title smaller so less of it covers the sky",
     "why": "Smaller text is even harder to read. Leila’s problem is the contrast between the title and the sky."
    },
    {
     "t": "Add a spinning animation so the title stands out",
     "why": "A spinning title distracts people, and the contrast is still bad. The text needs a steady background."
    }
   ]
  },
  {
   "id": "t1u10-cp06",
   "lesson": "t1u10-l9",
   "level": 2,
   "q": "Bruno’s slide chart shows loaves sold on each day of the week. His point is that Sunday sells the most. How should he design the chart?",
   "options": [
    {
     "t": "Use a 3D pie chart in seven colors with a legend",
     "why": "A 3D effect distorts sizes, and it takes a long time to match seven colors to a legend. Bars make amounts easier to compare."
    },
    {
     "t": "Add a line for every product and every week of the year",
     "why": "A chart on a slide should make one point. With so many extra lines, people would have to puzzle it out."
    },
    {
     "t": "Keep heavy gridlines and two decimal places so that the chart looks precise",
     "why": "Extra lines and decimals make the point harder to see. Bruno should remove what the audience doesn’t need."
    },
    {
     "t": "Use a bar chart, label the Sunday bar, and state the point in the title",
     "ok": true,
     "why": "A simple bar chart can make one clear point. The headline says it, and a label on the Sunday bar shows it without relying on color alone."
    }
   ]
  },
  {
   "id": "t1u10-cp07",
   "lesson": "t1u10-l4",
   "level": 2,
   "q": "Before her talk, Rosa worries that everyone will see how nervous she is. What does research on the “illusion of transparency” suggest?",
   "options": [
    {
     "t": "Nerves are obvious to every audience, so she should apologize for them",
     "why": "The research found the opposite. We think our nerves are more visible than they are."
    },
    {
     "t": "Her nerves show much less than she thinks, and knowing it helps",
     "ok": true,
     "why": "We think our nerves are more visible than they are. In the study, speakers who were told this felt calmer, and observers rated their speeches better."
    },
    {
     "t": "She should skip rehearsal so she feels more relaxed",
     "why": "It does help to rehearse aloud. People who skip it usually get more nervous."
    },
    {
     "t": "She should memorize every word so nothing can go wrong",
     "why": "If Rosa learns a script word for word, any slip can throw her off. Prompts and a well-practiced opening work better."
    }
   ]
  },
  {
   "id": "t1u10-cp08",
   "lesson": "t1u10-l2",
   "level": 2,
   "q": "Halfway through building a 30-slide deck in 16:9, Leah learns the venue screen is 4:3. She changes the slide size. What should she expect?",
   "options": [
    {
     "t": "Only the slide she is on will change",
     "why": "When you change the aspect ratio, every slide changes at once."
    },
    {
     "t": "Nothing changes, because the app adjusts every slide perfectly",
     "why": "The app has to stretch, shrink or crop the slides. Some content can end up smaller or run off the slide."
    },
    {
     "t": "Every slide changes at once, so she must check each one afterward",
     "ok": true,
     "why": "PowerPoint asks whether to Maximize (content may run off the slide) or Ensure Fit (content shrinks). Leah should check every slide, whichever one she picks."
    },
    {
     "t": "The slides will refuse to display on the 4:3 screen",
     "why": "Slides still show when the shapes don’t match. On a 4:3 screen, a 16:9 deck just gets empty bands."
    }
   ]
  },
  {
   "id": "t1u10-cp09",
   "lesson": "t1u10-l5",
   "level": 3,
   "q": "Omar’s opening slide shows the talk’s name as an image of hand-drawn lettering, with no title placeholder. The accessibility checker warns that the slide has no title. What is the best fix?",
   "options": [
    {
     "t": "Ignore the warning, because the lettering already shows the talk’s name clearly",
     "why": "People who use a screen reader move through a deck by its slide titles. Words inside a picture don’t count as a title, so for them this slide has no name."
    },
    {
     "t": "Type the name in a new text box placed on top of the lettering",
     "why": "Apps don’t treat a loose text box as the slide’s title, and this one would also cover the lettering."
    },
    {
     "t": "Put the talk’s name into the image’s alt text instead of a title",
     "why": "Alt text describes the image. The slide still needs a title of its own, so that people can find their way through the deck."
    },
    {
     "t": "Add a title placeholder with the name, moved just off the slide’s edge",
     "ok": true,
     "why": "Screen readers and navigation still find the title there. The audience doesn’t see it, so the lettering stays as Omar designed it."
    }
   ]
  },
  {
   "id": "t1u10-cp10",
   "lesson": "t1u10-l3",
   "level": 3,
   "q": "Ewa’s 10-minute talk asks parents to use a new school pick-up zone. To keep it lively, she adds a funny animal photo and a spinning transition to every slide. What is the best advice?",
   "options": [
    {
     "t": "Keep them; more pictures always help people remember",
     "why": "Pictures that have nothing to do with the topic are called seductive details. They can pull people’s attention away from the main point."
    },
    {
     "t": "Swap them for visuals that do a job, such as a map of the zone",
     "ok": true,
     "why": "A map shows parents where the zone is, which is hard to do in words. Movement only helps when it means something, so one subtle transition is plenty."
    },
    {
     "t": "Keep the photos but make the transitions faster",
     "why": "A faster spin still draws people’s eyes to the effect, and the animal photos still don’t support Ewa’s message."
    },
    {
     "t": "Remove all the visuals and use only full paragraphs of text instead",
     "why": "When slides are full of text, people read instead of listening. Visuals that fit the topic help them."
    }
   ]
  },
  {
   "id": "t1u10-cp11",
   "lesson": "t1u10-l12",
   "level": 3,
   "q": "During Mirela’s online talk, a private chat message pops up on screen, and everyone sees it. She had shared her entire screen. What would have prevented this?",
   "options": [
    {
     "t": "Sharing the presenter view instead of the slides",
     "why": "If Mirela shared presenter view, everyone would see her notes. Messages could still pop up, too."
    },
    {
     "t": "Turning up the meeting volume",
     "why": "The meeting volume has nothing to do with what people see on the shared screen."
    },
    {
     "t": "Sharing one window, with notifications turned off",
     "ok": true,
     "why": "If Mirela shares only the slide show window, people see less of her screen. If she also turns on Do not disturb (or a Focus) and closes her chat apps, no messages pop up."
    },
    {
     "t": "Presenting faster so there is less time for messages to arrive",
     "why": "Messages can arrive however fast she talks. She needs to change what she shares and turn notifications off."
    }
   ]
  },
  {
   "id": "t1u10-cp12",
   "lesson": "t1u10-l13",
   "level": 3,
   "q": "Joel’s deck will keep changing over the next month. Twenty colleagues need the latest version, and two partners outside his organization can’t open his shared files. How should he share it?",
   "options": [
    {
     "t": "Email the deck file to everyone each time it changes",
     "why": "Soon there would be many copies, and they wouldn’t all match. Big decks can also bounce because of email limits."
    },
    {
     "t": "Share an edit link with “anyone with the link” for all of them",
     "why": "Anyone who has the link could change the deck. If colleagues only need to read it, Joel should give them view access."
    },
    {
     "t": "Print handouts once and post them",
     "why": "Printed copies are out of date as soon as Joel changes the deck."
    },
    {
     "t": "Give colleagues a view-only link and the partners a PDF",
     "ok": true,
     "why": "With a live link, there’s only one copy, and it’s always the latest. The partners can’t open his shared file, so a PDF works for them."
    }
   ]
  }
 ],
 "codex": [
  {
   "id": "presentation-planning",
   "title": "Planning a presentation",
   "aka": [
    "audience analysis",
    "main message",
    "storyboard",
    "presentation structure"
   ],
   "tags": [
    "presentations",
    "planning"
   ],
   "summary": "Decide who is listening, what should change, and the one message, then storyboard the talk on paper before building slides.",
   "levels": {
    "starter": [
     "A presentation is a person talking to an audience, with slides as a visual aid. The slides help; the speaker explains. So the planning starts with the talk, not the app.",
     {
      "ol": [
       "**Audience:** who are they, what do they know, what do they care about?",
       "**Purpose:** what should they do or think afterward?",
       "**Main message:** one sentence that makes a claim, such as “Six more volunteers would keep the garden open on Saturdays”.",
       "**Structure:** an opening that gets attention, three to five key points, and a close that repeats the message and says what to do next.",
       "**Storyboard:** one box per slide on paper, each with a headline, a sketch and what you’ll say."
      ]
     },
     "Then check the time: subtract time for questions, and plan roughly one slide per minute of talking as a starting point.",
     {
      "key": "If the headlines of your storyboard tell the story on their own, the plan works."
     }
    ],
    "builder": [
     "The OpenStax *Workplace Software and Skills* textbook defines a presentation’s purpose from the audience’s side: it is the action you want them to take. It names four broad kinds, which shape tone and design:",
     {
      "table": [
       [
        "Kind",
        "Aim"
       ],
       [
        "Informational",
        "Understanding of facts"
       ],
       [
        "Instructional",
        "A skill people can use"
       ],
       [
        "Persuasive",
        "A decision or action"
       ],
       [
        "Inspirational",
        "Motivation"
       ]
      ]
     },
     "A **main message** differs from a topic. “The bakery’s Sunday trial” is a topic; “Opening on Sundays would pay for itself within a year” is a message the audience can accept, question or act on.",
     "Common structures: problem → cause → solution → next step (persuasion); step by step (instruction); past → present → future (updates); option A vs option B → recommendation (decisions).",
     "The textbook suggests a hook (a story, question or compelling statistic) to open, and a close that reinforces three to five key points, often with a call to action. A **storyboard** turns that plan into boxes you can rearrange; the textbook describes it as dividing a story into impactful moments.",
     "Timing: the textbook suggests about a minute per slide, and fifteen to twenty seconds for picture-only slides. Treat it as a rough guide and rehearse aloud to find the real number.",
     "**Audience questions worth writing down:** who they are, how many, how they will attend (in the room, online or both), what they already know, what they worry about and what they are likely to ask. The answers decide your vocabulary, your examples and how much background to give."
    ],
    "pro": [
     "Experienced presenters often write the storyboard as **headline sentences**: each slide’s title is a full claim (“Sunday sales doubled in the trial”), and the body is the evidence for it, often a single visual. This is sometimes called the assertion-evidence approach. A useful test is to read only the headlines: they should form a coherent summary of the talk.",
     {
      "list": [
       "**Know what to leave out.** Detail that doesn’t serve the purpose goes to a handout, an appendix or a backup slide for questions.",
       "**Plan for the format.** Online audiences have more distractions and smaller screens; hybrid talks need someone watching the chat and a plan for remote questions.",
       "**Separate reading decks from talk decks.** A deck that must stand alone (sent around, no speaker) needs full sentences. It is really a document in slide form, and a document or PDF is often the better format.",
       "**Plan your time starting from the end.** Fix the questions slot and closing first, then fit the content into what remains. When cutting, remove whole points rather than speeding up."
      ]
     },
     "Check every claim in the message and key points. A talk spreads a false number to a whole room at once, and the audience can’t see your sources unless you show them.",
     "Short talks need the most discipline. In a three-minute update there is no time to go off the subject, so the main message, one or two points and the call to action are all there is room for."
    ]
   },
   "related": [
    "slide-design",
    "presenting-skills",
    "slide-visuals",
    "lateral-reading"
   ],
   "read": [
    {
     "book": "wss",
     "where": "Chapter 6, Section 6.1 “Presentation and Design Essentials”"
    },
    {
     "book": "wss",
     "where": "Chapter 7, Section 7.1 “Effective Presentation Skills”"
    }
   ],
   "sources": [
    {
     "t": "OpenStax: Workplace Software and Skills, 7.1 Effective Presentation Skills",
     "url": "https://openstax.org/books/workplace-software-skills/pages/7-1-effective-presentation-skills"
    },
    {
     "t": "Workplace Software and Skills (LibreTexts mirror): 6.1 Presentation and Design Essentials",
     "url": "https://workforce.libretexts.org/Bookshelves/Information_Technology/Computer_Applications/Workplace_Software_and_Skills_(OpenStax)/06%3A_Preparing_Presentations/6.01%3A_Presentation_and_Design_Essentials"
    }
   ],
   "checked": "2026-11"
  },
  {
   "id": "slide-design",
   "title": "Slide design basics",
   "aka": [
    "contrast",
    "font size",
    "white space",
    "text-heavy slides",
    "design principles"
   ],
   "tags": [
    "presentations",
    "design",
    "accessibility"
   ],
   "summary": "Readable slides come from strong contrast, large plain text, alignment, white space and consistency, with detail moved off the slide.",
   "levels": {
    "starter": [
     "Good slide design is mostly about being easy to read and easy to follow:",
     {
      "list": [
       "**Contrast:** dark text on a light background, or the reverse. Light gray on white is hard to read, especially on a projector.",
       "**Size:** text big enough for the back of the room. Microsoft suggests 18 point or larger.",
       "**Plain fonts:** familiar sans serif fonts such as Arial or Calibri, no long runs of capitals.",
       "**Alignment and space:** line things up and leave empty space around them.",
       "**Consistency:** titles in the same place, the same fonts and colors on every slide."
      ]
     },
     "Keep words to headlines, labels and key numbers. If a slide is full of sentences, people read instead of listening. Put the detail in your notes or a handout.",
     {
      "tip": "Test from a distance: stand at the back of the room, or look at a slide on a phone at arm’s length."
     }
    ],
    "builder": [
     "**Contrast can be measured.** WCAG 2.2 success criterion 1.4.3 (level AA) requires a contrast ratio of at least **4.5:1** for normal text and **3:1** for large text, defined as at least 18 point or 14 point bold. WCAG also asks for 3:1 for meaningful graphics such as chart lines and icons. Ratios run from 1:1 to 21:1, aren’t rounded (4.499:1 fails), and are checked with a tool such as a contrast checker.",
     "**Microsoft’s accessibility guidance for PowerPoint** adds: use 18 pt or larger, sans serif fonts and enough white space; avoid all capitals and excessive italics or underlining; don’t rely on color alone; start from a predesigned theme. It warns that its checker misses some contrast problems, such as text in transparent boxes over a background.",
     "**Design principles** from the textbook: proximity (group related items), alignment, repetition (consistent styling), contrast (make important things different) and white space. Google’s accessibility help adds that justified text is harder to read than left-aligned.",
     "**Text-heavy slides** split attention: the audience reads ahead and stops listening. Microsoft’s Speaker Coach flags presenters who read slide text aloud.",
     "**Consistency** comes from the theme: use its fonts and color slots rather than formatting each slide by hand (see {{slide-layouts-masters}}). One or two font families and a small palette are plenty for most decks."
    ],
    "pro": [
     "**Projectors and rooms.** WCAG thresholds were written for screens viewed up close. Projectors in lit rooms reduce effective contrast, so treat 4.5:1 as the lowest you should accept, and aim well above it. Avoid mid-tone backgrounds and text over busy photos; use a solid band behind text, or darken the image, and check the worst spot.",
     "**Type size is relative.** Point sizes refer to the slide’s own dimensions, which are projected at whatever size the screen is. What matters is the size relative to the slide and the viewing distance. Online viewers may be on phones, which argues for fewer, larger words.",
     {
      "list": [
       "**Rules of thumb are tips, not standards.** “6×6” (six bullets of six words) and “10/20/30” (10 slides, 20 minutes, 30-point text) are popular heuristics. Real standards, such as WCAG’s contrast ratios, are about whether people can perceive the content.",
       "**Evidence on redundancy.** Richard Mayer’s research on multimedia learning found that people generally learned better from narration with relevant graphics than from narration, graphics and the same words on screen. Short labels and key terms still help, especially for people listening in a second language or with hearing loss.",
       "**Headline sentences.** Writing each slide title as the slide’s claim makes the deck skimmable and helps screen reader users, who move from slide to slide by titles."
      ]
     }
    ]
   },
   "related": [
    "slide-layouts-masters",
    "accessible-slides",
    "slide-visuals",
    "presentation-planning"
   ],
   "read": [
    {
     "book": "wss",
     "where": "Chapter 6, Section 6.3 “Formatting Microsoft PowerPoint Slides: Layout and Design Principles”"
    }
   ],
   "sources": [
    {
     "t": "Microsoft Support: Make your PowerPoint presentations accessible to people with disabilities",
     "url": "https://support.microsoft.com/en-us/office/make-your-powerpoint-presentations-accessible-to-people-with-disabilities-6f7772b2-2f33-4bd2-8ca7-dae3b2b3ef25"
    },
    {
     "t": "W3C WAI: Understanding Success Criterion 1.4.3 Contrast (Minimum), WCAG 2.2",
     "url": "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"
    },
    {
     "t": "Workplace Software and Skills (LibreTexts mirror): 6.3 Formatting PowerPoint Slides: Layout and Design Principles",
     "url": "https://workforce.libretexts.org/Bookshelves/Information_Technology/Computer_Applications/Workplace_Software_and_Skills_(OpenStax)/06%3A_Preparing_Presentations/6.03%3A_Formatting_Microsoft_PowerPoint_Slides-_Layout_and_Design_Principles"
    }
   ],
   "checked": "2026-11"
  },
  {
   "id": "slide-layouts-masters",
   "title": "Themes, layouts and the slide master",
   "aka": [
    "slide master",
    "master slide",
    "theme builder",
    "placeholders",
    "slide layouts"
   ],
   "tags": [
    "presentations",
    "apps"
   ],
   "summary": "A theme and its master hold the deck’s design; layouts arrange placeholders; slides fill them. Change the master once to change every slide.",
   "levels": {
    "starter": [
     "Presentation apps keep the design in one place so you don’t repeat it on every slide, like letterhead paper that already has the logo printed on it.",
     {
      "list": [
       "A **theme** is a set of colors, fonts, background and layouts.",
       "The **slide master** holds the theme’s settings. Change the font or logo there and every slide updates.",
       "A **layout** is one arrangement of boxes: a title slide, title and content, two columns.",
       "A **placeholder** is one of those boxes, such as “Click to add title”."
      ]
     },
     "Type into placeholders instead of drawing your own text boxes. Placeholder text follows the design when you change theme, becomes the slide’s real title, and is read in a sensible order by screen readers.",
     {
      "tip": "If a layout doesn’t suit you, fix the layout once in the master rather than adjusting every slide."
     }
    ],
    "builder": [
     {
      "table": [
       [
        "App",
        "Theme",
        "Master and layouts"
       ],
       [
        "PowerPoint",
        "**Design** tab (themes and **Variants**)",
        "**View → Slide Master** in the desktop apps. Microsoft says PowerPoint for the web can’t view the slide master; open the file in the desktop app."
       ],
       [
        "Google Slides",
        "**Slide → Change theme**",
        "**Slide → Edit theme** opens the theme builder; the theme is at the top, layouts below"
       ],
       [
        "LibreOffice Impress",
        "**Master Slides** panel in the sidebar",
        "**View → Master Slide**; apply layouts with **Slide → Layout**"
       ],
       [
        "Keynote",
        "**File → Change Theme**",
        "**View → Edit Slide Layouts**"
       ]
      ]
     },
     "Changing a slide’s layout: **Home → Layout** (PowerPoint), **Layout** button (Google Slides), **Slide → Layout** (Impress), **Slide Layout** in the Format sidebar (Keynote). In PowerPoint, **Home → Reset** returns a slide’s placeholders to the layout’s positions and formatting.",
     "Placeholders vs text boxes: a placeholder belongs to the layout, so it moves and restyles when the layout or theme changes, appears in outline view, and the title placeholder is the slide title used by navigation and screen readers. A text box you draw is independent and keeps its own position and formatting.",
     "**Why it matters for accessibility:** the title placeholder is what screen readers announce as the slide’s title, and what PowerPoint’s accessibility checker looks for. Loose text boxes are read in the order they were created, which may not match the layout (see {{accessible-slides}}).",
     "**Getting placeholders back:** if they have been deleted, choosing the layout again from the layout menu restores them in most apps; PowerPoint also has **Home → Reset**."
    ],
    "pro": [
     {
      "list": [
       "**Hidden titles.** Microsoft suggests keeping a title on every slide even when the design shows none: position the title placeholder off the slide, or do it in the master for a whole layout.",
       "**One master or several.** Most decks need one master with a handful of layouts. Multiple masters (or imported slides that bring their own) cause inconsistent fonts and colors; check the master view after pasting slides from another deck.",
       "**Theme fonts and colors.** Use the theme’s font and color slots rather than picking colors by hand. Then a theme change updates everything, including charts and tables that use theme colors.",
       "**Templates.** An organization’s template is usually a theme plus master plus layouts, saved for reuse (.potx in PowerPoint, .otp in LibreOffice, a custom theme in Keynote or a copied deck in Google Slides).",
       "**Cross-app files.** Google Slides, Impress and Keynote can open .pptx files, but masters and effects don’t always convert perfectly. Open and check every layout before presenting from a converted file."
      ]
     },
     "Google’s help describes a theme as a preset group of colors, fonts, background and layouts, and a layout as the way text and images are arranged on a slide. The LibreOffice Impress Guide lists the master views (including masters for notes and handouts) under the View menu."
    ]
   },
   "related": [
    "slide-design",
    "accessible-slides",
    "sharing-presentations"
   ],
   "read": [
    {
     "book": "wss",
     "where": "Chapter 6, Section 6.2 “Designing a Presentation in Microsoft PowerPoint” and Section 6.5 “Designing a Presentation in Google Slides”"
    }
   ],
   "sources": [
    {
     "t": "Microsoft Support: Where’s the slide master? (PowerPoint for the web)",
     "url": "https://support.microsoft.com/en-gb/office/where-s-the-slide-master-8aacfdfa-a4a1-4aa8-9d0a-718f7bd187e1"
    },
    {
     "t": "Google Docs Editors Help: Change the theme, background or layout in Google Slides",
     "url": "https://support.google.com/docs/answer/1705254?hl=en&co=GENIE.Platform%3DDesktop"
    },
    {
     "t": "LibreOffice Impress Guide 26.2: Introducing Impress",
     "url": "https://books.libreoffice.org/en/IG262/IG26201-IntroducingImpress.html"
    }
   ],
   "checked": "2026-11"
  },
  {
   "id": "slide-visuals",
   "title": "Pictures, charts and media on slides",
   "aka": [
    "images",
    "charts",
    "video",
    "alt text on slides",
    "presentation myths"
   ],
   "tags": [
    "presentations",
    "design",
    "copyright"
   ],
   "summary": "Use visuals that explain, with permission; make each chart show one point; caption video; and don’t repeat invented statistics about memory.",
   "levels": {
    "starter": [
     "A visual should show something words can’t: what a thing looks like, how numbers compare, how steps connect. Ask: what would the audience lose without it?",
     {
      "list": [
       "**Permission:** use your own pictures, openly licensed ones (such as Creative Commons) with credit, or your app’s stock library within its terms. An image search is not a license.",
       "**Charts:** one point per chart, with the point as the headline and the key bar highlighted.",
       "**Video:** test it on the presenting computer, keep it short, and caption it.",
       "**Alt text:** a short description of what matters, for people using screen readers."
      ]
     },
     {
      "warn": "Claims like “people remember 10% of what they read” have no research behind them. Leave out any statistic you can’t trace to a real source."
     },
     "Credit every picture that isn’t yours with its title, author, source and license."
    ],
    "builder": [
     "**Images.** Google’s help for Slides says stock media may be used for personal, educational or commercial purposes in its apps (not resold or used in logos), but that for web images Google “has no way of knowing whether your use is permitted”: check the license on the source page. Credit with title, author, source and license.",
     "**Charts on slides:** decide the point; choose the simplest chart (bars to compare, lines for change over time); remove clutter; highlight and label directly; write the point as the headline. Avoid 3D, start bar axes at zero, and don’t hide awkward data.",
     "**Video and audio.** Embedded media is stored in the file (big files); linked files break if moved; online video needs internet. Microsoft’s PowerPoint for Windows and Mac can attach caption files (WebVTT or SRT) via the Accessibility tab’s **Insert Captions**; **Compress Media** removes them.",
     "**Alt text.** Microsoft advises a sentence or two, no “image of…”, checking auto-generated descriptions, and marking decoration as decorative. For charts, give the finding and key numbers.",
     "**Motion.** Use transitions and animations only when movement explains. Avoid anything flashing more than three times a second (WCAG’s seizure guideline).",
     "**Diagrams and icons:** a few boxes and arrows (SmartArt in PowerPoint, **Insert → Diagram** in Google Slides, shapes and connectors anywhere) often beat a paragraph. Use one icon style throughout, and label icons, because an icon alone can be misread."
    ],
    "pro": [
     "**Myths to recognize.** The “learning pyramid” percentages (10% of what we read, 20% of what we hear…) are often credited to Edgar Dale’s 1946 Cone of Experience, which contained no numbers; Subramony, Molenda, Betrus and Thalheimer (2014) traced the figures and found no research basis. “Images are processed 60,000 times faster than text” has no known study behind it. A 2008 review by Pashler and colleagues found little evidence that matching teaching to a learner’s preferred “learning style” improves learning.",
     "**What evidence supports.** Words plus relevant pictures generally aid understanding more than words alone (Mayer’s multimedia principle), while interesting but irrelevant “seductive details” can reduce learning. The practical rule is the same either way: relevant visuals, little decoration.",
     {
      "list": [
       "**Linked charts.** Google Slides charts inserted from Sheets stay linked and show an Update button; PowerPoint can paste Excel charts linked or embedded. Linked charts update, but break or reveal more data than you meant if the source is shared or moved.",
       "**People in photos.** Copyright isn’t the only permission: identifiable people, and especially children, should consent to appearing in a deck that will be shared.",
       "**AI images.** Label them, and never present a generated image as evidence of a real event."
      ]
     },
     "**Backups.** For every clip, keep a still image and a one-sentence description ready in case playback fails on the day, and test playback on the presenting computer with the sound on."
    ]
   },
   "related": [
    "copyright-basics",
    "creative-commons",
    "attribution-tasl",
    "misleading-numbers",
    "accessible-slides",
    "ai-generated-content"
   ],
   "read": [
    {
     "book": "wss",
     "where": "Chapter 6, Section 6.4 “Adding Visuals and Features to Microsoft PowerPoint Slides” and Section 6.7 “Adding Visuals and Features to Google Slides”"
    }
   ],
   "sources": [
    {
     "t": "Google Docs Editors Help: Add stock media & web images in Google Slides & Vids",
     "url": "https://support.google.com/docs/answer/15001094?hl=en"
    },
    {
     "t": "Microsoft Support: Add captions and subtitles to your presentation",
     "url": "https://support.microsoft.com/en-us/accessibility/powerpoint/add-captions-and-subtitles-to-your-presentation"
    },
    {
     "t": "Microsoft Support: Make your PowerPoint presentations accessible to people with disabilities",
     "url": "https://support.microsoft.com/en-us/office/make-your-powerpoint-presentations-accessible-to-people-with-disabilities-6f7772b2-2f33-4bd2-8ca7-dae3b2b3ef25"
    }
   ],
   "checked": "2026-11"
  },
  {
   "id": "presenter-view",
   "title": "Speaker notes and presenter view",
   "aka": [
    "presenter console",
    "presenter display",
    "speaker notes",
    "presenter notes"
   ],
   "tags": [
    "presentations",
    "apps"
   ],
   "summary": "Speaker notes hold your prompts; presenter view shows them, the next slide and a timer on your screen while the audience sees only the slide.",
   "levels": {
    "starter": [
     "**Speaker notes** are text attached to each slide that only you see while presenting: the point of the slide, an example, a number, the link to the next slide. Write prompts rather than a full script, so you talk rather than read.",
     "**Presenter view** is a control screen for you. With a laptop and a projector, the projector shows the slide and your laptop shows the current slide, the next slide, your notes and a timer.",
     {
      "list": [
       "PowerPoint: **Slide Show → Use Presenter View**.",
       "Google Slides: the arrow next to **Slideshow → Presenter view**.",
       "LibreOffice Impress: the **Presenter Console**, with two displays connected.",
       "Keynote: the presenter display (try **Play → Rehearse Slideshow**)."
      ]
     },
     {
      "warn": "Notes travel with the file. Don’t write anything you wouldn’t want the audience to read."
     }
    ],
    "builder": [
     "**PowerPoint (desktop).** Microsoft describes presenter view as showing the current slide, the next slide and your notes, a timer you can pause and reset, and the current time. Tools include pen and laser pointer, a slide overview, zoom, and black or unblack the screen. With two displays PowerPoint sets it up automatically; with one, open it from the **…** button on the slide show control bar (**Show Presenter View**). **Display Settings → Swap Presenter View and Slide Show** fixes reversed screens.",
     "**Google Slides.** Click the arrow next to **Slideshow** and choose **Presenter view**; notes and a timer open in a separate window. **Presentation display options** (Chrome, with an extra monitor) lets you choose which screen shows what. In a slideshow, [[kbd:S]] opens notes, [[kbd:B]] and [[kbd:W]] blank the screen black or white.",
     "**LibreOffice Impress.** The Presenter Console shows the current slide, the upcoming slide, notes and a timer. It works only with two displays (one can be the laptop’s). In **Slide Show → Slide Show Settings**, set **Presenter console** to **Full screen** or **Windowed**.",
     "**Keynote.** Notes via **View → Show Presenter Notes**; with a second display the presenter display appears on your screen.",
     "In Keynote, **Play → Rehearse Slideshow** shows the presenter display on a single screen, which is the easiest way to practice with it before you have a second display."
    ],
    "pro": [
     {
      "list": [
       "**One screen online.** Run the slide show in a window and share only that window, while your notes stay somewhere else: PowerPoint’s **Set Up Slide Show → Browsed by an individual (window)**, Keynote’s **Play → In Window** (older versions: **Play Slideshow in Window**), or LibreOffice’s windowed modes. Never share the presenter view itself.",
       "**Useful keys.** Number + Enter jumps to a slide (PowerPoint, Google Slides, Impress, Keynote); B blanks the screen in PowerPoint, Google Slides and Impress; in Keynote, press ? during a show to see its keys; Esc ends the show.",
       "**Mirroring vs extending.** If your computer mirrors its display, both screens show the same image and presenter view can’t separate them. Set the second display to extend (Windows 11: [[kbd:Win]] + [[kbd:P]] → Extend; macOS: **System Settings → Displays**, **Use as: Extended display**; ChromeOS: **Settings → Device → Displays**, clear **Mirror Built-in display**). If in doubt, mirror and keep printed notes.",
       "**Changing interfaces.** Presenter view layouts change between versions and updates. If a button has moved, look for the same functions (notes, timer, next slide, black screen, slide overview); they rarely disappear.",
       "**PowerPoint for the web.** Microsoft’s main presenter view article covers the desktop apps. Recent web versions offer a presenter view window, but check your version before relying on it."
      ]
     },
     "**Notes on paper as a backup.** All four apps can print or export notes: PowerPoint notes pages, Google Slides’ **1 slide with notes**, Impress’s **Notes** print option and Keynote’s option to include presenter notes in a PDF. A printed copy rescues you if the laptop or the second display fails."
    ]
   },
   "related": [
    "presenting-skills",
    "presenting-online",
    "accessible-slides"
   ],
   "read": [
    {
     "book": "wss",
     "where": "Chapter 7, Section 7.3 “Preparing a Microsoft PowerPoint Collection for Presentation”: “Speaker’s Notes”"
    }
   ],
   "sources": [
    {
     "t": "Microsoft Support: Start the presentation and see your notes in Presenter view",
     "url": "https://support.microsoft.com/en-us/office/present-your-slide-show-4de90e28-487e-435c-9401-eb49a3801257"
    },
    {
     "t": "Google Docs Editors Help: Present slides (computer)",
     "url": "https://support.google.com/docs/answer/1696787?hl=en&co=GENIE.Platform%3DDesktop"
    },
    {
     "t": "LibreOffice Help: Using the Presenter Console",
     "url": "https://help.libreoffice.org/latest/en-GB/text/simpress/guide/presenter_console.html"
    }
   ],
   "checked": "2026-11"
  },
  {
   "id": "presenting-skills",
   "title": "Rehearsing, nerves and questions",
   "aka": [
    "public speaking",
    "rehearsal",
    "stage fright",
    "Q&A",
    "Speaker Coach"
   ],
   "tags": [
    "presentations",
    "skills"
   ],
   "summary": "Rehearse aloud with a timer, cut rather than rush, use evidence-based tips for nerves, and prepare for questions.",
   "levels": {
    "starter": [
     "Most confidence comes from preparation.",
     {
      "list": [
       "**Rehearse aloud**, start to finish, clicking through the slides with a timer. Silent reading usually underestimates the time.",
       "**If it’s too long, cut a point.** Don’t plan to talk faster.",
       "**Learn your first minute well.** Nerves are strongest at the start.",
       "**Pause** instead of saying “um”.",
       "**Questions:** repeat the question so everyone hears it, answer briefly, and if you don’t know, say so and follow up later."
      ]
     },
     "Feeling nervous is normal. Your nerves show much less than they feel, and many people find it helps to think of a racing heart as excitement rather than fear.",
     {
      "tip": "Record a rehearsal on your phone and watch it once. You’ll spot habits you can’t notice while speaking."
     },
     "If you have to cut, cut whole points. A shorter talk said calmly beats a longer one said in a rush."
    ],
    "builder": [
     "**Rehearsal tools.** PowerPoint desktop’s **Rehearse Timings**, LibreOffice’s **Slide Show → Rehearse Timings** and Keynote’s **Play → Rehearse Slideshow** time each slide. Google Slides’ presenter view has a timer. PowerPoint’s **Rehearse with Coach** (Speaker Coach) gives feedback on pacing and pitch, filler words, informal speech, culturally sensitive terms, wordiness and reading slide text. Microsoft says it is free to try on the web, understands English only, and sends your speech to Microsoft for processing. Unlike Rehearse Timings, it doesn’t save timings to the slides.",
     "**Skills from the textbook:** arrive early, check the room and technology, use open body language and a varied voice, avoid filler words, and treat slides as a supplement. Prepare answers to likely questions (a list of frequently asked questions) and ways to start discussion.",
     "**Nerves, with evidence:** rehearsal in realistic conditions; knowing about the illusion of transparency (Savitsky and Gilovich, 2003: speakers told that nerves are less visible than they feel gave better-rated speeches); reappraising anxiety as excitement (Brooks, 2014).",
     "**A rehearsal routine:** one run to find the real time, one after cutting, and one in conditions close to the real thing (standing, with the clicker, or in the actual meeting software). Record at least one run and watch it back once."
    ],
    "pro": [
     {
      "list": [
       "**Cutting well.** Remove whole points, not words from every sentence. A talk that fits at a normal pace leaves room for pauses.",
       "**Backup slides.** Put detailed tables or maps after the closing slide; jump to them by number during questions.",
       "**Hard questions.** Restate neutrally, answer the part you can, separate facts from opinions, and offer to follow up. A hostile question is still a question about your message.",
       "**Hybrid talks.** Repeat every room question for the remote audience and the recording; ask a colleague to monitor the chat.",
       "**When to get help.** Fear of public speaking is common. If it is severe or comes with panic attacks, a doctor or counselor can help; cognitive behavioral approaches are widely used and effective for many people."
      ]
     },
     "Be careful with the evidence. Single studies, such as the reappraisal research, are promising but not guarantees; the most reliable advice is the most ordinary: prepare, rehearse aloud, and test the setup.",
     "**Voice and body.** The textbook lists open body language, eye contact around the room, varied pace and volume, and avoiding filler words. Online, eye contact means looking at the camera when you make a key point. It also suggests arriving well before the start (it says at least thirty minutes) to test the equipment; treat the exact figure as a rule of thumb."
    ]
   },
   "related": [
    "presenter-view",
    "presenting-online",
    "presentation-planning"
   ],
   "read": [
    {
     "book": "wss",
     "where": "Chapter 7, Section 7.1 “Effective Presentation Skills” and Section 7.3 “Preparing a Microsoft PowerPoint Collection for Presentation”"
    }
   ],
   "sources": [
    {
     "t": "OpenStax: Workplace Software and Skills, 7.1 Effective Presentation Skills",
     "url": "https://openstax.org/books/workplace-software-skills/pages/7-1-effective-presentation-skills"
    },
    {
     "t": "Microsoft Support: Rehearse your slide show with Speaker Coach",
     "url": "https://support.microsoft.com/office/rehearse-your-slide-show-with-speaker-coach-cd7fc941-5c3b-498c-a225-83ef3f64f07b"
    },
    {
     "t": "Workplace Software and Skills (LibreTexts mirror): 7.3 Preparing a Microsoft PowerPoint Collection for Presentation",
     "url": "https://workforce.libretexts.org/Bookshelves/Information_Technology/Computer_Applications/Workplace_Software_and_Skills_(OpenStax)/07%3A_Advanced_Presentation_Skills/7.03%3A_Preparing_a_Microsoft_PowerPoint_Collection_for_Presentation"
    }
   ],
   "checked": "2026-11"
  },
  {
   "id": "presenting-online",
   "title": "Presenting online and live captions",
   "aka": [
    "screen sharing slides",
    "virtual presentation",
    "live subtitles",
    "captions in slides"
   ],
   "tags": [
    "presentations",
    "online",
    "accessibility"
   ],
   "summary": "Share only the slide show window, silence notifications, share sound for videos, and turn on live captions where your app has them.",
   "levels": {
    "starter": [
     "Online, people see exactly what you share. Get these right:",
     {
      "list": [
       "**Share a window or tab, not your whole screen**, and pick the one showing the slide show, not your notes.",
       "**Turn on Do not disturb or Focus** and close email and chat, so nothing pops up.",
       "**Videos need sound shared too.** Look for a “share audio” option.",
       "**Check:** ask one person if they can see the first slide.",
       "**Captions:** PowerPoint and Google Slides can show live captions of your speech. Otherwise, use the meeting app’s captions."
      ]
     },
     {
      "tip": "With one screen, run the slide show in a window so you can still see the meeting and the chat."
     },
     "Before the real talk, do a practice share with a friend or a second device, and check exactly what they see and hear."
    ],
    "builder": [
     "**Sharing.** Google Meet lets you present a tab, a window or the entire screen. Presenting a Chrome tab shares its audio by default; for a window or full screen you must turn on system audio. A Slides deck presented from a tab can be controlled from inside Meet. Other meeting apps offer similar choices.",
     "**Slide show in a window:** PowerPoint desktop **Slide Show → Set Up Slide Show → Browsed by an individual (window)**; Keynote **Play → In Window**, then **Play** (older versions: **Play Slideshow in Window**); Google Slides runs in its own browser tab.",
     "**PowerPoint live subtitles.** **Slide Show → Subtitle Settings** sets spoken language, subtitle language (choose a different one to translate) and microphone; **Always Use Subtitles** turns them on for every show; [[kbd:J]] toggles them. Microsoft lists fully supported spoken languages including Chinese (PRC), English, French, German, Italian and Spanish, with others in preview, and more than 60 caption languages. Needs a reliable connection; speech is sent to Microsoft.",
     "**Google Slides captions.** Start presenting, then **More options → Captions preferences → Toggle captions**, or [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:C]]. Needs Chrome, Edge or Safari, a microphone and internet; captions aren’t stored and have no punctuation.",
     "PowerPoint also lets you choose where subtitles appear on the slide, and Google Slides lets you change caption size and position from the arrow next to **CC**."
    ],
    "pro": [
     {
      "list": [
       "**Privacy while sharing.** A shared window can still reveal notifications inside it, recent-file lists, bookmarks or other tabs. Use a clean browser window or profile for presenting.",
       "**Two monitors.** Share the monitor or window with the slides; keep presenter view and the meeting on the other.",
       "**Caption quality.** Automatic captions struggle with names, jargon, accents and poor microphones. A headset microphone helps (Microsoft recommends one for subtitles). Put key terms on slides.",
       "**No built-in captions** in LibreOffice Impress or Keynote. Options are the meeting app’s captions, which everyone can turn on for themselves, or the system’s: Windows 11 **Live captions** ([[kbd:Win]] + [[kbd:Ctrl]] + [[kbd:L]]) and macOS **Live Captions** on Macs with Apple’s own chips (made since late 2020). System captions appear on your own screen, so they only reach the audience if that screen is shown or shared.",
       "**Recordings.** If the talk is recorded, captions from the meeting platform may be saved with it; Google says Slides’ own captions are not stored."
      ]
     },
     "**Hybrid rooms.** When some people are in the room and some online, use a microphone even in a small room, repeat every question, and share the slides into the meeting rather than pointing a camera at the projector. Google suggests Meet’s Companion mode when presenting from a laptop inside a room that is already in the call, to avoid echo."
    ]
   },
   "related": [
    "presenter-view",
    "presenting-skills",
    "accessible-slides",
    "audio-video-calls"
   ],
   "sources": [
    {
     "t": "Google Meet Help: Present during a video meeting",
     "url": "https://support.google.com/meet/answer/9308856?hl=en"
    },
    {
     "t": "Microsoft Support: Present with real-time, automatic captions or subtitles in PowerPoint",
     "url": "https://support.microsoft.com/office/present-with-real-time-automatic-captions-or-subtitles-in-powerpoint-68d20e49-aec3-456a-939d-34a79e8ddd5f"
    },
    {
     "t": "Google Docs Editors Help: Present slides with captions",
     "url": "https://support.google.com/docs/answer/9109474?hl=en"
    }
   ],
   "checked": "2026-11"
  },
  {
   "id": "accessible-slides",
   "title": "Accessible slides",
   "aka": [
    "accessibility checker",
    "reading order",
    "slide titles",
    "color blindness"
   ],
   "tags": [
    "presentations",
    "accessibility"
   ],
   "summary": "Unique slide titles, alt text, a logical reading order, enough contrast, color plus another signal, and captions; checked by tool and by hand.",
   "levels": {
    "starter": [
     "An accessible deck works for people using screen readers, people with low vision or color vision deficiency, and people who are deaf or hard of hearing. The main habits:",
     {
      "list": [
       "A **unique title** on every slide, in the title placeholder.",
       "**Alt text** for every meaningful picture and chart.",
       "**Strong contrast** and large, plain text.",
       "**Color plus** a label, symbol or pattern, never color alone.",
       "**Captions** on videos.",
       "**Link text** that says where it goes."
      ]
     },
     "PowerPoint has a checker: **Review → Check Accessibility**. Google Slides, Keynote and LibreOffice Impress don’t have a full one, so check by hand.",
     {
      "key": "A checker finds what is missing. Only a person can tell whether what is there makes sense."
     },
     "Run the check when the content is final, fix the problems it lists, then do the human checks it can’t: does each title and description actually make sense?"
    ],
    "builder": [
     "**PowerPoint.** Microsoft’s checklist: alt text for visuals; a reading order that matches your intent; meaningful link text; no color-only meaning; sufficient contrast; a unique title on each slide; simple tables with header rows (or avoid tables); larger sans serif fonts; captions and audio descriptions for video; accessible PDFs. The checker runs in the background and from **Review → Check Accessibility**.",
     "**Reading order.** Screen readers read objects in the order listed in the **Reading Order** pane, which may differ from how they look. Open it via **Review → Check Accessibility**, **Check reading order**, **Verify object order**. Drag items or use **Move Up**/**Move Down**; clearing a check box marks an item as decorative.",
     "**Google Slides.** Alt text via **Alt text** (or [[kbd:Ctrl]] + [[kbd:Alt]] + [[kbd:Y]]); verify any automatic alt text; use descriptive link text; avoid justified text; screen readers might not announce bold or highlighting, so add words like “Important”. The HTML view shows the whole deck as one scrollable page.",
     "**Color test.** Microsoft suggests Windows **Settings → Accessibility → Color filters → Grayscale** to see what depends on color.",
     "**Keynote and LibreOffice Impress:** add descriptions to images (Keynote’s **Description** field on the Image tab of the Format sidebar; Impress’s **Format → Alt Text** dialog, called **Description** in older versions) and use layouts with real titles. Impress has no full checker; its PDF export with **Universal Accessibility (PDF/UA)** checked makes a tagged PDF and may warn about some problems, depending on version."
    ],
    "pro": [
     {
      "list": [
       "**Hidden titles.** Keep a title on visually title-less slides by placing the title placeholder off the slide; do it in the master for whole layouts.",
       "**Tables.** Microsoft advises avoiding tables where possible; otherwise no merged, split or nested cells, and a defined header row.",
       "**Contrast gaps.** PowerPoint’s checker misses text in transparent boxes, placeholders over backgrounds and non-text content; check those with a contrast tool.",
       "**Automatic alt text.** PowerPoint for Microsoft 365 on Windows generates alt text for photos and stock images, and Google says some images in Slides get alt text automatically. Remove phrases like “Description automatically generated” and correct errors.",
       "**WCAG references.** Text contrast 1.4.3 (4.5:1, large text 3:1); non-text contrast 1.4.11 (3:1); use of color 1.4.1; flashing 2.3.1. A note of caution: Google’s accessibility help recommends higher figures (7:1 for normal text, 4.5:1 for large text), which match WCAG’s enhanced AAA level rather than the AA minimum. Meeting Google’s figures also meets AA; for the standard itself, use W3C’s pages.",
       "**Testing.** Try the deck with a screen reader (Narrator, VoiceOver, TalkBack, ChromeVox) and keyboard only. Learn how to turn the screen reader off before you turn it on: on a phone it changes every gesture. Check the exported PDF too: an accessible deck can become an inaccessible PDF if tags aren’t exported."
      ]
     },
     "**Captions and descriptions for video.** Microsoft distinguishes subtitles (usually the dialogue), closed captions (dialogue plus important sounds) and video descriptions (narration of what is shown, during natural pauses). A video whose meaning is in the pictures needs a description as well as captions."
    ]
   },
   "related": ["teach-lessons-for-everybody", 
    "slide-design",
    "slide-visuals",
    "sharing-presentations",
    "presenting-online"
   ],
   "read": [
    {
     "book": "wss",
     "where": "Chapter 7, Section 7.1 “Effective Presentation Skills”: “Spotlight on Ethics: Inclusivity and Presentations”, and Section 7.3: “Accessibility and Languages”"
    }
   ],
   "sources": [
    {
     "t": "Microsoft Support: Make your PowerPoint presentations accessible to people with disabilities",
     "url": "https://support.microsoft.com/en-us/office/make-your-powerpoint-presentations-accessible-to-people-with-disabilities-6f7772b2-2f33-4bd2-8ca7-dae3b2b3ef25"
    },
    {
     "t": "Microsoft Support: Make slides easier to read by using the Reading Order pane",
     "url": "https://support.microsoft.com/en-us/powerpoint/make-slides-easier-to-read-by-using-the-reading-order-pane"
    },
    {
     "t": "Google Docs Editors Help: Make your document, presentation, sheets & videos more accessible",
     "url": "https://support.google.com/docs/answer/6199477?hl=en"
    }
   ],
   "checked": "2026-11"
  },
  {
   "id": "sharing-presentations",
   "title": "Sharing decks: links, PDFs, handouts, size and shape",
   "aka": [
    "export PDF",
    "handouts",
    "slide size",
    "aspect ratio",
    "file size"
   ],
   "tags": [
    "presentations",
    "files",
    "sharing"
   ],
   "summary": "Share a link for live collaboration, a PDF for a fixed copy, a handout for keeping; keep files small; choose 16:9 or 4:3 before building.",
   "levels": {
    "starter": [
     "When a deck leaves your hands, choose the right form:",
     {
      "list": [
       "**A link** to the live deck: one copy, you control who can view or edit, always up to date.",
       "**A PDF:** opens anywhere and can’t be accidentally edited, but loses animation and video.",
       "**A handout:** several slides per page, or slides with notes, for keeping or printing.",
       "**The original file:** for someone who will edit or present it themselves."
      ]
     },
     "Before sharing, read through the speaker notes and comments: they go with the file.",
     "Check the **shape**. Most screens are **16:9** (widescreen), the default in most apps. Some older projectors are **4:3**. Pick the shape before you build, because changing it later affects every slide.",
     "Keep the file small: full-size phone photos and embedded videos can make a deck too big to email."
    ],
    "builder": [
     {
      "table": [
       [
        "App",
        "PDF",
        "Handout"
       ],
       [
        "PowerPoint",
        "Windows: **File → Export → Create PDF/XPS Document**; Mac: **File → Export**, File Format **PDF**; web: **File → Print**",
        "Windows: PDF **Options → Publish what: Handouts**; Mac: **File → Print → Layout: Handouts**"
       ],
       [
        "Google Slides",
        "**File → Download → PDF document**",
        "**File → Print settings and preview → Handout**"
       ],
       [
        "LibreOffice Impress",
        "**File → Export as → Export as PDF**",
        "**File → Print**, Impress tab, **Document: Handouts**"
       ],
       [
        "Keynote",
        "**File → Export To → PDF**",
        "**File → Print → Handout**"
       ]
      ]
     },
     "PowerPoint’s PDF options include **Optimize for** standard or minimum size, the slide range, hidden slides, comments, and **Document structure tags for accessibility**.",
     "**Slide size.** PowerPoint: **Design → Slide Size** (Standard 4:3, Widescreen 16:9, custom); 16:9 is the default, and the whole deck changes together, with **Maximize** or **Ensure Fit** when content must be rescaled. Google Slides: **File → Page setup** (4:3, 16:9, 16:10, custom). Impress: **Slide → Slide Properties**. Keynote: **Document** sidebar.",
     "**File size.** Compress pictures (PowerPoint **Picture Format → Compress Pictures**; Impress **Compress** or **Tools → Minimize Presentation**, called **Presentation Minimizer** in some versions; Keynote **File → Reduce File Size**), and link large videos rather than embedding them.",
     "**Sharing by link:** Google Slides (**Share**, then **General access** and **Viewer**, **Commenter** or **Editor**), PowerPoint files saved in OneDrive (**Share**, can view or can edit, **Copy link**) and Keynote through iCloud (**Share**, then a live link with **Can make changes** or **View only**). LibreOffice relies on whatever cloud storage you save the file to."
    ],
    "pro": [
     {
      "list": [
       "**Estimating video size:** duration in seconds × bit rate in megabits per second ÷ 8 = megabytes. Two minutes at 8 Mbps ≈ 120 MB.",
       "**Compress Media trade-off.** In PowerPoint, Compress Media and Optimize Media Compatibility remove caption files and extra audio tracks; Save Media as keeps them.",
       "**Fonts.** Missing fonts are substituted and text can reflow. Desktop PowerPoint for Windows can embed fonts (**File → Options → Save**); otherwise use common fonts or share a PDF.",
       "**Inspect before sending.** PowerPoint desktop’s **File → Info → Check for Issues → Inspect Document** finds notes, comments, hidden content and personal information.",
       "**Link settings.** “Anyone with the link” really means anyone the link reaches. Use named people for sensitive decks, and remove access when a project ends (Unit 2’s sharing entry covers permissions).",
       "**Format compatibility.** .pptx opens in all four apps, but effects, fonts and masters may change in conversion. For a deck that must look identical everywhere, send a PDF as well."
      ]
     },
     "**Version confusion.** Attachments multiply into “final”, “final2” and “final-really”. One shared link with version history ({{version-history}}) avoids that. If you must send files, put the date in the file name, as Unit 2 suggests ({{file-naming}}), and say in the message which version is current."
    ]
   },
   "related": [
    "sharing-permissions",
    "version-history",
    "file-formats",
    "accessible-slides",
    "slide-layouts-masters"
   ],
   "read": [
    {
     "book": "wss",
     "where": "Chapter 7, Section 7.3 “Preparing a Microsoft PowerPoint Collection for Presentation”: “Printing a Presentation”, and Section 7.4 “Preparing a Google Slides Collection for Presentation”"
    }
   ],
   "sources": [
    {
     "t": "Microsoft Support: Save PowerPoint presentations as PDF files",
     "url": "https://support.microsoft.com/en-us/topic/9b5c786b-9c6e-4fe6-81f6-9372f77c47c8"
    },
    {
     "t": "Google Docs Editors Help: Print a file (computer)",
     "url": "https://support.google.com/docs/answer/143346?hl=en-GB&co=GENIE.Platform%3DDesktop"
    },
    {
     "t": "Microsoft Support: Change the size of your slides",
     "url": "https://support.microsoft.com/en-us/powerpoint/change-the-size-of-your-powerpoint-slides"
    }
   ],
   "checked": "2026-11"
  }
 ],
 "terms": [
  {
   "id": "presentation",
   "term": "Presentation",
   "def": "A talk given to an audience for a set time, usually with slides as a visual aid. The file of slides is also called a presentation or a deck.",
   "codex": "presentation-planning"
  },
  {
   "id": "slide",
   "term": "Slide",
   "def": "One screen of a presentation. A set of slides is often called a deck.",
   "codex": "slide-layouts-masters"
  },
  {
   "id": "key-message",
   "term": "Main message",
   "def": "The one sentence you want the audience to remember: a claim about the topic, rather than only its name. Also called the key message.",
   "codex": "presentation-planning"
  },
  {
   "id": "call-to-action",
   "term": "Call to action",
   "def": "The specific thing you ask the audience to do at the end of a talk, such as “Sign up by Friday”.",
   "codex": "presentation-planning"
  },
  {
   "id": "storyboard",
   "term": "Storyboard",
   "def": "A sketch of a talk made before building it: one box per slide, each with a headline, a rough visual and what you will say.",
   "codex": "presentation-planning"
  },
  {
   "id": "theme",
   "term": "Theme",
   "def": "A ready-made set of colors, fonts, background and layouts applied to a whole presentation.",
   "codex": "slide-layouts-masters"
  },
  {
   "id": "slide-master",
   "term": "Slide master",
   "def": "The top-level slide that holds a deck’s design (fonts, colors, background, logo). Changing it updates every slide that uses it. Keynote calls these slide layouts; Impress calls it the master slide.",
   "codex": "slide-layouts-masters"
  },
  {
   "id": "slide-layout",
   "term": "Slide layout",
   "def": "One arrangement of placeholders for a kind of slide, such as a title slide or “title and content”.",
   "codex": "slide-layouts-masters"
  },
  {
   "id": "placeholder",
   "term": "Placeholder",
   "def": "A box that comes from a slide layout, such as “Click to add title”. Text in it follows the theme and counts as the slide’s real title or content.",
   "codex": "slide-layouts-masters"
  },
  {
   "id": "contrast",
   "term": "Contrast",
   "def": "The difference in brightness between text (or a graphic) and its background, measured as a ratio from 1:1 to 21:1. WCAG level AA asks for at least 4.5:1 for normal text.",
   "codex": "slide-design"
  },
  {
   "id": "sans-serif",
   "term": "Sans serif",
   "def": "A style of font without the small strokes (serifs) at the ends of letters, such as Arial, Calibri or Verdana. Often easier to read on screens.",
   "codex": "slide-design"
  },
  {
   "id": "white-space",
   "term": "White space",
   "def": "Empty space around and between things on a slide or page. It makes content easier to read and helps the important part stand out.",
   "codex": "slide-design"
  },
  {
   "id": "embedded-media",
   "term": "Embedded media",
   "def": "A video or sound file stored inside the presentation file. It travels with the deck but makes the file much bigger.",
   "codex": "slide-visuals"
  },
  {
   "id": "linked-media",
   "term": "Linked media",
   "def": "A video or sound file the presentation points to rather than contains. The deck stays small, but the link breaks if the file moves or the internet is unavailable.",
   "codex": "slide-visuals"
  },
  {
   "id": "transition",
   "term": "Transition",
   "def": "A visual effect between one slide and the next, such as a fade.",
   "codex": "slide-visuals"
  },
  {
   "id": "animation",
   "term": "Animation",
   "def": "An effect that makes an object on a slide appear, move or disappear, for example revealing one step at a time.",
   "codex": "slide-visuals"
  },
  {
   "id": "speaker-notes",
   "term": "Speaker notes",
   "def": "Text attached to each slide that the presenter sees but the audience doesn’t. Keynote calls them presenter notes. They stay in the file when it is shared.",
   "codex": "presenter-view"
  },
  {
   "id": "presenter-view",
   "term": "Presenter view",
   "def": "A screen for the speaker showing the current and next slide, notes and a timer, while the audience sees only the slide. LibreOffice calls it the Presenter Console.",
   "codex": "presenter-view"
  },
  {
   "id": "live-captions",
   "term": "Live captions",
   "def": "Text of what a speaker is saying, generated automatically and shown on screen as they talk. PowerPoint calls them subtitles.",
   "codex": "presenting-online"
  },
  {
   "id": "reading-order",
   "term": "Reading order",
   "def": "The order in which a screen reader reads the objects on a slide. It usually follows the order objects were added, not where they appear.",
   "codex": "accessible-slides"
  },
  {
   "id": "handout",
   "term": "Handout",
   "def": "A printed or PDF version of a deck for the audience to keep, often with several slides per page or with notes.",
   "codex": "sharing-presentations"
  },
  {
   "id": "aspect-ratio",
   "term": "Aspect ratio",
   "def": "The shape of a slide or screen, written as width to height. 16:9 is widescreen; 4:3 is squarer.",
   "codex": "sharing-presentations"
  },
  {
   "id": "hex-code",
   "term": "Hex code",
   "def": "A # sign and six characters (0–9 and A–F) that name a color by its amounts of red, green and blue, such as #FFFFFF for white. Contrast checkers and color pickers use them.",
   "codex": "slide-design"
  },
  {
   "id": "seductive-details",
   "term": "Seductive details",
   "def": "Interesting but unrelated pictures, stories or facts added to a talk or lesson. Research has found they can pull attention away from the main point.",
   "codex": "slide-visuals"
  },
  {
   "id": "caption-file",
   "term": "Caption file",
   "def": "A plain text file of a video’s spoken words, with the time each line should appear. WebVTT (.vtt) and SRT (.srt) are common formats.",
   "codex": "slide-visuals"
  },
  {
   "id": "mirror-display",
   "term": "Mirror (Duplicate)",
   "def": "A setting that shows the same picture on a computer’s screen and on a connected projector or TV. Windows calls it Duplicate.",
   "codex": "presenter-view"
  },
  {
   "id": "extend-display",
   "term": "Extend",
   "def": "A setting that treats a connected projector or TV as a second screen, so each can show something different, such as your notes on the laptop and the slide on the projector.",
   "codex": "presenter-view"
  }
 ],
 "bank": [
  {
   "id": "t1u10-q01",
   "lesson": "t1u10-l1",
   "level": 1,
   "q": "What is the main job of slides in a talk?",
   "options": [
    {
     "t": "To show what is easier to see than to hear",
     "ok": true,
     "why": "Slides are a visual aid that supports the speaker. The speaker explains, and the slides show pictures, charts, key words and numbers."
    },
    {
     "t": "To hold every word the speaker will say",
     "why": "If every word is on the slides, people read instead of listening, and the speaker is only reading along."
    },
    {
     "t": "To replace the speaker so the talk itself can be skipped",
     "why": "If the slides could replace the speaker, a document would be the better choice."
    },
    {
     "t": "To show off the app’s animation effects",
     "why": "If an effect doesn’t explain anything, it distracts people from the message."
    }
   ]
  },
  {
   "id": "t1u10-q02",
   "lesson": "t1u10-l1",
   "level": 1,
   "q": "Which of these is a main message rather than a topic?",
   "options": [
    {
     "t": "“Switching to reusable cups would cut the café’s waste bill by a third”",
     "ok": true,
     "why": "This sentence makes a specific claim. People can accept it, question it or act on it."
    },
    {
     "t": "“Café waste”",
     "why": "“Café waste” names the topic, but it doesn’t claim anything."
    },
    {
     "t": "“Some thoughts on cups”",
     "why": "“Some thoughts” is vague. The audience can’t tell what you want them to think or do."
    },
    {
     "t": "“An overview of our recycling bins”",
     "why": "“An overview” is still only a topic. What do you want to say about the bins?"
    }
   ]
  },
  {
   "id": "t1u10-q03",
   "lesson": "t1u10-l1",
   "level": 1,
   "q": "According to the textbook, how should a presentation’s purpose be defined?",
   "options": [
    {
     "t": "As the action you want the audience to take",
     "ok": true,
     "why": "If you start with what the audience should do, it’s easier to keep the talk focused on what should change."
    },
    {
     "t": "As the number of slides you need",
     "why": "First you need your purpose and your time. Then you can work out how many slides you need."
    },
    {
     "t": "As the theme and colors you choose",
     "why": "The design should support your purpose, but it can’t tell you what the purpose is."
    },
    {
     "t": "As everything you know about the topic",
     "why": "If you include everything you know, the message usually gets buried."
    }
   ]
  },
  {
   "id": "t1u10-q04",
   "lesson": "t1u10-l6",
   "level": 2,
   "q": "Why storyboard on paper before opening the app?",
   "options": [
    {
     "t": "Boxes are easy to move, so you can fix the story first",
     "ok": true,
     "why": "You can quickly move paper boxes around or throw them away. That way, you fix the story before you spend time on design."
    },
    {
     "t": "Apps can’t create more than ten slides without a storyboard",
     "why": "Apps have no such limit. A storyboard helps you think your talk through."
    },
    {
     "t": "Paper storyboards are required for slides to be accessible",
     "why": "Accessibility depends on things like titles, alt text and contrast. It doesn’t matter whether you planned on paper."
    },
    {
     "t": "It makes the final file smaller",
     "why": "File size depends on pictures and media, so planning doesn’t change it."
    }
   ]
  },
  {
   "id": "t1u10-q05",
   "lesson": "t1u10-l6",
   "level": 2,
   "q": "Mei has a 25-minute slot and must leave 7 minutes for questions. Using a rough guide of one minute per slide, about how many slides should she plan?",
   "options": [
    {
     "t": "About 18",
     "ok": true,
     "why": "Mei has 25 − 7 = 18 minutes to talk, so she should plan about 18 slides at most."
    },
    {
     "t": "About 25",
     "why": "You used the whole slot, so there’s no time left for questions."
    },
    {
     "t": "About 32",
     "why": "You added the 7 minutes for questions, but they have to come out of the 25 minutes."
    },
    {
     "t": "About 7",
     "why": "You planned for the 7 minutes of questions, but the slides are for the talk."
    }
   ]
  },
  {
   "id": "t1u10-q06",
   "lesson": "t1u10-l6",
   "level": 3,
   "q": "Dmitri’s storyboard headlines read: “Introduction. Background. Data. More data. Conclusion.” What does this suggest?",
   "options": [
    {
     "t": "The headlines are topics; he should rewrite them as claims",
     "ok": true,
     "why": "Labels like “Data” suggest that the slides don’t make clear points. When headlines tell the story on their own (“Repairs fell by half after the change”), it’s a sign that the structure works."
    },
    {
     "t": "The storyboard is perfect because it follows a standard order",
     "why": "A standard order isn’t enough if no slide says what it shows."
    },
    {
     "t": "He needs more slides of data",
     "why": "More data won’t help while it isn’t clear what each slide is trying to say."
    },
    {
     "t": "He should add a theme before going further",
     "why": "Design comes later. Dmitri’s story isn’t clear yet."
    }
   ]
  },
  {
   "id": "t1u10-q07",
   "lesson": "t1u10-l1",
   "level": 3,
   "q": "Ana must send a project update to a client who will read it alone on a phone, with no meeting. Which format fits best?",
   "options": [
    {
     "t": "A short document or PDF that explains each point in sentences",
     "ok": true,
     "why": "The client will read it alone, so nobody will be there to explain. A document has the explanation on the page, while slides for a talk leave that to the speaker."
    },
    {
     "t": "Talk slides with one-word headlines",
     "why": "There’s no speaker to help, so the client can’t tell what the single words mean."
    },
    {
     "t": "A slide show with background music, pictures and no words at all",
     "why": "Music and pictures without words don’t explain anything, so the client still wouldn’t know what’s going on."
    },
    {
     "t": "Slides with the full text squeezed in at 10 pt",
     "why": "Full text on slides is really a document squeezed into the wrong shape, and tiny text is very hard to read on a phone."
    }
   ]
  },
  {
   "id": "t1u10-q08",
   "lesson": "t1u10-l6",
   "level": 2,
   "q": "Which closing is strongest for a persuasive talk asking neighbors to volunteer?",
   "options": [
    {
     "t": "Restate the message, then ask people to sign up by the door",
     "ok": true,
     "why": "When you repeat the message and recap the key points, people remember them better. Then you ask for something clear and easy: sign up on the sheet by the door tonight."
    },
    {
     "t": "A slide that says only “Questions?”",
     "why": "You can take questions afterward, but the talk itself should end with the message and the action."
    },
    {
     "t": "A new topic the talk hasn’t covered",
     "why": "A new topic at the end confuses people, and it doesn’t strengthen your message."
    },
    {
     "t": "Thanking the audience and leaving without saying what to do next",
     "why": "It’s good to thank people, but they also need to know what to do next."
    }
   ]
  },
  {
   "id": "t1u10-q09",
   "lesson": "t1u10-l4",
   "level": 3,
   "q": "Kenji’s rehearsal of a 10-minute talk takes 15 minutes. What is the best fix?",
   "options": [
    {
     "t": "Cut or merge whole points until it fits at a normal pace",
     "ok": true,
     "why": "If he cuts content, the talk stays clear. If it only fits when he rushes, people will find it hard to follow."
    },
    {
     "t": "Speak faster on the day",
     "why": "A rushed talk is hard to follow, and it still tends to run over."
    },
    {
     "t": "Remove the time for questions",
     "why": "Without questions, people can’t clear up their doubts, and the organizer may not allow it."
    },
    {
     "t": "Make the text smaller so each slide holds more information",
     "why": "Smaller text doesn’t make the talk any shorter, and it’s harder to read."
    }
   ]
  },
  {
   "id": "t1u10-q10",
   "lesson": "t1u10-l2",
   "level": 1,
   "q": "What does the slide master do?",
   "options": [
    {
     "t": "Holds the deck’s design, so one change updates every slide",
     "ok": true,
     "why": "The master holds the fonts, colors, background and repeated items like a logo. When you change something there, every slide that uses the master changes too."
    },
    {
     "t": "Stores the speaker’s notes",
     "why": "Notes belong to each slide, so they aren’t kept in the master."
    },
    {
     "t": "Controls the order of the slides",
     "why": "You set the order in the slide sorter or the thumbnail pane."
    },
    {
     "t": "Records how long each slide is shown when you rehearse the talk",
     "why": "You’re thinking of rehearsal timing, which is a separate feature."
    }
   ]
  },
  {
   "id": "t1u10-q11",
   "lesson": "t1u10-l8",
   "level": 1,
   "q": "Under WCAG level AA, what is the minimum contrast ratio for normal-size text?",
   "options": [
    {
     "t": "4.5:1",
     "ok": true,
     "why": "At level AA, normal text needs at least 4.5:1, and large text needs at least 3:1."
    },
    {
     "t": "3:1",
     "why": "A ratio of 3:1 is enough only for large text (18 pt, or 14 pt bold)."
    },
    {
     "t": "7:1",
     "why": "A ratio of 7:1 is what the stricter AAA level asks for with normal text. AA asks for less."
    },
    {
     "t": "21:1",
     "why": "A ratio of 21:1 is the highest possible contrast, black on white. The minimum is much lower."
    }
   ]
  },
  {
   "id": "t1u10-q12",
   "lesson": "t1u10-l8",
   "level": 1,
   "q": "What counts as “large text” in WCAG’s contrast rules?",
   "options": [
    {
     "t": "At least 18 point, or at least 14 point bold",
     "ok": true,
     "why": "Bigger letters are easier to see, so large text can have a lower minimum ratio (3:1)."
    },
    {
     "t": "Anything in capitals",
     "why": "Capital letters don’t count as large text, and a lot of capitals in a row are harder to read."
    },
    {
     "t": "Any slide title",
     "why": "A title only counts as large text if it’s big enough to meet the size rule."
    },
    {
     "t": "At least 12 point",
     "why": "Text at 12 point is normal text, so it needs 4.5:1."
    }
   ]
  },
  {
   "id": "t1u10-q13",
   "lesson": "t1u10-l2",
   "level": 2,
   "q": "Why type slide titles into the title placeholder instead of a text box you draw?",
   "options": [
    {
     "t": "It becomes the slide’s real title, used by screen readers",
     "ok": true,
     "why": "The app treats text in the placeholder as the slide’s real title, so it follows theme changes, and screen readers and navigation use it. A text box you draw may look the same, but it isn’t treated as the title and keeps its own formatting."
    },
    {
     "t": "Text boxes can’t hold bold text",
     "why": "Text boxes can hold bold text too. What matters is how the app treats the text."
    },
    {
     "t": "Placeholders make the file smaller",
     "why": "A placeholder doesn’t change the file size. What matters is how the app treats the text."
    },
    {
     "t": "Text boxes you draw yourself can’t be printed or exported to PDF",
     "why": "Text boxes print and export without trouble. The problems are structure and consistency."
    }
   ]
  },
  {
   "id": "t1u10-q14",
   "lesson": "t1u10-l8",
   "level": 2,
   "q": "A checker reports white text on a medium-gray band (#777777) at 4.48:1, for 16 pt regular text. Does it meet WCAG AA?",
   "options": [
    {
     "t": "No: normal text needs 4.5:1, with no rounding up",
     "ok": true,
     "why": "WCAG says you shouldn’t round the values you calculate, and 4.48 is below 4.5. You could make the band darker, or make the text large if the design allows it."
    },
    {
     "t": "Yes: 4.48 rounds to 4.5",
     "why": "WCAG clearly says that you shouldn’t round the values you calculate."
    },
    {
     "t": "Yes: 16 pt counts as large text",
     "why": "Text only counts as large from 18 pt (or 14 pt bold), so 16 pt regular text is too small."
    },
    {
     "t": "Contrast rules don’t apply to slides, only to websites",
     "why": "The WCAG rules are the accepted reference for readable digital content, and that includes slides."
    }
   ]
  },
  {
   "id": "t1u10-q15",
   "lesson": "t1u10-l8",
   "level": 1,
   "q": "How should you treat advice such as “never more than six bullets of six words”?",
   "options": [
    {
     "t": "As a rule of thumb, not a standard",
     "ok": true,
     "why": "Some presenters find this advice useful, and rules of thumb can help. What really matters is whether people can read the slide and whether it supports what you say."
    },
    {
     "t": "As an international accessibility standard",
     "why": "No standard says how many bullets you can have. WCAG covers things like contrast ratios."
    },
    {
     "t": "As a legal requirement for workplace slides",
     "why": "No law limits the bullets on your slides at work."
    },
    {
     "t": "As a feature every app enforces automatically",
     "why": "Apps let you add as many bullets as you like."
    }
   ]
  },
  {
   "id": "t1u10-q16",
   "lesson": "t1u10-l2",
   "level": 3,
   "q": "Ana uses Google Slides and wants the club logo in the same corner of every slide. What is the best way?",
   "options": [
    {
     "t": "Add it once to the theme in Slide → Edit theme",
     "ok": true,
     "why": "In the theme builder, the theme at the top works like a master. If Ana puts the logo there, it appears on every slide that uses the theme."
    },
    {
     "t": "Paste the logo onto each slide by hand, in the same place",
     "why": "Pasting works, but the logos can end up in slightly different places. If the logo changes later, Ana has to edit every slide."
    },
    {
     "t": "Put the logo in the speaker notes",
     "why": "Only the presenter sees the notes, so the audience would never see the logo."
    },
    {
     "t": "It can’t be done in Google Slides",
     "why": "Google Slides can do this. It has a theme builder for changes that apply to the whole deck."
    }
   ]
  },
  {
   "id": "t1u10-q17",
   "lesson": "t1u10-l8",
   "level": 3,
   "q": "Priya’s slides look crisp on her laptop, but in the hall the pale blue text on white is hard to read. What best explains it?",
   "options": [
    {
     "t": "Projectors in lit rooms make low contrast even weaker",
     "ok": true,
     "why": "In a lit room, a projector’s colors look washed out. The WCAG minimums were written for screens, so projected slides need even more contrast than that."
    },
    {
     "t": "The hall’s projector can’t show the color blue at all",
     "why": "Projectors can show blue. Priya’s problem is the contrast between the text and the background."
    },
    {
     "t": "Her font is too modern",
     "why": "The style of the font matters less here than the contrast."
    },
    {
     "t": "The slide master is broken",
     "why": "The slide master only holds the design, and it’s working. The design itself has too little contrast for this room."
    }
   ]
  },
  {
   "id": "t1u10-q18",
   "lesson": "t1u10-l8",
   "level": 2,
   "q": "What is the problem with reading your slide text aloud word for word?",
   "options": [
    {
     "t": "The audience reads ahead and stops listening, and you face the screen",
     "ok": true,
     "why": "People read faster than you speak, so they finish first and stop listening. Microsoft’s Speaker Coach even warns presenters who do this. Keep the headlines short and explain the rest aloud."
    },
    {
     "t": "It damages the microphone",
     "why": "The microphone will be fine. The trouble is how people take in information."
    },
    {
     "t": "Slides apps don’t allow it",
     "why": "No app can stop you from reading aloud. It’s a habit that you can change yourself."
    },
    {
     "t": "It makes the deck file larger",
     "why": "Reading aloud has nothing to do with the size of the file."
    }
   ]
  },
  {
   "id": "t1u10-q19",
   "lesson": "t1u10-l3",
   "level": 1,
   "q": "Does finding an image through your slides app’s built-in web image search mean you may use it?",
   "options": [
    {
     "t": "No. You still need to check its license",
     "ok": true,
     "why": "You’ll find the license on the image’s source page. Google’s help says it can’t know whether you’re allowed to use an image, so it leaves that check to you."
    },
    {
     "t": "Yes, anything the app finds is licensed",
     "why": "The search finds images, but it doesn’t give you a license to use them."
    },
    {
     "t": "Yes, as long as the deck is free to view",
     "why": "Copyright applies whether or not you charge people money."
    },
    {
     "t": "Only if you resize it",
     "why": "If you change the size of an image, you still need permission to use it."
    }
   ]
  },
  {
   "id": "t1u10-q20",
   "lesson": "t1u10-l9",
   "level": 1,
   "q": "What should a chart on a slide do?",
   "options": [
    {
     "t": "Make one point, stated in the headline",
     "ok": true,
     "why": "People see the chart for a few seconds, and in that time they can take in one clear point. Highlight the data that shows it."
    },
    {
     "t": "Show every value from the spreadsheet it came from",
     "why": "If people need every value, give them the spreadsheet. On a slide, that many numbers are overwhelming."
    },
    {
     "t": "Use 3D to look more impressive",
     "why": "A 3D effect distorts sizes, so the values are harder to compare."
    },
    {
     "t": "Use as many colors as possible",
     "why": "With too many colors, people can’t see what matters. Highlight one thing."
    }
   ]
  },
  {
   "id": "t1u10-q21",
   "lesson": "t1u10-l3",
   "level": 2,
   "q": "Which is the best alt text for a slide chart?",
   "options": [
    {
     "t": "“Bar chart of monthly sign-ups: steady at about 20 until June, then jumping to 55 after the school fair.”",
     "ok": true,
     "why": "This alt text says what kind of chart it is, what it shows and which numbers matter."
    },
    {
     "t": "“Chart”",
     "why": "Someone using a screen reader would hear only “Chart” and learn nothing about what it shows."
    },
    {
     "t": "“An image of a chart with blue bars”",
     "why": "Screen readers already announce that it’s an image, so you don’t need “an image of”. The text also describes the colors and leaves out what the chart means."
    },
    {
     "t": "“signups_final_v3.png”",
     "why": "For someone who’s listening, a file name doesn’t mean anything."
    }
   ]
  },
  {
   "id": "t1u10-q22",
   "lesson": "t1u10-l9",
   "level": 1,
   "q": "A trainer says each person has a “learning style” (visual or auditory, for example) and learns best when teaching matches it. What did a 2008 review by Harold Pashler and colleagues find?",
   "options": [
    {
     "t": "Little evidence that teaching to a preferred style improves learning",
     "ok": true,
     "why": "The review found little support for the trainer’s claim. Pictures that fit the words tend to help most people, whatever style they prefer."
    },
    {
     "t": "Strong proof that visual learners learn best from pictures and few words",
     "why": "The review looked for proof like this and didn’t find it."
    },
    {
     "t": "That everyone is an auditory learner",
     "why": "The review didn’t say that everyone is an auditory learner, or anything like it."
    },
    {
     "t": "That learning styles are a WCAG requirement",
     "why": "WCAG is about access to content, and it doesn’t mention learning styles."
    }
   ]
  },
  {
   "id": "t1u10-q23",
   "lesson": "t1u10-l10",
   "level": 2,
   "q": "Sione’s slide plays a YouTube video. At the venue there is no Wi-Fi. What happens, and what should he have prepared?",
   "options": [
    {
     "t": "The video won’t play; he needed a downloaded copy or a still picture",
     "ok": true,
     "why": "An online video plays from the internet. For a room without a connection, Sione needs a copy on the computer (if he’s allowed to download it), or a still picture and a sentence about the clip."
    },
    {
     "t": "It plays from the deck file, because online videos are saved inside the deck",
     "why": "Online videos stay on the internet. The deck only holds a link to them."
    },
    {
     "t": "It plays, but without sound",
     "why": "Without a connection, the video doesn’t play at all."
    },
    {
     "t": "It plays in lower quality",
     "why": "Lower quality can happen when the connection is slow. Here, there’s no connection, so nothing can play."
    }
   ]
  },
  {
   "id": "t1u10-q24",
   "lesson": "t1u10-l10",
   "level": 3,
   "q": "Tomás compressed his deck with PowerPoint’s Compress Media after adding caption files to his videos. What should he check?",
   "options": [
    {
     "t": "Whether the captions are still there",
     "ok": true,
     "why": "Microsoft says that Compress Media removes caption files. Tomás should compress first and add the captions afterward, or keep an uncompressed copy."
    },
    {
     "t": "Whether the slide master was deleted",
     "why": "Compress Media only works on media, so the slide master stays as it was."
    },
    {
     "t": "Whether his speaker notes were translated",
     "why": "Compress Media doesn’t translate anything, so his notes are still the same."
    },
    {
     "t": "Nothing: compression never changes media",
     "why": "Compression does change the media files, and Microsoft’s help says that captions are removed."
    }
   ]
  },
  {
   "id": "t1u10-q25",
   "lesson": "t1u10-l3",
   "level": 2,
   "q": "Lucía wants to use a photo licensed CC BY-NC in slides for a paid workshop she runs as a business. What is the issue?",
   "options": [
    {
     "t": "NC means non-commercial, so this use may not be allowed",
     "ok": true,
     "why": "NC limits commercial use, and a paid workshop run as a business may fall outside the license. Lucía should find another image or ask for permission."
    },
    {
     "t": "No issue, because any Creative Commons image can be used for anything",
     "why": "Creative Commons licenses come with conditions. NC, for example, limits commercial use."
    },
    {
     "t": "No issue if she removes the credit",
     "why": "BY means that she has to credit the author. If she removes the credit, she breaks the license in another way too."
    },
    {
     "t": "No issue if she crops the photo",
     "why": "If she crops the photo, the same license conditions still apply."
    }
   ]
  },
  {
   "id": "t1u10-q26",
   "lesson": "t1u10-l10",
   "level": 2,
   "q": "Which use of transitions is best for a 15-minute talk?",
   "options": [
    {
     "t": "One gentle transition, such as a fade, used the same way throughout",
     "ok": true,
     "why": "A gentle fade takes people smoothly from slide to slide, and they hardly notice it."
    },
    {
     "t": "A different flashy transition on every slide",
     "why": "When every slide has a different effect, people watch the effects, and the talk slows down."
    },
    {
     "t": "A transition that flashes five times a second",
     "why": "Under WCAG, anything that flashes more than three times a second is a seizure risk."
    },
    {
     "t": "A slow, spinning transition that takes five seconds between every slide",
     "why": "Five seconds between every slide wastes time, and the spinning pulls attention away from the content."
    }
   ]
  },
  {
   "id": "t1u10-q27",
   "lesson": "t1u10-l3",
   "level": 3,
   "q": "Fatima’s slide shows a stock photo of a smiling team in suits beside her point about volunteer schedules. What is the best advice?",
   "options": [
    {
     "t": "Replace it with a visual that shows the point, or leave space",
     "ok": true,
     "why": "A simple schedule diagram, for example, would show Fatima’s point. Decorative pictures can pull attention away from the message, so a relevant visual or some white space works better."
    },
    {
     "t": "Keep it, because any photo makes slides more memorable for people",
     "why": "A picture that has nothing to do with the point doesn’t help people remember it, and it can distract them."
    },
    {
     "t": "Add three more stock photos for balance",
     "why": "One decorative photo already distracts people, and three more would make it worse."
    },
    {
     "t": "Animate the photo to spin in",
     "why": "If the photo spins in, people pay even more attention to a picture that doesn’t matter."
    }
   ]
  },
  {
   "id": "t1u10-q28",
   "lesson": "t1u10-l11",
   "level": 1,
   "q": "What does PowerPoint’s presenter view show on the presenter’s screen?",
   "options": [
    {
     "t": "The current slide, the next slide, speaker notes and a timer",
     "ok": true,
     "why": "The presenter also sees the time of day and tools such as a pen and a black-screen button. The audience sees only the slide."
    },
    {
     "t": "Only the current slide, exactly as the audience sees it on the big screen",
     "why": "The audience sees only the current slide, but the presenter gets more than that."
    },
    {
     "t": "The slide master for editing",
     "why": "You edit the master in Slide Master view, not while you’re presenting."
    },
    {
     "t": "The audience’s webcams",
     "why": "You’d see the audience’s webcams in the meeting app, not in presenter view."
    }
   ]
  },
  {
   "id": "t1u10-q29",
   "lesson": "t1u10-l4",
   "level": 1,
   "q": "Which kind of speaker notes usually works best?",
   "options": [
    {
     "t": "Short prompts: the point, an example, a number",
     "ok": true,
     "why": "With short prompts, you can glance down and keep talking. You could also add the link to the next slide. If you have a full script, you’ll be tempted to read it."
    },
    {
     "t": "A full word-for-word script written out for every slide",
     "why": "A script usually sounds flat when you read it aloud, and it’s easy to lose your place."
    },
    {
     "t": "A copy of the slide text",
     "why": "You can already see the slide, so a copy of its text doesn’t help you."
    },
    {
     "t": "Private comments about audience members",
     "why": "Notes travel with the file, and other people may see them. Never write anything there that you wouldn’t say."
    }
   ]
  },
  {
   "id": "t1u10-q30",
   "lesson": "t1u10-l11",
   "level": 1,
   "q": "What does LibreOffice Impress need before its Presenter Console appears?",
   "options": [
    {
     "t": "Two displays connected (one can be the laptop’s own screen)",
     "ok": true,
     "why": "LibreOffice’s help says that the console works only when two displays are connected."
    },
    {
     "t": "An internet connection",
     "why": "The console runs on your own computer, so it doesn’t need the internet."
    },
    {
     "t": "A paid license",
     "why": "LibreOffice is free, and that includes the Presenter Console."
    },
    {
     "t": "A Microsoft account",
     "why": "You don’t need a Microsoft account for LibreOffice."
    }
   ]
  },
  {
   "id": "t1u10-q31",
   "lesson": "t1u10-l12",
   "level": 2,
   "q": "Sione has one screen and presents online. What should he share?",
   "options": [
    {
     "t": "A window running the slide show, not his whole screen",
     "ok": true,
     "why": "In PowerPoint, for example, Sione can use the “Browsed by an individual (window)” mode. If he shares only that window, nobody sees his notifications or private windows, and he can still see the meeting."
    },
    {
     "t": "His entire screen, with email open in case questions arrive",
     "why": "People would see everything on his screen, including any messages that pop up."
    },
    {
     "t": "Presenter view, so people can read his notes",
     "why": "The notes are only for Sione, and in presenter view the slide looks small."
    },
    {
     "t": "Nothing; he should describe the slides aloud",
     "why": "If he only describes the slides, people lose the visual aid completely."
    }
   ]
  },
  {
   "id": "t1u10-q32",
   "lesson": "t1u10-l12",
   "level": 2,
   "q": "What do PowerPoint’s live subtitles need to work well?",
   "options": [
    {
     "t": "A reliable internet connection and a good microphone",
     "ok": true,
     "why": "Your speech is sent to Microsoft’s cloud speech service, which writes the subtitles, so you need the internet. Microsoft also recommends a headset microphone."
    },
    {
     "t": "Nothing special, because they work offline on any computer",
     "why": "The subtitles come from a cloud service, so they don’t work offline."
    },
    {
     "t": "A second monitor",
     "why": "Live subtitles work with only one screen."
    },
    {
     "t": "A slide master with captions turned on",
     "why": "You turn subtitles on in Subtitle Settings, not in the slide master."
    }
   ]
  },
  {
   "id": "t1u10-q33",
   "lesson": "t1u10-l4",
   "level": 3,
   "q": "Amara is very nervous before a talk. Which plan has the best support behind it?",
   "options": [
    {
     "t": "Rehearse aloud, learn the first minute well, and call the feeling excitement",
     "ok": true,
     "why": "When Amara rehearses aloud, the talk becomes familiar, and a well-learned first minute helps when nerves are strongest. In one study, people who said “I am excited” came across better."
    },
    {
     "t": "Avoid rehearsing so she doesn’t overthink it",
     "why": "If she skips rehearsal, she’ll find the problems when she’s already in front of the audience."
    },
    {
     "t": "Memorize every word so she never has to think",
     "why": "If she memorizes every word, one forgotten sentence can stop her."
    },
    {
     "t": "Tell herself to calm down until her heart slows",
     "why": "It’s hard to force yourself to be calm when you’re nervous. In the study, people did better when they called the feeling excitement than when they told themselves to calm down."
    }
   ]
  },
  {
   "id": "t1u10-q34",
   "lesson": "t1u10-l12",
   "level": 3,
   "q": "Halfway through an online talk, Oluwaseun’s audience hears no sound from his video. He is sharing a window in Google Meet. What is the likely fix?",
   "options": [
    {
     "t": "Share the sound too: present a tab or turn on system audio",
     "ok": true,
     "why": "If you present a Chrome tab in Meet, the tab’s sound is shared too. Google’s help says that for a window or the full screen, you need to turn on system audio."
    },
    {
     "t": "Turn up the volume on his own laptop so the audience can hear",
     "why": "However loud the video is on his laptop, the audience can’t hear sound that isn’t being shared."
    },
    {
     "t": "Switch to presenter view",
     "why": "Presenter view doesn’t send any sound to the meeting."
    },
    {
     "t": "Add captions to the video",
     "why": "Captions are helpful, but the audience still wouldn’t hear the video."
    }
   ]
  },
  {
   "id": "t1u10-q35",
   "lesson": "t1u10-l11",
   "level": 2,
   "q": "Why repeat or rephrase an audience question before answering?",
   "options": [
    {
     "t": "So everyone, including remote listeners, hears the question",
     "ok": true,
     "why": "Microphones often miss questions from the audience, and people at the back may not hear them. If you repeat the question, everyone in the room, online and on the recording knows what was asked."
    },
    {
     "t": "To use up time",
     "why": "It only takes a moment to repeat a question, and you do it for the listeners."
    },
    {
     "t": "Because you must never answer the first time",
     "why": "No rule says you have to wait. Speakers repeat a question to make things clear."
    },
    {
     "t": "To change the question into an easier one that you can answer",
     "why": "When you rephrase a question, it should still mean the same. Don’t use it to dodge the question."
    }
   ]
  },
  {
   "id": "t1u10-q36",
   "lesson": "t1u10-l12",
   "level": 3,
   "q": "Mei’s talk uses Keynote, and a colleague who is hard of hearing will join online. What is the best way to provide live captions?",
   "options": [
    {
     "t": "Use the meeting app’s live captions, plus key terms on slides",
     "ok": true,
     "why": "Keynote has no built-in live captions, but most meeting apps do, and everyone in the meeting can turn them on. The computer’s own captions are another option. Written names and terms help when the captions get them wrong."
    },
    {
     "t": "Turn on Keynote’s Subtitle Settings before the meeting starts",
     "why": "Subtitle Settings belongs to PowerPoint. Keynote doesn’t have built-in live captions."
    },
    {
     "t": "Speak more slowly and skip captions",
     "why": "It helps a little if Mei speaks more slowly, but with captions her colleague can read what she says."
    },
    {
     "t": "Send the slides afterward only",
     "why": "The slides are useful afterward, but her colleague would miss the talk itself."
    }
   ]
  },
  {
   "id": "t1u10-q37",
   "lesson": "t1u10-l5",
   "level": 1,
   "q": "Where is PowerPoint’s accessibility checker?",
   "options": [
    {
     "t": "Review → Check Accessibility",
     "ok": true,
     "why": "Check Accessibility opens the Accessibility pane in desktop PowerPoint and PowerPoint for the web. The checker also runs in the background."
    },
    {
     "t": "Design → Slide Size",
     "why": "Slide Size is where you set the aspect ratio."
    },
    {
     "t": "Slide Show → Rehearse Timings",
     "why": "Rehearse Timings records how long you take when you practice."
    },
    {
     "t": "View → Slide Master",
     "why": "Slide Master is where you edit the deck’s design."
    }
   ]
  },
  {
   "id": "t1u10-q38",
   "lesson": "t1u10-l5",
   "level": 1,
   "q": "Why should every slide have a unique title, even if it is hidden?",
   "options": [
    {
     "t": "Screen reader users move through a deck by slide titles",
     "ok": true,
     "why": "If titles are missing or all the same, these users get lost. Microsoft recommends a unique, descriptive title on every slide. If your design has no room for it, you can move the title off the slide."
    },
    {
     "t": "Titles make the file smaller",
     "why": "Titles make almost no difference to the size of the file."
    },
    {
     "t": "Apps won’t save a deck without titles",
     "why": "Apps will save a deck without titles, but it’s less accessible and harder to move around in."
    },
    {
     "t": "Titles are needed for slide transitions and animations to work",
     "why": "Transitions work even if a slide has no title."
    }
   ]
  },
  {
   "id": "t1u10-q39",
   "lesson": "t1u10-l5",
   "level": 1,
   "q": "What usually decides the order in which a screen reader reads objects on a slide?",
   "options": [
    {
     "t": "The order in which the objects were added to the slide",
     "ok": true,
     "why": "This order may not match what you see on the slide. You can check it in the Reading Order pane in desktop PowerPoint, or add your objects in a sensible order."
    },
    {
     "t": "Their position on the slide, from top to bottom and left to right",
     "why": "A screen reader doesn’t go by where things are on the slide."
    },
    {
     "t": "Their color",
     "why": "The color of an object makes no difference to a screen reader."
    },
    {
     "t": "Their size, largest first",
     "why": "A screen reader doesn’t go by the size of the objects."
    }
   ]
  },
  {
   "id": "t1u10-q40",
   "lesson": "t1u10-l10",
   "level": 2,
   "q": "About how big is a 40-second video that plays at 20 megabits per second?",
   "options": [
    {
     "t": "About 100 MB",
     "ok": true,
     "why": "First, 40 seconds × 20 megabits per second = 800 megabits. There are 8 bits in a byte, so 800 ÷ 8 = 100 megabytes."
    },
    {
     "t": "About 800 MB",
     "why": "You found the number of megabits, which is 800. Now divide by 8 to get megabytes."
    },
    {
     "t": "About 2.5 MB",
     "why": "You divided the bit rate by 8, but you also need to multiply by the 40 seconds."
    },
    {
     "t": "About 5 MB",
     "why": "You divided the 40 seconds by 8, but you also need the bit rate of 20 megabits per second."
    }
   ]
  },
  {
   "id": "t1u10-q41",
   "lesson": "t1u10-l13",
   "level": 2,
   "q": "Which is a good reason to share a PDF rather than a live link?",
   "options": [
    {
     "t": "You want a fixed final version that opens anywhere",
     "ok": true,
     "why": "A PDF keeps the layout and fonts, and nobody can edit it by accident. A link is better when people need the latest version or when you want to control access."
    },
    {
     "t": "You want several people editing together this week",
     "why": "To edit together, people need a shared link with edit permission."
    },
    {
     "t": "You want the animations to play",
     "why": "Animations and videos don’t play in a PDF."
    },
    {
     "t": "You want to update it later and have everyone see the change",
     "why": "A PDF stays as it was on the day you saved it. Only a live link shows later changes."
    }
   ]
  },
  {
   "id": "t1u10-q42",
   "lesson": "t1u10-l2",
   "level": 2,
   "q": "What happens when a 4:3 deck is shown on a 16:9 screen?",
   "options": [
    {
     "t": "The whole slide shows, with empty bands at the left and right",
     "ok": true,
     "why": "The slide fills the height of the screen and keeps its shape, so there’s empty space at the sides. Nothing is cut off or stretched."
    },
    {
     "t": "The top and bottom of each slide are cut off to fill the screen",
     "why": "Slides apps shrink or enlarge a slide until it fits. They don’t cut parts off."
    },
    {
     "t": "The text is stretched sideways",
     "why": "The slide keeps its proportions, so the text isn’t stretched."
    },
    {
     "t": "The deck refuses to play",
     "why": "A deck still plays when its shape doesn’t match the screen."
    }
   ]
  },
  {
   "id": "t1u10-q43",
   "lesson": "t1u10-l5",
   "level": 3,
   "q": "Kenji’s line chart shows two stores, one as a blue line and one as an orange line. It will be printed in black and white. What is the best fix?",
   "options": [
    {
     "t": "Label each line directly and make one of them dashed",
     "ok": true,
     "why": "A direct label or a dashed line is a second signal besides color. People can still see it in a grayscale printout, and it helps people with color vision deficiency."
    },
    {
     "t": "Make both colors brighter",
     "why": "In black and white, bright blue and bright orange can still look alike."
    },
    {
     "t": "Add a color legend in the corner",
     "why": "To use a legend, people still have to tell the colors apart."
    },
    {
     "t": "Use two shades of blue instead",
     "why": "Two shades of blue are even harder to tell apart than blue and orange."
    }
   ]
  },
  {
   "id": "t1u10-q44",
   "lesson": "t1u10-l13",
   "level": 3,
   "q": "Ana will email her deck to another organization. What should she check that people often forget?",
   "options": [
    {
     "t": "The speaker notes, comments and hidden slides",
     "ok": true,
     "why": "Notes, comments and hidden slides travel with the file, so the other organization could read private remarks. PowerPoint’s Inspect Document can find and remove them."
    },
    {
     "t": "Whether the transitions are all the same style",
     "why": "It’s nice when transitions match, but it isn’t a risk if they don’t."
    },
    {
     "t": "Whether the file name is in capitals",
     "why": "A file name in capitals won’t cause Ana any trouble here."
    },
    {
     "t": "Whether the slide numbers start at 1",
     "why": "Slide numbers are a small detail, and they don’t put privacy or accessibility at risk."
    }
   ]
  },
  {
   "id": "t1u10-q45",
   "lesson": "t1u10-l5",
   "level": 3,
   "q": "Lucía made her deck in Google Slides and wants a quick accessibility check. What should she know?",
   "options": [
    {
     "t": "It has no built-in checker, so she must check by hand",
     "ok": true,
     "why": "Google Slides has no accessibility checker, so Lucía should go through titles, alt text, contrast, color use and link text herself. Google’s help covers alt text, contrast and links but doesn’t offer a checker."
    },
    {
     "t": "She can run Review → Check Accessibility in Google Slides",
     "why": "You’ll find that menu in PowerPoint, but Google Slides doesn’t have it."
    },
    {
     "t": "Google Slides decks are automatically accessible",
     "why": "No app makes a deck accessible automatically. It depends on how you build it."
    },
    {
     "t": "Accessibility checks only matter for printed handouts",
     "why": "These checks matter most for people who use the deck on a screen, such as people with a screen reader."
    }
   ]
  },
  {
   "id": "t1u10-q46",
   "lesson": "t1u10-l1",
   "level": 2,
   "q": "Which purpose is written from the audience’s side?",
   "options": [
    {
     "t": "After the talk, at least ten parents sign up to help at the fair",
     "ok": true,
     "why": "This purpose says what the audience should do after the talk, and you can check whether it happened."
    },
    {
     "t": "I will talk about the school fair",
     "why": "Here, the speaker says what they’ll do, but we don’t learn what should change for the audience."
    },
    {
     "t": "To show my slides about the fair",
     "why": "You show slides to reach your purpose, so showing them can’t be the purpose itself."
    },
    {
     "t": "To cover the full history of the fair, from its first year to today",
     "why": "“Covering” a topic doesn’t say what should change for the audience, and they may not need the full history."
    }
   ]
  },
  {
   "id": "t1u10-q47",
   "lesson": "t1u10-l1",
   "level": 3,
   "q": "Hana tries to say her main message in one breath. It takes three sentences about two different changes. What does this suggest?",
   "options": [
    {
     "t": "The talk has two messages: she should choose one, or plan two talks",
     "ok": true,
     "why": "A main message fits in one sentence. If Hana needs to explain two changes, she probably has two messages competing for attention."
    },
    {
     "t": "She should speak faster",
     "why": "Even if Hana speaks faster, she still has two messages."
    },
    {
     "t": "She needs more slides, so that both changes can fit into the same talk",
     "why": "More slides would make the talk longer, but it wouldn’t be any clearer."
    },
    {
     "t": "A main message should be three sentences long",
     "why": "A main message is one sentence, a claim that people can repeat."
    }
   ]
  },
  {
   "id": "t1u10-q48",
   "lesson": "t1u10-l6",
   "level": 1,
   "q": "What goes in each box of a slide storyboard?",
   "options": [
    {
     "t": "A headline, a rough sketch of the visual, and what you will say",
     "ok": true,
     "why": "With these three things, you can test your story before you build any slides."
    },
    {
     "t": "The final fonts and colors",
     "why": "You choose the design later, once the story works."
    },
    {
     "t": "Every word of the talk",
     "why": "In a storyboard, you write one line about what you’ll say. You don’t need the full script."
    },
    {
     "t": "Only the slide number",
     "why": "From a number alone, you can’t tell whether the story works."
    }
   ]
  },
  {
   "id": "t1u10-q49",
   "lesson": "t1u10-l6",
   "level": 2,
   "q": "Which close gives the clearest call to action for a talk about a new room-booking system?",
   "options": [
    {
     "t": "“Book your next meeting room in the new system before Friday.”",
     "ok": true,
     "why": "People know what to do, where to do it and by when."
    },
    {
     "t": "“Thank you for listening.”",
     "why": "It’s polite to thank people, but they still don’t know what to do next."
    },
    {
     "t": "“Any questions?”",
     "why": "Questions can come afterward, but they don’t tell people what to do."
    },
    {
     "t": "“The new system has many useful features.”",
     "why": "This sentence praises the system, but it doesn’t ask people to do anything."
    }
   ]
  },
  {
   "id": "t1u10-q50",
   "lesson": "t1u10-l7",
   "level": 1,
   "q": "In a slides app, what is the slide list?",
   "options": [
    {
     "t": "Small pictures of every slide, in order; you can drag them to reorder",
     "ok": true,
     "why": "The small pictures (thumbnails) show the whole deck. If you drag one, that slide moves."
    },
    {
     "t": "A list of the fonts in the deck",
     "why": "You choose fonts in the theme or with the text tools."
    },
    {
     "t": "A list of the people who can open and edit the deck, with their roles",
     "why": "You can see who has access in the sharing settings."
    },
    {
     "t": "The speaker notes for each slide",
     "why": "The notes have their own area under the slide."
    }
   ]
  },
  {
   "id": "t1u10-q51",
   "lesson": "t1u10-l7",
   "level": 2,
   "q": "Priya wants a new slide that looks just like slide 4, but with a different photo. What is the quickest way?",
   "options": [
    {
     "t": "Duplicate slide 4, then replace the photo on the copy",
     "ok": true,
     "why": "The copy keeps the layout and the text, so Priya only has to change the photo."
    },
    {
     "t": "Start a blank slide and rebuild everything",
     "why": "Rebuilding the slide works, but it takes longer, and the two slides may not match."
    },
    {
     "t": "Copy the whole deck",
     "why": "If she copies the whole deck, she gets a second deck, and she only needs one more slide."
    },
    {
     "t": "Take a screenshot of slide 4 and paste it as a picture",
     "why": "Text in a screenshot is part of a picture, so Priya can’t edit it and screen readers can’t read it."
    }
   ]
  },
  {
   "id": "t1u10-q52",
   "lesson": "t1u10-l7",
   "level": 1,
   "q": "When you play a deck full screen, who sees the speaker notes?",
   "options": [
    {
     "t": "Not the audience: only you, under the slide while you edit",
     "ok": true,
     "why": "The audience sees only the slides, without your notes. But if you give someone the file, they can read them."
    },
    {
     "t": "Everyone, under each slide",
     "why": "When you play the deck full screen, the notes never appear on the slides."
    },
    {
     "t": "Nobody, ever, not even people who open the deck as a shared file",
     "why": "Notes are saved in the file, so anyone who gets the file can read them."
    },
    {
     "t": "Only people watching online",
     "why": "People online see what you share, and you should share only the slides."
    }
   ]
  },
  {
   "id": "t1u10-q53",
   "lesson": "t1u10-l7",
   "level": 3,
   "q": "Lucía asks an AI tool to draft her slides. It adds: “Studies show 87% of volunteers quit within a year.” What should she do?",
   "options": [
    {
     "t": "Find the study behind it, or remove the number",
     "ok": true,
     "why": "AI tools can make up figures. If Lucía puts a number on a slide, she needs a source she can name."
    },
    {
     "t": "Keep it, because the tool must have checked it",
     "why": "AI drafting tools don’t check their facts for you."
    },
    {
     "t": "Round it to 90% so it is easier to remember",
     "why": "If nobody has checked the number, rounding it doesn’t make it true."
    },
    {
     "t": "Keep it and add “Source: AI” under it",
     "why": "An AI tool doesn’t count as evidence. Lucía needs the original study."
    }
   ]
  },
  {
   "id": "t1u10-q54",
   "lesson": "t1u10-l7",
   "level": 2,
   "q": "You have just built your slides from a storyboard. What is a good next step?",
   "options": [
    {
     "t": "Play the deck from the start to check the headlines and the order",
     "ok": true,
     "why": "When you see the deck as the audience will, you notice headlines that are too long and slides in the wrong place."
    },
    {
     "t": "Add an animation to every slide",
     "why": "Your slides don’t need movement, and adding it doesn’t tell you whether the story works."
    },
    {
     "t": "Email the deck to everyone right away",
     "why": "You haven’t checked or rehearsed the deck yet, so it’s too early to send it."
    },
    {
     "t": "Throw the storyboard away",
     "why": "You can still use the storyboard to check the order and to rehearse."
    }
   ]
  },
  {
   "id": "t1u10-q55",
   "lesson": "t1u10-l7",
   "level": 1,
   "q": "Where should the headline from each storyboard box go?",
   "options": [
    {
     "t": "Into the slide’s title box (“Click to add title”)",
     "ok": true,
     "why": "In the title box, the headline becomes the slide’s real title, and it follows the theme."
    },
    {
     "t": "Into the speaker notes",
     "why": "Your notes are for what you’ll say. The audience needs to see the headline."
    },
    {
     "t": "Into a small text box at the bottom of the slide",
     "why": "If you draw a text box yourself, the app doesn’t treat it as the slide’s title."
    },
    {
     "t": "Into the deck’s file name",
     "why": "The file name is for the whole deck, but each storyboard box belongs to one slide."
    }
   ]
  },
  {
   "id": "t1u10-q56",
   "lesson": "t1u10-l2",
   "level": 1,
   "q": "What is a placeholder?",
   "options": [
    {
     "t": "A box from the slide’s layout, such as “Click to add title”, that follows the theme",
     "ok": true,
     "why": "When you change the layout or theme, the text or picture in a placeholder moves and changes its style too."
    },
    {
     "t": "A blank slide kept for later",
     "why": "A slide that you keep empty for later is only a blank slide. A placeholder is something on a slide."
    },
    {
     "t": "A text box you draw anywhere on the slide",
     "why": "If you draw a box yourself, it isn’t part of the layout, and it keeps its own style."
    },
    {
     "t": "A temporary file name",
     "why": "You find placeholders on slides. They have nothing to do with file names."
    }
   ]
  },
  {
   "id": "t1u10-q57",
   "lesson": "t1u10-l2",
   "level": 3,
   "q": "On several slides, Hana needs two photos side by side with a title. She keeps dragging boxes into place by hand. What is the better approach?",
   "options": [
    {
     "t": "Use a two-column or comparison layout for those slides",
     "ok": true,
     "why": "With a layout, the boxes are in the same place every time, and the title stays in its placeholder."
    },
    {
     "t": "Draw new text boxes on each slide",
     "why": "Boxes that you draw yourself end up out of line, and they don’t follow theme changes."
    },
    {
     "t": "Make the photos smaller so they fit anywhere",
     "why": "Smaller photos would still need to be lined up by hand on every slide."
    },
    {
     "t": "Change the theme for each of those slides",
     "why": "A deck needs one theme. If Hana mixes several, the slides won’t match."
    }
   ]
  },
  {
   "id": "t1u10-q58",
   "lesson": "t1u10-l3",
   "level": 2,
   "q": "Which is a complete one-line image credit?",
   "options": [
    {
     "t": "Photo: “Night market” by A. Mensah, Wikimedia Commons, CC BY 4.0",
     "ok": true,
     "why": "This credit has the title, author, source and license, so all four parts of TASL are there."
    },
    {
     "t": "Photo from Google",
     "why": "Google is a search engine, so it isn’t the source. The title, author and license are missing too."
    },
    {
     "t": "© the internet",
     "why": "“The internet” doesn’t tell anyone who made the picture, where it’s from or which license it has."
    },
    {
     "t": "Photo: Wikimedia Commons",
     "why": "The credit names the source, but the title, author and license are missing."
    }
   ]
  },
  {
   "id": "t1u10-q59",
   "lesson": "t1u10-l3",
   "level": 2,
   "q": "What should you do about alt text for a purely decorative leaf border?",
   "options": [
    {
     "t": "Mark it as decorative, so screen readers skip it",
     "ok": true,
     "why": "The border has no meaning, so reading it aloud would only slow listeners down."
    },
    {
     "t": "Write “Border” as the alt text",
     "why": "Listeners would hear “Border” on every slide and learn nothing from it."
    },
    {
     "t": "Write “An image of a border with green leaves”",
     "why": "Listeners would lose time on a detailed description of something that’s only decoration."
    },
    {
     "t": "Keep whatever description the app wrote automatically",
     "why": "Screen readers would still read the automatic description aloud. Mark the border as decorative instead."
    }
   ]
  },
  {
   "id": "t1u10-q60",
   "lesson": "t1u10-l9",
   "level": 1,
   "q": "Which chart usually suits change over time, such as visitors each month?",
   "options": [
    {
     "t": "A line chart",
     "ok": true,
     "why": "With a line, people can see at a glance how the numbers rise and fall from month to month."
    },
    {
     "t": "A pie chart",
     "why": "A pie chart shows the parts of a whole at one moment. It can’t show change over time."
    },
    {
     "t": "A 3D chart",
     "why": "A 3D effect changes how big things look, so the values are harder to compare."
    },
    {
     "t": "A table of every daily figure",
     "why": "A table like this has too much detail for a slide, and people would miss the trend."
    }
   ]
  },
  {
   "id": "t1u10-q61",
   "lesson": "t1u10-l9",
   "level": 2,
   "q": "Why remove the legend from a slide chart with only one set of bars?",
   "options": [
    {
     "t": "There is nothing to tell apart, so it only adds clutter",
     "ok": true,
     "why": "With one set of bars, the headline and labels already say everything a legend would say."
    },
    {
     "t": "Legends break WCAG rules",
     "why": "WCAG doesn’t forbid legends."
    },
    {
     "t": "Legends make the file much bigger",
     "why": "A legend adds almost nothing to the size of the file."
    },
    {
     "t": "Slides apps can’t show legends",
     "why": "Slides apps can show legends, but on a slide you often don’t need one."
    }
   ]
  },
  {
   "id": "t1u10-q62",
   "lesson": "t1u10-l9",
   "level": 3,
   "q": "Kenji’s bar chart compares two teams. The vertical axis starts at 90, so a 2-point difference looks huge. What should he do?",
   "options": [
    {
     "t": "Start the bars at zero, or state the small difference plainly",
     "ok": true,
     "why": "When bars don’t start at zero, small differences look much bigger than they are, and the whole room is misled."
    },
    {
     "t": "Keep it, because it makes the point more dramatic and memorable",
     "why": "If a chart exaggerates, it’s misleading, even when the numbers are real."
    },
    {
     "t": "Make it 3D so the bars look solid",
     "why": "A 3D effect distorts the sizes even more."
    },
    {
     "t": "Remove the axis labels so nobody notices",
     "why": "If Kenji hides the scale, the chart becomes even more misleading."
    }
   ]
  },
  {
   "id": "t1u10-q63",
   "lesson": "t1u10-l9",
   "level": 2,
   "q": "Which helps a diagram of a four-step process most?",
   "options": [
    {
     "t": "Four labeled boxes joined by arrows that all point one way",
     "ok": true,
     "why": "People can see the order at a glance when the labels are short and the arrows all point one way."
    },
    {
     "t": "Twelve boxes so nothing is left out",
     "why": "Nobody can take in twelve boxes at a glance. The details can go in a handout."
    },
    {
     "t": "A different icon style for each step",
     "why": "Mixed icon styles look like a mistake, and they distract people from the steps."
    },
    {
     "t": "Arrows pointing both ways for decoration",
     "why": "Arrows show which step comes next. If they point both ways, the order isn’t clear."
    }
   ]
  },
  {
   "id": "t1u10-q64",
   "lesson": "t1u10-l10",
   "level": 1,
   "q": "What is a caption file?",
   "options": [
    {
     "t": "A text file of the spoken words, with the time each line appears",
     "ok": true,
     "why": "Caption files come in formats such as WebVTT and SRT. Some apps use them to show captions on a video."
    },
    {
     "t": "A smaller, compressed copy of the video, made for slow connections",
     "why": "Making a video smaller is called compression, and it can even remove caption files."
    },
    {
     "t": "The one-line credit under a picture",
     "why": "The line under a picture that says who made it is an image credit."
    },
    {
     "t": "The speaker notes for a slide",
     "why": "Speaker notes are for the presenter, and they never appear on the video."
    }
   ]
  },
  {
   "id": "t1u10-q65",
   "lesson": "t1u10-l10",
   "level": 2,
   "q": "Ana embeds a 30-second clip that plays at 8 megabits per second. Roughly how much does it add to her deck?",
   "options": [
    {
     "t": "About 30 MB",
     "ok": true,
     "why": "First, 30 seconds × 8 Mbps = 240 megabits. There are 8 bits in a byte, so 240 ÷ 8 = 30 megabytes."
    },
    {
     "t": "About 240 MB",
     "why": "You found the number of megabits, which is 240. Now divide by 8 to get megabytes."
    },
    {
     "t": "About 4 MB",
     "why": "You divided the 30 seconds by 8, but you also need the bit rate."
    },
    {
     "t": "About 1 MB",
     "why": "You divided 8 Mbps by 8, but you also need to multiply by the 30 seconds."
    }
   ]
  },
  {
   "id": "t1u10-q66",
   "lesson": "t1u10-l4",
   "level": 2,
   "q": "Why do many speakers write the opening of a talk in full, but only prompts for the rest?",
   "options": [
    {
     "t": "Nerves are strongest at the start, and a practiced opening helps",
     "ok": true,
     "why": "Nerves are strongest in the first minute. After that, prompts are enough, and the talk sounds more natural."
    },
    {
     "t": "Audiences only listen to the first minute",
     "why": "People listen to the whole talk. The opening matters most because of the speaker’s nerves."
    },
    {
     "t": "Slides apps only allow full sentences on the first slide",
     "why": "You can write anything you like in the notes of any slide."
    },
    {
     "t": "Prompts are not allowed in the opening",
     "why": "No rule forbids prompts in the opening. Many speakers choose full sentences there because it helps with nerves."
    }
   ]
  },
  {
   "id": "t1u10-q67",
   "lesson": "t1u10-l4",
   "level": 3,
   "q": "Sione’s slot is 10 minutes, with 2 minutes kept for questions. His timed rehearsal took 9 minutes 30 seconds. What should he do?",
   "options": [
    {
     "t": "Cut about a minute and a half of content",
     "ok": true,
     "why": "Sione has 10 − 2 = 8 minutes to talk. His rehearsal took 9.5 minutes, and 9.5 − 8 = 1.5, so he’s a minute and a half over."
    },
    {
     "t": "Nothing, because 9 minutes 30 seconds fits a 10-minute slot",
     "why": "You forgot the 2 minutes that he’s keeping for questions."
    },
    {
     "t": "Speak faster on the day",
     "why": "A rushed talk is hard to follow, and this one would still be too long."
    },
    {
     "t": "Cut 30 seconds",
     "why": "You compared his rehearsal with the whole slot. Compare it with the time he has for talking."
    }
   ]
  },
  {
   "id": "t1u10-q68",
   "lesson": "t1u10-l4",
   "level": 1,
   "q": "What does a video of your rehearsal show best?",
   "options": [
    {
     "t": "Habits you don’t notice while speaking, such as filler words and speed",
     "ok": true,
     "why": "You don’t hear your own “um”s while you’re talking, but in a recording they’re obvious."
    },
    {
     "t": "Whether your slides have alt text",
     "why": "To check the alt text, you look in the deck. A video of you speaking won’t show it."
    },
    {
     "t": "How big the deck file is",
     "why": "A rehearsal tells you nothing about the size of the file."
    },
    {
     "t": "Whether the audience will agree with you",
     "why": "You’ll only find that out from a real audience."
    }
   ]
  },
  {
   "id": "t1u10-q69",
   "lesson": "t1u10-l11",
   "level": 1,
   "q": "What does Mirror (Duplicate) do when a projector is connected?",
   "options": [
    {
     "t": "It shows the same picture on the laptop and the projector",
     "ok": true,
     "why": "Both screens show the same thing, so you can’t keep your notes on the laptop only."
    },
    {
     "t": "It shows notes on the laptop and the slide on the projector",
     "why": "For notes on one screen and the slide on the other, you need Extend."
    },
    {
     "t": "It turns the laptop screen off",
     "why": "The setting that turns the laptop screen off is called “Second screen only”."
    },
    {
     "t": "It flips the slide left to right",
     "why": "“Mirror” means that both screens show the same picture. Nothing is reversed."
    }
   ]
  },
  {
   "id": "t1u10-q70",
   "lesson": "t1u10-l11",
   "level": 1,
   "q": "On a Windows 11 laptop, which keys open the panel for choosing Duplicate or Extend?",
   "options": [
    {
     "t": "Win + P",
     "ok": true,
     "why": "Win + P opens the Project panel, where you can choose PC screen only, Duplicate, Extend or Second screen only."
    },
    {
     "t": "Win + L",
     "why": "Win + L locks the computer."
    },
    {
     "t": "Ctrl + P",
     "why": "In most apps, Ctrl + P prints."
    },
    {
     "t": "Alt + Tab",
     "why": "Alt + Tab switches between open windows."
    }
   ]
  },
  {
   "id": "t1u10-q71",
   "lesson": "t1u10-l11",
   "level": 3,
   "q": "After Mei gives her talk to a friend, the friend says the main message was “the garden needs money”. Mei’s message was about volunteers. What should she do?",
   "options": [
    {
     "t": "Make the message clearer and say it at the start and at the close",
     "ok": true,
     "why": "If a listener can’t repeat Mei’s message, she needs to make it clearer and say it more than once."
    },
    {
     "t": "Nothing: one listener’s view doesn’t matter",
     "why": "Her friend is a real listener, and other people may hear the same thing, so this is useful to know."
    },
    {
     "t": "Add more slides about money",
     "why": "More slides about money would take the talk even further from her message about volunteers."
    },
    {
     "t": "Speak louder next time",
     "why": "Her friend heard her well enough, but Mei’s real message didn’t come through."
    }
   ]
  },
  {
   "id": "t1u10-q72",
   "lesson": "t1u10-l12",
   "level": 1,
   "q": "What does Do not disturb do during a talk?",
   "options": [
    {
     "t": "It silences notifications, so nothing pops up while you share",
     "ok": true,
     "why": "Your messages still arrive, and you’ll see them when you turn Do not disturb off."
    },
    {
     "t": "It blocks the internet",
     "why": "If it blocked the internet, your online meeting would stop working."
    },
    {
     "t": "It deletes new messages",
     "why": "Do not disturb only silences notifications. It doesn’t delete anything."
    },
    {
     "t": "It hides your camera from the meeting",
     "why": "To turn off your camera, you use its own button in the meeting app."
    }
   ]
  },
  {
   "id": "t1u10-q73",
   "lesson": "t1u10-l12",
   "level": 2,
   "q": "Lucía has just started sharing her slides in an online meeting. What should she do before her first sentence?",
   "options": [
    {
     "t": "Ask one person whether they can see the first slide",
     "ok": true,
     "why": "If the wrong window is shared or the picture is frozen, Lucía finds out before the talk starts."
    },
    {
     "t": "Read the whole first slide aloud",
     "why": "Even if she reads the slide aloud, she won’t know what people can see."
    },
    {
     "t": "Turn her camera off to save bandwidth",
     "why": "With her camera off, she still doesn’t know whether people can see her slides."
    },
    {
     "t": "Apologize for any technical problems in advance, just in case",
     "why": "An apology makes a weak start, and she still doesn’t know whether people can see her slides."
    }
   ]
  },
  {
   "id": "t1u10-q74",
   "lesson": "t1u10-l5",
   "level": 2,
   "q": "Which link text is best on a slide?",
   "options": [
    {
     "t": "“Download the volunteer schedule”",
     "ok": true,
     "why": "The link says where it goes. It makes sense even when a screen reader reads it on its own."
    },
    {
     "t": "“Click here”",
     "why": "If you hear only “Click here”, you don’t know where the link goes."
    },
    {
     "t": "“https://example.org/files/sched_v3_final.pdf”",
     "why": "A long address is hard to listen to, and it doesn’t say what the file is."
    },
    {
     "t": "“More”",
     "why": "“More” of what? People can’t tell where the link goes."
    }
   ]
  },
  {
   "id": "t1u10-q75",
   "lesson": "t1u10-l13",
   "level": 1,
   "q": "What is lost when a deck is saved as a PDF?",
   "options": [
    {
     "t": "Animations, transitions, video and sound",
     "ok": true,
     "why": "A PDF is a fixed copy of each slide, so nothing moves or plays."
    },
    {
     "t": "The fonts",
     "why": "The fonts stay the same in a PDF. That’s one of its strengths."
    },
    {
     "t": "The layout of each slide",
     "why": "In a PDF, the layout of each slide stays the same."
    },
    {
     "t": "All the text",
     "why": "The text is still there, and screen readers can read it if the PDF is well made."
    }
   ]
  },
  {
   "id": "t1u10-q76",
   "lesson": "t1u10-l13",
   "level": 2,
   "q": "Mei’s deck is 62 MB, and her email service limits attachments to 25 MB. What is the best way to get it to a partner organization?",
   "options": [
    {
     "t": "Share a view-only link to the deck",
     "ok": true,
     "why": "There’s no attachment limit for a link, and the partner always sees the latest version."
    },
    {
     "t": "Rename the file so it ends in .pdf",
     "why": "A new name doesn’t change what kind of file it is or how big it is."
    },
    {
     "t": "Send it anyway; limits are rarely enforced",
     "why": "Email services do enforce their limits, so the message would bounce."
    },
    {
     "t": "Zip the file, which always makes photos much smaller",
     "why": "Photos are already compressed, so a zip file is hardly any smaller."
    }
   ]
  },
  {
   "id": "t1u10-q77",
   "lesson": "t1u10-l13",
   "level": 3,
   "q": "Tomás emailed final.pptx, then final2.pptx, then final-new.pptx. A colleague presented from final2. What would have prevented this?",
   "options": [
    {
     "t": "Sharing one live link to the deck instead of attachments",
     "ok": true,
     "why": "Everyone would have opened the same, current deck, and the older versions would still be in the version history."
    },
    {
     "t": "Using shorter file names",
     "why": "With short names, people still can’t tell which copy is current."
    },
    {
     "t": "Sending all three again",
     "why": "If he sends even more copies, people will be more confused."
    },
    {
     "t": "Adding more slides to the last version",
     "why": "His colleague opened the wrong copy, and more slides wouldn’t have changed that."
    }
   ]
  },
  {
   "id": "t1u10-q78",
   "lesson": "t1u10-l13",
   "level": 1,
   "q": "What is a handout?",
   "options": [
    {
     "t": "A version of the deck for people to keep or print, often with notes",
     "ok": true,
     "why": "In a handout, you can put the details that you took off the slides."
    },
    {
     "t": "The first slide of a deck",
     "why": "The first slide of a deck is called the title slide."
    },
    {
     "t": "A link that lets people edit the deck",
     "why": "A link that lets people change the deck is an edit link."
    },
    {
     "t": "A paper copy of only the speaker notes, which the speaker reads from",
     "why": "Speaker notes are for the presenter, and a handout is for the audience."
    }
   ]
  }
 ]
});
