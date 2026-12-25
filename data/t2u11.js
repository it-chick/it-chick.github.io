/* Track 2 · Unit 9 · Thinking in algorithms (redone Dec 2026: 7 lessons; shown order l1, l2, l3, l6, l4, l5, l7) */
ICA.addUnit({
  id:"t2u11",
  track:"t2",
  n:9,
  title:"Thinking in algorithms",
  icon:"🧩",
  blurb:"Plan before you code. In seven lessons you break a task into steps and write them as pseudocode or a flowchart. You search with linear and binary search, and sort by hand, in code and with sorted(). You count steps with small programs to see how fast code is, and name that speed with Big-O. Then you write functions that call themselves, and simulations that roll thousands of dice. Every lesson shows an example first, then asks you to type and run code yourself in the Python Lab.",
  goals:["Turn a real task into an algorithm by decomposition. Write it as pseudocode and as a flowchart. Trace it by hand with a trace table and edge cases", "Write linear and binary search in Python, count their checks, and explain why binary search needs sorted data", "Write nested loops, and sort with selection sort and insertion sort by hand and in code", "Use `sorted()`, `.sort()`, `reverse=True` and key functions with confidence, and explain what a stable sort keeps", "Count steps, time code with `time.perf_counter()`, and describe growth as O(1), O(log n), O(n), O(n log n) or O(n²), including hidden nested loops", "Write recursive functions with a base case, follow the call stack, and choose between recursion and a loop", "Estimate answers with random simulations, use a seed to repeat them, and question their assumptions"],
  read:[
    {book:"ics", where:"Chapter 2, Section 2.1 “Computational Thinking” (“Decomposition” and “Algorithm”); Chapter 3, “Data Structures and Algorithms”: Sections 3.2 “Algorithm Design and Discovery”, 3.3 “Formal Properties of Algorithms”, 3.4 “Algorithmic Paradigms” and 3.5 “Sample Algorithms by Problem” (“Searching” and “Sorting”)", note:"A university-level textbook: read for the big picture, and skip the parts on graphs and data structures you haven’t met."},
    {book:"thinkpy", where:"Chapter 5, “Conditionals and Recursion” (the recursion sections); Chapter 6, “Return Values” (recursion with return values); Chapter 7, “Iteration and Search”", note:"Each chapter is also a notebook you can run online."},
    {book:"missing", where:"Lecture “Debugging and Profiling”: the “Profiling” part", note:"For when you want to measure real programs; it goes well beyond this unit."}
  ],
  lessons:[
  /* ===================== LESSON 1 · From a task to steps (id l1) ===================== */
  {id:"t2u11-l1",
   title:"From a task to steps",
   minutes:90,
   hook:{q:"Which of these recipe steps could a computer **not** follow exactly as written?", options:["Repeat 3 times: stir for 10 seconds", "If the water is boiling, set the heat to low", "Add salt to taste", "Set a timer for 12 minutes"], answer:2, reveal:"“Add salt to taste” needs a person’s judgment: how much is that, and whose taste? A computer needs steps that are exact, leave nothing to guess and finish. The other three are already that precise: a count, a yes-or-no test and a fixed time. This lesson is about turning everyday tasks into steps that precise, which is what an algorithm is."},
   goals:["Say what an algorithm is, and what makes one good: a clear input and output, precise steps, an end, and correct results", "Break a real task into smaller steps (decomposition) until each step is something Python can do", "Write an algorithm as pseudocode and as a flowchart, using the standard flowchart shapes", "Trace an algorithm by hand with a trace table, and test it on edge cases such as an empty list or all-negative numbers"],
   learn:[
      {h:"What an algorithm is", body:[
          {lead:"An algorithm is a precise, step-by-step method for solving a problem. Anyone (or anything) that follows it gets the same result."},
          "For everything in this unit, you need only the Python Lab and a pencil and paper (or a notes app).",
          "You follow algorithms every day: a recipe, the steps to restart a router, the way you look up a word in a paper dictionary. In computing, an [[alg-algorithm|algorithm]] is the plan, and a program is that plan written in one particular language. The same algorithm can be written in Python, in JavaScript (Unit 4) or in plain English. It is still the same method.",
          "A good algorithm has four qualities:",
          {table:[
              ["Quality", "What it means", "Recipe example"],
              ["Clear input and output", "It says what it starts with and what it produces", "Ingredients in; a cake out"],
              ["Precise steps", "Every step means exactly one thing", "“Bake 25 minutes at 180 °C”, not “bake until done-ish”"],
              ["It finishes", "It always stops after a limited number of steps", "“Stir 20 times”, not “keep stirring”"],
              ["Correct", "It gives the right output for every allowed input, including the ones you did not try", "Works for one cake or four"]
            ]},
          "Why learn this? Writing code is mostly *thinking* before typing. When a program goes wrong, the cause is often not a typo but a gap in the plan: a vague step, or a case nobody thought of. This unit is about planning methods and judging them. You will learn how computers search and sort, how to tell whether a method will be fast enough, and how a function can call itself.",
          "Everything in this unit uses the Python from Unit 8: lists, `for` and `while` loops, `if`, and functions with `return`. Each new piece of Python is explained where it first appears.",
          {key:"An algorithm is the method; a program is the method written in one language. Plan the method first."}
        ]},
      {h:"Decomposition: from a big task to small steps", body:[
          "Big tasks feel impossible until you split them. [[alg-decomposition|Decomposition]] means breaking a problem into smaller parts, then breaking those parts down again, until each piece is small enough to do directly. You already do this when you plan a trip: travel, somewhere to stay, what to pack.",
          "Here is a real task. Oluwaseun keeps the accounts for a community choir. Every month he wants to remind the members who haven’t paid their fees. Broken down, it looks like this:",
          {fig:"<svg viewBox=\"0 0 340 484\"><defs><marker id=\"t2u11-l1-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><path class=\"d-ink\" d=\"M24,54 L24,366\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"10\" y=\"8\" width=\"320\" height=\"46\" rx=\"7\" stroke-width=\"1.5\"/><text x=\"20\" y=\"28\">Remind members who</text><text x=\"20\" y=\"44\">haven’t paid this month</text><rect class=\"d-panel\" x=\"50\" y=\"74\" width=\"280\" height=\"36\" rx=\"7\" stroke-width=\"1.5\"/><text x=\"60\" y=\"97\">1. Get the list of members</text><path class=\"d-ink\" d=\"M24,92 L46,92\" stroke-width=\"1.5\" marker-end=\"url(#t2u11-l1-a)\"/><rect class=\"d-panel\" x=\"50\" y=\"120\" width=\"280\" height=\"36\" rx=\"7\" stroke-width=\"1.5\"/><text x=\"60\" y=\"143\">2. Get this month’s payments</text><path class=\"d-ink\" d=\"M24,138 L46,138\" stroke-width=\"1.5\" marker-end=\"url(#t2u11-l1-a)\"/><rect class=\"d-lup\" x=\"50\" y=\"166\" width=\"280\" height=\"36\" rx=\"7\" stroke-width=\"1.5\"/><text x=\"60\" y=\"189\">3. Find who is missing</text><path class=\"d-ink\" d=\"M24,184 L46,184\" stroke-width=\"1.5\" marker-end=\"url(#t2u11-l1-a)\"/><rect class=\"d-sage\" x=\"100\" y=\"212\" width=\"230\" height=\"30\" rx=\"7\" stroke-width=\"1.5\"/><text x=\"110\" y=\"232\">For each member:</text><path class=\"d-ink\" d=\"M76,202 L76,227 L96,227\" stroke-width=\"1.5\" marker-end=\"url(#t2u11-l1-a)\"/><rect class=\"d-sage\" x=\"100\" y=\"252\" width=\"230\" height=\"46\" rx=\"7\" stroke-width=\"1.5\"/><text x=\"110\" y=\"272\">Is the name in the</text><text x=\"110\" y=\"288\">payments list?</text><path class=\"d-ink\" d=\"M76,227 L76,275 L96,275\" stroke-width=\"1.5\" marker-end=\"url(#t2u11-l1-a)\"/><rect class=\"d-sage\" x=\"100\" y=\"308\" width=\"230\" height=\"30\" rx=\"7\" stroke-width=\"1.5\"/><text x=\"110\" y=\"328\">If not, keep it</text><path class=\"d-ink\" d=\"M76,275 L76,323 L96,323\" stroke-width=\"1.5\" marker-end=\"url(#t2u11-l1-a)\"/><rect class=\"d-panel\" x=\"50\" y=\"348\" width=\"280\" height=\"36\" rx=\"7\" stroke-width=\"1.5\"/><text x=\"60\" y=\"371\">4. Remind each one</text><path class=\"d-ink\" d=\"M24,366 L46,366\" stroke-width=\"1.5\" marker-end=\"url(#t2u11-l1-a)\"/><rect class=\"d-sage\" x=\"100\" y=\"394\" width=\"230\" height=\"46\" rx=\"7\" stroke-width=\"1.5\"/><text x=\"110\" y=\"414\">print() a message</text><text x=\"110\" y=\"430\">(or an email later)</text><path class=\"d-ink\" d=\"M76,384 L76,417 L96,417\" stroke-width=\"1.5\" marker-end=\"url(#t2u11-l1-a)\"/><text class=\"s\" x=\"10\" y=\"458\">Stop when each box is one thing</text><text class=\"s\" x=\"10\" y=\"474\">Python can do: a list, a loop, an if.</text></svg>", alt:"A tree. The big task at the top is “Remind members who haven’t paid this month”. It splits into four steps: 1, get the list of members; 2, get this month’s payments; 3, find who is missing; 4, remind each one. Step 3 splits further into: for each member; is the name in the payments list; if not, keep it. Step 4 splits into: print() a message, or an email later. A note says to stop when each box is one thing Python can do: a list, a loop, an if.", cap:"Keep splitting until every box is one thing Python can do."},
          "The boxes at the bottom match Python you already know from {{py-lists|Unit 8}}: a list of members, a list of payments, a `for` loop, an `in` test and `print()`. That is the sign you have split the task far enough. Here is step 3 as Python:",
          {code:['members = ["Amara", "Kenji", "Lucía", "Priya"]','paid = ["Kenji", "Priya"]','','for name in members:','    if name not in paid:','        print(name, "has not paid")'].join("\n"), lang:"py", label:"Who hasn’t paid?", pylab:"pl-hello"},
          {ex:"Amara has not paid\nLucía has not paid", label:"What it prints", mono:true},
          {list:["The loop takes each name in `members` in turn.", "`not in` is True when the name is missing from `paid`. Kenji and Priya are in `paid`, so they are skipped.", "Only the missing names reach `print()`."]},
          {tip:"If you can’t see how to write a step in code, it isn’t small enough yet. Break it down again."},
          {h:"Your turn 1"},
          "Use the Lab’s **Scratchpad**, as in Unit 8. **Try in Python Lab** on the code above opens it with that code already in it. Here, press **Clear** and type it yourself. The Lab indents for you after a colon, so **don’t type the spaces at the start of a line**. Inside an indent, **⌫** removes four spaces at a time. Type it key by key, then press **▶ Run**. Tap **‹ Back to the lesson** at the top to return.",
          {ol:["Type `members = [\"Amara\", \"Kenji\", \"Lucía\", \"Priya\", \"Tomás\"]` and press [[kbd:Enter]].", "Type `paid = [\"Kenji\", \"Tomás\"]` and press [[kbd:Enter]] twice.", "Type `for name in members:` and press [[kbd:Enter]]. The Lab adds four spaces.", "Type `if name not in paid:` and press [[kbd:Enter]]. The Lab adds four more spaces.", "Type `print(name, \"has not paid\")`."]},
          "Press **▶ Run**. Tomás has joined the list and paid, so you should see:",
          {ex:"Amara has not paid\nLucía has not paid\nPriya has not paid", label:"Expected output", mono:true},
          "If you see an `IndentationError`, check that `for` starts at the left edge and that each line after a colon is indented one more step."
        ]},
      {h:"Pseudocode: the plan in plain words", body:[
          "Before writing real code, it helps to write the steps in [[alg-pseudocode|pseudocode]]: a halfway language between English and code. No computer runs it, and it has no strict rules. It is for people: you, a classmate, a colleague. You write the logic without worrying about colons, brackets or exact function names.",
          "Here is an algorithm to find the largest number in a list, in pseudocode:",
          {ex:"SET biggest TO the first number in the list\nFOR EACH number n IN the list\n    IF n > biggest THEN\n        SET biggest TO n\nRETURN biggest", label:"Pseudocode: find the largest", mono:true},
          "And the same algorithm in Python:",
          {code:['def largest(numbers):','    biggest = numbers[0]','    for n in numbers:','        if n > biggest:','            biggest = n','    return biggest','','print(largest([4, 9, 2, 9, 7]))','print(largest([-5, -2, -8]))'].join("\n"), lang:"py", label:"largest.py", pylab:"pl-hello"},
          {ex:"9\n-2", label:"What it prints", mono:true},
          {ol:["`biggest = numbers[0]` starts with the first number. `numbers[0]` is the item at position 0.", "The loop looks at every number in turn.", "If a number is bigger than the biggest so far, it becomes the new `biggest`.", "After the loop, `return biggest` hands back the answer. It is not indented under the `for`, so it runs once, after every number has been checked."]},
          "Common pseudocode habits: capital keywords such as SET, IF, FOR EACH, REPEAT and RETURN; indentation to show which steps belong inside a loop or a decision; one action per line. Courses and books use slightly different words. That is normal. Each line just needs to mean one exact thing.",
          {h:"Your turn 2"},
          "Type `largest.py` in the Scratchpad. Watch the spaces: after a colon the Lab adds four, and [[kbd:Enter]] keeps the spaces of the line above.",
          {ol:["Type `def largest(numbers):` and press [[kbd:Enter]].", "Type `biggest = numbers[0]` and press [[kbd:Enter]].", "Type `for n in numbers:` and press [[kbd:Enter]].", "Type `if n > biggest:` and press [[kbd:Enter]].", "Type `biggest = n` and press [[kbd:Enter]].", "Tap **⌫** twice, so the cursor is four spaces in. Type `return biggest` and press [[kbd:Enter]].", "Tap **⌫** once, so the cursor is at the left edge. Type `print(largest([4, 9, 2, 9, 7]))`, press [[kbd:Enter]], and type `print(largest([-5, -2, -8]))`."]},
          "Press **▶ Run**. You should see `9` and then `-2`. Now add a third line, `print(largest([6]))`. A list with one number should give `6`.",
          {tip:"`>` and `<` are on the Lab’s key row above your keyboard."}
        ]},
      {h:"Flowcharts: the plan as a picture", body:[
          "A [[alg-flowchart|flowchart]] draws the same plan as shapes joined by arrows. It shows decisions and loops at a glance. The shapes have standard meanings:",
          {table:[
              ["Shape", "Means", "Example"],
              ["Rounded box", "Start or end", "“Start”, “End”"],
              ["Parallelogram (slanted box)", "Input or output", "“Get the list”, “Show biggest”"],
              ["Rectangle", "A step that does something", "“biggest = first number”"],
              ["Diamond", "A yes-or-no question; two arrows leave it", "“n > biggest?”"],
              ["Arrow", "What happens next", "Follow it to the next shape"]
            ]},
          {fig:"<svg viewBox=\"0 0 340 542\"><defs><marker id=\"t2u11-l1-b\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><rect class=\"d-gold\" x=\"70\" y=\"8\" width=\"100\" height=\"34\" rx=\"17\" stroke-width=\"1.5\"/><text x=\"120\" y=\"30\" text-anchor=\"middle\">Start</text><path class=\"d-ink\" stroke-width=\"2\" marker-end=\"url(#t2u11-l1-b)\" d=\"M120,42 L120,62\"/><path class=\"d-lup\" d=\"M60,66 L195,66 L180,104 L45,104 Z\" stroke-width=\"1.5\"/><text x=\"120\" y=\"90\" text-anchor=\"middle\">Get the list</text><path class=\"d-ink\" stroke-width=\"2\" marker-end=\"url(#t2u11-l1-b)\" d=\"M120,104 L120,124\"/><rect class=\"d-panel\" x=\"35\" y=\"128\" width=\"170\" height=\"40\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"120\" y=\"146\" text-anchor=\"middle\">biggest =</text><text x=\"120\" y=\"162\" text-anchor=\"middle\">first number</text><path class=\"d-ink\" stroke-width=\"2\" marker-end=\"url(#t2u11-l1-b)\" d=\"M120,168 L120,190\"/><path class=\"d-gold\" d=\"M120,194 L200,236 L120,278 L40,236 Z\" stroke-width=\"1.5\"/><text x=\"120\" y=\"233\" text-anchor=\"middle\">Numbers</text><text x=\"120\" y=\"249\" text-anchor=\"middle\">left?</text><path class=\"d-ink\" stroke-width=\"2\" marker-end=\"url(#t2u11-l1-b)\" d=\"M120,278 L120,306\"/><text class=\"s\" x=\"126\" y=\"296\">yes</text><rect class=\"d-panel\" x=\"45\" y=\"310\" width=\"150\" height=\"34\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"120\" y=\"332\" text-anchor=\"middle\">n = next number</text><path class=\"d-ink\" stroke-width=\"2\" marker-end=\"url(#t2u11-l1-b)\" d=\"M120,344 L120,366\"/><path class=\"d-gold\" d=\"M120,370 L200,412 L120,454 L40,412 Z\" stroke-width=\"1.5\"/><text x=\"120\" y=\"417\" text-anchor=\"middle\">n &gt; biggest?</text><path class=\"d-ink\" stroke-width=\"2\" marker-end=\"url(#t2u11-l1-b)\" d=\"M120,454 L120,482\"/><text class=\"s\" x=\"126\" y=\"472\">yes</text><rect class=\"d-sage\" x=\"55\" y=\"486\" width=\"130\" height=\"34\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"120\" y=\"508\" text-anchor=\"middle\">biggest = n</text><path class=\"d-ink\" d=\"M55,503 L14,503 L14,236\" stroke-width=\"2\"/><path class=\"d-ink\" stroke-width=\"2\" marker-end=\"url(#t2u11-l1-b)\" d=\"M14,236 L38,236\"/><path class=\"d-ink\" d=\"M40,412 L14,412\" stroke-width=\"2\"/><text class=\"s\" x=\"20\" y=\"406\">no</text><text class=\"s\" x=\"18\" y=\"452\">loop</text><text class=\"s\" x=\"18\" y=\"466\">back</text><path class=\"d-ink\" d=\"M200,236 L278,236\" stroke-width=\"2\"/><path class=\"d-ink\" stroke-width=\"2\" marker-end=\"url(#t2u11-l1-b)\" d=\"M278,236 L278,306\"/><text class=\"s\" x=\"206\" y=\"230\">no</text><path class=\"d-lup\" d=\"M236,310 L332,310 L320,362 L224,362 Z\" stroke-width=\"1.5\"/><text x=\"278\" y=\"333\" text-anchor=\"middle\">Show</text><text x=\"278\" y=\"349\" text-anchor=\"middle\">biggest</text><path class=\"d-ink\" stroke-width=\"2\" marker-end=\"url(#t2u11-l1-b)\" d=\"M278,362 L278,386\"/><rect class=\"d-gold\" x=\"238\" y=\"390\" width=\"80\" height=\"34\" rx=\"17\" stroke-width=\"1.5\"/><text x=\"278\" y=\"412\" text-anchor=\"middle\">End</text></svg>", alt:"A flowchart. Start, then a parallelogram “Get the list”, then a rectangle “biggest = first number”, then a diamond “Numbers left?”. If yes: a rectangle “n = next number”, then a diamond “n > biggest?”. If yes: a rectangle “biggest = n”. Both that rectangle and the “no” arrow from “n > biggest?” lead back up to “Numbers left?”: this is the loop. If “Numbers left?” is no, a parallelogram “Show biggest”, then End.", cap:"The “find the largest” algorithm as a flowchart. The arrow going back up is the loop."},
          "Follow the arrows with the list `[4, 9, 2]`. The loop is the arrow that goes **back up**: after each number, the flowchart returns to “Numbers left?” until the answer is no. Every loop in code becomes an arrow pointing backward, and every `if` becomes a diamond.",
          "Pseudocode or flowchart? Pseudocode is quicker to write and closer to real code. Flowcharts make branches easier to see, so they are popular in school courses and for explaining a process to people who don’t read code. Draw them on paper or in any free diagram app."
        ]},
      {h:"Tracing by hand", body:[
          "To check an algorithm without a computer, **trace** it: follow the steps one at a time and write down every variable’s value as it changes. A [[alg-trace-table|trace table]] has one column per variable and one row per step. Here is `largest([4, 9, 2, 9, 7])`:",
          {table:[
              ["Step", "n", "n > biggest?", "biggest"],
              ["Start", "–", "–", "4"],
              ["1", "4", "no", "4"],
              ["2", "9", "yes", "9"],
              ["3", "2", "no", "9"],
              ["4", "9", "no: 9 is not more than 9", "9"],
              ["5", "7", "no", "9"]
            ]},
          "The function returns 9. Look at step 4: the second 9 doesn’t replace the first, because `>` means *strictly* greater, not “greater or equal”. Tracing shows details like that, which your eyes skip when you only read the code.",
          "Tracing is how you answer “what does this code print?” questions, and it is how you find bugs in your head before you run anything. Go slowly: bugs hide in the steps you skip. Many people trace with a pencil and a sheet of paper next to the screen.",
          {h:"Your turn 3"},
          "First, on paper, draw a trace table with the columns **n** and **biggest**, and trace `largest([3, 8, 5])`. Write one row for each number.",
          "Then let Python show you its own trace. In the Scratchpad, add one line to your `largest` function: put the cursor at the end of the line `biggest = n`, press [[kbd:Enter]], tap **⌫** once, and type `print(n, biggest)`. The new line must line up with `if`, so it runs once for every number. Change the `print` lines at the bottom to just `print(largest([3, 8, 5]))`, and press **▶ Run**.",
          {ex:"3 3\n8 8\n5 8\n8", label:"Expected output", mono:true},
          "Each of the first three lines is one row of your trace table: the number, then `biggest` after that step. The last line is the answer. Does your paper table match? Printing the values inside a loop like this is the quickest way to trace real code."
        ]},
      {h:"Testing the plan: edge cases", body:[
          "An algorithm must be correct for **every** allowed input. A friendly example is not enough, so test it on [[edge-case|edge cases]]: the smallest, emptiest or strangest inputs. For “find the largest”, try:",
          {list:["**All negative numbers**, `[-5, -2, -8]`. Our version gives -2: correct.", "**One number**, `[6]`. The loop runs once and returns 6.", "**Ties**, `[9, 9]`. It returns 9: fine.", "**An empty list**, `[]`. `numbers[0]` fails with `IndexError: list index out of range`, because there is no position 0. Decide what should happen and write that into the plan."]},
          "Here is a version many beginners write. It looks fine on the friendly example:",
          {code:['def largest(numbers):','    biggest = 0          # the bug is here','    for n in numbers:','        if n > biggest:','            biggest = n','    return biggest','','print(largest([4, 9, 2, 9, 7]))','print(largest([-5, -2, -8]))'].join("\n"), lang:"py", label:"A plan with a hidden bug", pylab:"pl-hello"},
          {ex:"9\n0", label:"What it prints", mono:true},
          "The second answer is **0**, a number that isn’t even in the list. The bug is in the plan, not in the Python. Starting at 0 assumes that at least one number is bigger than 0. Starting with the first item assumes nothing. {{debugging-strategies|Unit 10}} shows how to hunt bugs like this, and {{testing-basics|Unit 11}} how to write tests that try edge cases automatically.",
          {warn:"Two tests that pass prove only that those two inputs work. Always add an empty input, a single item and the extremes (very large, negative, ties) before you trust an algorithm."},
          {h:"Your turn 4"},
          "Make `largest` safe for an empty list: it should return `None` (Python’s “no value” from Unit 8) instead of crashing. In the Scratchpad, press **Clear** and type this version:",
          {ol:["Type `def largest(numbers):` and press [[kbd:Enter]].", "Type `if len(numbers) == 0:` and press [[kbd:Enter]].", "Type `return None` and press [[kbd:Enter]].", "Tap **⌫** once. Type `biggest = numbers[0]` and press [[kbd:Enter]].", "Type the rest of the function as in Your turn 2: `for n in numbers:`, `if n > biggest:`, `biggest = n`, then tap **⌫** twice, type `return biggest` and press [[kbd:Enter]].", "Tap **⌫** once, then type `print(largest([6]))` and `print(largest([]))` on two lines."]},
          {code:['def largest(numbers):','    if len(numbers) == 0:','        return None','    biggest = numbers[0]','    for n in numbers:','        if n > biggest:','            biggest = n','    return biggest','','print(largest([6]))','print(largest([]))'].join("\n"), lang:"py", label:"What your code should look like", pylab:"pl-hello"},
          "Press **▶ Run**. You should see `6` and then `None`. The new `if` is checked first, so an empty list never reaches `numbers[0]`. To see the crash for yourself, delete the two lines of the `if` and run it again: you get `IndexError` on line 2.",
          {lab:"pl-runmax", t:"Python Lab: Highest so far"}
        ]},
      {h:"Common misconceptions", body:[
          {list:["**“Algorithms are a computer thing.”** Any precise method is one: long division, a knitting pattern, a fire-drill plan. Computers just need them extra precise.", "**“If it works on my example, it’s correct.”** One example proves very little. Try the edge cases: empty, one item, negatives, ties, the biggest allowed size.", "**“Pseudocode must follow exact rules.”** It must be clear, not official. Use the habits your course or team uses.", "**“Flowcharts are old-fashioned, so skip them.”** They are still a common way to explain decisions to people who don’t read code, and drawing one often shows a missing branch.", "**“Tracing is a waste of time when I can just run it.”** Running shows *what* happens; tracing shows *why*. You need both."]}
        ]}
    ],
   try:[
      {id:"t2u11-l1-x1", type:"sort", after:0, q:"Ana is writing steps for a program. Which instructions are precise enough for a computer to follow?", buckets:["Precise enough", "Too vague"], items:[
          {t:"Repeat 10 times: add 1 to `count`", b:0, why:"The computer knows how many times to repeat and what to do each time, so it doesn’t have to guess."},
          {t:"Keep going until it looks finished", b:1, why:"Only a person can judge whether something “looks finished”. Say what finished means, such as “until the list is empty”."},
          {t:"If the total is over 100, print “Too high”", b:0, why:"The test has a yes-or-no answer and a clear number, and the step says what to print."},
          {t:"Choose a good name for the file", b:1, why:"A computer doesn’t know what a “good” name is. You could write “name it with today’s date, such as 2026-11-20.txt”."},
          {t:"Add up all the numbers in the list", b:0, why:"The list has an end and there’s only one right total. Python’s `sum()` can do this."},
          {t:"Sort the photos sensibly", b:1, why:"“Sensibly” could mean by date, by name or by size. A computer needs you to spell out the rule."}
        ]},
      {id:"t2u11-l1-x2", type:"order", after:1, q:"Mei wants a program that lists which of her plants need water today. Put the decomposed steps in a sensible order.", items:[
          {t:"Store each plant with the date it was last watered and how many days it can go without", why:"All the other steps use this data, so you have to store it first."},
          {t:"For each plant, work out how many days have passed since that stored date", why:"This step is a loop over the plants. It uses the stored dates, so it has to come after the first step."},
          {t:"If that’s more than the plant’s limit, add it to a “needs water” list", why:"The program makes this decision inside the loop, once for each plant."},
          {t:"Print the “needs water” list", why:"Print the list last, when the loop has checked every plant."}
        ]},
      {id:"t2u11-l1-x3", type:"match", after:3, q:"Match each flowchart shape with what it means.", pairs:[
          ["Rounded box", "Start or end", "Every flowchart begins and ends with a rounded box."],
          ["Diamond", "A yes-or-no question", "Two arrows leave a diamond, one for yes and one for no. In code, it’s an `if` or a loop condition."],
          ["Parallelogram", "Input or output", "A parallelogram shows data coming in (like `input()`) or going out (like `print()`)."],
          ["Rectangle", "A step that does something", "Rectangles hold calculations and assignments, such as `biggest = n`."],
          ["An arrow pointing back up", "A loop", "The arrow takes you back to an earlier step, so the steps in between are repeated."]
        ]},
      {id:"t2u11-l1-x7", type:"mcq", after:3, q:"In a flowchart, the arrow from the last box leads back up to a diamond that asks “More rows?”. What does this become in Python?", options:[
          {t:"An `if` with no `else`", why:"An `if` runs its block once at most. Here the arrow goes back and the question is asked again, so the block can run many times."},
          {t:"A loop, such as `for row in rows:` or a `while` loop", ok:true, why:"A loop goes back and asks its question again. The diamond is the loop’s condition: the program carries on while there are more rows."},
          {t:"The end of the program", why:"The end is a rounded box with no arrow leaving it. This arrow leads back to the diamond, so the program keeps going."},
          {t:"An error, because arrows should only point down", why:"Arrows can point in any direction. An arrow pointing back up is the standard way to draw repetition."}
        ]},
      {id:"t2u11-l1-x4", type:"number", after:4, q:"Trace this by hand. What does it print?\n\n`def count_over(values, limit):`\n`    count = 0`\n`    for v in values:`\n`        if v > limit:`\n`            count += 1`\n`    return count`\n\n`print(count_over([12, 30, 18, 30, 45], 18))`", answer:3, tol:0, unit:"", why:"Check each value against 18 with `>`: 12 no, 30 yes (1), 18 no (18 is not *more* than 18), 30 yes (2), 45 yes (3). It prints **3**.", wrongs:[
          {v:4, tol:0, why:"You counted 18 too, as if the test were `>=`. The sign `>` means strictly greater, so 18 doesn’t count."},
          {v:5, tol:0, why:"You counted every value. Only the values that pass the `if` add 1."},
          {v:2, tol:0, why:"Did you skip one 30, or the 45? The loop visits every item, so each 30 counts separately."}
        ]},
      {id:"t2u11-l1-x5", type:"spot", after:5, q:"Tomás wrote pseudocode to find the **cheapest** price in a list of prices (all above 0). Tap every line with a bug.", ask:"a bug", mono:true, parts:[
          {t:"SET cheapest TO 0", flag:true, why:"Starting at 0 is a bug. Once the test is fixed to `<`, no price is below 0, so the answer would always be 0. Start with the first price instead."},
          "\n",
          {t:"FOR EACH price p IN prices", flag:false, why:"This line is fine, because the loop has to look at every price."},
          "\n    ",
          {t:"IF p > cheapest THEN", flag:true, why:"This test keeps the bigger price, so it finds the most expensive one. To find the cheapest, test `p < cheapest`."},
          "\n        ",
          {t:"SET cheapest TO p", flag:false, why:"This line is fine. When a cheaper price turns up, the program has to remember it."},
          "\n",
          {t:"RETURN cheapest", flag:false, why:"This line is fine. It comes after the loop, so every price is checked before the answer is returned."}
        ]},
      {id:"t2u11-l1-x6", type:"mcq", after:5, q:"Kenji wrote `average(numbers)`, which returns `sum(numbers) / len(numbers)`. He tested it with `[2, 4, 6]` and got 4.0. Which extra test is **most** likely to reveal a problem?", options:[
          {t:"An empty list, `[]`", ok:true, why:"`len([])` is 0, so the function divides by zero and stops with a `ZeroDivisionError`. Kenji’s plan needs to say what an empty list should give."},
          {t:"`[10, 20, 30]`", why:"This list is a lot like the first one. It will pass, and Kenji will learn almost nothing new."},
          {t:"`[2, 4, 6]` again, to be sure", why:"The same input gives the same answer every time. Kenji needs *different* inputs, especially edge cases."},
          {t:"A list of five different positive whole numbers", why:"Five positive whole numbers are still a typical, easy case. Edge cases are lists that are empty or have a single item, or numbers that are negative or extreme."}
        ]},
      {id:"t2u11-l1-x8", type:"explain", after:5, q:"A “find the largest number” function starts with `biggest = 0`, then checks each number. Explain why it gives the wrong answer for `[-5, -2, -8]`, how to fix the plan, and how testing could have caught it.", hint:"What does starting at 0 assume about the numbers?", model:"Starting at 0 assumes that at least one number in the list is bigger than 0. With `[-5, -2, -8]`, no number beats 0. So the function returns 0, which isn’t even in the list. The right answer is -2. The bug is in the plan, not the Python. The fix is to start with the first item, `biggest = numbers[0]`. This assumes nothing about the values. It also shows why an algorithm must be tested on edge cases, not just a friendly example. Test all negatives, a single item, ties, and an empty list. For an empty list, you must decide what should happen.", points:["Says starting at 0 assumes some number is bigger than 0", "Says the function returns 0 for all-negative lists", "Fixes it by starting with the first item", "Says to test edge cases such as negatives, one item or an empty list"]}
    ],
   apply:{intro:"Plan before you code. You need paper and a pencil (or any notes app) and the Python Lab.", tasks:[
        {t:"Decompose a task from your own life", how:["Pick a small repetitive task you do: splitting a bill, checking which library books are due, planning a weekly shopping list.", "Write the big task at the top of a page. Split it into 3 to 5 steps. Split any step you can’t picture as code again.", "Stop when each step is something Python can do: a list, a loop, an `if`, a sum, a `print()`."], write:"Paste your decomposition as an indented outline."},
        {t:"Smallest: pseudocode, Python and a trace", how:["Write pseudocode for **find the smallest number in a list**, starting from the first number (not 0).", "In the Scratchpad, write a function `smallest(numbers)`. Type it like `largest` in Your turn 2, with `least` instead of `biggest` and `<` instead of `>`.", "Before you run it, trace `smallest([8, 5, 9, 2, 6])` on paper with the columns n and least.", "Add `print(smallest([7, 3, 9, 3]))` and `print(smallest([-1, -6, -2]))` and run. Expected: `3` and `-6`. Then check `smallest([8, 5, 9, 2, 6])` against your trace: it should give `2`."], write:"Paste your pseudocode, your trace table and your Python, with the outputs."}
      ], proof:"A decomposed task of your own. A “smallest number” algorithm as pseudocode and Python, with a trace table that matches Python’s output."},
   read:[
      {book:"ics", where:"Chapter 2, Section 2.1 “Computational Thinking”: the parts “Decomposition” and “Algorithm” (pseudocode and flowcharts)", note:"Written for computer science students, so it moves faster; the figures comparing pseudocode and a flowchart are worth a look."},
      {book:"ics", where:"Chapter 3, Section 3.2 “Algorithm Design and Discovery”: “Algorithmic Problem Solving” and “Modeling”"}
    ]
  },
  /* ===================== LESSON 2 · Searching (id l2) ===================== */
  {id:"t2u11-l2",
   title:"Searching: linear and binary search",
   minutes:90,
   hook:{q:"Hana thinks of a whole number from 1 to 100. You guess, and she says “higher” or “lower”. With the best strategy, how many guesses do you need at most?", options:["7", "10", "50", "100"], answer:0, reveal:"Seven is always enough. Guess the middle (50), and whatever she says, half the numbers are ruled out. Keep guessing the middle of what’s left: 100 possibilities shrink to 50, 25, 12, 6, 3, 1, so the seventh guess at the latest is right. This trick is called binary search, and it only works because the numbers are in order. This lesson compares it with the simple way: checking one at a time."},
   goals:["Write a linear search in Python and count how many checks it needs in the best and worst case", "Explain binary search, carry it out by hand, and write it with `low`, `high` and `mid`", "Work out the most checks binary search needs for a list of a given size, and say why doubling the list adds only one check", "Explain why binary search needs sorted data, and choose between linear search, binary search and a dictionary for a real task"],
   learn:[
      {h:"The search problem", body:[
          {lead:"Searching means answering “is it there, and where?” It is one of the jobs computers do most."},
          "Your contacts app finds a name as you type. A spell checker looks up every word you write. A script that reads a spreadsheet (Unit 10) might need the row for one customer. Each one is a **search**: given a collection and a target, find the target’s position, or report that it isn’t there.",
          "Python can already do this for you. From Unit 8 you know `in`, which answers yes or no. Lists also have `.index()`, which gives a position:",
          {code:['shelf = ["maps", "poetry", "cooking", "history"]','print("history" in shelf)','print(shelf.index("history"))','print(shelf.index("science"))'].join("\n"), lang:"py", label:"Searching with in and .index()", pylab:"pl-hello"},
          {ex:"True\n3\nValueError on line 4\nPython says: list.index(x): x not in list", label:"What the Lab shows", mono:true},
          "“history” is at position 3, because positions start at 0. If the item isn’t there, `.index()` stops the program with a `ValueError`. (The Lab runs Python 3.14. Python 3.13 and older word the message differently: `'science' is not in list`.)",
          {h:"Your turn 1"},
          "Type the four lines in the Scratchpad and press **▶ Run**. You should see `True`, `3` and the `ValueError`. Then change line 4 to `print(shelf.index(\"maps\"))` and run again. You should see `0` instead of the error.",
          "But **how** do `in` and `.index()` find the item? There are two classic methods. For a big collection, one can be thousands of times faster than the other."
        ]},
      {h:"Linear search: one at a time", body:[
          "[[alg-linear-search|Linear search]] is what you would do with a shuffled pile of letters. Look at the first, then the next, and so on. Stop when you find the one you want or run out.",
          "To write it, the loop needs each item’s **position** as well as the item. `range(len(items))` gives the positions: `len(shelf)` is the number of items, and `range()` counts from 0 up to, but not including, that number. Then `shelf[i]` is the item at position `i`:",
          {code:['shelf = ["maps", "poetry", "cooking"]','print(len(shelf))','for i in range(len(shelf)):','    print(i, shelf[i])'].join("\n"), lang:"py", label:"Positions and items", pylab:"pl-hello"},
          {ex:"3\n0 maps\n1 poetry\n2 cooking", label:"What it prints", mono:true},
          {h:"Your turn 2"},
          "Type the four lines above in the Scratchpad: after `for i in range(len(shelf)):` press [[kbd:Enter]] and the Lab adds the four spaces. Run it and compare with the output above. Then add `\"music\"` to the end of the list and run again: a fourth line, `3 music`, should appear. The loop adjusts by itself, because `len(shelf)` is now 4.",
          {h:"The search function"},
          "Now the search itself:",
          {code:['def linear_search(items, target):','    for i in range(len(items)):','        if items[i] == target:','            return i','    return None','','shelf = ["maps", "poetry", "cooking", "history", "music"]','print(linear_search(shelf, "history"))','print(linear_search(shelf, "science"))'].join("\n"), lang:"py", label:"linear_search.py", pylab:"pl-hello"},
          {ex:"3\nNone", label:"What it prints", mono:true},
          {list:["`return i` stops the function the moment the target turns up. There is no point checking the rest.", "`return None` is **after** the loop, not inside it. The function can only say “not found” once every item has been checked.", "`None` is Python’s “no value” (Unit 8). It is safer than a number: `0` is a real position (the first item), and so is `-1` (the last item)."]},
          "The code that calls the function can test for “not found” with `is None`. `is None` is the usual way to ask whether a value is `None`:",
          {code:['position = linear_search(shelf, "maps")','if position is None:','    print("Not on the shelf")','else:','    print("Found at position", position)'].join("\n"), lang:"py", label:"Testing for None (add below the code above)"},
          {ex:"Found at position 0", label:"What the new lines print", mono:true},
          "Here `position` is 0. A plain `if position:` would treat 0 as “nothing” (Unit 8: zero counts as False) and print the wrong message. `is None` tells “not found” apart from position 0.",
          "How much work is a linear search? Count the **checks** (the `==` comparisons):",
          {table:[
              ["Case", "When it happens", "Checks for a list of n items"],
              ["Best case", "The target is first", "1"],
              ["Worst case", "The target is last, or not there at all", "n"],
              ["On average", "The target is somewhere in the list", "about n ÷ 2"]
            ]},
          "We usually care about the [[alg-worst-case|worst case]], because it is a promise: “it will never take more than this”. For linear search it is n checks, so a list twice as long can take twice as many. Python’s `in` and `.index()` work this way on lists.",
          {key:"Linear search works on any list, sorted or not, but it may have to look at every item."},
          {lab:"pl-find", t:"The **Linear search** challenge: write `find(items, target)` yourself"}
        ]},
      {h:"Binary search: halve it every time", body:[
          "Now picture a paper dictionary. To find “otter”, you don’t start at “aardvark”. You open it near the middle, see “map”, and know “otter” is in the second half, so the whole first half is gone in one look. Then you do the same with the half that is left.",
          "That is [[alg-binary-search|binary search]]. It only works when the items are **sorted**, because that is what lets one look rule out a whole half. The steps:",
          {ol:["Look at the middle item of the part that could still hold the target.", "If it is the target, you have found it.", "If the target is bigger, it can only be in the right half: throw the left half away (middle included).", "If the target is smaller, throw the right half away.", "Repeat with the half that is left. If nothing is left, the target isn’t there."]},
          {fig:"<svg viewBox=\"0 0 340 518\"><text x=\"10\" y=\"18\">Find 70 in 16 sorted numbers</text><text x=\"10\" y=\"44\">Check 1: low=0, high=15, mid=7</text><rect class=\"d-lup\" x=\"10\" y=\"54\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"28\" y=\"72\" text-anchor=\"middle\">3</text><rect class=\"d-lup\" x=\"50\" y=\"54\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"68\" y=\"72\" text-anchor=\"middle\">8</text><rect class=\"d-lup\" x=\"90\" y=\"54\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"108\" y=\"72\" text-anchor=\"middle\">12</text><rect class=\"d-lup\" x=\"130\" y=\"54\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"148\" y=\"72\" text-anchor=\"middle\">15</text><rect class=\"d-lup\" x=\"170\" y=\"54\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"188\" y=\"72\" text-anchor=\"middle\">21</text><rect class=\"d-lup\" x=\"210\" y=\"54\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"228\" y=\"72\" text-anchor=\"middle\">27</text><rect class=\"d-lup\" x=\"250\" y=\"54\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"268\" y=\"72\" text-anchor=\"middle\">34</text><rect class=\"d-gold\" x=\"290\" y=\"54\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"2\"/><text x=\"308\" y=\"72\" text-anchor=\"middle\">40</text><rect class=\"d-lup\" x=\"10\" y=\"84\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"28\" y=\"102\" text-anchor=\"middle\">46</text><rect class=\"d-lup\" x=\"50\" y=\"84\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"68\" y=\"102\" text-anchor=\"middle\">52</text><rect class=\"d-lup\" x=\"90\" y=\"84\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"108\" y=\"102\" text-anchor=\"middle\">58</text><rect class=\"d-lup\" x=\"130\" y=\"84\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"148\" y=\"102\" text-anchor=\"middle\">63</text><rect class=\"d-lup\" x=\"170\" y=\"84\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"188\" y=\"102\" text-anchor=\"middle\">70</text><rect class=\"d-lup\" x=\"210\" y=\"84\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"228\" y=\"102\" text-anchor=\"middle\">77</text><rect class=\"d-lup\" x=\"250\" y=\"84\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"268\" y=\"102\" text-anchor=\"middle\">85</text><rect class=\"d-lup\" x=\"290\" y=\"84\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"308\" y=\"102\" text-anchor=\"middle\">91</text><text class=\"s\" x=\"10\" y=\"130\">40 &lt; 70: drop the left half</text><text x=\"10\" y=\"160\">Check 2: low=8, high=15, mid=11</text><rect class=\"d-panel\" x=\"10\" y=\"170\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"28\" y=\"188\" text-anchor=\"middle\">3</text><rect class=\"d-panel\" x=\"50\" y=\"170\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"68\" y=\"188\" text-anchor=\"middle\">8</text><rect class=\"d-panel\" x=\"90\" y=\"170\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"108\" y=\"188\" text-anchor=\"middle\">12</text><rect class=\"d-panel\" x=\"130\" y=\"170\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"148\" y=\"188\" text-anchor=\"middle\">15</text><rect class=\"d-panel\" x=\"170\" y=\"170\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"188\" y=\"188\" text-anchor=\"middle\">21</text><rect class=\"d-panel\" x=\"210\" y=\"170\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"228\" y=\"188\" text-anchor=\"middle\">27</text><rect class=\"d-panel\" x=\"250\" y=\"170\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"268\" y=\"188\" text-anchor=\"middle\">34</text><rect class=\"d-panel\" x=\"290\" y=\"170\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"308\" y=\"188\" text-anchor=\"middle\">40</text><rect class=\"d-lup\" x=\"10\" y=\"200\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"28\" y=\"218\" text-anchor=\"middle\">46</text><rect class=\"d-lup\" x=\"50\" y=\"200\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"68\" y=\"218\" text-anchor=\"middle\">52</text><rect class=\"d-lup\" x=\"90\" y=\"200\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"108\" y=\"218\" text-anchor=\"middle\">58</text><rect class=\"d-gold\" x=\"130\" y=\"200\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"2\"/><text x=\"148\" y=\"218\" text-anchor=\"middle\">63</text><rect class=\"d-lup\" x=\"170\" y=\"200\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"188\" y=\"218\" text-anchor=\"middle\">70</text><rect class=\"d-lup\" x=\"210\" y=\"200\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"228\" y=\"218\" text-anchor=\"middle\">77</text><rect class=\"d-lup\" x=\"250\" y=\"200\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"268\" y=\"218\" text-anchor=\"middle\">85</text><rect class=\"d-lup\" x=\"290\" y=\"200\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"308\" y=\"218\" text-anchor=\"middle\">91</text><text class=\"s\" x=\"10\" y=\"246\">63 &lt; 70: drop the left half</text><text x=\"10\" y=\"276\">Check 3: low=12, high=15, mid=13</text><rect class=\"d-panel\" x=\"10\" y=\"286\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"28\" y=\"304\" text-anchor=\"middle\">3</text><rect class=\"d-panel\" x=\"50\" y=\"286\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"68\" y=\"304\" text-anchor=\"middle\">8</text><rect class=\"d-panel\" x=\"90\" y=\"286\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"108\" y=\"304\" text-anchor=\"middle\">12</text><rect class=\"d-panel\" x=\"130\" y=\"286\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"148\" y=\"304\" text-anchor=\"middle\">15</text><rect class=\"d-panel\" x=\"170\" y=\"286\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"188\" y=\"304\" text-anchor=\"middle\">21</text><rect class=\"d-panel\" x=\"210\" y=\"286\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"228\" y=\"304\" text-anchor=\"middle\">27</text><rect class=\"d-panel\" x=\"250\" y=\"286\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"268\" y=\"304\" text-anchor=\"middle\">34</text><rect class=\"d-panel\" x=\"290\" y=\"286\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"308\" y=\"304\" text-anchor=\"middle\">40</text><rect class=\"d-panel\" x=\"10\" y=\"316\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"28\" y=\"334\" text-anchor=\"middle\">46</text><rect class=\"d-panel\" x=\"50\" y=\"316\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"68\" y=\"334\" text-anchor=\"middle\">52</text><rect class=\"d-panel\" x=\"90\" y=\"316\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"108\" y=\"334\" text-anchor=\"middle\">58</text><rect class=\"d-panel\" x=\"130\" y=\"316\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"148\" y=\"334\" text-anchor=\"middle\">63</text><rect class=\"d-lup\" x=\"170\" y=\"316\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"188\" y=\"334\" text-anchor=\"middle\">70</text><rect class=\"d-gold\" x=\"210\" y=\"316\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"2\"/><text x=\"228\" y=\"334\" text-anchor=\"middle\">77</text><rect class=\"d-lup\" x=\"250\" y=\"316\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"268\" y=\"334\" text-anchor=\"middle\">85</text><rect class=\"d-lup\" x=\"290\" y=\"316\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text x=\"308\" y=\"334\" text-anchor=\"middle\">91</text><text class=\"s\" x=\"10\" y=\"362\">77 &gt; 70: drop the right half</text><text x=\"10\" y=\"392\">Check 4: low=12, high=12, mid=12</text><rect class=\"d-panel\" x=\"10\" y=\"402\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"28\" y=\"420\" text-anchor=\"middle\">3</text><rect class=\"d-panel\" x=\"50\" y=\"402\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"68\" y=\"420\" text-anchor=\"middle\">8</text><rect class=\"d-panel\" x=\"90\" y=\"402\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"108\" y=\"420\" text-anchor=\"middle\">12</text><rect class=\"d-panel\" x=\"130\" y=\"402\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"148\" y=\"420\" text-anchor=\"middle\">15</text><rect class=\"d-panel\" x=\"170\" y=\"402\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"188\" y=\"420\" text-anchor=\"middle\">21</text><rect class=\"d-panel\" x=\"210\" y=\"402\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"228\" y=\"420\" text-anchor=\"middle\">27</text><rect class=\"d-panel\" x=\"250\" y=\"402\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"268\" y=\"420\" text-anchor=\"middle\">34</text><rect class=\"d-panel\" x=\"290\" y=\"402\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"308\" y=\"420\" text-anchor=\"middle\">40</text><rect class=\"d-panel\" x=\"10\" y=\"432\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"28\" y=\"450\" text-anchor=\"middle\">46</text><rect class=\"d-panel\" x=\"50\" y=\"432\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"68\" y=\"450\" text-anchor=\"middle\">52</text><rect class=\"d-panel\" x=\"90\" y=\"432\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"108\" y=\"450\" text-anchor=\"middle\">58</text><rect class=\"d-panel\" x=\"130\" y=\"432\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"148\" y=\"450\" text-anchor=\"middle\">63</text><rect class=\"d-sage\" x=\"170\" y=\"432\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"2\"/><text x=\"188\" y=\"450\" text-anchor=\"middle\">70</text><rect class=\"d-panel\" x=\"210\" y=\"432\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"228\" y=\"450\" text-anchor=\"middle\">77</text><rect class=\"d-panel\" x=\"250\" y=\"432\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"268\" y=\"450\" text-anchor=\"middle\">85</text><rect class=\"d-panel\" x=\"290\" y=\"432\" width=\"36\" height=\"26\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"308\" y=\"450\" text-anchor=\"middle\">91</text><text class=\"s\" x=\"10\" y=\"478\">70 found: 4 checks</text><rect class=\"d-gold\" x=\"10\" y=\"496\" width=\"14\" height=\"14\" rx=\"2\" stroke-width=\"2\"/><text class=\"s\" x=\"30\" y=\"508\">checked</text><rect class=\"d-lup\" x=\"100\" y=\"496\" width=\"14\" height=\"14\" rx=\"2\" stroke-width=\"1\"/><text class=\"s\" x=\"120\" y=\"508\">still possible</text><rect class=\"d-panel\" x=\"220\" y=\"496\" width=\"14\" height=\"14\" rx=\"2\" stroke-width=\"1\"/><text class=\"s\" x=\"240\" y=\"508\">ruled out</text></svg>", alt:"Four snapshots of a sorted list of 16 numbers: 3, 8, 12, 15, 21, 27, 34, 40, 46, 52, 58, 63, 70, 77, 85, 91, searching for 70. Check 1: low 0, high 15, mid 7; it checks 40, which is less than 70, so the left half is dropped. Check 2: low 8, high 15, mid 11; it checks 63, less than 70, so the left half is dropped again. Check 3: low 12, high 15, mid 13; it checks 77, more than 70, so the right half is dropped. Check 4: low 12, high 12, mid 12; it checks 70: found in 4 checks.", cap:"Searching for 70: each check rules out about half of what’s left."},
        ]},
      {h:"Binary search in Python", body:[
          "In code, binary search keeps two positions: `low` and `high`, the first and last positions that could still hold the target. `mid` is the position halfway between them. The `print()` line is only there so you can watch it work:",
          {code:['def binary_search(items, target):','    low = 0','    high = len(items) - 1','    while low <= high:','        mid = (low + high) // 2','        print(f"low={low} high={high} mid={mid}")','        if items[mid] == target:','            return mid','        elif items[mid] < target:','            low = mid + 1','        else:','            high = mid - 1','    return None','','ages = [3, 8, 12, 15, 21, 27, 34, 40,','        46, 52, 58, 63, 70, 77, 85, 91]','print(binary_search(ages, 70))','print(binary_search(ages, 4))'].join("\n"), lang:"py", label:"binary_search.py", pylab:"pl-hello"},
          {ex:"low=0 high=15 mid=7\nlow=8 high=15 mid=11\nlow=12 high=15 mid=13\nlow=12 high=12 mid=12\n12\nlow=0 high=15 mid=7\nlow=0 high=6 mid=3\nlow=0 high=2 mid=1\nlow=0 high=0 mid=0\nNone", label:"What it prints", mono:true},
          {list:["`high = len(items) - 1` is the last position: 16 items have positions 0 to 15.", "`mid = (low + high) // 2` finds the middle position. `//` divides and drops any remainder (Unit 8), so `mid` is always a whole number: (0 + 15) // 2 is 7.", "`low = mid + 1` throws away the left half **and** the middle, which has already been checked. `high = mid - 1` does the same on the other side.", "`while low <= high` keeps going while at least one position is left. When `low` passes `high`, nothing is left, and the function returns `None`."]},
          "The search for 70 takes exactly the four checks in the diagram and returns 12, the position of 70. The search for 4 also takes four checks: 4 is smaller than every middle item, so `high` keeps moving left until nothing is left.",
          "Those `+ 1` and `- 1` matter. Write `low = mid` instead and, when two items are left, `mid` can land on the same position again and again: the loop never ends. Write `while low < high` and the very last candidate is never checked. Binary search is short but easy to get slightly wrong, so trace it on a tiny list before you trust it.",
          {h:"Your turn 3"},
          "This code is long to type, so open `binary_search.py` with **Try in Python Lab**. Run it and compare with the output above.",
          "Then **predict** before you run: how many `low=… high=… mid=…` lines will `binary_search(ages, 91)` print? 91 is the last item. Change the last line to `print(binary_search(ages, 91))` and run it. You should see **5** lines, then `15`. That is the most binary search ever needs for 16 items."
        ]},
      {h:"Returning two values", body:[
          "The Lab challenge for this lesson asks `binary_search` to return two things: the position **and** the number of checks. A function can return two values with a comma between them, and the caller can store them in two variables:",
          {code:['def lowest_and_highest(numbers):','    return min(numbers), max(numbers)','','low, high = lowest_and_highest([4, 9, 2, 7])','print(low, high)'].join("\n"), lang:"py", label:"Two values back", pylab:"pl-hello"},
          {ex:"2 9", label:"What it prints", mono:true},
          "`return min(numbers), max(numbers)` sends back both values together. `low, high = …` unpacks them: the first value goes into `low`, the second into `high`. The number of names on the left must match the number of values.",
          {h:"Your turn 4"},
          "Type the five lines in the Scratchpad (after `def lowest_and_highest(numbers):` and [[kbd:Enter]], the Lab adds four spaces; after the `return` line, tap **⌫** once). Run it: you should see `2 9`. Then change the list to `[15, -3, 8]` and run again: `-3 15`.",
          {lab:"pl-binary", t:"The **Binary search: count the checks** challenge: return the position and the number of checks"}
        ]},
      {h:"Counting the checks", body:[
          "Each check halves what is left. So the question “how many checks at most?” becomes “how many times can I halve n before one item is left?”, plus one final check of that item.",
          "Mathematicians have a name for “how many times you can halve n until you reach 1”: the **logarithm to base 2**, written **log₂ n**. You don’t need any other math for it. Here is one example:",
          {ex:"1,000 → 500 → 250 → 125 → 62 → 31 → 15 → 7 → 3 → 1\nThat is 9 halvings (so log₂ 1,000 is about 9),\nthen 1 last check: 10 checks at most.", label:"Example: 1,000 sorted items", mono:true},
          "(Halving 125 gives 62.5; binary search works with whole positions, so the half is 62.) A small program can do the halving for you:",
          {code:['n = 1000','halvings = 0','while n > 1:','    n = n // 2','    halvings += 1','print(halvings, "halvings, so", halvings + 1, "checks at most")'].join("\n"), lang:"py", label:"Count the halvings", pylab:"pl-hello"},
          {ex:"9 halvings, so 10 checks at most", label:"What it prints", mono:true},
          {h:"Your turn 5"},
          "Type the program in the Scratchpad. After `n = n // 2` press [[kbd:Enter]]: the new line keeps four spaces, which is right for `halvings += 1`. Press [[kbd:Enter]] again, tap **⌫** once, then type the `print` line. Run it and check that you get the line above.",
          "Now change the first line to each number in the table below and run again. Check that you get the same answers:",
          {table:[
              ["Items (n)", "Linear search, worst", "Binary search, worst"],
              ["16", "16", "5"],
              ["100", "100", "7"],
              ["1,000", "1,000", "10"],
              ["2,000", "2,000", "11"],
              ["1,000,000", "1,000,000", "20"]
            ]},
          "Look at the right-hand column. **Doubling** the list adds just **one** check, because one extra halving brings it back to the old size. Going from a thousand items to a million (a thousand times more) only doubles the work, from 10 checks to 20. This slow kind of growth is called [[alg-logarithm|logarithmic]]. Lesson 5 returns to it.",
          "Unit 10 uses the same idea to find bugs. Check halfway through a long script, then halfway through the half that is wrong, and so on ({{debugging-strategies|“narrow it down by halves”}})."
        ]},
      {h:"Why sorted matters, and when linear search wins", body:[
          "Binary search on unsorted data doesn’t crash. It just gives wrong answers, which is worse. Using `binary_search` from above, without its `print` line:",
          {code:['print(binary_search([8, 3, 12, 1], 1))','print(binary_search(sorted([8, 3, 12, 1]), 1))'].join("\n"), lang:"py", label:"Unsorted, then sorted"},
          {ex:"None\n0", label:"What it prints", mono:true},
          "In the unsorted list, 1 is really there, but the first check (3) sends the search the wrong way. Sorted, the list is `[1, 3, 8, 12]`, and 1 is found at position 0.",
          "So should you always sort, then binary search? Not necessarily. Sorting costs work too: more than one linear search (Lessons 3 and 5 show how much). The choice depends on the situation:",
          {table:[
              ["Situation", "Good choice", "Why"],
              ["Search once in an unsorted list", "Linear search (`in`)", "Sorting first costs more than one linear search"],
              ["Search many times in data that rarely changes", "Sort once, then binary search", "The sorting cost is shared by all the searches"],
              ["Data that is already sorted", "Binary search", "Fast, and no sorting needed"],
              ["Look things up by a key, such as a name", "A dictionary", "Python finds a key directly, without checking items one by one"],
              ["A short list (a few dozen items)", "Whatever is clearest", "Either way it takes far less than a millisecond"]
            ]},
          "Remember that fourth row. A {{py-dicts|dictionary}} doesn’t search through its keys at all: it works out where the key must be stored and looks there. That is why `\"Mei\" in phone_numbers` stays fast however big the dictionary gets.",
          {tip:"You rarely need to write binary search yourself. Python’s standard library has a `bisect` module that does it on sorted lists, and it is well tested. Writing your own once is still the best way to understand it."}
        ]},
      {h:"Common misconceptions", body:[
          {list:["**“Binary search works on any list.”** Only on sorted data. On unsorted data it gives wrong answers.", "**“Binary search is always better.”** For one search in unsorted data, linear search is cheaper than sorting first. For tiny lists, the difference doesn’t matter.", "**“A list twice as long takes binary search twice as long.”** It takes only one more check.", "**“Linear search means the program is badly written.”** `in` on a list is linear search, and it is the right tool for small or unsorted lists.", "**“Not found should return -1.”** Some languages do that, but in Python `-1` is a real position (the last item), so `None` is safer. Python’s own `.index()` stops with a ValueError instead."]}
        ]}
    ],
   try:[
      {id:"t2u11-l2-x1", type:"number", after:1, q:"A club’s list of 250 member names is in no particular order. Fatima uses linear search to look for a name that **isn’t** in the list. How many names does it check before it can say “not found”?", answer:250, tol:0, unit:"names", why:"To be sure a name isn’t there, linear search must check **every** item, so it checks all **250**. This is its worst case.", wrongs:[
          {v:125, tol:0, why:"125 is the average for a name that *is* there. To rule out a missing name, the search has to check everything."},
          {v:8, tol:0, why:"Binary search would need roughly 8 checks, but it can’t be used here because the list isn’t sorted."},
          {v:249, tol:0, why:"You’re very close, but the last name has to be checked too. It might be the one she’s looking for."}
        ]},
      {id:"t2u11-l2-x2", type:"sort", after:2, q:"Can binary search be used **directly** for each search, without sorting first?", buckets:["Yes: the data is sorted by what we search for", "No"], items:[
          {t:"Finding a word in a dictionary’s alphabetical word list", b:0, why:"The words are in alphabetical order, and we search by the word itself."},
          {t:"Finding a score of 75 in a list of exam scores sorted from low to high", b:0, why:"The list is sorted by score, and a score is what we’re looking for."},
          {t:"Finding a receipt for 12.50 in receipts stored in the order they arrived", b:1, why:"The receipts are in order of arrival, not amount, so looking at one of them can’t rule out half of the rest."},
          {t:"Finding who owns the number 555 0199 in contacts sorted by name", b:1, why:"The list is sorted by name, but we’re searching by phone number. Binary search needs the data sorted by the thing you’re looking for."},
          {t:"Finding a date in a list of dates sorted from oldest to newest", b:0, why:"Dates in order can be compared and halved in the same way as numbers."},
          {t:"Finding a song in a shuffled playlist", b:1, why:"A shuffled playlist isn’t in any order, so you need linear search."}
        ]},
      {id:"t2u11-l2-x3", type:"order", after:3, q:"Put one round of binary search in order.", items:[
          {t:"Work out the middle position: `mid = (low + high) // 2`", why:"Every round starts by finding the middle of the part that’s left."},
          {t:"Compare the item at `mid` with the target", why:"This one comparison decides what happens next."},
          {t:"If it’s equal, return `mid`", why:"The target has been found, so the search can stop right away."},
          {t:"Otherwise move `low` to `mid + 1` or `high` to `mid - 1`", why:"The target can’t be in that half, or at the middle, so the search drops both."},
          {t:"Repeat while `low <= high`; if they cross, return `None`", why:"When `low` and `high` cross, there are no positions left to check, so the target isn’t in the list."}
        ]},
      {id:"t2u11-l2-x6", type:"mcq", after:3, q:"Using the 16 sorted ages from the lesson (3, 8, 12, 15, 21, 27, 34, 40, 46, 52, 58, 63, 70, 77, 85, 91), which numbers does binary search check, in order, when looking for **52**?", options:[
          {t:"40, 46, 52", why:"After 40, binary search doesn’t step to the next item. It jumps to the middle of what’s left (positions 8 to 15), which is 63."},
          {t:"40, 63, 52", ok:true, why:"First, mid = 7 (40) is too small, so low = 8. Then mid = 11 (63) is too big, so high = 10. Then mid = 9 (52) is the target, found in 3 checks."},
          {t:"46, 52", why:"The first check is always the middle of the whole list, position 7, which holds 40."},
          {t:"3, 8, 12, 15, 21, 27, 34, 40, 46, 52", why:"Checking one item after another from the start is linear search."}
        ]},
      {id:"t2u11-l2-x5", type:"spot", after:3, q:"Dmitri wrote this binary search. Tap every line with a bug.", ask:"a bug", mono:true, parts:[
          {t:"low = 0", flag:false, why:"This line is fine. The search starts with `low` at the first position."},
          "\n",
          {t:"high = len(items) - 1", flag:false, why:"This line is fine. Positions start at 0, so the last one is one less than the length."},
          "\n",
          {t:"while low < high:", flag:true, why:"When `low` and `high` meet, one candidate is still left, but this loop stops without checking it. Use `low <= high`."},
          "\n    ",
          {t:"mid = (low + high) // 2", flag:false, why:"This line is fine. It gives the middle position as a whole number."},
          "\n    ",
          {t:"if items[mid] == target: return mid", flag:false, why:"This line is fine. The target has been found, so the search can stop."},
          "\n    ",
          {t:"elif items[mid] < target: low = mid", flag:true, why:"The middle was already checked, so skip it with `low = mid + 1`. Without the + 1, `mid` can come out the same again and again, and the loop never ends."},
          "\n    ",
          {t:"else: high = mid - 1", flag:false, why:"This line is fine. It drops the middle and everything to its right."}
        ]},
      {id:"t2u11-l2-x4", type:"number", after:5, q:"A sorted list holds 500 product codes. What’s the **most** checks binary search can need to find a code, or to be sure it isn’t there?", answer:9, tol:0, unit:"checks", why:"Keep halving until one item is left: 500 → 250 → 125 → 62 → 31 → 15 → 7 → 3 → 1. You need 8 halvings and then 1 final check, so **9** in total. (You can check this with powers of 2: 2⁸ = 256 ≤ 500 < 512 = 2⁹.)", wrongs:[
          {v:8, tol:0, why:"You counted the halvings, but the one item that remains needs a check too."},
          {v:250, tol:0, why:"Linear search needs about 250 checks on average for a code that’s there. Binary search throws away half of the list at every check."},
          {v:500, tol:0, why:"Linear search would need 500 checks in the worst case. Binary search needs far fewer."},
          {v:10, tol:0, why:"You’d need 10 checks for 1,000 items (or anything from 512 to 1,023). 500 is under 512, so 9 is enough."}
        ]},
      {id:"t2u11-l2-x7", type:"mcq", after:6, q:"Priya has an unsorted list of 40 parcel numbers and needs to check whether **one** number is in it, once. What’s the sensible approach?", options:[
          {t:"Use `in` (linear search) on the list as it is", ok:true, why:"Priya searches only once, and her data is unsorted. Sorting first would be more work than the single linear search it saves, and 40 items take a moment either way."},
          {t:"Sort the list, then use binary search", why:"Sorting first is worth it when you search the same data many times. For a single search, the sorting takes more work than the search."},
          {t:"Use binary search on the list as it is", why:"On unsorted data, binary search can miss numbers that are there. You get a wrong answer and no error message."},
          {t:"Write a faster search, because `in` is slow", why:"With 40 items, `in` finishes in far less than a millisecond. Code that’s easy to read is worth more here than code that’s clever."}
        ]},
      {id:"t2u11-l2-x8", type:"explain", after:6, q:"Explain why binary search can find a name in a sorted list of a million names in about 20 checks. Linear search might need a million. Also explain why the list must be sorted.", hint:"How much does one look at the middle rule out? How many times can you halve a million?", model:"Linear search checks items one at a time, so in the worst case it looks at every one of the million names. Binary search looks at the middle item first. Because the list is sorted, that one comparison tells it which half the name must be in, so the other half is thrown away. Each check halves what is left, and a million can only be halved about 20 times before one item remains, so doubling the list adds just one check. On unsorted data, ruling out half is no longer safe, so binary search gives wrong answers.", points:["Says linear search may check every item (n checks)", "Says binary search checks the middle and rules out half", "Says each check halves what is left (about 20 halvings for a million)", "Says it relies on sorted data and gives wrong answers otherwise"]}
    ],
   apply:{intro:"Count the checks yourself, and play the halving game.", tasks:[
        {t:"Count the checks of a linear search", how:["Open `linear_search` from the lesson with **Try in Python Lab**. Delete the two `shelf` and `print` lines at the bottom.", "Tap at the end of the line `def linear_search(items, target):` and press [[kbd:Enter]]. The Lab adds four spaces. Type `checks = 0`.", "Tap at the end of the line `for i in range(len(items)):` and press [[kbd:Enter]]. The Lab adds eight spaces. Type `checks += 1`.", "Change `return i` to `return i, checks`, and `return None` to `return None, checks`, so the function returns two values.", "At the left edge at the bottom, type `numbers = list(range(1, 1001))` (the numbers 1 to 1,000, in order). Then four lines: `print(linear_search(numbers, 1))`, and the same with 500, 1000 and 1001.", "Run it. Python shows each pair of values in parentheses. Expected: `(0, 1)`, `(499, 500)`, `(999, 1000)` and `(None, 1000)`. The second number is the checks. For binary search, run your answer to the Lab’s **Binary search: count the checks** challenge on the same list: 9, 1, 10 and 10 checks."], write:"Make a small table: target, linear checks, binary checks. Which target is the worst case for each?"},
        {t:"Play the guessing game by hand", how:["Ask someone to think of a number from 1 to 100 (or write one down and hide it).", "Always guess the middle of what is still possible, and write down each guess and each “higher” or “lower”.", "Repeat three times. Did you ever need more than 7 guesses?"], write:"Write down your guesses for one round, and how many it took."}
      ], proof:"A table of linear and binary search checks for four targets. A record of a guessing game that took 7 guesses or fewer."},
   read:[
      {book:"ics", where:"Chapter 3, Section 3.5 “Sample Algorithms by Problem”: “Searching”, with “Sequential Search Algorithm” and “Binary Search Algorithm”", note:"The book calls linear search “sequential search”, a common other name for it."},
      {book:"ics", where:"Chapter 3, Section 3.2 “Algorithm Design and Discovery”: the “Industry Spotlight” box, “Search Algorithms”"},
      {book:"thinkpy", where:"Chapter 7, “Iteration and Search”", note:"Searching through words in a word list, with loops you already know."}
    ]
  },
  /* ===================== LESSON 3 · Simple sorts by hand and in code (id l3) ===================== */
  {id:"t2u11-l3",
   title:"Sorting by hand and in code",
   minutes:90,
   hook:{q:"You sort 5 cards by always finding the smallest card left and moving it to the front. How many times do you compare two cards in total?", options:["5", "10", "25", "It depends on how the cards were shuffled"], answer:1, reveal:"Ten, however the cards were shuffled. To find the smallest of 5 cards you compare 4 times; then the smallest of the other 4 takes 3 comparisons, then 2, then 1. 4 + 3 + 2 + 1 = 10. This method is called selection sort. This lesson does it by hand, then in Python, and compares it with a second method that can be much quicker."},
   goals:["Read and write a loop inside a loop, and predict how many times its inner line runs", "Swap two items of a list in one line", "Sort a short list by hand with selection sort and insertion sort, and follow both in Python with a trace table", "Count the comparisons each sort makes, and say when insertion sort is quick"],
   learn:[
      {h:"Why sorting matters", body:[
          {lead:"Sorted data is easier for people to read and much easier for programs to search."},
          "Lesson 2 showed that binary search needs sorted data. Sorting helps in other ways too. A leaderboard is just scores sorted from high to low. The middle value of a sorted list is easy to find. Duplicates are easy to spot once they are next to each other.",
          "In Unit 8 you met Python’s `sorted()` and `.sort()`, which do the job in one line (the next lesson goes further with them). So why sort by hand? Because sorting is the classic place to practice algorithmic thinking. There are many ways to do it, they are easy to picture with playing cards, and they behave very differently on big data.",
          "Every sorting method needs one new piece of Python: a loop inside another loop. That comes first.",
          {tip:"Grab five playing cards, or five scraps of paper with numbers on them, and do each sort with your hands as you read. You’ll remember it far better than if you only read."}
        ]},
      {h:"A loop inside a loop", body:[
          "The block of a `for` loop can contain anything, including another `for` loop. A loop inside a loop is called a [[alg-nested-loop|nested loop]]. Here is the smallest useful example:",
          {code:['for row in [1, 2, 3]:','    for col in ["a", "b"]:','        print(row, col)','print("done")'].join("\n"), lang:"py", label:"A nested loop", pylab:"pl-hello"},
          {ex:"1 a\n1 b\n2 a\n2 b\n3 a\n3 b\ndone", label:"What it prints", mono:true},
          {ol:["The **outer** loop takes `row = 1`.", "For that one row, the **inner** loop runs completely: `col` is `\"a\"`, then `\"b\"`. That prints `1 a` and `1 b`.", "Only then does the outer loop move on to `row = 2`, and the inner loop runs completely again. The same happens for `row = 3`.", "`print(\"done\")` is at the left edge, outside both loops, so it runs once at the end."]},
          "So the inner `print` runs **3 × 2 = 6** times: once for every pair of a row and a column. Keep that multiplication in mind. It is why nested loops get slow when both lists are long (Lesson 5).",
          {h:"Your turn 1"},
          "Type the program in the Scratchpad, key by key:",
          {ol:["Type `for row in [1, 2, 3]:` and press [[kbd:Enter]]. The Lab adds four spaces.", "Type `for col in [\"a\", \"b\"]:` and press [[kbd:Enter]]. The Lab adds four more (eight in all).", "Type `print(row, col)` and press [[kbd:Enter]].", "Tap **⌫** twice to reach the left edge, and type `print(\"done\")`."]},
          "Run it and compare with the output above. Then **predict**: if the inner list is `[\"a\", \"b\", \"c\"]`, how many lines appear before `done`? Change it and run. You should see 9 lines (3 × 3), from `1 a` to `3 c`."
        ]},
      {h:"Swapping two items", body:[
          "Sorting moves items around, often by **swapping** two of them. Python can swap two values in one line:",
          {code:['a = 5','b = 9','a, b = b, a','print(a, b)','','items = [29, 10, 14]','items[0], items[1] = items[1], items[0]','print(items)'].join("\n"), lang:"py", label:"Swapping", pylab:"pl-hello"},
          {ex:"9 5\n[10, 29, 14]", label:"What it prints", mono:true},
          "`a, b = b, a` works like the two-value `return` in Lesson 2. Python first reads both values on the right (9 and 5), then puts them into the names on the left, in that order. So `a` gets 9 and `b` gets 5. The second example swaps the items at positions 0 and 1 of a list in the same way.",
          "Why not just write `a = b` and then `b = a`? Try it in your head: after `a = b`, both are 9, and the 5 is lost. The one-line swap avoids that.",
          {h:"Your turn 2"},
          "Type the second part in the Scratchpad: `items = [29, 10, 14]`, then `items[0], items[1] = items[1], items[0]`, then `print(items)`. Run it: `[10, 29, 14]`. Now change the middle line so it swaps positions **0 and 2** instead. You should see `[14, 10, 29]`."
        ]},
      {h:"Selection sort: pick the smallest", body:[
          "[[alg-selection-sort|Selection sort]] works like this: find the smallest item and swap it to the front. Then find the smallest of the rest and swap it into second place. Keep going until everything is in place.",
          {fig:"<svg viewBox=\"0 0 340 382\"><text x=\"10\" y=\"18\">Selection sort: pick the smallest, swap</text><text x=\"10\" y=\"53\">Start</text><rect class=\"d-panel\" x=\"82\" y=\"30\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"104\" y=\"52\" text-anchor=\"middle\">29</text><rect class=\"d-panel\" x=\"132\" y=\"30\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"154\" y=\"52\" text-anchor=\"middle\">10</text><rect class=\"d-panel\" x=\"182\" y=\"30\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"204\" y=\"52\" text-anchor=\"middle\">14</text><rect class=\"d-panel\" x=\"232\" y=\"30\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"254\" y=\"52\" text-anchor=\"middle\">37</text><rect class=\"d-panel\" x=\"282\" y=\"30\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"304\" y=\"52\" text-anchor=\"middle\">13</text><text class=\"s\" x=\"82\" y=\"82\">smallest is 10: swap it with 29</text><text x=\"10\" y=\"119\">Pass 1</text><rect class=\"d-sage\" x=\"82\" y=\"96\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"104\" y=\"118\" text-anchor=\"middle\">10</text><rect class=\"d-panel\" x=\"132\" y=\"96\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"154\" y=\"118\" text-anchor=\"middle\">29</text><rect class=\"d-panel\" x=\"182\" y=\"96\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"204\" y=\"118\" text-anchor=\"middle\">14</text><rect class=\"d-panel\" x=\"232\" y=\"96\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"254\" y=\"118\" text-anchor=\"middle\">37</text><rect class=\"d-panel\" x=\"282\" y=\"96\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"304\" y=\"118\" text-anchor=\"middle\">13</text><text class=\"s\" x=\"82\" y=\"148\">smallest of the rest is 13: swap with 29</text><text x=\"10\" y=\"185\">Pass 2</text><rect class=\"d-sage\" x=\"82\" y=\"162\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"104\" y=\"184\" text-anchor=\"middle\">10</text><rect class=\"d-sage\" x=\"132\" y=\"162\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"154\" y=\"184\" text-anchor=\"middle\">13</text><rect class=\"d-panel\" x=\"182\" y=\"162\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"204\" y=\"184\" text-anchor=\"middle\">14</text><rect class=\"d-panel\" x=\"232\" y=\"162\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"254\" y=\"184\" text-anchor=\"middle\">37</text><rect class=\"d-panel\" x=\"282\" y=\"162\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"304\" y=\"184\" text-anchor=\"middle\">29</text><text class=\"s\" x=\"82\" y=\"214\">smallest of the rest is 14: already there</text><text x=\"10\" y=\"251\">Pass 3</text><rect class=\"d-sage\" x=\"82\" y=\"228\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"104\" y=\"250\" text-anchor=\"middle\">10</text><rect class=\"d-sage\" x=\"132\" y=\"228\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"154\" y=\"250\" text-anchor=\"middle\">13</text><rect class=\"d-sage\" x=\"182\" y=\"228\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"204\" y=\"250\" text-anchor=\"middle\">14</text><rect class=\"d-panel\" x=\"232\" y=\"228\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"254\" y=\"250\" text-anchor=\"middle\">37</text><rect class=\"d-panel\" x=\"282\" y=\"228\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"304\" y=\"250\" text-anchor=\"middle\">29</text><text class=\"s\" x=\"82\" y=\"280\">smallest of the rest is 29: swap with 37</text><text x=\"10\" y=\"317\">Pass 4</text><rect class=\"d-sage\" x=\"82\" y=\"294\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"104\" y=\"316\" text-anchor=\"middle\">10</text><rect class=\"d-sage\" x=\"132\" y=\"294\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"154\" y=\"316\" text-anchor=\"middle\">13</text><rect class=\"d-sage\" x=\"182\" y=\"294\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"204\" y=\"316\" text-anchor=\"middle\">14</text><rect class=\"d-sage\" x=\"232\" y=\"294\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"254\" y=\"316\" text-anchor=\"middle\">29</text><rect class=\"d-sage\" x=\"282\" y=\"294\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"304\" y=\"316\" text-anchor=\"middle\">37</text><text class=\"s\" x=\"82\" y=\"346\">the last one is in place too: done</text><rect class=\"d-sage\" x=\"10\" y=\"360\" width=\"14\" height=\"14\" rx=\"2\" stroke-width=\"1.5\"/><text class=\"s\" x=\"30\" y=\"372\">sorted part</text><rect class=\"d-panel\" x=\"138\" y=\"360\" width=\"14\" height=\"14\" rx=\"2\" stroke-width=\"1.5\"/><text class=\"s\" x=\"158\" y=\"372\">not sorted yet</text></svg>", alt:"Selection sort on 29, 10, 14, 37, 13. Start: the smallest is 10, so swap it with 29, giving 10, 29, 14, 37, 13. Pass 2: the smallest of the rest is 13, swapped with 29, giving 10, 13, 14, 37, 29. Pass 3: the smallest of the rest is 14, already in place. Pass 4: the smallest of the rest is 29, swapped with 37, giving 10, 13, 14, 29, 37. The sorted part on the left grows by one each pass.", cap:"Each pass moves one more item into its final place on the left."},
          "In Python:",
          {code:['def selection_sort(items):','    n = len(items)','    for i in range(n - 1):','        smallest = i','        for j in range(i + 1, n):','            if items[j] < items[smallest]:','                smallest = j','        items[i], items[smallest] = items[smallest], items[i]','','scores = [29, 10, 14, 37, 13]','selection_sort(scores)','print(scores)'].join("\n"), lang:"py", label:"selection_sort.py", pylab:"pl-hello"},
          {ex:"[10, 13, 14, 29, 37]", label:"What it prints", mono:true},
          {list:["The **outer** loop, `for i in range(n - 1)`, picks the place to fill: position 0, then 1, 2 and 3. The last item needs no pass of its own: once everything else is in place, it is too.", "`smallest = i` starts by assuming the item at position `i` is the smallest of the rest.", "The **inner** loop, `for j in range(i + 1, n)`, looks at every later position. `range(i + 1, n)` counts from `i + 1` up to, but not including, `n`. Whenever it finds a smaller item, it remembers that item’s **position** in `smallest`.", "After the inner loop, one swap puts the smallest item into position `i`.", "The function changes the list itself, like `.sort()` does, so it doesn’t need to return anything. Sorting a list where it is, without making a new one, is called sorting **in place**."]},
          "Here is pass 1 (`i = 0`) as a trace table. Each row is one round of the inner loop:",
          {table:[
              ["j", "items[j]", "Smaller than items[smallest]?", "smallest"],
              ["start", "–", "–", "0 (29)"],
              ["1", "10", "10 < 29: yes", "1 (10)"],
              ["2", "14", "14 < 10: no", "1 (10)"],
              ["3", "37", "37 < 10: no", "1 (10)"],
              ["4", "13", "13 < 10: no", "1 (10)"]
            ]},
          "After the inner loop, positions 0 and 1 swap: `[10, 29, 14, 37, 13]`. That pass made **4** comparisons. Pass 2 makes 3, pass 3 makes 2, and pass 4 makes 1.",
          {lab:"pl-selection", t:"The **Selection sort, pass by pass** challenge: finish the sort and print the list after each pass"}
        ]},
      {h:"Insertion sort: slide each one into place", body:[
          "[[alg-insertion-sort|Insertion sort]] is how many people sort a hand of cards. Keep the left part sorted. Take the next card, slide it left past every bigger card, and drop it into the gap.",
          {fig:"<svg viewBox=\"0 0 340 382\"><text x=\"10\" y=\"18\">Insertion sort: take the next, slide it in</text><text x=\"10\" y=\"53\">Start</text><rect class=\"d-sage\" x=\"82\" y=\"30\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"104\" y=\"52\" text-anchor=\"middle\">29</text><rect class=\"d-panel\" x=\"132\" y=\"30\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"154\" y=\"52\" text-anchor=\"middle\">10</text><rect class=\"d-panel\" x=\"182\" y=\"30\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"204\" y=\"52\" text-anchor=\"middle\">14</text><rect class=\"d-panel\" x=\"232\" y=\"30\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"254\" y=\"52\" text-anchor=\"middle\">37</text><rect class=\"d-panel\" x=\"282\" y=\"30\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"304\" y=\"52\" text-anchor=\"middle\">13</text><text class=\"s\" x=\"82\" y=\"82\">take 10: slide it left of 29</text><text x=\"10\" y=\"119\">Step 1</text><rect class=\"d-sage\" x=\"82\" y=\"96\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"104\" y=\"118\" text-anchor=\"middle\">10</text><rect class=\"d-sage\" x=\"132\" y=\"96\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"154\" y=\"118\" text-anchor=\"middle\">29</text><rect class=\"d-panel\" x=\"182\" y=\"96\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"204\" y=\"118\" text-anchor=\"middle\">14</text><rect class=\"d-panel\" x=\"232\" y=\"96\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"254\" y=\"118\" text-anchor=\"middle\">37</text><rect class=\"d-panel\" x=\"282\" y=\"96\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"304\" y=\"118\" text-anchor=\"middle\">13</text><text class=\"s\" x=\"82\" y=\"148\">take 14: slide it left of 29</text><text x=\"10\" y=\"185\">Step 2</text><rect class=\"d-sage\" x=\"82\" y=\"162\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"104\" y=\"184\" text-anchor=\"middle\">10</text><rect class=\"d-sage\" x=\"132\" y=\"162\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"154\" y=\"184\" text-anchor=\"middle\">14</text><rect class=\"d-sage\" x=\"182\" y=\"162\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"204\" y=\"184\" text-anchor=\"middle\">29</text><rect class=\"d-panel\" x=\"232\" y=\"162\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"254\" y=\"184\" text-anchor=\"middle\">37</text><rect class=\"d-panel\" x=\"282\" y=\"162\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"304\" y=\"184\" text-anchor=\"middle\">13</text><text class=\"s\" x=\"82\" y=\"214\">take 37: it stays where it is</text><text x=\"10\" y=\"251\">Step 3</text><rect class=\"d-sage\" x=\"82\" y=\"228\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"104\" y=\"250\" text-anchor=\"middle\">10</text><rect class=\"d-sage\" x=\"132\" y=\"228\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"154\" y=\"250\" text-anchor=\"middle\">14</text><rect class=\"d-sage\" x=\"182\" y=\"228\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"204\" y=\"250\" text-anchor=\"middle\">29</text><rect class=\"d-sage\" x=\"232\" y=\"228\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"254\" y=\"250\" text-anchor=\"middle\">37</text><rect class=\"d-panel\" x=\"282\" y=\"228\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"304\" y=\"250\" text-anchor=\"middle\">13</text><text class=\"s\" x=\"82\" y=\"280\">take 13: slide it past 37, 29, 14</text><text x=\"10\" y=\"317\">Step 4</text><rect class=\"d-sage\" x=\"82\" y=\"294\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"104\" y=\"316\" text-anchor=\"middle\">10</text><rect class=\"d-sage\" x=\"132\" y=\"294\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"154\" y=\"316\" text-anchor=\"middle\">13</text><rect class=\"d-sage\" x=\"182\" y=\"294\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"204\" y=\"316\" text-anchor=\"middle\">14</text><rect class=\"d-sage\" x=\"232\" y=\"294\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"254\" y=\"316\" text-anchor=\"middle\">29</text><rect class=\"d-sage\" x=\"282\" y=\"294\" width=\"44\" height=\"34\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"304\" y=\"316\" text-anchor=\"middle\">37</text><text class=\"s\" x=\"82\" y=\"346\">every card is in place: done</text><rect class=\"d-sage\" x=\"10\" y=\"360\" width=\"14\" height=\"14\" rx=\"2\" stroke-width=\"1.5\"/><text class=\"s\" x=\"30\" y=\"372\">sorted so far</text><rect class=\"d-panel\" x=\"154\" y=\"360\" width=\"14\" height=\"14\" rx=\"2\" stroke-width=\"1.5\"/><text class=\"s\" x=\"174\" y=\"372\">still to insert</text></svg>", alt:"Insertion sort on 29, 10, 14, 37, 13. At the start only 29 counts as sorted. Step 1: take 10 and slide it left of 29: 10, 29. Step 2: take 14 and slide it left of 29: 10, 14, 29. Step 3: take 37; it stays where it is. Step 4: take 13 and slide it past 37, 29 and 14: 10, 13, 14, 29, 37. Done.", cap:"The sorted part on the left grows by one each step; each new item slides left until it fits."},
          {code:['def insertion_sort(items):','    for i in range(1, len(items)):','        current = items[i]','        j = i - 1','        while j >= 0 and items[j] > current:','            items[j + 1] = items[j]   # slide right','            j -= 1','        items[j + 1] = current','','scores = [29, 10, 14, 37, 13]','insertion_sort(scores)','print(scores)'].join("\n"), lang:"py", label:"insertion_sort.py", pylab:"pl-hello"},
          {ex:"[10, 13, 14, 29, 37]", label:"What it prints", mono:true},
          {list:["The `for` loop starts at position 1: one item on its own already counts as sorted.", "`current` is the item being inserted. `j` starts just to its left.", "The `while` loop slides bigger items one place to the right, making a gap. `j -= 1` means “take 1 away from `j`”, the opposite of `+= 1`, so `j` moves one place left.", "It stops at a smaller item, or at the start of the list (`j >= 0`). Then `items[j + 1] = current` drops the item into the gap.", "The order inside the `while` test matters. `and` checks `j >= 0` first. When `j` reaches -1, Python stops there and never looks at `items[-1]`, which would be the *last* item."]},
          "Here is the last step (inserting 13 into `[10, 14, 29, 37, 13]`) as a trace table:",
          {table:[
              ["j", "items[j]", "items[j] > 13?", "List after this round"],
              ["3", "37", "yes: slide right", "[10, 14, 29, 37, 37]"],
              ["2", "29", "yes: slide right", "[10, 14, 29, 29, 37]"],
              ["1", "14", "yes: slide right", "[10, 14, 14, 29, 37]"],
              ["0", "10", "no: stop", "13 goes into position 1: [10, 13, 14, 29, 37]"]
            ]},
          "For a moment an item appears twice. That is the gap: the old copy is overwritten when 13 drops in.",
          {h:"Your turn 3"},
          "Open `insertion_sort.py` with **Try in Python Lab**. Now make it print the list after each step. Tap at the end of the line `items[j + 1] = current` and press [[kbd:Enter]]. The new line keeps eight spaces, which puts it inside the `for` loop but after the `while`. Type `print(items)`. Delete the last line, `print(scores)`, and run:",
          {ex:"[10, 29, 14, 37, 13]\n[10, 14, 29, 37, 13]\n[10, 14, 29, 37, 13]\n[10, 13, 14, 29, 37]", label:"Expected output", mono:true},
          "Compare with the diagram: one line per step. The third line equals the second because 37 stayed where it was.",
          {lab:"pl-insertion", t:"Python Lab: Insertion sort, largest first"}
        ]},
      {h:"Counting comparisons", body:[
          "A fair way to compare sorting methods is to count **comparisons**: the tests between two items, such as `items[j] < items[smallest]`. These versions add a counter to each sort and return it.",
          "Insertion sort needs a small rewrite first. Its comparison `items[j] > current` is part of the `while` test, and the final comparison, the one that stops the loop, would never reach a counter inside the loop. So the test moves inside the loop, where it can be counted, and `break` stops the loop (Unit 8):",
          {code:['def selection_count(items):','    comparisons = 0','    n = len(items)','    for i in range(n - 1):','        smallest = i','        for j in range(i + 1, n):','            comparisons += 1','            if items[j] < items[smallest]:','                smallest = j','        items[i], items[smallest] = items[smallest], items[i]','    return comparisons','','def insertion_count(items):','    comparisons = 0','    for i in range(1, len(items)):','        current = items[i]','        j = i - 1','        while j >= 0:','            comparisons += 1','            if items[j] <= current:','                break','            items[j + 1] = items[j]','            j -= 1','        items[j + 1] = current','    return comparisons','','print(selection_count([29, 10, 14, 37, 13]))','print(insertion_count([29, 10, 14, 37, 13]))','print(selection_count(list(range(20))))','print(insertion_count(list(range(20))))','print(insertion_count(list(range(20, 0, -1))))'].join("\n"), lang:"py", label:"count_comparisons.py", pylab:"pl-hello"},
          {ex:"10\n8\n190\n19\n190", label:"What it prints", mono:true},
          "`list(range(20))` is the numbers 0 to 19, already sorted. `list(range(20, 0, -1))` counts down from 20 to 1 (the third number, -1, is the step), so it is sorted backward.",
          {h:"Your turn 4"},
          "Open `count_comparisons.py` with **Try in Python Lab** and run it. Check that you get the five numbers above. Then add one more line at the bottom: `print(insertion_count([1, 2, 3, 5, 4]))`. **Predict** first: 2, 3 and 5 are each checked once against the item to their left, and 4 needs two comparisons (with 5, then with 3). You should see `5`.",
          "Here are real counts for bigger lists. The shuffled lists were made with Python’s `random.shuffle()`, so another shuffle gives slightly different numbers in that column:",
          {table:[
              ["Items", "Selection (any order)", "Insertion, shuffled", "Insertion, already sorted"],
              ["10", "45", "29", "9"],
              ["100", "4,950", "2,591", "99"],
              ["1,000", "499,500", "254,426", "999"]
            ]},
          "Three things stand out:",
          {list:["**Selection sort always does the same work.** For n items it compares 1 + 2 + … + (n − 1) pairs. In plain words: add up all the whole numbers below n. A short way to work that out is n × (n − 1) ÷ 2. Example for 5 items: 4 + 3 + 2 + 1 = 10, and 5 × 4 ÷ 2 = 10 too.", "**Insertion sort depends on the data.** On shuffled data it does about half as many comparisons as selection sort. On data sorted backward, it does just as many.", "**Insertion sort is very quick on data that is already (nearly) sorted**: one comparison per item. Real sorting code uses this."]},
          "Both methods are fine for a few hundred items and far too slow for millions: ten times more items means about **a hundred** times more comparisons. Python’s built-in sort uses a cleverer method called **Timsort**, which, as Python’s documentation says, takes advantage of any order already present in the data. Lesson 5 times selection sort as the list grows.",
          {tip:"**[[alg-bubble-sort|Bubble sort]]**, the third classic, walks along the list swapping each neighboring pair that is in the wrong order, and repeats until a whole pass makes no swaps. Big items “bubble” to the end. It is easy to draw, which is why many school courses use it, but it does about as much work as selection sort."}
        ]},
      {h:"Common misconceptions", body:[
          {list:["**“In a nested loop, the inner loop runs once.”** It runs completely for **every** pass of the outer loop.", "**“`a = b` then `b = a` swaps two values.”** The first line overwrites `a`, so both end up the same. Use `a, b = b, a`.", "**“All sorting methods take the same time.”** Selection sort does the same work on any data; insertion sort is quick on nearly sorted data; Python’s built-in sort is much faster than both on big lists.", "**“I need to write my own sort.”** In real programs, use `sorted()` or `.sort()`. Writing your own is for learning how sorting works."]}
        ]}
    ],
   try:[
      {id:"t2u11-l3-x9", type:"number", after:1, q:"How many lines does this print?\n\n`for a in range(4):`\n`    for b in range(3):`\n`        print(a, b)`", answer:12, tol:0, unit:"lines", why:"The outer loop makes 4 passes, and in each one the inner loop runs completely, 3 times. So you get 4 × 3 = **12** lines, from `0 0` to `3 2`.", wrongs:[
          {v:7, tol:0, why:"You added the two counts (4 + 3). The inner loop runs again for every outer pass, so multiply them."},
          {v:3, tol:0, why:"You counted one run of the inner loop. The outer loop repeats it 4 times."},
          {v:4, tol:0, why:"You counted only the passes of the outer loop. Each pass prints 3 lines."}
        ]},
      {id:"t2u11-l3-x1", type:"order", after:3, q:"Selection sort runs on `[6, 9, 3, 8, 1]`. Put the list’s states in the order they appear (only passes that change the list are shown).", items:[
          {t:"[6, 9, 3, 8, 1]", why:"This is the list before the sort begins."},
          {t:"[1, 9, 3, 8, 6]", why:"In pass 1, the smallest item, 1, swaps with the item in position 0, which is 6."},
          {t:"[1, 3, 9, 8, 6]", why:"In pass 2, the smallest of the rest is 3. It swaps with 9 in position 1."},
          {t:"[1, 3, 6, 8, 9]", why:"In pass 3, the smallest of the rest is 6, and it swaps with 9 in position 2. Pass 4 finds 8 already in place, so nothing changes."}
        ]},
      {id:"t2u11-l3-x6", type:"spot", after:3, q:"Sione’s selection sort scrambles some lists. Tap every line with a bug.", ask:"a bug", mono:true, parts:[
          {t:"for i in range(len(items) - 1):", flag:false, why:"This line is fine. The sort makes one pass for each place except the last."},
          "\n    ",
          {t:"smallest = 0", flag:true, why:"`smallest` must start at `i`, the first unsorted position. If it starts at 0, an item that’s already sorted can win again."},
          "\n    ",
          {t:"for j in range(i + 1, len(items)):", flag:false, why:"This line is fine. It looks through the rest of the list."},
          "\n        ",
          {t:"if items[j] < items[smallest]:", flag:false, why:"This line is fine. It asks whether this item is smaller than the smallest one so far."},
          "\n            ",
          {t:"smallest = j", flag:false, why:"This line is fine. It remembers the position of the smaller item."},
          "\n    ",
          {t:"items[i] = items[smallest]", flag:true, why:"This line copies instead of swapping, so the item that was at `i` is lost and another one appears twice. To swap them, write `items[i], items[smallest] = items[smallest], items[i]`."}
        ]},
      {id:"t2u11-l3-x2", type:"mcq", after:4, q:"Insertion sort runs on `[8, 5, 7, 1, 9]`. What does the list look like after the **first two** insertions (5, then 7)?", options:[
          {t:"[1, 5, 7, 8, 9]", why:"You’ve gone all the way to the finished list. After two insertions, only the first three items are sorted among themselves, and 1 and 9 haven’t been touched."},
          {t:"[5, 7, 8, 1, 9]", ok:true, why:"First, 5 slides left of 8, which gives [5, 8, 7, 1, 9]. Then 7 slides left of 8 but stops at 5, which gives [5, 7, 8, 1, 9]."},
          {t:"[1, 5, 8, 7, 9]", why:"Selection sort would pick the smallest item (1) first like this. Insertion sort takes the items in order from the left."},
          {t:"[5, 8, 7, 1, 9]", why:"The list looks like this after only one insertion. The second one moves 7 in front of 8."}
        ]},
      {id:"t2u11-l3-x3", type:"number", after:5, q:"How many comparisons does selection sort make on a list of **6** items, whatever order they start in?", answer:15, tol:0, unit:"comparisons", why:"Pass 1 makes 5 comparisons, one for each of the other 5 items. Pass 2 makes 4, and then come 3, 2 and 1. So 5 + 4 + 3 + 2 + 1 = **15**, which is also n × (n − 1) ÷ 2 = 6 × 5 ÷ 2.", wrongs:[
          {v:36, tol:0, why:"You multiplied 6 × 6. Each pass compares only the items that aren’t sorted yet, and there’s one fewer of them every time."},
          {v:30, tol:0, why:"You multiplied 6 × 5, which counts every pair twice. Each pair is compared at most once, so divide by 2."},
          {v:6, tol:0, why:"You counted one comparison per item. To find the smallest of the rest, a pass needs a comparison with each of the remaining items."},
          {v:21, tol:0, why:"You added 6 + 5 + 4 + 3 + 2 + 1. The first pass compares with the other 5 items, so start from 5."}
        ]},
      {id:"t2u11-l3-x10", type:"number", after:5, q:"Using `insertion_count` from the lesson, what does `print(insertion_count([2, 4, 6, 8, 7]))` show?", answer:5, tol:0, unit:"comparisons", why:"The numbers 4, 6 and 8 each need one comparison with the item to their left. That item is smaller, so they stay (3 comparisons). Then 7 is compared with 8, which is bigger and slides, and with 6, which is smaller, so 7 stops there (2 more). 3 + 2 = **5**.", wrongs:[
          {v:4, tol:0, why:"You counted one comparison per item. The last item, 7, needs two: one with 8, which slides, and one with 6, which stops it."},
          {v:10, tol:0, why:"Selection sort would make 10 comparisons for 5 items. Insertion sort does much less work when the data is nearly sorted."},
          {v:6, tol:0, why:"The loop stops (`break`) when 7 meets 6, so 7 is never compared with 4 or 2."}
        ]}
    ],
   apply:{intro:"Sort by hand, then count what the code does.", tasks:[
        {t:"Sort cards by hand", how:["Take 6 playing cards (or write 6 numbers on scraps of paper) and shuffle them.", "Sort them with **selection sort**: write down the row after each pass, and count your comparisons. You should count 15.", "Shuffle again and sort with **insertion sort**, writing the row after each step and counting comparisons. Your count depends on the shuffle: anywhere from 5 to 15."], write:"Paste both sequences of rows and your two comparison counts."},
        {t:"Count comparisons on a shuffled list", how:["Open `count_comparisons.py` from the lesson with **Try in Python Lab** and delete its five `print` lines.", "At the bottom, type `import random`, then `nums = list(range(20))`, then `random.shuffle(nums)`. `random.shuffle()` mixes a list into a random order (Unit 8 used the same `random` module for dice).", "Type `print(nums)`, then `print(selection_count(nums[:]), insertion_count(nums[:]))`. `nums[:]` is a slice of the whole list, which makes a copy, so each sort starts from the same shuffled list.", "Run it three times. Selection sort should show 190 every time; insertion sort less, usually somewhere around 110 (the most it can ever be is 190, on a list sorted backward)."], write:"Paste your three shuffled lists and counts. Which method does less work when data is already sorted?"}
      ], proof:"Hand-sorted cards with every pass written down. Comparison counts for both methods on three shuffled lists."},
   read:[
      {book:"ics", where:"Chapter 3, Section 3.5 “Sample Algorithms by Problem”: “Sorting”", note:"Goes on to merge sort, quicksort and heapsort, the faster methods this lesson doesn’t cover."},
      {book:"thinkpy", where:"Chapter 11, “Tuples”", note:"The tuple assignment behind the one-line swap."}
    ]
  },
  /* ===================== LESSON 4 · Sorting the Python way (id l6) ===================== */
  {id:"t2u11-l6",
   title:"Sorting the Python way",
   minutes:75,
   hook:{q:"What does `print(sorted([\"pear\", \"apple\", \"Banana\"]))` show?", options:["['apple', 'Banana', 'pear']", "['Banana', 'apple', 'pear']", "['pear', 'apple', 'Banana']", "An error: you can’t sort words with capitals"], answer:1, reveal:"`['Banana', 'apple', 'pear']`. Python compares text character by character using each character’s code number, and every capital letter A to Z comes before every lowercase a to z. So “Banana” sorts first. Adding `key=str.lower` fixes it. This lesson shows how to tell `sorted()` exactly what order you mean."},
   goals:["Use `sorted()`, `.sort()` and `reverse=True` correctly, and avoid the `x = x.sort()` slip", "Predict how text, capitals and numbers stored as text are ordered", "Sort by anything you choose with a key function, such as `len`, `str.lower`, `int` or a function of your own", "Read an item of a tuple by position, and explain what a stable sort keeps"],
   learn:[
      {h:"sorted() and .sort()", body:[
          {lead:"In real programs, you don’t write your own sort. Python’s built-in sorting is fast, well tested and flexible."},
          "Python has two ways to sort a list. You met both in {{py-lists|Unit 8}}:",
          {table:[
              ["You write", "What happens", "Gives back"],
              ["`sorted(scores)`", "Makes a **new** sorted list; `scores` is unchanged", "The new list"],
              ["`scores.sort()`", "Sorts `scores` **in place** (the list itself changes)", "`None`"],
              ["`sorted(scores, reverse=True)`", "Largest first (also works with `.sort()`)", "The new list"]
            ]},
          {code:['scores = [72, 95, 60]','new_list = sorted(scores)','print(new_list)','print(scores)','scores.sort()','print(scores)','print(sorted(scores, reverse=True))'].join("\n"), lang:"py", label:"Both ways", pylab:"pl-hello"},
          {ex:"[60, 72, 95]\n[72, 95, 60]\n[60, 72, 95]\n[95, 72, 60]", label:"What it prints", mono:true},
          "Line 2 makes a new list and leaves `scores` alone, so line 4 still shows the old order. Line 5 sorts `scores` itself. `reverse=True` turns the order around.",
          {h:"Your turn 1"},
          "In the Scratchpad, type these three lines and **predict** what they print before you run them:",
          {code:['scores = [72, 95, 60]','scores = scores.sort()','print(scores)'].join("\n"), lang:"py", label:"Predict, then type this", pylab:"pl-hello"},
          "You should see `None`. `.sort()` sorted the list and then returned `None`, and line 2 stored that `None` in `scores`. The sorted list is lost. Fix line 2 so the program prints `[60, 72, 95]`: either write `scores.sort()` on its own, or `scores = sorted(scores)`."
        ]},
      {h:"How Python orders text", body:[
          "Text is sorted character by character, by each character’s code number. That gives two surprises:",
          {code:['print(sorted(["pear", "apple", "Banana"]))','print(sorted(["10", "9", "100"]))'].join("\n"), lang:"py", label:"Two surprises", pylab:"pl-hello"},
          {ex:"['Banana', 'apple', 'pear']\n['10', '100', '9']", label:"What it prints", mono:true},
          {list:["**Capitals come first.** Every capital letter A to Z comes before every lowercase letter, so `\"Banana\"` comes before `\"apple\"`.", "**Numbers stored as text sort as text.** The first characters are compared first: “1” comes before “9”, just as “ant” comes before “bee”. “10” comes before “100” because it is shorter and otherwise the same. Data read from files often arrives as text, so this often surprises people (Unit 10’s CSV lesson converts values for exactly this reason)."]},
          {h:"Your turn 2"},
          "Predict first, then type and run: `print(sorted([\"cat\", \"Dog\", \"ant\", \"Bee\"]))`. Capitals first, then lowercase, so you should see `['Bee', 'Dog', 'ant', 'cat']`."
        ]},
      {h:"Sorting by what you choose: key functions", body:[
          "To sort by something other than the plain value, give `sorted()` a [[alg-key-function|key function]]: a function that takes one item and returns the value to sort it by. Python calls it once for each item and sorts by the results. The items themselves don’t change.",
          "You pass the function’s **name**, without parentheses. `len` is the function you know. `str.lower` is the `.lower()` method from Unit 8, written with `str.` in front so it can be passed by name. `int` turns text into a number:",
          {code:['fruit = ["pear", "apple", "Banana"]','print(sorted(fruit))','print(sorted(fruit, key=str.lower))','print(sorted(fruit, key=len))','print(sorted(["10", "9", "100"], key=int))'].join("\n"), lang:"py", label:"Four keys", pylab:"pl-hello"},
          {ex:"['Banana', 'apple', 'pear']\n['apple', 'Banana', 'pear']\n['pear', 'apple', 'Banana']\n['9', '10', '100']", label:"What it prints", mono:true},
          {list:["`key=str.lower` compares `\"banana\"`, `\"apple\"` and `\"pear\"`, but the result keeps the original words with their capitals.", "`key=len` compares the lengths 4, 5 and 6, so the shortest word comes first.", "`key=int` compares the numbers 10, 9 and 100. The result is still a list of strings."]},
          {h:"Your own key function"},
          "You can write your own key function with `def`. Here a list of {{py-dicts|dictionaries}} is sorted by page count:",
          {code:['books = [','    {"title": "Maps of Home", "pages": 320},','    {"title": "Quick Soups", "pages": 96},','    {"title": "Night Garden", "pages": 210},',']','','def by_pages(book):','    return book["pages"]','','for book in sorted(books, key=by_pages):','    print(book["pages"], book["title"])'].join("\n"), lang:"py", label:"Sorting records", pylab:"pl-hello"},
          {ex:"96 Quick Soups\n210 Night Garden\n320 Maps of Home", label:"What it prints", mono:true},
          "Python can’t compare two dictionaries, so `sorted(books)` on its own stops with a TypeError. `by_pages` gives Python a number to compare for each book.",
          "To sort a dictionary’s keys by their values, use the dictionary’s own `.get` as the key: `counts.get(\"tea\")` returns 4, the value for that key.",
          {code:['counts = {"tea": 4, "cake": 9, "jam": 2}','print(sorted(counts))','print(sorted(counts, key=counts.get, reverse=True))'].join("\n"), lang:"py", label:"Most popular first", pylab:"pl-hello"},
          {ex:"['cake', 'jam', 'tea']\n['cake', 'tea', 'jam']", label:"What it prints", mono:true},
          "Sorting a dictionary gives its keys. Without a key function they are in A to Z order; with `key=counts.get` they are in order of their values: 9, 4, 2.",
          {h:"Your turn 3"},
          "Write a key function that sorts words by their **last letter**. `word[-1]` is the last character of a string (Unit 8). Type it in the Scratchpad:",
          {ol:["Type `def last_letter(word):` and press [[kbd:Enter]]. The Lab adds four spaces.", "Type `return word[-1]` and press [[kbd:Enter]] twice.", "Tap **⌫** once. Type `words = [\"kiwi\", \"plum\", \"fig\", \"lime\"]` and press [[kbd:Enter]].", "Type `print(sorted(words, key=last_letter))`."]},
          "Run it. The last letters are i, m, g and e, so you should see `['lime', 'fig', 'kiwi', 'plum']`. If you see a `TypeError`, check that you wrote `key=last_letter` with no parentheses after the name."
        ]},
      {h:"Tuples and stable sorting", body:[
          "Pairs of values are often stored as **tuples**. A {{py-lists|tuple}} is written with parentheses, such as `(\"Hana\", 31)`. It works like a list that can’t be changed: you read its items by position, starting at 0.",
          {code:['runner = ("Hana", 31)','print(runner[0])','print(runner[1])'].join("\n"), lang:"py", label:"Reading a tuple", pylab:"pl-hello"},
          {ex:"Hana\n31", label:"What it prints", mono:true},
          "Python’s sorting is [[alg-stable-sort|stable]]: items with equal keys keep the order they had before. Watch Tomás and Mei, who both ran 28 minutes, and Hana and Sione, who both ran 31:",
          {code:['runners = [("Hana", 31), ("Tomás", 28),','           ("Sione", 31), ("Mei", 28)]','','def by_time(runner):','    return runner[1]','','print(sorted(runners, key=by_time))'].join("\n"), lang:"py", label:"Ties keep their order", pylab:"pl-hello"},
          {ex:"[('Tomás', 28), ('Mei', 28), ('Hana', 31), ('Sione', 31)]", label:"What it prints", mono:true},
          "`by_time` returns `runner[1]`, the time. Tomás was before Mei in the original list, so he stays before her; Hana stays before Sione. `reverse=True` keeps ties in their original order too.",
          "Stability lets you sort by two things. Sort by the less important thing first (say, name), then by the more important one (say, time). Runners with the same time stay in name order.",
          {tip:"You may see `key=lambda runner: runner[1]`. A `lambda` is a tiny function written in one line, with no name. It does exactly what `by_time` does; a named function is often easier to read."},
          {h:"Your turn 4"},
          "Open the runners code with **Try in Python Lab**. Run it and check the output. Then change the last line to `print(sorted(runners, key=by_time, reverse=True))` and **predict** the order before you run it. You should see `[('Hana', 31), ('Sione', 31), ('Tomás', 28), ('Mei', 28)]`: slowest first, and the ties still in their original order.",
          {lab:"pl-sortkey", t:"The **Sort books by pages** challenge: longest first, ties in their original order"}
        ]},
      {h:"Common misconceptions", body:[
          {list:["**“`sorted()` and `.sort()` are the same.”** `sorted()` returns a new list and leaves the old one alone; `.sort()` changes the list and returns `None`.", "**“Sorting text is alphabetical.”** It’s by character codes: capitals first, and digits compared one character at a time. Use `key=str.lower` or `key=int` to get the order people expect.", "**“The key needs parentheses: `key=len()`.”** Pass the function itself, `key=len`. With parentheses, Python tries to call `len` right away, with nothing to measure, and stops with a TypeError.", "**“A key function changes the items.”** It only decides the order. The result holds the original items.", "**“Sorting scrambles items that tie.”** Python’s sort is stable: ties keep their original order."]}
        ]}
    ],
   try:[
      {id:"t2u11-l3-x5", type:"mcq", after:1, q:"Lucía reads ticket numbers from a file as text: `nums = [\"12\", \"7\", \"110\"]`. What does `print(sorted(nums))` show?", options:[
          {t:"['7', '12', '110']", why:"This is the order for numbers, and `key=int` would give it. These items are strings, so Python compares them character by character."},
          {t:"['110', '12', '7']", ok:true, why:"These are strings, so “1” comes before “7”. Then “110” and “12” are compared by their second character, and “1” comes before “2”."},
          {t:"['12', '110', '7']", why:"Both start with “1”, so the second characters decide. The “1” in 110 comes before the “2” in 12."},
          {t:"An error, because you can’t sort numbers stored as text", why:"Python sorts strings without any error, but it sorts them as text. This is why the bug is easy to miss."}
        ]},
      {id:"t2u11-l3-x4", type:"match", after:2, q:"Match each call with the order it produces for `words`, a list of words with mixed capitals.", pairs:[
          ["`sorted(words, key=len)`", "Shortest word first", "`len` returns the length of each word, so Python compares the lengths."],
          ["`sorted(words, key=str.lower)`", "A to Z, ignoring capitals", "Python compares each word in lowercase, but the words themselves keep their capitals."],
          ["`sorted(words)`", "Capitalized words first, then lowercase ones", "Without a key, Python compares character codes, and A to Z come before a to z."],
          ["`sorted(words, reverse=True)`", "Plain order, backwards", "`reverse=True` turns the plain order around, so you get lowercase words from z down and then the capitalized ones."]
        ]},
      {id:"t2u11-l6-x1", type:"mcq", after:2, q:"`stock = {\"jam\": 5, \"tea\": 2, \"cake\": 8}`. What does `sorted(stock, key=stock.get)` give?", options:[
          {t:"['tea', 'jam', 'cake']", ok:true, why:"When you sort a dictionary, you get its keys. `stock.get` turns each key into its value (5, 2, 8), and Python puts the keys in order of those values, smallest first."},
          {t:"[2, 5, 8]", why:"These are the values in order, but sorting a dictionary gives you its **keys**. The values are only used to decide the order."},
          {t:"['cake', 'jam', 'tea']", why:"These are in A to Z order, which you’d get without a key function."},
          {t:"An error, because a dictionary can’t be sorted", why:"You can sort a dictionary, and you get a list of its keys. `key=stock.get` decides their order."}
        ]},
      {id:"t2u11-l3-x8", type:"explain", after:2, q:"Explain why `sorted([\"10\", \"9\", \"100\"])` gives `['10', '100', '9']`, and how a key function fixes it.", size:"2–3 sentences", hint:"Are these numbers or text? How is text compared?", model:"The items are strings, and text is sorted character by character, by each character’s code. The first characters are 1, 9 and 1, and “1” comes before “9”. “10” comes before “100” because it is shorter. So the result is in text order, not number order. Passing `key=int` tells `sorted()` to call `int()` on each item and sort by those numbers. It keeps the original strings, giving `['9', '10', '100']`.", points:["Says the items are strings, so they sort as text", "Explains character-by-character comparison (“1” before “9”)", "Says `key=int` sorts by the numeric value", "Notes the original strings are kept in the result"]},
      {id:"t2u11-l3-x7", type:"mcq", after:3, q:"`results = [(\"Ana\", 9.2), (\"Dmitri\", 8.7), (\"Priya\", 9.2)]` holds names and times in seconds. `by_time` is a key function that returns the time from each pair. What does `sorted(results, key=by_time)` give?", options:[
          {t:"[('Dmitri', 8.7), ('Priya', 9.2), ('Ana', 9.2)]", why:"Ana and Priya tie on 9.2. Python’s sort is stable, so they keep their original order, with Ana first."},
          {t:"[('Ana', 9.2), ('Priya', 9.2), ('Dmitri', 8.7)]", why:"You put the slowest first. Without `reverse=True`, the smallest key (8.7) comes first."},
          {t:"[('Dmitri', 8.7), ('Ana', 9.2), ('Priya', 9.2)]", ok:true, why:"The smallest time comes first. Ana and Priya tie, and a stable sort keeps them in their original order, so Ana is before Priya."},
          {t:"It varies from run to run when times tie", why:"Python guarantees that its sort is stable, so items that tie always keep their original order."}
        ]},
      {id:"t2u11-l6-x2", type:"spot", after:3, q:"Kenji wants his list of `(name, age)` tuples sorted from youngest to oldest. Tap every line with a bug.", ask:"a bug", mono:true, parts:[
          {t:"people = [(\"Kenji\", 34), (\"Ana\", 29)]", flag:false, why:"This line is fine. It makes a list of two tuples."},
          "\n",
          {t:"def by_age(person):", flag:false, why:"This line is fine, because a key function takes one item."},
          "\n    ",
          {t:"return person[2]", flag:true, why:"Positions start at 0, so the age is `person[1]`. A tuple with two items has no position 2, so Python stops with an IndexError."},
          "\n",
          {t:"print(sorted(people, key=by_age()))", flag:true, why:"With parentheses, Python calls `by_age` right away with no person, and stops with a TypeError. Pass only the name: `key=by_age`."}
        ]}
    ],
   apply:{intro:"Sort real data the Python way.", tasks:[
        {t:"Sort your own records", how:["In the Scratchpad, make a list of at least five dictionaries about something you know, such as books, recipes or plants. Give each one a `\"name\"` and a number, such as `{\"name\": \"Basil\", \"days\": 4}`.", "Write a key function that returns the number, and print the records sorted by it, smallest first.", "Print them sorted by name ignoring capitals. Your key function can return `item[\"name\"].lower()`.", "Print them by the number, largest first, with `reverse=True`.", "Add two records with the same number and check that they stay in their original order."], write:"Paste your code and the three outputs."},
        {t:"Two-step sort", how:["Make a list of tuples of a name and a score, with at least two ties, such as `[(\"Sione\", 7), (\"Ana\", 9), (\"Mei\", 7), (\"Dmitri\", 9)]`.", "Sort it by name first: `by_name = sorted(results)` (tuples are compared item by item, so the names decide).", "Then sort that result by score, highest first, with a key function that returns position 1 and `reverse=True`.", "For the example you should get `[('Ana', 9), ('Dmitri', 9), ('Mei', 7), ('Sione', 7)]`: highest score first, and names in A to Z order inside each score."], write:"Paste your code and output, and say which step kept the names in order."}
      ], proof:"Your own records sorted three ways with key functions. A two-step sort where ties stay in name order."},
   read:[
      {book:"thinkpy", where:"Chapter 9, “Lists”, and Chapter 11, “Tuples”", note:"Sorting lists, and how tuples are compared."}
    ]
  },
  /* ===================== LESSON 5 · How fast is it? (id l4) ===================== */
  {id:"t2u11-l4",
   title:"How fast is it? Counting steps and Big-O",
   minutes:90,
   hook:{q:"Ade’s selection sort takes about 1 second to sort 10,000 numbers. Roughly how long will it take for 20,000?", options:["About 1 second", "About 2 seconds", "About 4 seconds", "About 20 seconds"], answer:2, reveal:"About 4 seconds. Selection sort compares each item with roughly every other item. Twice the items means twice as many passes, and each pass makes twice as many comparisons: 2 × 2 = 4 times the work. This lesson shows how to see that coming: count the steps with small programs, time code with a stopwatch in Python, and name the growth with a shorthand called Big-O."},
   goals:["Count the steps of a loop, a nested loop and a halving loop, and predict how each count changes when the input doubles", "Describe growth as constant, logarithmic, linear, n log n or quadratic, and write it in Big-O notation", "Measure how long code takes with `time.perf_counter()`, and explain why timings vary", "Spot a hidden nested loop, such as `in` on a list inside a loop, and fix it with a set"],
   learn:[
      {h:"Two ways to measure speed", body:[
          {lead:"There are two honest ways to ask “how fast is this?”: count the steps, or time it with a clock."},
          "**Counting steps** is what you did in Lessons 2 and 3: count the checks a search makes or the comparisons a sort makes. The count is the same on every computer, so it is good for comparing methods and predicting what happens with more data.",
          "**Timing** means running the code and measuring how long it takes. That is what the person waiting actually feels, but it depends on the computer, on whatever else is running, and even on the version of Python. Run the same code twice and you get slightly different times.",
          "Professionals use both. Counting tells you how the work **grows**; timing tells you whether it is fast **enough** on real data. This lesson starts with counting, using programs small enough to check by hand."
        ]},
      {h:"Counting steps as the input grows", body:[
          "Here are three small programs. Each one counts its own steps for a list size `n` of 10, 20 and 40. Watch what happens to the count each time `n` **doubles**.",
          {h:"1. One loop"},
          {code:['for n in [10, 20, 40]:','    steps = 0','    for i in range(n):','        steps += 1','    print(n, steps)'].join("\n"), lang:"py", label:"one_loop.py", pylab:"pl-hello"},
          {ex:"10 10\n20 20\n40 40", label:"What it prints", mono:true},
          "One loop over `n` items takes `n` steps. Double `n`, and the steps double.",
          {h:"Your turn 1"},
          "Type `one_loop.py` in the Scratchpad, key by key:",
          {ol:["Type `for n in [10, 20, 40]:` and press [[kbd:Enter]]. The Lab adds four spaces.", "Type `steps = 0` and press [[kbd:Enter]].", "Type `for i in range(n):` and press [[kbd:Enter]]. Now there are eight spaces.", "Type `steps += 1` and press [[kbd:Enter]].", "Tap **⌫** once (back to four spaces) and type `print(n, steps)`."]},
          "Run it and check you get the three lines above. The `print` must line up with the inner `for`, so it runs once per size, after the inner loop has finished.",
          {h:"2. A loop inside a loop"},
          {code:['for n in [10, 20, 40]:','    steps = 0','    for i in range(n):','        for j in range(n):','            steps += 1','    print(n, steps)'].join("\n"), lang:"py", label:"nested_loop.py", pylab:"pl-hello"},
          {ex:"10 100\n20 400\n40 1600", label:"What it prints", mono:true},
          "For each of the `n` passes of the outer loop, the inner loop runs `n` times. So the steps are **n × n**, written **n²** (“n squared”). Example: for n = 10 that is 10 × 10 = 100. Double n to 20 and you get 20 × 20 = 400, which is **four times** as many. Doubling n doubles **both** loops, and 2 × 2 = 4.",
          {h:"Your turn 2"},
          "Change your program into `nested_loop.py`. Tap at the end of the line `for i in range(n):` and press [[kbd:Enter]] (eight spaces). Type `for j in range(n):`. Now the line `steps += 1` must move four spaces right: tap just before the `s` of `steps` and tap **⇥** once. Run it and check you get `100`, `400` and `1600`.",
          {h:"3. A loop that halves"},
          {code:['for n in [16, 32, 64]:','    steps = 0','    size = n','    while size > 1:','        size = size // 2','        steps += 1','    print(n, steps)'].join("\n"), lang:"py", label:"halving_loop.py", pylab:"pl-hello"},
          {ex:"16 4\n32 5\n64 6", label:"What it prints", mono:true},
          "This is the halving you met in binary search. The steps are the number of times you can halve n before you reach 1: that is **log₂ n**. Example: 16 → 8 → 4 → 2 → 1 is 4 halvings. Double n to 32, and you need just **one** more halving to get back to 16.",
          {h:"Your turn 3"},
          "Open `halving_loop.py` with **Try in Python Lab** and run it. Then change the list in the first line to `[1000, 2000, 1000000]`. **Predict** before you run: 1,000 needs 9 halvings (Lesson 2’s example). You should see `1000 9`, `2000 10` and `1000000 19`.",
          "Put the three results side by side:",
          {table:[
              ["n", "One loop", "Nested loop", "Halving loop"],
              ["10 or 16", "10", "100", "4"],
              ["20 or 32", "20", "400", "5"],
              ["40 or 64", "40", "1,600", "6"],
              ["When n doubles", "× 2", "× 4", "+ 1"]
            ]},
          {key:"Don’t ask only “how fast is it?” Ask “what happens when the data doubles?”"}
        ]},
      {h:"Big-O: naming the growth", body:[
          "Computer scientists name these kinds of growth with a shorthand called [[alg-big-o|Big-O notation]]. You write O(…), said “order of”, with a formula in n, the size of the input. It describes the **shape** of the growth, usually for the worst case, and ignores small details. A loop that does 3 things per item is still O(n): its work still doubles when n doubles.",
          {fig:"<svg viewBox=\"0 0 340 412\"><text x=\"10\" y=\"18\">Steps needed as the input grows</text><path class=\"d-ink\" d=\"M44,50 L44,296 L324,296\" stroke-width=\"1.5\"/><text class=\"s\" x=\"38\" y=\"300\" text-anchor=\"end\">0</text><text class=\"s\" x=\"38\" y=\"218\" text-anchor=\"end\">16</text><path class=\"d-soft\" d=\"M44,214 L324,214\" stroke-width=\"0.5\" stroke-dasharray=\"3 4\"/><text class=\"s\" x=\"38\" y=\"136\" text-anchor=\"end\">32</text><path class=\"d-soft\" d=\"M44,132 L324,132\" stroke-width=\"0.5\" stroke-dasharray=\"3 4\"/><text class=\"s\" x=\"38\" y=\"54\" text-anchor=\"end\">48</text><path class=\"d-soft\" d=\"M44,50 L324,50\" stroke-width=\"0.5\" stroke-dasharray=\"3 4\"/><text class=\"s\" x=\"44\" y=\"312\" text-anchor=\"middle\">0</text><text class=\"s\" x=\"114\" y=\"312\" text-anchor=\"middle\">4</text><text class=\"s\" x=\"184\" y=\"312\" text-anchor=\"middle\">8</text><text class=\"s\" x=\"254\" y=\"312\" text-anchor=\"middle\">12</text><text class=\"s\" x=\"324\" y=\"312\" text-anchor=\"middle\">16</text><text class=\"s\" x=\"184\" y=\"330\" text-anchor=\"middle\">n = number of items</text><text class=\"s\" x=\"50\" y=\"54\">steps</text><path class=\"d-rose\" d=\"M61.5,290.9 L65.9,288.0 L70.2,284.5 L74.6,280.3 L79.0,275.5 L83.4,270.1 L87.8,264.0 L92.1,257.2 L96.5,249.9 L100.9,241.9 L105.2,233.2 L109.6,223.9 L114.0,214.0 L118.4,203.4 L122.8,192.2 L127.1,180.4 L131.5,167.9 L135.9,154.7 L140.2,141.0 L144.6,126.6 L149.0,111.5 L153.4,95.8 L157.8,79.5 L162.1,62.5 L165.2,50.0\" stroke-width=\"2.5\" fill-opacity=\"0\"/><path class=\"d-gold\" d=\"M61.5,296.0 L65.9,293.9 L70.2,291.5 L74.6,288.8 L79.0,285.8 L83.4,282.5 L87.8,279.1 L92.1,275.4 L96.5,271.6 L100.9,267.7 L105.2,263.6 L109.6,259.4 L114.0,255.0 L118.4,250.5 L122.8,246.0 L127.1,241.3 L131.5,236.5 L135.9,231.6 L140.2,226.7 L144.6,221.6 L149.0,216.5 L153.4,211.3 L157.8,206.0 L162.1,200.7 L166.5,195.3 L170.9,189.8 L175.2,184.3 L179.6,178.7 L184.0,173.0 L188.4,167.3 L192.8,161.5 L197.1,155.7 L201.5,149.8 L205.9,143.9 L210.2,137.9 L214.6,131.8 L219.0,125.8 L223.4,119.6 L227.8,113.5 L232.1,107.2 L236.5,101.0 L240.9,94.7 L245.2,88.3 L249.6,81.9 L254.0,75.5 L258.4,69.1 L262.8,62.6 L267.1,56.0 L271.1,50.0\" stroke-width=\"2.5\" fill-opacity=\"0\" stroke-dasharray=\"7 4\"/><path class=\"d-lup\" d=\"M61.5,290.9 L65.9,289.6 L70.2,288.3 L74.6,287.0 L79.0,285.8 L83.4,284.5 L87.8,283.2 L92.1,281.9 L96.5,280.6 L100.9,279.3 L105.2,278.1 L109.6,276.8 L114.0,275.5 L118.4,274.2 L122.8,272.9 L127.1,271.7 L131.5,270.4 L135.9,269.1 L140.2,267.8 L144.6,266.5 L149.0,265.2 L153.4,264.0 L157.8,262.7 L162.1,261.4 L166.5,260.1 L170.9,258.8 L175.2,257.6 L179.6,256.3 L184.0,255.0 L188.4,253.7 L192.8,252.4 L197.1,251.2 L201.5,249.9 L205.9,248.6 L210.2,247.3 L214.6,246.0 L219.0,244.8 L223.4,243.5 L227.8,242.2 L232.1,240.9 L236.5,239.6 L240.9,238.3 L245.2,237.1 L249.6,235.8 L254.0,234.5 L258.4,233.2 L262.8,231.9 L267.1,230.7 L271.5,229.4 L275.9,228.1 L280.2,226.8 L284.6,225.5 L289.0,224.2 L293.4,223.0 L297.8,221.7 L302.1,220.4 L306.5,219.1 L310.9,217.8 L315.2,216.6 L319.6,215.3 L324.0,214.0\" stroke-width=\"2.5\" fill-opacity=\"0\"/><path class=\"d-sage\" d=\"M61.5,296.0 L65.9,294.4 L70.2,293.0 L74.6,291.9 L79.0,290.9 L83.4,290.0 L87.8,289.2 L92.1,288.5 L96.5,287.9 L100.9,287.3 L105.2,286.7 L109.6,286.2 L114.0,285.8 L118.4,285.3 L122.8,284.9 L127.1,284.5 L131.5,284.1 L135.9,283.7 L140.2,283.4 L144.6,283.1 L149.0,282.8 L153.4,282.5 L157.8,282.2 L162.1,281.9 L166.5,281.6 L170.9,281.4 L175.2,281.1 L179.6,280.9 L184.0,280.6 L188.4,280.4 L192.8,280.2 L197.1,280.0 L201.5,279.8 L205.9,279.6 L210.2,279.4 L214.6,279.2 L219.0,279.0 L223.4,278.8 L227.8,278.6 L232.1,278.4 L236.5,278.3 L240.9,278.1 L245.2,277.9 L249.6,277.8 L254.0,277.6 L258.4,277.5 L262.8,277.3 L267.1,277.2 L271.5,277.0 L275.9,276.9 L280.2,276.8 L284.6,276.6 L289.0,276.5 L293.4,276.4 L297.8,276.2 L302.1,276.1 L306.5,276.0 L310.9,275.9 L315.2,275.7 L319.6,275.6 L324.0,275.5\" stroke-width=\"2.5\" fill-opacity=\"0\" stroke-dasharray=\"2 3\"/><path class=\"d-ink\" d=\"M61.5,290.9 L65.9,290.9 L70.2,290.9 L74.6,290.9 L79.0,290.9 L83.4,290.9 L87.8,290.9 L92.1,290.9 L96.5,290.9 L100.9,290.9 L105.2,290.9 L109.6,290.9 L114.0,290.9 L118.4,290.9 L122.8,290.9 L127.1,290.9 L131.5,290.9 L135.9,290.9 L140.2,290.9 L144.6,290.9 L149.0,290.9 L153.4,290.9 L157.8,290.9 L162.1,290.9 L166.5,290.9 L170.9,290.9 L175.2,290.9 L179.6,290.9 L184.0,290.9 L188.4,290.9 L192.8,290.9 L197.1,290.9 L201.5,290.9 L205.9,290.9 L210.2,290.9 L214.6,290.9 L219.0,290.9 L223.4,290.9 L227.8,290.9 L232.1,290.9 L236.5,290.9 L240.9,290.9 L245.2,290.9 L249.6,290.9 L254.0,290.9 L258.4,290.9 L262.8,290.9 L267.1,290.9 L271.5,290.9 L275.9,290.9 L280.2,290.9 L284.6,290.9 L289.0,290.9 L293.4,290.9 L297.8,290.9 L302.1,290.9 L306.5,290.9 L310.9,290.9 L315.2,290.9 L319.6,290.9 L324.0,290.9\" stroke-width=\"2.5\" fill-opacity=\"0\"/><path class=\"d-rose\" d=\"M14,348 L44,348\" stroke-width=\"2.5\" fill-opacity=\"0\"/><text x=\"52\" y=\"352\">n² quadratic</text><path class=\"d-gold\" d=\"M180,348 L210,348\" stroke-width=\"2.5\" fill-opacity=\"0\" stroke-dasharray=\"7 4\"/><text x=\"218\" y=\"352\">n log n</text><path class=\"d-lup\" d=\"M14,370 L44,370\" stroke-width=\"2.5\" fill-opacity=\"0\"/><text x=\"52\" y=\"374\">n linear</text><path class=\"d-sage\" d=\"M180,370 L210,370\" stroke-width=\"2.5\" fill-opacity=\"0\" stroke-dasharray=\"2 3\"/><text x=\"218\" y=\"374\">log n</text><path class=\"d-ink\" d=\"M14,392 L44,392\" stroke-width=\"2.5\" fill-opacity=\"0\"/><text x=\"52\" y=\"396\">1 constant</text></svg>", alt:"A line chart of steps against n, the number of items, from 0 to 16. A flat line at 1 is constant. A dotted line, log n, rises very slowly to 4. A straight line, n, rises to 16. A dashed curve, n log n, rises faster and leaves the top of the chart (48) at about n = 13. The n² curve rises steepest and leaves the chart at about n = 7.", cap:"The common growth rates. The steeper the curve, the sooner more data becomes a problem."},
          {table:[
              ["Big-O", "Name", "Doubling n…", "Examples"],
              ["O(1)", "Constant", "Same work", "`items[5]`, `len(items)`, a dictionary lookup"],
              ["O(log n)", "Logarithmic", "One more step", "Binary search, the halving loop"],
              ["O(n)", "Linear", "Twice the work", "Linear search, `sum()`, `max()`, one loop over the data"],
              ["O(n log n)", "n log n", "A bit over twice", "`sorted()` and `.sort()`"],
              ["O(n²)", "Quadratic", "Four times the work", "Selection and insertion sort; a nested loop over the same data"]
            ]},
          "Where does n log n come from? Fast sorting methods such as merge sort split the list in half, sort each half, and merge the two sorted halves. The halving happens about log₂ n times, and each round of merging touches all n items. So the work is about n × log₂ n.",
          "The differences become huge as n grows. For a million items, O(log n) is about 20 steps, O(n) is a million, O(n log n) about 20 million, and O(n²) a million million. Even at a billion simple steps per second, a million million steps take over 16 minutes, while 20 million take a fiftieth of a second.",
          {tip:"Some problems are worse still. Trying every possible combination of n items can take 2ⁿ steps, which doubles with **each** extra item. The Codex entry {{algorithm-efficiency|How fast is it?}} says more about those."}
        ]},
      {h:"Timing code with time.perf_counter()", body:[
          "Counting is exact; timing shows the real experience. The standard library’s `time` module has a stopwatch for this: `time.perf_counter()`. It returns a number of seconds counted from some starting point. That starting point isn’t defined, so a single value means nothing: only the **difference** between two readings is useful.",
          {code:['import time','','numbers = list(range(1_000_000))','','start = time.perf_counter()','found = 999_999 in numbers','elapsed = time.perf_counter() - start','print(found, f"{elapsed:.5f} seconds")'].join("\n"), lang:"py", label:"How long does in take on a big list?", pylab:"pl-hello"},
          {ex:"True 0.01612 seconds", label:"One run (your time will differ)", mono:true},
          {list:["`1_000_000` is a million. Python lets you put underscores in long numbers to make them easier to read; they don’t change the value.", "Take a reading, run the code you are interested in, take another reading, and subtract.", "Time **only** the part you care about. Here the list is built before the first reading, so building it isn’t counted.", "`f\"{elapsed:.5f}\"` shows the number with 5 decimal places (Unit 8)."]},
          "999,999 is the last item in that list, so `in` has to check all million items: linear search’s worst case.",
          {h:"Your turn 4"},
          "Open the program with **Try in Python Lab** and run it three times. Write down the three times: they will not be the same. Then change `999_999 in numbers` to `0 in numbers` and run again. 0 is the first item, so the search stops at once and the time should be far smaller.",
          "Because timings vary, run code several times and compare typical values, not one lucky or unlucky run. Python also has a `timeit` module that repeats code for you. The Python Lab runs Python inside your browser, which is usually slower than Python installed on a computer, so only compare timings made in the same place."
        ]},
      {h:"The doubling test", body:[
          "Now put timing and growth together. This program times selection sort from Lesson 3 on lists of 1,000, 2,000 and 4,000 numbers. `list(range(n, 0, -1))` makes the numbers from n down to 1, so each list starts out backward. (Selection sort does the same comparisons on any order.)",
          {code:['import time','','def selection_sort(items):','    n = len(items)','    for i in range(n - 1):','        smallest = i','        for j in range(i + 1, n):','            if items[j] < items[smallest]:','                smallest = j','        items[i], items[smallest] = items[smallest], items[i]','','for n in [1000, 2000, 4000]:','    data = list(range(n, 0, -1))','    start = time.perf_counter()','    selection_sort(data)','    elapsed = time.perf_counter() - start','    print(n, f"{elapsed:.3f} seconds")'].join("\n"), lang:"py", label:"doubling_test.py", pylab:"pl-hello"},
          {ex:"1000 0.019 seconds\n2000 0.071 seconds\n4000 0.279 seconds", label:"One run (your times will differ)", mono:true},
          "Work out the ratio of each time to the one before it: 0.071 ÷ 0.019 is about 3.7, and 0.279 ÷ 0.071 is about 3.9. Each time the list doubles, the time goes up about **four** times, just as the n² step count predicts. Real timings wobble, so the ratios are close to 4 rather than exactly 4.",
          {h:"Your turn 5"},
          "Open `doubling_test.py` with **Try in Python Lab** and run it twice. Work out your ratios with a calculator. Are they near 4? On a slow device, if the Lab stops the program after 4 seconds, change the sizes to `[500, 1000, 2000]`."
        ]},
      {h:"Hidden loops and sets", body:[
          "You can often see the growth just by looking at the loops:",
          {list:["**No loop over the data**, just a few operations: O(1).", "**One loop** over n items: O(n).", "**A loop inside a loop**, both over the same data: O(n²).", "**Halving** what is left each time round: O(log n)."]},
          "The trap is that a single line can hide a loop. `x in some_list` is a linear search. Put it inside a `for` loop over another list of similar size and you have a nested loop in disguise: O(n²).",
          "The fix is often a [[alg-set|set]]. A set is a collection with no duplicates and no order. Like a dictionary’s keys, Python finds an item in a set directly. It doesn’t check the items one by one. So `item in a_set` takes about the same time however big the set is: O(1).",
          {code:['seen = set()','seen.add("tea")','seen.add("jam")','seen.add("tea")','print(len(seen))','print("jam" in seen)','print("cake" in seen)'].join("\n"), lang:"py", label:"A first set", pylab:"pl-hello"},
          {ex:"2\nTrue\nFalse", label:"What it prints", mono:true},
          {list:["`set()` makes an empty set. (Empty `{}` would make a dictionary, not a set.)", "`.add()` puts an item in. Adding “tea” a second time changes nothing, because a set never holds duplicates. That is why `len(seen)` is 2.", "`in` asks whether an item is there, as with lists, but much faster on big data.", "A set with items can also be written with curly brackets: `{\"tea\", \"jam\"}`. If you print a set, the order of its items can differ from run to run."]},
          {h:"Your turn 6"},
          "Type the seven lines in the Scratchpad and run them. Then add `seen.add(\"cake\")` before the last line and run again: the last two lines should now be `True` and `True`, and the first `3`.",
          {h:"Two ways to find a duplicate"},
          {code:['def has_duplicate_slow(items):','    for i in range(len(items)):','        for j in range(i + 1, len(items)):','            if items[i] == items[j]:','                return True','    return False','','def has_duplicate_fast(items):','    seen = set()','    for item in items:','        if item in seen:','            return True','        seen.add(item)','    return False'].join("\n"), lang:"py", label:"Two duplicate checkers"},
          "Both give the same answers. The first compares every pair: a nested loop, O(n²). The second remembers what it has seen in a set, and each `in` check is O(1), so the whole function is O(n). One run on a laptop, with the same Python the Lab uses and lists that had no duplicates (the worst case), gave these times. Yours will differ:",
          {table:[["Items", "Slow (nested loops)", "Fast (set)"], ["1,000", "0.014 s", "0.0001 s"], ["2,000", "0.066 s", "0.0003 s"], ["4,000", "0.367 s", "0.0003 s"]]},
          "The slow one roughly quadruples each time; the fast one barely changes. Both give the same answers, but only the slow one gets much worse as the data grows.",
          {tip:"When you see `if x in big_list:` inside a loop, ask: could `big_list` be a set or a dictionary instead? It is one of the most common speed fixes in real Python code."},
          {lab:"pl-duplicates", t:"The **Spot a duplicate, fast** challenge: replace a nested loop with a set"}
        ]},
      {h:"When speed matters, and when it doesn’t", body:["For 50 items, almost anything is fast enough. Write the clearest code first; {{readable-code|Unit 11}} explains why readable code matters more than clever code. Then, if a program is too slow on **real** data, measure before you change anything: the slow part is often not where you would guess. Tools called profilers measure where a program spends its time.", "When you do need speed, a better method usually beats a faster computer. A computer twice as fast lets an O(n²) program handle only about 1.4 times as much data in the same time, because 1.4 × 1.4 is about 2. Switching to an O(n log n) or O(n) method can turn hours into seconds."]},
      {h:"Common misconceptions", body:[
          {list:["**“O(1) means one step.”** It means the work doesn’t grow with n. A dictionary lookup does several operations, but the same number for 10 items or 10 million.", "**“Big-O tells you the time in seconds.”** It tells you how the work grows. Two O(n) programs can differ in speed by 10 times; Big-O says both double when n doubles.", "**“A faster computer will fix a slow method.”** For quadratic or worse, the work soon gets too big for any computer.", "**“One timing is enough.”** Timings vary from run to run and machine to machine. Repeat, and compare like with like.", "**“Always make code faster.”** Speed it up when it matters, after measuring. For small data, clear code wins."]}
        ]}
    ],
   try:[
      {id:"t2u11-l4-x9", type:"number", after:1, q:"In `nested_loop.py`, you change the list to `[80]`. What number of steps does it print?", answer:6400, tol:0, unit:"steps", why:"Both loops run 80 times, so the inner line runs 80 × 80 = **6,400** times. You can also start from 40, which gave 1,600. Doubling n multiplies the steps by 4, and 1,600 × 4 = 6,400.", wrongs:[
          {v:3200, tol:0, why:"You doubled the count for 40. When n doubles, **both** loops double, so there are 4 times as many steps."},
          {v:160, tol:0, why:"You added 80 + 80. The inner loop runs completely for every outer pass, so multiply the counts."},
          {v:80, tol:0, why:"One loop on its own would take 80 steps. This program has a loop inside a loop."}
        ]},
      {id:"t2u11-l4-x3", type:"number", after:2, q:"An O(n²) report takes 3 seconds for 5,000 rows. About how many seconds will it take for 10,000 rows?", answer:12, tol:1, unit:"seconds", why:"With quadratic growth, twice the rows means 2 × 2 = 4 times the work. So the report takes 3 × 4 = **12** seconds.", wrongs:[
          {v:6, tol:0.5, why:"You doubled the time because the data doubled, which is right for linear growth. Quadratic work grows with the square, so it takes 4 times as long."},
          {v:9, tol:0.5, why:"You squared the time (3 × 3). Square the *size* ratio instead, which is 2: 2 × 2 = 4, and 3 × 4 = 12."},
          {v:3, tol:0.5, why:"The time stays the same only for O(1) work. This report is O(n²), so more rows take longer."}
        ]},
      {id:"t2u11-l4-x2", type:"sort", after:2, q:"Sort each piece of code by how its work grows with n, the length of the lists.", buckets:["O(1) constant", "O(log n) logarithmic", "O(n) linear", "O(n²) quadratic"], items:[
          {t:"`first = prices[0]`", b:0, why:"Reading one position takes the same time however long the list is."},
          {t:"`phone[\"Mei\"]` in a dictionary", b:0, why:"Python finds a dictionary key directly, without checking the others."},
          {t:"Binary search in a sorted list", b:1, why:"Each check halves what’s left, so if n doubles, you need just one more check."},
          {t:"`total = sum(prices)`", b:2, why:"Python has to add every item once."},
          {t:"`max(scores)`", b:2, why:"The largest score could be anywhere, so Python has to look at every item once."},
          {t:"`for a in names:` with `for b in names:` inside it", b:3, why:"The outer loop makes n passes, and each pass does n steps, so the work is n × n."},
          {t:"`for x in list_a:` with `if x in list_b:` inside (both length n)", b:3, why:"On a list, `in` has to loop through the items, so this is really a loop inside a loop. Make `list_b` a set to get O(n)."}
        ]},
      {id:"t2u11-l4-x4", type:"match", after:2, q:"Match each method or operation with its usual Big-O.", pairs:[
          ["Linear search in a list", "O(n)", "In the worst case, linear search checks every item."],
          ["Binary search in a sorted list", "O(log n)", "Each check halves the list, so even a million items need only about 20 checks."],
          ["Selection sort", "O(n²)", "Selection sort is a nested loop. It makes about n × n ÷ 2 comparisons, whatever the data looks like."],
          ["Looking up a key in a dictionary", "O(1)", "Python goes straight to where the key is stored."],
          ["Python’s `sorted()`", "O(n log n)", "`sorted()` is much faster than n² and only a bit slower than n."]
        ]},
      {id:"t2u11-l4-x1", type:"mcq", after:3, q:"Mei times her function once and gets 0.8 seconds. She runs it again, unchanged, and gets 0.5 seconds. What’s the most likely explanation?", options:[
          {t:"Normal variation: other programs and the computer’s state affect each run, so she should time it several times", ok:true, why:"Timings always vary a little. Mei should repeat the measurement and look at typical values before she draws a conclusion."},
          {t:"Her code got faster because Python learned it", why:"Mei’s code didn’t change, and Python doesn’t improve it from one run to the next. The difference comes from the conditions around each run."},
          {t:"`perf_counter()` is broken, because it should give the same number every time", why:"`perf_counter()` measures the real time that passes, and that varies from run to run. So you need to measure the difference several times."},
          {t:"The second run must have skipped some of the work", why:"Nothing in the code changed, so it did the same work. The timing can vary even when the work doesn’t."}
        ]},
      {id:"t2u11-l4-x6", type:"mcq", after:3, q:"Which code measures how long `clean(rows)` takes, and only that?", options:[
          {t:"`start = time.perf_counter()`, then `clean(rows)`, then `print(time.perf_counter() - start)`", ok:true, why:"One reading is taken just before `clean(rows)` and one just after it, so the difference is the time that `clean(rows)` took."},
          {t:"`clean(rows)`, then `print(time.perf_counter())`", why:"One reading on its own means nothing, because the starting point of `perf_counter()` isn’t defined. You need the difference between two readings."},
          {t:"`start = time.perf_counter()`, then load the file, then `clean(rows)`, then `print(time.perf_counter() - start)`", why:"This also times loading the file, so the result isn’t the time for `clean` alone."},
          {t:"`print(len(rows))` before and after `clean(rows)`", why:"This prints how many rows there are. It doesn’t measure any time."}
        ]},
      {id:"t2u11-l4-x5", type:"spot", after:5, q:"Kenji’s script finds which new sign-ups were already members. With 50,000 of each it takes a very long time. Tap the line that makes it slow.", ask:"the slow part", mono:true, parts:[
          {t:"old = load_members()   # a list", flag:false, why:"The list is loaded only once, which is O(n). It isn’t the problem on its own."},
          "\n",
          {t:"common = []", flag:false, why:"Making an empty list takes no time worth measuring."},
          "\n",
          {t:"for email in new_signups:", flag:false, why:"One loop over the new sign-ups is O(n), which is fine by itself."},
          "\n    ",
          {t:"if email in old:", flag:true, why:"On a list, `in` is a linear search, and it runs once for every sign-up. Together they’re a hidden nested loop, O(n²). Make `old` a set first (`old = set(old)`), and each check becomes O(1)."},
          "\n        ",
          {t:"common.append(email)", flag:false, why:"Adding an item to the end of a list is quick. It’s O(1) each time."}
        ]},
      {id:"t2u11-l4-x8", type:"explain", after:5, q:"A program loops over 10,000 orders and, for each one, checks `if order_id in paid_list:`, where `paid_list` is a list of 10,000 IDs. Explain why this gets very slow as the data grows, and how a set fixes it.", hint:"What kind of search does `in` do on a list? What happens when it is inside a loop?", model:"`in` on a list is a linear search: it may check every item. Inside a loop over the orders, that is a nested loop in disguise. So the work is roughly n × n, which is O(n²). If you double the data, the time roughly quadruples. A set, like a dictionary’s keys, doesn’t search through its items. Python works out where an item must be stored and looks there. So each `in` takes about the same time however big the set is. Turn `paid_list` into a set once, before the loop. This makes the whole job about O(n).", points:["Says `in` on a list is a linear search", "Says inside a loop it becomes a hidden nested loop, O(n²)", "Says doubling the data roughly quadruples the time", "Says a set finds items directly, so converting once makes the job about O(n)"]},
      {id:"t2u11-l4-x7", type:"mcq", after:6, q:"Ana’s O(n²) program handles 10,000 records in an hour. She buys a computer that’s twice as fast. About how many records can it handle in an hour now?", options:[
          {t:"20,000", why:"For an O(n) program, you’d be right. With quadratic work, twice the records means four times the work, and a computer that’s twice as fast can’t do that in the same time."},
          {t:"About 14,000", ok:true, why:"In an hour, the new computer can do twice the work. For O(n²), that means about 1.4 times the records (1.4 × 1.4 ≈ 2). A better method would help far more."},
          {t:"40,000", why:"You have the relationship backwards. The work grows *faster* than the number of records, so Ana gains less than double."},
          {t:"10,000: speed doesn’t matter for Big-O", why:"A faster computer does help, but less than people expect. Big-O describes how the work grows, and says nothing about how fast a particular machine is."}
        ]}
    ],
   apply:{intro:"Measure real code and watch growth happen. On a computer you can try bigger sizes.", tasks:[
        {t:"List or set?", how:["Open the `perf_counter` example with **Try in Python Lab**. Run it three times and write down the times.", "Change the third line to `numbers = set(range(1_000_000))`, which makes a set of the same million numbers. Also change `.5f` to `.7f` in the last line: the set is so fast that 5 decimal places show only `0.00000`. Run it three times again.", "Compare. The set should be hundreds or thousands of times faster for `999_999 in numbers`."], write:"Paste your six times and say why the set is faster."},
        {t:"Fix a hidden nested loop", how:["Write a function `in_both(list_a, list_b)` that returns a list of the items that appear in both lists. Use a `for` loop over `list_a` with `if item in list_b:` inside.", "Time it with `list_a = list(range(5000))` and `list_b = list(range(2500, 7500))`. It should find 2,500 items.", "Now write `in_both_fast`, which first makes `seen = set(list_b)` and then checks `if item in seen:`. Time it on the same lists.", "On a computer, try 20,000 items too. The slow version takes about 16 times as long as for 5,000 (4 × 4); the fast one about 4 times."], write:"Paste your two functions, their times, and the line that made the slow version slow."}
      ], proof:"Timings that show a set lookup beating a list lookup. A hidden nested loop made fast with a set, with times for both versions."},
   read:[
      {book:"ics", where:"Chapter 3, Section 3.3 “Formal Properties of Algorithms”: “Time and Space Complexity” and “Big O Notation for Orders of Growth”", note:"Its “Arranging Invisible Icons in Quadratic Time” box is a real-life example of a quadratic slowdown."},
      {book:"missing", where:"Lecture “Debugging and Profiling”: the “Profiling” part, from “Timing” to “Benchmarking”", note:"Goes further than this lesson, into professional profiling tools."}
    ]
  },
  /* ===================== LESSON 6 · Recursion (id l5) ===================== */
  {id:"t2u11-l5",
   title:"Recursion: functions that call themselves",
   minutes:85,
   hook:{q:"What happens when this runs?\n\n`def countdown(n):`\n`    print(n)`\n`    countdown(n - 1)`\n\n`countdown(3)`", options:["It prints 3, 2, 1, then stops", "It prints 3, 2, 1, 0, then stops", "It prints 3, 2, 1, 0, -1, -2… until Python stops it with an error", "An error right away: a function can’t call itself"], answer:2, reveal:"It keeps counting into negative numbers until Python gives up with a `RecursionError`, after about a thousand calls. A function **can** call itself, but nothing here tells it when to stop. Add “if n is 0, stop” and it becomes a neat countdown. This lesson is about functions that call themselves, which is called recursion."},
   goals:["Explain recursion, and write a recursive function with a base case and a recursive case that moves toward it", "Trace a recursive call on the call stack, and explain what a `RecursionError` means and how to fix it", "Use a list slice such as `items[1:]` to pass a smaller list to a recursive call", "Choose between recursion and a loop for a task, and use recursion on lists inside lists"],
   learn:[
      {h:"A function that calls itself", body:[
          {lead:"Recursion means solving a problem by solving a smaller version of the same problem, until the problem is so small the answer is obvious."},
          "Picture a long line of people. You want to know your place, but you can only see the person in front. So you ask them, “What’s your place?” They don’t know either, so they ask the person in front of them, and so on, until the question reaches the first person, who says “1”. Each answer comes back down the line, plus one each time.",
          "That is [[alg-recursion|recursion]]: a function that calls **itself** on a smaller problem. Here is a countdown that works:",
          {code:['def countdown(n):','    if n == 0:','        print("Lift-off!")','    else:','        print(n)','        countdown(n - 1)','','countdown(3)'].join("\n"), lang:"py", label:"countdown.py", pylab:"pl-hello"},
          {ex:"3\n2\n1\nLift-off!", label:"What it prints", mono:true},
          "`countdown(3)` prints 3 and calls `countdown(2)`, which prints 2 and calls `countdown(1)`, and so on. When `n` reaches 0, the function prints “Lift-off!” and makes **no** further call. That is what was missing from the version in the warm-up.",
          {h:"Your turn 1"},
          "Type `countdown.py` in the Scratchpad, key by key:",
          {ol:["Type `def countdown(n):` and press [[kbd:Enter]].", "Type `if n == 0:` and press [[kbd:Enter]].", "Type `print(\"Lift-off!\")` and press [[kbd:Enter]].", "Tap **⌫** once. Type `else:` and press [[kbd:Enter]].", "Type `print(n)` and press [[kbd:Enter]], then `countdown(n - 1)` and press [[kbd:Enter]].", "Tap **⌫** twice to reach the left edge, and type `countdown(3)`."]},
          "Run it and compare with the output above. Then change the last line to `countdown(5)`: you should see 5, 4, 3, 2, 1 and `Lift-off!`."
        ]},
      {h:"Base case and recursive case", body:[
          "Every working recursive function has two parts:",
          {table:[
              ["Part", "What it does", "In countdown"],
              ["[[alg-base-case|Base case]]", "Answers directly, with no further call: this is where it stops", "`if n == 0:` print “Lift-off!”"],
              ["Recursive case", "Calls the function again on a **smaller** problem, one step nearer the base case", "`countdown(n - 1)`"]
            ]},
          "A classic example is the **factorial**. 5! (“five factorial”) means 5 × 4 × 3 × 2 × 1 = 120. Notice that 5! = 5 × 4!, and 4! = 4 × 3!, and so on, down to 1! = 1. That is already a recursive description, and it turns straight into Python:",
          {code:['def factorial(n):','    if n <= 1:','        return 1','    return n * factorial(n - 1)','','print(factorial(5))'].join("\n"), lang:"py", label:"factorial.py", pylab:"pl-hello"},
          {ex:"120", label:"What it prints", mono:true},
          "Trace `factorial(3)`: it can’t answer yet, so it works out `3 * factorial(2)`. That needs `factorial(2)`, which needs `2 * factorial(1)`. `factorial(1)` is the base case and returns 1. Now the waiting calls can finish: `factorial(2)` returns 2 × 1 = 2, and `factorial(3)` returns 3 × 2 = 6.",
          "You can make Python show this order. This version prints a line when each call starts and when it finishes:",
          {code:['def factorial(n):','    print("start", n)','    if n <= 1:','        print("base case, return 1")','        return 1','    answer = n * factorial(n - 1)','    print("finish", n, "return", answer)','    return answer','','print(factorial(3))'].join("\n"), lang:"py", label:"factorial_trace.py", pylab:"pl-hello"},
          {ex:"start 3\nstart 2\nstart 1\nbase case, return 1\nfinish 2 return 2\nfinish 3 return 6\n6", label:"What it prints", mono:true},
          "All three calls **start** before any of them **finishes**. The last call to start, `factorial(1)`, is the first to finish.",
          {h:"Your turn 2"},
          "Open `factorial_trace.py` with **Try in Python Lab** and run it. Then change the last line to `print(factorial(4))`. **Predict** the first line and the last two lines before you run it. You should see `start 4` first, then `finish 4 return 24` and `24` at the end.",
          {key:"Two questions for any recursive function: where does it stop (base case)? And does every call get closer to stopping?"}
        ]},
      {h:"The call stack", body:[
          "How does Python keep track of all those half-finished calls? With the [[alg-call-stack|call stack]]. Every time a function is called, Python puts a new **frame** on top of a stack, like a plate on a pile. The frame holds that call’s own variables: each call to `factorial` has its own `n`. When a call returns, its frame comes off the top and the call underneath carries on.",
          {fig:"<svg viewBox=\"0 0 340 336\"><defs><marker id=\"t2u11-l5-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><text x=\"10\" y=\"18\">factorial(3): calls pile up</text><text class=\"s\" x=\"10\" y=\"40\">Newest call on top</text><text class=\"s\" x=\"282\" y=\"40\" text-anchor=\"middle\">Answers</text><rect class=\"d-sage\" x=\"10\" y=\"50\" width=\"200\" height=\"56\" rx=\"7\" stroke-width=\"1.5\"/><text class=\"mono\" x=\"20\" y=\"72\">factorial(1)</text><text class=\"s\" x=\"20\" y=\"94\">base case: no more calls</text><rect class=\"d-lup\" x=\"234\" y=\"61\" width=\"96\" height=\"34\" rx=\"7\" stroke-width=\"1.5\"/><text x=\"282\" y=\"83\" text-anchor=\"middle\">returns 1</text><path class=\"d-ink\" stroke-width=\"2\" marker-end=\"url(#t2u11-l5-a)\" d=\"M282,95 L282,137\"/><rect class=\"d-panel\" x=\"10\" y=\"130\" width=\"200\" height=\"56\" rx=\"7\" stroke-width=\"1.5\"/><text class=\"mono\" x=\"20\" y=\"152\">factorial(2)</text><text class=\"s\" x=\"20\" y=\"174\">2 * factorial(1): waits</text><rect class=\"d-lup\" x=\"234\" y=\"141\" width=\"96\" height=\"34\" rx=\"7\" stroke-width=\"1.5\"/><text x=\"282\" y=\"163\" text-anchor=\"middle\">2 × 1 = 2</text><path class=\"d-ink\" stroke-width=\"2\" marker-end=\"url(#t2u11-l5-a)\" d=\"M282,175 L282,217\"/><rect class=\"d-panel\" x=\"10\" y=\"210\" width=\"200\" height=\"56\" rx=\"7\" stroke-width=\"1.5\"/><text class=\"mono\" x=\"20\" y=\"232\">factorial(3)</text><text class=\"s\" x=\"20\" y=\"254\">3 * factorial(2): waits</text><rect class=\"d-gold\" x=\"234\" y=\"221\" width=\"96\" height=\"34\" rx=\"7\" stroke-width=\"1.5\"/><text x=\"282\" y=\"243\" text-anchor=\"middle\">3 × 2 = 6</text><path class=\"d-ink\" stroke-width=\"2\" marker-end=\"url(#t2u11-l5-a)\" d=\"M180,210 L180,190\"/><text class=\"s\" x=\"144\" y=\"204\">calls</text><path class=\"d-ink\" stroke-width=\"2\" marker-end=\"url(#t2u11-l5-a)\" d=\"M180,130 L180,110\"/><text class=\"s\" x=\"144\" y=\"124\">calls</text><text class=\"s\" x=\"10\" y=\"284\">First call at the bottom. Each call waits</text><text class=\"s\" x=\"10\" y=\"302\">for the one above it. The newest call</text><text class=\"s\" x=\"10\" y=\"320\">finishes first; answers are handed down.</text></svg>", alt:"Three frames stacked on top of each other. At the bottom, the first call, factorial(3), works out 3 * factorial(2) and waits. Above it, factorial(2) works out 2 * factorial(1) and waits. On top, the newest call, factorial(1), is the base case and makes no more calls. Arrows labeled calls point upward. On the right, answers are handed down: factorial(1) returns 1, factorial(2) returns 2 × 1 = 2, and factorial(3) returns 3 × 2 = 6.", cap:"Calls pile up until the base case; then the answers are handed back down, newest call first."},
          "You have already seen the stack: a {{py-errors-tracebacks|traceback}} (Unit 8) lists the calls that were on the stack when the error happened, with the newest call last.",
          "The stack can’t grow forever. Python stops runaway recursion with a `RecursionError` before it can crash. Standard Python allows about 1,000 calls; after `import sys`, `print(sys.getrecursionlimit())` shows the limit (1000 in the Lab).",
          {h:"Your turn 3"},
          "See the error for yourself. In the Scratchpad, press **Clear** and type the warm-up’s countdown, which has no base case: `def countdown(n):`, [[kbd:Enter]], `print(n)`, [[kbd:Enter]], `countdown(n - 1)`, [[kbd:Enter]], tap **⌫** once, then `countdown(3)`. Run it.",
          "You should see a long column of numbers going down past 0, to about -990. Then a `RecursionError`, and Python says `maximum recursion depth exceeded`. Nothing is harmed; Python stopped the program on purpose.",
          "A `RecursionError` almost always means a missing base case, or a recursive case that doesn’t get smaller. Fix the function. Python can raise the limit, but that only hides the bug, and Python’s documentation warns that a limit set too high can crash Python itself."
        ]},
      {h:"Smaller lists: slices", body:[
          "Recursion on a list needs a way to pass on a **smaller** list. A list slice does that. You met slices on strings in Unit 8: `\"Python\"[1:]` is `\"ython\"`. They work the same way on lists. `items[1:]` means “the list from position 1 to the end”: everything except the first item. The original list doesn’t change.",
          {code:['numbers = [5, 2, 9]','print(numbers[0])','print(numbers[1:])','print([9][1:])'].join("\n"), lang:"py", label:"First item and the rest", pylab:"pl-hello"},
          {ex:"5\n[2, 9]\n[]", label:"What it prints", mono:true},
          "A list of one item without its first item is the empty list, `[]`. That makes the empty list a natural base case. Here is a recursive total:",
          {code:['def sum_list(numbers):','    if len(numbers) == 0:','        return 0','    return numbers[0] + sum_list(numbers[1:])','','print(sum_list([5, 2, 9]))','print(sum_list([]))'].join("\n"), lang:"py", label:"sum_list.py", pylab:"pl-hello"},
          {ex:"16\n0", label:"What it prints", mono:true},
          {list:["Base case: the total of an empty list is 0.", "Recursive case: the first number plus the total of the rest. `sum_list([5, 2, 9])` is 5 + `sum_list([2, 9])`, which is 5 + 2 + `sum_list([9])`, which is 5 + 2 + 9 + `sum_list([])`, which is 5 + 2 + 9 + 0 = 16.", "Every call passes a list one item shorter, so it is sure to reach the empty list."]},
          {h:"Your turn 4"},
          "Type `sum_list.py` in the Scratchpad:",
          {ol:["Type `def sum_list(numbers):` and press [[kbd:Enter]].", "Type `if len(numbers) == 0:` and press [[kbd:Enter]].", "Type `return 0` and press [[kbd:Enter]].", "Tap **⌫** once. Type `return numbers[0] + sum_list(numbers[1:])` and press [[kbd:Enter]].", "Tap **⌫** once. Type `print(sum_list([5, 2, 9]))`, press [[kbd:Enter]], and type `print(sum_list([]))`."]},
          "Run it: `16` and `0`. Now make a copy that **counts** the items instead of adding them: change every `sum_list` to `count_list` (four places), and change `numbers[0] +` to `1 +`. Run it: you should see `3` and `0`."
        ]},
      {h:"When recursion fits, and when a loop is better", body:[
          "Anything recursion does, a loop can do too, and often more simply. Here is factorial with a loop. `result *= k` means `result = result * k`, just as `+=` adds:",
          {code:['def factorial(n):','    result = 1','    for k in range(2, n + 1):','        result *= k','    return result','','print(factorial(5))'].join("\n"), lang:"py", label:"factorial with a loop", pylab:"pl-hello"},
          {ex:"120", label:"What it prints", mono:true},
          "Same answer, no stack of waiting calls, and no limit of about 1,000. A recursive `sum_list` on a list of 100,000 numbers would hit the limit; `sum()` or a loop would not.",
          "Recursion is useful when the data itself has **things inside things**: lists inside lists, folders inside folders, a family tree of children and grandchildren. A loop handles one level; recursion handles any depth, because each inner part is a smaller version of the whole. `type(item) == list` is True when an item is itself a list:",
          {code:['def total(items):','    result = 0','    for item in items:','        if type(item) == list:','            result += total(item)','        else:','            result += item','    return result','','print(total([1, [2, 3], [4, [5, 6]]]))'].join("\n"), lang:"py", label:"Totaling lists inside lists", pylab:"pl-hello"},
          {ex:"21", label:"What it prints", mono:true},
          "When an item is a plain number, it is added directly: that is the base case. When it is a list, `total` calls itself on that smaller list and adds what comes back.",
          {table:[
              ["Use a loop when…", "Recursion may be clearer when…"],
              ["You repeat a step a known number of times", "The data is nested to any depth"],
              ["You go through a flat list once", "The problem splits into smaller copies of itself"],
              ["The depth could reach thousands", "The depth stays small (dozens or hundreds)"]
            ]},
          "Binary search (Lesson 2) can also be written recursively: each call searches one half, which is a smaller binary search. On a million items that is only about 20 calls deep, far below the limit, because each call halves the problem. Fast sorting methods such as merge sort work in the same way. In everyday Python, though, loops are more common.",
          {lab:"pl-recursion", t:"The **Total a list of lists** challenge: fix `total` with recursion"},
          {h:"Your turn 5"},
          "After the Lab challenge, try a variation in the Scratchpad. Open `total` from above with **Try in Python Lab** and change it to `count_numbers`, which **counts** the numbers instead of adding them: rename the function in its `def` line and in the line where it calls itself, and change `result += item` to `result += 1`. Then print `count_numbers([1, [2, 3], [4, [5, 6]]])` and `count_numbers([[], [7, []], 1])`. You should see `6` and `2`."
        ]},
      {h:"Common misconceptions", body:[
          {list:["**“A function can’t call itself.”** It can; it just needs a base case.", "**“Recursion is faster than a loop.”** Usually it isn’t, in Python. Choose it when it makes the code clearer.", "**“Fix a RecursionError by raising the limit.”** Fix the base case or make each call smaller.", "**“`items[1:]` removes the first item from the list.”** It makes a new, shorter list. The original list is unchanged.", "**“The first call finishes first.”** The newest call, at the top of the stack, finishes first."]}
        ]}
    ],
   try:[
      {id:"t2u11-l5-x1", type:"mcq", after:1, q:"Which line is the **base case** in this function?\n\n`def power_of_two(n):`\n`    if n == 0:`\n`        return 1`\n`    return 2 * power_of_two(n - 1)`", options:[
          {t:"`if n == 0: return 1`", ok:true, why:"This case gives its answer directly, without another call, so every chain of calls stops here."},
          {t:"`return 2 * power_of_two(n - 1)`", why:"This line is the recursive case, because it calls the function again with a smaller `n`."},
          {t:"`def power_of_two(n):`", why:"This line only gives the function a name and a parameter. It doesn’t decide when to stop."},
          {t:"There isn’t one, so this will cause a RecursionError", why:"There is a base case: when `n` reaches 0, the function returns 1. Each call subtracts 1, so any whole number from 0 up gets there."}
        ]},
      {id:"t2u11-l5-x2", type:"number", after:1, q:"What does this print?\n\n`def sum_to(n):`\n`    if n == 0:`\n`        return 0`\n`    return n + sum_to(n - 1)`\n\n`print(sum_to(4))`", answer:10, tol:0, unit:"", why:"Each call adds its own number: `sum_to(4)` = 4 + `sum_to(3)` = 4 + 3 + `sum_to(2)` = 4 + 3 + 2 + 1 + `sum_to(0)`. Since `sum_to(0)` is 0, the total is **10**.", wrongs:[
          {v:24, tol:0, why:"You multiplied 4 × 3 × 2 × 1, which is the factorial. This function adds with `+`."},
          {v:6, tol:0, why:"You left out the 4 from the first call. Each call adds its own `n` before it hands over the rest."},
          {v:4, tol:0, why:"The first call returns more than `n`. It adds `n` to the result of the smaller call."}
        ]},
      {id:"t2u11-l5-x3", type:"order", after:2, q:"Put the events of `factorial(3)` in the order they happen.", items:[
          {t:"`factorial(3)` starts and needs `factorial(2)`, so it waits", why:"The first call can’t answer until it knows 2!."},
          {t:"`factorial(2)` starts and needs `factorial(1)`, so it waits", why:"The second call gets its own frame on top of the stack."},
          {t:"`factorial(1)` hits the base case and returns 1", why:"The call that started last is the first to finish."},
          {t:"`factorial(2)` returns 2 × 1 = 2", why:"This call was waiting for the answer from above. Now it has it and can finish."},
          {t:"`factorial(3)` returns 3 × 2 = 6", why:"The call that started first is the last to finish."}
        ]},
      {id:"t2u11-l5-x9", type:"explain", after:2, q:"Explain what a recursive function needs in order to stop, using factorial as an example, and what a `RecursionError` usually tells you.", hint:"Two questions: where does it stop, and does every call get closer to stopping?", model:"A recursive function solves a problem by calling itself on a smaller version of the same problem. It needs two things. One is a base case, a case small enough to answer directly with no further call. The other is a recursive case that calls itself on something closer to that base case. For factorial, `factorial(1)` returns 1, and `factorial(n)` returns `n * factorial(n - 1)`. So every call gets one step nearer to 1. Unfinished calls wait on the call stack. Suppose the base case is missing, or the calls don’t get smaller. Then the stack keeps growing until Python stops it with a `RecursionError`. So the fix is the base case, not a higher limit.", points:["Names a base case that answers without calling itself", "Names a recursive case that moves toward the base case", "Uses factorial correctly as the example", "Says a RecursionError usually means a missing base case or calls that don’t shrink"]},
      {id:"t2u11-l5-x10", type:"mcq", after:3, q:"`colors = [\"red\", \"blue\", \"green\"]`. What does `print(colors[1:])` show, and what is `colors` afterward?", options:[
          {t:"`['blue', 'green']`, and `colors` is unchanged", ok:true, why:"`[1:]` means from position 1 to the end, so the first item is left out. A slice makes a new list, and the original stays as it was."},
          {t:"`['blue', 'green']`, and `colors` has lost `\"red\"`", why:"You’re right about what’s printed, but a slice never changes the original list. It makes a new, shorter one."},
          {t:"`blue`", why:"You’d get one item with `colors[1]`. The colon makes it a slice, so you get everything from position 1 on, as a list."},
          {t:"`['red']`", why:"You’d get this from `colors[:1]`, the part **before** position 1."}
        ]},
      {id:"t2u11-l5-x4", type:"spot", after:3, q:"Hana’s recursive `total` should add up a flat list of numbers, and `total([])` should be 0. Tap every line with a bug.", ask:"a bug", mono:true, parts:[
          {t:"def total(items):", flag:false, why:"This line is fine. It names the function and its parameter."},
          "\n    ",
          {t:"if len(items) == 0:", flag:false, why:"This line is fine, because an empty list is the right base case."},
          "\n        ",
          {t:"return 1", flag:true, why:"If there are no numbers, the total is 0, not 1. With 1, every answer comes out one too big."},
          "\n    ",
          {t:"return items[0] + total(items)", flag:true, why:"The list never gets smaller, so the function never reaches the base case and stops with a RecursionError. Pass on the rest of the list, `items[1:]`."}
        ]},
      {id:"t2u11-l5-x5", type:"sort", after:4, q:"For each task, which is the more natural fit?", buckets:["A loop", "Recursion"], items:[
          {t:"Add up the numbers from 1 to 100", b:0, why:"You know how many times to repeat, and each step is easy, so use `for` with `range()` (or just `sum(range(1, 101))`)."},
          {t:"Total numbers in lists inside lists inside lists, to any depth", b:1, why:"Each inner list is a smaller version of the same problem, so the function can call itself on it."},
          {t:"Ask for an age again until the answer is a valid number", b:0, why:"A `while` loop can repeat the question until the answer is a valid number."},
          {t:"List everyone in a family tree: each person’s children, their children, and so on", b:1, why:"Each person’s descendants form a smaller family tree, so the same function can list them too."},
          {t:"Print each item in a shopping list", b:0, why:"The shopping list is flat, and you go through it once, so a `for` loop is all you need."}
        ]}
    ],
   apply:{intro:"Write recursive functions and compare them with loops.", tasks:[
        {t:"Recursion or loop?", how:["Write a loop version of `sum_list`: start `result = 0`, add each number in a `for` loop, and return `result`.", "Test both versions on `[]`, `[5]` and `[1, 2, 3, 4]`. Expected: `0`, `5` and `10` from each.", "Try both on `list(range(5000))`. The loop gives `12497500`; the recursive version stops with a `RecursionError`, because it would need 5,000 calls."], write:"Paste both functions and your outputs. Which do you find clearer?"},
        {t:"Biggest in a nested list", how:["Write `biggest(items)` for lists of positive numbers that may contain lists, to any depth. Start with `best = 0`. (Starting at 0 is safe here because every number is positive.)", "For each item: if it is a list, compare `biggest(item)` with `best`; otherwise compare the item itself. Keep the larger one.", "Test it: `biggest([3, [8, 1], [2, [9, 4]]])` should be `9`, and `biggest([[], [5]])` should be `5`."], write:"Paste your function and the two outputs. Which line is the base case?"}
      ], proof:"Recursive and loop versions of a list total, and the RecursionError you met. A recursive function that finds the biggest number in a nested list."},
   read:[
      {book:"thinkpy", where:"Chapter 5, “Conditionals and Recursion” (the sections on recursion, stack diagrams and infinite recursion) and Chapter 6, “Return Values” (recursion with return values, the “leap of faith” and Fibonacci)"},
      {book:"ics", where:"Background reading: Chapter 3, Section 3.4 “Algorithmic Paradigms”: “Divide and Conquer Algorithms”", note:"Recursion behind binary search and merge sort."}
    ]
  },
  /* ===================== LESSON 7 · Simulation (id l7) ===================== */
  {id:"t2u11-l7",
   title:"Simulation: estimating with chance",
   minutes:80,
   hook:{q:"You roll one die 4 times. What is the chance of getting at least one six?", options:["Less than a half", "About a half: a bit more than 0.5", "Exactly 4 in 6, about 0.67", "Certain: four rolls must include a six"], answer:1, reveal:"A bit more than a half: about 0.518. Many people guess 4 × 1/6, about 0.67, but that counts some rolls twice. In this lesson the computer finds the answer by rolling dice thousands of times and counting. That method is called simulation, and you can check its answer against the exact one."},
   goals:["Explain what a simulation is, and run one with Python’s `random` module", "Use a seed to make random results repeatable, and explain what pseudo-random means", "Estimate a chance with the Monte Carlo method, and see the estimate get closer as the number of trials grows", "Say what a simulation assumes, and why its answer is an estimate"],
   learn:[
      {h:"Simulation: let the computer roll the dice", body:[
          {lead:"A simulation is a program that imitates a real process, often one with chance in it. You see what tends to happen without doing it thousands of times for real."},
          "That is a [[alg-simulation|simulation]]. You met the `random` module in {{py-modules|Unit 8}}: `random.randint(1, 6)` rolls a die, and it includes both 1 and 6.",
          "Computers can’t really be random. Python’s random numbers are [[alg-pseudo-random|pseudo-random]]: a formula produces a long sequence of numbers that looks random. The [[alg-seed|seed]] decides where in that sequence Python starts. `random.seed(7)` sets the seed to 7. **Same seed, same “random” numbers, every run:**",
          {code:['import random','','random.seed(7)','print(random.randint(1, 6), random.randint(1, 6), random.randint(1, 6))','random.seed(7)','print(random.randint(1, 6), random.randint(1, 6), random.randint(1, 6))'].join("\n"), lang:"py", label:"A seed repeats the numbers", pylab:"pl-hello"},
          {ex:"3 2 4\n3 2 4", label:"What it prints (Python 3.13 and 3.14)", mono:true},
          "Setting the seed to 7 again restarts the same sequence, so the second line repeats the first. That is useful for testing and for sharing results: anyone who runs your program on the same Python version gets your numbers. Without a seed, Python picks a different starting point each run.",
          {h:"Your turn 1"},
          "Type the program in the Scratchpad and run it twice. Both runs should show `3 2 4` twice. Then delete **both** `random.seed(7)` lines and run it a few more times: now the numbers change every run.",
          {tip:"Python’s documentation says its `random` module can change its formulas between versions, so a seed gives the same numbers only on the same Python version. A newer Python may give different numbers for the same seed. The Lab runs Python 3.14."},
          {warn:"Python’s documentation also warns that the `random` module must not be used for security, such as passwords or secret links. Use the `secrets` module for that."}
        ]},
      {h:"Counting the results", body:[
          "Roll a die 6,000 times and count each face with a dictionary. `counts.get(face, 0)` gives the count so far, or 0 if that face hasn’t appeared yet (Unit 8):",
          {code:['import random','','random.seed(7)','counts = {}','for roll in range(6000):','    face = random.randint(1, 6)','    counts[face] = counts.get(face, 0) + 1','','for face in range(1, 7):','    print(face, counts[face])'].join("\n"), lang:"py", label:"dice.py", pylab:"pl-hello"},
          {ex:"1 1038\n2 1020\n3 1000\n4 969\n5 953\n6 1020", label:"What it prints (Python 3.13 and 3.14)", mono:true},
          "Each face comes up close to 1,000 times, as you would expect from a fair die, but not exactly: that is chance at work.",
          {h:"Your turn 2"},
          "Type `dice.py` in the Scratchpad:",
          {ol:["Type `import random` and press [[kbd:Enter]] twice. Type `random.seed(7)` and press [[kbd:Enter]].", "Type `counts = {}` and press [[kbd:Enter]].", "Type `for roll in range(6000):` and press [[kbd:Enter]]. The Lab adds four spaces.", "Type `face = random.randint(1, 6)` and press [[kbd:Enter]].", "Type `counts[face] = counts.get(face, 0) + 1` and press [[kbd:Enter]] twice.", "Tap **⌫** once. Type `for face in range(1, 7):` and press [[kbd:Enter]].", "Type `print(face, counts[face])`."]},
          "Run it and compare with the output above. Then change `6000` to `60` and run again. With only 60 rolls, the counts are much further from even. With fewer rolls, chance has a bigger effect."
        ]},
      {h:"Monte Carlo: estimate by trying many times", body:[
          "The [[alg-monte-carlo|Monte Carlo method]] estimates an answer by running a random experiment many times and counting the results. The question from the warm-up: if you roll a die 4 times, what is the chance of at least one six?",
          {code:['import random','','def at_least_one_six(rolls):','    for _ in range(rolls):','        if random.randint(1, 6) == 6:','            return True','    return False','','random.seed(3)','for trials in [100, 10_000, 100_000]:','    wins = 0','    for _ in range(trials):','        if at_least_one_six(4):','            wins += 1','    print(trials, wins / trials)'].join("\n"), lang:"py", label:"six.py", pylab:"pl-hello"},
          {ex:"100 0.5\n10000 0.5185\n100000 0.51545", label:"What it prints (Python 3.13 and 3.14)", mono:true},
          {list:["`at_least_one_six(4)` rolls up to 4 times and returns True as soon as a 6 appears. If no roll is a 6, it returns False after the loop.", "The `_` in `for _ in range(…)` is a name for a loop variable you don’t need. It just means “repeat this many times”.", "Each **trial** is one go of the experiment: four rolls. `wins / trials` is the share of trials that had a six."]},
          "Is 0.515 right? Here the exact answer can be worked out, in plain words:",
          {ex:"Chance one roll is NOT a six: 5 in 6, or 5/6.\nChance four rolls are ALL not six: 5/6 × 5/6 × 5/6 × 5/6\n  = 625/1296 ≈ 0.482\nSo the chance of AT LEAST ONE six = 1 − 0.482 ≈ 0.518", label:"Example: the exact answer", mono:true},
          "With 100 trials the estimate (0.5) was rough. With 10,000 and 100,000 it was within about 0.003 of the exact answer. **More trials usually means a closer estimate**, though never a guaranteed exact one. Monte Carlo is most useful when there is **no** easy exact answer, such as how long a line at a ticket office gets.",
          {h:"Your turn 3"},
          "Open `six.py` with **Try in Python Lab** and run it. Check the three lines. Then change `at_least_one_six(4)` to `at_least_one_six(1)`, one roll. **Predict**: the estimate should come close to 1/6, about 0.167. Run it and see.",
          {tip:"The Lab stops any program after 4 seconds. 100,000 trials take about a second on a laptop, but can take longer on an older phone. If the Lab stops it, remove `100_000` from the list."}
        ]},
      {h:"Your own simulation: two dice", body:[
          "What is the chance that two dice show the same number? Exact reasoning first: whatever the first die shows, the second has 1 chance in 6 to match it. So the answer is 1/6, about 0.167. Now check it with a simulation that you write yourself.",
          {h:"Your turn 4"},
          "In the Scratchpad, press **Clear** and type:",
          {ol:["Type `import random` and press [[kbd:Enter]] twice. Type `random.seed(1)` and press [[kbd:Enter]].", "Type `trials = 10_000` and press [[kbd:Enter]], then `matches = 0` and press [[kbd:Enter]].", "Type `for _ in range(trials):` and press [[kbd:Enter]].", "Type `a = random.randint(1, 6)` and press [[kbd:Enter]], then `b = random.randint(1, 6)` and press [[kbd:Enter]].", "Type `if a == b:` and press [[kbd:Enter]], then `matches += 1` and press [[kbd:Enter]].", "Tap **⌫** twice to reach the left edge, and type `print(matches / trials)`."]},
          {code:['import random','','random.seed(1)','trials = 10_000','matches = 0','for _ in range(trials):','    a = random.randint(1, 6)','    b = random.randint(1, 6)','    if a == b:','        matches += 1','print(matches / trials)'].join("\n"), lang:"py", label:"What your code should look like", pylab:"pl-hello"},
          "Run it. You should see `0.1641` (on Python 3.13 and 3.14), close to the exact 0.167. Then remove the `random.seed(1)` line and run it three times. Each run gives a slightly different estimate, all near 0.167.",
          {lab:"pl-simulate", t:"Python Lab: Roll for doubles"}
        ]},
      {h:"Optional: estimating π", body:[
          "This section uses a little geometry. It is optional: nothing later depends on it.",
          "Monte Carlo can even estimate π (pi, about 3.14159), the number that links a circle’s size to its area. Picture a square with sides of length 1, with a quarter of a circle inside it, centered on the bottom-left corner. Throw random dots at the square and count how many land inside the quarter circle.",
          {fig:"<svg viewBox=\"0 0 340 330\"><text x=\"10\" y=\"18\">Throw random dots at a square</text><rect class=\"d-panel\" x=\"40\" y=\"40\" width=\"210\" height=\"210\" stroke-width=\"1.5\"/><path class=\"d-lup\" d=\"M40,250 L40,40 A210,210 0 0 1 250,250 Z\" stroke-width=\"1.5\"/><circle class=\"d-rose\" cx=\"206.6\" cy=\"77.4\" r=\"3.5\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"141.9\" cy=\"195.1\" r=\"3\"/><circle class=\"d-inkf\" cx=\"40.1\" cy=\"110.8\" r=\"3\"/><circle class=\"d-inkf\" cx=\"138.8\" cy=\"90.5\" r=\"3\"/><circle class=\"d-inkf\" cx=\"118.4\" cy=\"88.3\" r=\"3\"/><circle class=\"d-inkf\" cx=\"97.3\" cy=\"81.6\" r=\"3\"/><circle class=\"d-inkf\" cx=\"193.3\" cy=\"163.1\" r=\"3\"/><circle class=\"d-inkf\" cx=\"153.0\" cy=\"106.8\" r=\"3\"/><circle class=\"d-inkf\" cx=\"80.5\" cy=\"133.7\" r=\"3\"/><circle class=\"d-inkf\" cx=\"209.1\" cy=\"194.2\" r=\"3\"/><circle class=\"d-rose\" cx=\"208.7\" cy=\"106.0\" r=\"3.5\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"217.3\" cy=\"179.5\" r=\"3\"/><circle class=\"d-inkf\" cx=\"59.6\" cy=\"81.9\" r=\"3\"/><circle class=\"d-inkf\" cx=\"209.0\" cy=\"156.5\" r=\"3\"/><circle class=\"d-inkf\" cx=\"59.7\" cy=\"208.6\" r=\"3\"/><circle class=\"d-inkf\" cx=\"173.3\" cy=\"188.9\" r=\"3\"/><circle class=\"d-rose\" cx=\"239.8\" cy=\"126.4\" r=\"3.5\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"82.2\" cy=\"112.4\" r=\"3\"/><circle class=\"d-inkf\" cx=\"115.7\" cy=\"54.1\" r=\"3\"/><circle class=\"d-rose\" cx=\"231.0\" cy=\"141.9\" r=\"3.5\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"175.4\" cy=\"103.4\" r=\"3\"/><circle class=\"d-rose\" cx=\"209.2\" cy=\"45.0\" r=\"3.5\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"46.0\" cy=\"174.1\" r=\"3\"/><circle class=\"d-inkf\" cx=\"166.4\" cy=\"186.1\" r=\"3\"/><circle class=\"d-inkf\" cx=\"163.7\" cy=\"231.2\" r=\"3\"/><circle class=\"d-rose\" cx=\"224.8\" cy=\"139.7\" r=\"3.5\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"64.5\" cy=\"110.8\" r=\"3\"/><circle class=\"d-inkf\" cx=\"105.6\" cy=\"208.8\" r=\"3\"/><circle class=\"d-inkf\" cx=\"141.6\" cy=\"221.0\" r=\"3\"/><circle class=\"d-inkf\" cx=\"84.1\" cy=\"68.2\" r=\"3\"/><circle class=\"d-inkf\" cx=\"186.6\" cy=\"247.4\" r=\"3\"/><circle class=\"d-inkf\" cx=\"203.4\" cy=\"246.4\" r=\"3\"/><circle class=\"d-inkf\" cx=\"109.9\" cy=\"60.1\" r=\"3\"/><circle class=\"d-inkf\" cx=\"170.3\" cy=\"185.7\" r=\"3\"/><circle class=\"d-inkf\" cx=\"119.3\" cy=\"168.3\" r=\"3\"/><circle class=\"d-rose\" cx=\"66.6\" cy=\"40.0\" r=\"3.5\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"51.3\" cy=\"161.2\" r=\"3\"/><circle class=\"d-inkf\" cx=\"196.7\" cy=\"166.5\" r=\"3\"/><circle class=\"d-rose\" cx=\"246.0\" cy=\"198.5\" r=\"3.5\" stroke-width=\"1.5\"/><circle class=\"d-rose\" cx=\"245.6\" cy=\"62.6\" r=\"3.5\" stroke-width=\"1.5\"/><circle class=\"d-rose\" cx=\"180.7\" cy=\"63.2\" r=\"3.5\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"133.9\" cy=\"75.4\" r=\"3\"/><circle class=\"d-inkf\" cx=\"207.2\" cy=\"141.5\" r=\"3\"/><circle class=\"d-inkf\" cx=\"138.9\" cy=\"101.8\" r=\"3\"/><circle class=\"d-inkf\" cx=\"125.9\" cy=\"232.0\" r=\"3\"/><circle class=\"d-inkf\" cx=\"196.8\" cy=\"194.2\" r=\"3\"/><circle class=\"d-inkf\" cx=\"142.4\" cy=\"85.4\" r=\"3\"/><circle class=\"d-inkf\" cx=\"76.1\" cy=\"245.4\" r=\"3\"/><circle class=\"d-inkf\" cx=\"65.9\" cy=\"126.2\" r=\"3\"/><circle class=\"d-inkf\" cx=\"115.8\" cy=\"196.2\" r=\"3\"/><circle class=\"d-rose\" cx=\"134.8\" cy=\"55.2\" r=\"3.5\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"93.5\" cy=\"163.8\" r=\"3\"/><circle class=\"d-rose\" cx=\"224.7\" cy=\"121.4\" r=\"3.5\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"96.3\" cy=\"150.3\" r=\"3\"/><circle class=\"d-inkf\" cx=\"140.5\" cy=\"220.1\" r=\"3\"/><circle class=\"d-inkf\" cx=\"119.3\" cy=\"185.8\" r=\"3\"/><circle class=\"d-inkf\" cx=\"209.0\" cy=\"182.1\" r=\"3\"/><circle class=\"d-rose\" cx=\"178.4\" cy=\"46.1\" r=\"3.5\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"233.8\" cy=\"171.0\" r=\"3\"/><circle class=\"d-inkf\" cx=\"166.6\" cy=\"182.8\" r=\"3\"/><text class=\"s\" x=\"30\" y=\"254\" text-anchor=\"middle\">0</text><text class=\"s\" x=\"250\" y=\"266\" text-anchor=\"middle\">1</text><text class=\"s\" x=\"30\" y=\"44\" text-anchor=\"middle\">1</text><circle class=\"d-inkf\" cx=\"266\" cy=\"70\" r=\"3\"/><text class=\"s\" x=\"274\" y=\"74\">inside</text><circle class=\"d-rose\" cx=\"266\" cy=\"94\" r=\"3.5\" stroke-width=\"1.5\"/><text class=\"s\" x=\"274\" y=\"98\">outside</text><text x=\"10\" y=\"282\">Quarter circle ÷ square = π ÷ 4</text><text x=\"10\" y=\"302\">so π ≈ 4 × (dots inside ÷ all dots)</text><text class=\"s\" x=\"10\" y=\"322\">Here: 47 of 60 inside, 4 × 47 ÷ 60 ≈ 3.13</text></svg>", alt:"A square with sides from 0 to 1, containing a quarter circle centered at the bottom-left corner. Sixty random dots: filled dots inside the quarter circle, hollow dots outside it in the top-right corner. Below: quarter circle divided by square equals π divided by 4, so π is roughly 4 times dots inside divided by all dots. Here 47 of 60 are inside: 4 × 47 ÷ 60 ≈ 3.13.", cap:"A point (x, y) is inside the quarter circle when x² + y² ≤ 1."},
          {list:["The square’s area is 1 × 1 = 1.", "A whole circle with radius 1 has area π × 1 × 1 = π. A quarter of it has area π ÷ 4, about 0.785.", "So about 0.785 of the random dots should land inside the quarter circle. Multiply the share inside by 4, and you get an estimate of π.", "A dot at (x, y) is inside when its distance from the corner is at most 1. By Pythagoras’ rule, that distance squared is x × x + y × y. So the test is `x * x + y * y <= 1`. Example: the dot (0.6, 0.7) gives 0.36 + 0.49 = 0.85, which is at most 1, so it is inside. The dot (0.8, 0.9) gives 0.64 + 0.81 = 1.45: outside."]},
          {code:['import random','','def estimate_pi(trials):','    inside = 0','    for _ in range(trials):','        x = random.random()','        y = random.random()','        if x * x + y * y <= 1:','            inside += 1','    return 4 * inside / trials','','random.seed(42)','for trials in [100, 10_000, 100_000]:','    print(trials, estimate_pi(trials))'].join("\n"), lang:"py", label:"pi.py", pylab:"pl-hello"},
          {ex:"100 3.12\n10000 3.1252\n100000 3.13988", label:"What it prints (Python 3.13 and 3.14)", mono:true},
          "`random.random()` gives a decimal number from 0 up to (but not including) 1, so `x` and `y` together pick a random point in the square. The estimate improves slowly: 100,000 dots give π to about two decimal places."
        ]},
      {h:"Models are simplifications", body:[
          "A simulation is only as good as its assumptions. The dice code assumes every face is equally likely; a worn real die might not be. A simulation of a ticket-office line must assume how often people arrive. Change the assumptions and the results change.",
          "Every simulation leaves things out on purpose. That makes it a **model**: a simplified version of the real thing. The choices about what to leave out can tilt the results one way, which is called **bias**. So when you read a simulation’s result, ask what was assumed and what was left out.",
          "Simulations are worth using in two cases. One is when the real thing is too slow, expensive or dangerous to repeat (traffic, the spread of an illness, the weather). The other is when the math is too hard to solve exactly."
        ]},
      {h:"Common misconceptions", body:[
          {list:["**“Random means unpredictable even with a seed.”** With the same seed (on the same Python version), Python produces exactly the same sequence.", "**“A seed makes the results more correct.”** It makes them repeatable. More trials make them closer.", "**“A simulation gives the true answer.”** It gives an estimate, which usually gets closer with more trials, under its assumptions.", "**“The `random` module is fine for passwords.”** It isn’t made for security. Use `secrets`."]}
        ]}
    ],
   try:[
      {id:"t2u11-l5-x6", type:"mcq", after:0, q:"Tomás runs a dice simulation twice. Both runs start with `random.seed(5)` and nothing else changes. What happens?", options:[
          {t:"Different results, because the numbers are random", why:"Without a seed, the results would be different. With the same seed, the pseudo-random sequence starts at the same place both times."},
          {t:"Exactly the same results both times", ok:true, why:"The seed fixes the starting point, so the same “random” numbers come out in the same order. This way, you can repeat a result."},
          {t:"An error, because a seed can only be used once", why:"You can set a seed as often as you like. Setting it again restarts the same sequence."},
          {t:"The same first number, then different ones", why:"The whole sequence repeats, not just the first number."}
        ]},
      {id:"t2u11-l7-x1", type:"number", after:2, q:"Using the method of the example, what is the exact chance of at least one six in **two** rolls of a die? Give a decimal to three places.", answer:0.306, tol:0.003, unit:"", why:"The chance that neither roll is a six is 5/6 × 5/6 = 25/36 ≈ 0.694. So the chance of at least one six is 1 − 0.694 = **0.306** (exactly 11/36).", wrongs:[
          {v:0.333, tol:0.003, why:"You multiplied 2 × 1/6. When you add the chances, the case “both rolls are six” is counted twice. Work out the chance of no six instead, then take it from 1."},
          {v:0.694, tol:0.003, why:"You found the chance of **no** six. Now take it away from 1."},
          {v:0.028, tol:0.003, why:"You multiplied 1/6 × 1/6, which gives the chance that **both** rolls are six."}
        ]},
      {id:"t2u11-l5-x8", type:"mcq", after:2, q:"Fatima simulates a coin landing heads with 100 flips and gets 0.56. What’s the best next step?", options:[
          {t:"Report that the coin lands heads 56% of the time", why:"With only 100 trials, you get a rough estimate. Chance alone easily moves it a few percentage points up or down."},
          {t:"Use `random.seed()` to make the answer exactly 0.5", why:"A seed lets you repeat a result, but it can’t make it correct. The estimate wouldn’t get any closer to the truth."},
          {t:"Run many more trials, such as 100,000, and see where the estimate settles", ok:true, why:"More trials usually bring a Monte Carlo estimate closer to the true value, as the “at least one six” example showed."},
          {t:"Switch to recursion, which is more accurate", why:"Recursion is a way of organizing code. It doesn’t change how good the estimate is."}
        ]},
      {id:"t2u11-l5-x7", type:"number", after:4, q:"This question is about the optional π section. In a Monte Carlo run, 1,572 of 2,000 random points in the square land inside the quarter circle. What estimate of π does that give? Give three decimal places.", answer:3.144, tol:0.005, unit:"", why:"The share of points inside is 1,572 ÷ 2,000 = 0.786, which estimates π ÷ 4. So π ≈ 4 × 0.786 = **3.144**.", wrongs:[
          {v:0.786, tol:0.001, why:"You found the share of points inside, which estimates π ÷ 4. Now multiply it by 4."},
          {v:1.572, tol:0.001, why:"You multiplied the share by 2. The quarter circle is π ÷ 4 of the square, so multiply the share by 4."}
        ]},
      {id:"t2u11-l7-x2", type:"mcq", after:5, q:"A town simulates its new bus schedule. The model assumes every bus leaves exactly on time. It predicts that nobody waits more than 10 minutes. What is the main weakness?", options:[
          {t:"The assumption that buses are always on time; real delays would make waits longer", ok:true, why:"A simulation can only be as good as its assumptions. This one leaves out delays, and delays matter most for waiting times."},
          {t:"It should have used a seed", why:"With a seed, the town could repeat the run and get the same result. The wrong assumption would still be there."},
          {t:"It ran too many trials", why:"More trials make an estimate steadier, so they don’t hurt. The problem here is something the model leaves out."},
          {t:"Simulations can’t be used for transport", why:"People use simulations for traffic and transport all the time. You just need to ask what each one assumes."}
        ]}
    ],
   apply:{intro:"Run your own simulations and watch the estimates settle.", tasks:[
        {t:"Two dice totals", how:["Write a simulation that rolls two dice 36,000 times and counts each total from 2 to 12 in a dictionary, like `dice.py`: `total = random.randint(1, 6) + random.randint(1, 6)`.", "Use `random.seed(1)` so you can repeat it, and print each total with its count.", "On Python 3.13 and 3.14 you should get 994 twos, 6030 sevens and 923 twelves.", "Which total is most common? On paper, list the pairs of faces that give 7: (1, 6), (2, 5) and so on. How many of the 36 possible pairs are there? Compare with your count ÷ 36,000."], write:"Paste your code and counts. Which total won, and does it match the pairs you counted?"},
        {t:"How much do estimates jump around?", how:["Take your two-dice-match program from Your turn 4 and remove the seed line.", "Set `trials = 100` and run it five times. Write down the five estimates.", "Set `trials = 10_000` and run it five times again.", "Compare how far each group spreads from 0.167."], write:"Paste your ten estimates and say how the spread changes as the number of trials grows."}
      ], proof:"A two-dice simulation with counts that match the pairs you counted. Estimates that settle closer to 0.167 with more trials."},
   read:[
      {book:"thinkpy", where:"Chapter 10, “Dictionaries” (counting with a dictionary)"}
    ]
  }
  ],
  checkpoint:["t2u11-q02", "t2u11-q06", "t2u11-q09", "t2u11-q11", "t2u11-q13", "t2u11-q17", "t2u11-q21", "t2u11-q25", "t2u11-q30", "t2u11-q32", "t2u11-q39", "t2u11-q43"],
  cpBank:[
    {id:"t2u11-cp01", lesson:"t2u11-l1", level:1, q:"Ama is drawing a flowchart. Which shape should hold the step “Show the total on screen”?", options:[
        {t:"A diamond", why:"Diamonds hold yes-or-no questions, and showing a value isn’t a question."},
        {t:"A parallelogram", ok:true, why:"Showing a result is output, and parallelograms are for input and output."},
        {t:"A rounded box (oval)", why:"Rounded boxes mark only the start and the end."},
        {t:"An arrow", why:"Arrows join the shapes and show what happens next. They don’t hold steps."}
      ]},
    {id:"t2u11-cp02", lesson:"t2u11-l2", level:2, q:"A train app keeps 2,000 station names in alphabetical order. At most, how many checks does binary search need to find one?", options:[
        {t:"10", why:"With 10 checks, you can search up to 1,023 items. A list of 2,000 needs one more halving."},
        {t:"1,000", why:"Linear search would need about 1,000 checks on average. Binary search halves what’s left each time."},
        {t:"11", ok:true, why:"If you keep halving 2,000, you get 1,000, 500, 250, 125, 62, 31, 15, 7, 3 and 1. You need ten halvings and then one last check."},
        {t:"2,000", why:"Linear search would need 2,000 checks in the worst case. Binary search needs far fewer."}
      ]},
    {id:"t2u11-cp03", lesson:"t2u11-l6", level:2, q:"What does `sorted([\"kiwi\", \"Fig\", \"apple\"], key=len)` give?", options:[
        {t:"['Fig', 'apple', 'kiwi']", why:"This is plain text order, with capitals first. `key=len` sorts by length instead."},
        {t:"['apple', 'Fig', 'kiwi']", why:"This order ignores capitals, like `key=str.lower`. Here only the lengths matter."},
        {t:"['apple', 'kiwi', 'Fig']", why:"You put the longest first. Without `reverse=True`, the shortest comes first."},
        {t:"['Fig', 'kiwi', 'apple']", ok:true, why:"The key is the length of each word. The words have 3, 4 and 5 letters, and the shortest comes first."}
      ]},
    {id:"t2u11-cp04", lesson:"t2u11-l4", level:1, q:"Which operation takes about the same time however big the collection gets?", options:[
        {t:"Looking up a key in a dictionary", ok:true, why:"Python goes straight to where the key is stored, so the lookup is O(1)."},
        {t:"Checking `x in a_list`", why:"On a list, `in` is a linear search, O(n). A longer list means more checks."},
        {t:"Finding the largest item with `max()`", why:"The largest item could be anywhere, so Python looks at every one. The work is O(n)."},
        {t:"Sorting a list with `sorted()`", why:"Sorting is O(n log n), so more data means more work."}
      ]},
    {id:"t2u11-cp05", lesson:"t2u11-l5", level:2, q:"What does this print?\n\n`def stars(n):`\n`    if n == 0:`\n`        return \"\"`\n`    return \"*\" + stars(n - 1)`\n\n`print(stars(3))`", options:[
        {t:"`*`", why:"Each call adds its own star to what the smaller call returns, so you get more than one."},
        {t:"Nothing at all", why:"Only `stars(0)` returns an empty string. The calls above it each add a star."},
        {t:"`***`", ok:true, why:"`stars(3)` is \"*\" + `stars(2)`, which is \"*\" + \"*\" + `stars(1)`, and so on down to `stars(0)`, which is \"\". So three stars are printed."},
        {t:"A RecursionError", why:"The base case is `n == 0`. Each call subtracts 1, so the function gets there and stops."}
      ]},
    {id:"t2u11-cp06", lesson:"t2u11-l1", level:3, q:"Fatima’s pseudocode for “is the target in the list?” says: FOR EACH item IN list: IF item = target THEN RETURN “found” ELSE RETURN “not found”. What’s wrong?", options:[
        {t:"It should use binary search instead, because that is always faster than a loop", why:"Binary search needs sorted data, and a different search method wouldn’t fix this bug. The mistake is in the logic."},
        {t:"The IF should test `item > target`", why:"To find out whether the target is there, you have to test whether the item is equal to it."},
        {t:"Pseudocode can’t contain RETURN", why:"RETURN is a normal word to use in pseudocode."},
        {t:"It gives up after the first item; “not found” belongs after the loop", ok:true, why:"If you trace it, you’ll see that it returns “not found” as soon as the first item doesn’t match. It can only say that after it has checked every item."}
      ]},
    {id:"t2u11-cp07", lesson:"t2u11-l2", level:3, q:"A word game checks every typed word against a fixed list of 40,000 allowed words, all day, for thousands of players. Which plan fits best?", options:[
        {t:"Sort the word list once, then binary search for each typed word", ok:true, why:"The game sorts the list once, and every search benefits from it. Each search then needs at most 16 checks. (A set of the allowed words would be another good choice.)"},
        {t:"Linear search through the whole unsorted list, every time a word is typed", why:"Each word could need up to 40,000 checks, thousands of times a day. That’s far more work than sorting once."},
        {t:"Sort the list again before every single search", why:"The list never changes, so sorting it again before every search is wasted work."},
        {t:"Binary search on the list as it arrived, unsorted", why:"On unsorted data, binary search can miss allowed words, and you won’t see any error."}
      ]},
    {id:"t2u11-cp08", lesson:"t2u11-l3", level:2, q:"Selection sort on 1,000 items makes about 500,000 comparisons. Roughly how many on 3,000 items?", options:[
        {t:"About 1,500,000 (3 times as many)", why:"You multiplied by 3, which would be linear growth. Selection sort compares pairs, so its work grows with the square of n."},
        {t:"About 4,500,000 (9 times as many)", ok:true, why:"Selection sort is O(n²), so three times the items means 3² = 9 times the comparisons."},
        {t:"About 3,000,000 (6 times as many)", why:"You multiplied by 6, but there’s no doubling here. Square the size ratio, 3, and you get 9."},
        {t:"About 13,500,000 (27 times as many)", why:"You used 3³, which is cubic growth. Selection sort is quadratic, so use 3²."}
      ]},
    {id:"t2u11-cp09", lesson:"t2u11-l4", level:3, q:"Dmitri’s code: `for name in guests:` then `if name in banned:` inside, with both `guests` and `banned` lists of n names. What’s its Big-O?", options:[
        {t:"O(n), because the code has only one `for` loop, so it goes through once", why:"On a list, `in` has to loop through the items too, so there are really two nested loops."},
        {t:"O(1), because `in` is a single operator", why:"A single operator can still do lots of work. On a list, `in` checks the items one by one."},
        {t:"O(n²), because `in` on a list searches it on every pass", ok:true, why:"The loop makes n passes, and each one is a linear search of up to n names. If `banned` were a set, the code would be O(n)."},
        {t:"O(log n), because names can be sorted", why:"The code never halves the data. It searches the lists one item at a time."}
      ]},
    {id:"t2u11-cp10", lesson:"t2u11-l7", level:1, q:"Why might someone put `random.seed(10)` at the top of a simulation?", options:[
        {t:"To make the numbers more random", why:"The numbers aren’t any more random with a seed, but you can get the same ones again."},
        {t:"To make it safe for generating passwords", why:"The `random` module isn’t meant for security. For passwords, use the `secrets` module."},
        {t:"To make the simulation run faster", why:"A seed has no effect on speed."},
        {t:"So that every run gives the same results", ok:true, why:"The seed fixes where the pseudo-random sequence starts. This helps when you test a simulation or share it."}
      ]},
    {id:"t2u11-cp11", lesson:"t2u11-l5", level:3, q:"Ana writes binary search recursively and runs it on 1,000,000 sorted items. Will it hit Python’s recursion limit of about 1,000 calls?", options:[
        {t:"Yes: recursion makes one call per item, so it will need a million calls", why:"Binary search doesn’t need one call per item, because each call halves the range."},
        {t:"Yes: recursion always hits the limit on big data", why:"The limit is about how deep the calls go. Halving keeps the depth tiny, even with big data."},
        {t:"No: each call halves the range, so it goes only about 20 calls deep", ok:true, why:"The depth is about log₂ of a million, which is around 20. The limit is much higher."},
        {t:"No: Python has no recursion limit", why:"Python does have a limit, about 1,000 calls by default. This search stays well under it."}
      ]},
    {id:"t2u11-cp12", lesson:"t2u11-l5", level:2, q:"What does `count_items([\"a\", \"b\", \"c\"])` return?\n\n`def count_items(items):`\n`    if items == []:`\n`        return 0`\n`    return 1 + count_items(items[1:])`", options:[
        {t:"2", why:"Every item adds 1 before the list shrinks, and that includes the last one, “c”."},
        {t:"0", why:"Only the empty list returns 0. Each call before it adds 1."},
        {t:"4", why:"The empty list at the end returns 0, so it doesn’t add anything."},
        {t:"3", ok:true, why:"Each call adds 1 and passes on a list that’s one item shorter, so you get 1 + 1 + 1 + 0 = 3."}
      ]}
  ],
  codex:[
   {id:"algorithm-design", title:"Algorithms: decomposition, pseudocode, flowcharts and tracing", aka:["algorithm", "decomposition", "pseudocode", "flowchart", "trace table", "tracing", "edge cases", "computational thinking"], tags:["algorithms", "python", "problem solving"], summary:"An algorithm is a precise, finite method from input to output; plan it by decomposition, write it as pseudocode or a flowchart, and check it by tracing and edge cases.", levels:{starter:[
          "An **algorithm** is a precise, step-by-step method for solving a problem. A recipe is one; so is long division. A program is an algorithm written in a particular language, such as Python.",
          "Good algorithms have a clear input and output, steps that mean exactly one thing, an end, and the right answer for every allowed input.",
          "To make one, **decompose** the task: split it into smaller steps, and split those again, until each step is something simple like “add these numbers” or “if the list is empty, stop”.",
          "Then write it down. **Pseudocode** is the plan in structured plain words (SET, IF, FOR EACH, RETURN). A **flowchart** draws it: rounded boxes for start and end, rectangles for steps, diamonds for yes-or-no questions, parallelograms for input and output, and arrows to show what comes next.",
          {key:"Decompose, write the plan, trace it, test the edges: then code it."}
        ], builder:[
          {table:[
              ["Tool", "Best for", "Watch out for"],
              ["Decomposition", "Getting started on a big task", "Stopping too early: if a step can’t be coded, split it again"],
              ["Pseudocode", "Planning logic quickly, close to code", "Vague lines such as “process the data”"],
              ["Flowchart", "Showing decisions and loops to anyone", "Missing branches: every diamond needs a yes and a no arrow"],
              ["Trace table", "Checking what code really does", "Skipping steps in your head"]
            ]},
          "**Tracing** means following an algorithm by hand, writing each variable’s value as it changes, one row per step. It’s the skill behind every “what does this print?” question, and the fastest way to find a logic bug before running anything.",
          "**Edge cases** are the inputs where plans break: an empty list, a single item, all negative numbers, ties, the largest allowed size. A classic bug is starting a “largest so far” at 0, which fails when every number is negative; start with the first item instead.",
          "In a flowchart, a loop is an arrow that leads back up to an earlier decision; in code it becomes `for` or `while`. Each diamond becomes an `if` (or a loop condition).",
          "Pseudocode has no single standard. Courses define their own: for example, the AP Computer Science Principles exam uses `←` for assignment and numbers list positions from 1, where Python starts at 0."
        ], pro:["Computer scientists usually list an algorithm’s required properties as: **finiteness** (it terminates), **definiteness** (each step is unambiguous), defined **input** and **output**, and **effectiveness** (each step can actually be carried out). **Correctness** means it produces the right output for every valid input; showing that usually needs reasoning, not just tests.", "A useful reasoning tool is the **loop invariant**: a statement that is true before and after every pass of a loop. For “find the largest”, the invariant is “`biggest` is the largest of the items seen so far”. It’s true after the first item, each pass keeps it true, and when the loop ends it’s exactly the answer.", "Flowchart symbols were standardized in ISO 5807 (1985), which defines symbols for data, program and system flowcharts. Many teams now use UML activity diagrams or BPMN for processes, which grew from the same ideas; plain flowcharts remain common in teaching and in documenting business processes.", "Decomposition is one of four ideas often grouped as **computational thinking**, together with pattern recognition, abstraction (keeping only the details that matter) and algorithm design. OpenStax’s *Introduction to Computer Science* §2.1 covers all four.", "Tests and tracing complement each other: tests check many inputs quickly; tracing explains *why* one input fails. Unit 11’s `assert` and pytest tests are the automated form of the edge-case habit."]}, related:["searching-algorithms", "sorting-algorithms", "py-loops", "py-functions", "debugging-strategies", "testing-basics"], read:[{book:"ics", where:"Chapter 2, Section 2.1 “Computational Thinking”"}, {book:"ics", where:"Chapter 3, Section 3.2 “Algorithm Design and Discovery”"}], sources:[
        {t:"OpenStax, Introduction to Computer Science, 2.1 Computational Thinking", url:"https://openstax.org/books/introduction-computer-science/pages/2-1-computational-thinking"},
        {t:"ISO 5807:1985 Information processing: Documentation symbols and conventions for data, program and system flowcharts, program network charts and system resources charts", url:"https://www.iso.org/standard/11955.html"},
        {t:"College Board: AP Computer Science Principles course overview", url:"https://apcentral.collegeboard.org/courses/ap-computer-science-principles/course"}
      ], checked:"2026-11"},

   {id:"searching-algorithms", title:"Searching: linear search and binary search", aka:["linear search", "sequential search", "binary search", "bisection", "bisect", "in", "index()"], tags:["algorithms", "python", "searching"], summary:"Linear search checks items one by one (O(n), any order); binary search halves a sorted range each step (O(log n)).", levels:{starter:[
          "Searching means finding where something is in a collection, or learning that it isn’t there.",
          "**Linear search** checks items one at a time from the start. It works on any list, sorted or not, but in the worst case (the item is last or missing) it checks every item.",
          "**Binary search** works like finding a word in a paper dictionary: look in the middle, decide which half the word must be in, and repeat with that half. It needs the data **sorted**, but it’s very quick: a million sorted items need at most 20 checks.",
          "Python’s `in` and `.index()` do linear search on lists. Dictionaries and sets find items directly, without searching one by one.",
          {key:"Unsorted or searched once: linear search. Sorted and searched often: binary search (or a dictionary)."}
        ], builder:[
          {code:"def binary_search(items, target):\n    low, high = 0, len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == target:\n            return mid\n        elif items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return None", lang:"py", label:"Binary search, returning None if not found"},
          {table:[["n items", "Linear, worst", "Binary, worst"], ["100", "100", "7"], ["1,000", "1,000", "10"], ["1,000,000", "1,000,000", "20"]]},
          "The worst-case number of binary search checks is the number of times you can halve n before one item is left, plus one: ⌊log₂ n⌋ + 1. Doubling n adds one check.",
          "Common bugs: `while low < high` (misses the last candidate), `low = mid` or `high = mid` (can loop forever), and running it on unsorted data (wrong answers, no error). Return `None` for “not found” in Python; `-1` is a valid index there, meaning the last item."
        ], pro:["Linear search is O(n) and binary search O(log n) in the worst case. Binary search needs **random access** (jumping straight to position `mid`), which Python lists provide in O(1).", "Python’s standard library module `bisect` implements binary search on sorted lists. Its functions find an **insertion point**: `bisect_left(a, x)` returns the position where `x` would go to keep `a` sorted, before any equal items. To test membership, check `i < len(a) and a[i] == x`. `insort` inserts while keeping order; since Python 3.10 these functions accept a `key=` argument.", "Choosing a structure matters more than tuning a search. A `dict` or `set` uses hashing for average O(1) lookups, according to Python’s documentation on the time complexity of built-in types (which notes the worst case is O(n) if many keys collide). A sorted list plus binary search is useful when you also need order: ranges (“all dates in March”), nearest values, or ranking.", "The halving idea goes far beyond lists: “git bisect” finds the commit that introduced a bug, debugging by halves narrows down a faulty step (Unit 10), and numerical methods use bisection to solve equations. OpenStax’s *Introduction to Computer Science* §3.5 also covers hashing and graph traversal."]}, related:["algorithm-design", "sorting-algorithms", "algorithm-efficiency", "debugging-strategies", "py-dicts"], read:[{book:"ics", where:"Chapter 3, Section 3.5 “Sample Algorithms by Problem”: “Searching”"}, {book:"thinkpy", where:"Chapter 7, “Iteration and Search”"}], sources:[
        {t:"OpenStax, Introduction to Computer Science, 3.5 Sample Algorithms by Problem", url:"https://openstax.org/books/introduction-computer-science/pages/3-5-sample-algorithms-by-problem"},
        {t:"Python documentation: bisect, Array bisection algorithm", url:"https://docs.python.org/3/library/bisect.html"},
        {t:"Python documentation: Time complexity of operations on built-in types", url:"https://docs.python.org/3/builtins/time-complexity.html"}
      ], checked:"2026-11"},

   {id:"sorting-algorithms", title:"Sorting: selection, insertion and Python’s sorted()", aka:["selection sort", "insertion sort", "bubble sort", "sorted", "sort", "key function", "stable sort", "Timsort", "reverse=True"], tags:["algorithms", "python", "sorting"], summary:"Simple sorts like selection and insertion sort are O(n²); in real code use sorted() or .sort() with key= and reverse=, which are stable.", levels:{starter:[
          "Sorting puts items in order: smallest first, A to Z, newest first. Sorted data is easier to read and much faster to search.",
          "**Selection sort**: find the smallest item and swap it to the front; then the smallest of the rest into second place; and so on.",
          "**Insertion sort**: like sorting playing cards in your hand. Take the next card and slide it left until it is in the right place among the cards already sorted.",
          "**Bubble sort**: walk along the list swapping neighbors that are in the wrong order, and repeat until a pass makes no swaps.",
          "In real Python programs, use `sorted(items)` for a new sorted list, or `items.sort()` to sort a list in place.",
          {key:"Learn the simple sorts to understand sorting; use Python’s built-in sort to do it."}
        ], builder:[
          {table:[
              ["Call", "Result"],
              ["`sorted(words)`", "New list; capitals before lowercase (character codes)"],
              ["`sorted(words, key=str.lower)`", "A to Z ignoring capitals"],
              ["`sorted(nums_as_text, key=int)`", "Numeric order for numbers stored as text"],
              ["`sorted(words, key=len)`", "Shortest first"],
              ["`sorted(rows, key=by_price, reverse=True)`", "Most expensive first, with your own key function"],
              ["`sorted(d, key=d.get, reverse=True)`", "Dictionary keys, largest value first"]
            ]},
          "A **key function** takes one item and returns what to sort it by; pass its name without parentheses. `items.sort()` returns `None`, so never write `items = items.sort()`.",
          "Selection sort always makes n(n − 1)/2 comparisons. Insertion sort makes about half that on random data, the same on reversed data, and only n − 1 on data that’s already sorted. Both are O(n²): ten times the data, about a hundred times the work.",
          "Python’s sort is **stable**: items with equal keys keep their original order. That lets you sort by several things in turn: sort by the less important key first, then by the more important one."
        ], pro:["Python’s documentation (“Sorting Techniques”) guarantees stability, says the key function is called exactly once per item, and notes that `reverse=True` keeps stability. It says the Timsort algorithm Python uses can take advantage of order already present in the data. Python’s page on the time complexity of built-in types lists `list.sort()` as O(n log n) in the worst case and O(n) comparisons for input that is already sorted or reverse-sorted.", "O(n log n) is the best possible worst case for any sort that works only by comparing items. Classic O(n log n) algorithms are merge sort and heapsort; quicksort is O(n log n) on average but O(n²) in its worst case. Insertion sort is still used inside fast hybrids, because it beats them on short or nearly sorted runs.", "Comparison keys: tuples compare item by item, so `key=lambda r: (r[\"year\"], r[\"name\"])` sorts by year, then name. For descending numbers inside an ascending sort you can negate a numeric key. `functools.cmp_to_key` adapts an old-style comparison function.", "Mixed types can’t be compared in Python 3: `sorted([3, \"2\"])` raises a TypeError. Text order is by Unicode code point, not dictionary order in any language; for language-aware ordering (accents, local alphabets) look at `locale.strxfrm` or a library such as PyICU."]}, related:["searching-algorithms", "algorithm-efficiency", "py-lists", "py-dicts", "py-functions"], read:[{book:"ics", where:"Chapter 3, Section 3.5 “Sample Algorithms by Problem”: “Sorting”"}, {book:"thinkpy", where:"Chapter 9, “Lists”"}], sources:[
        {t:"Python documentation: Sorting Techniques", url:"https://docs.python.org/3/howto/sorting.html"},
        {t:"Python documentation: Time complexity of operations on built-in types", url:"https://docs.python.org/3/builtins/time-complexity.html"},
        {t:"OpenStax, Introduction to Computer Science, 3.5 Sample Algorithms by Problem", url:"https://openstax.org/books/introduction-computer-science/pages/3-5-sample-algorithms-by-problem"}
      ], checked:"2026-11"},

   {id:"algorithm-efficiency", title:"How fast is it? Timing, step counts and Big-O", aka:["Big-O", "big O notation", "time complexity", "O(n)", "O(n²)", "O(log n)", "perf_counter", "timeit", "profiling", "set"], tags:["algorithms", "python", "performance"], summary:"Measure with time.perf_counter(), predict with step counts, and describe growth with Big-O: O(1), O(log n), O(n), O(n log n), O(n²).", levels:{starter:[
          "There are two ways to judge speed. **Time it**: run the code and measure how long it takes. **Count steps**: count the checks or comparisons it makes.",
          "The most useful question is “what happens when the data doubles?” Some work stays the same, some doubles, some quadruples.",
          "**Big-O** is the shorthand for that growth. O(1): constant. O(log n): grows very slowly (binary search). O(n): grows in step with the data (one loop). O(n²): a loop inside a loop; double the data, four times the work.",
          "For small data, almost anything is fast enough, so write clear code first. For big data, a better algorithm beats a faster computer.",
          {key:"Double the input and watch: that tells you more than any single timing."}
        ], builder:[
          {code:"import time\n\nstart = time.perf_counter()\nresult = do_the_work()        # the code to measure\nelapsed = time.perf_counter() - start\nprint(f\"{elapsed:.4f} seconds\")", lang:"py", label:"Timing a piece of code"},
          "Timings vary from run to run, so repeat them and compare typical values; the standard `timeit` module repeats code for you.",
          {table:[
              ["Big-O", "Doubling n", "Python examples"],
              ["O(1)", "Same", "`a[i]`, `len(a)`, `d[key]`, `x in a_set`"],
              ["O(log n)", "+1 step", "Binary search, `bisect`"],
              ["O(n)", "×2", "`x in a_list`, `sum`, `max`, one loop"],
              ["O(n log n)", "a bit over ×2", "`sorted()`, `.sort()`"],
              ["O(n²)", "×4", "Nested loops over the same data, selection sort"]
            ]},
          "Watch for **hidden loops**: `if x in some_list:` inside a loop is O(n²) overall. Turning `some_list` into a set (or a dictionary) makes each check O(1)."
        ], pro:["Formally, f(n) is O(g(n)) if f(n) ≤ c·g(n) for some constant c and all n beyond some point: an **upper bound** on growth that ignores constant factors and lower-order terms (3n² + 5n + 2 is O(n²)). Related notations are Ω (lower bound) and Θ (tight bound); everyday usage often says “O” when it means Θ. Analyses usually state the **worst case**, sometimes the average case or an **amortized** cost (`list.append` is amortized O(1)).", "Python’s documentation page “Time complexity of operations on built-in types” covers CPython: list indexing O(1), `x in list` O(n), `list.sort()` O(n log n); `dict` and `set` lookups O(1) on average, but O(n) in the worst case, when many keys hash to the same value.", "`time.perf_counter()` is a high-resolution clock whose reference point is undefined, so only differences are meaningful; `perf_counter_ns()` avoids float rounding. Wall-clock time includes waiting for other processes, which is why repeated runs, `timeit`, and profilers such as `cProfile` matter. MIT’s Missing Semester lecture “Debugging and Profiling” covers timing, profilers and benchmarking.", "Beyond polynomial growth lie exponential O(2ⁿ) and factorial O(n!) algorithms, such as brute-force search over subsets or orderings. AP Computer Science Principles says polynomial-time algorithms run in a “reasonable” amount of time and exponential or factorial ones in an “unreasonable” amount of time, and introduces heuristics for problems where finding the best solution is impractical."]}, related:["searching-algorithms", "sorting-algorithms", "recursion-basics", "readable-code"], read:[{book:"ics", where:"Chapter 3, Section 3.3 “Formal Properties of Algorithms”"}, {book:"missing", where:"Lecture “Debugging and Profiling”: “Profiling”"}], sources:[
        {t:"Python documentation: time.perf_counter()", url:"https://docs.python.org/3/library/time.html#time.perf_counter"},
        {t:"Python documentation: Time complexity of operations on built-in types", url:"https://docs.python.org/3/builtins/time-complexity.html"},
        {t:"OpenStax, Introduction to Computer Science, 3.3 Formal Properties of Algorithms", url:"https://openstax.org/books/introduction-computer-science/pages/3-3-formal-properties-of-algorithms"}
      ], checked:"2026-11"},

   {id:"recursion-basics", title:"Recursion: functions that call themselves", aka:["recursion", "recursive function", "base case", "recursive case", "call stack", "RecursionError", "factorial"], tags:["algorithms", "python", "functions"], summary:"A recursive function solves a smaller copy of its own problem; it needs a base case, and Python limits how deep the calls can go.", levels:{starter:[
          "**Recursion** is when a function calls itself to solve a smaller version of the same problem. It is like asking the person in front of you in a line for their place, who asks the person in front of them, until the first person says “1”.",
          "Every recursive function needs a **base case**, a simple input it answers directly (such as 0, 1 or an empty list), and a **recursive case** that calls the function on a smaller input, getting closer to the base case each time.",
          "Without a base case, the calls never stop, and Python ends the program with a `RecursionError`.",
          "Recursion is natural for things inside things: lists inside lists, folders inside folders, family trees. For simple repetition, a loop is usually clearer.",
          {key:"Ask two questions: where does it stop, and does every call get closer to stopping?"}
        ], builder:[
          {code:"def factorial(n):\n    if n <= 1:          # base case\n        return 1\n    return n * factorial(n - 1)   # recursive case", lang:"py", label:"The classic example"},
          "Each call gets its own **frame** on the **call stack**, holding its own variables. `factorial(3)` waits for `factorial(2)`, which waits for `factorial(1)`. The base case returns first; the waiting calls then finish, newest first. A traceback lists the frames that were on the stack.",
          "Python limits the depth to stop runaway recursion; `sys.getrecursionlimit()` shows it (1,000 by default in standard Python). A `RecursionError` nearly always means a missing base case or a step that doesn’t shrink the problem. Fix the logic rather than raising the limit.",
          {table:[
              ["Prefer a loop", "Recursion can be clearer"],
              ["Counting, totals, flat lists", "Nested lists, trees, folders"],
              ["Depth could reach thousands", "Depth stays small, or halves each call"]
            ]}
        ], pro:["Python’s documentation describes the recursion limit as the maximum depth of the interpreter stack, there to stop infinite recursion from overflowing the C stack and crashing Python. `sys.setrecursionlimit()` can raise it, but the highest safe value depends on the platform and a too-high limit can crash the interpreter.", "CPython does **not** perform tail-call optimization, so even a recursive call in the last position uses a new frame. Deep linear recursion (one call per item) is therefore a poor fit for long data in Python; convert it to a loop, or use an explicit stack (a list you push to and pop from).", "Recursion that halves the problem stays shallow: recursive binary search on a million items is about 20 calls deep. Divide-and-conquer algorithms such as merge sort and quicksort follow this pattern.", "Naive recursion can repeat work enormously: computing Fibonacci numbers with `fib(n - 1) + fib(n - 2)` takes exponential time. **Memoization** (remembering results in a dictionary, or `functools.cache`) brings it down to linear. *Think Python* chapters 5, 6 and 10 develop these ideas.", "Proving a recursive function correct works like mathematical induction: show the base case is right, then show that if the smaller calls are right, the current call is too (Downey calls this the “leap of faith”)."]}, related:["py-functions", "py-errors-tracebacks", "searching-algorithms", "algorithm-efficiency"], read:[
        {book:"thinkpy", where:"Chapter 5, “Conditionals and Recursion”, and Chapter 6, “Return Values”"},
        {book:"ics", where:"Chapter 3, Section 3.4 “Algorithmic Paradigms”: “Divide and Conquer Algorithms”"}
      ], sources:[
        {t:"Python documentation: sys.getrecursionlimit() and sys.setrecursionlimit()", url:"https://docs.python.org/3/library/sys.html#sys.getrecursionlimit"},
        {t:"OpenStax, Introduction to Computer Science, 3.4 Algorithmic Paradigms", url:"https://openstax.org/books/introduction-computer-science/pages/3-4-algorithmic-paradigms"}
      ], checked:"2026-11"},

   {id:"simulation-random", title:"Simulation, randomness and Monte Carlo", aka:["simulation", "Monte Carlo", "random", "random.seed", "pseudo-random", "randint", "random.random", "secrets"], tags:["algorithms", "python", "probability"], summary:"Simulations imitate a process with pseudo-random numbers; Monte Carlo estimates answers from many random trials; seeds make runs repeatable.", levels:{starter:[
          "A **simulation** is a program that imitates something real, like dice, waiting lines or the spread of a rumor, so you can see what tends to happen without doing it thousands of times for real.",
          "Python’s `random` module supplies the chance: `random.randint(1, 6)` rolls a die (1 to 6, both included) and `random.random()` gives a decimal from 0 up to, but not including, 1.",
          "The **Monte Carlo method** estimates an answer by repeating a random experiment many times and counting. More trials usually give a closer estimate.",
          "A **seed** (`random.seed(7)`) makes the “random” numbers come out the same every run, which helps when testing or sharing results.",
          {key:"A simulation gives an estimate, based on assumptions. Check the assumptions."}
        ], builder:[
          {code:"import random\n\nrandom.seed(1)\ntrials = 100_000\nhits = 0\nfor _ in range(trials):\n    a = random.randint(1, 6)\n    b = random.randint(1, 6)\n    if a == b:\n        hits += 1\nprint(hits / trials)   # close to 1/6", lang:"py", label:"Chance that two dice match"},
          {table:[
              ["Function", "Gives"],
              ["`random.randint(a, b)`", "A whole number from a to b, both included"],
              ["`random.random()`", "A float, 0.0 ≤ x < 1.0"],
              ["`random.choice(seq)`", "One item from a non-empty sequence"],
              ["`random.shuffle(lst)`", "Shuffles a list in place"],
              ["`random.sample(seq, k)`", "k different items, as a new list"]
            ]},
          "Count results with a dictionary (`counts[x] = counts.get(x, 0) + 1`). Compare an estimate with an exact answer when one exists: at least one six in four rolls is 1 − (5/6)⁴ ≈ 0.518.",
          "Simulations simplify on purpose. A model of a café that assumes steady arrivals will miss the lunchtime rush. When reading any simulation’s result, ask what was assumed and what was left out."
        ], pro:["Python’s `random` module uses the Mersenne Twister generator. Its documentation states that these pseudo-random generators should not be used for security purposes; the `secrets` module (Python 3.6 and later) is the tool for passwords, tokens and secret links.", "Reusing a seed reproduces the same sequence from run to run, as long as multiple threads aren’t involved. The documentation notes that most of the module’s algorithms may change between Python versions, but `random()` with the same seed is guaranteed to give the same output.", "Monte Carlo error typically shrinks in proportion to 1/√N: to get one more correct decimal place you need about 100 times as many trials. That’s why the π estimate improves slowly, and why Monte Carlo suits problems with many dimensions where exact methods are impractical (risk models, physics, rendering).", "AP Computer Science Principles expects students to explain that simulations are abstractions that leave out details, can contain bias from their assumptions, and allow experiments that would be impractical in reality. Japan’s high-school subject Information I (情報Ⅰ) also asks students to build models and run simulations, including simulations with a probability model (確率モデル)."]}, related:["py-modules", "py-dicts", "recursion-basics", "algorithm-design"], read:[{book:"thinkpy", where:"Chapter 10, “Dictionaries” (counting with a dictionary)"}], sources:[
        {t:"Python documentation: random, Generate pseudo-random numbers", url:"https://docs.python.org/3/library/random.html"},
        {t:"College Board: AP Computer Science Principles course overview", url:"https://apcentral.collegeboard.org/courses/ap-computer-science-principles/course"}
      ], checked:"2026-11"}
  ],
  terms:[
   {id:"alg-algorithm", term:"Algorithm", def:"A precise, step-by-step method that turns an input into an output and always finishes. A program is an algorithm written in a particular language.", codex:"algorithm-design"},
   {id:"alg-decomposition", term:"Decomposition", def:"Breaking a big problem into smaller parts, and those into smaller parts again, until each piece is simple enough to do directly.", codex:"algorithm-design"},
   {id:"alg-pseudocode", term:"Pseudocode", def:"An algorithm written in structured plain words (SET, IF, FOR EACH, RETURN) for people to read. No computer runs it.", codex:"algorithm-design"},
   {id:"alg-flowchart", term:"Flowchart", def:"A diagram of an algorithm: rounded boxes for start and end, rectangles for steps, diamonds for yes-or-no questions, parallelograms for input and output, joined by arrows.", codex:"algorithm-design"},
   {id:"alg-trace-table", term:"Trace table", def:"A table for following code by hand, with one column per variable and one row per step, showing how each value changes.", codex:"algorithm-design"},
   {id:"alg-linear-search", term:"Linear search", def:"Searching by checking items one at a time from the start. Works on any list; in the worst case it checks every item. Also called sequential search.", codex:"searching-algorithms"},
   {id:"alg-binary-search", term:"Binary search", def:"Searching sorted data by checking the middle item and throwing away the half that can’t hold the target, again and again.", codex:"searching-algorithms"},
   {id:"alg-worst-case", term:"Worst case", def:"The input that makes an algorithm do the most work, such as a target that isn’t in the list. It shows the most the algorithm will ever need.", codex:"algorithm-efficiency"},
   {id:"alg-logarithm", term:"Logarithmic growth (log n)", def:"Growth like the number of times you can halve n: about 10 for a thousand, 20 for a million. Doubling n adds just one step.", codex:"algorithm-efficiency"},
   {id:"alg-selection-sort", term:"Selection sort", def:"A sort that repeatedly finds the smallest remaining item and swaps it into the next position. It always makes n(n − 1)/2 comparisons.", codex:"sorting-algorithms"},
   {id:"alg-insertion-sort", term:"Insertion sort", def:"A sort that takes each item in turn and slides it left into place among the items already sorted, like sorting cards in your hand. Very quick on nearly sorted data.", codex:"sorting-algorithms"},
   {id:"alg-bubble-sort", term:"Bubble sort", def:"A simple sort that swaps neighboring items that are out of order, pass after pass, until a pass makes no swaps. Easy to draw, but slow on big lists.", codex:"sorting-algorithms"},
   {id:"alg-nested-loop", term:"Nested loop", def:"A loop inside another loop. If both go over the same n items, the inner body runs about n × n times: O(n²).", codex:"algorithm-efficiency"},
   {id:"alg-key-function", term:"Key function", def:"A function passed to sorted() or .sort() with key=, which returns what each item should be sorted by, such as len or str.lower.", codex:"sorting-algorithms"},
   {id:"alg-stable-sort", term:"Stable sort", def:"A sort that keeps items with equal keys in their original order. Python’s sorted() and .sort() are stable.", codex:"sorting-algorithms"},
   {id:"alg-big-o", term:"Big-O notation", def:"A shorthand for how an algorithm’s work grows with the size of its input n, such as O(1), O(log n), O(n) or O(n²).", codex:"algorithm-efficiency"},
   {id:"alg-set", term:"Set (Python)", def:"A collection with no duplicates and no order, such as {\"tea\", \"jam\"}. Checking whether an item is in a set is fast, however big it is.", codex:"algorithm-efficiency"},
   {id:"alg-recursion", term:"Recursion", def:"Solving a problem by having a function call itself on a smaller version of the same problem, until it reaches a base case.", codex:"recursion-basics"},
   {id:"alg-base-case", term:"Base case", def:"The part of a recursive function that answers directly, without calling itself again. It’s where the chain of calls stops.", codex:"recursion-basics"},
   {id:"alg-call-stack", term:"Call stack", def:"Python’s record of the function calls in progress. Each call adds a frame with its own variables; the newest call finishes first.", codex:"recursion-basics"},
   {id:"alg-simulation", term:"Simulation", def:"A program that imitates a real process, often using random numbers, to see what tends to happen. Its results depend on its assumptions.", codex:"simulation-random"},
   {id:"alg-pseudo-random", term:"Pseudo-random numbers", def:"Numbers made by a formula that look random but come from a fixed sequence. Python’s random module makes them; they are not safe for passwords.", codex:"simulation-random"},
   {id:"alg-seed", term:"Seed (random)", def:"The starting value for a pseudo-random sequence. Using the same seed, such as random.seed(7), gives the same numbers every run on the same Python version.", codex:"simulation-random"},
   {id:"alg-monte-carlo", term:"Monte Carlo method", def:"Estimating an answer by running a random experiment many times and counting the results. More trials usually give a closer estimate.", codex:"simulation-random"}
  ],
  bank:[
   {id:"t2u11-q01", lesson:"t2u11-l1", level:1, q:"What is an algorithm?", options:[
        {t:"Precise steps from an input to an output, then stop", ok:true, why:"An algorithm has a clear input and output, precise steps, and an end. You can write one in English, in pseudocode or in any programming language."},
        {t:"Any program written in Python", why:"A program is an algorithm written in one particular language. The algorithm is the method, and you can have it before you write any code."},
        {t:"A diagram made of boxes and arrows that shows a program", why:"A diagram like this is a flowchart. It’s one way to *show* an algorithm."},
        {t:"A step that only a computer can carry out", why:"Recipes, long division and fire-drill plans are algorithms too, and people can follow them as well as computers."}
      ]},
   {id:"t2u11-q02", lesson:"t2u11-l1", level:2, q:"Priya must write a program that makes a weekly attendance report for her running club, and it feels too big to start. What does **decomposition** suggest?", options:[
        {t:"Start typing code and fix things as they go wrong", why:"Without a plan, gaps in your logic turn into confusing bugs later. It’s quicker overall to plan first."},
        {t:"Look for a single Python function that does the whole job", why:"You’ll rarely find one function for a whole task. When you split the task up, you can see which ready-made tools fit which step."},
        {t:"Split it into smaller steps until each one is codeable", ok:true, why:"Priya could read the sign-ins, count each week, and print a table. She keeps breaking the job down until every step is something Python can do, such as a list, a loop, an `if` or a `print()`."},
        {t:"Draw what the final report should look like, then stop", why:"It helps to know what the report should look like, but Priya still needs to know how to get there. Decomposition is about the steps."}
      ]},
   {id:"t2u11-q03", lesson:"t2u11-l1", level:2, q:"Follow this flowchart with the prices 4, 6 and 5.\n\nStart → (rectangle) set total to 0 → (diamond) More prices? If yes: (rectangle) add the next price to total, then back to the diamond. If no: (parallelogram) show total → End.\n\nWhat is shown?", options:[
        {t:"15", ok:true, why:"The loop goes around three times, and total becomes 4, then 10, then 15. When there are no prices left, the “no” arrow leads to the output, which shows 15."},
        {t:"5", why:"You took only the last price. The rectangle **adds** each price to the total and doesn’t replace it."},
        {t:"0", why:"The total starts at 0, but on each pass the “yes” arrow adds a price. The output comes after that."},
        {t:"4, then 10, then 15", why:"The parallelogram (output) comes after the “no” arrow, so it runs once, at the end. Only the final total is shown."}
      ]},
   {id:"t2u11-q04", lesson:"t2u11-l1", level:1, q:"What is pseudocode for?", options:[
        {t:"Planning an algorithm’s logic in plain words, for people", ok:true, why:"Pseudocode is written for people, and no computer runs it. You can plan and share the steps without worrying about colons, brackets or exact names."},
        {t:"A simpler language that computers run faster than Python", why:"Computers don’t run pseudocode at all. People use it to plan."},
        {t:"A list of the errors a program might show", why:"You see errors in tracebacks. Pseudocode describes the steps of an algorithm."},
        {t:"Code that is hidden from the people using an app", why:"Pseudocode isn’t part of a running app. You write it before the real code, or alongside it."}
      ]},
   {id:"t2u11-q05", lesson:"t2u11-l1", level:2, q:"Trace this. What does it print?\n\n`total = 0`\n`for n in [3, 5, 2]:`\n`    total = total + n * 2`\n`print(total)`", options:[
        {t:"10", why:"You added the numbers but forgot the `* 2`. Each one is doubled before it’s added."},
        {t:"20", ok:true, why:"The total goes 0 → 6 → 16 → 20, because the loop adds 3 × 2, then 5 × 2, then 2 × 2."},
        {t:"4", why:"You doubled only the last item. `total` keeps a running sum across all three passes."},
        {t:"16", why:"You stopped before the last item. The loop runs once for every item, including the 2."}
      ]},
   {id:"t2u11-q06", lesson:"t2u11-l1", level:3, q:"Kenji’s `largest(numbers)` starts with `biggest = 0`. It gives the right answer for `[3, 8, 5]`. Which test would reveal the bug?", options:[
        {t:"`[8, 8, 8]`", why:"The function gets this one right: 8 > 0, so `biggest` becomes 8 and stays there."},
        {t:"`[0, 5, 2]`", why:"The function returns 5, which is right. A 0 in the list doesn’t reveal the bug."},
        {t:"`[-4, -9, -1]`", ok:true, why:"No number here is bigger than 0, so the function returns 0, which isn’t even in the list. The answer should be -1."},
        {t:"`[100, 2]`", why:"The function returns 100, which is right. Any list with a positive number hides the bug."}
      ]},
   {id:"t2u11-q07", lesson:"t2u11-l1", level:3, q:"Lucía’s function passed three tests: `[4, 7]`, `[10, 2, 6]` and `[1, 1]`. Before she trusts it, what should she test next?", options:[
        {t:"Three more lists like the ones that already passed", why:"Lucía won’t learn much from more inputs of the same kind. Bugs are usually found with unusual inputs."},
        {t:"A very long list of similar positive numbers", why:"A long list on its own rarely reveals a logic bug. Unusual inputs are more useful."},
        {t:"Nothing: three passing tests prove it works", why:"The tests only prove that the function works for those three inputs. A program must be right for every allowed input."},
        {t:"Edge cases: an empty list, one item, negatives", ok:true, why:"Plans break most often on edge cases. For example, a function may divide by zero on an empty list, or start a maximum at 0."}
      ]},
   {id:"t2u11-q08", lesson:"t2u11-l1", level:2, q:"Tomás fills in a table with one column per variable and one row per step of a loop, writing each value as it changes. What is he doing?", options:[
        {t:"Tracing the algorithm by hand", ok:true, why:"Tomás is making a trace table. It follows the code step by step and shows why it gives its answer."},
        {t:"Writing pseudocode", why:"Pseudocode describes the steps. In a trace table, you write down what happens when you follow them with real values."},
        {t:"Drawing a flowchart", why:"A flowchart shows the steps as shapes and arrows. Tomás’s table shows how the values of the variables change."},
        {t:"Decomposing the problem", why:"Decomposing means splitting a task into smaller parts. Tomás already has the steps and is checking how they behave."}
      ]},
   {id:"t2u11-q09", lesson:"t2u11-l1", level:3, q:"Amara’s flowchart for “ask for a PIN until it’s correct” has a diamond “PIN correct?”. Its “no” arrow leads to the End shape. What’s wrong?", options:[
        {t:"The question should be in a rectangle, not a diamond", why:"A yes-or-no question belongs in a diamond, so the shape is right. Look at the arrow instead."},
        {t:"A wrong PIN should loop back to “ask for PIN”, not end the program", ok:true, why:"“Until it’s correct” means that the program has to repeat the question. In a flowchart, you show this with an arrow leading back up to an earlier step."},
        {t:"Flowcharts can’t show repetition, so this needs pseudocode", why:"Flowcharts can show repetition. You draw a loop as an arrow pointing back to an earlier shape."},
        {t:"It needs a parallelogram at the start instead of a rounded box", why:"The start and the end are both rounded boxes, so that part is right. The problem is where the “no” arrow goes."}
      ]},
   {id:"t2u11-q10", lesson:"t2u11-l2", level:1, q:"What must be true of a list before binary search can be used on it?", options:[
        {t:"It must contain only numbers", why:"You can use binary search on text too, as long as it’s in order. Think of a dictionary."},
        {t:"Its length must be a power of 2, such as 16 or 1,024", why:"The list can have any length. `(low + high) // 2` finds the middle, even when the size is odd."},
        {t:"It must be sorted by the value being searched for", ok:true, why:"When the list is in order, one check can rule out a whole half."},
        {t:"It must have no repeated items", why:"Binary search can still find a match when there are repeats. Something else has to be true of the list."}
      ]},
   {id:"t2u11-q11", lesson:"t2u11-l2", level:2, q:"An unsorted list holds 80 parcel codes, and the code Ana wants is the **last** one. How many codes does linear search check?", options:[
        {t:"40", why:"Linear search checks about 40 codes on average, when the code could be anywhere. Here it’s the last one, which is the worst case."},
        {t:"7", why:"Binary search would need about 7 checks, but it only works on sorted data."},
        {t:"80", ok:true, why:"Linear search starts at the beginning and checks one code at a time, so it finds the last of 80 codes on the 80th check."},
        {t:"1", why:"Linear search needs only 1 check in the best case, when the target is first."}
      ]},
   {id:"t2u11-q12", lesson:"t2u11-l2", level:2, q:"About how many checks does binary search need, at most, in a sorted list of 1,000,000 items?", options:[
        {t:"20", ok:true, why:"You can halve a million about 20 times before one item is left (2²⁰ is just over a million)."},
        {t:"1,000", why:"Binary search needs far fewer. Each check halves what’s left, so the number of checks grows very slowly."},
        {t:"500,000", why:"Linear search would check about 500,000 items on average for one that’s there. Binary search throws away half each time."},
        {t:"1,000,000", why:"Linear search would need a million checks in the worst case. Binary search needs far fewer."}
      ]},
   {id:"t2u11-q13", lesson:"t2u11-l2", level:3, q:"Oluwaseun’s contacts are sorted by name. He has a phone number and wants to know whose it is. What should his program do?", options:[
        {t:"Binary search, because the contact list is already sorted, by name", why:"The contacts are sorted by name, not by number. Binary search needs the data sorted by the thing you’re looking for."},
        {t:"Check each contact’s number, or build a dictionary keyed by number", ok:true, why:"Sorting by name doesn’t help you find a number, so his program has to use linear search. If he’ll do this often, a dictionary is better."},
        {t:"Binary search on the names first, then on the numbers", why:"Oluwaseun doesn’t know the name. He’s trying to find it out."},
        {t:"Sort by name again, then binary search", why:"The contacts are already sorted by name, and the phone numbers still aren’t in order."}
      ]},
   {id:"t2u11-q14", lesson:"t2u11-l2", level:2, q:"Using the lesson’s `linear_search`, what does `linear_search([\"tea\", \"jam\"], \"milk\")` return?", options:[
        {t:"-1", why:"Some languages use -1 for “not found”, but this function doesn’t. In Python, -1 is a real position: the last item."},
        {t:"0", why:"The first item is at position 0, so a result of 0 would wrongly say that “milk” comes first."},
        {t:"A ValueError", why:"`.index()` would give a ValueError. This function finishes its loop and returns `None`."},
        {t:"`None`", ok:true, why:"The loop finds no match, so the function reaches `return None` after the loop."}
      ]},
   {id:"t2u11-q15", lesson:"t2u11-l2", level:3, q:"A sorted list of 1,000 names needs at most 10 binary search checks. The list grows to 2,000 names. What’s the most it can need now?", options:[
        {t:"11", ok:true, why:"When the list doubles, you need one more halving. The first check cuts 2,000 back down to about 1,000."},
        {t:"20", why:"You doubled the checks, as you would for linear search. With binary search, the number grows far more slowly."},
        {t:"10", why:"With 10 checks, binary search can handle at most 1,023 names. 2,000 is more than that, so it needs one more halving."},
        {t:"2,000", why:"Linear search would need 2,000 checks in the worst case. Binary search needs far fewer."}
      ]},
   {id:"t2u11-q16", lesson:"t2u11-l2", level:2, q:"Dmitri writes `low = mid` instead of `low = mid + 1` in his binary search. What can happen?", options:[
        {t:"It still works, only a little more slowly than usual", why:"The search doesn’t always work, because `mid` can come out the same on every round."},
        {t:"It returns the wrong position", why:"The danger is that Dmitri gets no answer at all, rather than a wrong one."},
        {t:"The loop may never end, because `low` stops moving", ok:true, why:"With two items left, `mid` equals `low`. Then `low = mid` changes nothing, so the same check repeats forever."},
        {t:"It crashes right away with an IndexError", why:"`mid` stays inside the list, so there’s no IndexError."}
      ]},
   {id:"t2u11-q17", lesson:"t2u11-l2", level:3, q:"A library app looks up books by ISBN thousands of times a day in a list of 50,000 ISBNs that changes once a month. Which plan makes sense?", options:[
        {t:"Linear search every time, because sorting is expensive", why:"The app would only need to sort once a month. That costs little compared with thousands of slow searches a day."},
        {t:"Sort the list before every single search", why:"Sorting before every search takes far more work than it saves."},
        {t:"Binary search on the list as it arrives, unsorted", why:"On unsorted data, binary search can give wrong answers."},
        {t:"Keep it sorted (re-sort monthly) and use binary search", ok:true, why:"The list is sorted once, and then thousands of searches are fast. (A dictionary keyed by ISBN would also work well.)"}
      ]},
   {id:"t2u11-q18", lesson:"t2u11-l2", level:1, q:"Why does doubling a sorted list add only **one** check to binary search?", options:[
        {t:"Python remembers earlier searches", why:"Python doesn’t remember anything between searches. Binary search is fast because it keeps halving the list."},
        {t:"One extra halving brings the list back down to its old size", ok:true, why:"The first check of a 2,000-item list leaves about 1,000 items, and from there the search is the same as before."},
        {t:"Binary search only ever looks at half the list", why:"Binary search looks at only a few items, about log₂ n of them. It chooses them by halving the list again and again."},
        {t:"It checks two items at every step", why:"Binary search checks one item at every step, the one in the middle of what’s left."}
      ]},
   {id:"t2u11-q19", lesson:"t2u11-l3", level:1, q:"Which description is **selection sort**?", options:[
        {t:"Take the next item and slide it left into place among the sorted items", why:"Sliding the next item left into its place is how insertion sort works."},
        {t:"Swap neighboring items that are out of order, and repeat until no swaps are needed", why:"Bubble sort works this way, by swapping neighbors."},
        {t:"Split the list in half, sort each half, and merge them", why:"Splitting, sorting and merging is how merge sort works. It’s a faster, recursive sort."},
        {t:"Find the smallest remaining item and swap it into the next position", ok:true, why:"Each pass selects the smallest item of the unsorted part and moves it to the end of the sorted part."}
      ]},
   {id:"t2u11-q20", lesson:"t2u11-l3", level:2, q:"Insertion sort runs on `[4, 1, 3]`. What is the list after the **first** insertion?", options:[
        {t:"`[1, 4, 3]`", ok:true, why:"The first item to insert is 1, and it slides left past 4. The 3 hasn’t been touched yet."},
        {t:"`[1, 3, 4]`", why:"The list looks like this at the end, after the second insertion."},
        {t:"`[4, 1, 3]`", why:"The list does change, because 1 is smaller than 4 and slides left."},
        {t:"`[3, 1, 4]`", why:"Insertion sort takes the items in order from the left, so it doesn’t swap 4 and 3 here."}
      ]},
   {id:"t2u11-q21", lesson:"t2u11-l6", level:2, q:"Fatima writes `scores = scores.sort()` and then `print(scores)`. What is printed?", options:[
        {t:"The scores, sorted", why:"`.sort()` does sort the list, but it returns `None`, and then `None` is stored in `scores`."},
        {t:"The scores, unsorted", why:"The list was sorted, but Fatima lost it when `scores` was set to `None`."},
        {t:"`None`", ok:true, why:"`.sort()` sorts the list in place and returns `None`. Write `scores.sort()` on its own line, or `scores = sorted(scores)`."},
        {t:"An error", why:"Python lets you assign `None` to a variable, so there’s no error. This makes the slip easy to miss."}
      ]},
   {id:"t2u11-q22", lesson:"t2u11-l6", level:2, q:"What does `sorted([\"Zoe\", \"adam\", \"Bea\"])` give?", options:[
        {t:"`['adam', 'Bea', 'Zoe']`", why:"Most people would expect this order, but it needs `key=str.lower`. Plain sorting puts capitals first."},
        {t:"`['Bea', 'Zoe', 'adam']`", ok:true, why:"For Python, every capital letter comes before every lowercase one, so “adam” is last."},
        {t:"`['Zoe', 'Bea', 'adam']`", why:"You’re right that “adam” comes last, but among the capitalized names, B comes before Z."},
        {t:"`['adam', 'Zoe', 'Bea']`", why:"Capitals come first, and then each group is in alphabetical order. This list doesn’t follow either rule."}
      ]},
   {id:"t2u11-q23", lesson:"t2u11-l3", level:3, q:"Mei’s list of 5,000 timestamps is already sorted, except for 3 new ones added at the end. Which of the two sorts from this lesson will do much less work?", options:[
        {t:"Selection sort, because it always does the same work", why:"Selection sort does the same work on any input, so it doesn’t benefit from data that’s already in order. Here it would make about 12.5 million comparisons."},
        {t:"Insertion sort, since nearly every item is in place", ok:true, why:"Insertion sort makes one comparison for each item already in place (about 5,000), and at most about 5,000 more for each new item it slides left. That’s around 20,000 at most. Selection sort needs about 12.5 million."},
        {t:"Both do the same amount", why:"Selection sort ignores the order the data is already in, but insertion sort can take advantage of it."},
        {t:"Neither: sorted data makes both slower", why:"Neither sort gets slower on sorted data. For insertion sort, it’s the best case."}
      ]},
   {id:"t2u11-q24", lesson:"t2u11-l6", level:2, q:"`def by_price(item): return item[\"price\"]`. Which line sorts the list `menu` of dictionaries from cheapest to most expensive?", options:[
        {t:"`sorted(menu, key=by_price())`", why:"With parentheses, Python calls `by_price` right away, with no item, and stops with a TypeError. Pass the function itself."},
        {t:"`sorted(menu[\"price\"])`", why:"`menu` is a list, so you can’t use `\"price\"` as an index. Python stops with a TypeError."},
        {t:"`sorted(menu, key=by_price)`", ok:true, why:"Python calls `by_price` on each dictionary and sorts by the prices it returns."},
        {t:"`menu.sort(by_price)`", why:"`.sort()` only accepts `key` and `reverse` by name, so you’d have to write `menu.sort(key=by_price)`."}
      ]},
   {id:"t2u11-q25", lesson:"t2u11-l6", level:3, q:"Sione sorts a class list by name, then sorts that result by school year with a key function. Inside each year, what order are the names in?", options:[
        {t:"Random, because the second sort scrambles the names", why:"Python’s sort is stable, so the second sort doesn’t scramble the names."},
        {t:"Reverse alphabetical", why:"Neither sort reverses the names. They keep the order from the first sort."},
        {t:"The original order, from before the first sort", why:"The first sort changed the original order. When there’s a tie, the second sort keeps that new order."},
        {t:"Alphabetical: a stable sort keeps the earlier order", ok:true, why:"Students in the same year tie on the key, so they stay in the name order from the first sort."}
      ]},
   {id:"t2u11-q26", lesson:"t2u11-l3", level:2, q:"How many comparisons does selection sort make on 10 items?", options:[
        {t:"10", why:"You counted one comparison per item. That isn’t enough to find the smallest of the rest each time."},
        {t:"100", why:"You multiplied 10 × 10. Each pair is compared only once, and each pass looks only at the unsorted part."},
        {t:"45", ok:true, why:"The passes make 9 + 8 + 7 + … + 1 = 45 comparisons, which is 10 × 9 ÷ 2."},
        {t:"90", why:"You multiplied 10 × 9, which counts each pair twice."}
      ]},
   {id:"t2u11-q27", lesson:"t2u11-l6", level:3, q:"Tomás reads room numbers from a file and sorts them. His output starts `'10', '8', '9'`. What’s the cause, and the fix?", options:[
        {t:"They’re strings, compared character by character; sort with `key=int`", ok:true, why:"These are strings, so “1” comes before “8”. `key=int` compares them as numbers, but the items stay strings."},
        {t:"The list is backwards; add `reverse=True`", why:"With `reverse=True`, Tomás would get 9, 8, 10, which is still wrong. The values are being compared as text."},
        {t:"The sort ran twice; sort only once", why:"If you sort a list twice, you get the same result as sorting it once."},
        {t:"`sorted()` is unreliable; use `.sort()` instead", why:"`sorted()` and `.sort()` compare values in the same way. The problem is that these values are text."}
      ]},
   {id:"t2u11-q28", lesson:"t2u11-l4", level:1, q:"Why do you subtract two `time.perf_counter()` readings instead of using one?", options:[
        {t:"To convert the result from milliseconds into seconds for printing", why:"Both readings are already in seconds. When you subtract them, you get the time between them."},
        {t:"Because `perf_counter()` counts down, not up", why:"`perf_counter()` counts up. The problem is that its starting point means nothing."},
        {t:"Its starting point is undefined; only differences mean anything", ok:true, why:"Python’s documentation says that a single value can’t be interpreted. Only the difference between two values measures elapsed time."},
        {t:"To leave out the time Python took to start up", why:"Subtracting gives you the time between the two readings, wherever you put them. It has nothing to do with Python starting up."}
      ]},
   {id:"t2u11-q29", lesson:"t2u11-l4", level:1, q:"What does it mean to say an algorithm is O(n)?", options:[
        {t:"It takes exactly n seconds, on any computer", why:"Big-O doesn’t tell you how many seconds something takes. It describes how the work grows with the size of the input."},
        {t:"It takes the same time whatever n is", why:"Work that takes the same time whatever n is would be O(1), or constant."},
        {t:"Its work grows with the square of n", why:"Work that grows with the square of n is O(n²), or quadratic."},
        {t:"Twice the data means about twice the work", ok:true, why:"The work grows in step with n, as in a single loop over the data. This is called linear growth."}
      ]},
   {id:"t2u11-q30", lesson:"t2u11-l4", level:2, q:"An O(n) function takes 0.4 seconds for 1 million records. Roughly how long for 2 million?", options:[
        {t:"About 0.8 seconds", ok:true, why:"With linear work, twice the data takes twice the time."},
        {t:"About 0.4 seconds", why:"Only O(1) work takes the same time for any amount of data. This function goes through every record."},
        {t:"About 1.6 seconds", why:"You multiplied by 4, which would be quadratic growth. With linear growth, multiply by 2."},
        {t:"About 0.5 seconds", why:"Such a small increase would be close to logarithmic growth. Linear work grows much faster than that."}
      ]},
   {id:"t2u11-q31", lesson:"t2u11-l4", level:2, q:"What is the Big-O of this code, where `n` is the length of `people`?\n\n`for a in people:`\n`    for b in people:`\n`        if a != b:`\n`            print(a, \"meets\", b)`", options:[
        {t:"O(n)", why:"There are two loops, one inside the other. The outer one makes n passes, and each pass has n steps."},
        {t:"O(log n)", why:"For O(log n), the code would have to keep halving the data, and it never does."},
        {t:"O(n²)", ok:true, why:"One loop over the people runs inside another loop over the people, so the work is n × n."},
        {t:"O(1)", why:"With O(1), the work would stay the same, but here it grows with the number of people."}
      ]},
   {id:"t2u11-q32", lesson:"t2u11-l4", level:3, q:"Ana’s script checks 20,000 order IDs, one at a time, with `if order_id in refunded:`, where `refunded` is a list of 20,000 IDs. It takes minutes. What’s the best fix?", options:[
        {t:"Run the same script on a computer twice as fast", why:"A computer that’s twice as fast only halves the time. The real problem is the O(n²) work."},
        {t:"Turn `refunded` into a set once, before the loop", ok:true, why:"On a list, `in` is a linear search, and here it runs inside a loop (O(n²)). With a set, each check is O(1), so the whole job becomes O(n)."},
        {t:"Sort the orders first", why:"The slow part is searching `refunded`. It would still be a list that’s searched one item at a time."},
        {t:"Use a `while` loop instead of `for`", why:"With either kind of loop, each `in` still has to do just as much searching."}
      ]},
   {id:"t2u11-q33", lesson:"t2u11-l4", level:1, q:"Which of these is O(log n)?", options:[
        {t:"Linear search", why:"Linear search may have to check every item, so it’s O(n)."},
        {t:"Binary search", ok:true, why:"Each check halves what’s left, so when n doubles, you need just one more check."},
        {t:"Selection sort", why:"Selection sort compares about n × n ÷ 2 pairs, so it’s O(n²)."},
        {t:"`sum()` of a list", why:"`sum()` has to add every item, so it’s O(n)."}
      ]},
   {id:"t2u11-q34", lesson:"t2u11-l4", level:3, q:"On 1,000 items, algorithm A (O(n²)) takes 1 second and algorithm B (O(n log n)) takes 3 seconds. Which is likely faster on 1,000,000 items?", options:[
        {t:"A, because it was faster on 1,000 items", why:"A small test can mislead you. With a million items, A has a million times as much work, and B has only about 2,000 times as much."},
        {t:"They’ll take about the same time", why:"The work grows at completely different rates, so the gap between them gets huge."},
        {t:"You can’t tell anything until you have run both on a million", why:"You can use Big-O to predict this. Timing both would confirm it, but the trend is clear."},
        {t:"B, because its work grows far more slowly as the data grows", ok:true, why:"A would take about 1 s × 1,000,000 ≈ 11 days, and B about 3 s × 2,000 ≈ 1.7 hours. With this much data, how fast the work grows matters more than who was faster at the start."}
      ]},
   {id:"t2u11-q35", lesson:"t2u11-l4", level:2, q:"Why should you time code several times rather than once?", options:[
        {t:"Because Python gets faster each time you run it", why:"Python doesn’t make your program faster with every run. Runs differ because of the conditions around them."},
        {t:"Because `perf_counter()` is only accurate on the third try", why:"`perf_counter()` is accurate every time. The time your code really takes is what varies."},
        {t:"Because other programs and the computer’s state vary between runs", ok:true, why:"Repeat the measurement and compare typical values. Python’s `timeit` module can do the repeating for you."},
        {t:"Because the first run always fails", why:"The first run doesn’t fail, but one run isn’t a reliable measurement."}
      ]},
   {id:"t2u11-q36", lesson:"t2u11-l4", level:3, q:"Hana’s sign-up checker has an O(n²) loop. The club has 120 members and it runs instantly. Should she rewrite it now?", options:[
        {t:"Not yet: it’s fast enough; measure again if the club grows", ok:true, why:"Big-O matters more as n grows. When there’s little data, code that’s easy to read is worth more than speed nobody notices."},
        {t:"Yes: O(n²) code must always be rewritten, whatever the data size", why:"There’s no such rule. Optimize when it matters, and measure first."},
        {t:"No: Big-O never matters in real programs", why:"Big-O matters a lot when there’s a lot of data. With only 120 members, it doesn’t matter much yet."},
        {t:"Yes: rewrite it with recursion, which is always faster", why:"Recursion isn’t faster than a loop in Python. Hana’s program already runs instantly, so it doesn’t need to change yet."}
      ]},
   {id:"t2u11-q37", lesson:"t2u11-l5", level:1, q:"In a recursive function, what is the **base case**?", options:[
        {t:"The first line of the function", why:"The base case can be anywhere in the function. It’s a condition and its answer."},
        {t:"The case that answers directly, without another call", ok:true, why:"The chain of calls stops at the base case. Without one, the calls would never end."},
        {t:"The case that calls the function on a smaller problem", why:"The part that calls the function again on a smaller problem is the recursive case."},
        {t:"The biggest input the function can handle", why:"The base case is usually the *smallest* input, like 0, 1 or an empty list."}
      ]},
   {id:"t2u11-q38", lesson:"t2u11-l5", level:2, q:"Kenji’s recursive function stops with `RecursionError: maximum recursion depth exceeded`. What’s the most likely cause?", options:[
        {t:"His computer doesn’t have enough memory", why:"Python stops runaway recursion long before the memory runs out. The limit is about 1,000 calls."},
        {t:"Recursion doesn’t work in saved scripts, only in the REPL", why:"Recursion works the same way in saved scripts and in the REPL."},
        {t:"The function returns a value", why:"It’s normal for a function to return a value. Kenji’s problem is that the calls never stop."},
        {t:"A missing base case, or calls that don’t get closer to it", ok:true, why:"Kenji should check where the function stops, and that every call makes the problem smaller."}
      ]},
   {id:"t2u11-q39", lesson:"t2u11-l5", level:2, q:"What does this print?\n\n`def f(n):`\n`    if n == 1:`\n`        return 1`\n`    return n + f(n - 1)`\n\n`print(f(3))`", options:[
        {t:"3", why:"The first call doesn’t stop at 3. It adds 3 to the result of `f(2)`."},
        {t:"5", why:"You left out `f(1)`, which returns 1. The sum is 3 + 2 + 1."},
        {t:"6", ok:true, why:"Each call adds its own number: `f(3)` = 3 + `f(2)` = 3 + 2 + `f(1)` = 3 + 2 + 1 = 6."},
        {t:"A RecursionError", why:"The base case is `n == 1`. Each call subtracts 1, so the function gets there and stops."}
      ]},
   {id:"t2u11-q40", lesson:"t2u11-l5", level:3, q:"Priya wants to total a flat list of 100,000 sensor readings with a recursive function that adds the first reading to the total of the rest. What will happen?", options:[
        {t:"It will hit the recursion limit; use a loop or `sum()`", ok:true, why:"With one call per reading, the calls would go 100,000 deep, and the limit is about 1,000. For a flat list, use a loop."},
        {t:"It will work, just more slowly than a loop", why:"Priya’s program won’t get to the end, because Python stops it with a RecursionError."},
        {t:"It will work, because recursion has no limit in Python", why:"Python does limit how deep the calls can go, to about 1,000 by default."},
        {t:"It will work if she adds a second base case", why:"A second base case doesn’t make the calls any less deep. Each one still handles only one reading."}
      ]},
   {id:"t2u11-q41", lesson:"t2u11-l7", level:2, q:"Priya’s simulation starts with `random.seed(42)` and always prints 0.517. She deletes the seed line and runs it three times. What should she expect?", options:[
        {t:"Three slightly different results, all close to 0.517", ok:true, why:"Without a seed, Python starts the pseudo-random sequence at a different place in each run, so the estimate changes a little each time."},
        {t:"0.517 every time, because the program hasn’t changed", why:"The numbers repeated because of the seed. Without it, each run uses different random numbers."},
        {t:"An error, because `random` needs a seed", why:"You don’t have to set a seed. Without one, Python picks its own starting point."},
        {t:"Wildly different results, such as 0.1 and 0.9", why:"The seed changes which random numbers appear, but the experiment is just as big as before. With many trials, the results stay close to each other."}
      ]},
   {id:"t2u11-q42", lesson:"t2u11-l7", level:2, q:"Which values can `random.randint(1, 6)` return?", options:[
        {t:"1 to 5: the 6 is left out, as in `range()`", why:"`range()` leaves out the last number, but `randint` includes both ends."},
        {t:"Any whole number from 1 to 6, including both", ok:true, why:"`randint` includes both ends, so you can use it to roll a die."},
        {t:"Any decimal number between 1 and 6", why:"For decimals you’d use `random.random()` or `random.uniform()`. `randint` gives whole numbers."},
        {t:"0 to 6", why:"`randint` starts at the first number you give it, which is 1 here."}
      ]},
   {id:"t2u11-q43", lesson:"t2u11-l7", level:3, q:"Lucía simulates an event whose true chance is 0.52. With 100 trials she gets 0.47. What’s the best explanation?", options:[
        {t:"Her code must be wrong, because a simulation should give 0.52", why:"Lucía’s code could be fine. A simulation gives an estimate, and with few trials, chance moves it around."},
        {t:"The seed was wrong", why:"Any seed gives a valid run. With a different one, she’d get another estimate that’s just as rough."},
        {t:"100 trials is too few; more trials should settle nearer 0.52", ok:true, why:"More trials usually give a closer estimate, as the “at least one six” example showed."},
        {t:"Monte Carlo methods only work for estimating π", why:"Monte Carlo methods work for many questions, including probabilities like this one."}
      ]},
   {id:"t2u11-q44", lesson:"t2u11-l5", level:2, q:"While `factorial(4)` runs, which call **finishes first**?", options:[
        {t:"`factorial(4)`", why:"`factorial(4)` starts first but finishes last, because it waits for all the other calls."},
        {t:"`factorial(3)`", why:"`factorial(3)` has to wait for `factorial(2)`, which waits for `factorial(1)`."},
        {t:"They all finish at the same time", why:"A call can only finish when the call it’s waiting for has returned, so they finish one after another."},
        {t:"`factorial(1)`", ok:true, why:"`factorial(1)` is the base case and the newest call (the top of the call stack), so it returns first. Then each waiting call finishes in turn."}
      ]},
   {id:"t2u11-q45", lesson:"t2u11-l7", level:3, q:"A simulation of a café assumes customers arrive steadily, one every 2 minutes all day. It says one person behind the counter is always enough. What should you question first?", options:[
        {t:"The assumption of steady arrivals, since real cafés have rushes", ok:true, why:"A simulation can only be as good as its assumptions. If the café has a lunchtime rush, the result could be very different."},
        {t:"The choice of seed", why:"A seed changes which random numbers appear. It doesn’t change the basic assumptions of the model."},
        {t:"Whether Python was the right language", why:"You could write this model in any language and get the same problem. Look at how it describes the café."},
        {t:"Nothing: a simulation’s result is the true answer for that café", why:"A simulation gives an estimate based on its assumptions, so you need to check them."}
      ]},
   {id:"t2u11-q46", lesson:"t2u11-l3", level:3, q:"`teams` holds 5 different team names. How many matches does this print?\n\n`for a in teams:`\n`    for b in teams:`\n`        if a < b:`\n`            print(a, \"plays\", b)`", options:[
        {t:"10", ok:true, why:"The two loops make 5 × 5 = 25 pairs. In 5 of them, `a` and `b` are the same team, so `a < b` is False. The other 20 contain each pair twice (Ana–Kim and Kim–Ana), and `a < b` is True for only one order, so 20 ÷ 2 = 10."},
        {t:"20", why:"You counted both orders of each pair. `a < b` is True for only one of them."},
        {t:"25", why:"You counted every pair that the loops make. The `if` lets only some of them through."},
        {t:"5", why:"The inner loop runs completely for every pass of the outer loop, so multiply the counts first. Then the `if` filters the pairs."}
      ]},
   {id:"t2u11-q47", lesson:"t2u11-l3", level:2, q:"What does this print?\n\n`x = 3`\n`y = 8`\n`x = y`\n`y = x`\n`print(x, y)`", options:[
        {t:"8 8", ok:true, why:"`x = y` makes `x` 8, and the 3 is lost. Then `y = x` copies that 8 back. To swap them, write `x, y = y, x`."},
        {t:"8 3", why:"For a real swap, you’d need `x, y = y, x`. With two separate lines, the first value is lost."},
        {t:"3 8", why:"The values don’t stay as they were. After `x = y`, `x` is 8."},
        {t:"3 3", why:"`x = y` copies `y` into `x`, not the other way around."}
      ]},
   {id:"t2u11-q48", lesson:"t2u11-l6", level:2, q:"What does `sorted([\"fig\", \"kiwi\", \"plum\", \"date\"], key=len, reverse=True)` give?", options:[
        {t:"['kiwi', 'plum', 'date', 'fig']", ok:true, why:"The longest words come first. *kiwi*, *plum* and *date* all have 4 letters, so they tie. A stable sort keeps them in their original order, even with `reverse=True`."},
        {t:"['date', 'plum', 'kiwi', 'fig']", why:"You turned the ties around too. `reverse=True` keeps equal items in their original order."},
        {t:"['plum', 'kiwi', 'fig', 'date']", why:"This list is in reverse A to Z order. With `key=len`, only the lengths are compared."},
        {t:"['fig', 'kiwi', 'plum', 'date']", why:"You put the shortest first. `reverse=True` puts the longest first."}
      ]},
   {id:"t2u11-q49", lesson:"t2u11-l5", level:2, q:"In a recursive function, Hana passes `items[1:]` to the next call. Her list is `[7]`. What does the next call receive?", options:[
        {t:"`[]`, an empty list", ok:true, why:"`[1:]` means everything from position 1 on, and a list with one item has nothing there. This is why the empty list makes a good base case."},
        {t:"`[7]`, the same list", why:"`[1:]` leaves out the item at position 0, so the 7 isn’t included."},
        {t:"`7`", why:"A slice of a list is always a list, never a single item. To get 7, you’d write `items[0]`."},
        {t:"An IndexError", why:"Slices never cause an IndexError. If you go past the end, you just get an empty list."}
      ]},
   {id:"t2u11-q50", lesson:"t2u11-l7", level:2, q:"Ana wants the exact chance of getting **no** six in 3 rolls of a die. Which calculation is right?", options:[
        {t:"5/6 × 5/6 × 5/6, about 0.579", ok:true, why:"Each roll has a 5 in 6 chance of not being a six, and all three must miss, so you multiply the chances. The chance of at least one six is then 1 − 0.579 = 0.421."},
        {t:"3 × 5/6, about 2.5", why:"A chance can never be more than 1. All three rolls must miss, so multiply the chances."},
        {t:"1/6 × 3, 0.5", why:"This is a wrong way to work out “at least one six”, because it counts some rolls twice. The question asks for no six."},
        {t:"1 − 5/6, about 0.167", why:"You found the chance of a six in one roll."}
      ]},
   {id:"t2u11-q51", lesson:"t2u11-l7", level:1, q:"What does “pseudo-random” mean for Python’s `random` module?", options:[
        {t:"The numbers come from a formula: they look random but follow a fixed sequence", ok:true, why:"The seed decides where in the sequence Python starts, so the same seed gives the same numbers."},
        {t:"The numbers are only random on some computers", why:"The formula is the same on every computer. The seed is what changes the numbers."},
        {t:"The numbers are random, but only whole numbers", why:"`random.random()` gives decimals too. “Pseudo-random” describes where the numbers come from."},
        {t:"The numbers are safe for passwords", why:"Python’s documentation says not to use `random` for security. Use `secrets` instead."}
      ]},
   {id:"t2u11-q52", lesson:"t2u11-l4", level:2, q:"What does this print?\n\n`tags = set()`\n`for t in [\"red\", \"blue\", \"red\", \"red\"]:`\n`    tags.add(t)`\n`print(len(tags))`", options:[
        {t:"2", ok:true, why:"A set never holds duplicates, so adding “red” again changes nothing. Only “red” and “blue” are in it."},
        {t:"4", why:"You counted every `add`. A set keeps only one copy of each item."},
        {t:"3", why:"“red” is added three times, but a set keeps it once."},
        {t:"An error, because “red” is already in the set", why:"You can add an item that’s already there. It just has no effect."}
      ]}
  ]
});
