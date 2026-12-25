/* Working with AI · Unit 2 · Asking clearly, and working in rounds */
ICA.addUnit({
  id:"t5u2",
  track:"t5",
  n:2,
  title:"Asking clearly, and working in rounds",
  icon:"💬",
  blurb:"A tool can only work with what you give it, and it fills every gap with something typical. In this unit you learn to ask clearly, show small examples, divide big tasks, and use your own documents. Then you judge a draft, steer it in rounds, and test your ideas without asking for a yes. Every request has a sample answer to judge, so you don’t need an AI account.",
  goals:[
    "Write a request with a goal, an audience, context and limits",
    "Use small examples to show a format, and notice what else they teach",
    "Divide a big task into steps that each have one job and one check",
    "Give a tool the right source material, and compare its answer with the source",
    "Judge a draft, give clear feedback, and know when to stop or start again",
    "Think first, then use a tool to find gaps and test your own ideas"
  ],
  read:[
    {book:"caw", where:"Section 6.1 “Emailing”: “Using AI to Help Write Emails”", note:"A short, practical view of AI in everyday work writing."},
    {book:"ics", where:"Chapter 2, Section 2.1 “Computational Thinking”: “Decomposition”", note:"Background for Lesson 3."}
  ],
  checkpoint:["t5u2-q02", "t5u2-q05", "t5u2-q07", "t5u2-q11", "t5u2-q15", "t5u2-q17", "t5u2-q21", "t5u2-q23", "t5u2-q27", "t5u2-q29", "t5u2-q32", "t5u2-q35"],
  cpBank:[
    {
      id:"t5u2-cp01",
      lesson:"t5u2-l1",
      level:1,
      q:"Someone types: “Write something about the swimming pool.” What is mainly missing?",
      options:[
        {t:"A polite greeting for the tool", why:"Being polite is fine, but a greeting doesn’t tell the tool anything about the text you need."},
        {t:"A role, such as “you are a writer”", why:"If you give the tool a role, it still doesn’t know what the text is for."},
        {t:"What readers should know or do", ok:true, why:"“Something about the pool” is only a topic. The tool also needs to know what readers should learn or do."},
        {t:"A longer sentence with more adjectives", why:"More adjectives won’t help if the goal and the facts are still missing."}
      ]
    },
    {
      id:"t5u2-cp02",
      lesson:"t5u2-l2",
      level:1,
      q:"What is the safest way to use an old invoice as an example?",
      options:[
        {t:"Leave everything in it, so the tool sees a real one", why:"The real details are private, and the tool may also copy them into the new invoice."},
        {t:"Replace the names, dates and prices with clear blanks", ok:true, why:"The tool can still see the format, but there’s no old or private fact left for it to copy."},
        {t:"Remove the format and keep only the names and prices", why:"The format is the useful part of the example, so you’d want to keep it."},
        {t:"Explain that the example is old and paste it unchanged", why:"Even with a warning, the tool may copy the old facts, and you’d be sharing private details."}
      ]
    },
    {
      id:"t5u2-cp03",
      lesson:"t5u2-l6",
      level:1,
      q:"Which question is most useful for testing a plan?",
      options:[
        {t:"“Can you see why this plan is so good?”", why:"This question already assumes that the plan is good, so the tool won’t look for problems."},
        {t:"“Could you write this plan more nicely?”", why:"You’d get nicer wording, but you still wouldn’t know if the plan works."},
        {t:"“You agree with this plan, don’t you?”", why:"A question like this invites the tool to say yes."},
        {t:"“What could make this plan fail this year?”", ok:true, why:"This question asks for risks. The other three ask for praise, agreement or nicer wording."}
      ]
    },
    {
      id:"t5u2-cp04",
      lesson:"t5u2-l3",
      level:2,
      q:"An office worker wants one request to read 40 comments, count the topics, choose the main problem and write a letter. What is the best first step?",
      options:[
        {t:"Write the letter first, so that the tone is clear", why:"The letter has to be about the main problem, and nobody has identified it yet."},
        {t:"Choose the main problem from the first comment", why:"One comment can’t show you which problem is the most common in all 40."},
        {t:"Sort the comments into topics, and check a sample", ok:true, why:"Sorting is one job, and you can check it. Everything later depends on it, so it’s a good place to start."},
        {t:"Ask for all of it twice, and use the longer answer", why:"If nobody has checked the answers, two of them are no better than one."}
      ]
    },
    {
      id:"t5u2-cp05",
      lesson:"t5u2-l4",
      level:2,
      q:"The source says: “The course is free for residents. Others pay 15.” The AI answer says: “The course is free.” What should you do before you use it?",
      options:[
        {t:"Add the condition, because visitors from elsewhere pay", ok:true, why:"The answer kept the first part of the rule and lost the second. Visitors from elsewhere would think they don’t have to pay."},
        {t:"Use the answer, because the word “free” is in the source", why:"The word “free” is in the source, but it’s only true for residents."},
        {t:"Throw away the source, because it has two prices", why:"The source is clear. It has two prices because there’s one rule for each group."},
        {t:"Ask for a friendlier answer, because it is too short", why:"A friendlier answer would still be missing the condition."}
      ]
    },
    {
      id:"t5u2-cp06",
      lesson:"t5u2-l5",
      level:2,
      q:"A draft has a wrong room number, a long introduction and two spelling mistakes. What should the first feedback be about?",
      options:[
        {t:"The introduction", why:"The introduction comes next, because it affects the length and order. Something else is more urgent."},
        {t:"The spelling mistakes", why:"Spelling is quick to fix at the end, and those sentences may change before then."},
        {t:"The general style", why:"Look at the style later, after the facts, the goal and the order."},
        {t:"The room number", ok:true, why:"Fix facts first. A wrong room number sends people to the wrong place."}
      ]
    },
    {
      id:"t5u2-cp07",
      lesson:"t5u2-l5",
      level:2,
      q:"After a second round, the opening of your notice is much better. The notice also says “free parking,” which was not there before. What happened, and what should you do?",
      options:[
        {
          t:"The tool found new information; keep it, because visitors will like it",
          why:"Nobody told you that the tool searched for anything, so the claim about parking has no source."
        },
        {t:"A detail was added in the rewriting; compare all of it with the facts", ok:true, why:"Each new round can change parts you didn’t ask about, so check the whole text again."},
        {
          t:"The feedback was too clear; use less exact words in the next round",
          why:"Your clear feedback worked well for the opening. If you’re vague, the tool has to guess even more."
        },
        {t:"The first draft was better; go back to it and accept it unchanged", why:"The opening is better now, so keep this draft. You only have to remove one claim."}
      ]
    },
    {
      id:"t5u2-cp08",
      lesson:"t5u2-l2",
      level:2,
      q:"A shop owner gives two examples of product labels, both for red items: “Red scarf, wool” and “Red hat, cotton.” The new label for a blue bag says “Red bag, leather.” What is the best explanation?",
      options:[
        {t:"The shared color was copied as part of the pattern", ok:true, why:"Both examples were red, so the tool treated the color as part of the pattern. Choose examples that differ in the features that change."},
        {t:"Two examples are never enough for a tool to work with", why:"Two examples can be enough if they differ in a useful way."},
        {t:"The tool prefers red and will always choose it", why:"A tool has no favorite color. It continued the pattern it saw in the examples."},
        {t:"Examples can’t be used for labels, only for longer texts", why:"Labels are short and repeat the same format, so examples work well for them."}
      ]
    },
    {
      id:"t5u2-cp09",
      lesson:"t5u2-l4",
      level:3,
      q:"You ask a tool to compare two insurance letters, using only the letters. The table looks perfect. Then you notice that one letter is from last year. What is the main problem?",
      options:[
        {t:"The table can’t be right, because tools can’t compare two texts", why:"Tools can compare two texts. You need to ask which texts this one compared."},
        {t:"The request should have asked for a paragraph and not a table", why:"A paragraph would have the same problem, because the layout doesn’t change whether a letter is current."},
        {t:"The comparison may be faithful to a text that is out of date", ok:true, why:"The tool may have read the old letter correctly, but the answer is still out of date."},
        {t:"The tool should have noticed the date and refused to answer", why:"The tool may not mention dates at all, so you have to check them yourself."}
      ]
    },
    {
      id:"t5u2-cp10",
      lesson:"t5u2-l3",
      level:3,
      q:"You ask for a plan in steps. In step 1, the tool lists the facts and gets one wrong. You don’t notice, and you write: “OK, now write the text.” After three more messages, the wrong fact is still there. Which two ideas from this unit explain this?",
      options:[
        {t:"Use more examples, and never ask for more than one paragraph at a time", why:"Examples show the tool a format. They wouldn’t correct a wrong fact."},
        {
          t:"Check each step before the next, and long chats hold on to early errors",
          ok:true,
          why:"You went on without checking step 1, and the early mistake stayed in the chat."
        },
        {t:"Give the tool an expert role, and keep all the instructions very short", why:"A role doesn’t give the tool any facts, and long instructions didn’t cause this mistake."},
        {
          t:"Ask for the case against the plan, and write down your own ideas first",
          why:"Both ideas help when you make a decision. This time, somebody needed to check a fact in step 1."
        }
      ]
    },
    {
      id:"t5u2-cp11",
      lesson:"t5u2-l6",
      level:3,
      q:"A club has twelve members. The leader wants varied ideas for a festival and also wants help from an AI tool. Which plan fits this unit best?",
      options:[
        {t:"All members ask the tool first, then choose their favorite answer", why:"If everyone starts with the same tool, they may all bring similar ideas."},
        {t:"The leader asks the tool, then members vote on its three ideas", why:"The twelve members never get to add what they know. They can only vote on three ideas from a tool."},
        {t:"Members ask the tool to agree on one idea and write the plan", why:"A tool can’t agree on something for the members, and you’d lose the variety the leader wants."},
        {
          t:"All members write ideas alone, then use a tool to look for gaps",
          ok:true,
          why:"Everyone’s different ideas are already on paper before a shared tool can make them more alike."
        }
      ]
    },
    {
      id:"t5u2-cp12",
      lesson:"t5u2-l1",
      level:3,
      q:"You write to a tool: “We hope to open the new playground in June.” The draft says: “The new playground opens in June!” You reply: “Good, but make it more fun.” What did you do wrong?",
      options:[
        {t:"You should have asked for a more serious style", why:"A serious style wouldn’t solve the main problem, which is the promise in the draft."},
        {t:"You should have started a new chat after one draft", why:"The draft needs only one correction. You can ask the tool for it or fix it by hand."},
        {t:"You asked about wording before correcting a promise", ok:true, why:"“We hope to open” became “opens,” and that’s a promise. Correct facts and promises before you work on the style."},
        {t:"You gave too much context in your first message", why:"The context you gave was useful. The draft lost part of it."}
      ]
    }
  ],
  lessons:[
    {
      id:"t5u2-l1",
      title:"From vague to clear: goal, audience, context and limits",
      minutes:55,
      hook:{
        q:"In a study from 2002, people read tricky sentences aloud and tried to make the meaning clear with their voice. How often did the listener choose the wrong meaning?",
        options:["Almost never", "About 1 time in 10", "Almost 4 times in 10", "About 9 times in 10"],
        answer:2,
        reveal:"**Almost 4 times in 10 (39%).** The speakers often believed they had been understood when they hadn’t. When you know what you mean, it’s hard to notice what you left out. The same thing happens when you write to an AI tool, but the tool rarely looks confused. It fills the gap with a guess. This lesson shows how to find the gap first."
      },
      goals:[
        "Explain what an AI tool does with the parts of a request you leave out",
        "Write a request with a goal, an audience, context and limits",
        "Judge a draft by comparing it with your real situation",
        "Decide which details help and which only make a request longer"
      ],
      learn:[
        {
          h:"Angela, the man and the gun",
          body:[
            {lead:"“Angela shot the man with the gun.” Who had the gun?"},
            "The psychologists Boaz Keysar and Anne Henly used sentences like this one in a study published in 2002. They worked with 40 pairs of people. One person read a sentence aloud, knowing which meaning was intended. The other person chose the meaning they heard.",
            "The speakers had been warned that the sentences had two meanings. They used their voices to help. Even so, listeners chose the wrong meaning 39% of the time, and speakers thought they had done better than that.",
            "Then other people, who also knew the right meaning, listened to recordings. They did not overestimate in the same way. The problem came from being the speaker. From the inside, your own message sounds complete.",
            "A request to an AI tool has the same weak point. You know which customer, which order and which day you mean. The tool has only your words."
          ]
        },
        {
          h:"What happens to the missing parts",
          body:[
            "**Practice case:** you run a small bicycle repair shop. A customer is waiting for a bike, and you want to send them a message. You type one line.",
            {ex:"Write a message to a customer about their bike repair.", label:"Example: the request"},
            {
              ex:"Hi there! Great news: your bike is ready for pickup. Our team has given it a full service, and it’s riding like new. You can collect it any time during opening hours, 9 to 6, Monday to Saturday. All our repairs come with a 30-day guarantee. Thank you for choosing us!",
              label:"Sample AI answer (written for this lesson)"
            },
            "The message is polite and well written. Now compare it with the situation in your shop:",
            {
              table:[
                ["The draft says", "The truth"],
                ["The bike is ready", "It isn’t. A brake part is late."],
                ["Open 9 to 6, Monday to Saturday", "The shop is closed on Mondays."],
                ["30-day guarantee", "You never offered one."],
                ["“Great news”", "The customer needs the bike for a trip on Friday."]
              ]
            },
            "Why did this happen? A chatbot produces words that are likely to come next ({{ai-chatbot-accuracy}}). Most messages from repair shops say that the bike is ready. So the tool returned the usual message, with the usual details. It didn’t mark them as guesses.",
            {key:"What you leave out doesn’t stay empty. The tool fills it with something typical, and typical may be wrong for you."}
          ]
        },
        {
          h:"Four things to say",
          body:[
            "Digital Foundations introduced the parts of a good [[ai-prompt|prompt]] ({{prompting-well}}). Here we use four of them as questions to ask yourself before you type.",
            {
              table:[
                ["Part", "Ask yourself", "In the bike shop"],
                ["Goal", "What should the reader know or do afterward?", "Decide: borrow a bike, or wait until Thursday"],
                ["Audience", "Who reads it, and how will they feel?", "A regular customer, probably worried about the trip"],
                ["Context", "Which facts can’t the tool know?", "The part is late; there is a free loan bike"],
                ["[[ai-request-limits|Limits]]", "How long? What must it leave out or not promise?", "Under 80 words; don’t promise Thursday"]
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t5u2a1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-panel\" x=\"12\" y=\"8\" width=\"150\" height=\"150\" rx=\"9\" stroke-width=\"2\"/><text x=\"87\" y=\"30\" text-anchor=\"middle\">What you write</text><text x=\"24\" y=\"56\">Goal</text><text x=\"24\" y=\"80\">Audience</text><text x=\"24\" y=\"104\">Context</text><text x=\"24\" y=\"128\">Limits</text><rect class=\"d-rose\" x=\"178\" y=\"8\" width=\"150\" height=\"150\" rx=\"9\" stroke-width=\"2\"/><text x=\"253\" y=\"30\" text-anchor=\"middle\">What you leave out</text><text class=\"s\" x=\"253\" y=\"62\" text-anchor=\"middle\">is filled with</text><text class=\"s\" x=\"253\" y=\"80\" text-anchor=\"middle\">typical details:</text><text class=\"s\" x=\"253\" y=\"104\" text-anchor=\"middle\">usual hours</text><text class=\"s\" x=\"253\" y=\"122\" text-anchor=\"middle\">usual promises</text><text class=\"s\" x=\"253\" y=\"140\" text-anchor=\"middle\">usual good news</text><path class=\"d-ink\" d=\"M87 158 V186\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a1)\"/><path class=\"d-ink\" d=\"M253 158 V186\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a1)\"/><rect class=\"d-gold\" x=\"12\" y=\"190\" width=\"316\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"218\" text-anchor=\"middle\">One smooth draft, no guesses marked</text><path class=\"d-ink\" d=\"M170 236 V262\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a1)\"/><rect class=\"d-sage\" x=\"12\" y=\"266\" width=\"316\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"288\" text-anchor=\"middle\">You compare it with your facts</text><text class=\"s\" x=\"170\" y=\"307\" text-anchor=\"middle\">Which details came from me?</text></svg>",
              alt:"Two boxes at the top. On the left is what you write: goal, audience, context and limits. On the right is what you leave out, which is filled with typical details such as usual hours, usual promises and usual good news. Both flow into one smooth draft in which no guesses are marked. Below, you compare the draft with your facts and ask which details came from you.",
              cap:"Your facts and the tool’s guesses arrive mixed together in one text."
            },
            "Start with the goal, because it decides the rest. “Write about the repair” is a topic. “Help the customer choose between two options today” is a goal."
          ]
        },
        {
          h:"The same message, asked for clearly",
          body:[
            {
              ex:"Write a text message to a regular customer. Goal: they choose today between a loan bike and waiting.\nFacts: their bike isn’t ready because a brake part is late. The supplier expects to deliver it on Thursday, but that isn’t certain. They need a bike for a trip on Friday. We can lend them a similar bike for free.\nTone: warm and direct. One short apology.\nUnder 80 words. Don’t promise that the repair will be done by Friday.",
              label:"Example: the request"
            },
            {
              ex:"Hi! I’m sorry, your bike isn’t ready yet. A brake part is late and will arrive on Thursday. I know you have a trip on Friday, so here are two options. You can borrow a similar bike from us for free, or you can wait and see if yours is ready in time. Which would you prefer? Please reply today so I can get the loan bike ready for you.",
              label:"Sample AI answer (written for this lesson)"
            },
            "Read it against the four parts. The goal is there: two options and a question. The tone fits. It’s under 80 words, and there are no invented hours or guarantees.",
            "One thing is wrong. You wrote that the supplier *expects* Thursday and that it isn’t certain. The draft says the part *will arrive* on Thursday. A small change of words became a promise. Change it to “should arrive on Thursday, but I can’t be sure,” and the message is ready to send.",
            "A clear request gave you a draft that needed one correction instead of four. It didn’t remove the need to read."
          ]
        },
        {
          h:"Your turn: a notice for the waiting room",
          body:[
            {h:"Your turn"},
            "**Practice case:** you work at the front desk of a small clinic. The waiting room needs a notice, and your first idea is: “Write a notice about our phones.”",
            "These are the facts. From Monday, March 1, the clinic’s phone line opens at 8:00 instead of 9:00. The busiest time is before 10:00. People who only want test results should call after 14:00. The phone number is the same. Many patients are older, and some read English as a second language.",
            "Write a better request with a goal, an audience, context and limits. Then write down one detail that a tool might invent if you forget to mention it."
          ]
        },
        {
          h:"Check Your turn",
          body:[
            {
              ex:"Write a notice for a clinic waiting room. Goal: patients call at the best time for them.\nReaders: patients of all ages. Many are older, and some read English as a second language.\nFacts: from Monday, March 1, our phone line opens at 8:00, not 9:00. It is busiest before 10:00. For test results only, call after 14:00. The phone number has not changed.\nUnder 60 words, short sentences, the new time first. Don’t add any other services or phone numbers.",
              label:"Model request"
            },
            "Compare yours part by part. Is the goal something patients will *do*? “Tell people about the phones” is still a topic. Did you say who reads it?",
            "Details a tool might invent: a closing time, an emergency number, an online booking page. In a clinic, a wrong emergency number could hurt someone. That’s why the last limit matters."
          ]
        },
        {
          h:"Clear, not long, and no magic words",
          body:[
            "A longer request isn’t always clearer. The second request to the tool didn’t mention the color of the bike or the history of the shop. Ask of each detail: would a different answer change the text? If not, leave it out.",
            "It also helps to say what you *do* want. In a small 2023 study, ten people with little experience tried to improve a chatbot’s instructions. They wrote “do not…” far more often than “do…”, although in a few cases the researchers saw the positive form work much better. “Use everyday words” gives more direction than “Don’t be too formal.” Keep “don’t” for real limits, such as a promise you can’t make.",
            "What about special phrases, such as “You are a world-class expert”? One 2025 report tested expert roles on six AI models with difficult exam questions. In general, the roles did not make the answers more accurate. (It’s a preprint, so other experts haven’t formally reviewed it.) The authors say a role may still help with other things, such as tone. Facts about your situation do more for you than praise for the tool.",
            {
              tip:"Quick test: imagine giving your request to a capable temporary worker on their first day. What would they have to ask you? Put those answers in."
            }
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "The missing part"],
                ["Asking a coworker to “look at” a file", "Goal: check the numbers, or the spelling?"],
                ["A repair or support form", "Context: what you did just before the problem"],
                ["Ordering a cake or a sign", "Limits: size, date, exact words"],
                ["A search box in a shop’s app", "Audience and use: shoes for whom, for what?"]
              ]
            },
            "Because these four questions work with people too, you can practice them every day without any AI tool."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["Mistake", "Better"],
                ["Giving a topic: “something about the repair”", "Give a goal: what the reader should know or do"],
                ["Thinking a smooth draft means the tool had enough information", "Mark every detail that didn’t come from you"],
                ["Hiding uncertainty: “part comes Thursday”", "Say what isn’t certain, and check that the draft keeps it"],
                ["Adding every detail you know", "Keep the details that would change the text"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["ai-prompt", "ai-request-limits", "large-language-model"]}]}
      ],
      try:[
        {
          id:"t5u2-l1-x1",
          after:1,
          type:"spot",
          q:"A librarian asked: “Write a notice about the library’s chess evening.” The request gave no other facts. Tap the details that the tool must have filled in by itself.",
          ask:"was filled in by the tool",
          parts:[
            "Join us for ",
            {t:"a chess evening at the library", flag:false, why:"The librarian’s request already said that this is a chess evening at the library."},
            "! ",
            {t:"Doors open at 7:00 p.m.", flag:true, why:"The request gave no time. The tool chose a typical starting time, and the real one may be different."},
            " ",
            {t:"Boards and refreshments are provided", flag:true, why:"The request didn’t mention boards or refreshments. If there are no refreshments, someone will be disappointed."},
            ". This is ",
            {t:"a notice for the chess evening", flag:false, why:"These words only repeat what the librarian asked for."},
            ", and ",
            {t:"players of all levels are welcome", flag:true, why:"This sounds friendly and may even be true, but the request didn’t say it. The librarian has to check it."},
            "."
          ]
        },
        {
          id:"t5u2-l1-x2",
          after:2,
          type:"sort",
          q:"The office manager of a language school is preparing a request. Which part is each line?",
          buckets:["Goal", "Audience", "Context", "Limits"],
          items:[
            {t:"Parents should choose one of two meeting times by Friday.", b:0, why:"This line says what the parents should do after they read the message."},
            {
              t:"The readers are parents of new students, and most don’t know the school yet.",
              b:1,
              why:"Here you learn who will read the message and what they already know."
            },
            {t:"Room 4 is being painted, so classes are in Room 7 this week.", b:2, why:"The tool can’t know about the painting unless the office manager mentions it."},
            {t:"Under 100 words, and don’t mention the fees.", b:3, why:"This line limits the length and names something to leave out."},
            {t:"The two possible times are Tuesday at 17:00 and Thursday at 18:30.", b:2, why:"The message needs these two times, and the tool can’t know them."}
          ]
        },
        {
          id:"t5u2-l1-x3",
          after:2,
          type:"mcq",
          q:"Which line is a goal, not only a topic?",
          options:[
            {t:"A text about library cards and how the library uses them.", why:"This line names a subject, but it doesn’t say what readers should know or do."},
            {t:"Something friendly about membership for the front page.", why:"You learn the tone and the place, but not what the reader should get from the text."},
            {t:"Members should know how to renew their card online.", ok:true, why:"This line says what readers will be able to do after they read the text."},
            {t:"Information on renewals, cards, fees and opening hours.", why:"This is a list of topics. A tool would have to guess which one matters most."}
          ]
        },
        {
          id:"t5u2-l1-x4",
          after:3,
          type:"mcq",
          q:"A bike shop tells a tool, “the supplier expects Thursday, but that isn’t certain.” The draft says the part “will arrive on Thursday.” Why does this matter?",
          options:[
            {t:"It turns a possibility into a promise the shop may break.", ok:true, why:"The customer may make plans around Thursday, and the part may not be there yet."},
            {t:"It makes the message longer than 80 words.", why:"The new wording is actually shorter."},
            {t:"It shows that the request forgot to give the delivery day.", why:"The request gave the day and said that it wasn’t certain. The draft left out the doubt."},
            {
              t:"It shows that the tool contacted the supplier for news.",
              why:"The tool only wrote a text. Nothing shows that it checked with anyone."
            }
          ]
        },
        {
          id:"t5u2-l1-x5",
          after:6,
          type:"sort",
          q:"A bike shop owner wants a sign that says the shop closes early on Friday. Which details help, and which only add length?",
          buckets:["Helps", "Only adds length"],
          items:[
            {t:"The shop closes at 15:00 on Friday, May 21.", b:0, why:"The closing time is the message of the sign, so it has to be there."},
            {t:"The sign will be read from the street.", b:0, why:"People will read the sign from a distance, so it needs few words in large type."},
            {t:"The shop opened eleven years ago.", b:1, why:"The shop’s age wouldn’t change what the sign says."},
            {t:"Customers can collect bikes until 14:45.", b:0, why:"Customers need this time so they can collect their bikes before the shop closes."},
            {t:"The owner chose the paint for the front door.", b:1, why:"It’s a nice story, but the paint on the door has no effect on the sign."}
          ]
        },
        {
          id:"t5u2-l1-x6",
          after:6,
          type:"explain",
          q:"A friend says, “I found the perfect prompt online. It starts with ‘You are a genius writer.’ Now I always get great results.” Explain what would help your friend more, and why.",
          size:"3–5 sentences",
          model:"A phrase like that may change the tone, but it tells the tool nothing about your situation. If facts are missing, the tool will still fill the gaps with typical details. One 2025 report found that expert roles generally didn’t make answers more accurate, although it was a preprint about exam questions. I’d write down the goal, the reader, the facts only I know, and the limits. Then I’d compare the draft with my own facts.",
          points:[
            "Says that a role gives no facts about the situation",
            "Explains what happens to missing parts",
            "Suggests goal, audience, context and limits",
            "Keeps the claim careful, or mentions checking the draft"
          ]
        }
      ],
      apply:{
        intro:"You can do this on paper. No AI tool is needed.",
        tasks:[
          {
            t:"Find the gap in a real request",
            how:[
              "Choose a short request you sent or received recently, such as a message to a coworker, a shop or a family member. Leave out names and private details.",
              "Mark the goal, the audience, the context and the limits. Which part is missing?",
              "Write what a stranger would probably guess in its place.",
              "Rewrite the request so that nobody has to guess."
            ],
            write:"The request (no private details)… the missing part… what a stranger would guess… my new version…"
          },
          {
            t:"Optional: compare two drafts",
            how:[
              "If you use an assistant, give it the vague version and then the clear one. Use nothing private.",
              "Underline every detail in each draft that didn’t come from you."
            ]
          }
        ],
        proof:"One request in two versions, with the missing part named and one likely wrong guess."
      },
      read:[
        {
          book:"commprac",
          where:"Chapter 5, Section 5.2 “The Concept of Target Audience”",
          note:"Written for speakers, but the questions about readers are the same."
        },
        {book:"caw", where:"Section 6.1 “Emailing”: “Using AI to Help Write Emails”"}
      ],
      sources:[
        {
          t:"University of Chicago Chronicle (2002), report on Keysar, B. and Henly, A. S., Speakers’ Overestimation of Their Effectiveness, Psychological Science",
          url:"https://chronicle.uchicago.edu/020509/keysarresearch.shtml"
        },
        {
          t:"Zamfirescu-Pereira, J. D. and others (2023), Why Johnny Can’t Prompt: How Non-AI Experts Try (and Fail) to Design LLM Prompts, CHI 2023",
          url:"https://people.eecs.berkeley.edu/~bjoern/papers/zamfirescu-johnny-chi2023.pdf"
        },
        {
          t:"Basil, S. and others (2025), Prompting Science Report 4: Playing Pretend: Expert Personas Don’t Improve Factual Accuracy (preprint)",
          url:"https://arxiv.org/abs/2512.05858"
        }
      ]
    },
    {
      id:"t5u2-l2",
      title:"Showing, not just telling: small examples",
      minutes:55,
      hook:{
        q:"In 2022, researchers gave AI models a few solved examples before each task. Then they replaced the correct answers in the examples with random ones. What happened to the results?",
        options:["They fell to almost zero", "They fell only a little", "The models noticed the mistakes and refused", "They became much better"],
        answer:1,
        reveal:"**They fell only a little,** on the tasks in this study. The examples still showed what the texts looked like and which answers were possible. In this study, that mattered more than correct answers. So an example is strong at showing a *shape*, and weak at teaching what is *true*. This lesson uses that strength and shows how examples can also mislead."
      },
      goals:[
        "Explain what a small example shows an AI tool that a description may not",
        "Write two or three examples that produce a consistent format",
        "Find what your examples teach by accident",
        "Decide when a plain description is enough"
      ],
      learn:[
        {
          h:"Wrong answers that still helped",
          body:[
            {lead:"Imagine a teacher who gives you three solved problems, and every answer is wrong. You would not expect that to help."},
            "A team led by Sewon Min tested something like this and published the results in 2022. They used 12 AI language models and tasks with a fixed set of answers, such as choosing a category for a text. First, each model saw a few examples with correct answers. Then the team replaced those answers with random ones.",
            "The results hardly fell. The examples had still shown three things: the kind of text to expect, the set of possible answers, and the layout. A second paper from the same year looked again and found that correct answers mattered more in some setups than in others. So never use wrong examples on purpose. The finding is useful for another reason: it tells you what examples are *for*."
          ]
        },
        {
          h:"The problem: a different answer each time",
          body:[
            "**Practice case:** you run the office of a language school. Parents write to the school every day, and you want to sort the messages into groups. These are practice messages, because real ones don’t belong in a tool ({{ai-privacy-disclosure}}).",
            {
              ex:"Sort these messages by topic.\n1. Can my son move to the Tuesday class?\n2. I think I paid twice this month.\n3. My daughter has a cold and won’t come today.",
              label:"Example: the request"
            },
            {
              ex:"1. This parent is asking about a possible schedule change for their son.\n2. Billing / Payment Issue\n3. Health-related absence notification",
              label:"Sample AI answer (written for this lesson)"
            },
            "Nothing here is wrong. But the first line is a sentence, the second has a slash, and the third is a long name. Tomorrow the names may be different again. You can’t count them or filter them in a spreadsheet.",
            "You could describe the format in words: “Use one word, with a capital letter, from this list…” That works, and it takes several sentences. Showing is often shorter."
          ]
        },
        {
          h:"Show the shape",
          body:[
            "Giving a tool a few finished samples is called [[example-prompting|prompting with examples]]. In research you will also see *few-shot prompting*.",
            {
              ex:"Sort each message into one group: Schedule, Payment, Absence or Other. Answer in the same format as the examples.\n\nMessage: What time does the Friday class end? → Schedule\nMessage: Please send me a receipt for March. → Payment\nMessage: We’re away next week, so my son will miss two lessons. → Absence\n\nMessage: Can my son move to the Tuesday class? →\nMessage: I think I paid twice this month. →\nMessage: My daughter has a cold and won’t come today. →\nMessage: My daughter is sick today. Can I also pay in two parts? →",
              label:"Example: the request"
            },
            {
              ex:"Message: Can my son move to the Tuesday class? → Schedule\nMessage: I think I paid twice this month. → Payment\nMessage: My daughter has a cold and won’t come today. → Absence\nMessage: My daughter is sick today. Can I also pay in two parts? → Absence",
              label:"Sample AI answer (written for this lesson)"
            },
            "The format is now the same every time. But look at the last line. That parent asked *two* things. If the message goes only to Absence, nobody will answer the question about paying.",
            "The tool followed your pattern exactly: one message, one group. All your examples were easy ones. So add one difficult example:",
            {ex:"Message: My son is ill, and I also need a new invoice. → Absence + Payment", label:"Example: the sample you add"},
            "Now the pattern includes messages with two topics. One well-chosen example fixed what a long explanation might have missed.",
            {key:"Choose examples for the cases where a person might hesitate, not only for the easy ones."}
          ]
        },
        {
          h:"What else do your examples teach?",
          body:[
            "A tool can’t tell which features of your example matter to you. It may copy all of them. Imagine a bike shop that uses one old quote as an example and asks for a new one.",
            {
              ex:"Write a quote for replacing two tires: 64 in total. Follow this example:\n“Hello! New chain and fitting: 48 in total. Ready in two days. This includes a free safety check. Thanks, the bike shop”",
              label:"Example: the request"
            },
            {
              ex:"“Hello! Two new tires and fitting: 64 in total. Ready in two days. This includes a free safety check. Thanks, the bike shop”",
              label:"Sample AI answer (written for this lesson)"
            },
            "The price is right. But “ready in two days” and “a free safety check” belonged to the *old* job. The example gave a format, and its facts came along too.",
            {
              fig:"<svg viewBox=\"0 0 340 312\"><defs><marker id=\"t5u2a2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-panel\" x=\"12\" y=\"8\" width=\"316\" height=\"64\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"32\" text-anchor=\"middle\">Your examples</text><text class=\"s\" x=\"170\" y=\"54\" text-anchor=\"middle\">a few finished samples</text><path class=\"d-ink\" d=\"M92 72 V100\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a2)\"/><path class=\"d-ink\" d=\"M248 72 V100\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a2)\"/><rect class=\"d-sage\" x=\"12\" y=\"104\" width=\"152\" height=\"84\" rx=\"9\" stroke-width=\"2\"/><text x=\"88\" y=\"128\" text-anchor=\"middle\">You meant to show</text><text class=\"s\" x=\"88\" y=\"150\" text-anchor=\"middle\">format, length,</text><text class=\"s\" x=\"88\" y=\"168\" text-anchor=\"middle\">tone, categories</text><rect class=\"d-rose\" x=\"176\" y=\"104\" width=\"152\" height=\"84\" rx=\"9\" stroke-width=\"2\"/><text x=\"252\" y=\"128\" text-anchor=\"middle\">Also in there</text><text class=\"s\" x=\"252\" y=\"150\" text-anchor=\"middle\">old facts, only easy</text><text class=\"s\" x=\"252\" y=\"168\" text-anchor=\"middle\">cases, one opening</text><path class=\"d-ink\" d=\"M88 188 V216\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a2)\"/><path class=\"d-ink\" d=\"M252 188 V216\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a2)\"/><rect class=\"d-gold\" x=\"12\" y=\"220\" width=\"316\" height=\"84\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"246\" text-anchor=\"middle\">The new answer can copy both</text><text class=\"s\" x=\"170\" y=\"268\" text-anchor=\"middle\">Read it for format first,</text><text class=\"s\" x=\"170\" y=\"286\" text-anchor=\"middle\">then for facts from the old case</text></svg>",
              alt:"A box labeled your examples splits into two. On the left is what you meant to show: format, length, tone and categories. On the right is what is also in there: old facts, only easy cases, and one opening. Both flow into the new answer, which can copy both. The advice is to read it for format first, then for facts from the old case.",
              cap:"A tool can’t see which parts of an example you care about."
            },
            "Three habits prevent most of this:",
            {
              list:[
                "**Use blanks for facts.** Write “[job]: [price] in total. Ready [day].” The shape stays, and no old fact can slip through.",
                "**Vary what should vary.** If all three samples open with “Hello!”, every new one will too. Change it, unless that is what you want.",
                "**Say what the example is for.** “Follow the length and tone. Don’t reuse any facts from it.”"
              ]
            }
          ]
        },
        {
          h:"Your turn: examples for an events list",
          body:[
            {h:"Your turn"},
            "**Practice case:** you make the monthly events list for a public library. Community groups send you messy messages. You want each event on one line, in this order: day, time, name, room, cost. This message arrives:",
            {
              ex:"hi!! so the knitting circle is happening again, same room as always (Room 3), its on Wednesday the 10th, we start at half past five in the evening. no charge of course :) people can bring their own wool",
              label:"Example: the message"
            },
            "On paper, write a request with **two** examples of finished lines. Make the examples different from each other in one useful way. Then predict one thing the tool might copy by mistake."
          ]
        },
        {
          h:"Check Your turn",
          body:[
            {
              ex:"Turn the message into one line for our events list. Follow the format of the examples. Take facts only from the message. If something is missing, write “ask”.\n\nTue 2 · 10:00–11:00 · Story time · Children’s room · Free\nSat 6 · 14:00–ask · Photo walk · Meet at main desk · 5 per person\n\nMessage: [the knitting message]",
              label:"Model request"
            },
            {ex:"Wed 10 · 17:30–ask · Knitting circle · Room 3 · Free", label:"The line you want"},
            "The two examples differ: one event is free and one has a price; one has an end time and one doesn’t. The second shows what to do when a fact is missing. The knitting message gives no end time, so this matters.",
            "Things a tool might copy by mistake: “11:00” as an end time, or “Children’s room”. Check the line against the message, not against your examples."
          ]
        },
        {
          h:"How many, and when",
          body:[
            "Two makers of AI tools give similar advice in their guides, as of December 2026. Google’s guide for Gemini says that a few examples are often enough, and that too many can make answers copy them too closely. Anthropic’s guide for Claude suggests three to five and says to vary them. These guides are written mainly for developers, but the idea works in an ordinary chat.",
            {
              table:[
                ["A description is enough when…", "Examples help when…"],
                ["You need one text, once", "You need the same format many times"],
                ["The rule is easy to say: “under 50 words”", "The rule is hard to say: “our usual tone”"],
                ["You want a fresh idea", "You want things to match"]
              ]
            },
            "If you need new ideas, be careful with examples. Three sample slogans about speed will probably bring you ten more slogans about speed."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**Forms** that show “Example: 24/03/2027” beside the date box. One sample explains the order of day and month faster than a sentence.",
                "**Spreadsheets** that can continue a pattern after you type the first two or three cells.",
                "**A new coworker** who asks, “Do you have an old one I can look at?” They may copy its old facts too, so tell them what to change.",
                "**Style guides** that put a good sample next to a poor one."
              ]
            }
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["Mistake", "Better"],
                ["Using a real customer’s message as the example", "Invent one, or replace every private detail"],
                ["Giving only easy, similar examples", "Add one case where people might hesitate"],
                ["Leaving old prices and dates in the example", "Put blanks where facts go"],
                ["Believing the answers are right because the format is right", "Check format and content separately"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["example-prompting", "ai-prompt", "template"]}]}
      ],
      try:[
        {
          id:"t5u2-l2-x1",
          after:0,
          type:"mcq",
          q:"In a 2022 study, the correct answers in a model’s examples were swapped for random ones, and results hardly fell. What did this suggest about examples?",
          options:[
            {
              t:"They work only if every answer in them is correct.",
              why:"In this study, results hardly fell when the answers were random. It’s still sensible to use correct ones."
            },
            {
              t:"They teach a model new facts that it then remembers.",
              why:"The models had the examples in view while they solved the tasks. The study didn’t test if they learned facts for later."
            },
            {t:"They mostly show the layout and the possible answers.", ok:true, why:"The layout and the possible answers stayed the same when the answers became random, and results hardly fell."},
            {t:"They are useless, so a description is always better.", why:"Examples did help in this study. It only made little difference when their answers were changed."}
          ]
        },
        {
          id:"t5u2-l2-x2",
          after:3,
          type:"spot",
          q:"A bike shop asks a tool to write a quote: new saddle, 35 in total, ready tomorrow. The shop’s example was: “Thanks for the photo of your brakes! Brake repair: 40 in total. Ready on Friday. Please bring your lock key. The bike shop.” Tap what was copied by mistake.",
          ask:"was copied by mistake",
          parts:[
            {t:"Thanks for the photo of your brakes!", flag:true, why:"The customer in the old quote sent a photo of their brakes. This job is about a saddle."},
            " ",
            {t:"New saddle", flag:false, why:"The new saddle is the job in this request."},
            ": ",
            {t:"35 in total", flag:false, why:"The request gives 35 as the new price."},
            ". ",
            {t:"Ready tomorrow", flag:false, why:"The request says that the saddle will be ready tomorrow."},
            ". ",
            {t:"Please bring your lock key", flag:true, why:"The lock key belonged to the old job. The shop doesn’t need it for a saddle."},
            ". ",
            {t:"The bike shop", flag:false, why:"The same shop sends both quotes, so it’s fine to copy the name."},
            "."
          ]
        },
        {
          id:"t5u2-l2-x3",
          after:2,
          type:"mcq",
          q:"A school office uses a tool to sort messages. It puts “Is the school open on the holiday, and what does the summer course cost?” only under Schedule. The three examples in the request have one topic each. What is the best next step?",
          options:[
            {t:"Add an example with two topics and two groups.", ok:true, why:"So far, every example shows one message in one group. The tool needs to see that a message can go in two."},
            {t:"Add six more examples that have one topic each.", why:"Six more examples with one topic would make the unwanted pattern even stronger."},
            {t:"Remove all the examples and ask for better work.", why:"You’d lose the format, and the tool still wouldn’t know what went wrong."},
            {t:"Change the group names to longer, clearer phrases.", why:"The group names are fine. The tool learned from the examples that each message goes in only one group."}
          ]
        },
        {
          id:"t5u2-l2-x4",
          after:6,
          type:"sort",
          q:"Would you describe it or show examples?",
          buckets:["Describe it", "Show examples"],
          items:[
            {t:"One thank-you card, under 40 words", b:0, why:"You need only one text, and it’s easy to say what you want."},
            {t:"Sixty product names in the same style as your list", b:1, why:"All sixty names have to match a style that’s hard to put into words."},
            {t:"A shorter version of one paragraph", b:0, why:"You can say “half as long,” and the tool has all it needs."},
            {t:"Meeting notes turned into lines that fit your table", b:1, why:"One sample line shows the order and the layout right away."},
            {t:"Replies in your shop’s usual tone", b:1, why:"A tone is hard to describe, but a few of your old replies show it easily."},
            {t:"Ten very different ideas for a window display", b:0, why:"You want very different ideas, and examples would pull them all in one direction."}
          ]
        },
        {
          id:"t5u2-l2-x5",
          after:3,
          type:"match",
          q:"Match each set of examples to what it may teach by accident.",
          pairs:[
            ["Three reviews, all with five stars", "Every new review is positive", "The tool never sees a mixed or bad opinion, so it may write only positive reviews."],
            ["Three notices, all from December", "Winter details appear in a spring notice", "All three notices are from winter, so the tool may think the season is part of the pattern."],
            ["Three replies that begin “Dear parent”", "The same opening for every reader", "You wanted to show only the tone, but the tool can’t tell that."],
            ["One quote with a real price in it", "An old number in a new quote", "The tool may copy the old price. If you’d put a blank there, this couldn’t happen."]
          ]
        },
        {
          id:"t5u2-l2-x6",
          after:3,
          type:"explain",
          q:"A new mechanic wants a tool to write repair notes in the shop’s style. The plan is to paste five real notes with customers’ names and phone numbers. Give the mechanic better advice, and say why.",
          size:"3–5 sentences",
          model:"Examples are a good idea here, because a style is easier to show than to describe. But please don’t paste real customers’ names and numbers, because they are private and the notes don’t need them. You could write two or three sample notes, with blanks for the bike, the price and the date. The notes should be different from each other, so one could be a simple job and one a job with a problem. Then check that no old fact appears in the new note.",
          points:[
            "Keeps what is good about the plan: examples show style",
            "Says to remove or invent private details",
            "Suggests blanks or varied examples",
            "Says what to check in the result"
          ]
        }
      ],
      apply:{
        intro:"Use made-up details. You don’t need an AI tool.",
        tasks:[
          {
            t:"Make a small set of examples",
            how:[
              "Choose something you write again and again, such as a reminder, a label or a short update.",
              "Write two finished samples with made-up details. Make them different in one useful way.",
              "Give them to a person, without any explanation, and ask them to write a third.",
              "What did they copy that you didn’t intend? Change the samples."
            ],
            write:"My two examples… what the third one copied by accident… what I changed…"
          },
          {t:"No partner today?", how:["Cover your samples and wait a day. Then read only the samples, and list the rules a stranger would learn from them."]}
        ],
        proof:"Two varied examples, and a note about one thing they taught by accident."
      },
      read:[
        {
          book:"dgpl",
          where:"Guide 1: “Principles of plain language”",
          note:"Look at how the guide puts a hard version beside a plain one: it teaches by showing."
        }
      ],
      sources:[
        {
          t:"Min, S. and others (2022), Rethinking the Role of Demonstrations: What Makes In-Context Learning Work?, EMNLP 2022",
          url:"https://aclanthology.org/2022.emnlp-main.759/"
        },
        {t:"Yoo, K. M. and others (2022), Ground-Truth Labels Matter: A Deeper Look into Input-Label Demonstrations, EMNLP 2022", url:"https://arxiv.org/abs/2205.12685"},
        {t:"Google, Prompt design strategies (Gemini API documentation)", url:"https://ai.google.dev/gemini-api/docs/prompting-strategies.md.txt"},
        {
          t:"Anthropic, Prompting best practices (Claude documentation)",
          url:"https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/multishot-prompting"
        }
      ]
    },
    {
      id:"t5u2-l3",
      title:"Breaking a big task into steps",
      minutes:60,
      hook:{
        q:"Twenty people each did a writing task twice with an AI tool: once with one big request, and once in small linked steps. What did the researchers find?",
        options:[
          "Steps took half the time, with the same quality",
          "Steps took about the same time, and judges usually preferred the results",
          "Steps were slower, and the results were worse",
          "There was no difference at all"
        ],
        answer:1,
        reveal:"**About the same time, and results that judges usually preferred.** The difference in time was too small to count as a real one. Two judges, who didn’t know which method was used, compared the results. One preferred the step-by-step version 85% of the time, and the other 80%. The study was small. This lesson shows why steps help and how to choose where to cut."
      },
      goals:[
        "Explain why one big request makes mistakes harder to find",
        "Divide a task into steps that each have one job and one check",
        "Decide which steps you should do yourself",
        "Recognize tasks that don’t need steps"
      ],
      learn:[
        {
          h:"Twenty people, two ways of working",
          body:[
            {lead:"In 2022, the researchers Tongshuang Wu, Michael Terry and Carrie Cai published a study called “AI Chains.”"},
            "They asked 20 people from one large software company to do one of two tasks. Some turned critical comments about a talk into friendly advice. The others made English–French flash cards for a trip to Paris. Each person did the task twice: with a tool that had a single text box, and with one in which the work was divided into linked steps.",
            "With steps, people said that they had more control and could see better what was happening. They also corrected the tool’s work along the way more often.",
            "Be careful with the size of this result. It was one study, with one older AI model and 20 people from one company. But the reason behind it makes sense for any tool: with steps, you can look inside the work before it is finished."
          ]
        },
        {
          h:"One big request",
          body:[
            "**Practice case:** you organize the volunteers for a food bank, and you have a report to write. The organization that gives the money asks three questions: How many food parcels did you give out? What changed? What was difficult? These are your notes:",
            {
              ex:"January: 412 parcels, 48 volunteers, 610 hours\nFebruary: 389 parcels, 45 volunteers, hours not recorded. Started evening pickup.\nMarch: 455 parcels (35 of them for the school breakfast club), 51 volunteers, 655 hours. Van broken for nine days.",
              label:"Example: your notes"
            },
            {ex:"Write our report for January to March from these notes.", label:"Example: the request"},
            {
              ex:"This quarter, our 144 dedicated volunteers gave 1,265 hours of their time and shared more than 1,300 food parcels with local families. Thanks to our new evening pickup, our work grew every month. We are proud of what our community has achieved together.",
              label:"Sample AI answer (written for this lesson)"
            },
            "It sounds like a real report. You need a pen and some patience to find what is wrong:",
            {
              list:[
                "**144 volunteers:** the tool added 48, 45 and 51. Most of them are the same people, counted three times.",
                "**1,265 hours:** February is missing, and the text doesn’t say so.",
                "**More than 1,300 parcels:** the real total is 1,256.",
                "**Grew every month:** February was lower than January.",
                "**What was difficult?** The third question has no answer. The broken van isn’t mentioned at all."
              ]
            },
            "The US standards agency NIST calls confident, false content like this *confabulation*. Five problems are now mixed together in three smooth sentences. Finding them is harder than writing the report."
          ]
        },
        {
          h:"One step, one job, one check",
          body:[
            "The big request had several different jobs inside it: find facts, calculate, plan and write. Dividing a task like this is called [[task-breakdown|task breakdown]]. For each step, ask two questions. What is the one job? How will I check it before I go on?",
            {
              table:[
                ["Step", "Who does it", "The check"],
                ["1. Collect the facts in a table", "AI tool", "Compare every cell with the notes"],
                ["2. Add up", "You, with a calculator", "Add a second time"],
                ["3. Plan one line for each question", "AI tool", "Are all three questions answered?"],
                ["4. Write one part at a time", "AI tool", "Is every claim in the table?"],
                ["5. Read the whole report", "You", "Would you sign it?"]
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 372\"><defs><marker id=\"t5u2a3\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"12\" y=\"8\" width=\"190\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"107\" y=\"35\" text-anchor=\"middle\">1 Collect facts</text><rect class=\"d-lup\" x=\"12\" y=\"88\" width=\"190\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"107\" y=\"115\" text-anchor=\"middle\">2 Calculate</text><rect class=\"d-lup\" x=\"12\" y=\"168\" width=\"190\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"107\" y=\"195\" text-anchor=\"middle\">3 Plan</text><rect class=\"d-lup\" x=\"12\" y=\"248\" width=\"190\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"107\" y=\"275\" text-anchor=\"middle\">4 Write</text><rect class=\"d-sage\" x=\"12\" y=\"320\" width=\"190\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"107\" y=\"347\" text-anchor=\"middle\">5 Read it all</text><path class=\"d-ink\" d=\"M107 52 V84\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a3)\"/><path class=\"d-ink\" d=\"M107 132 V164\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a3)\"/><path class=\"d-ink\" d=\"M107 212 V244\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a3)\"/><path class=\"d-ink\" d=\"M107 292 V316\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a3)\"/><rect class=\"d-gold\" x=\"232\" y=\"44\" width=\"96\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"280\" y=\"64\" text-anchor=\"middle\">Check:</text><text class=\"s\" x=\"280\" y=\"82\" text-anchor=\"middle\">wrong cell?</text><rect class=\"d-gold\" x=\"232\" y=\"124\" width=\"96\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"280\" y=\"144\" text-anchor=\"middle\">Check:</text><text class=\"s\" x=\"280\" y=\"162\" text-anchor=\"middle\">wrong sum?</text><rect class=\"d-gold\" x=\"232\" y=\"204\" width=\"96\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"280\" y=\"224\" text-anchor=\"middle\">Check:</text><text class=\"s\" x=\"280\" y=\"242\" text-anchor=\"middle\">gap?</text><path class=\"d-ink\" d=\"M232 68 H112\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a3)\"/><path class=\"d-ink\" d=\"M232 148 H112\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a3)\"/><path class=\"d-ink\" d=\"M232 228 H112\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a3)\"/><text class=\"s\" x=\"280\" y=\"276\" text-anchor=\"middle\">A mistake</text><text class=\"s\" x=\"280\" y=\"292\" text-anchor=\"middle\">stopped here</text><text class=\"s\" x=\"280\" y=\"308\" text-anchor=\"middle\">can’t reach</text><text class=\"s\" x=\"280\" y=\"324\" text-anchor=\"middle\">the next step</text></svg>",
              alt:"Five steps from top to bottom: collect facts, calculate, plan, write and read it all. Between the steps there are checks: wrong cell, wrong sum, and gap. A note says that a mistake stopped at a check can’t reach the next step.",
              cap:"Each check protects the steps after it."
            },
            "A mistake in step 1 would spoil everything that follows. That’s why the first check deserves the most care."
          ]
        },
        {
          h:"The same report, in steps",
          body:[
            {
              ex:"Put the facts from these notes in a table: month, parcels, volunteers, hours. If something isn’t in the notes, write “not recorded”. Don’t calculate anything.",
              label:"Example: the request for step 1"
            },
            {ex:"January | 412 | 48 | 610\nFebruary | 389 | 45 | not recorded\nMarch | 455 | 51 | 655", label:"Sample AI answer (written for this lesson)"},
            "Check each cell. Every number is right, and the missing hours are marked. But the notes said more: the school breakfast club, the evening pickup and the van. Your four columns had no place for them. So the next request repairs the step:",
            {ex:"Add a fifth column called Notes. Put in it everything else the notes say about each month.", label:"Example: step 1 again"},
            "Now the table is complete. In step 2 you use a calculator: 412 + 389 + 455 = 1,256. You decide not to add the volunteers. You will write “between 45 and 51 volunteers each month.” Only someone who knows the food bank could make that decision.",
            {
              ex:"Plan the report. Write one line for each question, using only the table and my total of 1,256.\n1 How many parcels? 2 What changed? 3 What was difficult?",
              label:"Example: the request for step 3"
            },
            {
              ex:"1. 1,256 parcels in three months, 35 of them for the school breakfast club.\n2. Evening pickup started in February.\n3. Funding was limited and demand was high.",
              label:"Sample AI answer (written for this lesson)"
            },
            "Lines 1 and 2 are correct. Line 3 is typical of charity reports, but it isn’t in the table. Replace it with “The van was broken for nine days in March.” Changing one line of a plan takes a moment. The same error hidden in a full report is easy to miss.",
            "Then ask for one short paragraph per line, and check each one. You don’t have to trust the tool for this. You can trust your checks."
          ]
        },
        {
          h:"Where to cut",
          body:[
            "Too few steps hide mistakes. Too many waste time. Good places to cut are:",
            {
              list:[
                "**Where the kind of work changes:** from finding to calculating, or from planning to writing.",
                "**Where you can check something:** a table, a total, a list of headings.",
                "**Where a person must decide:** what to include, what to promise, whom to invite."
              ]
            },
            "Some tasks need no steps at all. A two-line reply, a new title or a list of ideas is easy to judge in one look. If you can check the whole result in one look, ask for the whole result."
          ]
        },
        {
          h:"Your turn: a repair day at the library",
          body:[
            {h:"Your turn"},
            "**Practice case:** a library wants to hold a repair day, and you are planning it. Visitors bring broken lamps, chairs and clothes, and volunteers help fix them. Your first idea is: “Plan a repair day for our library.”",
            "You have a list of 14 volunteers with their skills and free times, two rooms with different sizes, and a rule that electrical items must be tested by a qualified person.",
            "On paper, divide the task into four or five steps. For each one, write the job, who does it (you or a tool) and the check. Mark one decision that only a person should make."
          ]
        },
        {
          h:"Check Your turn",
          body:[
            {
              table:[
                ["Step", "Who", "The check"],
                ["1. Group the volunteers by skill, using numbers and no names", "Tool", "14 people in total? Each one in the right group?"],
                ["2. Decide which repairs to offer", "You", "Is a qualified person there for electrical items?"],
                ["3. Make a timetable for two rooms", "Tool", "Is anyone in two places, or there outside their free time?"],
                ["4. Ask the volunteers to confirm", "You", "A clear yes from each one"],
                ["5. Write the notice", "Tool", "Does it match steps 2 and 3?"]
              ]
            },
            "Your steps may be different. Check three things. Does each step have one job? Could you see a mistake at the end of each step? Did you keep the safety decision, step 2, for a person?",
            "Notice the order too. If the notice were written first, it might promise lamp repairs before anyone knew whether a qualified person was free."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "The step and its check"],
                ["Online checkout", "Address, delivery, payment, then a review page before you pay"],
                ["Recipes", "“Taste the sauce” comes before you add it to the pasta"],
                ["Tax or visa forms", "A summary page lets you check before you send"],
                ["Some AI tools", "The tool may show a plan first. Read it and correct it before you say yes."]
              ]
            },
            "Making with Code uses the same idea, called decomposition, to build programs."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["Mistake", "Better"],
                ["Asking for facts, sums, a plan and a text all together", "Cut where the kind of work changes"],
                ["Making steps but no checks", "Decide the check before you start the step"],
                ["Letting a chatbot add up important numbers in its head", "Use a calculator or a spreadsheet"],
                ["Continuing from a step with a known mistake", "Repair the step first; later steps are built on it"],
                ["Making ten steps for a two-line message", "Ask once and read the result"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["task-breakdown", "ai-prompt"]}]}
      ],
      try:[
        {
          id:"t5u2-l3-x1",
          after:0,
          type:"mcq",
          q:"The “AI Chains” study compared one request with working in steps. What is a fair summary of it?",
          options:[
            {t:"Working in steps always saves a lot of time with every AI tool.", why:"Both ways took about the same time, and the study used only one model."},
            {
              t:"The study proves that people can’t get good results from one request.",
              why:"Judges preferred the steps most of the time, but not every time. One small study doesn’t prove a rule."
            },
            {
              t:"In a small study, steps gave people more control and usually better-liked results.",
              ok:true,
              why:"This summary says that the study was small, and it sticks to what was measured."
            },
            {t:"Steps helped because the people were experts in writing French.", why:"The study didn’t say this. It compared two ways of working."}
          ]
        },
        {
          id:"t5u2-l3-x2",
          after:1,
          type:"spot",
          q:"Here is another line from a one-step report, made from the food bank’s notes in this lesson. Tap the claims that the notes don’t support.",
          ask:"isn’t supported by the notes",
          parts:[
            {t:"In January we gave out 412 parcels.", flag:false, why:"The notes give the same number, 412."},
            " ",
            {t:"In February, volunteers worked fewer hours than in January.", flag:true, why:"Nobody recorded the hours for February, so you can’t compare them with January."},
            " ",
            {t:"Evening pickup started in February.", flag:false, why:"The notes also say that evening pickup started in February."},
            " ",
            {t:"Because of evening pickup, March was our best month.", flag:true, why:"March did have the most parcels, but the notes don’t say why."},
            " ",
            {t:"Our van was out of use for nine days.", flag:false, why:"You can find this in the notes for March."}
          ]
        },
        {
          id:"t5u2-l3-x3",
          after:3,
          type:"number",
          q:"The food bank’s total was 1,256 parcels. Of these, 35 went to the school breakfast club. How many parcels went to other people? Use your own calculation, as in step 2.",
          answer:1221,
          tol:0,
          unit:"parcels",
          why:"1,256 − 35 = **1,221**. The sum is quick for you to do, but a mistake here would be easy to miss in a long text.",
          wrongs:[
            {v:1291, tol:0, why:"You added 35. The school parcels are already part of the total, so subtract them."},
            {v:420, tol:0, why:"You used only March: 455 − 35. The question asks about all three months."}
          ],
          hint2:"The 35 parcels are included in the 1,256."
        },
        {
          id:"t5u2-l3-x4",
          after:3,
          type:"order",
          q:"You work in a school office and want to send parents a summary of 60 survey answers. Put the steps in a sensible order.",
          items:[
            {t:"Remove names and private details from the answers", why:"Private details have to come out before you put anything into a tool."},
            {t:"Ask for the answers to be sorted into groups", why:"You’ll count the groups later, so sort the answers first."},
            {t:"Check ten answers against their groups, then count", why:"Make sure the sorting is right before you count anything."},
            {t:"Decide which three results parents need", why:"Once you know the numbers, a person should choose what matters to parents."},
            {t:"Ask for a short message about those three results", why:"The message comes last, when the facts in it have been checked."}
          ]
        },
        {
          id:"t5u2-l3-x5",
          after:4,
          type:"sort",
          q:"One request or several steps?",
          buckets:["One request", "Several steps"],
          items:[
            {t:"Five titles for a poster", b:0, why:"It’s easy to judge a list of five titles in one look."},
            {t:"A yearly report made from twelve monthly files", b:1, why:"For this report, somebody has to find facts, calculate, plan and write. Each of these jobs needs a check."},
            {t:"A politer version of one sentence", b:0, why:"One sentence is short, and you already know what it should say."},
            {t:"A work schedule for 20 people with different free days", b:1, why:"There are many facts here, and a mistake early on affects the rest of the schedule."},
            {t:"A comparison of three suppliers, then a recommendation", b:1, why:"Somebody should check the facts in the comparison before anyone recommends a supplier."}
          ]
        },
        {
          id:"t5u2-l3-x6",
          after:3,
          type:"explain",
          q:"You wrote the food bank’s report in steps. Your manager asks, “Why didn’t you just ask for the whole report? It would be quicker.” What do you answer?",
          size:"3–5 sentences",
          model:"The first draft was quick, but it had at least five problems, and they were hard to see in smooth sentences. For example, it counted the same volunteers three times and left out the broken van. In steps, I could check the table before I used it, and I did the sum myself. When the plan had an invented difficulty, I changed one line and not a whole page. For a short message, I would ask only once.",
          points:[
            "Gives a real example of a hidden mistake",
            "Explains that an early check protects later steps",
            "Mentions a job that a person did",
            "Says when steps are not needed"
          ]
        }
      ],
      apply:{
        intro:"Choose a task from work, study or home. Paper is enough.",
        tasks:[
          {
            t:"Break one real task into steps",
            how:[
              "Choose a task with at least two kinds of work, such as finding and writing. Leave out private details.",
              "Write three to five steps. Give each one a single job.",
              "Next to each step, write who does it and how you will check it.",
              "Circle the step where a mistake would do the most damage. Make that check stronger."
            ],
            write:"My task… steps with who and check… the step I circled, and its stronger check…"
          }
        ],
        proof:"A plan with three to five steps, a check for each, and one step marked as the most important."
      },
      read:[
        {
          book:"ics",
          where:"Chapter 2, Section 2.1 “Computational Thinking”: “Decomposition”",
          note:"The same idea in programming: divide a problem until each part is easy to solve and test."
        }
      ],
      sources:[
        {
          t:"Wu, T., Terry, M. and Cai, C. J. (2022), AI Chains: Transparent and Controllable Human-AI Interaction by Chaining Large Language Model Prompts, CHI 2022",
          url:"https://arxiv.org/abs/2110.01691"
        },
        {
          t:"Google, Prompt design strategies (Gemini API documentation), on breaking prompts into parts",
          url:"https://ai.google.dev/gemini-api/docs/prompting-strategies.md.txt"
        },
        {
          t:"NIST (2024), Generative Artificial Intelligence Profile, NIST AI 600-1, Section 2.2 “Confabulation”",
          url:"https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"
        }
      ]
    },
    {
      id:"t5u2-l4",
      title:"Giving AI your own material to work from",
      minutes:60,
      hook:{
        q:"In April 2024, Reuters reported that New York City’s official chatbot for businesses said that the city’s minimum wage was $15 an hour. What was wrong with that answer?",
        options:[
          "The number was completely invented",
          "It was the wage in another country",
          "It had been right until a few months earlier",
          "Nothing: it was correct"
        ],
        answer:2,
        reveal:"**It had been right until a few months earlier.** The minimum wage rose to $16 on January 1, 2024. The chatbot was built to use the city’s own web pages, and it still gave an old number with full confidence. Giving a tool good material helps a lot. But then the questions change: is this the right document, is it current, and did the tool read it correctly?"
      },
      goals:[
        "Explain what changes when an AI tool works from a document you give it",
        "Choose material that is current, complete and allowed",
        "Write a request that asks for quotes and for “not in the text”",
        "Compare an answer with its source and find changes in meaning"
      ],
      learn:[
        {
          h:"Fifteen dollars",
          body:[
            {lead:"In October 2023, New York City started a chatbot to help business owners understand the city’s rules."},
            "The city said that the chatbot would use information from more than 2,000 of its own web pages for businesses. It ran on Microsoft’s Azure AI service. That sounds safe: an official tool with official pages.",
            "In March 2024, journalists at The Markup tested it. It gave wrong answers about several laws. For example, it said that shops could refuse cash, but a 2020 city law says they must accept it. A few days later, Reuters reported the old minimum wage. A business owner who trusted that answer could have paid people too little.",
            "The mayor at that time, Eric Adams, agreed that some answers were wrong and said that the tool was still a pilot, or test. A city spokesperson said that it had already given thousands of people accurate answers. The city later told users not to treat the answers as legal advice. In early February 2026, under a new mayor who wanted to save money, the city took the chatbot offline.",
            "Neither the city nor Microsoft answered Reuters’ questions about the cause of the errors. So we can’t say whether an old page was the reason. But the case shows the point of this lesson: “it uses our documents” is not the same as “it is right.”"
          ]
        },
        {
          h:"What your material changes",
          body:[
            "Without material, a chatbot answers from patterns in its training. When you paste a text or attach a file, the answer can be based on that text. This is called [[grounding-ai|grounding]], and the text you give is the [[ai-source-material|source material]]. Some tools do it automatically by searching the web or your files first.",
            "Here is the difference. **Practice case:** you work at a clinic, and its website needs a short “questions and answers” page about canceling appointments. First you ask without any material:",
            {ex:"Write a short answer for our clinic’s website: How do I cancel an appointment?", label:"Example: the request"},
            {
              ex:"Please call us at least 24 hours before your appointment. Late cancellations may be charged a fee.",
              label:"Sample AI answer (written for this lesson)"
            },
            "Many clinics have rules like these. Yours doesn’t. So you attach the clinic’s folder of leaflets and ask again:",
            {
              ex:"You can cancel with our online form or by phone, at least 24 hours before your appointment.",
              label:"Sample AI answer (written for this lesson)"
            },
            "This is closer, and more dangerous. The online form is real. But the folder has two leaflets. The one from 2024 says 24 hours. The one from January 2027 says 48 hours. The tool combined them into one confident sentence."
          ]
        },
        {
          h:"Before you paste: four questions",
          body:[
            {
              table:[
                ["Question", "Why it matters"],
                ["Is it **current**?", "An old version gives old answers. Look for a date, and remove old copies."],
                ["Is it **complete**?", "If page 2 has the exceptions, page 1 alone misleads."],
                ["Is it the **right part**?", "A short, relevant passage is easier to use and to check than 60 pages."],
                ["Am I **allowed** to share it?", "Private, confidential or personal text stays out. Unit 4 covers this: {{what-not-to-paste}}."]
              ]
            },
            "About the right part: in a study published in 2024, Nelson Liu and others hid the needed information at different places in long texts. The models they tested usually did best when it was near the beginning or the end, and worse when it was in the middle. Newer tools may do better. Choosing the right two pages helps with any tool, and it helps *you* to check."
          ]
        },
        {
          h:"Ask for proof as well as an answer",
          body:[
            "For the next try, copy only the current leaflet. It contains no patient information, and anyone can pick it up in the waiting room.",
            {
              ex:"To cancel or change an appointment, use the online form or call us at least 48 hours before. You don’t need to give a reason. If you feel too ill to come, call as soon as you can.",
              label:"Example: the leaflet, January 2027"
            },
            {
              ex:"Answer the four questions below for our website. Use only the leaflet text. After each answer, copy the sentence you used. If the leaflet doesn’t answer a question, write “Not in the text.”\n1 How do I cancel? 2 Do I have to say why? 3 What if I’m ill that morning? 4 Is there a fee if I don’t come?",
              label:"Example: the request"
            },
            {
              ex:"1. Use the online form or call at least 48 hours before. (“…use the online form or call us at least 48 hours before.”)\n2. No. (“You don’t need to give a reason.”)\n3. Call as soon as you can. There is no fee. (“If you feel too ill to come, call as soon as you can.”)\n4. Not in the text.",
              label:"Sample AI answer (written for this lesson)"
            },
            "Now you can check quickly, because each answer has its proof next to it. First make sure that the quoted sentences are really in the leaflet, because a tool can change a quote. Then compare each answer with its quote.",
            "Answers 1, 2 and 4 are fine. In answer 3, “There is no fee” has no support. The quote doesn’t say it, and answer 4 says that fees aren’t in the text. Delete that sentence.",
            "“Not in the text” is a useful result too. It tells you that patients may have a question the leaflet doesn’t answer. Ask the clinic manager, not the tool."
          ]
        },
        {
          h:"Three places where it can go wrong",
          body:[
            {
              fig:"<svg viewBox=\"0 0 340 384\"><defs><marker id=\"t5u2a4\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-panel\" x=\"12\" y=\"8\" width=\"150\" height=\"60\" rx=\"9\" stroke-width=\"2\"/><text x=\"87\" y=\"34\" text-anchor=\"middle\">Your document</text><text class=\"s\" x=\"87\" y=\"54\" text-anchor=\"middle\">leaflet, rules, list</text><rect class=\"d-rose\" x=\"190\" y=\"8\" width=\"138\" height=\"60\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"259\" y=\"32\" text-anchor=\"middle\">Old or incomplete?</text><text class=\"s\" x=\"259\" y=\"52\" text-anchor=\"middle\">Check the date</text><path class=\"d-ink\" d=\"M87 68 V104\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a4)\"/><rect class=\"d-panel\" x=\"12\" y=\"108\" width=\"150\" height=\"60\" rx=\"9\" stroke-width=\"2\"/><text x=\"87\" y=\"134\" text-anchor=\"middle\">The part it uses</text><text class=\"s\" x=\"87\" y=\"154\" text-anchor=\"middle\">a few sentences</text><rect class=\"d-rose\" x=\"190\" y=\"108\" width=\"138\" height=\"60\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"259\" y=\"132\" text-anchor=\"middle\">Missed the right part?</text><text class=\"s\" x=\"259\" y=\"152\" text-anchor=\"middle\">Ask for the quote</text><path class=\"d-ink\" d=\"M87 168 V204\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a4)\"/><rect class=\"d-panel\" x=\"12\" y=\"208\" width=\"150\" height=\"60\" rx=\"9\" stroke-width=\"2\"/><text x=\"87\" y=\"234\" text-anchor=\"middle\">The answer</text><text class=\"s\" x=\"87\" y=\"254\" text-anchor=\"middle\">in new words</text><rect class=\"d-rose\" x=\"190\" y=\"208\" width=\"138\" height=\"60\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"259\" y=\"232\" text-anchor=\"middle\">Meaning changed?</text><text class=\"s\" x=\"259\" y=\"252\" text-anchor=\"middle\">Compare with quote</text><path class=\"d-ink\" d=\"M87 268 V304\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a4)\"/><rect class=\"d-sage\" x=\"12\" y=\"308\" width=\"316\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"334\" text-anchor=\"middle\">You decide what to publish</text><text class=\"s\" x=\"170\" y=\"356\" text-anchor=\"middle\">and ask a person about the gaps</text><path class=\"d-ink\" d=\"M162 38 H190 M162 138 H190 M162 238 H190\" stroke-width=\"2\" stroke-dasharray=\"4 4\"/></svg>",
              alt:"A path from your document, to the part the tool uses, to the answer in new words. Each stage has a risk and a check. The document may be old or incomplete: check the date. The tool may miss the right part: ask for the quote. The meaning may change in the answer: compare with the quote. At the end, you decide what to publish and ask a person about the gaps.",
              cap:"Good material protects you at the first stage. Quotes help with the other two."
            },
            "Professional tools have the same three weak points. Researchers led by Varun Magesh tested three AI research tools for lawyers in spring 2024, using about 200 legal questions. The tools searched real legal documents before answering. They made fewer errors than a general chatbot, but each one still gave false or badly supported answers to more than 1 question in 6, and one of them to about 1 in 3. The tools have changed since then. The need to open the source has not."
          ]
        },
        {
          h:"Your turn: three documents",
          body:[
            {h:"Your turn"},
            "**Practice case:** you run a bike shop. A customer writes: “How much is a brake service? And if I bring the bike on Thursday morning, can I have it back the same day?” You have three documents:",
            {
              list:[
                "**A.** Price list 2025: “Brake service: 30.”",
                "**B.** Price list, January 2027: “Brake service: 36. Same-day service on Tuesdays and Wednesdays only.”",
                "**C.** An email from a supplier with the prices you pay and another customer’s name."
              ]
            },
            "Decide which document to give the tool, and say why the others stay out. Then write the request."
          ]
        },
        {
          h:"Check Your turn",
          body:[
            "Give the tool only **B**. Document A is old, and if it’s there, 30 may appear in the answer. Document C is confidential, and it doesn’t answer the question.",
            {
              ex:"Write a friendly reply to the customer’s two questions, in under 50 words. Use only the price list below. After the reply, copy the sentences you used. If something isn’t in the list, tell me and don’t guess.\n[The customer’s questions, without the name] [Price list B]",
              label:"Model request"
            },
            {
              ex:"Hi! A brake service costs 36. We offer same-day service on Tuesdays and Wednesdays, so on Thursday we can’t promise it. Would one of those days suit you?",
              label:"A reply that the list supports"
            },
            "This request took longer to write than the reply. For one short message, you could simply answer. The method becomes useful when the document is long, or when you answer the same kind of question every day."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to check"],
                ["A help chat on a shop’s website", "Does it link to the rule? Open the link and look for a date."],
                ["Search results with an AI summary", "Do the linked pages really say that?"],
                ["An assistant in your email or files", "Which file did it use: the final version or an old draft?"],
                ["Your own shared folder", "Mark old files “old”. This helps people as much as tools."]
              ]
            }
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["Mistake", "Better"],
                ["Attaching the whole folder", "Give the one current document, or the right pages"],
                ["Believing that “use only this text” guarantees it", "Treat it as a strong request, and compare the answer with the text"],
                ["Seeing a quote and stopping there", "Find the quote in the source, then ask if it supports the answer"],
                ["Treating “not in the text” as a failure", "Use it as a list of questions for a person"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["ai-source-material", "grounding-ai", "hallucination", "version-history"]}]}
      ],
      try:[
        {
          id:"t5u2-l4-x1",
          after:0,
          type:"mcq",
          q:"New York City’s official business chatbot said the minimum wage was $15 an hour when it was already $16. What can we safely say about this answer?",
          options:[
            {t:"It came from an old city page that nobody had updated.", why:"That’s possible, but no one confirmed it. Even a likely story is still a guess."},
            {t:"It shows that official documents are usually wrong.", why:"The city’s pages may have been right. The chatbot’s answer was wrong."},
            {
              t:"It was a small mistake, because $15 is close to $16.",
              why:"If you’re paid by the hour, a dollar less is real money, and paying it is against the law."
            },
            {
              t:"It was an old figure, and the cause was not explained.",
              ok:true,
              why:"The rate had changed on January 1, 2024, so $15 was out of date. Reuters asked about the cause but got no explanation."
            }
          ]
        },
        {
          id:"t5u2-l4-x2",
          after:2,
          type:"sort",
          q:"You want a tool to answer questions about booking library rooms. Which material should you give it?",
          buckets:["Give it", "Keep it out"],
          items:[
            {t:"The booking rules, dated last month", b:0, why:"These rules are current, and they’re about booking rooms."},
            {t:"The booking rules from three years ago", b:1, why:"The tool could mix old and new rules in one answer."},
            {t:"The page with the exceptions for school groups", b:0, why:"If you leave out the exceptions, school groups will get incomplete answers."},
            {t:"A list of people who booked rooms, with phone numbers", b:1, why:"Names and phone numbers are personal information, and the tool doesn’t need them for its answers."},
            {t:"The full 90-page building manual", b:1, why:"One page about booking is easier to use and to check than a 90-page manual."}
          ]
        },
        {
          id:"t5u2-l4-x3",
          after:3,
          type:"spot",
          q:"The source says: “Members can borrow up to six books for three weeks. Films can be borrowed for one week. Members under 12 need a parent’s signature to join.” Tap the parts of the AI answer that the source doesn’t support.",
          ask:"isn’t supported by the source",
          parts:[
            {t:"You can borrow six books at a time", flag:false, why:"The source says “up to six books,” so this part is right."},
            ", and ",
            {t:"you can keep them for three weeks", flag:false, why:"The source gives three weeks for books too."},
            ". ",
            {t:"Films are also lent for three weeks", flag:true, why:"Films can be borrowed for only one week, according to the source."},
            ". ",
            {t:"Children under 12 need a parent’s signature to join", flag:false, why:"The source has the same rule about the signature."},
            ", and ",
            {
              t:"a parent must stay with them in the library",
              flag:true,
              why:"The source says nothing about a parent staying. Many libraries have a rule like this, so it sounds right."
            },
            "."
          ]
        },
        {
          id:"t5u2-l4-x4",
          after:4,
          type:"order",
          q:"Put these steps for working from a document in a sensible order.",
          items:[
            {t:"Check that the document is the current version", why:"If you start with an old version, all the answers after it can be wrong."},
            {t:"Remove private details and choose the pages you need", why:"Take out private details before you put anything into the tool."},
            {t:"Ask for answers with the sentences they come from", why:"You need these sentences for the next step, when you look them up in the document."},
            {t:"Find each quote in the document", why:"The tool can change or invent a quote, so make sure that it’s really there."},
            {t:"Compare each answer with its quote", why:"Once you’ve found the quote, you can see whether the answer means the same thing."}
          ]
        },
        {
          id:"t5u2-l4-x5",
          after:3,
          type:"mcq",
          q:"A tool answers: “Your deposit is always returned. (‘Deposits are returned if the room is left clean.’)” The quote is really in the document. What is the problem?",
          options:[
            {t:"The quote is invented, so the answer can’t be used.", why:"The question says that the quote is really in the document."},
            {t:"There is no problem, because there is a real quote.", why:"A real quote shows you where to look. You still have to compare it with the answer."},
            {t:"The quote is real, but it doesn’t support “always”.", ok:true, why:"The room has to be left clean. The answer lost this condition when it said “always.”"},
            {t:"The answer should not include a quote for the reader.", why:"You need the quote to check the answer. You can remove it later, before readers see the text."}
          ]
        },
        {
          id:"t5u2-l4-x6",
          after:4,
          type:"explain",
          q:"A coworker says, “Our new assistant only uses our own documents, so we don’t have to check it.” Reply kindly, with two reasons.",
          size:"3–5 sentences",
          model:"It’s good that the assistant uses our documents, because it will guess less. But the documents may be old, and then the answers will be old too. In 2024, New York City’s chatbot was built on the city’s own pages, and it still gave the old minimum wage. The tool can also choose the wrong part or change the meaning. So let’s keep only current versions in the folder and open the source for important answers.",
          points:[
            "Agrees that using your own documents helps",
            "Mentions old or incomplete documents",
            "Mentions a wrong part or a changed meaning",
            "Suggests one practical habit"
          ]
        }
      ],
      apply:{
        intro:"Use a public document, such as opening hours, the rules of a sports center or a product guide. No AI tool is needed.",
        tasks:[
          {
            t:"Test a document before anyone relies on it",
            how:[
              "Find the date or version. If there isn’t one, write that down.",
              "Write three questions a real reader would ask.",
              "Answer each one with a sentence copied from the document, or with “Not in the text.”",
              "Now answer the first question in your own words. Did you lose a condition, such as “if”, “only” or “at least”?"
            ],
            write:"Document and date… three questions with quotes or “not in the text”… my own words… what I almost lost…"
          },
          {
            t:"Optional: give the task to an assistant",
            how:["Paste only public text. Ask your three questions, and ask for quotes and “Not in the text.”", "Compare its answers with yours."]
          }
        ],
        proof:"Three questions answered with quotes, and one condition that is easy to lose."
      },
      read:[{book:"nistgai", where:"Section 2.2 “Confabulation”", note:"A short official description of confident, false content."}],
      sources:[
        {
          t:"Reuters (April 2024), New York City defends AI chatbot that advised entrepreneurs to break laws (published by ThePrint)",
          url:"https://theprint.in/tech/new-york-city-defends-ai-chatbot-that-advised-entrepreneurs-to-break-laws/2028375"
        },
        {
          t:"The Markup (March 29, 2024), NYC’s AI Chatbot Tells Businesses to Break the Law",
          url:"https://themarkup.org/news/2024/03/29/nycs-ai-chatbot-tells-businesses-to-break-the-law"
        },
        {
          t:"The Markup and THE CITY (January 30, 2026, updated February 4), on the end of the chatbot",
          url:"https://themarkup.org/artificial-intelligence/2026/01/30/mamdani-to-kill-the-nyc-ai-chatbot-we-caught-telling-businesses-to-break-the-law"
        },
        {t:"New York State Department of Labor, History of the General Hourly Minimum Wage", url:"https://dol.ny.gov/history-minimum-wage-new-york-state"},
        {
          t:"Liu, N. F. and others (2024), Lost in the Middle: How Language Models Use Long Contexts, Transactions of the Association for Computational Linguistics",
          url:"https://aclanthology.org/2024.tacl-1.9/"
        },
        {
          t:"Magesh, V. and others (2025), Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools, Journal of Empirical Legal Studies, 22, 216–242 (free copy from an author’s page)",
          url:"https://nlp.stanford.edu/~manning/papers/Magesh-Hallucination%E2%80%90Free-2025.pdf"
        }
      ]
    },
    {
      id:"t5u2-l5",
      title:"Working in rounds: judge the draft, then steer it",
      minutes:65,
      hook:{
        q:"Researchers gave AI models the same tasks in two ways: all the details in one message, or a little at a time over several messages. What happened when the details came a little at a time?",
        options:[
          "The results were better, because the model could think longer",
          "There was no real difference",
          "The results were much worse on average",
          "The models refused to continue"
        ],
        answer:2,
        reveal:"**They were much worse on average.** The scores fell by about 39%. The models often guessed too early, and then built on their own wrong guess. So a long chat doesn’t improve a text by itself. Rounds help when *you* judge each draft, ask for clear changes, and know when to start again."
      },
      goals:[
        "Judge a draft in a useful order: facts, goal, structure, then wording",
        "Write feedback that names a problem and the change you want",
        "Check that a new draft didn’t change something that was right",
        "Decide when to accept, steer, start again or finish by hand"
      ],
      learn:[
        {
          h:"Lost in a long conversation",
          body:[
            {lead:"In 2025, Philippe Laban and three other researchers published a study with a memorable title: “LLMs Get Lost in Multi-Turn Conversation.”"},
            "They took tasks such as math problems, summaries and pieces of code. Each task was cut into small parts. Then another AI model played the user and gave one part per message. The team ran more than 200,000 of these conversations with 15 AI models.",
            "All the information arrived in the end. Even so, the results were about 39% lower on average than when everything came in one message. The models often gave a full answer before they had all the facts. Later, they held on to their first guesses.",
            "The users in the study were not real people, and nobody judged the drafts or corrected them. That part is your job, and it’s what this lesson is about."
          ]
        },
        {
          h:"A first try that is too quick",
          body:[
            "**Practice case:** a library needs a notice for a seed swap. People bring seeds from their gardens and exchange them. You are writing the notice, and you start too quickly:",
            {ex:"Write a notice for our community event.", label:"Example: the request"},
            {
              ex:"Join us for a wonderful community event! There will be something for everyone, with fun activities, refreshments and great company. Don’t miss it!",
              label:"Sample AI answer (written for this lesson)"
            },
            "It could be a notice for almost anything. It’s tempting to write something like this now:",
            {ex:"Make it better and more exciting.", label:"Example: weak feedback"},
            {
              ex:"Get ready for an UNFORGETTABLE day! Our amazing community event is back and bigger than ever, with thrilling activities for the whole family!",
              label:"Sample AI answer (written for this lesson)"
            },
            "“Better” gave no direction, so the tool returned *more* of the same. It also added two new claims: “back” and “bigger than ever.” The problem was never the energy of the text. The facts were missing."
          ]
        },
        {
          h:"Judge first, in this order",
          body:[
            "Before you ask for a change, read the draft and find the biggest problem. This order saves work:",
            {
              ol:[
                "**Facts and promises.** Is anything wrong, invented or missing?",
                "**Goal and reader.** Will this reader know what to do?",
                "**Order and length.** Is the most important thing first?",
                "**Wording.** Does it sound like you?"
              ]
            },
            "Wording comes last, because there’s no reason to polish a sentence that you may delete.",
            "Going around this loop is called [[ai-iteration|iteration]], or working in rounds. After each round you have four choices, and only one of them is “ask again.”",
            {
              fig:"<svg viewBox=\"0 0 340 392\"><defs><marker id=\"t5u2a5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-panel\" x=\"70\" y=\"8\" width=\"200\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"35\" text-anchor=\"middle\">Read the draft</text><path class=\"d-ink\" d=\"M170 52 V76\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a5)\"/><rect class=\"d-gold\" x=\"70\" y=\"80\" width=\"200\" height=\"62\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"104\" text-anchor=\"middle\">Judge it</text><text class=\"s\" x=\"170\" y=\"124\" text-anchor=\"middle\">facts, goal, order, wording</text><path class=\"d-ink\" d=\"M170 142 V170\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a5)\"/><text x=\"170\" y=\"190\" text-anchor=\"middle\">What is left to fix?</text><path class=\"d-ink\" d=\"M80 200 V224\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a5)\"/><path class=\"d-ink\" d=\"M260 200 V224\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a5)\"/><rect class=\"d-sage\" x=\"12\" y=\"228\" width=\"150\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"87\" y=\"252\" text-anchor=\"middle\">Nothing: accept</text><text class=\"s\" x=\"87\" y=\"274\" text-anchor=\"middle\">use it as it is</text><rect class=\"d-lup\" x=\"178\" y=\"228\" width=\"150\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"253\" y=\"252\" text-anchor=\"middle\">One or two: steer</text><text class=\"s\" x=\"253\" y=\"274\" text-anchor=\"middle\">name them, ask again</text><rect class=\"d-rose\" x=\"12\" y=\"310\" width=\"150\" height=\"72\" rx=\"9\" stroke-width=\"2\"/><text x=\"87\" y=\"334\" text-anchor=\"middle\">Wrong path:</text><text x=\"87\" y=\"354\" text-anchor=\"middle\">start again</text><text class=\"s\" x=\"87\" y=\"373\" text-anchor=\"middle\">all facts, new chat</text><rect class=\"d-panel\" x=\"178\" y=\"310\" width=\"150\" height=\"72\" rx=\"9\" stroke-width=\"2\"/><text x=\"253\" y=\"334\" text-anchor=\"middle\">Tiny: finish</text><text x=\"253\" y=\"354\" text-anchor=\"middle\">by hand</text><text class=\"s\" x=\"253\" y=\"373\" text-anchor=\"middle\">faster than asking</text><path class=\"d-ink\" d=\"M328 260 H334 V30 H274\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a5)\"/></svg>",
              alt:"A loop. Read the draft, judge it for facts, goal, order and wording, then ask what is left to fix. There are four choices. Nothing: accept it. One or two problems: steer, which means naming them and asking again; an arrow returns to reading the draft. Wrong path: start again in a new chat with all the facts. Tiny: finish by hand.",
              cap:"Only one of the four choices continues the same chat."
            }
          ]
        },
        {
          h:"Two useful rounds",
          body:[
            "The first draft of the seed swap notice is on the wrong path. Don’t repair it. Start again, with everything in one message:",
            {
              ex:"Write a notice for the library door. Goal: people who garden come and bring seeds.\nFacts: Seed Swap, Saturday, April 10, 14:00–16:00, Room 2. Free. Bring seeds in envelopes with the plant’s name on them. You can come without seeds. The main door is closed for repairs; use the side door.\nUnder 70 words, plain and friendly. Don’t add facts.",
              label:"Example: the request"
            },
            {
              ex:"Seed Swap at the library! Saturday, April 10, 14:00–16:00, Room 2. Free. Bring seeds from your garden and take home something new. Please put them in envelopes with the plant’s name. No seeds? You’re still welcome. Register at the front desk. Note: the main door is closed for repairs, so please use the side door.",
              label:"Sample AI answer (written for this lesson)"
            },
            "Judge it. *Facts:* “Register at the front desk” is invented. *Goal:* clear. *Order:* people standing at the closed door need the line about the side door first. *Wording:* fine. So name two problems and protect the rest:",
            {
              ex:"Two changes. 1. Delete the sentence about registering; nobody has to register. 2. Move the sentence about the side door to the top, because the notice hangs on the closed door. Keep everything else exactly the same.",
              label:"Example: clear feedback"
            },
            {
              ex:"Main door closed for repairs: please use the side door. Seed Swap at the library! Saturday, April 10, 14:00–17:00, Room 2. Free. Bring seeds from your garden and take home something new. Please put them in envelopes with the plant’s name. No seeds? You’re still welcome.",
              label:"Sample AI answer (written for this lesson)"
            },
            "Both changes are there. But look at the time. It says 17:00 now, and it was 16:00 before. A tool usually writes the whole text again, so a correct detail can change without any warning.",
            "You will find it if you compare the draft with your *facts*, and not only with your two requests. Correct the number by hand and stop. Another round could change something else.",
            "Stopping too early is common. In a 2023 study, ten people with little experience worked on a chatbot’s instructions. Most were satisfied as soon as it worked once.",
            {key:"After every round, check two things: did the change happen, and did anything else change?"}
          ]
        },
        {
          h:"Feedback that gives direction",
          body:[
            "Good [[ai-steering|steering]] names the place, the problem and the change. It works for people too.",
            {
              table:[
                ["Weak", "Clear"],
                ["“Make it better.”", "“Put the date in the first line.”"],
                ["“Too long.”", "“Cut it to 50 words. Keep the time, place and price.”"],
                ["“More professional.”", "“Remove the exclamation marks and the jokes.”"],
                ["“It’s wrong.”", "“The price is 5, not 15. Correct it in both places.”"]
              ]
            },
            "Give one or two changes at a time, beginning with the biggest. When you have repeated the same correction twice, stop steering. Open a new chat and write one full request with everything you have learned. The researchers in the opening study also suggest a new conversation with all the information together. They call this a temporary fix, not a real solution."
          ]
        },
        {
          h:"Your turn 1: judge and steer",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** a language school asked a tool for a message to parents. The facts: the school is closed on Monday, February 22; Monday’s classes move to Thursday, February 25, at the same times; parents don’t need to reply.",
            {
              ex:"Dear parents, we hope this message finds you well! We are writing to share some exciting news about our schedule. As you may know, our school always tries to offer the best learning experience. The school will be closed on Monday, February 22. Classes will move to later in the week. Please confirm by email.",
              label:"Sample AI answer (written for this lesson)"
            },
            "Judge the draft in the order facts, goal, order, wording. Then write feedback with the **two** most important changes."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ex:"Two changes. 1. Correct the facts: Monday’s classes move to Thursday, February 25, at the same times, and parents don’t need to reply. 2. Put the closing day and the new day in the first sentence, and delete the introduction. Keep the friendly greeting.",
              label:"Model feedback"
            },
            "“Later in the week” is too vague for a parent who has to plan, and “please confirm” is invented. Those come first. “Exciting news” is a strange way to describe a closed school, but it disappears with the introduction. If your feedback began with “exciting,” look at the order again."
          ]
        },
        {
          h:"Your turn 2: three rounds for one notice",
          body:[
            {h:"Your turn 2"},
            {
              lab:"write",
              tool:"draft",
              task:"t5u2-l5-s1",
              textLabel:"Your brief",
              words:[90, 320],
              t:"Your turn 2: improve a weak request in three rounds",
              prompt:"Work through the three rounds in the brief. Write your new request, then your feedback on the sample draft, then the final notice.",
              text:"**The weak request:** “Write a notice about our garden event.”\n\n**The facts:** Open Day at the community garden · Saturday, May 15, 10:00–13:00 · free · tea for everyone, but bring your own cup · children come with an adult · use the main gate, because the river gate is closed · in heavy rain, we move to Sunday, May 16, at the same time.\n\n**Round 1.** Write a clear request: goal, audience, context, limits.\n\n**Round 2.** Here is a sample AI answer, written for this lesson:\n\n“Come to our Garden Open Day on Saturday, May 15, from 10:00 to 13:00! Explore our beautiful garden and enjoy free tea and cake. All ages are welcome. The event takes place rain or shine. Find us at the community garden.”\n\nCompare it with the facts. Write feedback with the two or three most important changes.\n\n**Round 3.** Finish the notice by hand, in 70 words or fewer.",
              rubric:[
                "My request has a goal, readers, facts and limits",
                "My feedback starts with wrong or missing facts",
                "My feedback says what to change, not only what is bad",
                "My final notice has the day, time, gate, cup and rain plan",
                "My final notice has nothing that isn’t in the facts"
              ]
            },
            "A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"**Round 1.** Write a notice for a garden’s Open Day. Goal: neighbors who have never visited come and find the right gate. Facts: [all the facts]. Under 70 words, friendly and plain. Don’t add facts.\n\n**Round 2.** Three changes. 1. Correct the rain plan: in heavy rain we move to Sunday, May 16, same time. 2. Delete “cake,” and ask people to bring a cup. 3. Add that children come with an adult, and that only the main gate is open.\n\n**Round 3.** Open Day at the community garden. Saturday, May 15, 10:00–13:00. Free. Come and see the garden and have some tea with us. Please bring your own cup. Children are welcome with an adult. Use the main gate; the river gate is closed. Heavy rain? We’ll do it on Sunday, May 16, at the same time.",
              label:"Model for the three rounds"
            },
            "The most serious problem was “rain or shine.” It sounds normal in a notice, and it could send people to an empty garden. If you found the cake first, that’s fine, but ask which mistake would hurt a visitor more."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**Comments in shared documents:** “Unclear” helps nobody. “Which Tuesday?” gets an answer.",
                "**Work with a designer, a builder or a hairdresser:** say what to change and what to keep.",
                "**Version history** in document apps lets you compare two drafts and return to an earlier one ({{version-history}}).",
                "**Photo and text apps** with a “try again” button: it makes another guess, but it doesn’t tell the tool what was wrong."
              ]
            }
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["Mistake", "Better"],
                ["Asking again before you have judged the draft", "Name the biggest problem first"],
                ["Fixing words while a fact is wrong", "Facts, goal, order, then wording"],
                ["Checking only the part you asked about", "Compare the whole draft with your facts"],
                ["Twenty rounds in one long chat", "Start again with one complete request"],
                ["Asking the tool to change one word", "Change it yourself"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["ai-iteration", "ai-steering", "version-history"]}]}
      ],
      try:[
        {
          id:"t5u2-l5-x1",
          after:0,
          type:"mcq",
          q:"In the study by Laban and others, why did results fall when details came a little at a time?",
          options:[
            {t:"Real users became tired and wrote unclear messages.", why:"No real users took part. An AI model played the users, so nobody got tired."},
            {t:"Some of the details were never given to the models.", why:"The models did get all the details in the end. Only the timing was different."},
            {t:"The models had too little time for each message.", why:"The study didn’t say that time was the problem. It found that models guess too early."},
            {t:"Models guessed early and held on to the guess.", ok:true, why:"The models got the later facts, but their first wrong idea stayed in the answer."}
          ]
        },
        {
          id:"t5u2-l5-x2",
          after:2,
          type:"order",
          q:"A draft has these four problems. In which order should you deal with them?",
          items:[
            {t:"It gives the wrong price", why:"A wrong price can cost someone money, so correct it first."},
            {t:"It doesn’t tell readers how to sign up", why:"Readers can’t sign up if they don’t know how, so the text misses its goal."},
            {t:"The date is in the last line", why:"Moving the date changes only the order. Do it when the content is right."},
            {t:"It uses the word “great” three times", why:"Leave the wording for last, because this sentence may change anyway."}
          ]
        },
        {
          id:"t5u2-l5-x3",
          after:4,
          type:"sort",
          q:"Is this feedback clear or weak?",
          buckets:["Clear", "Weak"],
          items:[
            {t:"“Move the phone number to the first line.”", b:0, why:"The tool learns what to move and where to put it."},
            {t:"“I don’t like it. Try again.”", b:1, why:"The tool doesn’t know what you disliked, so it can only make another guess."},
            {t:"“Explain ‘deposit’ in five or six words after you use it.”", b:0, why:"This feedback names the word, says what to do and gives a length."},
            {t:"“Give it more personality.”", b:1, why:"The tool can’t know whose personality you mean. A sample or a clear feature would help."},
            {t:"“Keep paragraph 1. Cut paragraph 2 to one sentence.”", b:0, why:"The tool knows what to keep and what to change."},
            {t:"“Make it perfect.”", b:1, why:"“Perfect” doesn’t tell the tool what the problem is or what to change."}
          ]
        },
        {
          id:"t5u2-l5-x4",
          after:3,
          type:"spot",
          q:"A bike shop’s facts: spring check, 25 per bike, March 1 to 31, book by phone, closed on Mondays. The owner asked for one change only: “Make the first line shorter.” Tap everything in the new draft that no longer matches the facts.",
          ask:"doesn’t match the facts",
          parts:[
            {t:"Spring check for your bike!", flag:false, why:"The owner asked for a shorter first line, and here it is."},
            " ",
            {t:"Only 25 per bike", flag:false, why:"The price is still 25 per bike, as in the facts."},
            ", ",
            {t:"from March 1 to April 30", flag:true, why:"The offer should end on March 31. The tool changed the date, and nobody asked for that."},
            ". ",
            {t:"Book online or by phone", flag:true, why:"The shop takes bookings only by phone. The tool added “online.”"},
            ". ",
            {t:"We’re closed on Mondays", flag:false, why:"The facts also say that the shop is closed on Mondays."},
            "."
          ]
        },
        {
          id:"t5u2-l5-x5",
          after:2,
          type:"match",
          q:"Match each situation to the best next move.",
          pairs:[
            ["The draft is right and clear", "Accept it", "If the draft is already good, another round brings new risks and no benefit."],
            ["One good paragraph is in the wrong place", "Steer: say where to move it", "You can easily say what’s wrong, and the rest of the draft can stay."],
            [
              "You have corrected the same thing twice, and it keeps coming back",
              "Start again with one full request",
              "The chat is holding on to an early guess, so a third correction probably won’t help."
            ],
            ["A name is missing one letter", "Fix it by hand", "You can add one letter faster than you can ask for it, and nothing else will change."]
          ]
        },
        {
          id:"t5u2-l5-x6",
          after:4,
          type:"explain",
          q:"A coworker shows you a chat with fifteen rounds and says, “It keeps getting worse!” Explain what may be happening and what to do now.",
          size:"3–5 sentences",
          model:"In a long chat, a tool may hold on to its early guesses, even after you correct them. Each round also rewrites the text, so correct details can change. I’d stop and make a list of what the text needs: the goal, the reader, the facts and the limits. Then I’d open a new chat and put all of it in one message. After that, one or two rounds with clear feedback should be enough, and I’d make the last small changes by hand.",
          points:[
            "Gives a reason why long chats can go wrong",
            "Suggests starting again with everything in one request",
            "Mentions clear feedback or an order for judging",
            "Says when to stop or finish by hand"
          ]
        }
      ],
      apply:{
        intro:"Practice with a text and a person. No AI tool is needed.",
        tasks:[
          {
            t:"Give two rounds of useful feedback",
            how:[
              "Find a short public text that could be better, such as a poster, a sign or a web page.",
              "Judge it in order: facts, goal, order, wording. Write one note for each.",
              "Turn your two biggest notes into clear feedback: the place, the problem and the change.",
              "Rewrite the text yourself. Then check: did you change anything that was right?"
            ],
            write:"The text… facts… goal… order… wording… my two pieces of feedback… my new version…"
          },
          {
            t:"Optional: use an assistant for the rounds",
            how:[
              "Use only public or made-up facts. Keep your list of facts beside you.",
              "Stop after three rounds, and finish by hand. Write down what changed without your request."
            ]
          }
        ],
        proof:"Four notes, two pieces of clear feedback, and a new version with the facts checked."
      },
      read:[{book:"bcs", where:"Chapter 8, “Feedback in the Writing Process”", note:"Written about people, and useful for your own feedback to a tool."}],
      sources:[
        {t:"Laban, P. and others, LLMs Get Lost in Multi-Turn Conversation (first posted in 2025; peer-reviewed for the ICLR 2026 conference)", url:"https://arxiv.org/abs/2505.06120"},
        {t:"ICLR 2026, conference page for the same paper", url:"https://iclr.cc/virtual/2026/oral/10009147"},
        {
          t:"Zamfirescu-Pereira, J. D. and others (2023), Why Johnny Can’t Prompt: How Non-AI Experts Try (and Fail) to Design LLM Prompts, CHI 2023",
          url:"https://people.eecs.berkeley.edu/~bjoern/papers/zamfirescu-johnny-chi2023.pdf"
        }
      ]
    },
    {
      id:"t5u2-l6",
      title:"A thinking partner that doesn’t just agree",
      minutes:60,
      hook:{
        q:"In an experiment, people invented a toy using a brick and a fan. Some of them used ChatGPT for ideas. How many of those people, working separately, chose the same name: “Build-a-Breeze Castle”?",
        options:["None", "Two", "Nine", "Forty"],
        answer:2,
        reveal:"**Nine.** They didn’t know about each other, and each of them probably thought the name was original. With the AI tool, 94% of the ideas shared concepts with others. Without it, every idea was different. This lesson shows how to use an AI tool in your thinking and still think your own thoughts."
      },
      goals:[
        "Explain how an AI tool can improve one idea and still make a group’s ideas more alike",
        "Write down your own thinking before you ask",
        "Ask for questions, gaps and the strongest case against your idea",
        "Decide what to use, check or ignore, and whom to ask in person"
      ],
      learn:[
        {
          h:"Nine castles",
          body:[
            {
              lead:"In May 2025, the journal Nature Human Behaviour published a study of variety in brainstorming by Lennart Meincke, Gideon Nave and Christian Terwiesch."
            },
            "They looked at ideas from five experiments. In one, people had to invent a toy from a brick and a fan. The people who used ChatGPT often got good ideas. But nine of them, separately, gave their toy the same name.",
            "The researchers made 45 comparisons of how varied the ideas were. In 37 of them, the group with ChatGPT had clearly less variety.",
            "An earlier study found both sides of this. In 2024, Anil Doshi and Oliver Hauser had 293 people write very short stories. Writers who could get up to five AI ideas wrote stories that readers rated as a little more original, about 8% higher. The stories were also more like one another.",
            "So one person may gain while the group loses. If ten people in a meeting ask the same kind of tool the same question, they may bring one idea ten times."
          ]
        },
        {
          h:"Think first, then ask",
          body:[
            "Does it help to think alone first? A 2025 study by Peinuan Qin and others tested this with 60 people. Half had the AI tool from the start. The others first wrote at least three ideas of their own, and then the tool opened.",
            {
              table:[
                ["What was measured", "Result for “think first”"],
                ["Likeness to the tool’s ideas", "Lower: their ideas were less similar"],
                ["Feeling that the ideas were their own", "Stronger"],
                ["Number of ideas", "A little higher, but it could be chance"],
                ["Variety of ideas", "No clear difference"]
              ]
            },
            "It was a small study with two topics, so it doesn’t settle the question. But the habit of [[think-first-ai|thinking first]] costs very little. When you have seen a fluent answer, it’s hard to forget it. Your own list protects the things that only you know.",
            {
              fig:"<svg viewBox=\"0 0 340 376\"><defs><marker id=\"t5u2a6\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-sage\" x=\"12\" y=\"8\" width=\"316\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"32\" text-anchor=\"middle\">1 Write your own list</text><text class=\"s\" x=\"170\" y=\"52\" text-anchor=\"middle\">causes, ideas, what you know</text><path class=\"d-ink\" d=\"M170 64 V88\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a6)\"/><rect class=\"d-lup\" x=\"12\" y=\"92\" width=\"316\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"116\" text-anchor=\"middle\">2 Ask what is missing</text><text class=\"s\" x=\"170\" y=\"136\" text-anchor=\"middle\">questions, other causes</text><path class=\"d-ink\" d=\"M170 148 V172\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a6)\"/><rect class=\"d-lup\" x=\"12\" y=\"176\" width=\"316\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"200\" text-anchor=\"middle\">3 Ask for the case against</text><text class=\"s\" x=\"170\" y=\"220\" text-anchor=\"middle\">how could this fail?</text><path class=\"d-ink\" d=\"M170 232 V256\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a6)\"/><rect class=\"d-gold\" x=\"12\" y=\"260\" width=\"316\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"284\" text-anchor=\"middle\">4 Ask a person who knows</text><text class=\"s\" x=\"170\" y=\"304\" text-anchor=\"middle\">someone it will affect</text><path class=\"d-ink\" d=\"M170 316 V332\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u2a6)\"/><rect class=\"d-sage\" x=\"12\" y=\"336\" width=\"316\" height=\"34\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"358\" text-anchor=\"middle\">5 You decide, and write why</text></svg>",
              alt:"Five steps from top to bottom. 1, write your own list of causes, ideas and what you know. 2, ask the tool what is missing: questions and other causes. 3, ask for the case against: how could this fail? 4, ask a person who knows, someone it will affect. 5, you decide, and write why.",
              cap:"The tool has a place in the middle. The beginning and the end are yours."
            },
            "A question like “My plan is good, right?” invites a yes. Unit 1 explains this problem ({{ai-sycophancy}}). Here we give the tool other jobs."
          ]
        },
        {
          h:"The Saturday problem",
          body:[
            "**Practice case:** you organize the volunteers for a food bank. The Saturday evening shift had eleven people, and now it has six. Before you open any tool, you write on paper:",
            {
              ex:"Possible causes: the shift is too long; people are tired in winter; nobody says thank you.\nMy favorite idea: two short shifts instead of one long one.\nWhat I know: most people left in the last two months.",
              label:"Example: your own list"
            },
            {
              ex:"Here is my thinking about losing volunteers on Saturday evenings: [the list]. Don’t solve the problem and don’t rewrite my list.\n1. Which three questions should I answer before I decide?\n2. Which possible cause have I missed?\n3. What is the strongest reason against two short shifts?",
              label:"Example: the request"
            },
            {
              ex:"1. Did people leave at about the same time, and what else changed then? Did they leave the food bank or only this shift? Did anyone ask them why?\n2. New volunteers may not know whom to ask for help. Studies show that 70% of volunteers leave because of poor communication.\n3. Two shifts need more people in total and an extra handover. With only six volunteers, this could make the shortage worse.",
              label:"Sample AI answer (written for this lesson)"
            },
            "Sort the answer into three groups:",
            {
              table:[
                ["Group", "What goes in it"],
                ["Use", "“Did anyone ask them why?” Nobody had. Also, the reason against two shifts."],
                ["Check", "Do new volunteers here lack help? What else changed two months ago?"],
                ["Ignore", "“70% of volunteers.” It has no source, so it has no place in your decision."]
              ]
            },
            "The tool didn’t find the answer. It returned a good question that nobody at the food bank had asked."
          ]
        },
        {
          h:"Ask how it could fail",
          body:[
            "People like their own plans. It helps to imagine that the plan has already failed and to look for reasons. This exercise is often called a [[ai-premortem|premortem]]. Here it is for the food bank:",
            {
              ex:"Imagine it’s three months from now. We changed to two short shifts, and it failed. Give four likely reasons. For each one, give an early sign I could watch for.",
              label:"Example: the request"
            },
            {
              ex:"1. Too few people for both shifts. Early sign: empty places in the second week.\n2. Confusion at the handover. Early sign: tasks done twice.\n3. People travel a long way for a short shift. Early sign: complaints about travel.\n4. The budget for extra paid staff runs out. Early sign: overtime costs.",
              label:"Sample AI answer (written for this lesson)"
            },
            "Reason 4 doesn’t fit, because the food bank has no paid staff. Reason 3 leads to a new question: *How do they travel home?*",
            "So you call two people who left. Both say the same thing: two months ago, the last bus on Saturday was moved from 21:30 to 20:45. The shift ends at 21:00.",
            "The solution is to finish at 20:30. No list of typical reasons could contain that bus. The questions led you toward it, and two short phone calls found it."
          ]
        },
        {
          h:"What a tool can’t bring",
          body:[
            "A tool can write the case against your idea, but no real person believes those words. The psychologist Charlan Nemeth has studied disagreement in groups for decades. In a 2018 interview, Nemeth says that someone with a real disagreement makes others think more than someone who only pretends to disagree.",
            "So use the tool to prepare, and then find a person who sees it differently. Ask someone who knows the situation or who will feel the result. And keep names and private details about volunteers, patients or coworkers out of the chat.",
            {
              tip:"In a group, ask everyone to write their own ideas before anyone opens a tool. This is close to [[brainwriting]], and it protects the variety that a shared tool can reduce."
            }
          ]
        },
        {
          h:"Your turn: automatic replies",
          body:[
            {h:"Your turn"},
            "**Practice case:** a mechanic wants every message to a bike shop to get an automatic reply written by AI, day and night, because customers hate waiting. The shop gets about 20 messages a day. Some ask for prices, some are complaints, and some say that a brake has failed.",
            "First write your own list: two good things about the plan and two worries. Then write one request to a tool that asks for missing questions, and one that asks how the plan could fail. Last, name one person you would ask."
          ]
        },
        {
          h:"Check Your turn",
          body:[
            {
              ex:"**My list.** Good: customers get an answer at night; the mechanics have more time for repairs. Worries: a wrong price; a bad answer about a broken brake.\n\n**Request 1.** Here is a plan and my own list: [plan and list]. Don’t judge the plan yet. Which three questions should the shop answer first? Which kind of message have I forgotten?\n\n**Request 2.** Imagine that the shop stopped the automatic replies after one month. Give four likely reasons and one early sign for each.\n\n**A person.** A customer who sent a complaint last month: what kind of reply would have helped?",
              label:"Model"
            },
            "The idea isn’t foolish. Thinking it through may lead to a smaller and better version: automatic replies about opening hours only, and a person for everything else. In {{ai-agents-and-permissions}} you can read more about tools that act without asking."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "Try this"],
                ["Before a meeting", "Write one idea of your own, then look at any AI summary"],
                ["Buying something big", "Ask for reasons not to buy it, then ask an owner"],
                ["Planning a trip or party", "Ask what people often forget, and compare with your list"],
                ["Names, slogans, gifts", "If a tool suggested it, search first. Others may have the same one."]
              ]
            }
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["Mistake", "Better"],
                ["Opening the tool before you have a thought of your own", "Write three lines first"],
                ["“This is a good plan, right?”", "“What is the strongest reason against it?”"],
                ["Collecting twenty objections and then doing nothing", "Choose the two that could really stop the plan"],
                ["Counting the tool as a second opinion from a person", "Ask someone who knows the situation"],
                ["Trusting a statistic because it helps your case", "No source, no place in the decision"]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["think-first-ai", "ai-premortem", "brainwriting", "sycophancy"]}]}
      ],
      try:[
        {
          id:"t5u2-l6-x1",
          after:0,
          type:"mcq",
          q:"What do the two studies of ideas suggest when you read them together?",
          options:[
            {
              t:"AI tools make every person less creative in every kind of task.",
              why:"In the story study, readers rated the stories with AI ideas a little higher."
            },
            {t:"One person’s idea may improve while the group’s ideas become more alike.", ok:true, why:"Each study found one of these effects, and both can be true at the same time."},
            {t:"Groups with AI tools have more varied ideas than groups without them.", why:"The toy study found the opposite in most comparisons."},
            {t:"People who use AI tools copy each other’s work on purpose.", why:"The nine people worked separately and didn’t know about each other."}
          ]
        },
        {
          id:"t5u2-l6-x2",
          after:1,
          type:"sort",
          q:"Does this question invite a yes, or does it help you think?",
          buckets:["Invites a yes", "Helps you think"],
          items:[
            {t:"“I’m sure we should move the event. Do you agree?”", b:0, why:"You’ve already given your opinion, and now you’re asking for support."},
            {t:"“What would have to be true for this plan to work?”", b:1, why:"To answer this, you have to look at the conditions behind the plan."},
            {t:"“Which cost have I forgotten?”", b:1, why:"You’re asking what’s missing, and you can check the answer."},
            {t:"“Isn’t this a great name for our club?”", b:0, why:"The words “isn’t this a great name” already contain the answer you want."},
            {t:"“What would a person who dislikes this plan say first?”", b:1, why:"This question makes you look at the plan as a critic would."}
          ]
        },
        {
          id:"t5u2-l6-x3",
          after:2,
          type:"spot",
          q:"A librarian asked a tool what might be missing in a plan for a reading club. Tap the parts that should **not** stay in the plan without a check.",
          ask:"shouldn’t be used as it is",
          parts:[
            {t:"Have you asked people which day suits them?", flag:false, why:"This is a useful question, and it doesn’t claim anything."},
            " ",
            {
              t:"Research shows that 83% of reading clubs fail in their first year.",
              flag:true,
              why:"The tool gives no source for the 83%. A number like this can frighten or impress people without any evidence."
            },
            " ",
            {
              t:"Some people may not have money for a new book each month.",
              flag:false,
              why:"The librarian can easily think about this possible problem and check it."
            },
            " ",
            {
              t:"Your library’s Tuesday group had the same problem last year.",
              flag:true,
              why:"The tool can’t know this unless someone told it. The librarian should ask the group."
            },
            " ",
            {t:"What will you do if only three people come?", flag:false, why:"This is a good question about how the plan could fail."}
          ]
        },
        {
          id:"t5u2-l6-x4",
          after:1,
          type:"order",
          q:"You must decide whether your school will offer Saturday classes. Put the steps in the order from this lesson.",
          items:[
            {t:"Write down your own reasons, ideas and doubts", why:"Make your own list first. A fluent answer from a tool could easily replace what you think."},
            {t:"Ask a tool which questions and causes are missing", why:"Now the tool can add to the list you already have."},
            {t:"Ask a tool for the strongest case against your favorite idea", why:"You need a favorite idea before you can test it."},
            {t:"Talk to two teachers and two parents", why:"Teachers and parents know things that no tool has."},
            {t:"Decide, and write down the reason", why:"You make the decision yourself, and it’ll help you later to know why."}
          ]
        },
        {
          id:"t5u2-l6-x5",
          after:3,
          type:"match",
          q:"Match each request to what it gives you.",
          pairs:[
            ["“Imagine this failed. Why?”", "Risks, before they happen", "You imagine the failure before it happens and look for the causes. This method is called a premortem."],
            ["“What should I find out before I decide?”", "Missing information", "Your doubts become questions that you can go and answer."],
            ["“What is the best argument for the other choice?”", "The case against your favorite", "You see whether your first idea still looks good next to a strong argument against it."],
            ["“Give an early sign for each risk.”", "Something to watch", "If you know the early signs, you can act in time."]
          ]
        },
        {
          id:"t5u2-l6-x6",
          after:4,
          type:"explain",
          q:"A manager says, “We don’t need a meeting. I asked the AI for arguments for and against, so I have heard both sides.” Reply politely.",
          size:"3–5 sentences",
          model:"The arguments are a good way to prepare, and they may show us a gap. But the tool gives typical arguments, and it can’t know what has happened here. In the food bank example, only the volunteers knew that the last bus had changed. People who disagree can also answer our questions and explain what they have seen. Could we ask each person to write one worry first, and then have a short meeting?",
          points:[
            "Accepts that the arguments are useful for preparing",
            "Explains that a tool lacks local knowledge",
            "Gives an example or a reason why real people matter",
            "Suggests a practical next step"
          ]
        }
      ],
      apply:{
        intro:"Choose a small decision that isn’t private, such as a plan for a club, a purchase or a change in a routine.",
        tasks:[
          {
            t:"Test one of your own ideas",
            how:[
              "Write your idea and two reasons for it.",
              "Imagine that it failed after three months. Write three reasons on paper, with one early sign for each.",
              "Ask one person who would be affected: “What worries you about this?”",
              "Write your decision and the main reason. Did your idea change?"
            ],
            write:"My idea… three reasons it could fail… early signs… what the person said… my decision and why…"
          },
          {
            t:"Optional: add an assistant",
            how:["Do the first two steps before you ask it.", "Then ask only: “Which reason have I missed?” Mark each point as use, check or ignore."]
          }
        ],
        proof:"A decision with a reason, three possible failures, and one view from a real person."
      },
      read:[{book:"commprac", where:"Chapter 16 “Group Communication & Decision-Making”, Section 16.5 “When Decision-Making Goes Wrong”", note:"How groups stop questioning a plan, and why people stay silent."}],
      sources:[
        {
          t:"Mack Institute, University of Pennsylvania (May 2025), on Meincke, L., Nave, G. and Terwiesch, C., ChatGPT Decreases Idea Diversity in Brainstorming, Nature Human Behaviour",
          url:"https://mackinstitute.wharton.upenn.edu/2025/new-in-nature-chatgpt-decreases-idea-diversity-in-brainstorming/"
        },
        {
          t:"Doshi, A. R. and Hauser, O. P. (2024), Generative AI Enhances Individual Creativity but Reduces the Collective Diversity of Novel Content, Science Advances",
          url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532"
        },
        {
          t:"Qin, P. and others (2025), Timing Matters: How Using LLMs at Different Timings Influences Writers’ Perceptions and Ideation Outcomes in AI-Assisted Ideation, CHI 2025",
          url:"https://arxiv.org/abs/2502.06197"
        },
        {
          t:"Behavioral Scientist (2018), interview with Charlan Nemeth: Stop Playing Devil’s Advocate, and Other Advice for Better Decision Making",
          url:"https://behavioralscientist.org/stop-playing-devils-advocate-and-other-advice-for-better-decision-making/"
        }
      ]
    }
  ],
  bank:[
    {
      id:"t5u2-q01",
      lesson:"t5u2-l1",
      level:1,
      q:"What does an AI tool usually do when a request leaves out an important fact?",
      options:[
        {t:"It leaves a clear blank in the text for you.", why:"A tool may do this if you ask for it, but usually the text looks complete."},
        {t:"It stops and refuses to write until you add it.", why:"Tools sometimes ask questions, but very often they write anyway."},
        {t:"It looks the fact up in your private records or on your phone.", why:"The tool has only what you give it or connect it to."},
        {
          t:"It fills the gap with something typical, without telling you.",
          ok:true,
          why:"The guess looks like the rest of the text, so you have to look for it."
        }
      ]
    },
    {
      id:"t5u2-q02",
      lesson:"t5u2-l1",
      level:1,
      q:"Which question helps you find the **goal** of a message?",
      options:[
        {t:"How many words can the message have in total?", why:"The number of words is a limit. It doesn’t tell you what the message is for."},
        {t:"What should the reader know or do afterward?", ok:true, why:"A goal is a result for the reader, so ask what they should know or do."},
        {t:"Which facts about this case are not public?", why:"The answer to this would be part of the context. You still wouldn’t know the goal."},
        {t:"What is the general subject of the message?", why:"The subject is only the topic, and many different goals fit one topic."}
      ]
    },
    {
      id:"t5u2-q03",
      lesson:"t5u2-l1",
      level:2,
      q:"You type: “Write a sign about the air pump.” The pump outside your shop is broken until Tuesday. What is the most useful thing to add?",
      options:[
        {t:"It’s broken until Tuesday; use the one inside.", ok:true, why:"People with a flat tire need these two facts, and the tool can’t know them."},
        {t:"You are the best sign writer in the whole world.", why:"The tool still wouldn’t have any facts about the pump, so the sign would be a guess."},
        {t:"Make the sign really good and very professional.", why:"“Good” doesn’t say what the sign is for."},
        {t:"The pump is blue and was bought four years ago.", why:"Both facts are true, but they wouldn’t change what the sign says."}
      ]
    },
    {
      id:"t5u2-q04",
      lesson:"t5u2-l1",
      level:2,
      q:"Which instruction gives a tool the clearest direction?",
      options:[
        {t:"Don’t make it sound strange or too stiff.", why:"The tool learns what to avoid, but not what to do instead."},
        {t:"Write it in the normal way, as people do.", why:"“Normal” means different things to different readers."},
        {t:"Use short sentences and words from everyday life.", ok:true, why:"The tool can follow this directly, because it says what to do."},
        {t:"Try not to sound like most of the messages of this type.", why:"The tool still has to guess what you prefer."}
      ]
    },
    {
      id:"t5u2-q05",
      lesson:"t5u2-l1",
      level:3,
      q:"An organizer asks for a message to volunteers and writes: “We might need extra drivers on Saturday.” The draft says: “We need extra drivers on Saturday.” What should the organizer do first?",
      options:[
        {t:"Send it, because the draft is clearer than the request.", why:"The draft is shorter, but it says something that isn’t certain."},
        {t:"Put “might” back, because a possibility became a fact.", ok:true, why:"The organizer isn’t sure yet. Without “might,” drivers may keep the day free for nothing."},
        {t:"Start again with a much longer list of details.", why:"The request already had this fact. Only one word in the draft needs correcting."},
        {t:"Ask the tool to sound more confident throughout.", why:"The draft already sounds too certain, so more confidence would make the problem worse."}
      ]
    },
    {
      id:"t5u2-q06",
      lesson:"t5u2-l1",
      level:3,
      q:"A clinic’s request gives a goal, readers and limits, but no facts about the new opening hours. The draft looks excellent. What is the best conclusion?",
      options:[
        {t:"The hours are right, because the rest is so good.", why:"A text can be very well written and still have a wrong detail in it."},
        {t:"The draft is useless, and none of it can be kept.", why:"The structure and tone may be fine. Only the hours need replacing."},
        {t:"The goal was unclear, so that must change first.", why:"The request did give a goal. The new opening hours are missing, and they’re part of the context."},
        {t:"The hours in it are guesses until someone checks them.", ok:true, why:"The request never gave the hours, so the tool wrote typical ones."}
      ]
    },
    {
      id:"t5u2-q07",
      lesson:"t5u2-l2",
      level:1,
      q:"What are small examples in a request best at showing?",
      options:[
        {t:"Which facts in the world are true", why:"Examples aren’t good at showing facts. You need to check facts against a source."},
        {t:"How private your information is", why:"The tool can’t judge from a sample how private something is."},
        {t:"Why your organization has a rule", why:"An example can’t show a reason. You have to explain it in words."},
        {t:"The format and style you want", ok:true, why:"The tool can quickly see the layout, the length and the tone in a sample."}
      ]
    },
    {
      id:"t5u2-q08",
      lesson:"t5u2-l2",
      level:1,
      q:"Why should you put blanks such as [price] and [day] in an example?",
      options:[
        {t:"So that the tool looks up the missing facts for you", why:"A blank doesn’t make a tool search for anything. You give it the facts yourself."},
        {t:"So that old facts can’t slip into the new text by mistake", ok:true, why:"The tool still sees the shape of the text, but there’s no old fact to copy."},
        {t:"So that the example becomes long enough to be useful", why:"An example doesn’t have to be long. One short line can be enough."},
        {t:"So that readers can fill in the blanks by themselves later on", why:"The blanks are there for you and the tool. Readers get a final text with real facts."}
      ]
    },
    {
      id:"t5u2-q09",
      lesson:"t5u2-l2",
      level:2,
      q:"A library’s request has three example lines for events, all of them free. Then a group says that its concert costs 8. What might go wrong?",
      options:[
        {t:"The new line may say that the concert is free.", ok:true, why:"All three examples describe free events, so the tool may copy “free” into the new line too."},
        {t:"The concert may be put on two lines.", why:"The examples don’t suggest that a concert should go on two lines."},
        {t:"The tool may refuse to list a concert that costs money.", why:"When a tool meets a new kind of case, it usually writes an answer anyway, and sometimes that answer is wrong."},
        {t:"The date may be left out of the new line.", why:"All the examples have dates, so the new line will probably have one too."}
      ]
    },
    {
      id:"t5u2-q10",
      lesson:"t5u2-l2",
      level:2,
      q:"A clinic needs one short, polite sentence for its door: “Closed for training, back at 13:00.” What is the simplest good approach?",
      options:[
        {t:"Collect five door signs and use them as examples.", why:"Collecting five signs is a lot of work for one sentence."},
        {t:"Give one long example from last year’s holiday sign.", why:"The tool could copy the old dates and reasons from the holiday sign."},
        {t:"Describe it: one polite sentence with the two facts.", ok:true, why:"The clinic needs this text only once, and it’s easy to say what should be in it."},
        {t:"Ask for a sign and let the tool choose the reason.", why:"Only the clinic knows why it’s closed and when it’ll be back."}
      ]
    },
    {
      id:"t5u2-q11",
      lesson:"t5u2-l2",
      level:3,
      q:"A shop gives three examples of replies to complaints. In all three, the shop offers money back. A new complaint is about a wrong opening time on the website. What should the owner check most carefully?",
      options:[
        {t:"Whether the reply has the same length as before", why:"You can see and fix the length easily, and a mistake there costs nothing."},
        {t:"Whether the reply offers money back when nobody needs it", ok:true, why:"All three examples offer money back, so the tool may have learned “complaint = refund.”"},
        {t:"Whether the reply uses the customer’s language", why:"The language is always worth checking, but these examples create a bigger risk."},
        {t:"Whether the reply mentions the three customers from before", why:"The old names could appear, but the three examples share the refund and not the names."}
      ]
    },
    {
      id:"t5u2-q12",
      lesson:"t5u2-l2",
      level:3,
      q:"A tool returns 40 lines in exactly the format you showed. You decide that the content must be right too. What is wrong with this thinking?",
      options:[
        {t:"Forty lines is too many for any tool to format.", why:"The tool formatted all 40 lines well, so the number of lines isn’t the problem."},
        {t:"Examples should never be used when there are more than ten lines.", why:"There’s no such rule. Examples are useful when you need the same format many times."},
        {t:"A perfect format shows that the examples were copied.", why:"You wanted the tool to copy the format. You still don’t know if the facts are right."},
        {
          t:"Format and content need separate checks, because one can be wrong.",
          ok:true,
          why:"A tool can copy a layout perfectly and still get a fact wrong."
        }
      ]
    },
    {
      id:"t5u2-q13",
      lesson:"t5u2-l3",
      level:1,
      q:"What two things should every step have?",
      options:[
        {t:"One job and one check", ok:true, why:"With one job and one check, you know what the step is for and whether it worked."},
        {t:"One tool and one price", why:"Several steps can use the same tool, and some steps need no tool."},
        {t:"One page and one title", why:"The length of a step doesn’t matter. It can be just one line."},
        {t:"One writer and one reader", why:"Sometimes the same person writes and reads. Each step needs a way to see if it worked."}
      ]
    },
    {
      id:"t5u2-q14",
      lesson:"t5u2-l3",
      level:1,
      q:"Which task is easiest to do in one request?",
      options:[
        {t:"A budget made from thirty receipts", why:"Someone has to find the facts and then calculate, so you’d want to check in between."},
        {t:"A report that combines four surveys", why:"For this report you have to sort, count and write, and each part needs a check."},
        {t:"A travel plan for a group of fifteen people", why:"A plan for fifteen people has many facts that depend on each other."},
        {t:"A shorter title for the poster of an event", ok:true, why:"It’s only one title, so you can judge the result in one look."}
      ]
    },
    {
      id:"t5u2-q15",
      lesson:"t5u2-l3",
      level:2,
      q:"You ask for a table of 30 parts and prices from a supplier’s list. Next, you want a quote made from the table. What should you do between the two steps?",
      options:[
        {t:"Ask the tool whether the table is correct", why:"The tool may just say yes. You need to compare the table with the supplier’s list."},
        {t:"Compare the table with the supplier’s list", ok:true, why:"If a price is wrong in the table, it’ll be wrong in every quote you make from it."},
        {t:"Write the quote first and check the total later", why:"A wrong price would then be hidden inside the total."},
        {t:"Make the table look good for the customer", why:"The customer won’t see this table, and a nice design doesn’t show you any errors."}
      ]
    },
    {
      id:"t5u2-q16",
      lesson:"t5u2-l3",
      level:2,
      q:"A clinic worker’s task has these jobs: find the facts in three leaflets, choose what patients need, and write a page. Where is a good place to cut?",
      options:[
        {t:"After the facts and after the choice, because each can be checked there", ok:true, why:"The kind of work changes at both points, from finding to choosing and then to writing."},
        {t:"Only after the page is written, so that the work is not interrupted", why:"By then, a wrong fact would already be inside the page."},
        {t:"After every sentence of the page, so that nothing can go wrong", why:"You’d have far too many steps, and still nobody would have checked the facts."},
        {t:"Nowhere, because all three jobs are about the same leaflets", why:"The leaflets have the same subject, but finding, choosing and writing are different kinds of work."}
      ]
    },
    {
      id:"t5u2-q17",
      lesson:"t5u2-l3",
      level:3,
      q:"A plan made by a tool has six good lines and one invented line. You think, “I’ll fix it when the full text is ready.” Why is this risky?",
      options:[
        {t:"The tool will not write a text if the plan has an error", why:"The tool will write a text anyway, and the error will be in it."},
        {t:"A plan with one mistake must be thrown away completely", why:"You can change the one invented line and keep the other six."},
        {
          t:"Later steps build on the line and make it harder to see",
          ok:true,
          why:"The plan has the error in one line. In the full text, it may be in several places."
        },
        {t:"The full text will always repeat the line word for word", why:"The text may say it in different words, and then the error is harder to find."}
      ]
    },
    {
      id:"t5u2-q18",
      lesson:"t5u2-l3",
      level:3,
      q:"A tool puts a food bank’s monthly numbers in a table. The organizer checks it, adds up the parcels with a calculator, and decides not to add up the monthly volunteers. What does this show?",
      options:[
        {t:"Chatbots can never be used when a report has numbers in it", why:"The tool copied the numbers into a table, and the organizer checked them."},
        {t:"Some steps need a calculator or local knowledge, not a chatbot", ok:true, why:"The organizer knew that the volunteers were mostly the same people each month, so adding them up would make no sense."},
        {t:"Every step should be done by a person, and tools only cause errors", why:"The tool helped with the table, and a check showed that it was right."},
        {t:"Totals are not important in a report to people who give money", why:"People who give money often ask for totals, so it’s worth using a calculator for the sum."}
      ]
    },
    {
      id:"t5u2-q19",
      lesson:"t5u2-l4",
      level:1,
      q:"What does “grounding” an AI answer mean?",
      options:[
        {t:"Basing it on a text or data that you or the tool provides", ok:true, why:"You can then compare the answer with the text or data it’s based on."},
        {t:"Making it shorter, so that it has only the main points", why:"Making a text shorter is called summarizing."},
        {t:"Asking the same question again until the answer is stable", why:"You can ask the same question many times, but that doesn’t give the tool a source."},
        {t:"Teaching the model new facts that it will always remember", why:"The tool uses the material for this answer. It isn’t permanent training."}
      ]
    },
    {
      id:"t5u2-q20",
      lesson:"t5u2-l4",
      level:1,
      q:"Why is it useful to ask for “Not in the text” when a document has no answer?",
      options:[
        {t:"It makes sure that every other answer is correct", why:"You still need to compare the other answers with the text."},
        {t:"It helps the tool search the web for the missing answer", why:"With this phrase, you ask the tool to stay within the text."},
        {t:"It shows readers that the document is a bad one", why:"No document covers everything, so a missing answer is normal."},
        {t:"It gives the tool something to write instead of a guess", ok:true, why:"You also find out which questions a person has to answer."}
      ]
    },
    {
      id:"t5u2-q21",
      lesson:"t5u2-l4",
      level:2,
      q:"Your school’s folder has “Fees 2025” and “Fees 2027”. You want a tool to answer parents’ questions about fees. What should you do first?",
      options:[
        {t:"Give it both files, so that it has more information", why:"More information doesn’t help when one of the files is out of date."},
        {t:"Give the tool only the 2027 file", ok:true, why:"If the tool had both files, it could mix old and new prices."},
        {t:"Give it neither, and ask for typical school fees", why:"Parents want to know what your school costs, and typical fees may be different."},
        {t:"Give it both, and ask it to be very careful", why:"“Be careful” doesn’t tell the tool which file is right."}
      ]
    },
    {
      id:"t5u2-q22",
      lesson:"t5u2-l4",
      level:2,
      q:"An answer about a gym’s rules comes with a quoted sentence. What should you check first?",
      options:[
        {t:"That the sentence is really in the rules", ok:true, why:"First make sure that the quote is real. Then check that it supports the answer."},
        {t:"That the sentence has good grammar", why:"An invented quote can have perfect grammar."},
        {t:"That the answer is longer than the quote", why:"The length doesn’t tell you whether the quote supports the answer."},
        {t:"That the tool is sure about the quote", why:"A tool can sound sure and still be wrong."}
      ]
    },
    {
      id:"t5u2-q23",
      lesson:"t5u2-l4",
      level:3,
      q:"Rules: “Dogs are allowed on the terrace, except on market days.” AI answer: “Yes, dogs are welcome on the terrace.” What happened?",
      options:[
        {t:"The tool used an old version of the rules", why:"The answer comes from this text, and nothing suggests that there’s another version."},
        {t:"The tool found nothing and invented the answer", why:"Most of the answer is in the text. Look for what’s missing."},
        {t:"The right part was used, but a condition was lost", ok:true, why:"The answer leaves out “except on market days,” so some visitors will be misled."},
        {t:"Nothing: the answer gives the main point correctly", why:"A visitor who comes on a market day would get the wrong answer."}
      ]
    },
    {
      id:"t5u2-q24",
      lesson:"t5u2-l4",
      level:3,
      q:"A study found errors from AI tools for legal research, even though the tools searched real documents. What is the best lesson for an ordinary office?",
      options:[
        {t:"Searching documents is useless, so an ordinary chatbot is just as good", why:"The tools that searched documents did better than the general chatbot."},
        {t:"Searching real documents reduces errors, and people still need to open the source", ok:true, why:"Searching did reduce the errors, but some were left, so people still have to look at the source."},
        {t:"Only lawyers need to worry about this, because laws are difficult", why:"Any document can be old, misread or shortened too much."},
        {t:"Tools with documents are safe if the company is well known", why:"The study tested tools from well-known companies, and they made errors too."}
      ]
    },
    {
      id:"t5u2-q25",
      lesson:"t5u2-l5",
      level:1,
      q:"What should you do before you ask a tool to change its draft?",
      options:[
        {t:"Ask for three more drafts and compare the titles", why:"You’d get three more guesses, and you still wouldn’t know what’s wrong with the first draft."},
        {t:"Tell the tool that the draft was disappointing", why:"If you say only that you’re disappointed, the tool doesn’t know what to change."},
        {t:"Judge the draft yourself, and name the biggest problem", ok:true, why:"If you don’t name the problem, the tool has to guess what you didn’t like."},
        {t:"Correct the punctuation and spelling in every sentence first", why:"Leave wording and punctuation for the end."}
      ]
    },
    {
      id:"t5u2-q26",
      lesson:"t5u2-l5",
      level:1,
      q:"Which problem should you deal with first in a draft?",
      options:[
        {t:"A wrong date", ok:true, why:"A wrong date is a wrong fact, and facts come before structure and style."},
        {t:"A dull title", why:"A title is part of the wording, so it can wait."},
        {t:"A repeated word", why:"A repeated word is only a small wording problem."},
        {t:"A long last line", why:"Length does matter, but look at it after the facts are right."}
      ]
    },
    {
      id:"t5u2-q27",
      lesson:"t5u2-l5",
      level:2,
      q:"You ask for one change in a leaflet. The new draft has the change. What should you do next?",
      options:[
        {t:"Print it, because the change was made just as you asked", why:"The change is right, but you haven’t checked the rest yet."},
        {t:"Ask the tool to promise that nothing else changed", why:"The tool can promise this and still be wrong."},
        {t:"Ask for the same change again to make it stronger", why:"You already have the change you wanted. Another round only adds risk."},
        {t:"Compare the whole draft with your facts once more", ok:true, why:"The tool may have changed other details when it rewrote the text."}
      ]
    },
    {
      id:"t5u2-q28",
      lesson:"t5u2-l5",
      level:2,
      q:"Which feedback is most likely to improve a draft?",
      options:[
        {t:"“This is not what I had in mind, so please do it again.”", why:"The tool learns that there’s a problem, but not which one."},
        {t:"“Put the price in line 1 and cut the history of the shop.”", ok:true, why:"This feedback names two changes, and anyone could check whether they were made."},
        {t:"“Use your best skills and write it like a real expert.”", why:"The tool still knows nothing more about the text you need."},
        {t:"“Make it shorter, longer in some parts, and more natural.”", why:"“Shorter” and “longer” conflict, and “some parts” is unclear."}
      ]
    },
    {
      id:"t5u2-q29",
      lesson:"t5u2-l5",
      level:3,
      q:"You have told a tool three times that your shop has no parking. The word “parking” returns in each draft. What is the best next move?",
      options:[
        {t:"Open a new chat and give all the facts in one request", ok:true, why:"The old chat keeps going back to an early guess. In a new one, the tool starts with the right facts."},
        {t:"Say it a fourth time in capital letters", why:"You’d be sending the same message in the same chat, and it has already failed three times."},
        {t:"Accept the draft, because the rest of it is correct", why:"Customers would look for parking that isn’t there."},
        {t:"Ask why it likes parking so much, and discuss it", why:"A tool doesn’t like or dislike anything. You’d only add more text to a chat that has lost its way."}
      ]
    },
    {
      id:"t5u2-q30",
      lesson:"t5u2-l5",
      level:3,
      q:"After three rounds, a notice is right except for the time, which changed from 16:00 to 17:00 in the last round. The writer corrects it by hand and doesn’t ask for another round. Why is this a good decision?",
      options:[
        {t:"A tool is not able to change numbers that are in a text", why:"A tool can change numbers. It did so by mistake in the last round."},
        {t:"Three rounds is the official limit for a good conversation", why:"There’s no such limit. The writer stopped because the fix was so small."},
        {t:"The fix was tiny, and a new round could change other details", ok:true, why:"You can stop when it’s more trouble to ask again than to do it yourself."},
        {t:"Changes by hand never need to be checked afterward", why:"People make typing mistakes too, so the writer should still read the notice once."}
      ]
    },
    {
      id:"t5u2-q31",
      lesson:"t5u2-l6",
      level:1,
      q:"What should you do before you ask a tool about a decision?",
      options:[
        {t:"Look for a tool that always gives short answers", why:"The length of the answer doesn’t matter here. Think about what you should do first."},
        {t:"Tell the tool which answer you are hoping for", why:"If you say what you’re hoping for, you’ll probably get that answer."},
        {t:"Ask a second tool the same question and compare them", why:"Two tools may give you similar, typical ideas. Start with your own."},
        {t:"Write down your own ideas and the facts you know", ok:true, why:"If you haven’t written your thoughts down, a fluent answer can easily replace them."}
      ]
    },
    {
      id:"t5u2-q32",
      lesson:"t5u2-l6",
      level:1,
      q:"What do you do in a premortem?",
      options:[
        {t:"Study a project after it ends, to see what went well", why:"You’d do a review like that afterward. A premortem happens before the project."},
        {t:"Ask everyone to vote on a plan before they discuss it", why:"A vote shows how many people support the plan. It doesn’t look for risks."},
        {t:"Imagine that a plan has failed, and look for the reasons", ok:true, why:"A premortem helps you see risks while you can still change the plan."},
        {t:"Write a list of people who are responsible for mistakes", why:"In a premortem, you look for causes and early signs, and you don’t blame anyone."}
      ]
    },
    {
      id:"t5u2-q33",
      lesson:"t5u2-l6",
      level:2,
      q:"Which request is most likely to show you a real weakness in your idea of opening your shop on Sundays?",
      options:[
        {t:"“What is the strongest reason not to open on Sundays?”", ok:true, why:"You’re asking directly for the case against your idea."},
        {t:"“I want to open on Sundays. Can you say why it’s smart?”", why:"You’re asking for support, so the tool will give you support."},
        {t:"“Write a happy notice about our new Sunday hours.”", why:"If you ask for a notice, the tool will assume that you’ve already decided."},
        {t:"“Sunday opening is a good idea for a shop, isn’t it?”", why:"“Isn’t it?” invites the tool to say yes."}
      ]
    },
    {
      id:"t5u2-q34",
      lesson:"t5u2-l6",
      level:2,
      q:"A tool’s list of risks includes: “Surveys show that 60% of customers dislike this.” There is no source. What should you do with this line?",
      options:[
        {t:"Use it, because it supports the careful choice", why:"The number may support your choice, but you still need evidence for it."},
        {t:"Change it to “about half”, to be safe", why:"“About half” is less exact, but it still has no source."},
        {t:"Ask the tool if it is sure, and use it if it says yes", why:"The tool may just confirm its own mistake."},
        {t:"Leave it out unless you can find the survey", ok:true, why:"If you can’t find the survey, the number can’t support a decision."}
      ]
    },
    {
      id:"t5u2-q35",
      lesson:"t5u2-l6",
      level:3,
      q:"Eight members of a team each ask an AI tool for a slogan. Five bring almost the same one. What could the team do differently next time?",
      options:[
        {t:"Choose the slogan that five people brought, because most of them agree", why:"The five people didn’t agree with each other. They all got their idea from the same source."},
        {
          t:"Write their own slogans first, then use a tool to improve or question them",
          ok:true,
          why:"Everyone starts with their own idea, so the team keeps its variety and the tool can still help."
        },
        {t:"Ask the tool for eight slogans and give one to each member of the team", why:"The team would have eight slogans, but they’d all come from the same source."},
        {t:"Stop using slogans, because all of the good ones have been taken", why:"Five people got similar results from a tool. That doesn’t mean there are no other ideas."}
      ]
    },
    {
      id:"t5u2-q36",
      lesson:"t5u2-l6",
      level:3,
      q:"Volunteers leave a food bank’s evening shift because the last bus now goes earlier. The organizer doesn’t know this and gives a tool a list of possible reasons. It asks useful questions but can’t name the cause. Why not?",
      options:[
        {t:"It is a local fact that the organizer hasn’t given and doesn’t know", ok:true, why:"The former volunteers know about the bus, so someone has to ask them."},
        {t:"The organizer asked for questions, and tools are weak at questions", why:"The tool’s questions were useful. A good question can lead you to call people."},
        {t:"The organizer’s list was too short for the tool to work with it", why:"The organizer doesn’t know about the bus, so a longer list wouldn’t have included it."},
        {
          t:"The tool hid the cause because it had been asked not to solve the problem",
          why:"A tool doesn’t hide things. It never got any information about the bus."
        }
      ]
    }
  ],
  codex:[
    {
      id:"clear-ai-requests",
      title:"Asking AI clearly, and steering the draft",
      aka:["goal audience context limits", "iteration", "working in rounds", "task breakdown"],
      tags:["ai", "writing", "skills"],
      summary:"Say the goal, the audience, the context and the limits; judge the draft in order; give clear feedback; and know when to stop or start again.",
      levels:{
        starter:[
          "An AI tool has only your words. If you leave something out, it usually fills the gap with a typical detail, and it doesn’t mark the guess.",
          "Before you type, answer four questions:",
          {
            list:[
              "**Goal:** what should the reader know or do afterward?",
              "**Audience:** who will read it?",
              "**Context:** which facts can’t the tool know?",
              "**Limits:** how long, and what must it leave out?"
            ]
          },
          "Then read the draft and compare it with your own facts. Name the biggest problem and the change you want: “Put the date in the first line” is clearer than “Make it better.”",
          {key:"Ask clearly, judge the draft yourself, and correct small things by hand."},
          "You don’t need special phrases. Facts about your situation help more than praise or an expert role. For the basic parts of a prompt, see {{prompting-well}}."
        ],
        builder:[
          "**Judge in this order:** facts and promises, goal and reader, order and length, wording. There is no reason to polish a sentence that you may delete.",
          {
            table:[
              ["After reading a draft", "Do this"],
              ["Nothing to fix", "Accept it"],
              ["One or two clear problems", "Steer: name the place, the problem and the change"],
              ["Wrong direction, or the same error again and again", "Start a new chat with one full request"],
              ["A tiny error", "Fix it by hand"]
            ]
          },
          {
            ex:"“Two changes. 1. Delete the sentence about registering. 2. Move the address to the top. Keep everything else exactly the same.”",
            label:"Example: clear feedback"
          },
          "After each round, check two things: did the change happen, and did anything else change? A tool usually writes the whole text again, so a correct time or price can change without a warning.",
          "**Watch the small words.** “Expected on Thursday” can become “arrives on Thursday,” and “we might need” can become “we need.” These changes make promises you didn’t make.",
          "**Break big tasks into steps.** Cut where the kind of work changes (find, calculate, plan, write), where you can check something, or where a person must decide. Give each step one job and one check. A mistake that you stop in a table can’t reach the final report.",
          "Short tasks need no steps. If you can check the whole result in one look, ask for the whole result."
        ],
        pro:[
          "**What the research measured.** Laban and others (2025; ICLR 2026) compared complete requests with the same information given over several messages. In more than 200,000 simulated conversations with 15 models, average performance was about 39% lower in the second case. Models often answered too early and then relied on their earlier attempts. The users were simulated, so the figure doesn’t describe people who judge and correct each draft.",
          "Wu, Terry and Cai (CHI 2022) compared one text box with linked steps. Twenty people from one company each did one of two tasks in both ways. The difference in time could be chance. Two raters, who didn’t know the method, preferred the results from steps 85% and 80% of the time, and people reported more control. The study used one older model.",
          "Zamfirescu-Pereira and others (CHI 2023) watched ten people with little experience improve a chatbot. Most tested their changes informally, trusted one success or one failure, and expected the tool to understand instructions as a person would. The authors warn that the group was small.",
          "**Roles.** Basil and others (2025, preprint) tested expert roles on difficult multiple-choice questions with six models and generally found no gain in accuracy. A role may still change the tone.",
          "**For repeated work,** test a request on several different cases, including a difficult one. One good result doesn’t show that the request is reliable. Save the version that worked, with its date, because tools change."
        ]
      },
      related:["prompting-well", "examples-in-prompts", "grounded-answers", "ai-thinking-partner", "checking-ai-output"],
      read:[{book:"caw", where:"Section 6.1 “Emailing”: “Using AI to Help Write Emails”"}],
      sources:[
        {t:"Laban, P. and others, LLMs Get Lost in Multi-Turn Conversation", url:"https://arxiv.org/abs/2505.06120"},
        {t:"Wu, T., Terry, M. and Cai, C. J. (2022), AI Chains", url:"https://arxiv.org/abs/2110.01691"},
        {
          t:"Zamfirescu-Pereira, J. D. and others (2023), Why Johnny Can’t Prompt",
          url:"https://people.eecs.berkeley.edu/~bjoern/papers/zamfirescu-johnny-chi2023.pdf"
        },
        {t:"Basil, S. and others (2025), Expert Personas Don’t Improve Factual Accuracy (preprint)", url:"https://arxiv.org/abs/2512.05858"}
      ],
      checked:"2026-12"
    },
    {
      id:"examples-in-prompts",
      title:"Using examples in AI requests",
      aka:["few-shot prompting", "multishot prompting", "examples in prompts", "in-context learning"],
      tags:["ai", "writing", "skills"],
      summary:"Finished samples show a tool the format and style you want, but they can also teach things you didn’t intend.",
      levels:{
        starter:[
          "Sometimes it’s easier to show than to explain. If you want ten lines in the same format, give the tool two or three finished lines and ask it to continue. This is called [[example-prompting|prompting with examples]].",
          {ex:"Message: Please send me a receipt. → Payment\nMessage: My son is ill today. → Absence\nMessage: What time does class end? →", label:"Example: sorting messages"},
          "Examples are good at showing **shape**: layout, length, tone and categories. They are weak at showing what is **true**. A perfect format can still have a wrong fact in it.",
          "The tool can’t see which parts of a sample matter to you. It may copy an old price, a name or the same first word every time. So use blanks for facts, such as [price], and make the samples different from each other.",
          {key:"Invent your examples. Don’t paste real people’s messages."}
        ],
        builder:[
          {
            table:[
              ["Describe it when…", "Show examples when…"],
              ["You need one text, once", "You need the same format many times"],
              ["The rule is easy to say", "The style is hard to describe"],
              ["You want new ideas", "You want things to match"]
            ]
          },
          "**Choosing good examples:**",
          {
            list:[
              "Two to five are usually enough for everyday work.",
              "Vary the features that should vary: length, topic, good and bad news.",
              "Include one difficult case, such as a message with two topics or a missing fact.",
              "Show what to do when something is missing: “time: ask”.",
              "Keep the layout the same in every sample."
            ]
          },
          "**Checking what they teach.** Cover your instructions and read only the samples. List every rule that a stranger could learn from them: “All events are free.” “Every reply offers a refund.” Remove the rules you don’t want.",
          {
            ex:"Example given: “New chain: 48 in total. Ready in two days. Includes a free safety check.”\nNew quote: “Two new tires: 64 in total. Ready in two days. Includes a free safety check.”\nThe price is new. The other two promises came from the old job.",
            label:"Example: facts that came along"
          },
          "Read the result twice: once for the format, and once for facts from the old case.",
          "If the result still goes wrong, look at the samples before you write longer instructions. Often one new sample of the difficult case fixes the problem. If the samples and the instructions disagree, change one of them, because the tool may follow either."
        ],
        pro:[
          "**What examples contribute.** Min and others (EMNLP 2022) tested 12 models on classification and multiple-choice tasks. Replacing the correct answers in the examples with random ones hardly reduced performance. The set of possible answers, the kind of input and the layout mattered more. Yoo and others (2022) looked again and found that the effect of correct answers changes with the setup, including the size of the model. So correct examples are still the right choice, and results on these tasks may not apply to long free text.",
          "**Advice from makers, as of December 2026.** Google’s Gemini guide recommends including examples, keeping their format consistent, and avoiding too many, because answers can follow them too closely. Anthropic’s Claude guide suggests three to five relevant and varied examples. Both are written mainly for developers.",
          "**Bias through selection.** Examples are a small sample, and a sample can favor one side. If every sample complaint ends in a refund, or every sample of a “good application” comes from one kind of person, the results may favor the same side. For decisions about people, this is a serious risk and not a question of style.",
          "**Maintenance.** Saved examples get old. Put a date on them, and check prices, names and rules when you use them again. {{ai-reusable-templates}} covers requests that a team uses many times."
        ]
      },
      related:["clear-ai-requests", "prompting-well", "ai-reusable-templates", "templates"],
      sources:[
        {t:"Min, S. and others (2022), Rethinking the Role of Demonstrations, EMNLP 2022", url:"https://aclanthology.org/2022.emnlp-main.759/"},
        {t:"Yoo, K. M. and others (2022), Ground-Truth Labels Matter", url:"https://arxiv.org/abs/2205.12685"},
        {t:"Google, Prompt design strategies", url:"https://ai.google.dev/gemini-api/docs/prompting-strategies.md.txt"},
        {t:"Anthropic, Prompting best practices", url:"https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/multishot-prompting"}
      ],
      checked:"2026-12"
    },
    {
      id:"grounded-answers",
      title:"Grounded answers: AI that works from your documents",
      aka:["grounding", "source material", "chat with your documents", "retrieval-augmented generation", "RAG"],
      tags:["ai", "sources", "checking"],
      summary:"An answer based on a document is easier to check, but the document may be old, the tool may miss the right part, and the meaning may change.",
      levels:{
        starter:[
          "If you give an AI tool a text and ask it to use only that text, the answer is [[grounding-ai|grounded]]. Now you have something to compare the answer with.",
          "Before you paste, ask four questions:",
          {
            list:[
              "Is it **current**?",
              "Is it **complete**, with the exceptions?",
              "Is it the **right part**, and not 60 extra pages?",
              "Am I **allowed** to share it?"
            ]
          },
          "In your request, ask for the sentence behind each answer. Ask for “Not in the text” when there is no answer. Then find each quote in the document, and check that it really supports the answer.",
          {key:"“It uses our documents” is not the same as “it is right.”"},
          "In April 2024, New York City’s official business chatbot gave a minimum wage of $15. The rate had been $16 since January 1. The city said that the tool used its own web pages."
        ],
        builder:[
          "Three things can go wrong, and each has its own check:",
          {
            table:[
              ["What goes wrong", "Check"],
              ["The document is old or incomplete", "Find the date; remove old copies; include the exceptions"],
              ["The tool uses the wrong part or misses the right one", "Ask for the quote and find it in the document"],
              ["The answer changes the meaning", "Compare it with the quote, word by word where it matters"]
            ]
          },
          {
            ex:"Use only the text below. After each answer, copy the sentence you used. If the text doesn’t answer a question, write “Not in the text.”",
            label:"Example: a request for grounded answers"
          },
          "**Words that are easily lost:** *if, unless, except, only, at least, up to, usually.* “At least 48 hours before” and “within 48 hours” are very different for a patient who wants to cancel.",
          "**A real quote can support a false answer.** “Deposits are returned if the room is left clean” doesn’t support “Your deposit is always returned.”",
          "“Not in the text” is a useful result. It gives you a list of questions for a person who knows. If the same question comes back every week, the document itself needs a new sentence.",
          "Leave out names, contact details and confidential text (see {{what-not-to-paste}}). For the whole checking routine, see {{checking-ai-output}}."
        ],
        pro:[
          "**How document tools work.** Many tools first search a collection of files or web pages for passages that seem relevant. Then a [[large-language-model|language model]] writes an answer from those passages. This is called retrieval-augmented generation (RAG). Errors can start in the collection, in the search or in the writing.",
          "**Evidence.** Magesh and others (2025) tested three AI tools for legal research with about 200 questions in spring 2024. The tools searched real legal documents and did better than a general chatbot. Still, two of them gave false or badly supported answers to more than 1 in 6 questions, and a third to about 1 in 3. The authors counted a true-looking citation that didn’t support the claim as an error. The products have changed since the tests.",
          "**Long inputs.** Liu and others (2024) found that the models they tested used information best when it was near the beginning or the end of a long text. Newer models may differ, but a short, relevant passage is also easier for a person to check.",
          "**The New York City case.** The chatbot started as a pilot in October 2023. The Markup reported wrong legal answers in March 2024, and Reuters reported the old wage in April. Neither the city nor Microsoft answered Reuters’ questions about the cause. The city took the chatbot offline in early February 2026.",
          "**For an organization,** the document collection needs an owner. Someone must remove old versions, put a date on each page and test a fixed set of questions after every change."
        ]
      },
      related:["clear-ai-requests", "checking-ai-output", "what-not-to-paste", "ai-chatbot-accuracy", "evaluating-sources"],
      read:[{book:"nistgai", where:"Section 2.2 “Confabulation”"}],
      sources:[
        {
          t:"Reuters (April 2024), New York City defends AI chatbot (published by ThePrint)",
          url:"https://theprint.in/tech/new-york-city-defends-ai-chatbot-that-advised-entrepreneurs-to-break-laws/2028375"
        },
        {t:"Magesh, V. and others (2025), Hallucination-Free?, Journal of Empirical Legal Studies, 22, 216–242", url:"https://nlp.stanford.edu/~manning/papers/Magesh-Hallucination%E2%80%90Free-2025.pdf"},
        {t:"Liu, N. F. and others (2024), Lost in the Middle", url:"https://aclanthology.org/2024.tacl-1.9/"}
      ],
      checked:"2026-12"
    },
    {
      id:"ai-thinking-partner",
      title:"Using AI to test your thinking",
      aka:["thinking partner", "premortem", "case against", "brainstorming with AI"],
      tags:["ai", "decisions", "thinking"],
      summary:"Write your own ideas first, ask for gaps and the case against, talk to a real person, and make the decision yourself.",
      levels:{
        starter:[
          "An AI tool can help you think, if you give it the right job. “My plan is good, right?” invites a yes. “What is the strongest reason against my plan?” helps you see more.",
          "A good order is:",
          {
            ol:[
              "Write your own ideas and what you know.",
              "Ask the tool what is missing.",
              "Ask how the plan could fail.",
              "Ask a person who knows the situation.",
              "Decide, and write down why."
            ]
          },
          "Writing first is important. A fluent answer is hard to forget, and it can push out the things that only you know.",
          "Sort the tool’s points into three groups: use, check and ignore. Ignore any statistic without a source. You can still use a good question, even if the tool’s other points don’t fit your case.",
          {key:"The tool can bring questions. The decision, and the reasons for it, are yours."}
        ],
        builder:[
          "**Four useful jobs:**",
          {
            table:[
              ["Ask for", "Example"],
              ["Missing questions", "“Which three questions should I answer before I decide?”"],
              ["Other causes", "“Which possible cause have I missed?”"],
              ["The case against", "“What is the strongest reason not to do this?”"],
              ["A premortem", "“Imagine that this failed after three months. Give four likely reasons and an early sign for each.”"]
            ]
          },
          "Say what you *don’t* want too: “Don’t solve the problem, and don’t rewrite my list.” Then your thinking stays yours.",
          "**Limits.** The tool returns typical reasons. It has no local facts unless you give them. Imagine that volunteers leave an evening shift because the last bus now goes earlier. The tool can’t know that. The volunteers can tell you.",
          "**In a group,** ask everyone to write ideas before anyone opens a tool. If ten people ask similar tools the same question, they may all bring the same idea.",
          "**Don’t get stuck.** A tool can produce objections forever. Choose the one or two that could really stop the plan, find out more about them, and decide. Then write one line about your reason. In three months, it will help you see whether the plan failed because of bad luck or because of something you could have known.",
          "Leave out names and private details, especially when the problem is about people."
        ],
        pro:[
          "**Variety.** Meincke, Nave and Terwiesch (Nature Human Behaviour, 2025) looked at ideas from five experiments. In 37 of 45 comparisons, groups that used ChatGPT had clearly less varied ideas. In a task to invent a toy, 94% of the ideas made with ChatGPT shared concepts, and all of the ideas made without it were different.",
          "**Quality for one person.** In Doshi and Hauser (Science Advances, 2024), 293 people wrote eight-sentence stories. With up to five AI ideas, readers rated the stories about 8% higher for novelty and 9% higher for usefulness. Writers who had scored lower on a creativity test gained most. The stories became more alike. The writers couldn’t discuss their ideas with the tool, so this wasn’t a full conversation.",
          "**Order.** Qin and others (CHI 2025) compared 60 people. Those who wrote at least three ideas before using the tool had ideas less similar to the tool’s, and felt more ownership. The difference in the number of ideas could be chance, and the variety of ideas didn’t clearly differ. The task was short and had only two topics.",
          "**Real disagreement.** The psychologist Charlan Nemeth argues, after decades of research, that a person with a real disagreement makes a group think more than someone who only pretends to disagree. A tool that writes “the other side” is closer to pretending. Use it to prepare for a conversation with people who see things differently.",
          "Models also tend to agree with the user: see {{ai-sycophancy}}."
        ]
      },
      related:["ai-sycophancy", "clear-ai-requests", "choosing-the-right-tool", "keeping-skills-with-ai"],
      read:[{book:"commprac", where:"Chapter 16 “Group Communication & Decision-Making”, Section 16.5 “When Decision-Making Goes Wrong”"}],
      sources:[
        {
          t:"Mack Institute (May 2025), on ChatGPT Decreases Idea Diversity in Brainstorming, Nature Human Behaviour",
          url:"https://mackinstitute.wharton.upenn.edu/2025/new-in-nature-chatgpt-decreases-idea-diversity-in-brainstorming/"
        },
        {t:"Doshi, A. R. and Hauser, O. P. (2024), Science Advances", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532"},
        {t:"Qin, P. and others (2025), Timing Matters, CHI 2025", url:"https://arxiv.org/abs/2502.06197"},
        {
          t:"Behavioral Scientist (2018), interview with Charlan Nemeth",
          url:"https://behavioralscientist.org/stop-playing-devils-advocate-and-other-advice-for-better-decision-making/"
        }
      ],
      checked:"2026-12"
    }
  ],
  terms:[
    {
      id:"ai-request-limits",
      term:"Limits (in a request)",
      def:"The part of a request that sets the borders: length, format, and what the text must leave out or not promise.",
      codex:"clear-ai-requests"
    },
    {
      id:"example-prompting",
      term:"Prompting with examples",
      def:"Putting one or more finished samples in a request, so that an AI tool can follow their format and style. Researchers also call it few-shot prompting.",
      codex:"examples-in-prompts"
    },
    {
      id:"task-breakdown",
      term:"Task breakdown",
      def:"Dividing a big task into smaller steps, each with one job and one check.",
      codex:"clear-ai-requests"
    },
    {
      id:"ai-source-material",
      term:"Source material (for an AI tool)",
      def:"The text, table or file that you give an AI tool so that its answer can be based on it.",
      codex:"grounded-answers"
    },
    {
      id:"grounding-ai",
      term:"Grounding",
      def:"Basing an AI answer on a specific text or data, so that you can compare the answer with it. Grounding reduces errors but doesn’t remove them.",
      codex:"grounded-answers"
    },
    {
      id:"ai-iteration",
      term:"Iteration (working in rounds)",
      def:"Improving a draft in rounds: read it, judge it, ask for a clear change, and check the new version.",
      codex:"clear-ai-requests"
    },
    {
      id:"ai-steering",
      term:"Steering",
      def:"Giving an AI tool feedback that names the place, the problem and the change you want.",
      codex:"clear-ai-requests"
    },
    {
      id:"think-first-ai",
      term:"Thinking first",
      def:"Writing down your own ideas and facts before you ask an AI tool, so that its answer adds to your thinking and doesn’t replace it.",
      codex:"ai-thinking-partner"
    },
    {
      id:"ai-premortem",
      term:"Premortem",
      def:"An exercise in which you imagine that a plan has already failed and list the likely reasons, while you can still change it.",
      codex:"ai-thinking-partner"
    }
  ]
});
