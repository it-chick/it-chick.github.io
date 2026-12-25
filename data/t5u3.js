/* Working with AI · Unit 3 · Checking what comes back */
ICA.addUnit({
  id:"t5u3",
  track:"t5",
  n:3,
  title:"Checking what comes back",
  icon:"🔍",
  blurb:"AI drafts look finished before anyone has checked them. Learn to check facts, sources and summaries in a few minutes, and to notice when a question needs a person instead.",
  goals:[
    "Say who is responsible for an AI-assisted text, and give each step a name",
    "Check the claims, numbers, dates and sources that matter most",
    "Find what a summary dropped, and whose voice is missing",
    "Use a short routine that works when you are busy or tired",
    "Recognize health, law and money questions that need a qualified person"
  ],
  read:[
    {
      book:"nistgai",
      where:"Section 2 “Overview of Risks Unique to or Exacerbated by GAI”: 2.2 “Confabulation,” 2.6 “Harmful Bias and Homogenization” and 2.7 “Human-AI Configuration”",
      note:"Written for organizations. The three short sections match this unit."
    }
  ],
  checkpoint:["t5u3-q02", "t5u3-q04", "t5u3-q08", "t5u3-q11", "t5u3-q15", "t5u3-q18", "t5u3-q20", "t5u3-q23", "t5u3-q26", "t5u3-q30", "t5u3-q33", "t5u3-q36"],
  cpBank:[
    {
      id:"t5u3-cp01",
      lesson:"t5u3-l1",
      level:1,
      q:"A museum’s website chatbot says that children enter free. The ticket desk says they don’t. Who has to answer for the chatbot’s words?",
      options:[
        {t:"The software company, since it built the chatbot", why:"The visitor was using the museum’s website and has no contact with the software company."},
        {t:"The visitor, since chatbots are known to be wrong", why:"Visitors can reasonably believe what an organization says on its own site."},
        {t:"The museum, since the chatbot speaks on its website", ok:true, why:"The website belongs to the museum, and visitors can’t be expected to know which part of it to believe."},
        {t:"The ticket desk, since the staff there are people", why:"The ticket desk gave the right rule. The mistake was on the website."}
      ]
    },
    {
      id:"t5u3-cp02",
      lesson:"t5u3-l2",
      level:1,
      q:"Which part of this sentence is a **checkable claim**: “Our lovely garden, planted in 1987, is a pleasant place to relax”?",
      options:[
        {t:"“our lovely garden”", why:"“Lovely” is an opinion, so you can’t look it up."},
        {t:"“a pleasant place”", why:"People can disagree about what’s pleasant, and no record will settle it."},
        {t:"“to relax”", why:"“To relax” says what people can use the garden for. You couldn’t check it as a fact."},
        {t:"“planted in 1987”", ok:true, why:"The year 1987 is either right or wrong, and a record can show which."}
      ]
    },
    {
      id:"t5u3-cp03",
      lesson:"t5u3-l6",
      level:1,
      q:"Which sign of a high-stakes question is in this example? “If I sign on Monday, I can’t cancel.”",
      options:[
        {t:"It is about a large group", why:"The example is about one person and one contract, not a large group."},
        {t:"It is hard to undo", ok:true, why:"If signing turns out to be a mistake, it can’t easily be corrected after Monday."},
        {t:"It uses technical words", why:"The words here are simple, even though the result is serious."},
        {t:"It needs a fast answer", why:"Time matters here, but a fast answer isn’t one of the three signs."}
      ]
    },
    {
      id:"t5u3-cp04",
      lesson:"t5u3-l2",
      level:2,
      q:"A choir’s record says: “Concert tickets sold: Friday 180, Saturday 240.” An AI draft says, “420 people came to our concerts.” What is wrong?",
      options:[
        {t:"The sum should be 440, so the total is too low", why:"180 + 240 is 420, so the sum is right."},
        {t:"The two days should never be added together", why:"It’s fine to add up tickets from two days. The problem is the word “people.”"},
        {t:"Tickets sold are not the same as people who came", ok:true, why:"Some people buy a ticket and don’t come, and some may have bought tickets for both days."},
        {t:"The draft should say “about 400,” to be careful", why:"If you round the number, you’re still counting the same thing."}
      ]
    },
    {
      id:"t5u3-cp05",
      lesson:"t5u3-l3",
      level:2,
      q:"An AI draft cites a real article by a real author. The article is about cats, and the claim is about dogs. Which kind of failure is this?",
      options:[
        {t:"The source exists, but it doesn’t say that", ok:true, why:"The article and the author are both real, so you’d only see the problem when you open the article."},
        {t:"The source doesn’t exist in any library", why:"The article does exist, so searching for its title wouldn’t show you the problem."},
        {t:"The source exists, but its details are wrong", why:"The title and the author are both correct here."},
        {t:"The source is fine, since both are animals", why:"A study of cats doesn’t support a claim about dogs."}
      ]
    },
    {
      id:"t5u3-cp06",
      lesson:"t5u3-l4",
      level:2,
      q:"Suppose a study says: “In a small trial, some students slept better without phones in the bedroom.” Which summary is the fairest?",
      options:[
        {
          t:"“Removing phones from the bedroom improves the sleep of students everywhere.”",
          why:"The words “small trial” and “some” have disappeared, and “everywhere” has been added."
        },
        {
          t:"“In one small trial, some students slept better without a phone in the room.”",
          ok:true,
          why:"This summary still says who slept better, how many trials there were and where the result comes from."
        },
        {t:"“Students should not keep their phones in the bedroom if they want to sleep.”", why:"The study only reported a result, but this summary tells students what to do."},
        {t:"“A trial has shown that phones are the main cause of bad sleep in students.”", why:"The original doesn’t say anything about the main cause of bad sleep."}
      ]
    },
    {
      id:"t5u3-cp07",
      lesson:"t5u3-l5",
      level:2,
      q:"You have one minute, not three, before an AI-drafted message goes to 300 parents. It has a date, a place and a thank-you line. What is the best use of the minute?",
      options:[
        {t:"Read the whole message slowly from the first word to the last", why:"Reading slowly feels careful, but it doesn’t show you whether the date is right."},
        {t:"Ask the AI tool to look for mistakes in its own message", why:"The tool can’t see the school calendar, so it can’t tell whether the date is right."},
        {t:"Make the thank-you line warmer, since parents will notice it", why:"A warm thank-you won’t help the parents if the date is wrong."},
        {t:"Compare the date and the place with the school calendar", ok:true, why:"A wrong date or place would cause the most trouble for 300 families, so check those two first."}
      ]
    },
    {
      id:"t5u3-cp08",
      lesson:"t5u3-l3",
      level:2,
      q:"Suppose a report says, “Two thirds of customers prefer paper bags (Market Study, 2025).” You open the study: 41% prefer paper, and 26% have no preference. What should happen to the sentence?",
      options:[
        {t:"It should say that 41% prefer paper bags", ok:true, why:"The study is a good source, so change the sentence to match what it says."},
        {t:"It should stay, since 41% and 26% make about two thirds", why:"The 26% have no preference, so you can’t count them as people who prefer paper."},
        {t:"It should stay, with a different study in the brackets", why:"You know now that the number is wrong. A different study in the brackets would only cover that up."},
        {t:"It should lose the number and say “most customers”", why:"“Most” is wrong as well, because 41% is less than half."}
      ]
    },
    {
      id:"t5u3-cp09",
      lesson:"t5u3-l5",
      level:3,
      q:"An assistant writes a summary of a 200-page safety report. The safety manager, who has 25 years of experience, reads the summary and says that nothing looks wrong. Which risk remains?",
      options:[
        {
          t:"None, because 25 years of experience protects a manager from the tool’s mistakes",
          why:"In the X-ray study, long experience helped the doctors, but it didn’t protect them from the tool’s mistakes."
        },
        {t:"The summary may be too short to include in the company’s yearly records", why:"A short summary isn’t a safety risk by itself."},
        {
          t:"Something important may be missing, and the summary won’t show it",
          ok:true,
          why:"Summaries often drop limits, and people tend to miss what a tool doesn’t mention. Even an expert may not notice the gap."
        },
        {t:"The manager may know the subject too well to understand a simple summary", why:"Knowing the subject helps. The danger is that the manager trusts what’s on the page."}
      ]
    },
    {
      id:"t5u3-cp10",
      lesson:"t5u3-l1",
      level:3,
      q:"A charity’s AI-written page says, “Your gift is tax-free.” Tax rules are different in each country where it has donors. Two people worked on the page, and each thought that the other had checked it. What is the best repair?",
      options:[
        {t:"Add “AI-generated” at the top, and leave the line as it is", why:"Donors who read the label still don’t know whether the claim is true for them."},
        {t:"Ask both people to be more careful the next time they work together", why:"Both people meant well this time too, and the line still wasn’t checked. Nobody has been given the job yet."},
        {
          t:"Ask the AI tool to list the tax rules for every country in the world",
          why:"The answer depends on the donor, and nobody at the charity could check the rules for every country."
        },
        {
          t:"Name one checker, and have a tax adviser approve that line",
          ok:true,
          why:"Now one person has the job of checking, and a qualified person looks at the high-stakes claim about tax."
        }
      ]
    },
    {
      id:"t5u3-cp11",
      lesson:"t5u3-l4",
      level:3,
      q:"An AI summary of a staff survey says, “Staff are happy with the new schedule (82%).” The survey asked 50 people. All nine who said no work at night. What should the manager do first?",
      options:[
        {t:"Accept the result, because 82% is a large majority of the staff", why:"82% is a large majority, but the nine people who said no all share one problem."},
        {
          t:"Talk to the night staff, because the result hides one clear pattern",
          ok:true,
          why:"The number is right, but it hides that everyone who said no works at night. The manager needs to hear from them before deciding."
        },
        {t:"Reject the survey, because 50 people is too few for a percentage", why:"41 of 50 people is 82%, so the percentage is fine."},
        {t:"Ask the tool for a warmer summary, so that the night staff feel included", why:"The night staff would still have the same schedule, however warm the summary sounds."}
      ]
    },
    {
      id:"t5u3-cp12",
      lesson:"t5u3-l6",
      level:3,
      q:"You ask an AI tool about a pain in your leg. It answers with three possible causes and a link to a real health service page. You have checked that the page exists. What matters most now?",
      options:[
        {t:"A second link, so that two pages support the answer", why:"A second page would still describe people in general, not you."},
        {t:"A search for each of the three causes, to choose the best one", why:"Choosing the right cause is the hard part. In the 2026 study, most people chose wrongly."},
        {
          t:"A professional who can ask what you left out",
          ok:true,
          why:"The page is real, but the right answer depends on details about you that the tool didn’t ask for."
        },
        {
          t:"A newer AI tool, since the first one gave three causes and not one",
          why:"A tool that gives one confident cause wouldn’t be safer, because it would still be missing details about you."
        }
      ]
    }
  ],
  lessons:[
    {
      id:"t5u3-l1",
      title:"Your name is on it: who is responsible",
      minutes:50,
      goals:[
        "Say who answers for an AI-assisted message, and why it can’t be the tool",
        "Find the promises in a draft before you send it",
        "Give every step of a shared task to a named person",
        "Correct a mistake in words that take responsibility"
      ],
      hook:{
        q:"An airline’s website chatbot tells a customer that it’s possible to ask for a discount after buying a ticket. Another page on the same website says it isn’t. The customer follows the chatbot, and the airline refuses to pay. In 2024, a Canadian tribunal had to decide. What did it say?",
        options:[
          "The customer should have trusted the other page",
          "The airline must pay, because the chatbot is part of its website",
          "The company that built the chatbot must pay"
        ],
        answer:1,
        reveal:"**The airline had to pay.** The tribunal said that a company is responsible for everything on its website, whether the words come from an ordinary page or from a chatbot. The same idea applies to a one-person shop, and to an email you send this afternoon."
      },
      learn:[
        {
          h:"The answer on the airline’s website",
          body:[
            {lead:"In November 2022, Jake Moffatt’s grandmother died, and Moffatt needed to fly from Vancouver to Toronto."},
            "The chatbot on Air Canada’s website answered a question about bereavement fares, which are cheaper tickets for people who travel after a death in the family. It said that a customer could ask for the discount within 90 days of buying a ticket. Moffatt bought flights that day and had a screenshot of the answer.",
            "The airline refused the request. Its bereavement page said the discount could not be claimed after the trip. The chatbot’s own answer even had a link to that page. In February 2023 the airline agreed that the chatbot’s words were misleading, but it still did not pay.",
            "Moffatt went to the Civil Resolution Tribunal in British Columbia, which decides small claims. According to the tribunal, the airline argued that it was not responsible for information from its chatbot. The tribunal did not accept this. It found that the airline had not taken enough care to make the chatbot accurate.",
            {
              table:[
                ["What the airline had to pay", "Canadian dollars"],
                ["The difference between the price paid and the bereavement fare", "$650.88"],
                ["Interest", "$36.14"],
                ["Tribunal fees", "$125.00"],
                ["**Total**", "**$812.02**"]
              ]
            },
            "The amount is small. The question behind it is bigger: when a machine writes the words, who answers for them?"
          ]
        },
        {
          h:"Why it can’t be the tool",
          body:[
            "This was one decision by one tribunal in one Canadian province. Courts in other places don’t have to follow it, and laws differ. But the everyday rule behind it is old. If you send something, publish it or hand it over, people will come to you with their questions.",
            "An AI tool can’t take that place. It can’t say sorry and mean it, pay money back or lose a customer. It produces text. A person decides that the text is good enough to use.",
            "This is **[[ai-accountability|accountability]]**: a named person or organization answers for the result, whatever tool helped to make it.",
            {
              fig:"<svg viewBox=\"0 0 340 340\"><defs><marker id=\"t5u3a1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-panel\" x=\"16\" y=\"6\" width=\"308\" height=\"38\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"29\" text-anchor=\"middle\">The tool produces a draft</text><rect class=\"d-gold\" x=\"16\" y=\"60\" width=\"308\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"83\" text-anchor=\"middle\">A person checks it</text><text class=\"s\" x=\"170\" y=\"101\" text-anchor=\"middle\">and can change it or say no</text><rect class=\"d-lup\" x=\"16\" y=\"132\" width=\"308\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"155\" text-anchor=\"middle\">The person sends it</text><text class=\"s\" x=\"170\" y=\"173\" text-anchor=\"middle\">under their name, or the organization’s</text><rect class=\"d-sage\" x=\"16\" y=\"204\" width=\"308\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"227\" text-anchor=\"middle\">A reader trusts it and acts</text><text class=\"s\" x=\"170\" y=\"245\" text-anchor=\"middle\">buys, travels, pays, waits</text><rect class=\"d-rose\" x=\"16\" y=\"276\" width=\"308\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"299\" text-anchor=\"middle\">Something was wrong</text><text class=\"s\" x=\"170\" y=\"317\" text-anchor=\"middle\">The question goes to the sender, not the tool</text><path class=\"d-ink\" d=\"M170 44 V58\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3a1)\"/><path class=\"d-ink\" d=\"M170 116 V130\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3a1)\"/><path class=\"d-ink\" d=\"M170 188 V202\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3a1)\"/><path class=\"d-ink\" d=\"M170 260 V274\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3a1)\"/></svg>",
              alt:"Five steps from top to bottom. The tool produces a draft. A person checks it and can change it or say no. The person sends it under their name or the organization’s. A reader trusts it and acts. If something was wrong, the question goes to the sender, not to the tool.",
              cap:"The second box is the last place where a mistake costs almost nothing."
            },
            "The company that makes a tool has duties too, and lawmakers are still working on them. That doesn’t help your reader on the day the message is wrong."
          ]
        },
        {
          h:"A name for every step",
          body:[
            "When you work alone, the rule is simple: you sent it, so you answer for it. In a team, it is easy to lose track. One person asks the tool, another copies the answer, and a third presses Send. Each one thinks that somebody else checked.",
            "So give each step a name before the work starts. Imagine that a public library needs a notice for an event. The table shows who does each step. For your own team, write people’s names in the last column.",
            {
              table:[
                ["Step", "The question to settle", "Who does it"],
                ["Allow", "Who decides that AI may be used for this task?", "The library manager"],
                ["Draft", "Who writes the request and gives the facts?", "The events organizer"],
                ["Check", "Who compares the draft with the facts?", "The caretaker, who knows the building"],
                ["Send", "Whose name is on it, and who gets the replies?", "The events organizer"]
              ]
            },
            "One person can hold several roles. For a small notice, the organizer can do the last three alone. What matters is that no step belongs to “everyone.”"
          ]
        },
        {
          h:"Example: the facts nobody gave it",
          body:[
            "**Practice case:** you organize events at a public library, and you are planning a repair afternoon. You give an AI assistant the facts and ask for a notice.",
            {
              ex:"Write a short, friendly notice for our library’s repair afternoon. Saturday, February 6, 2027, from 1:00 to 4:00 p.m., in the ground-floor meeting room. Volunteers will help people repair small household items and clothes. It is free.",
              label:"The request"
            },
            {
              ex:"Bring it back to life! Join our free Repair Afternoon on Saturday, February 6, 2027, from 1:00 to 4:00 p.m. in the ground-floor meeting room. Our expert volunteers will fix your small household items and clothes while you enjoy tea and coffee. All spare parts are provided. Everyone is welcome, and free parking is available!",
              label:"Sample AI answer (written for this lesson)"
            },
            "The date, time and room are right, and the opening is cheerful. Now look for [[ai-filled-detail|filled-in details]]: facts that you never gave.",
            {
              table:[
                ["In the draft", "What you know"],
                ["“expert volunteers”", "They are neighbors who like repairing things."],
                ["“will fix”", "They will **help** people try. Some items can’t be repaired."],
                ["“tea and coffee”", "No drinks are allowed in that room."],
                ["“All spare parts are provided”", "Nobody agreed to buy parts."],
                ["“free parking”", "The parking lot costs money on Saturdays."]
              ]
            },
            "Each addition is common in event notices, and that is why the tool produced it. Each one is also a promise. Picture a visitor who pays for parking and brings a broken lamp that needs a new part. That visitor will want to talk to you."
          ]
        },
        {
          h:"Your turn 1: find the promises",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** you work in the office of a language school. A parent asks what happens if a child misses a class. The school’s rule is: *“If you tell us 24 hours before, we offer one make-up class each term, if there is space. We don’t give refunds for missed classes.”*",
            {
              ex:"Dear parent, thank you for your message! Don’t worry, we understand that children get ill. If your child misses a class, we will arrange a make-up class at a time that suits you. If no class is available, you will receive a refund within 14 days. Kind regards, The School Office",
              label:"Sample AI answer (written for this lesson)"
            },
            "On paper, list every promise in the draft. Next to each one, write *in our rule* or *not in our rule*. Then write a correct reply in three or four sentences.",
            "A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Promise", "In the rule?"],
                ["“we will arrange a make-up class”", "Only in part: one each term, if there is space, with 24 hours’ notice"],
                ["“at a time that suits you”", "No"],
                ["“you will receive a refund”", "No. The rule says the opposite."],
                ["“within 14 days”", "No. The number is invented."]
              ]
            },
            {
              ex:"Dear [parent’s name], thank you for asking. If you tell us at least 24 hours before the class, we can offer one make-up class each term, if there is space. We’re sorry that we can’t give refunds for missed classes. Please call or write to the office as early as you can. [Your name], School Office",
              label:"A model reply"
            },
            "The model is not as friendly as the AI draft, and it is true. It also ends with your own name. Signing with a real name tells the parent who to ask. It is also a reminder to read the text once more."
          ]
        },
        {
          h:"When a mistake gets out",
          body:[
            "Sooner or later, you will send something that is wrong. The first words matter. Compare these.",
            {
              table:[
                ["Hides the person", "Takes responsibility"],
                ["“The system generated an incorrect date.”", "“I sent you the wrong date.”"],
                ["“Our AI assistant made an error.”", "“We gave you wrong information, and we’re sorry.”"],
                ["“There was some confusion about the price.”", "“The price in our message was wrong. This is the right one.”"]
              ]
            },
            "You can say that an AI tool was involved, if it helps the reader. Say it as a fact about your process, not as an excuse. A useful correction has four short parts: what was wrong, what is right, what you will do, and how to reach you. For the apology itself, see {{apologizing-well}}.",
            {h:"Your turn 2"},
            "Go back to the library’s repair afternoon. Your notice went out with the free parking line. Eleven people have signed up. The number 4 bus stops outside, and there is a free bicycle rack. Write your correction in five sentences or fewer. A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"Our notice about the Repair Afternoon on February 6 said that parking is free. That was wrong, and I’m sorry: the parking lot costs money on Saturdays. The number 4 bus stops outside the library, and there is a free bicycle rack at the door. If you have questions, call me at the front desk. [Your name]",
              label:"A model correction"
            },
            "Did yours give the right fact in plain words, offer something useful, and avoid blaming the software? Then it works.",
            {h:"Where you’ll see this"},
            {
              list:[
                "**Shop and bank chatbots.** Keep a screenshot when a chatbot tells you something that affects your money. It helped Moffatt.",
                "**Email apps** that suggest a full reply with one tap. “Sure, that works for me!” is a promise too.",
                "**Automatic replies on your own organization’s website.** Ask who checks them, and when they last did.",
                "**Shared documents** where nobody is sure who wrote a paragraph."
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
                ["“The AI wrote it, so it isn’t my mistake.”", "Your reader got it from you. You answer for it."],
                ["Checking only the facts you gave", "Look hardest for facts you **didn’t** give."],
                ["“Somebody must have checked this.”", "Write down who checks, by name."],
                ["Adding “may contain errors” and sending it unread", "A warning doesn’t check anything. Read it, then send it."]
              ]
            },
            {h:"Key terms"},
            {terms:["ai-accountability", "ai-assistant", "hallucination"]}
          ]
        }
      ],
      try:[
        {
          id:"t5u3-l1-x1",
          after:1,
          type:"mcq",
          q:"You own a bicycle shop. A customer comes in with an email from your shop that says “free brake check with every repair.” An AI assistant wrote that line, and nobody noticed. Who should answer the customer?",
          options:[
            {t:"The company that makes the AI assistant", why:"The customer has never dealt with that company. The email came from your shop."},
            {t:"Nobody, because no person chose those words", why:"A person chose to send the email, so someone is responsible for its words."},
            {
              t:"You, because the email came from your shop",
              ok:true,
              why:"Your shop made the customer a promise. It doesn’t matter how the email was written."
            },
            {t:"The customer, who should have checked the price list", why:"Customers can reasonably believe an email that comes from the shop itself."}
          ]
        },
        {
          id:"t5u3-l1-x3",
          after:2,
          type:"match",
          q:"A charity uses AI to draft a monthly letter to donors. Match each step with the question it settles.",
          pairs:[
            ["Allow", "May we use AI for this letter at all?", "Someone has to decide whether AI is allowed before the work starts."],
            ["Draft", "Which facts go into the request?", "The person who drafts the letter gives the AI its facts, so they need to have the right ones."],
            ["Check", "Does the letter match our records?", "The person who checks compares the letter with the charity’s records."],
            ["Send", "Who answers when a donor calls?", "Donors will call the person whose name is on the letter."]
          ]
        },
        {
          id:"t5u3-l1-x2",
          after:3,
          type:"spot",
          q:"A bicycle shop owner gave an assistant three facts for a customer message: the bicycle is ready, the total is $64, and the shop closes at 6:00 p.m. Tap the parts that are **facts or promises the owner never gave**.",
          ask:"was never in the owner’s facts",
          parts:[
            "Hello! ",
            {t:"Your bicycle is ready to collect.", flag:false, why:"The owner told the assistant that the bicycle is ready."},
            " ",
            {t:"The total is $64.", flag:false, why:"The owner gave the assistant this price."},
            " ",
            {
              t:"We have also cleaned and oiled the chain free of charge.",
              flag:true,
              why:"The owner never mentioned the chain. If it isn’t clean, the customer will be annoyed."
            },
            " ",
            {t:"We’re open until 6:00 p.m.", flag:false, why:"The owner said that the shop closes at 6:00 p.m., so this line is right."},
            " ",
            {
              t:"All our repairs come with a 12-month guarantee.",
              flag:true,
              why:"The owner never mentioned a guarantee, and it could cost the shop money. The tool added it because it’s common in shop emails."
            },
            " Thank you!"
          ]
        },
        {
          id:"t5u3-l1-x5",
          after:3,
          type:"sort",
          q:"A school office gave an AI assistant these facts: *“Parents’ evening, March 18, 5:00 p.m., Room 2.”* Sort the lines from the AI draft.",
          buckets:["From the facts", "Added by the tool"],
          items:[
            {t:"“on March 18”", b:0, why:"The office gave the date, March 18."},
            {t:"“light refreshments will be served”", b:1, why:"Invitations often mention refreshments, but nobody at the school planned any."},
            {t:"“in Room 2”", b:0, why:"The office gave the room."},
            {t:"“each meeting takes 15 minutes”", b:1, why:"The tool invented the 15 minutes, and parents will plan around it."},
            {t:"“starting at 5:00 p.m.”", b:0, why:"The office gave the starting time."},
            {t:"“interpreters are available”", b:1, why:"The office never mentioned interpreters, and a parent who needs one will count on this promise."}
          ]
        },
        {
          id:"t5u3-l1-x4",
          after:6,
          type:"mcq",
          q:"A clinic sent patients the wrong opening hours. Which first sentence takes responsibility?",
          options:[
            {
              t:"“Due to a technical issue, some information may have been incorrect.”",
              why:"The words “some information” and “may” hide what happened. Patients still don’t know what was wrong."
            },
            {
              t:"“Our AI tool unfortunately produced the wrong opening hours on Monday.”",
              why:"The clinic is open about using a tool, but it blames the software. The clinic sent the message itself."
            },
            {t:"“Please ignore our last message and check the opening hours again.”", why:"Patients can’t tell from this what was wrong or who is responsible."},
            {t:"“We sent you the wrong opening hours on Monday, and we’re sorry.”", ok:true, why:"The clinic says who made the mistake, what was wrong and when it happened."}
          ]
        },
        {
          id:"t5u3-l1-x6",
          after:1,
          type:"explain",
          q:"A coworker says, “If the AI gets it wrong, that’s the AI company’s problem.” Explain why that doesn’t work for a message you send to a customer.",
          model:"The customer got the message from us, not from the AI company, and acted because they trusted us. The tool only produced a draft. One of us read it, or should have, and chose to send it. That was the moment to stop the mistake. The tool can’t apologize or pay money back, so the customer will come to us. The company that makes the tool may have duties too, but that is a separate question.",
          points:["Says the reader trusted the sender", "Says a person chose to send it", "Says the tool can’t fix the problem"],
          size:"3–4 sentences"
        }
      ],
      apply:{
        intro:"Use a real situation from work, study or a club. Change the names.",
        tasks:[
          {
            t:"Write a “who does what” line",
            how:[
              "Think of one message that a group sends often: a reminder, a newsletter, a reply to customers.",
              "Name the person for each step: allow, draft, check, send. One person can have several steps.",
              "Mark any step that belongs to nobody at the moment."
            ],
            write:"Message… allow… draft… check… send… the step with no name…"
          },
          {
            t:"Find the promises",
            how:[
              "Take a message you received this month from an organization.",
              "List each promise in it: a time, a price, a service, a “we will.”",
              "Ask of each one: who would have to keep it?"
            ],
            write:"Promise 1… who keeps it… Promise 2… who keeps it…"
          }
        ],
        proof:"One line that names a person for all four steps of a shared message, and a list of promises from one real message."
      },
      read:[{book:"ofis", where:"Chapter 12, section 12.3 “Ethics of Artificial Intelligence Development and Machine Learning”", note:"Who should answer for an AI system, seen from the side of companies and governments."}, 
        {
          book:"nistgai",
          where:"Section 2.7 “Human-AI Configuration”",
          note:"A short official description of what can go wrong when people work with AI output, including trusting it too much."
        }
      ],
      sources:[
        {
          t:"Civil Resolution Tribunal of British Columbia (February 14, 2024), Moffatt v. Air Canada, 2024 BCCRT 149 (the decision)",
          url:"https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do"
        },
        {
          t:"CTV News (February 2024), Air Canada’s chatbot gave a B.C. man the wrong information. Now, the airline has to pay for the mistake",
          url:"https://bc.ctvnews.ca/air-canada-s-chatbot-gave-a-b-c-man-the-wrong-information-now-the-airline-has-to-pay-for-the-mistake-1.6769454"
        },
        {t:"NIST AI 600-1: Generative Artificial Intelligence Profile (2024)", url:"https://doi.org/10.6028/NIST.AI.600-1"}
      ]
    },
    {
      id:"t5u3-l2",
      title:"Checking facts, numbers and dates",
      minutes:60,
      goals:[
        "Mark every claim in a draft that can be checked",
        "Choose the right place to check each one",
        "Recalculate totals and percentages, and ask what was counted",
        "Catch the usual date mistakes, such as a weekday that doesn’t match"
      ],
      hook:{
        q:"In early 2025, an ad for an AI tool showed it writing a shop’s text about Gouda cheese. The text said Gouda is 50 to 60 percent of the world’s cheese consumption, which cheese experts called wrong. According to the company, where did the number come from?",
        options:["A website that was wrong", "The AI tool made it up", "The shop owner typed it in"],
        answer:0,
        reveal:"**A website that was wrong.** The company said that its tool did not invent the number: it took it from a web page. So “it has a source” is not the end of a check. You also need to ask where the source got it."
      },
      learn:[
        {
          h:"The cheese number that almost appeared at the big game",
          body:[
            {
              lead:"In early 2025, Google made 50 short ads for the Super Bowl, the biggest American football game of the year. Each one showed a small business from a different US state."
            },
            "The Wisconsin ad was about a cheese shop. It showed Google’s AI assistant, Gemini, writing a description of Gouda. The text said that Gouda makes up 50 to 60 percent of the world’s cheese consumption. A travel blogger saw the ad online before the game and wrote that this was false.",
            "Reporters asked an expert. Andrew Novakovic, an agricultural economist at Cornell University, said that Gouda may be the cheese most traded between countries. It is almost certainly not the cheese people eat most.",
            "A Google executive answered that the number was not a hallucination, because several websites had it. A spokesperson later said that the tool had used a website that was wrong. The company changed the ad, and the shop took the number off its site.",
            "There was one more surprise. The Verge, a technology news site, reported that the same description had been on the shop’s own website since 2020, before Gemini existed. So it isn’t clear how much the tool really wrote.",
            "Notice what this means for you. An ad like that passes through many hands, and the number still got through. It was exact, it sounded like a fact, and it was on the web. This lesson gives you a way to catch the next one."
          ]
        },
        {
          h:"First, mark what can be checked",
          body:[
            "You can’t check a whole page at once, so don’t try. Read once with a pen, or with your cursor, and mark each **claim**: a statement that is either right or wrong. Leave opinions and friendly phrases alone.",
            {
              table:[
                ["Mark these", "Leave these"],
                ["Numbers, prices, percentages", "“We had a wonderful day.”"],
                ["Dates, times, weekdays, deadlines", "“Please feel free to call.”"],
                ["Names, job titles, places", "“This is an exciting project.”"],
                ["Rules (“you must,” “it is free”)", "The order of the paragraphs"],
                ["Superlatives: *first, only, largest, most*", "Tone and word choice"]
              ]
            },
            "**Superlatives** need extra care. “The oldest library in the region” is easy to write and hard to prove. Somebody would have to compare every library in the region."
          ]
        },
        {
          h:"Then choose where to check",
          body:[
            "Each claim has a best place to check it. Often, that place is closer than the web.",
            {
              fig:"<svg viewBox=\"0 0 340 226\"><defs><marker id=\"t5u3b1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"6\" y=\"6\" width=\"150\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"81\" y=\"29\" text-anchor=\"middle\">Is the claim</text><text class=\"s\" x=\"81\" y=\"46\" text-anchor=\"middle\">about us?</text><path class=\"d-ink\" d=\"M156 33 H192\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3b1)\"/><text class=\"s\" x=\"173\" y=\"27\" text-anchor=\"middle\">yes</text><rect class=\"d-sage\" x=\"194\" y=\"6\" width=\"140\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"264\" y=\"29\" text-anchor=\"middle\">Our own records:</text><text class=\"s\" x=\"264\" y=\"46\" text-anchor=\"middle\">calendar, price list</text><path class=\"d-ink\" d=\"M81 60 V84\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3b1)\"/><text class=\"s\" x=\"98\" y=\"77\" text-anchor=\"middle\">no</text><rect class=\"d-gold\" x=\"6\" y=\"86\" width=\"150\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"81\" y=\"109\" text-anchor=\"middle\">Can I find who</text><text class=\"s\" x=\"81\" y=\"126\" text-anchor=\"middle\">counted or decided it?</text><path class=\"d-ink\" d=\"M156 113 H192\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3b1)\"/><text class=\"s\" x=\"173\" y=\"107\" text-anchor=\"middle\">yes</text><rect class=\"d-lup\" x=\"194\" y=\"86\" width=\"140\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"264\" y=\"109\" text-anchor=\"middle\">Read that page</text><text class=\"s\" x=\"264\" y=\"126\" text-anchor=\"middle\">and compare</text><path class=\"d-ink\" d=\"M81 140 V164\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3b1)\"/><text class=\"s\" x=\"98\" y=\"157\" text-anchor=\"middle\">no</text><rect class=\"d-rose\" x=\"6\" y=\"166\" width=\"328\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"189\" text-anchor=\"middle\">Only copies of copies?</text><text class=\"s\" x=\"170\" y=\"206\" text-anchor=\"middle\">Cut it, or write the sentence without the number</text></svg>",
              alt:"Two questions. First, is the claim about us? If yes, check our own records, such as the calendar or price list. If no, can I find who counted or decided it? If yes, read that page and compare. If no, and there are only copies of copies, cut the claim or write the sentence without the number.",
              cap:"The last box is a good result. A sentence without a number is better than a sentence with a false one."
            },
            "For claims about the world, Digital Foundations taught [[lateral-reading|lateral reading]]: leave the page and see what others say. For numbers, add one more question: **who counted this, and when?** Five websites with the same figure may all have copied one page. That is one source, not five.",
            "Asking the same AI tool “Are you sure?” is not a check. It produces another answer in the same way ({{ai-chatbot-accuracy}})."
          ]
        },
        {
          h:"Example: a number that means something else",
          body:[
            "**Practice case:** you organize the volunteers at a food bank. You need one paragraph for a funder. Your own records say:",
            {
              table:[
                ["January to March 2026", "Figure"],
                ["Food parcels given out in January", "212"],
                ["Food parcels given out in February", "238"],
                ["Food parcels given out in March", "270"],
                ["Food in all parcels together", "10,800 kg"],
                ["Parcels in January to March 2025, total", "600"]
              ]
            },
            {
              ex:"From January to March 2026, our food bank helped 720 households, a 25% increase on the same months in 2025. Each parcel contained an average of 15 kg of food. Demand grew every month, making us one of the busiest food banks in the area.",
              label:"Sample AI answer (written for this lesson)"
            },
            "Check each claim with a calculator and the table.",
            {
              list:[
                "**720:** 212 + 238 + 270 = 720. The sum is right, but the word is wrong. The table counts *parcels*. A household that came three times got three parcels, so 720 parcels may be 300 households.",
                "**25%:** 720 − 600 = 120 more parcels. 120 ÷ 600 = 0.20, so the increase is **20%**.",
                "**15 kg:** 10,800 ÷ 720 = 15. Right.",
                "**Grew every month:** 212, 238, 270. Right.",
                "**“One of the busiest in the area”:** nobody compared. Cut it."
              ]
            },
            {
              ex:"From January to March 2026, our food bank gave out 720 food parcels, 20% more than in the same months of 2025. The average parcel held 15 kg of food. The number rose every month.",
              label:"A corrected version"
            },
            "The wrong word was the most serious problem. “720 households” could have doubled the number of families, or more. You would have to explain that to the funder later. After every number, ask: **720 *what*?** For more on percentages, see {{percentages-rates}}."
          ]
        },
        {
          h:"Your turn 1: check a price",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** a mechanic repairs bicycles. A customer needs three tires at $28 each and one and a half hours of work at $40 an hour. Sales tax is 10%. The first price, with a different tire, was $176 in total. The mechanic asks an AI assistant to write the message.",
            {
              ex:"Hi [customer’s name], here is your new price. Three tires: $84. Labor: $60. Subtotal: $144. With 10% tax, the total is $154.40. That saves you 15% on our first price! This offer is valid until Friday, February 28, 2027. [Mechanic’s name]",
              label:"Sample AI answer (written for this lesson)"
            },
            "Check every number with a calculator, and the date with a calendar. Write down what is wrong and the correct figure. A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Claim", "Check", "Result"],
                ["Tires $84", "3 × $28", "Right"],
                ["Labor $60", "1.5 × $40", "Right"],
                ["Subtotal $144", "$84 + $60", "Right"],
                ["Total $154.40", "$144 + $14.40 = $158.40", "**Wrong** by $4"],
                ["Saves 15%", "$176 − $158.40 = $17.60. $17.60 ÷ $176 = 10%", "**Wrong:** 10%"],
                ["Friday, February 28, 2027", "The calendar says Sunday", "**Wrong:** ask which one is meant"]
              ]
            },
            "The first three lines are right. That makes it easy to trust the fourth. Errors often come late in a chain of steps, so check the last line first.",
            "You can’t repair the date alone. The mechanic has to decide: Friday the 26th, or Sunday the 28th?"
          ]
        },
        {
          h:"Dates: small, common, expensive",
          body:[
            "A wrong date sends real people to a locked door. Four checks catch most of these mistakes.",
            {
              table:[
                ["Check", "Example"],
                ["Do the weekday and the date match?", "“Tuesday, March 9, 2027” is right. “Friday, March 9, 2027” is not."],
                ["Can the format be read two ways?", "03/04/2027 is March 4 in some countries and April 3 in others. Write the month as a word."],
                ["Is it relative?", "“Next Friday” changes meaning after a few days. Write the date."],
                ["Is “now” really now?", "“The current fee is $20” may come from an old page. Add when you checked it."]
              ]
            },
            "If people join from different places, name the time zone or the city too: “3:00 p.m. in Tashkent.”",
            {h:"Your turn 2"},
            "Improve this line from a sample AI draft. The meeting is online, and members live in three countries: *“Our next meeting is on 05/06/2027 at 6:00. The current membership fee is $15.”* The meeting is on June 5, in the evening, Sofia time. The treasurer confirmed the fee on May 20."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"Our next meeting is on Saturday, June 5, 2027, at 6:00 p.m. in Sofia. The membership fee is $15 (checked with our treasurer on May 20, 2027).",
              label:"A model"
            },
            "The month is a word, the weekday matches, *p.m.* is there, and the city tells members how to work out their own time. The fee has a date and a person behind it.",
            {h:"Where you’ll see this"},
            {
              list:[
                "**AI summaries above search results,** which often give one exact number. Open the page under it, and ask who counted.",
                "**Product descriptions** in online shops: weights, sizes, “the most popular.” Smooth writing makes them easy to believe: the [[fluency-trap|fluency trap]] from Unit 1.",
                "**Meeting notes made by an app,** where “fifteen” may become “fifty.”",
                "**Your own old documents.** An assistant connected to your files may use last year’s price list."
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
                ["Checking only the numbers that look strange", "Wrong numbers usually look normal. Mark them all."],
                ["Counting websites that agree", "Find the one that did the counting."],
                ["Checking the sum but not the word", "Ask “720 what?”"],
                ["Rounding a wrong number to make it look safer", "“About half” is still wrong. Cut it or find the source."]
              ]
            },
            "For charts and statistics made by AI from your own data, go on to {{checking-ai-data-work}}.",
            {h:"Key terms"},
            {terms:["checkable-claim", "lateral-reading", "percentage-point", "hallucination"]}
          ]
        }
      ],
      try:[
        {
          id:"t5u3-l2-x1",
          after:1,
          type:"sort",
          q:"You are reading an AI draft about a library. Sort the phrases.",
          buckets:["Mark it and check it", "No check needed"],
          items:[
            {t:"“opened in 1924”", b:0, why:"A date is right or wrong, and the library’s own history file can tell you which."},
            {t:"“a warm and friendly place”", b:1, why:"“Warm and friendly” is a description, so no record can show if it’s right."},
            {t:"“the first library in the city”", b:0, why:"“The first” is a superlative. Find proof for it, or take it out."},
            {t:"“open until 8:00 p.m. on Thursdays”", b:0, why:"People will plan their visit around this closing time, so it has to be right."},
            {t:"“we hope to see you soon”", b:1, why:"A friendly phrase like this doesn’t claim anything that you could check."},
            {t:"“membership is free for students”", b:0, why:"This is a rule about money, so compare it with the library’s current rule."}
          ]
        },
        {
          id:"t5u3-l2-x2",
          after:2,
          type:"mcq",
          q:"An AI draft says that 38% of people in your city cycle to work. You find the same figure on six blogs. None of them says who counted. What should you do?",
          options:[
            {
              t:"Use the figure, because six different websites have the same number",
              why:"The blogs may have copied each other, so six of them don’t show that the first one was right."
            },
            {t:"Write “nearly 40%,” so that a small mistake doesn’t matter as much", why:"If you round the figure, you still don’t know whether it’s right. The real one could be 8%."},
            {t:"Look for the survey behind it, or leave the figure out", ok:true, why:"All six blogs may have copied one page, so you need the survey that the figure came from."},
            {t:"Ask the AI tool to confirm it, and use it if the tool says yes", why:"The tool may have learned the figure from the same blogs, so its “yes” wouldn’t prove anything."}
          ]
        },
        {
          id:"t5u3-l2-x3",
          after:3,
          type:"number",
          q:"A community garden had 160 members last year and has 200 this year. An AI draft says “a 20% increase.” What is the right percentage?",
          answer:25,
          tol:0.5,
          unit:"%",
          why:"There are 200 − 160 = 40 more members. Divide that by the *old* number: 40 ÷ 160 = 0.25, so the increase is **25%**.",
          wrongs:[
            {v:20, tol:0.5, why:"You divided 40 by 200, the new number, and the draft did the same. An increase is measured from where you started."},
            {v:40, tol:0.5, why:"There are 40 new members, but the question asks for a percentage."},
            {v:80, tol:0.5, why:"You divided 160 by 200. That gives last year’s members as a share of this year’s."}
          ],
          hint2:"Find the difference first. Then divide it by last year’s number."
        },
        {
          id:"t5u3-l2-x4",
          after:4,
          type:"spot",
          q:"A language school’s record says: *“Spring course: 48 students enrolled, 42 finished. Fee $120.”* Tap the parts of this sample AI text that **the record doesn’t support**.",
          ask:"isn’t supported by the record",
          parts:[
            "Our spring course was a great success. ",
            {t:"48 students enrolled", flag:false, why:"The record also says that 48 students enrolled."},
            ", and ",
            {t:"48 students finished the course", flag:true, why:"The record says that 42 students finished. The draft mixed up two different counts."},
            ". ",
            {t:"The fee was $120", flag:false, why:"The record gives the same fee, $120."},
            ", so ",
            {
              t:"the school received $5,040 in fees",
              flag:true,
              why:"The draft got $5,040 from 42 × $120. If all 48 enrolled students paid, it’s $5,760. The record doesn’t say who paid, so ask."
            },
            ". Thank you to our teachers!"
          ]
        },
        {
          id:"t5u3-l2-x5",
          after:6,
          type:"match",
          q:"Match each date problem with the best fix.",
          pairs:[
            ["“04/05/2027”", "Write the month as a word", "Some readers will think it’s April 5, and others will think it’s May 4."],
            [
              "“Friday, June 12, 2027” (a Saturday)",
              "Ask which one is right: the weekday or the date",
              "You can’t guess which part is wrong. Ask the person who set the date."
            ],
            ["“see you next Tuesday”", "Give the full date", "“Next Tuesday” means a different day if someone reads it a week later."],
            ["“the current price is $30”", "Add the day you checked it", "The price may change, and readers can’t tell how old “current” is."]
          ]
        },
        {
          id:"t5u3-l2-x6",
          after:3,
          type:"explain",
          q:"A food bank’s AI draft said “720 households,” and its own table said 720 parcels. A friend says, “The number is right, so what’s the problem?” Explain it to the friend.",
          model:"The number is right, but it counts something else. The food bank counted parcels, and one family can get a parcel every month. If 240 families each came three times, that is 720 parcels and only 240 households. The funder would think that the food bank helped many more families than it can show. A number needs the right word after it, or it gives false information.",
          points:["Says parcels and households are different counts", "Explains that one household can get several parcels", "Says how the reader would be misled"],
          size:"3–4 sentences"
        }
      ],
      apply:{
        intro:"You need one short text with facts in it. It can be a notice, a news item or a page from an organization. It doesn’t need to come from an AI tool.",
        tasks:[
          {
            t:"Mark and check",
            how:[
              "Choose a text of about 100 to 200 words with at least two numbers and one date.",
              "Mark every claim. Leave out opinions and friendly phrases.",
              "Check three of them. For each one, write where you checked and what you found."
            ],
            write:"Claim 1… where I checked… result… Claim 2… Claim 3…"
          },
          {
            t:"Ask “what?” and “who counted?”",
            how:["Choose one number from the text.", "Write what exactly was counted, and who counted it. If the text doesn’t say, write that."],
            write:"The number… it counts… counted by… the text doesn’t say…"
          }
        ],
        proof:"Three checked claims with the place you checked each one, and one number with its “what” and “who.”"
      },
      read:[
        {
          book:"wlsf",
          where:"Part III, Chapter 7 “Go Upstream to Find the Source”",
          note:"Written before AI chat tools, and still the best short guide to finding who said something first."
        }
      ],
      sources:[
        {
          t:"Fortune (February 9, 2025), report on Google’s Super Bowl ad and the Gouda figure",
          url:"https://fortune.com/2025/02/09/google-gemini-ai-super-bowl-ad-cheese-gouda/"
        },
        {
          t:"CNN (February 6, 2025), Google’s AI-generated Super Bowl cheese ad has some holes (at WRAL)",
          url:"https://www.wral.com/archive/21846618/"
        },
        {
          t:"Android Central (February 8, 2025), on The Verge’s report that the text was on the shop’s website in 2020",
          url:"https://www.androidcentral.com/apps-software/googles-incorrect-gemini-response-was-actually-faked-entirely-for-super-bowl-ad"
        },
        {t:"NIST AI 600-1: Generative Artificial Intelligence Profile (2024), section 2.2 on false content", url:"https://doi.org/10.6028/NIST.AI.600-1"}
      ]
    },
    {
      id:"t5u3-l3",
      title:"Invented sources, quotes and links",
      minutes:60,
      goals:[
        "Name three ways a source in an AI answer can fail",
        "Test a book, a report or a link with four short questions",
        "Compare a claim and a quote with the page they came from",
        "Decide what happens to a claim when its source fails"
      ],
      hook:{
        q:"In May 2025, two big US newspapers printed a summer reading list. It named well-known, real authors. How many of the books on it did not exist?",
        options:["None, but some had the wrong date", "One or two", "Ten"],
        answer:2,
        reveal:"**Ten.** That was more than half of the list. The invented titles stood next to the names of real writers. A real name next to a source proves very little. You have to look for the source itself."
      },
      learn:[
        {
          h:"Ten books nobody wrote",
          body:[
            {
              lead:"In May 2025, readers of the Chicago Sun-Times and The Philadelphia Inquirer opened a special summer section. It had tips, ideas and a list of books for the holidays."
            },
            "One was a novel by Min Jin Lee called *Nightshade Market*. Another was *The Last Algorithm* by Andy Weir. Both writers are real and well known. Neither had written those books. Lee told her readers online that she had not written it and was not going to.",
            "The section did not come from either newsroom. A company that sells ready-made pages to newspapers had supplied it, and a freelance writer had put it together. He said that he had used AI for research, had not checked the results, and was completely at fault. The company said its rules did not allow AI-made material, and it stopped working with him. Both papers took the section out of their digital editions.",
            "Look at the chain. A writer, a supplier and two newspapers each passed the list on. Anyone with a library catalog could have stopped it, with one search for each title."
          ]
        },
        {
          h:"It happens in serious work too",
          body:[
            "In July 2025, an Australian government department published a 237-page report about its computer system for welfare rules. The consulting company Deloitte had written it for about 440,000 Australian dollars.",
            "Chris Rudge, a researcher in health and welfare law at the University of Sydney, read it and found references that did not exist. One was a book that a professor at his own university had supposedly written. There was also an invented quote from a court judgment.",
            {
              table:[
                ["When", "What happened"],
                ["July 2025", "The report is published."],
                ["Late August 2025", "A newspaper reports the problems that Rudge found."],
                ["Early October 2025", "A corrected version appears. It says that a generative AI tool was used."],
                ["October 2025", "Deloitte agrees to pay back the last part of its fee."]
              ]
            },
            "The department said that some footnotes and references had been wrong. Deloitte said that the corrections did not change the report’s findings. Readers can’t judge that easily, and that is the damage: one false footnote makes people doubt the true ones.",
            "The word for this is a [[hallucinated-citation|hallucinated citation]]. Digital Foundations explained why it happens ({{ai-chatbot-accuracy}}). Here we look at what to do on a normal working day."
          ]
        },
        {
          h:"Three ways a source can fail",
          body:[
            "It’s easy to look only for the first kind. The third is the hardest to see.",
            {
              table:[
                ["Kind", "What you find", "Example"],
                ["**It doesn’t exist**", "No library, shop or website has it", "A real author, an invented title"],
                ["**The details are wrong**", "It exists, but the year, author, page or link is different", "A 2012 book listed as 2020"],
                ["**It doesn’t say that**", "It exists, and it says something else", "A survey about wishes, reported as a result"]
              ]
            },
            "A tool with web search makes the first kind less common. The third kind stays, because the page is real and the link works. A working link proves that a page exists. It doesn’t prove what the page says."
          ]
        },
        {
          h:"Four questions for every source",
          body:[
            {
              fig:"<svg viewBox=\"0 0 340 358\"><defs><marker id=\"t5u3c1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"16\" y=\"6\" width=\"308\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"29\" text-anchor=\"middle\">1. Does it exist?</text><text class=\"s\" x=\"170\" y=\"47\" text-anchor=\"middle\">Search the exact title, in quotation marks</text><rect class=\"d-lup\" x=\"16\" y=\"78\" width=\"308\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"101\" text-anchor=\"middle\">2. Are the details right?</text><text class=\"s\" x=\"170\" y=\"119\" text-anchor=\"middle\">Author, year, page, link</text><rect class=\"d-gold\" x=\"16\" y=\"150\" width=\"308\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"173\" text-anchor=\"middle\">3. Does it say this?</text><text class=\"s\" x=\"170\" y=\"191\" text-anchor=\"middle\">Open it. Find the sentence.</text><rect class=\"d-gold\" x=\"16\" y=\"222\" width=\"308\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"245\" text-anchor=\"middle\">4. Is it the right one to use?</text><text class=\"s\" x=\"170\" y=\"263\" text-anchor=\"middle\">First-hand? Still current?</text><rect class=\"d-sage\" x=\"16\" y=\"294\" width=\"308\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"317\" text-anchor=\"middle\">Four times yes: keep it</text><text class=\"s\" x=\"170\" y=\"335\" text-anchor=\"middle\">Any no: repair it, or cut the claim</text><path class=\"d-ink\" d=\"M170 62 V76\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3c1)\"/><path class=\"d-ink\" d=\"M170 134 V148\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3c1)\"/><path class=\"d-ink\" d=\"M170 206 V220\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3c1)\"/><path class=\"d-ink\" d=\"M170 278 V292\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3c1)\"/></svg>",
              alt:"Four questions from top to bottom. One, does it exist? Search the exact title in quotation marks. Two, are the details right: author, year, page and link? Three, does it say this? Open it and find the sentence. Four, is it the right one to use: is it first-hand and still current? If the answer is yes four times, keep it. If any answer is no, repair it or cut the claim.",
              cap:"If the first answer is no, stop there. A book that doesn’t exist has no page number to check."
            },
            "Where to search depends on the source. For books, use a library catalog. For research papers, use a scholarly search engine or the DOI, the paper’s permanent number ({{doi-identifiers}}). For laws and court cases, use the official site. For a web link, open it and read the address as well as the page.",
            "For a quote, copy five or six unusual words and search for them in quotation marks. Then read the sentences around them."
          ]
        },
        {
          h:"Example: checking a reading list",
          body:[
            "**Practice case:** you work at a library that is planning a repair afternoon, where people learn to mend things. You want a small table of books, and you ask an assistant for four. For practice, the titles are made up, and letters stand for the authors’ names.",
            {
              ex:"1. *The Patient Repairer*, Author A (2018)\n2. *Mending Together*, Author B (2021)\n3. *A Small History of the Needle*, Author C (2015)\n4. *Fix It First*, Author B (2020)",
              label:"Sample AI answer (written for this lesson)"
            },
            "You search each exact title in the library catalog.",
            {
              table:[
                ["Title", "What the catalog shows", "Decision"],
                ["*The Patient Repairer*", "Author A, 2018", "Keep"],
                ["*Mending Together*", "No results. Author B has two other books.", "Cut"],
                ["*A Small History of the Needle*", "Author C, 2015. For readers aged 6 to 9.", "Move to the children’s table"],
                ["*Fix It First*", "Author B, 2012, not 2020", "Correct the year"]
              ]
            },
            "Only one of the four lines could go on the poster as it was. Book 2 is the dangerous one: the author is in the catalog, and writes about repairs. Book 3 shows why question 4 is there. It exists, but it isn’t right for this table."
          ]
        },
        {
          h:"Your turn 1: does it say that?",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** you are writing to the city about bicycle parking near a school. An assistant gives you this paragraph with a source.",
            {
              ex:"Safer parking increases cycling by 61% (City Cycling Report, 2026, page 14). As the report puts it, “Safe parking is the best way to get people onto bicycles.”",
              label:"Sample AI answer (written for this lesson)"
            },
            "In this practice case, the report exists, and you open it. This is page 14:",
            {
              ex:"We asked 310 people who already cycle at least once a month. Of these, 61% said they would cycle more often if there were safer places to park. We did not measure whether people cycled more after new parking was built.",
              label:"Practice text: page 14 of the report"
            },
            "Answer the first three questions for the claim and for the quote. Then write one sentence that you can safely send. A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              list:[
                "**Does it exist? Are the details right?** Yes: the report, the year and the page are correct.",
                "**Does it say this?** No. 61% is the share of people who *said they would* cycle more. It isn’t an increase in cycling. The page even says that nobody measured that.",
                "**The quote?** It isn’t on the page. If a search of the whole report doesn’t find it, cut it."
              ]
            },
            {
              ex:"In the City Cycling Report (2026, page 14), 61% of the 310 regular cyclists asked said they would cycle more often if there were safer places to park.",
              label:"A sentence you can send"
            },
            "The new sentence is less dramatic, and it still supports your request. If someone at the city opens page 14, they will find exactly what you wrote."
          ]
        },
        {
          h:"When a source fails, look at the claim",
          body:[
            "It is tempting to find another source and put it in the empty place. That is the wrong order: it starts from the answer and looks for support. Go back to the claim and ask if it is still true.",
            {
              table:[
                ["What you find", "What to do"],
                ["The claim is right, and a good source says so", "Use the good source, and cite the page you read"],
                ["A good source says something weaker", "Rewrite the claim to match"],
                ["You find nothing", "Cut the claim, or say openly that you couldn’t confirm it"]
              ]
            },
            "Check sources that people give you, too. A coworker’s list may come from an AI tool, and they may not think to tell you. Some lawyers have made this mistake in public: in June 2025, the High Court in London gave a judgment about court documents that named cases which did not exist. Ask, “Did you open these?” before you put your name under them.",
            {h:"Your turn 2"},
            "Go back to the library’s book list. A visitor asks for *Mending Together* by name, because it was on an old draft of the poster. Write what you would say, in two or three sentences.",
            {
              ex:"“I’m sorry, that title was a mistake in our draft: I can’t find any book with that name. [Author B] did write *Fix It First*, and we have it here. Would you like to see it?”",
              label:"Check Your turn 2: a model"
            }
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**Reading lists and travel tips** in magazines, blogs and newsletters.",
                "**School and university work,** where an invented reference can break the rules even if it was an accident.",
                "**Search tools with footnotes.** The small numbers look like proof. Open one before you trust the rest.",
                "**Quotes in pictures** on social media, with a famous face and no source."
              ]
            },
            {h:"Common mistakes"},
            {
              table:[
                ["Mistake", "Better"],
                ["“The author is real, so the book is real.”", "Search the title."],
                ["“The link opens, so it’s fine.”", "Find the sentence on the page."],
                ["Citing a page you haven’t read", "Cite only what you opened"],
                ["Fixing the footnote and keeping the claim", "Check the claim first"]
              ]
            },
            {h:"Key terms"},
            {terms:["hallucinated-citation", "source-support", "hallucination", "doi"]}
          ]
        }
      ],
      try:[
        {
          id:"t5u3-l3-x1",
          after:2,
          type:"sort",
          q:"What went wrong with each source?",
          buckets:["It doesn’t exist", "The details are wrong", "It doesn’t say that"],
          items:[
            {
              t:"The exact title gives no results in any catalog, though the author is real.",
              b:0,
              why:"AI tools often put an invented title next to the name of a real author."
            },
            {t:"The paper is real, but it was published in 2016, not 2021.", b:1, why:"You can keep the paper as a source if you correct the year."},
            {
              t:"The link opens a real page about bus fares. It never mentions the claim about trains.",
              b:2,
              why:"The page is real, but it can’t support a claim about trains if it never mentions them."
            },
            {
              t:"The report describes 40 volunteers. The AI answer says “most people.”",
              b:2,
              why:"The report exists, but 40 volunteers can’t support a claim about “most people.”"
            },
            {t:"The journal has no such issue, and nobody has heard of the article.", b:0, why:"Invented papers often come with the names of journals that sound right."},
            {t:"The quote is real, but another person said it.", b:1, why:"Someone really said these words, but the draft gives the wrong person’s name."}
          ]
        },
        {
          id:"t5u3-l3-x2",
          after:3,
          type:"order",
          q:"Your AI draft names a report. Put your checks in a sensible order.",
          items:[
            {t:"Search for the exact title in quotation marks", why:"If the report doesn’t exist, you don’t need to do the other checks."},
            {t:"Compare the author, year and page", why:"Once you know that the report exists, make sure that its details are right."},
            {t:"Open it and find the sentence behind the claim", why:"Most hidden problems appear when you read what the report really says."},
            {t:"Ask whether it is first-hand and still current", why:"A real source with the right details can still be old or secondhand."},
            {t:"Keep the claim, rewrite it or cut it", why:"You can decide about the claim once you know what the source says."}
          ]
        },
        {
          id:"t5u3-l3-x3",
          after:4,
          type:"mcq",
          q:"You ask an AI tool for a list of books, and one of them doesn’t exist. The author is real and has written other books. What is the best next step?",
          options:[
            {t:"Look at the author’s real books, and choose one only if it fits", ok:true, why:"The author’s real books exist, and you can judge for yourself whether one fits."},
            {t:"Keep the title on the list, because the author probably plans to write it", why:"Nothing suggests that the author plans this book. The tool just put likely words together."},
            {t:"Ask the tool for the book’s ISBN, to be sure that it exists", why:"The tool can invent an ISBN as easily as it invented the title."},
            {t:"Keep the author’s name, and write “various books” after it", why:"“Various books” hides the problem, and readers can’t look anything up with it."}
          ]
        },
        {
          id:"t5u3-l3-x4",
          after:5,
          type:"spot",
          q:"Suppose a source says: *“In our survey of 95 shop owners, 52% said that sales were about the same after the street closed to cars. 30% said that sales went up.”* Tap the parts of the sample AI text that **the source doesn’t support**.",
          ask:"isn’t supported by the source",
          parts:[
            {t:"The survey asked 95 shop owners.", flag:false, why:"The source says that 95 shop owners were asked."},
            " ",
            {t:"Sales rose for 52% of them", flag:true, why:"In the source, 52% said that sales were about the same, not that they rose."},
            ", and ",
            {t:"30% reported higher sales.", flag:false, why:"The source also says that 30% had higher sales."},
            " ",
            {
              t:"Closing the street therefore brought new customers to the area.",
              flag:true,
              why:"The survey asked about sales, not about new customers. It also doesn’t show what caused the change."
            }
          ]
        },
        {
          id:"t5u3-l3-x5",
          after:7,
          type:"mcq",
          q:"Your report says, “Most residents want longer library hours,” with a source. You open it: 48% wanted longer hours, 35% didn’t, and 17% weren’t sure. What should you do?",
          options:[
            {t:"Keep “most,” because more people wanted it than didn’t", why:"“Most” means more than half. 48% is the largest group, but it’s less than half."},
            {t:"Search for another survey in which more than half said yes", why:"You’d be looking for support for an answer that you’ve already chosen."},
            {
              t:"Write “48% of the residents asked wanted longer hours”",
              ok:true,
              why:"The source is good, but it says something weaker than your sentence. Now your claim matches it."
            },
            {t:"Remove the source, and keep the sentence as a general opinion", why:"You know that the claim is wrong, and without the source, readers can’t check it."}
          ]
        },
        {
          id:"t5u3-l3-x6",
          after:2,
          type:"explain",
          q:"Your friend says, “This AI tool shows links, so I don’t need to check its sources.” Explain what a working link proves and what it doesn’t.",
          model:"A working link proves that the page exists. It doesn’t prove that the page says what the answer says. The tool may have mixed up two pages, left out a limit or turned “people said they would” into “people did.” The page itself may also be wrong. So open the link, find the sentence behind the claim, and compare the two. That is quick, and it catches most of these mistakes.",
          points:["Says a link shows only that the page exists", "Gives one way the answer can differ from the page", "Says to open it and find the sentence"],
          size:"3–4 sentences"
        }
      ],
      apply:{
        intro:"You can use any text that names sources: a news article, a leaflet, a school handout or an AI answer.",
        tasks:[
          {
            t:"Check two sources with four questions",
            how:[
              "Choose two sources that the text names: a book, a report, a study or a link.",
              "For each one, answer the four questions. If it doesn’t exist, stop there.",
              "Write your decision: keep, repair or cut."
            ],
            write:"Source 1… exists? details? says this? right one? decision… Source 2…"
          },
          {
            t:"Trace one quote back to its source",
            how:[
              "Choose a famous quote that you like.",
              "Search for a few of its words in quotation marks. Look for the book, speech or letter it came from, not a page of quotes.",
              "Write what you found, even if you found nothing."
            ],
            write:"The quote… first place I can find it… who said it… how sure I am…"
          }
        ],
        proof:"Two sources checked with the four questions, and one quote traced as far back as you could."
      },
      read:[{book:"wlsf", where:"Part III, Chapter 7 “Go Upstream to Find the Source”", note:"How to move from a copy to the original."}],
      sources:[
        {
          t:"Associated Press (May 2025), Fictional fiction: A newspaper’s summer book list recommends nonexistent books (at the Free Speech Center, Middle Tennessee State University)",
          url:"https://firstamendment.mtsu.edu/post/fictional-fiction-newspapers-summer-book-list-recommends-nonexistent-books-blame-ai/"
        },
        {
          t:"NPR (May 20, 2025), How an AI-generated summer reading list got published in major newspapers",
          url:"https://www.npr.org/2025/05/20/nx-s1-5405022/fake-summer-reading-list-ai"
        },
        {
          t:"Fortune (October 7, 2025), report on Deloitte’s refund to the Australian government",
          url:"https://fortune.com/2025/10/07/deloitte-ai-australia-government-report-hallucinations-technology-290000-refund/"
        },
        {
          t:"Associated Press (October 7, 2025), Deloitte to partially refund Australian government for report with apparent AI-generated errors (at CTV News)",
          url:"https://www.ctvnews.ca/business/article/deloitte-to-partially-refund-australian-government-for-report-with-apparent-ai-generated-errors/"
        },
        {
          t:"High Court of England and Wales, Divisional Court (June 6, 2025), Ayinde v London Borough of Haringey and Al-Haroun v Qatar National Bank [2025] EWHC 1383 (Admin)",
          url:"https://www.judiciary.uk/judgments/ayinde-v-london-borough-of-haringey-and-al-haroun-v-qatar-national-bank/"
        }
      ]
    },
    {
      id:"t5u3-l4",
      title:"What got lost: missing context and bias",
      minutes:60,
      goals:[
        "Compare a summary with its original and find what was dropped",
        "Spot when “some people, once” has become “everyone, always”",
        "Notice whose voice is missing from a summary",
        "Put the important limits back in one short sentence"
      ],
      hook:{
        q:"Researchers asked AI tools to summarize scientific papers. Some of the requests told the tools to stay accurate and avoid mistakes. What happened to those summaries, compared with a simple request?",
        options:["They had more claims that were too broad", "There was no difference", "They had fewer claims that were too broad"],
        answer:0,
        reveal:"**More.** In that study, asking for accuracy was linked with about twice the odds of a claim that was too broad. The researchers don’t know why. For us, the lesson is practical: asking for accuracy in your request isn’t enough. You have to compare the summary with the original."
      },
      learn:[
        {
          h:"When “it did” becomes “it does”",
          body:[
            {lead:"In 2025, two researchers published a study about a small change with large effects."},
            "Uwe Peters, at Utrecht University, and Benjamin Chin-Yee, at Western University and the University of Cambridge, collected 4,900 summaries of scientific papers. Ten AI models had written them. Then they compared each summary with the paper.",
            "They were not looking for invented facts. They looked for claims that had grown. A paper might say that a treatment *helped* the patients in one study. The summary said that it *helps* patients. Only the end of one word changes, and a result about some people becomes a rule about everybody.",
            "Many of the summaries did this. In one part of the study, AI summaries were compared with summaries that experts had written of the same medical papers. The odds of a claim that was too broad were almost five times as high in the AI summaries. The experts’ summaries were about as careful as the papers.",
            "The study has limits, and we should keep them. Most of the papers were about medicine. The models were tested in 2024 and early 2025. Results differed a lot between models, and some did about as well as the original texts."
          ]
        },
        {
          h:"Five things that get lost",
          body:[
            "A summary has to leave things out. That is its job. The trouble starts when it drops a detail that changes what you would do. Check these five first. (Unit 5 has a full lesson on the exceptions: {{ai-summaries-exceptions}}.)",
            {
              table:[
                ["Lost detail", "Original", "Summary"],
                ["**Who**", "“adults over 60 at two clinics”", "“patients”"],
                ["**How sure**", "“may help,” “we don’t know if”", "“helps”"],
                ["**When and where**", "“during the three months of the trial”", "(nothing)"],
                ["**The exception**", "“except on public holidays”", "(nothing)"],
                ["**Who said it**", "“the company says”", "(stated as a fact)"]
              ]
            },
            "This is **[[lost-nuance|lost nuance]]**: each sentence may be close to true, but the limits are gone.",
            {
              fig:"<svg viewBox=\"0 0 340 262\"><rect class=\"d-lup\" x=\"10\" y=\"8\" width=\"320\" height=\"50\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"29\" text-anchor=\"middle\">In our trial, calls helped some</text><text x=\"170\" y=\"47\" text-anchor=\"middle\">patients over 60 at two clinics.</text><text class=\"s\" x=\"170\" y=\"78\" text-anchor=\"middle\">“in our trial” is dropped</text><rect class=\"d-gold\" x=\"30\" y=\"88\" width=\"280\" height=\"34\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"110\" text-anchor=\"middle\">Calls help some patients over 60.</text><text class=\"s\" x=\"170\" y=\"142\" text-anchor=\"middle\">“some” and “over 60” are dropped</text><rect class=\"d-gold\" x=\"60\" y=\"152\" width=\"220\" height=\"34\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"174\" text-anchor=\"middle\">Calls help patients.</text><text class=\"s\" x=\"170\" y=\"206\" text-anchor=\"middle\">a result becomes advice</text><rect class=\"d-rose\" x=\"60\" y=\"216\" width=\"220\" height=\"38\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"240\" text-anchor=\"middle\">Call every patient.</text></svg>",
              alt:"A sentence gets shorter in four steps. First: In our trial, calls helped some patients over 60 at two clinics. Second: Calls help some patients over 60. Third: Calls help patients. Fourth: Call every patient. At each step a limit is dropped, until a result has become advice.",
              cap:"Each step looks small. Together they turn one result into an order for everyone."
            }
          ]
        },
        {
          h:"Example: a study for a clinic",
          body:[
            "**Practice case:** you work at the front desk of a small clinic. A doctor forwards a short study and asks you for two lines for the staff meeting.",
            {
              ex:"We followed 86 adults aged 60 to 75 at two city clinics for three months. Those who received a phone call the day before missed 8% of their appointments. Those who received no call missed 15%. We do not know whether the effect lasts longer, or whether text messages would work as well.",
              label:"Practice text: the original"
            },
            {
              ex:"Phone reminders cut missed appointments by almost half. Clinics should call every patient the day before a visit. Text messages are a good low-cost alternative.",
              label:"Sample AI answer (written for this lesson)"
            },
            "Put the two texts next to each other, and go through the summary one sentence at a time.",
            {
              table:[
                ["Summary", "What was lost"],
                ["“cut missed appointments by almost half”", "True for this group (15% to 8%). *Who* and *when* are gone."],
                ["“Clinics should call every patient”", "The study gives a result. It gives no advice, and it had no younger patients."],
                ["“Text messages are a good alternative”", "The study says that nobody knows this yet."]
              ]
            },
            {
              ex:"In one three-month study of 86 patients aged 60 to 75, those who got a phone call the day before missed 8% of appointments, and the others missed 15%. The study didn’t test text messages or younger patients.",
              label:"Two lines for the meeting"
            },
            "This version is a little longer. It also saves the clinic from planning text messages because of a study that never tested them."
          ]
        },
        {
          h:"Your turn 1: put the limits back",
          body:[
            {h:"Your turn 1"},
            "Imagine a test of a new chain oil for bicycles. Compare the test with the summary.",
            {
              ex:"We tested the oil on 12 bicycles ridden in dry weather for six weeks. On 9 of them, the chain showed less wear than with our old oil. The maker supplied the oil for free. We have not yet tested it in rain.",
              label:"Practice text: the original"
            },
            {ex:"Tests show that this oil reduces chain wear on bicycles.", label:"Sample AI answer (written for this lesson)"},
            "Use the five lost details. Which are missing? Then rewrite the summary in one or two sentences, so that a customer in a rainy city isn’t misled. A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              list:[
                "**Who:** 12 bicycles, and it worked on 9 of them.",
                "**When and where:** six weeks, dry weather.",
                "**How sure:** rain was not tested.",
                "**Who said it:** the maker gave the oil for free. That doesn’t make the test wrong, but a reader would want to know."
              ]
            },
            {
              ex:"In a six-week test on 12 bicycles in dry weather, 9 chains showed less wear with this oil. It hasn’t been tested in rain, and the maker supplied it for free.",
              label:"A model"
            },
            "You don’t have to keep every detail. Ask which ones would change the reader’s decision. For a customer who rides in the rain, the last sentence of the original matters most."
          ]
        },
        {
          h:"Whose voice is missing?",
          body:[
            "A summary can keep every number and still be unfair. Many voices saying the same thing are easy to summarize. One voice saying something different is easy to lose.",
            "Imagine a library that asked visitors about opening on Sundays. Forty people wrote comments, and the library manager asked an assistant for a summary.",
            {
              ex:"Visitors are excited about Sunday opening and praised the friendly staff. A few people mentioned practical details.",
              label:"Sample AI answer (written for this lesson)"
            },
            "What were the “practical details”? The comments themselves say:",
            {
              list:[
                "Two wheelchair users wrote that the only door open on Sundays has steps.",
                "Three people wrote that no bus runs on Sunday in their area.",
                "One staff member asked who had agreed to work on Sundays."
              ]
            },
            "Six of the forty comments, and they are the ones that need a decision. Popular opinions are pleasant to read. The rare ones often tell you what will go wrong.",
            "AI tools also learn from text that shows some groups, languages and places more than others. So a “normal” family, name or holiday in an answer may be normal for only some of your readers. Data Literacy explains this as [[algorithmic-bias|algorithmic bias]]. In a summary, two questions help: **who is affected and not mentioned?** And **who is described, but never quoted?**",
            {h:"Your turn 2"},
            "Write a fairer summary of the library comments in two or three sentences. Keep the good news, and name the problems."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"Most of the 40 comments welcomed Sunday opening. Two wheelchair users pointed out that the Sunday entrance has steps, and three people have no Sunday bus. One staff member asked who will work on those days.",
              label:"A model"
            },
            "Compare: the first summary would have ended the discussion. This one starts it.",
            {h:"How to compare without reading everything twice"},
            {
              ol:[
                "Search the original for the small words that carry limits: *but, except, only, unless, may, some, until, not*.",
                "For each one, ask if the limit is still in the summary.",
                "Look at the last lines of the original. Limits are often there.",
                "Ask who is missing."
              ]
            },
            "If you can’t open the original, you can’t do this check. Then don’t pass the summary on as if you had read the text."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            "News is one place to be careful. In 2025, journalists from 22 public broadcasters in 18 countries checked more than 3,000 answers about the news from four AI assistants. The European Broadcasting Union published the results, and the BBC led the work.",
            {
              table:[
                ["What the journalists found", "Share of answers"],
                ["At least one serious problem", "45%"],
                ["Serious problems with sources", "31%"],
                ["Major problems with accuracy", "20%"]
              ]
            },
            "The four tools did not do equally well. The study asked about news only, so it doesn’t tell us how they do other jobs. You will meet the same problem in other places:",
            {
              list:[
                "**Summaries of long email threads,** where one person’s “no” disappears.",
                "**Review summaries in online shops.** “Customers love it” may hide ten broken zippers.",
                "**Meeting summaries,** which often keep the decision and lose the condition."
              ]
            },
            {h:"Common mistakes"},
            {
              table:[
                ["Mistake", "Better"],
                ["“Nothing in the summary is false, so it’s fine.”", "Ask what is missing, too."],
                ["Telling the tool to “be accurate” and trusting the result", "Compare it with the original."],
                ["Adding every detail back", "Keep the ones that change a decision."],
                ["Reading only what most people said", "Read the few who disagree."]
              ]
            },
            {h:"Key terms"},
            {terms:["lost-nuance", "overgeneralization-ai", "algorithmic-bias", "hedging"]}
          ]
        }
      ],
      try:[
        {
          id:"t5u3-l4-x1",
          after:1,
          type:"match",
          q:"Match each change with the detail that was lost.",
          pairs:[
            ["“students in one school” → “teenagers”", "Who", "The result was about students in one school. Now it sounds like a result about all teenagers."],
            ["“may reduce costs” → “reduces costs”", "How sure", "“May” showed that nobody was sure. Without it, the claim sounds certain."],
            ["“free, except on Mondays” → “free”", "The exception", "Someone who reads only “free” may come on a Monday and have to pay."],
            ["“the seller says it is waterproof” → “it is waterproof”", "Who said it", "Only the seller says that it’s waterproof, but the new version states it as a fact."],
            ["“in the summer of 2024” → (nothing)", "When and where", "Without the time, readers will think that the statement is always true."]
          ]
        },
        {
          id:"t5u3-l4-x2",
          after:0,
          type:"mcq",
          q:"Suppose a study says: “In our test, the app helped 30 nurses at one hospital finish their notes faster.” Which summary keeps the limits?",
          options:[
            {t:"“The app saved time for 30 nurses in a test at one hospital.”", ok:true, why:"The summary still says who was tested and where, and “saved” shows that it’s about one past test."},
            {t:"“The app helps nurses finish their notes faster.”", why:"The present tense and the general word “nurses” turn one test into a rule for everyone."},
            {t:"“Hospitals should give this app to their nurses.”", why:"The study reported a result, but it didn’t advise hospitals to do anything."},
            {t:"“The app has now been proven to save time for nurses in hospitals.”", why:"One test with 30 people at one hospital can’t prove something about nurses in hospitals everywhere."}
          ]
        },
        {
          id:"t5u3-l4-x3",
          after:2,
          type:"spot",
          q:"The original says: *“The pool is free for children under 6, except on Sundays. We hope to reopen the sauna in May, if the repairs are finished.”* Tap the parts of the sample AI summary that **lost a limit**.",
          ask:"lost an important limit",
          parts:[
            "Pool news: ",
            {t:"children under 6 swim for free", flag:true, why:"The words “except on Sundays” are missing. A family will find out about them at the ticket desk."},
            ", and ",
            {t:"the sauna will reopen in May", flag:true, why:"The words “we hope” and “if the repairs are finished” are missing, so a hope sounds like a promise."},
            ". ",
            {t:"The sauna is being repaired", flag:false, why:"The original mentions the repairs, so this is right."},
            ", so ",
            {t:"it is closed at the moment", flag:false, why:"The original says “reopen,” so the sauna must be closed now."},
            "."
          ]
        },
        {
          id:"t5u3-l4-x4",
          after:5,
          type:"sort",
          q:"A food bank manager summarizes 50 comments from volunteers. Which details should stay in a short summary?",
          buckets:["Keep it", "It can go"],
          items:[
            {t:"Four drivers say the van’s brakes feel weak.", b:0, why:"Only four people mention the brakes, but somebody could get hurt."},
            {t:"Many people like the new coffee.", b:1, why:"It’s nice to know, but the manager won’t decide anything differently because of the coffee."},
            {t:"One volunteer can’t enter the storage room with her wheelchair.", b:0, why:"Only one person says this, but she can’t get into the room, and others may not notice the problem."},
            {t:"Three people wrote “great team!”", b:1, why:"The manager can thank these three people, but a short summary doesn’t need their comment."},
            {t:"Most people can’t work on December 24.", b:0, why:"The manager has to change the schedule if most people can’t come that day."},
            {t:"Someone prefers a blue logo.", b:1, why:"One person’s favorite color has no effect on the food bank’s work."}
          ]
        },
        {
          id:"t5u3-l4-x5",
          after:7,
          type:"mcq",
          q:"An online shop shows an AI summary of 200 reviews: “Customers love this child’s car seat.” What should a parent look for first?",
          options:[
            {t:"The number of reviews, since 200 is enough to be sure", why:"Even among 200 reviews, there could be five about a broken belt."},
            {t:"A second AI summary, to see if the two agree", why:"Both summaries may leave out the same rare reports."},
            {
              t:"Reviews with one or two stars, especially about safety",
              ok:true,
              why:"A few bad reports about safety matter most here, and a summary of what “customers love” can hide them."
            },
            {t:"The longest positive review, because it has the most detail", why:"A long positive review may be useful, but it won’t show what went wrong for others."}
          ]
        },
        {
          id:"t5u3-l4-x6",
          after:1,
          type:"explain",
          q:"A coworker says, “I checked the summary, and every sentence in it is true.” Explain why that check isn’t enough. Use a small example of your own.",
          model:"A summary can be true in every sentence and still mislead, because of what it leaves out. For example, a museum’s page says, “Free entry on Fridays, except in August.” A summary that says “Free entry on Fridays” isn’t a lie, but a family who comes in August will have to pay. So I also need to go back to the original, look for words such as “except,” “only” and “may,” and ask if the reader would do something different.",
          points:["Says that true sentences can still mislead", "Gives an example with a lost limit", "Says to compare with the original"],
          size:"3–5 sentences"
        }
      ],
      apply:{
        intro:"Any text with a summary will do: a news story and its headline, a study and a news report, or a product page and its reviews.",
        tasks:[
          {
            t:"Compare a headline with its story",
            how:[
              "Choose a news story about a study, a new rule or a survey.",
              "Write down the headline. Then read the story and look for the five lost details.",
              "Rewrite the headline so that it keeps the most important limit."
            ],
            write:"Headline… lost: who / how sure / when and where / exception / who said it… my headline…"
          },
          {
            t:"Find the missing voice",
            how:[
              "Read a story or a summary about a decision that affects a group of people.",
              "Write who is quoted and who is only described.",
              "Write one question you would ask the missing person."
            ],
            write:"Quoted… only described… my question…"
          }
        ],
        proof:"A headline rewritten with its most important limit, and one missing voice with a question."
      },
      read:[{book:"bcs", where:"Chapter 6, section 6.4 “Paraphrase and Summary versus Plagiarism”", note:"See the second half: why a summary always loses something, and how to keep the context."}, 
        {
          book:"nistgai",
          where:"Section 2.6 “Harmful Bias and Homogenization”",
          note:"A short official description of how AI output can favor some groups and views."
        }
      ],
      sources:[
        {
          t:"Peters, U. and Chin-Yee, B. (2025), Generalization bias in large language model summarization of scientific research, Royal Society Open Science (authors’ version)",
          url:"https://arxiv.org/abs/2504.00025v1"
        },
        {
          t:"Utrecht University (2025), Most leading chatbots routinely exaggerate science findings",
          url:"https://www.uu.nl/en/news/most-leading-chatbots-routinely-exaggerate-science-findings"
        },
        {
          t:"European Broadcasting Union (October 22, 2025), AI’s systemic distortion of news is consistent across languages and territories",
          url:"https://www.ebu.ch/news/2025/10/ai-s-systemic-distortion-of-news-is-consistent-across-languages-and-territories-international-study-by-public-service-broadcaste"
        },
        {
          t:"European Broadcasting Union and BBC (2025), News Integrity in AI Assistants (report)",
          url:"https://www.ebu.ch/research/open/report/news-integrity-in-ai-assistants"
        }
      ]
    },
    {
      id:"t5u3-l5",
      title:"The three-minute check",
      minutes:60,
      goals:[
        "Explain why careful, experienced people miss mistakes when a tool suggests an answer",
        "Do a three-step check on a short AI draft",
        "Decide when three minutes is enough and when it isn’t",
        "Keep a simple record of what your checks find"
      ],
      hook:{
        q:"In a study published in 2023, radiologists read breast X-rays with suggestions from what they were told was an AI system. Some suggestions were wrong. The most experienced doctors had worked for more than 15 years on average. How did they do on the X-rays with wrong suggestions?",
        options:["They were hardly affected", "They got fewer than half of them right", "They refused to use the system"],
        answer:1,
        reveal:"**They got 45.5% right,** compared with 82% when the suggestion was right. Doctors with little experience fell from almost 80% to under 20%. Experience helped, but it wasn’t enough. A check has to be a habit, not a feeling."
      },
      learn:[
        {
          h:"The expert and the wrong suggestion",
          body:[
            {lead:"In 2023, the journal *Radiology* published an experiment with 27 radiologists, doctors who read medical images."},
            "Each of them looked at 50 mammograms, which are X-rays of the breast. For each image they had to choose a category that says how worrying it is. Next to it they saw a suggestion. They were told that it came from an AI system.",
            "The first ten suggestions were right, so the system looked reliable. After that, 12 of the 40 suggestions were wrong on purpose.",
            {
              table:[
                ["Group", "Right answers with a good suggestion", "Right answers with a wrong suggestion"],
                ["Little experience", "almost 80%", "under 20%"],
                ["Most experience", "82%", "45.5%"]
              ]
            },
            "These were trained doctors, doing the job they were trained for. Many still moved toward the answer on the screen. The experiment was small: only five doctors were in the most experienced group. It also wasn’t a normal working day. But similar results are common enough to have a name."
          ]
        },
        {
          h:"Automation bias",
          body:[
            "**[[automation-bias|Automation bias]]** is our habit of giving too much weight to a computer’s suggestion. It shows up in two ways.",
            {list:["**We accept something wrong,** because the tool said it.", "**We miss something important,** because the tool didn’t mention it."]},
            "In 2012, a review in a medical informatics journal put together 74 earlier studies, from health care, flying and other fields. In four of the health studies, wrong advice from a system made a wrong decision about 26% more likely than no advice. Hard tasks, a heavy workload and little time made the habit stronger. The problem is hard to see because a good tool is usually right. After a while, checking feels like a waste of time.",
            "“Be careful” is hard to follow, because it doesn’t say what to do. A short, fixed routine is easier. It doesn’t depend on how you feel at 4:45 on a Friday."
          ]
        },
        {
          h:"The routine",
          body:[
            "Set a timer if you like. The time matters less than the order.",
            {
              fig:"<svg viewBox=\"0 0 340 358\"><defs><marker id=\"t5u3e1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"16\" y=\"6\" width=\"308\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"29\" text-anchor=\"middle\">Before you read: your own answer</text><text class=\"s\" x=\"170\" y=\"47\" text-anchor=\"middle\">One line: what do I expect to see?</text><rect class=\"d-gold\" x=\"16\" y=\"78\" width=\"308\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"101\" text-anchor=\"middle\">Minute 1: Match</text><text class=\"s\" x=\"170\" y=\"119\" text-anchor=\"middle\">Compare it with what you asked for and gave</text><rect class=\"d-gold\" x=\"16\" y=\"150\" width=\"308\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"173\" text-anchor=\"middle\">Minute 2: Mark and trace</text><text class=\"s\" x=\"170\" y=\"191\" text-anchor=\"middle\">Check the three riskiest claims at the source</text><rect class=\"d-gold\" x=\"16\" y=\"222\" width=\"308\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"245\" text-anchor=\"middle\">Minute 3: Read as the reader</text><text class=\"s\" x=\"170\" y=\"263\" text-anchor=\"middle\">What is missing? What could hurt someone?</text><rect class=\"d-sage\" x=\"16\" y=\"294\" width=\"308\" height=\"56\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"317\" text-anchor=\"middle\">Send it, fix it, or stop</text><text class=\"s\" x=\"170\" y=\"335\" text-anchor=\"middle\">Stop if you can’t check a risky claim</text><path class=\"d-ink\" d=\"M170 62 V76\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3e1)\"/><path class=\"d-ink\" d=\"M170 134 V148\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3e1)\"/><path class=\"d-ink\" d=\"M170 206 V220\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3e1)\"/><path class=\"d-ink\" d=\"M170 278 V292\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3e1)\"/></svg>",
              alt:"Five steps from top to bottom. Before you read, write one line: what do I expect to see? Minute one, match: compare it with what you asked for and gave. Minute two, mark and trace: check the three riskiest claims at the source. Minute three, read as the reader: what is missing, and what could hurt someone? Then send it, fix it or stop. Stop if you can’t check a risky claim.",
              cap:"The first box takes a few seconds. It gives you something to compare with the screen."
            },
            {
              table:[
                ["Step", "What you look for", "Lesson"],
                ["Before", "Your own answer, before the tool’s answer can influence you", "This one"],
                ["Match", "Facts and promises that you never gave", "1"],
                ["Mark and trace", "Numbers, dates, names, sources", "2 and 3"],
                ["Read as the reader", "Lost limits, missing people, a wrong tone", "4"]
              ]
            },
            "“Riskiest” means the claims that would cost the most if they were wrong. A price is riskier than an adjective. Someone’s name is riskier than a comma."
          ]
        },
        {
          h:"Your turn 1: a city council’s report",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** a library needs a short item for its noticeboard about a city council’s report. First, read the original once. Then use the routine on the summary. It has **four mistakes**.",
            {
              ex:"The Transport Committee proposes closing the main shopping street to cars on Saturdays, from April 3 to September 25, 2027, as a trial. Buses, and residents with a permit, may still use the street. The trial would cost $48,000, of which a state grant would pay $30,000. In a survey of 412 residents, 58% supported the trial, 27% opposed it and 15% were not sure. Shop owners on the street were divided. The council will vote on January 12, 2027.",
              label:"Practice text: a city council’s report"
            },
            {
              ex:"Good news for walkers! The council has approved the closing of the main shopping street to cars on Saturdays from April 3 to September 25, 2027. Buses and residents with a permit can still use the street. The trial will cost the city $48,000. In a survey of 412 residents, 58% supported the idea, and shop owners on the street are in favor too. The council meets on January 21, 2027.",
              label:"Sample AI answer (written for this lesson)"
            },
            "Write down the four mistakes and the correct information. A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["In the summary", "In the report", "Kind of mistake"],
                ["“has approved”", "The committee *proposes* it. The vote comes later.", "A plan became a fact"],
                ["“will cost the city $48,000”", "A state grant would pay $30,000, so the city’s part is $18,000.", "A right number with a wrong meaning"],
                ["“shop owners … are in favor too”", "They were divided.", "A missing voice"],
                ["“January 21”", "January 12", "Two digits changed places"]
              ]
            },
            "The street, the dates of the trial, the 58% and the permit rule are all correct. (The summary also leaves out the 27% who opposed the trial. That isn’t false, but a fair notice would include them.) That is normal. Mistakes are easier to miss when they stand between true sentences.",
            "The first one is the most serious. A resident who reads “has approved” won’t go to the meeting on January 12. For that reader, the summary takes away a chance to speak."
          ]
        },
        {
          h:"How much checking is enough?",
          body:[
            "Three minutes is right for many everyday texts, but not for all of them. Ask two questions: what happens if it’s wrong, and can I undo it?",
            {
              table:[
                ["The text", "Enough checking"],
                ["Ideas for a party theme", "Read it. No check needed."],
                ["A notice, a reply, a short summary", "The three-minute check"],
                ["A contract, a funding report, a price list", "A full check, line by line, and a second person"],
                ["Medicine, legal deadlines, someone’s job", "AI output isn’t the source. Go to a qualified person (Lesson 6)."]
              ]
            },
            "Long texts need more time, or less text. If you have a 12-page AI report and three minutes, you can’t check it. Ask for one page, or send only the part you checked.",
            {h:"Your turn 2"},
            "Choose the right level for each: **(a)** ten name ideas for a football team; **(b)** an email that tells 90 families about a new pick-up time; **(c)** a table of prices that will be printed for a year.",
            {
              ex:"(a) Just read it: nobody is hurt by a bad idea. Someone should search the winning name before printing shirts.\n(b) The three-minute check. The time is the riskiest claim, so check it first.\n(c) A full check with a second person. A printed mistake stays for a year.",
              label:"Check Your turn 2: a model"
            }
          ]
        },
        {
          h:"Keep a small record",
          body:[
            "If you use a tool every week for the same job, write down what your checks find. This is a small **[[ai-audit|audit]]**: a regular look at the tool’s mistakes, so you can see a pattern.",
            {
              ex:"March 4, parents’ email: invented a refund rule\nMarch 11, parents’ email: fine\nMarch 18, schedule notice: wrong weekday\nMarch 25, schedule notice: wrong weekday\nPattern: check weekdays first. Put the full dates in the request.",
              label:"Example: a school office’s record for one month"
            },
            "Four lines are enough to show the office where to look, and what to change in the request. A record also helps on the day when someone asks, “Can we trust this for the exam schedule?” You can answer with facts."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**Maps and routes.** Drivers follow the arrow into a closed road because the screen says so.",
                "**Spelling and grammar suggestions.** One tap accepts a change of meaning.",
                "**“Suggested answer” buttons** in customer service software.",
                "**Decisions about people,** such as job applications sorted by a score. Unit 6 looks at these ({{ai-decisions-about-people}}).",
                "**Automatic flags** at work, such as a message that an invoice “looks fine.” Nobody looks at the ones without a flag."
              ]
            },
            {h:"Common mistakes"},
            {
              table:[
                ["Mistake", "Better"],
                ["“I know this subject well, so I’ll notice.”", "With a wrong suggestion, even the most experienced doctors missed more than half. Use the routine."],
                ["Reading the draft first, then deciding what you think", "Write your own line first."],
                ["Checking everything a little", "Check the three riskiest claims properly."],
                ["Asking a second AI tool to do the whole check", "It may point to a place to look. The source decides."]
              ]
            },
            {h:"Key terms"},
            {terms:["automation-bias", "ai-audit", "checkable-claim", "lost-nuance"]}
          ]
        }
      ],
      try:[
        {
          id:"t5u3-l5-x1",
          after:1,
          type:"sort",
          q:"Automation bias shows up in two ways. Which one is each example?",
          buckets:["Accepted something wrong", "Missed something important"],
          items:[
            {t:"A driver follows the map into a street that is closed for repairs.", b:0, why:"The screen gave a wrong route, and the driver accepted it."},
            {t:"The software marks no problems in an invoice, so nobody sees that it was paid twice.", b:1, why:"The software gave no warning, so nobody looked at the invoice again."},
            {t:"An editor changes a correct name because the spell-checker suggests another one.", b:0, why:"The name was right, but the editor accepted the spell-checker’s wrong suggestion."},
            {t:"The AI summary doesn’t mention a deadline, and the team misses it.", b:1, why:"The summary left out the deadline, and the team didn’t look any further."},
            {
              t:"A clerk types in the category that the system suggests, although the letter says something else.",
              b:0,
              why:"The clerk had the right information in the letter but followed the screen."
            }
          ]
        },
        {
          id:"t5u3-l5-x2",
          after:2,
          type:"order",
          q:"Put the parts of the check in order.",
          items:[
            {t:"Write one line about what you expect", why:"Do this first, because it’s harder to know what you expected once you’ve read the draft."},
            {t:"Compare the draft with what you asked for and gave", why:"If you compare the two, you’ll quickly find invented facts and promises."},
            {t:"Trace the three riskiest claims to their source", why:"By now you’ve seen the whole draft, so you know which claims matter most."},
            {t:"Read it once as the person who will receive it", why:"Reading as the other person helps you notice what’s missing or unkind."},
            {t:"Send it, fix it or stop", why:"After the other steps, you can decide from what you found, not from a feeling."}
          ]
        },
        {
          id:"t5u3-l5-x3",
          after:2,
          type:"spot",
          q:"The facts: *“The swimming pool closes for cleaning from Monday, March 15, to Friday, March 19. The gym stays open. Members with a yearly card get one extra week.”* Tap the **mistakes** in the sample AI notice.",
          ask:"is a mistake",
          parts:[
            {t:"The pool will be closed from March 15 to March 19", flag:false, why:"The dates are the same as in the facts."},
            " ",
            {t:"for cleaning", flag:false, why:"The facts also say that the pool closes for cleaning."},
            ". ",
            {t:"The gym will also be closed", flag:true, why:"The facts say that the gym stays open."},
            ". ",
            {t:"All members will receive one extra week", flag:true, why:"Only members with a yearly card get the extra week, but the notice promises it to all members."},
            ". ",
            {t:"The pool opens again on Friday, March 19", flag:true, why:"The pool is still closed on Friday, March 19. The facts don’t say which day it opens again."},
            "."
          ]
        },
        {
          id:"t5u3-l5-x4",
          after:2,
          type:"mcq",
          q:"You have three minutes to check an AI reply to a customer. Which three claims should you trace first?",
          options:[
            {t:"The price, the delivery date and the return rule", ok:true, why:"If one of these is wrong, the customer could lose money or time."},
            {t:"The greeting, the closing line and the length of the email", why:"These three change the tone of the email, but a mistake in them won’t cost the customer money."},
            {t:"The first three sentences, whatever they contain", why:"A risky claim can be anywhere in the text, not only at the start."},
            {t:"The three claims that sound least likely to be true", why:"Wrong claims often sound likely. Choose the claims where a mistake would cost the most."}
          ]
        },
        {
          id:"t5u3-l5-x5",
          after:5,
          type:"mcq",
          q:"Your manager sends you a 15-page AI report and says, “Please check it before the meeting in five minutes.” What is the most useful answer?",
          options:[
            {t:"“Done, it looks good,” after reading the headings quickly", why:"People at the meeting will rely on a check that you didn’t really do."},
            {t:"“I’ll ask another AI tool to check all of it for us”", why:"Another tool may find some problems, but it won’t compare the report with its sources."},
            {
              t:"“I can check the three figures on page 1. I can’t confirm the rest by then.”",
              ok:true,
              why:"Your manager knows what you checked, and nobody will think that you checked the whole report."
            },
            {
              t:"“No, because a report from an AI tool can never be used in a serious meeting”",
              why:"You can use an AI report in a serious meeting after a real check, or with a clear note about what is unconfirmed."
            }
          ]
        },
        {
          id:"t5u3-l5-x6",
          after:2,
          type:"explain",
          q:"Why does the routine start with writing down **your own** answer, before you read the tool’s draft? Use the radiologists in your answer.",
          model:"After you see a suggestion, it pulls you toward it. The radiologists had the skill to read the X-rays, but with a wrong suggestion on the screen, even the most experienced ones got more than half of them wrong. If I write one line first, such as “the vote is on January 12, not decided yet,” I have something to compare with. When the draft says something else, I notice the difference and check it, and I don’t just agree with the screen.",
          points:["Says a suggestion influences what we think", "Uses the result of the study", "Says that your own line gives you something to compare"],
          size:"3–5 sentences"
        }
      ],
      apply:{
        intro:"Make the routine yours. A small card near your screen is enough.",
        tasks:[
          {
            t:"Write your own check card",
            how:[
              "Choose one kind of text that you write or receive often.",
              "Write the three riskiest claims for that kind of text, and where you would check each one.",
              "Add one line for the reader: who could be hurt by a mistake?"
            ],
            write:"My text… risky claim 1 and where I check it… claim 2… claim 3… the reader…"
          },
          {
            t:"Test it once",
            how:[
              "Use your card on any short text with facts in it: a notice, an email or a news item.",
              "Write your own line first.",
              "Record what you found, even if it was nothing."
            ],
            write:"What I expected… what I found… what I would change on my card…"
          }
        ],
        proof:"A check card with three risky claims and their sources, and one test of it."
      },
      read:[
        {book:"nistgai", where:"Section 2.7 “Human-AI Configuration”", note:"It describes automation bias as one of the risks of generative AI."},
        {
          book:"wlsf",
          where:"Part I, Chapter 3 “Building a Fact-Checking Habit by Checking Your Emotions”",
          note:"On why a habit works better than good intentions."
        }
      ],
      sources:[
        {
          t:"Radiological Society of North America (May 2, 2023), press release on Dratsch, T. and others, Automation Bias in Mammography, Radiology",
          url:"https://www.rsna.org/media/press/i/2432"
        },
        {
          t:"Dratsch, T. and others (2023), Automation Bias in Mammography: The Impact of Artificial Intelligence BI-RADS Suggestions on Reader Performance, Radiology (record at Vrije Universiteit Amsterdam)",
          url:"https://research.vu.nl/en/publications/automation-bias-in-mammography-the-impact-of-artificial-intellige/"
        },
        {
          t:"Goddard, K., Roudsari, A. and Wyatt, J. C. (2012), Automation bias: a systematic review of frequency, effect mediators, and mitigators, Journal of the American Medical Informatics Association 19(1): 121–127",
          url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3240751"
        }
      ]
    },
    {
      id:"t5u3-l6",
      title:"When a small mistake is a big problem: health, law and money",
      minutes:60,
      goals:[
        "Recognize a high-stakes question by three signs",
        "Use an AI tool to prepare for an expert, not to replace one",
        "Explain why a good answer in general can be wrong for you",
        "Find the right person or official page for a serious question"
      ],
      hook:{
        q:"In a study published in 2026, people in the UK read short stories about someone who feels ill. They had to say what might be wrong. Some could use an AI chatbot, and others used anything they liked, such as a web search. On its own, the chatbot software named a right condition in about 95% of cases. How did the people using it do?",
        options:["About as well as the software alone", "Better than the software alone", "Much worse: about one in three"],
        answer:2,
        reveal:"**About one in three,** at best. The people without the chatbot did better at this. The software had the medical facts. Much of the problem was in the conversation: people left out details, and the answers mixed good and bad ideas. A tool that does well in a test may still not help *you* with *your* question."
      },
      learn:[
        {
          h:"The man who replaced his salt",
          body:[
            {lead:"In August 2025, a medical journal described a 60-year-old man who came to a hospital and said that his neighbor was poisoning him."},
            "He had read that table salt is bad for your health. Table salt is sodium chloride. He wanted to remove the chloride from his diet, so he asked ChatGPT what could replace it. He told the doctors that bromide was one of the answers. He bought sodium bromide online and ate it in place of salt for about three months.",
            "Bromide is not a food. It built up in his body. He was very thirsty, but he was afraid of the water that the hospital gave him. Then he began to hallucinate: to see or hear things that weren’t there. The doctors found the cause and treated him. After about three weeks in the hospital, he was well enough to go home.",
            "The doctors were careful about what they didn’t know. They never saw his chat, so they couldn’t say exactly what he had asked, or what the tool had answered. When they asked an older version of the same tool a similar question, bromide was in the answer. The tool said that it depended on the context. It gave no clear health warning, and it didn’t ask *why* he wanted to know. A doctor would probably have asked. The company told reporters that its services don’t replace professional advice.",
            "For some cleaning jobs, bromide can probably replace chloride. So the answer had a true part. It answered a question about chemistry, and he had a question about dinner."
          ]
        },
        {
          h:"Three signs of a high-stakes question",
          body:[
            "This is **[[high-stakes-use|high-stakes use]]**: using AI where a small mistake can do serious harm. Health, law and money are the usual areas. The topic alone doesn’t decide it, though. “What is a mortgage?” is a safe question. Look for these three signs.",
            {
              table:[
                ["Sign", "Ask yourself", "Example"],
                ["**It’s hard to undo**", "Can I go back if it’s wrong?", "Taking a tablet, signing a contract, missing a deadline"],
                [
                  "**It depends on details about you**",
                  "Would the answer change for another person or country?",
                  "Your other medicines, your visa, your local tax rules"
                ],
                ["**You can’t check it yourself**", "Would I notice a mistake?", "A dose, a legal term, a clause in a foreign language"]
              ]
            },
            "One sign means: be careful, and check on an official page. Two or three mean: the tool may help you prepare, but the answer has to come from somewhere else.",
            {
              fig:"<svg viewBox=\"0 0 340 243\"><defs><marker id=\"t5u3f1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"6\" y=\"6\" width=\"150\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"81\" y=\"29\" text-anchor=\"middle\">Is it urgent, or is</text><text class=\"s\" x=\"81\" y=\"46\" text-anchor=\"middle\">someone in danger?</text><path class=\"d-ink\" d=\"M156 33 H192\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3f1)\"/><text class=\"s\" x=\"173\" y=\"27\" text-anchor=\"middle\">yes</text><rect class=\"d-rose\" x=\"194\" y=\"6\" width=\"140\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"264\" y=\"29\" text-anchor=\"middle\">Call your local</text><text class=\"s\" x=\"264\" y=\"46\" text-anchor=\"middle\">emergency number</text><path class=\"d-ink\" d=\"M81 60 V84\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3f1)\"/><text class=\"s\" x=\"98\" y=\"77\" text-anchor=\"middle\">no</text><rect class=\"d-gold\" x=\"6\" y=\"86\" width=\"150\" height=\"71\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"81\" y=\"109\" text-anchor=\"middle\">Does it have two or</text><text class=\"s\" x=\"81\" y=\"126\" text-anchor=\"middle\">three of the signs</text><text class=\"s\" x=\"81\" y=\"143\" text-anchor=\"middle\">in the table above?</text><path class=\"d-ink\" d=\"M156 121.5 H192\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3f1)\"/><text class=\"s\" x=\"173\" y=\"115.5\" text-anchor=\"middle\">yes</text><rect class=\"d-lup\" x=\"194\" y=\"86\" width=\"140\" height=\"71\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"264\" y=\"109\" text-anchor=\"middle\">Ask a qualified</text><text class=\"s\" x=\"264\" y=\"126\" text-anchor=\"middle\">person. AI can help</text><text class=\"s\" x=\"264\" y=\"143\" text-anchor=\"middle\">with the questions.</text><path class=\"d-ink\" d=\"M81 157 V181\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t5u3f1)\"/><text class=\"s\" x=\"98\" y=\"174\" text-anchor=\"middle\">no</text><rect class=\"d-sage\" x=\"6\" y=\"183\" width=\"328\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"206\" text-anchor=\"middle\">Use AI to learn the words,</text><text class=\"s\" x=\"170\" y=\"223\" text-anchor=\"middle\">then check on an official page</text></svg>",
              alt:"Two questions. First, is it urgent, or is someone in danger? If yes, call your local emergency number. If no, does it have two or three of the signs in the table above? If yes, ask a qualified person; AI can help you write the questions. If no, use AI to learn the words, then check on an official page.",
              cap:"The first question comes before everything else. In an emergency, don’t type. Call."
            }
          ]
        },
        {
          h:"Why a good answer can be wrong for you",
          body:[
            "Return to the study in the opening question. Researchers led by a team at the University of Oxford gave 1,298 adults in the UK short stories about symptoms. The results appeared in *Nature Medicine* in February 2026.",
            {
              table:[
                ["Who answered", "Named a condition that fits"],
                ["The AI models alone, given the whole story", "94.9% of cases"],
                ["People using those models", "fewer than 34.5%"],
                ["People using their usual sources", "better than the people using the models"]
              ]
            },
            "When people had to choose what to *do*, such as resting at home or calling an ambulance, the chatbot groups did about as well as the others. The tools didn’t help.",
            "Why the gap? People often described only part of the problem. They didn’t know which detail was important, and the answers often mixed right and wrong ideas. In one pair of chats, two people described the same dangerous headache. Only one of them said that it had started suddenly. That person was told to get emergency care. The other was told to lie down in a dark room.",
            "The study has limits. The stories were written for the study, nobody was really ill, and the models were from 2024. But the main point is about conversations, not software versions: **an expert knows what to ask you.**"
          ]
        },
        {
          h:"What AI can do here",
          body:[
            "You don’t have to stay away from AI when something is serious. Use it before and after the expert.",
            {
              table:[
                ["Area", "Useful", "Leave to a person or an official page"],
                ["**Health**", "Explain a word such as *anemia*. List questions for a visit.", "Doses, stopping a medicine, “is this serious?”"],
                ["**Law**", "Explain *deposit* or *notice period*. Make a timeline of events.", "Deadlines, signing, what to say in court"],
                ["**Money**", "Explain *fixed rate*. List the costs to ask about.", "Tax rules for your case, loans, investments"]
              ]
            },
            {h:"Example: a clinic’s leaflet"},
            "Suppose a clinic wants a simple leaflet for patients who are going to have a small operation. The office manager asks an assistant for a first draft, and doesn’t include any patient’s details.",
            {
              ex:"Before your procedure: Do not eat for 6 hours. You may drink water. Stop taking blood-thinning tablets two days before. Bring a list of your medicines. Ask someone to take you home.",
              label:"Sample AI answer (written for this lesson)"
            },
            "Four of the lines sound sensible. One of them could seriously hurt someone. Blood-thinning tablets help to prevent strokes, and only the patient’s own doctor or nurse can say if and when to stop them. Even the sensible lines are not the office manager’s to approve: the right number of hours depends on the operation.",
            {
              ex:"**Do not stop any of your medicines unless your doctor or nurse tells you to.** If you take blood-thinning tablets, call us at least one week before.",
              label:"What the clinic’s nurse wrote"
            },
            "The office manager keeps the friendly layout from the draft. The nurse writes the medical lines and signs the final version. The tool saved time on the easy part, and a qualified person did the serious part."
          ]
        },
        {
          h:"Your turn 1: turn an answer into questions",
          body:[
            {h:"Your turn 1"},
            "Imagine that you run a repair shop, and you want to borrow money for a bigger workshop. You are about to type: *“Should I take this loan of $20,000 at 7% for five years?”* The tool doesn’t know your income, your country’s rules or the text of the contract.",
            "Write a better request, one that helps you prepare for a meeting with the bank. Then write three questions to take with you. A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ex:"I am going to meet a bank about a small business loan. In simple words, explain *fixed rate*, *early repayment fee* and *total cost of credit*. Then list the questions a small-business owner should ask before signing. Do not tell me which loan to choose.",
              label:"A model request"
            },
            {
              list:[
                "What is the total amount I will have paid at the end, with all the fees?",
                "What happens if I pay late, or if I want to pay it back early?",
                "Can the rate change? If it can, when and by how much?"
              ]
            },
            "The request asks for words and questions, which you can check with the bank. The decision stays with you, and with someone who can read the real contract. In many places, a small-business center or a consumer advice office will also look at a contract with you, often for free."
          ]
        },
        {
          h:"Your turn 2: where should it go?",
          body:[
            {h:"Your turn 2"},
            "For each question, choose: **(A)** AI is fine, then a quick check; **(B)** an official page or a qualified person; **(C)** call for help now.",
            {
              ol:[
                "What does “tenant” mean in my rental contract?",
                "My daughter swallowed some cleaning liquid. What do I do?",
                "How many days do I have to appeal this parking fine?",
                "Can I take this cold medicine with my blood pressure tablets?",
                "What documents do people usually bring to a first meeting with an accountant?"
              ]
            },
            "Decide before you look at the answers in the next part."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              table:[
                ["Question", "Choice", "Why"],
                ["1. *Tenant*", "A", "A common word. A dictionary will confirm it."],
                ["2. Cleaning liquid", "C", "Call your local emergency number or poison center now."],
                ["3. Parking fine", "B", "A missed deadline can’t be undone, and it depends on the place. The date is usually on the letter."],
                ["4. Two medicines", "B", "A pharmacist can answer it, and usually without an appointment."],
                ["5. Accountant", "A", "A list to prepare with. The accountant’s office can add to it."]
              ]
            },
            {h:"Where you’ll see this"},
            {
              list:[
                "**Search results** for symptoms, with an AI summary at the top. Look for the health service’s own page.",
                "**Bank and insurance apps** with a chat window. Ask for important answers in writing from a person.",
                "**Immigration and tax questions** in online groups, where people paste AI answers about another country’s rules.",
                "**Family chats.** You may be the one who says, “Let’s call the pharmacist.”"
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
                ["“It passed a medical exam, so it can advise me.”", "An exam gives all the details. You may not know which ones matter."],
                ["Asking “Is this safe?”", "Ask a pharmacist, and bring the packet."],
                ["Not mentioning your country", "Laws and medicine names differ. Use your own country’s official page."],
                ["Hiding from your doctor that you asked an AI tool", "Say it. In the salt case, it helped to explain the illness."]
              ]
            },
            "None of this means that experts are always right, or easy to reach. If you wait weeks for an appointment, good questions make a short visit more useful. That is something a tool can help you write today.",
            {h:"Key terms"},
            {terms:["high-stakes-use", "automation-bias", "ai-accountability"]}
          ]
        }
      ],
      try:[
        {
          id:"t5u3-l6-x1",
          after:1,
          type:"sort",
          q:"Which questions are **high-stakes**?",
          buckets:["High-stakes", "Ordinary"],
          items:[
            {t:"“How much of this medicine can I give a two-year-old?”", b:0, why:"A wrong dose is hard to undo, the right one depends on the child, and most of us can’t check it."},
            {t:"“What does *interest* mean?”", b:1, why:"You can look up a general word like this in a dictionary."},
            {t:"“Can I sign this contract without telling my landlord?”", b:0, why:"The answer depends on the contract and on the law where you live."},
            {t:"“What are some easy dinners without salt?”", b:1, why:"These are ordinary cooking ideas. If a doctor has given you a diet, follow that."},
            {t:"“Do I have to pay tax on money from my sister abroad?”", b:0, why:"Tax rules depend on your country and on your own situation."},
            {t:"“How do I politely ask the bank for a meeting?”", b:1, why:"You’re only asking about wording, and you can judge the result yourself."}
          ]
        },
        {
          id:"t5u3-l6-x2",
          after:0,
          type:"mcq",
          q:"In the bromide case, which part of the answer was **missing**, according to the doctors’ own test?",
          options:[
            {t:"A question about why he wanted to replace chloride", ok:true, why:"The answer depends on his reason, because what works for cleaning may not be safe to eat."},
            {t:"A true fact about chemistry and cleaning products", why:"The tool did give a true fact about chemistry, but it answered a different question."},
            {t:"A long list of other chemicals that he could buy online", why:"He wouldn’t have been any safer with more names, because the tool still didn’t know what he wanted them for."},
            {t:"A sentence that the answer depended on the context", why:"The tool did say that it depended on the context, but that was too general to help him."}
          ]
        },
        {
          id:"t5u3-l6-x3",
          after:2,
          type:"mcq",
          q:"In a 2026 study, AI chatbots that got a whole medical story usually named a fitting condition. People using the same chatbots did much worse. What best explains this?",
          options:[
            {t:"The people were too old to use a chatbot on a computer", why:"The people in the study were adults of many ages, chosen to be similar to the UK population."},
            {t:"The tools gave worse answers on purpose to normal users", why:"Software doesn’t want to harm anyone. It received different information when people used it."},
            {
              t:"People left out details that the software alone had been given",
              ok:true,
              why:"The software alone was given the complete story, but people in real conversations left things out."
            },
            {t:"The people didn’t read the answers that the chatbots gave", why:"Nothing shows that people ignored the answers. The answers themselves mixed right and wrong ideas."}
          ]
        },
        {
          id:"t5u3-l6-x4",
          after:3,
          type:"spot",
          q:"An office manager asks an AI tool for help with a letter for staff about a new health insurance plan. Tap the lines that **must come from a qualified person or the official document**.",
          ask:"needs an expert or the official document",
          parts:[
            "Dear all, ",
            {t:"we have a new health insurance plan from May 1", flag:false, why:"The manager can take this date from the organization’s own contract."},
            ". ",
            {t:"You can stop paying for your private insurance now", flag:true, why:"Somebody could lose their cover, because the right choice depends on each person’s plan."},
            ". ",
            {t:"The new plan covers all existing illnesses", flag:true, why:"Take this from the insurance document, word for word."},
            ". ",
            {t:"Please bring your questions to the meeting on April 16", flag:false, why:"This is an ordinary invitation, and the manager can check the date."},
            ". ",
            {t:"You won’t have to pay tax on this benefit", flag:true, why:"Tax rules depend on the country and on the person."},
            "."
          ]
        },
        {
          id:"t5u3-l6-x5",
          after:4,
          type:"mcq",
          q:"You have a doctor’s appointment next week. Which request to an AI tool is the best preparation?",
          options:[
            {t:"“Which blood pressure medicine is best for a man of 58?”", why:"The best medicine for you depends on your health and your other medicines."},
            {
              t:"“Tell me if my doctor’s advice about my blood pressure is wrong.”",
              why:"The tool hasn’t examined you. If you’re unsure, ask your doctor to explain, or see a second doctor."
            },
            {t:"“How can I lower my blood pressure without seeing a doctor?”", why:"You’d be using the tool to replace the visit, not to prepare for it."},
            {
              t:"“List questions people often ask before starting a new blood pressure medicine.”",
              ok:true,
              why:"The tool gives you questions to take with you, and your doctor gives the answers."
            }
          ]
        },
        {
          id:"t5u3-l6-x6",
          after:2,
          type:"explain",
          q:"A friend says, “This chatbot passed a medical exam, so I’ll ask it about my chest pain.” What would you say? Explain it in a friendly way.",
          model:"First, chest pain can be an emergency, so call for help now, and we can talk about chatbots later. An exam question gives all the important details. In real life, you have to choose what to say, and you may leave out the thing that matters. In one large study, people with a chatbot found the right problem only about a third of the time. A doctor or nurse knows what to ask you, and can examine you.",
          points:["Puts getting help first", "Says an exam gives all the details, and real life doesn’t", "Says that an expert asks the right questions"],
          size:"3–5 sentences"
        }
      ],
      apply:{
        intro:"Use an imaginary person for these tasks. Don’t write about your own health, legal or money problems here.",
        tasks:[
          {
            t:"Prepare for an expert",
            how:[
              "Imagine a friend who has to see a doctor, a lawyer or a bank next week. Invent the details.",
              "Write a request to an AI tool that asks for words and questions, not for a decision.",
              "Write three questions for the expert yourself, without a tool."
            ],
            write:"The person and the visit… the request… question 1… question 2… question 3…"
          },
          {
            t:"Make a short list of real contacts",
            how:[
              "Find the official health information page, the consumer or legal advice service, and the tax office page for the place where you live.",
              "Write their names and addresses on paper or in your phone, with the emergency number and the poison center.",
              "Tell one other person in your home where the list is."
            ],
            write:"Emergency number… health page… advice service… tax office…"
          }
        ],
        proof:"One request that asks for questions and not for a decision, and a list of official contacts for the place where you live."
      },
      read:[{book:"nistgai", where:"Section 2.2 “Confabulation”", note:"On confident false answers, with health as one of the examples."}],
      sources:[
        {
          t:"Bean, A. M. and others (2026), Reliability of LLMs as medical assistants for the general public: a randomized preregistered study, Nature Medicine 32(2): 609–615 (with a publisher correction of April 17, 2026)",
          url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12920132/"
        },
        {
          t:"Eichenberger, A., Thielke, S. and Van Buskirk, A. (2025), A Case of Bromism Influenced by Use of Artificial Intelligence, Annals of Internal Medicine: Clinical Cases 4(8)",
          url:"https://doi.org/10.7326/aimcc.2024.1260"
        },
        {
          t:"Live Science (August 2025), report on the bromism case in Annals of Internal Medicine: Clinical Cases",
          url:"https://www.livescience.com/health/food-diet/man-sought-diet-advice-from-chatgpt-and-ended-up-with-bromide-intoxication"
        },
        {t:"NIST AI 600-1: Generative Artificial Intelligence Profile (2024), section 2.2", url:"https://doi.org/10.6028/NIST.AI.600-1"}
      ]
    }
  ],
  bank:[
    {
      id:"t5u3-q01",
      lesson:"t5u3-l1",
      level:1,
      q:"When you use AI at work, what does **accountability** mean?",
      options:[
        {t:"A tool keeps a record of everything that it has written", why:"A record like this is called a log. It may help, but a log can’t answer to anyone for a mistake."},
        {t:"A named person or organization answers for the result", ok:true, why:"Someone has to answer for the result, whichever tool helped to make it."},
        {t:"A manager counts how often the staff use AI tools at work", why:"You’d know how often people use AI, but not who answers for a mistake."},
        {t:"The maker of a tool pays for every mistake made with it", why:"The maker of a tool may have some duties, but the sender still answers to the reader."}
      ]
    },
    {
      id:"t5u3-q02",
      lesson:"t5u3-l1",
      level:1,
      q:"In the 2024 Air Canada case, why did the tribunal say the airline was responsible?",
      options:[
        {t:"The customer had paid extra for help from the chatbot", why:"The chatbot was an ordinary part of the site, and the decision had nothing to do with paying for it."},
        {t:"Canadian law did not allow companies to use chatbots", why:"The tribunal didn’t ban chatbots. It looked at how much care the airline had taken with this one."},
        {
          t:"The chatbot was part of the airline’s own website",
          ok:true,
          why:"A company answers for all the information on its site, whether it’s on a page or comes from a chatbot."
        },
        {t:"The airline had never written down its real policy", why:"The airline did have a page with the real policy, but the chatbot said something else."}
      ]
    },
    {
      id:"t5u3-q03",
      lesson:"t5u3-l1",
      level:2,
      q:"You run a shop. Your AI draft says, “We deliver to all areas.” You never told the tool where you deliver. What should you do first?",
      options:[
        {
          t:"Compare the line with the areas you really deliver to",
          ok:true,
          why:"You know where you deliver, and the tool doesn’t. This line may be a promise that you can’t keep."
        },
        {t:"Keep the line, since most shops say something like this", why:"The tool wrote this line because it’s common, but it may not be true for your shop."},
        {t:"Ask the same tool whether the line is correct", why:"You never told the tool where you deliver, so it can’t know if the line is correct."},
        {t:"Send it, and correct it if a customer complains", why:"By the time someone complains, they’ve already relied on your promise."}
      ]
    },
    {
      id:"t5u3-q04",
      lesson:"t5u3-l1",
      level:2,
      q:"Three people work on a newsletter: one drafts with AI, one designs it and one sends it. A wrong date goes out. What would most likely have prevented this?",
      options:[
        {t:"A line at the bottom that says “may contain errors”", why:"The line warns readers, but nobody has found the wrong date."},
        {t:"One named person whose job is to check the facts", ok:true, why:"When nobody has the job, each person can think that someone else checked the date."},
        {t:"A rule that the designer also uses an AI tool", why:"With another tool, there’s still nobody whose job is to check the facts."},
        {t:"A longer and more polite request to the AI tool", why:"A polite or long request doesn’t show whether the date is right."}
      ]
    },
    {
      id:"t5u3-q05",
      lesson:"t5u3-l1",
      level:3,
      q:"A hotel’s chatbot offers a guest free breakfast. The hotel’s breakfast costs $12. The guest has a screenshot. The hotel wants to be fair and keep trust. Which reply is best?",
      options:[
        {
          t:"“Our chatbot is only a guide. The correct price is on the hotel’s breakfast page.”",
          why:"An airline tried a similar argument and lost. A guest is right to trust the company’s own site."
        },
        {
          t:"“The company that makes the chatbot has been told, and it will contact you soon.”",
          why:"The guest booked with the hotel, and this reply sends them to a company that they don’t know."
        },
        {t:"“We can’t find this offer, so breakfast will be $12 as usual.”", why:"The guest has a screenshot, so the hotel would be denying a mistake that the guest can prove."},
        {
          t:"“That was our mistake. Your breakfast is free, and we’ve corrected the chatbot.”",
          ok:true,
          why:"The hotel admits the mistake, helps this guest and makes sure that it won’t happen to the next one."
        }
      ]
    },
    {
      id:"t5u3-q06",
      lesson:"t5u3-l1",
      level:3,
      q:"A team adds this line to every email: “Written with AI. Please check all details yourself.” What is the main problem?",
      options:[
        {t:"It asks the reader to do a check that is the sender’s job", ok:true, why:"Readers often can’t check the details, because they don’t have the sender’s records."},
        {t:"It tells readers about AI, which a team should always keep private", why:"It can be right to say that AI helped. The problem here is asking the reader to do the check."},
        {t:"It is too short to protect the team against every complaint", why:"A longer line wouldn’t help, because the facts would still be unchecked."},
        {t:"It makes the emails sound less friendly than they did before", why:"The tone matters less than the fact that nobody checked the details."}
      ]
    },
    {
      id:"t5u3-q07",
      lesson:"t5u3-l2",
      level:1,
      q:"Which phrase from a draft needs a check?",
      options:[
        {t:"“we look forward to meeting you”", why:"You can’t call a polite phrase like this right or wrong."},
        {t:"“a relaxed and pleasant evening”", why:"“Relaxed and pleasant” is a description, and you won’t find a record that proves it."},
        {t:"“thank you for your kind message”", why:"A thank-you doesn’t contain any fact that you could check."},
        {t:"“the largest market in the region”", ok:true, why:"“The largest” compares this market with every other one in the region, so it needs proof."}
      ]
    },
    {
      id:"t5u3-q08",
      lesson:"t5u3-l2",
      level:1,
      q:"Five websites give the same figure, and none of them says who counted it. What does this show?",
      options:[
        {t:"The figure has been checked five times", why:"None of the five websites says that it checked the figure."},
        {t:"They may all have copied one page", ok:true, why:"If five sites copied the same page, you still have only one source."},
        {t:"The figure is an average of five studies", why:"None of the sites names a study, so you can’t know that there were five."},
        {t:"The figure is probably too low to be true", why:"You can’t tell from this whether the figure is too low or too high."}
      ]
    },
    {
      id:"t5u3-q09",
      lesson:"t5u3-l2",
      level:2,
      q:"A café sold 50 lunches a day last year and 60 this year. An AI draft says sales rose by 10%. What is right?",
      options:[
        {t:"They rose by 10%", why:"The café sells 10 more lunches a day, but that’s a number of lunches, not a percentage."},
        {t:"They rose by 17%", why:"You’d get 17% by dividing by the new number: 10 ÷ 60."},
        {t:"They rose by 20%", ok:true, why:"The café sells 60 − 50 = 10 more lunches. Divide that by the old number: 10 ÷ 50 = 20%."},
        {t:"They rose by 83%", why:"50 ÷ 60 is 83%, but that’s last year’s sales as a share of this year’s."}
      ]
    },
    {
      id:"t5u3-q10",
      lesson:"t5u3-l2",
      level:2,
      q:"An AI draft invites people to a talk on “Monday, May 14, 2027.” The calendar shows that May 14 is a Friday. What should you do?",
      options:[
        {t:"Ask the organizer which one is right", ok:true, why:"Either the weekday or the date is wrong, and only the organizer knows which."},
        {t:"Change Monday to Friday, because dates are more exact", why:"The date may be the part that’s wrong, and then people would come on the wrong day."},
        {t:"Delete the weekday, so nothing disagrees", why:"The draft would no longer disagree with itself, but the date may still be wrong."},
        {t:"Keep both, so readers can choose the day", why:"Some readers will choose the wrong day and miss the talk."}
      ]
    },
    {
      id:"t5u3-q11",
      lesson:"t5u3-l2",
      level:3,
      q:"A clinic’s record shows 900 visits in May. An AI draft for the yearly report says, “We treated 900 patients in May.” The sum is correct. What is the best change?",
      options:[
        {t:"Write “about 900 patients,” because the exact figure may be wrong", why:"The number 900 was fine. The problem is the word “patients.”"},
        {
          t:"Write “900 visits,” or find out how many different patients came",
          ok:true,
          why:"One patient can visit several times, so “visits” matches what the clinic counted."
        },
        {t:"Leave it, because every visit was made by a patient", why:"A patient who came four times would be counted as four people."},
        {t:"Write “nearly 1,000 patients,” which is easier to remember", why:"The word “patients” is still wrong, and now the number is less exact too."}
      ]
    },
    {
      id:"t5u3-q12",
      lesson:"t5u3-l2",
      level:3,
      q:"You ask an AI tool with web search how many people in your country own a bicycle. It gives a figure and a link. The linked page is a bicycle shop’s blog that names no source. Which conclusion is fair?",
      options:[
        {t:"The figure is reliable, because the tool gave a real and working link", why:"A link that works isn’t enough. False figures appear on real websites too."},
        {t:"The figure is invented, because blogs can’t be trusted", why:"The blog may have copied the figure from a good survey, so you can’t say yet that it’s invented."},
        {t:"The figure is fine for work, but not for a school report", why:"A false number causes trouble at work and at school."},
        {
          t:"The figure is unproven, so you should look for who counted it",
          ok:true,
          why:"The link shows where the tool found the number, but the blog doesn’t say who counted."
        }
      ]
    },
    {
      id:"t5u3-q13",
      lesson:"t5u3-l3",
      level:1,
      q:"In 2025, two US newspapers printed a summer reading list, made with AI, that had invented books in it. What made those books hard to notice?",
      options:[
        {t:"They were hidden on the last page", why:"The newspapers printed the list openly in a special section."},
        {t:"They had no descriptions or titles", why:"The books did have titles, and the titles sounded believable."},
        {t:"They were written in another language", why:"The list was in English, like the newspapers it appeared in."},
        {t:"They had the names of real authors", ok:true, why:"When you know the author’s name, you’re less likely to search for the title."}
      ]
    },
    {
      id:"t5u3-q14",
      lesson:"t5u3-l3",
      level:1,
      q:"What is the fastest way to test whether a book exists?",
      options:[
        {t:"Search for its author’s name in a web browser", why:"The author may be real even if the book isn’t."},
        {t:"Search for its exact title in a library catalog", ok:true, why:"A library catalog lists real books, so you won’t find an invented title there."},
        {t:"Ask the AI tool how sure it is about the title", why:"The tool will write another likely answer, but it won’t look for the book on a shelf."},
        {t:"Read the description, and decide if it sounds like a real book", why:"AI tools can write descriptions of invented books that sound real."}
      ]
    },
    {
      id:"t5u3-q15",
      lesson:"t5u3-l3",
      level:2,
      q:"An AI answer links to a health ministry page. The link works, and the page is about vaccines. What should you check next?",
      options:[
        {t:"Whether the page has a modern and clear design", why:"A page can look modern and still not support the claim."},
        {t:"Whether the AI tool gives the same link again", why:"If you get the same link twice, you still haven’t read the page."},
        {t:"Whether the page says what the answer claims", ok:true, why:"You know that the page exists, but not yet whether it supports the claim."},
        {t:"Whether other people have shared the same page", why:"People can share a page a lot, and you still don’t know what it says."}
      ]
    },
    {
      id:"t5u3-q16",
      lesson:"t5u3-l3",
      level:2,
      q:"A draft has the quote “Water is the first medicine,” with the name of a famous doctor. You find it only on pages of quotes. What should you do?",
      options:[
        {t:"Leave it out, or say that you couldn’t confirm who said it", ok:true, why:"Pages of quotes often copy each other, and none of the ones you found shows the original."},
        {t:"Keep it, because so many different pages have it", why:"The pages may all have copied the same quote, so they don’t count as separate evidence."},
        {t:"Keep the words, and write “a doctor once said”", why:"You’d still be telling readers that a doctor said it, and you don’t know that."},
        {t:"Give the largest page of quotes as the source", why:"A large page can copy a mistake too."}
      ]
    },
    {
      id:"t5u3-q17",
      lesson:"t5u3-l3",
      level:3,
      q:"A consultant finds that three of 60 references in her AI-assisted report don’t exist. She replaces them with three real papers on the same topic, without reading them. What is the main problem?",
      options:[
        {t:"Three new papers make the list too long to read", why:"She replaced three references with three others, so the list is as long as before."},
        {t:"She doesn’t know if the new papers support her claims", ok:true, why:"The new papers exist, but she hasn’t read them. They may not say what her report claims."},
        {t:"Real papers may not be used in an AI-assisted report", why:"Real papers are allowed in an AI-assisted report, but she should read them first."},
        {t:"She should have deleted all 60 references, to be completely safe", why:"The other references may be good. She needs to check each one, not delete them all."}
      ]
    },
    {
      id:"t5u3-q18",
      lesson:"t5u3-l3",
      level:3,
      q:"A volunteer gives a charity’s manager a list of eight studies for a funding request. “I checked them,” he says. Two of them turn out to be invented. Which statement is fairest?",
      options:[
        {
          t:"The volunteer alone is responsible, because he said that he had checked them",
          why:"The volunteer did make a mistake, but the request goes out under the manager’s name."
        },
        {
          t:"Nobody is responsible, because invented studies look the same as real ones",
          why:"Invented studies do look like real ones, but you can find out by searching for the title."
        },
        {
          t:"The funder is responsible for finding false studies in the requests it gets",
          why:"The funder may find the false studies, but by then the charity has already sent them out."
        },
        {
          t:"The manager is responsible for what goes out, and should ask how he checked",
          ok:true,
          why:"The manager’s name is on the request. Someone else did the research, but the manager still has to answer for it."
        }
      ]
    },
    {
      id:"t5u3-q19",
      lesson:"t5u3-l4",
      level:1,
      q:"Suppose a study found that a method **helped** 40 people. A summary says that it **helps** people. What changed?",
      options:[
        {t:"A guess about the future became a result", why:"The study didn’t guess about the future. It reported something that had already happened."},
        {t:"A long sentence was made shorter, and nothing else", why:"The summary is shorter, but its meaning has changed too."},
        {t:"The summary added a fact that the study denied", why:"The study didn’t deny anything. The summary just claims more than the study did."},
        {t:"A result about one group became a general rule", ok:true, why:"“Helps people” leaves out the group of 40, and it no longer sounds like the result of one study."}
      ]
    },
    {
      id:"t5u3-q20",
      lesson:"t5u3-l4",
      level:1,
      q:"Which small word most often warns you that a limit is coming?",
      options:[
        {t:"*and*", why:"After *and*, you usually get more of the same."},
        {t:"*except*", ok:true, why:"After *except*, you read about a case where the rule doesn’t apply."},
        {t:"*very*", why:"*Very* makes a word stronger, but it doesn’t limit it."},
        {t:"*because*", why:"After *because*, you get a reason, not a limit."}
      ]
    },
    {
      id:"t5u3-q21",
      lesson:"t5u3-l4",
      level:2,
      q:"The original says, “Members may borrow the projector if they book two days before.” The summary says, “Members can borrow the projector.” What should be put back?",
      options:[
        {t:"The word “may,” in place of “can”", why:"“May” and “can” both give permission here, so nothing was lost."},
        {t:"The history of the projector", why:"The original doesn’t say anything about the projector’s history."},
        {t:"The need to book two days before", ok:true, why:"Without this rule, a member may come on the day and leave without a projector."},
        {t:"The names of all the members", why:"The original doesn’t give any names, and readers don’t need them."}
      ]
    },
    {
      id:"t5u3-q22",
      lesson:"t5u3-l4",
      level:2,
      q:"You can read only an AI summary of a report. The report itself is behind a paywall. You want to mention it in a meeting. What is the most honest way?",
      options:[
        {t:"“I’ve seen only a summary of this report, so I can’t confirm the details.”", ok:true, why:"If you say this, your listeners know how much they can rely on it."},
        {t:"“The report proves this,” because a summary always keeps the main result and its limits", why:"Summaries can leave out important limits, and you can’t know what this one dropped."},
        {t:"“Experts agree on this,” without naming the report at all", why:"You’d be hiding the source and making the claim bigger than it is."},
        {t:"“I read the report last week,” to avoid a long explanation", why:"You didn’t read the report, and people will notice as soon as they ask a question about it."}
      ]
    },
    {
      id:"t5u3-q23",
      lesson:"t5u3-l4",
      level:3,
      q:"Suppose a city asks 500 people about closing a road to cars. The AI summary says, “Residents support the plan.” In the data, 70% agree, but all 12 people who use the road to reach the hospital disagree. What is the best summary?",
      options:[
        {
          t:"“Residents support the plan, although a small number of people have some concerns.”",
          why:"“Some concerns” doesn’t say who these people are or why the road matters to them."
        },
        {
          t:"“70% support the plan. All 12 people who use the road to reach the hospital oppose it.”",
          ok:true,
          why:"Readers get the main result, and they also learn about the 12 people who need the road for the hospital."
        },
        {
          t:"“The plan is disputed, and the people of the city are divided about closing the road.”",
          why:"70% is clear support, so “divided” goes too far the other way."
        },
        {t:"“Residents oppose the plan, because it blocks the way to the hospital.”", why:"Only 12 people are known to use the road for the hospital, but this sounds as if all residents were against the plan."}
      ]
    },
    {
      id:"t5u3-q24",
      lesson:"t5u3-l4",
      level:3,
      q:"In a 2025 study of AI summaries of research, asking the tools to be accurate was linked with **more** claims that were too broad. What is a fair conclusion for daily work?",
      options:[
        {
          t:"Never ask an AI tool for accuracy, because it always makes things worse",
          why:"The study tested three requests on certain models, so “always” is too broad."
        },
        {
          t:"AI tools can’t summarize, so people should write every summary",
          why:"The results differed between models, and some did about as well as the originals."
        },
        {t:"Use the newest tool, because newer models keep all the limits", why:"In the study, newer models often did worse, not better."},
        {t:"Compare the summary with the original, whatever your request said", ok:true, why:"You can’t be sure that the tool followed your request, so compare the summary with the original yourself."}
      ]
    },
    {
      id:"t5u3-q25",
      lesson:"t5u3-l5",
      level:1,
      q:"What is **automation bias**?",
      options:[
        {t:"Unfair results from data that leaves some groups out", why:"This is called algorithmic bias. The problem there is in the system, not in how people use it."},
        {t:"A dislike of machines among people with long experience", why:"Automation bias is almost the opposite. People trust the machine too much, even when they have experience."},
        {t:"A computer’s habit of repeating the same mistakes", why:"Tools can repeat mistakes, but automation bias is something that people do."},
        {t:"Giving too much weight to a computer’s suggestion", ok:true, why:"People with this bias accept wrong suggestions, and they miss what the tool doesn’t mention."}
      ]
    },
    {
      id:"t5u3-q26",
      lesson:"t5u3-l5",
      level:1,
      q:"You have three minutes to check an AI draft. What should you do **before** you read it?",
      options:[
        {t:"Correcting the spelling and the punctuation", why:"You can’t correct a draft that you haven’t read, and spelling isn’t the main risk."},
        {t:"Writing one line about what you expect", ok:true, why:"When you’ve written down what you expect, you can compare it with the draft."},
        {t:"Asking the tool how confident it is", why:"The tool will write another answer, but that doesn’t check anything."},
        {t:"Sending the draft to a coworker for a quick look", why:"A second person can help with important texts, but do your own check first."}
      ]
    },
    {
      id:"t5u3-q27",
      lesson:"t5u3-l5",
      level:2,
      q:"You have an AI-written invitation for 60 people. Which mistake would be the riskiest?",
      options:[
        {t:"A sentence that is a little too long", why:"A long sentence is less pleasant to read, but nobody loses anything."},
        {t:"The word “lovely” used twice", why:"The repeated word is a question of style. Fix it if there’s time."},
        {t:"The wrong street address", ok:true, why:"Sixty people could go to the wrong place."},
        {t:"A greeting that is slightly formal", why:"A greeting that’s a bit formal changes only the tone."}
      ]
    },
    {
      id:"t5u3-q28",
      lesson:"t5u3-l5",
      level:2,
      q:"For a month, you write down every mistake you find in AI drafts. Most of them are wrong phone numbers. What is the best use of this record?",
      options:[
        {t:"Check phone numbers first, and give the right ones in the request", ok:true, why:"Your record shows where to look first and what to add to your request."},
        {
          t:"Stop checking everything except the phone numbers",
          why:"The drafts will still have other mistakes. Your record only tells you what to check first."
        },
        {t:"Delete the drafts, so that nobody sees the mistakes", why:"You need to see the mistakes to learn from them, so keep the record."},
        {t:"Choose a tool that writes longer and more careful emails", why:"Longer emails can still have the wrong phone numbers."}
      ]
    },
    {
      id:"t5u3-q29",
      lesson:"t5u3-l5",
      level:3,
      q:"An experienced accountant says, “After 20 years, I see a wrong number at once. I don’t need a routine.” Which reply uses research on trusting computer suggestions best?",
      options:[
        {
          t:"“Research proves that experienced people make more mistakes than new people do.”",
          why:"In research on this, experienced doctors made fewer mistakes than beginners, so this turns the result around."
        },
        {
          t:"“In one study, very experienced doctors also followed wrong suggestions. Let’s keep the routine short.”",
          ok:true,
          why:"The reply describes the finding fairly and suggests something that’s easy to do."
        },
        {t:"“Then you can skip it. The routine is only for people who are new to the work.”", why:"In research on this, experience helped, but it didn’t prevent the problem."},
        {
          t:"“The study with doctors can’t tell us anything about other jobs.”",
          why:"It’s only one study, but researchers have studied this problem in other kinds of work too."
        }
      ]
    },
    {
      id:"t5u3-q30",
      lesson:"t5u3-l5",
      level:3,
      q:"A team’s AI tool has been right 50 times in a row. Someone suggests that they stop checking. What is the best reply?",
      options:[
        {
          t:"“Fifty right answers prove that the tool doesn’t make mistakes.”",
          why:"Fifty right answers show that mistakes are rare in these cases, but one can still happen."
        },
        {t:"“Then a mistake is due soon, so we should stop using this tool for our work now.”", why:"The next answer isn’t more likely to be wrong just because fifty were right."},
        {t:"“Let’s check only when the answer looks strange to one of us.”", why:"Wrong answers often look normal, so you’d miss them if you only checked the strange ones."},
        {
          t:"“That is when people stop checking carefully. Let’s keep checking the claims that cost most.”",
          ok:true,
          why:"In a study of radiologists, a system was right at first, and later many followed its wrong suggestions. Keep checking what matters most."
        }
      ]
    },
    {
      id:"t5u3-q31",
      lesson:"t5u3-l6",
      level:1,
      q:"Which question has all three signs of a high-stakes question?",
      options:[
        {t:"“What does the word *cardiologist* mean?”", why:"You can look this word up in any dictionary."},
        {t:"“Can I stop taking my heart tablets this week?”", ok:true, why:"A mistake is hard to undo, the answer depends on you, and you can’t check it yourself."},
        {t:"“What should I wear to a meeting at a bank?”", why:"The wrong clothes might be a little embarrassing, but you can easily live with that."},
        {t:"“How do I write ‘thank you’ to my doctor?”", why:"The question is only about wording, and you can judge the answer yourself."}
      ]
    },
    {
      id:"t5u3-q32",
      lesson:"t5u3-l6",
      level:1,
      q:"Someone in your home is suddenly very ill. What is the first step?",
      options:[
        {t:"Describe the problem to a chatbot", why:"A chatbot may not ask you anything, or its answer may sound too calm."},
        {t:"Search for the symptoms online", why:"It takes time to read about symptoms, and the person may not have that time."},
        {t:"Call your local emergency number", ok:true, why:"The person needs help first, and you’d lose time in a chat."},
        {t:"Write a list of questions for a doctor", why:"A list of questions is good for an ordinary visit, but this can’t wait."}
      ]
    },
    {
      id:"t5u3-q33",
      lesson:"t5u3-l6",
      level:2,
      q:"You get a letter about your visa. An AI tool says that you have 60 days to answer. What should you do?",
      options:[
        {
          t:"Find the deadline in the letter, and confirm it with the immigration office",
          ok:true,
          why:"Only the letter and the office can tell you the real deadline. The tool may be describing another country or an old rule."
        },
        {t:"Trust the 60 days, because legal deadlines are the same everywhere", why:"Legal deadlines differ from country to country, and between kinds of letters."},
        {t:"Ask the tool twice more, and use the number that comes up most often", why:"The tool can give you the same mistake three times."},
        {
          t:"Answer after 50 days, to keep a safe distance from the deadline that the tool gave",
          why:"If the real deadline is 30 days, you’ll already be too late."
        }
      ]
    },
    {
      id:"t5u3-q34",
      lesson:"t5u3-l6",
      level:2,
      q:"Which request keeps the decision with the right person?",
      options:[
        {
          t:"“Read my whole rental contract, and tell me, yes or no, if I should sign it.”",
          why:"You’d be asking the tool to decide for you, and you’d be sharing a private document."
        },
        {
          t:"“Explain these three words from my rental contract in simple English.”",
          ok:true,
          why:"You learn what the words mean, and you still decide with an adviser whether to sign."
        },
        {t:"“Tell me how to break my rental contract without paying.”", why:"The answer depends on local law and on what your contract says."},
        {t:"“Write to my landlord and accept the new contract for me.”", why:"You’d be making a legal promise before you understand it."}
      ]
    },
    {
      id:"t5u3-q35",
      lesson:"t5u3-l6",
      level:3,
      q:"Suppose a pharmacy wants a chatbot that tells customers which medicines they can take together. In tests with complete questions, it was right 96% of the time. What should the pharmacy ask next?",
      options:[
        {
          t:"Can the score reach 97% or 98% before the chatbot goes online?",
          why:"One or two more points in the same kind of test don’t show how it does with real customers."
        },
        {t:"Do the customers like the way that the chatbot writes?", why:"If the chatbot writes in a friendly style, a wrong answer can be even easier to believe."},
        {t:"Is the chatbot cheaper than two hours of a pharmacist’s time?", why:"The cost matters, but the pharmacy has to know first whether the chatbot is safe."},
        {
          t:"How well does it do when real customers ask in their own words?",
          ok:true,
          why:"In a 2026 study, the good test results disappeared when real people asked in their own words."
        }
      ]
    },
    {
      id:"t5u3-q36",
      lesson:"t5u3-l6",
      level:3,
      q:"A friend says, “AI gave me a dangerous answer about medicine, so nobody should use it for anything about health.” Which reply is the fairest?",
      options:[
        {
          t:"“It can help you understand words and prepare questions. Treatment needs a professional.”",
          ok:true,
          why:"Your friend hears what AI can help with, and also where it can be dangerous."
        },
        {t:"“You’re right. Even asking what a medical word means is too dangerous.”", why:"You can check what a word means, so the risk is low."},
        {
          t:"“You probably asked the question badly. A better request would have given a safe answer.”",
          why:"A clear request helps, but it doesn’t turn the tool into a doctor. This reply also blames your friend."
        },
        {t:"“All sources make mistakes, so AI is as good as asking a pharmacist.”", why:"A pharmacist asks about you and is responsible for the advice, but an AI tool isn’t."}
      ]
    }
  ],
  codex:[
    {
      id:"checking-ai-output",
      title:"Checking AI output: claims, sources and gaps",
      aka:["verify AI answers", "fact-check AI", "AI summary mistakes", "fake references"],
      tags:["AI", "fact-checking", "work"],
      summary:"What to check in an AI draft or summary, where to check it, and what to do when a claim or a source fails.",
      levels:{
        starter:[
          "An AI draft can be fluent, polite and wrong. The mistakes don’t look different from the rest of the text, so you need to know where to look.",
          {
            list:[
              "**Facts and promises you never gave.** Tools add what is common in such texts: free parking, a refund, a guarantee.",
              "**Numbers, dates and names.** Compare them with your own records. Do the sums again.",
              "**Sources, quotes and links.** Open them, and find the sentence.",
              "**Missing limits.** Look for *except, only, may, unless* in the original."
            ]
          },
          "If you can’t confirm a claim, cut it or say openly that you couldn’t confirm it. A sentence without a number is better than a sentence with a false one.",
          "Don’t ask the same tool whether its answer is right. That gives you another answer, not a check.",
          {key:"You send it, so you answer for it. Check what would cost the reader most."}
        ],
        builder:[
          "**Mark first, then check.** Read once and mark each [[checkable-claim|checkable claim]]: numbers, prices, dates, names, rules, and words such as *first* and *largest*. Leave opinions and polite phrases.",
          {
            table:[
              ["Claim", "Where to check"],
              ["About you or your organization", "Calendar, price list, minutes, the person who decided"],
              ["About the world", "Whoever counted it or made the rule"],
              ["A total or a percentage", "A calculator. For a change, divide by the old number."],
              ["A date", "A calendar: do the weekday and the date match?"]
            ]
          },
          "**Ask what was counted.** 720 parcels are not 720 households. A right number with a wrong word is a false claim.",
          "**Four questions for a source.** Does it exist? Are the details right? Does it say this? Is it the right one to use? A working link answers only the first.",
          "**Five details that summaries lose:** who, how sure, when and where, the exception, and who said it. Then ask who is affected and not mentioned.",
          {
            table:[
              ["You find", "Do this"],
              ["A good source that says so", "Keep the claim, and cite what you read"],
              ["A good source that says less", "Rewrite the claim to match"],
              ["Nothing", "Cut it, or say that it is unconfirmed"]
            ]
          },
          "Start from the claim when a source fails. Looking for a new source that fits the old sentence is the wrong order."
        ],
        pro:[
          "**Why checks have to be made outside the tool.** A language model produces likely text. NIST uses the word *confabulation* for confident content that is false, and lists it among the main risks of generative AI. Web search lowers the number of invented sources, but the tool can still misread a real page. It can also repeat a page that is wrong: in 2025, a false figure about Gouda cheese in a Google ad came, according to the company, from a website.",
          "**Documented cases.** In May 2025, a summer reading list in two US newspapers had ten invented books by real authors. In October 2025, Deloitte agreed to repay part of its fee for a report to an Australian government department, after a researcher found references that didn’t exist and an invented court quote.",
          "**Summaries.** Peters and Chin-Yee (2025) compared 4,900 AI summaries with the scientific texts. Many turned a limited result into a general claim. Compared with expert-written summaries of the same medical papers, the odds were about five times as high. Requests for accuracy did not help. Results differed between models, and most of the texts were medical.",
          "**News answers.** In the 2025 study by the European Broadcasting Union and the BBC, 45% of more than 3,000 answers had at least one serious problem. Sources were the most common one (31%).",
          "**For teams.** Name one person who checks. Keep the sources that you opened next to the final text, so that a second person can repeat the check. For data and charts, see {{checking-ai-data-work}}. For academic work, see {{ai-research-policies}}."
        ]
      },
      related:["three-minute-ai-check", "automation-bias-explained", "ai-chatbot-accuracy", "lateral-reading", "checking-ai-data-work"],
      read:[{book:"wlsf", where:"Part III, Chapter 7 “Go Upstream to Find the Source”"}],
      sources:[
        {t:"NIST AI 600-1: Generative Artificial Intelligence Profile (2024)", url:"https://doi.org/10.6028/NIST.AI.600-1"},
        {
          t:"Peters and Chin-Yee (2025), Generalization bias in large language model summarization of scientific research",
          url:"https://arxiv.org/abs/2504.00025v1"
        },
        {
          t:"European Broadcasting Union and BBC (2025), News Integrity in AI Assistants",
          url:"https://www.ebu.ch/research/open/report/news-integrity-in-ai-assistants"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"automation-bias-explained",
      title:"Automation bias: why we trust the screen",
      aka:["over-reliance on AI", "trusting computers too much", "overreliance"],
      tags:["AI", "psychology", "work"],
      summary:"Why people accept wrong suggestions from a computer and miss what it doesn’t mention, what studies found, and what helps.",
      levels:{
        starter:[
          "**[[automation-bias|Automation bias]]** is giving too much weight to a computer’s suggestion. You have seen it when a driver follows a map into a closed road.",
          "It works in two ways. We accept something wrong because the tool said it. Or we miss something important because the tool didn’t mention it.",
          "It isn’t laziness, and it isn’t only for beginners. In one study with X-rays, very experienced doctors also followed wrong suggestions. Tools are usually right, so checking begins to feel like a waste of time. That is when a mistake gets through.",
          "The simplest protection takes a few seconds. **Write down your own answer before you read the tool’s answer.** Then you have something to compare.",
          {key:"Decide first. Look second. Check the difference."}
        ],
        builder:[
          "Two kinds of mistake need two kinds of protection.",
          {
            table:[
              ["Kind", "Example", "What helps"],
              ["Accepting something wrong", "The spell-checker changes a correct name, and you agree", "Your own answer first; a check at the source"],
              ["Missing something", "The software shows no warning, so nobody opens the invoice", "Look at some cases without a warning, too"]
            ]
          },
          "**What makes it stronger:** little time, many tasks at once, little knowledge of the subject, and a tool that has been right many times.",
          "**What helps in daily work:**",
          {
            list:[
              "Write one line about what you expect before you read a draft.",
              "Trace the three riskiest claims, and don’t skim all of them.",
              "Give one named person the job of checking. Studies suggest that people who feel responsible for the result make fewer of these mistakes.",
              "Keep a short record of mistakes. It shows that they happen, and where.",
              "For important work, let the second person decide before they see the first person’s answer."
            ]
          },
          "**What isn’t enough:** a general reminder to be careful, or a line such as “AI can make mistakes” on every page. It doesn’t tell anyone what to check.",
          "A related problem is the opposite one: ignoring a useful tool after one mistake. The aim is trust that fits the evidence. A record of right and wrong answers helps with both."
        ],
        pro:[
          "**The X-ray study.** Dratsch and others (*Radiology*, 2023) asked 27 radiologists to rate 50 mammograms with suggestions that were presented as coming from an AI system. After ten correct suggestions, 12 of the next 40 were wrong on purpose. Doctors with little experience chose the right category in almost 80% of cases with a correct suggestion, and in under 20% with a wrong one. The most experienced group went from 82% to 45.5%.",
          "Its limits: only five doctors were in the most experienced group, and it was an experiment, not normal clinical work with patients. It measured agreement with the right category, not harm.",
          "**The review.** Goddard, Roudsari and Wyatt (*Journal of the American Medical Informatics Association*, 2012) reviewed 74 earlier studies. Pooling four health studies, they found a 26% higher risk of a wrong decision when a system gave wrong advice, compared with no advice. The studies differed a lot, so the figure is rough. Feeling responsible reduced mistakes, but attempts to create that feeling from outside had mixed results. The review is older than today’s chat tools, which are far more fluent. Use it to understand the problem, not to predict a number for a new tool.",
          "**For people who design work.** The authors of the X-ray study suggest showing how sure the system is, teaching users how it reaches a result, and making sure that users feel responsible for their own decisions. NIST’s profile for generative AI lists automation bias and over-reliance under “Human-AI Configuration.”",
          "A “human in the loop” is a real safeguard only if that person has time, information and permission to disagree. If someone must approve 300 suggestions an hour, the approval is a formality."
        ]
      },
      related:["three-minute-ai-check", "checking-ai-output", "ai-high-stakes-topics", "nudges-and-biases"],
      read:[{book:"nistgai", where:"Section 2.7 “Human-AI Configuration”"}],
      sources:[
        {
          t:"Radiological Society of North America (May 2, 2023), press release on Automation Bias in Mammography",
          url:"https://www.rsna.org/media/press/i/2432"
        },
        {t:"Goddard, Roudsari and Wyatt (2012), Automation bias: a systematic review, JAMIA 19(1)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3240751"},
        {t:"NIST AI 600-1: Generative Artificial Intelligence Profile (2024)", url:"https://doi.org/10.6028/NIST.AI.600-1"}
      ],
      checked:"2026-12"
    },
    {
      id:"three-minute-ai-check",
      title:"The three-minute check",
      aka:["quick AI check", "AI checklist", "check card"],
      tags:["AI", "checklist", "work"],
      summary:"A short routine for everyday AI drafts: your own answer first, then match, trace three claims and read as the reader.",
      levels:{
        starter:[
          "Use this for a notice, a reply or a short summary.",
          {
            ol:[
              "**Before you read:** write one line about what you expect.",
              "**Match:** compare the draft with what you asked for and gave. Did the tool add a fact or a promise?",
              "**Mark and trace:** choose the three riskiest claims, and check each one at its source.",
              "**Read as the reader:** what is missing? What could hurt or confuse someone?",
              "**Decide:** send it, fix it or stop."
            ]
          },
          "The riskiest claims are the ones that cost the most if they are wrong: a price, a date, a name, a rule. Start there. If you have only one minute, do step 3.",
          "Stop when you can’t check a risky claim. Take it out, or ask someone who knows.",
          {key:"Three claims checked properly are better than twenty checked a little."}
        ],
        builder:[
          "**Choose the level first.** Ask what happens if it’s wrong, and whether you can undo it.",
          {
            table:[
              ["Text", "Check"],
              ["Ideas, titles, practice", "Read it"],
              ["Notices, replies, short summaries", "The three-minute check"],
              ["Contracts, reports, price lists", "Line by line, with a second person"],
              ["Medicine, legal deadlines, decisions about people", "A qualified person, not AI output"]
            ]
          },
          "**Make a card for each kind of text.** The risky claims are different, and so are the places to check them.",
          {
            ex:"Emails to parents\n1. Date and weekday → school calendar\n2. Price or refund → fee rules, page 2\n3. Child’s class and teacher → class list\nReader: a parent in a hurry, reading on a phone",
            label:"Example: a check card for a school office"
          },
          "**When the time isn’t enough,** say what you checked: “I confirmed the three figures on page 1. The rest is unconfirmed.” That is more useful than “looks good.” Or ask for a shorter text.",
          "**Keep one line for each check:** the date, the kind of text, what you found. After a month, look for a pattern, and change your request or your card. This is a small [[ai-audit]]."
        ],
        pro:[
          "**Why this order.** Your own answer comes first because a suggestion on the screen pulls people toward it ({{automation-bias-explained}}). Matching comes next because it needs no search, and it catches a common mistake: details that nobody gave. Tracing comes third, when you know which claims matter. Reading as the receiver comes last, because it needs a text whose facts are settled.",
          "**What it can’t do.** The routine is a sample, not proof. It was designed for this course from the research on automation bias and on AI mistakes; it has not been tested as a method. Three traced claims can be right while a fourth is wrong. For long or high-stakes texts, every claim needs a source, and a second person should check without seeing the first person’s notes.",
          "**A record that a team can use.** For repeated work, note the tool and version, the task, who checked, how many texts were checked, and how many had a serious mistake. “Two serious mistakes in 40 emails” is a fact that a team can discuss. A new version of the tool, a new kind of text or a new language means starting the count again.",
          "**When to change the process.** If the same mistake comes back, checking harder is the expensive answer. Put the right facts in the request, give the tool your document to work from, or do that part without AI. If checks take longer than writing the text yourself, stop using the tool for that task."
        ]
      },
      related:["checking-ai-output", "automation-bias-explained", "ai-high-stakes-topics"],
      sources:[
        {
          t:"Radiological Society of North America (May 2, 2023), press release on Automation Bias in Mammography",
          url:"https://www.rsna.org/media/press/i/2432"
        },
        {t:"NIST AI 600-1: Generative Artificial Intelligence Profile (2024)", url:"https://doi.org/10.6028/NIST.AI.600-1"}
      ],
      checked:"2026-12"
    },
    {
      id:"ai-high-stakes-topics",
      title:"AI and high-stakes questions: health, law and money",
      aka:["AI medical advice", "AI legal advice", "AI financial advice", "chatbot health questions"],
      tags:["AI", "health", "law", "money"],
      summary:"How to recognize a question that is too serious for an AI answer, and how AI can still help you prepare for an expert.",
      levels:{
        starter:[
          {warn:"If someone is in danger, call your local emergency number. Don’t type the problem into a chatbot first."},
          "Some mistakes are small. Others can hurt your health, your rights or your savings. Before you use an AI answer, look for three signs.",
          {
            list:[
              "**It’s hard to undo:** a tablet, a signature, a missed deadline.",
              "**It depends on you:** your other medicines, your country, your contract.",
              "**You can’t check it:** you wouldn’t notice a mistake."
            ]
          },
          "With two or three signs, the answer should come from a doctor, a pharmacist, a lawyer, an adviser or an official page.",
          "AI can still help. Ask it to explain a word, or to list questions for your appointment. Then take the questions with you.",
          {key:"Use AI to prepare the question. Get the answer from someone who can ask you things and is responsible for the advice."}
        ],
        builder:[
          "**Safer requests** ask for words, questions and structure. **Risky requests** ask for a decision.",
          {
            table:[
              ["Risky", "Safer"],
              ["“Can I take these two medicines together?”", "“What should I ask a pharmacist about taking two medicines?”"],
              ["“Should I sign this contract?”", "“Explain *notice period* and *deposit* in simple words.”"],
              ["“Which loan is best for me?”", "“What costs should I compare when I look at loans?”"]
            ]
          },
          "**Say where you live** when you ask about rules, and then check your country’s official page. Laws, tax rules and even medicine names differ, and an answer may describe another country without telling you.",
          "**Leave out private details.** You can ask about a kind of contract without pasting yours.",
          "**At work,** a qualified person approves the serious lines. In a clinic, the nurse signs the medical part of a leaflet, and the office can write the rest. In a shop, the accountant confirms the tax line.",
          "**Tell the professional** that you used an AI tool, and what it said. It helps them to understand your question, and sometimes your problem.",
          "Experts can be expensive or hard to reach. Look for free help first: a pharmacist, a health phone line, a consumer advice office, a legal aid service, or the tax office’s own help page."
        ],
        pro:[
          "**The conversation is part of the system.** Bean and others (*Nature Medicine*, 2026) gave 1,298 adults in the UK short medical stories written for the study. The AI models alone, with the full story, named a fitting condition in 94.9% of cases. People using the same models did so in fewer than 34.5%, and the control group, who used their usual sources, did better. For choosing what to do, there was no clear difference between the groups.",
          "People often gave incomplete information, and the models offered a mix of right and wrong conditions. The authors conclude that tests with exam questions don’t predict what happens with real users. Limits: written stories and no real patients, ten common conditions, three models from 2024, and English speakers in one country.",
          "**One case.** In August 2025, doctors described a man of 60 who had replaced table salt with sodium bromide for about three months after a chat with ChatGPT, and who needed about three weeks in the hospital. The doctors did not have his chat, so the exact answer is unknown. A single case shows that something can happen, not how often.",
          "**Responsibility.** Makers of general AI tools usually say in their terms that the output is not professional advice. A doctor, a pharmacist or a lawyer has duties to you, and in many countries you can complain to an official body. Some software is approved as a medical device in some countries. That approval is for a named product and a named use, not for chat tools in general.",
          "**In organizations,** decide in advance which topics the tool may not answer, and what it should show instead: a phone number, a person, an official page. Test it with real users’ words. Test questions written by experts are too complete."
        ]
      },
      related:["checking-ai-output", "automation-bias-explained", "ai-chatbot-accuracy", "ai-privacy-disclosure"],
      read:[{book:"nistgai", where:"Section 2.2 “Confabulation”"}],
      sources:[
        {
          t:"Bean and others (2026), Reliability of LLMs as medical assistants for the general public, Nature Medicine 32(2)",
          url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12920132/"
        },
        {
          t:"Eichenberger, A., Thielke, S. and Van Buskirk, A. (2025), A Case of Bromism Influenced by Use of Artificial Intelligence, Annals of Internal Medicine: Clinical Cases 4(8)",
          url:"https://doi.org/10.7326/aimcc.2024.1260"
        },
        {
          t:"Live Science (August 2025), report on the bromism case",
          url:"https://www.livescience.com/health/food-diet/man-sought-diet-advice-from-chatgpt-and-ended-up-with-bromide-intoxication"
        },
        {t:"NIST AI 600-1: Generative Artificial Intelligence Profile (2024)", url:"https://doi.org/10.6028/NIST.AI.600-1"}
      ],
      checked:"2026-12"
    }
  ],
  terms:[
    {
      id:"ai-accountability",
      term:"Accountability (for AI output)",
      def:"Being the named person or organization that answers for a result, whatever tool helped to make it.",
      codex:"checking-ai-output"
    },
    {
      id:"checkable-claim",
      term:"Checkable claim",
      def:"A statement that is either right or wrong, and that a record or a source can settle: a number, a date, a name or a rule.",
      codex:"checking-ai-output"
    },
    {
      id:"source-support",
      term:"Source support",
      def:"Whether a source really says what a text claims. A source can exist and still not support the claim next to it.",
      codex:"checking-ai-output"
    },
    {
      id:"lost-nuance",
      term:"Lost nuance",
      def:"What happens when a summary drops a limit that matters, such as who, how sure, when or except. Each sentence may be true, and the whole still misleads.",
      codex:"checking-ai-output"
    },
    {
      id:"overgeneralization-ai",
      term:"Overgeneralization",
      def:"Turning a result about some people, once, into a claim about everyone, always.",
      codex:"checking-ai-output"
    },
    {
      id:"automation-bias",
      term:"Automation bias",
      def:"Giving too much weight to a computer’s suggestion. We accept its mistakes, or we miss what it doesn’t mention.",
      codex:"automation-bias-explained"
    },
    {
      id:"ai-audit",
      term:"Audit (of an AI tool)",
      def:"A regular look at a tool’s results, with a record of its mistakes, to see patterns and decide what to change.",
      codex:"three-minute-ai-check"
    },
    {
      id:"high-stakes-use",
      term:"High-stakes use",
      def:"Using AI where a small mistake can do serious harm, for example in health, law or money.",
      codex:"ai-high-stakes-topics"
    }
  ]
});
