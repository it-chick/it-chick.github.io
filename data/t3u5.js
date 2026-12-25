/* Data Literacy · Unit 5 · Describing data */
ICA.addUnit({
  id:"t3u5", track:"t3", n:5, title:"Describing data", icon:"📏",
  apps:{ms:"Excel", google:"Google Sheets", libre:"LibreOffice Calc", apple:"Numbers"},
  blurb:"Look at a whole set of numbers at once. Count values into bins and see the shape, measure the spread, find where one value stands, draw boxplots, compare groups fairly, and measure how two variables move together. Every lesson has you calculate by hand and type spreadsheet formulas, and most lessons have you run a few lines of Python.",
  goals:[
    "Build frequency tables and histograms, and describe a distribution’s shape, center, spread and unusual values",
    "Calculate the range and the standard deviation by hand and in a spreadsheet, and use the 68–95–99.7 rule only where it fits",
    "Find percentiles and quartiles, draw a boxplot with the 1.5 × IQR rule, and choose a summary that suits the data",
    "Use z-scores to compare values on different scales, and compare two groups fairly",
    "Describe a scatterplot, calculate Pearson’s r, and explain when r misleads and why correlation isn’t causation"
  ],
  read:[
    {book:"ostat", where:"Chapter 2, “Descriptive Statistics”, Sections 2.2–2.7", note:"Histograms, percentiles and quartiles, box plots, center, skewness and spread, with many examples."},
    {book:"ostat", where:"Chapter 12, “Linear Regression and Correlation”, Sections 12.2 “Scatter Plots” and 12.3 “The Regression Equation”"},
    {book:"openintro", where:"Chapter 2, “Summarizing data”, Section 2.1 “Examining numerical data”", note:"A second, slightly more advanced telling, with real data sets."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Seeing a distribution ===================== */
  {id:"t3u5-l1", title:"Seeing a distribution: dot plots and frequency tables", minutes:95,
   hook:{q:"Suppose fifteen patients waited at a walk-in clinic. Their mean wait was 13 minutes. How many of them do you think waited longer than 13 minutes?", options:["About half (7 or 8)","Only 5","All of them","You can’t tell without seeing the values"], answer:3, reveal:"**You can’t tell from the mean alone.** In this lesson’s data, only 5 of the 15 waited longer than 13 minutes, and one person waited 41 minutes. The mean is one number; it hides how the values are spread out. This lesson shows you how to see every value at once: dot plots, frequency tables and histograms."},
   goals:[
     "Say what a distribution is, and draw and read a dot plot",
     "Build a frequency table by hand, with a clear rule for values on a boundary",
     "Build the same table in a spreadsheet with COUNTIFS",
     "See how the bin width changes the picture"
   ],
   learn:[
    {h:"What a distribution is", body:[
      {lead:"One number tells you about one person. A distribution shows the whole group: every value, and how often each one turns up."},
      "You need paper, a calculator and somewhere to type formulas.",
      "When you measure one thing for many cases, you get a list of numbers. The thing you measure is a [[variable]], such as the waiting time of each patient at a clinic one morning. The [[distribution]] of that variable is the pattern the numbers make: **which values occur, and how often**.",
      "The simplest picture of a distribution is a **dot plot**: a number line with one dot for each case. When a value appears twice, the second dot goes on top of the first. Here are 15 waiting times in minutes (practice data, used all through this unit): 4, 6, 7, 8, 8, 9, 10, 11, 12, 12, 14, 15, 18, 22, 41.",
      {fig:'<svg viewBox="0 0 340 130"><text x="170" y="18" text-anchor="middle">Waiting times of 15 patients</text><circle class="d-lup" cx="46.7" cy="76" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="60" cy="76" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="66.7" cy="76" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="73.3" cy="76" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="73.3" cy="68" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="80" cy="76" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="86.7" cy="76" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="93.3" cy="76" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="100" cy="76" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="100" cy="68" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="113.3" cy="76" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="120" cy="76" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="140" cy="76" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="166.7" cy="76" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="293.3" cy="76" r="3.3" stroke-width="1.5"/><path class="d-ink" d="M20 84 L320 84" stroke-width="1.5"/><path class="d-ink" d="M20 84 L20 89" stroke-width="1"/><text class="s" x="20" y="103" text-anchor="middle">0</text><path class="d-ink" d="M53.3 84 L53.3 89" stroke-width="1"/><path class="d-ink" d="M86.7 84 L86.7 89" stroke-width="1"/><text class="s" x="86.7" y="103" text-anchor="middle">10</text><path class="d-ink" d="M120 84 L120 89" stroke-width="1"/><path class="d-ink" d="M153.3 84 L153.3 89" stroke-width="1"/><text class="s" x="153.3" y="103" text-anchor="middle">20</text><path class="d-ink" d="M186.7 84 L186.7 89" stroke-width="1"/><path class="d-ink" d="M220 84 L220 89" stroke-width="1"/><text class="s" x="220" y="103" text-anchor="middle">30</text><path class="d-ink" d="M253.3 84 L253.3 89" stroke-width="1"/><path class="d-ink" d="M286.7 84 L286.7 89" stroke-width="1"/><text class="s" x="286.7" y="103" text-anchor="middle">40</text><path class="d-ink" d="M320 84 L320 89" stroke-width="1"/><text class="s" x="170" y="122" text-anchor="middle">minutes waited</text><path class="d-rose" d="M293.3 62 L293.3 44" stroke-width="1.5"/><text class="s" x="289.3" y="38" text-anchor="end">far from the rest</text></svg>', alt:"A dot plot of 15 waiting times on a line from 0 to 45 minutes. Fourteen dots cluster between 4 and 22 minutes, with small stacks at 8 and 12. One dot is alone at 41 minutes, labeled far from the rest.", cap:"A dot plot shows every value. You can already see the cluster, the spread and one value far from the rest."},
      "Even this small picture answers questions that one average can’t. Most people waited between about 5 and 20 minutes. Nobody waited less than 4. One person waited much longer than anyone else. Only 5 people waited longer than the mean of 13 minutes.",
      "Statisticians describe a distribution with four things: its **shape**, its **center** (a typical value), its **spread** (how far apart the values are) and any **unusual values**. This lesson is about seeing the distribution. The next lessons give you words and numbers for each of the four things.",
      {h:"Your turn 1"},
      "Ten people timed how long a short online quiz took them, in minutes: 6, 7, 7, 8, 8, 8, 9, 10, 11, 19. On paper, draw a number line from 5 to 20 and put one dot for each person. Then answer the three questions. Compare with the answers on the next card.",
      {ex:"a) Which time appears most often?\nb) How many people took less than 8 minutes?\nc) Which time is far from the rest?", label:"Your turn 1", mono:true}
    ]},
    {h:"Frequency tables: counting in bins", body:[
      {ex:"a) 8 minutes: it has a stack of three dots.\nb) 3 people: 6, 7 and 7.\nc) 19 minutes: the other nine are all between 6 and 11.", label:"Answers to Your turn 1", mono:true},
      "Dot plots get crowded when you have more than a few dozen values. Then you group the values. Cut the number line into equal intervals called **bins**, and count how many values fall in each one. The result is a [[frequency-table|frequency table]]: “frequency” just means “how many times”.",
      "Each bin needs a rule for values that fall exactly on a boundary. The usual rule is “from the lower number, up to **but not including** the upper number”. So a wait of exactly 10 minutes goes in “10 to under 20”, not in “0 to under 10”. With this rule, every value goes in exactly one bin.",
      {ex:"The 15 clinic waits, in bins 10 minutes wide:\n\n0 to under 10:   4 6 7 8 8 9            → 6\n10 to under 20:  10 11 12 12 14 15 18   → 7\n20 to under 30:  22                     → 1\n30 to under 40:  (none)                 → 0\n40 to under 50:  41                     → 1\n\nCheck: 6 + 7 + 1 + 0 + 1 = 15, the number of patients.", label:"Example: a frequency table", mono:true},
      "Always add up the counts at the end. If the total isn’t the number of values you started with, a value was missed or counted twice.",
      "The width of each bin is the [[bin-width|bin width]]: 10 minutes here. Every bin in one table should have the same width. Choose round boundaries (0, 10, 20…), not awkward ones like 3.7 and 11.4.",
      {h:"Your turn 2"},
      "Twenty phone calls to a help line lasted these numbers of minutes: 1, 2, 2, 3, 3, 3, 4, 4, 5, 5, 6, 7, 7, 8, 9, 11, 12, 15, 19, 26. On paper, make a frequency table with bins 5 minutes wide: 0 to under 5, 5 to under 10, and so on up to 25 to under 30. Check that your counts add up to 20. The answers are on the next card."
    ]},
    {h:"Frequency tables in a spreadsheet", body:[
      {h:"Answers to Your turn 2"},
      {table:[["Minutes","Calls"],["0 to under 5","8"],["5 to under 10","7"],["10 to under 15","2"],["15 to under 20","2"],["20 to under 25","0"],["25 to under 30","1"]]},
      "The two 5s and the 15 are on boundaries, so they go in “5 to under 10” and “15 to under 20”. If you got 10 and 5 for the first two bins, you put both 5s in the first bin. The total is 8 + 7 + 2 + 2 + 0 + 1 = 20.",
      "A spreadsheet can count bins for you with the function **COUNTIFS**. It counts the cells that pass **every** test you give it. Each test is a pair: a range of cells, then the test. For one bin you need two tests: “at least the bottom of the bin” and “less than the top”.",
      {ex:"Waits in A2:A16. Bin bottoms in C2:C6, bin tops in D2:D6.\n\nIn E2:\n=COUNTIFS($A$2:$A$16,\">=\"&C2,$A$2:$A$16,\"<\"&D2)", label:"One formula for every bin", mono:true},
      {h:"What each part of the formula does"},
      {list:[
        "`$A$2:$A$16` is the list of waits. The `$` signs lock it, so it stays the same when you copy the formula down to the other bins.",
        "`\">=\"&C2` is the first test. The `&` joins two pieces into one piece of text: the sign `>=` (“at least”) and the number in C2. With 0 in C2, the test becomes `>=0`.",
        "`\"<\"&D2` is the second test: “less than” the number in D2. With 10 in D2, it becomes `<10`.",
        "C2 and D2 have no `$` signs, so in the next row they change to C3 and D3: the next bin."
      ]},
      {tip:"If your app shows an error, check two things. The quotes must be straight (\"), not curly (“ ”); some phone keyboards change them. And in countries that write decimals with a comma, many apps want `;` between the parts instead of `,`."},
      {lab:"fl-countifcell", t:"Practice: a test built from a sign and a cell with & (Formula Lab)"},
      {lab:"fl-countifs-bins", t:"Practice: count one bin with COUNTIFS, then copy it down (Formula Lab)"},
      {h:"Your turn 3"},
      "**Where to type formulas:** any spreadsheet app (such as the free Google Sheets app), or the Formula Lab’s **Practice sheet** (link below). The Practice sheet is a blank grid: tap a cell, type a number or a formula, and tap **Enter**. To copy a formula down, select its cell, type how many rows you want in the **rows** box next to **Copy down ↓**, and tap **Copy down ↓** once. The Practice sheet runs every function in this unit.",
      "The Practice sheet starts with 12 rows and 6 columns (A to F). When a task needs more, tap **+ Row** or **+ Column** before you type. It is **one** sheet, saved on this device. When a task says “a new sheet”, tap **Clear the sheet** twice (**↩ Bring it back** undoes this). Use your browser’s Back button to return to the lesson.",
      "Now the task. Open a blank sheet. In the Practice sheet, tap **+ Row** four times first, so the grid reaches row 16. Type `Minutes` in A1 and the 15 clinic waits in A2 to A16. Type `From` in C1, `To (under)` in D1 and `Count` in E1. In C2:C6 type 0, 10, 20, 30, 40. In D2:D6 type 10, 20, 30, 40, 50.",
      "In E2 type the formula from the box above. Copy it down to E6. (In the Practice sheet, select E2, type 4 in the **rows** box, and tap **Copy down ↓**. In a phone app, copy E2, select E3:E6, and paste. To select E3:E6 in the Google Sheets app, tap E3, then drag the blue dot at its corner down to E6. In the Excel app, tap E3, then drag the round handle down to E6.) In E7 type `=SUM(E2:E6)`.",
      {lab:"practice", t:"Your turn 3: a frequency table with COUNTIFS (practice sheet)"},
      {ex:"E2:  6\nE3:  7\nE4:  1\nE5:  0\nE6:  1\nE7:  15", label:"Expected result", mono:true},
      "Keep this sheet. You use it again in Your turn 4 and in later lessons. In the Practice sheet, a later task that starts “on a new sheet” clears it. When a task asks for your clinic sheet and the waits are gone, type them in A2:A16 again."
    ]},
    {h:"From a table to a histogram", body:[
      "A [[histogram-chart|histogram]] draws a frequency table. Each bin gets a bar, and the height of the bar is the count. The bars touch, because the bins follow each other along the number line with no gaps.",
      "Here are the times 60 visitors spent at a museum exhibit (practice data), counted in bins 10 minutes wide:",
      {table:[["Minutes","Visitors","Running total"],["0 to under 10","16","16"],["10 to under 20","27","43"],["20 to under 30","11","54"],["30 to under 40","3","57"],["40 to under 50","1","58"],["50 to under 60","1","59"],["60 to under 70","1","60"]]},
      "The **running total** adds up the counts as you go down. It tells you how many visitors stayed less than the top of each bin. For example, 54 visitors stayed less than 30 minutes.",
      {fig:'<svg viewBox="0 0 340 250"><text x="170" y="16" text-anchor="middle">Time 60 visitors spent at an exhibit</text><rect class="d-lup" x="36" y="110.4" width="41.1" height="89.6" stroke-width="1.5"/><text class="s" x="56.5" y="104.4" text-anchor="middle">16</text><rect class="d-lup" x="77.1" y="48.8" width="41.2" height="151.2" stroke-width="1.5"/><text class="s" x="97.7" y="42.8" text-anchor="middle">27</text><rect class="d-lup" x="118.3" y="138.4" width="41.1" height="61.6" stroke-width="1.5"/><text class="s" x="138.8" y="132.4" text-anchor="middle">11</text><rect class="d-lup" x="159.4" y="183.2" width="41.2" height="16.8" stroke-width="1.5"/><text class="s" x="180" y="177.2" text-anchor="middle">3</text><rect class="d-lup" x="200.6" y="194.4" width="41.1" height="5.6" stroke-width="1.5"/><text class="s" x="221.2" y="188.4" text-anchor="middle">1</text><rect class="d-lup" x="241.7" y="194.4" width="41.2" height="5.6" stroke-width="1.5"/><text class="s" x="262.3" y="188.4" text-anchor="middle">1</text><rect class="d-lup" x="282.9" y="194.4" width="41.1" height="5.6" stroke-width="1.5"/><text class="s" x="303.4" y="188.4" text-anchor="middle">1</text><path class="d-ink" d="M36 200 L324 200" stroke-width="1.5"/><path class="d-ink" d="M36 200 L36 205" stroke-width="1"/><text class="s" x="36" y="219" text-anchor="middle">0</text><path class="d-ink" d="M77.1 200 L77.1 205" stroke-width="1"/><text class="s" x="77.1" y="219" text-anchor="middle">10</text><path class="d-ink" d="M118.3 200 L118.3 205" stroke-width="1"/><text class="s" x="118.3" y="219" text-anchor="middle">20</text><path class="d-ink" d="M159.4 200 L159.4 205" stroke-width="1"/><text class="s" x="159.4" y="219" text-anchor="middle">30</text><path class="d-ink" d="M200.6 200 L200.6 205" stroke-width="1"/><text class="s" x="200.6" y="219" text-anchor="middle">40</text><path class="d-ink" d="M241.7 200 L241.7 205" stroke-width="1"/><text class="s" x="241.7" y="219" text-anchor="middle">50</text><path class="d-ink" d="M282.9 200 L282.9 205" stroke-width="1"/><text class="s" x="282.9" y="219" text-anchor="middle">60</text><path class="d-ink" d="M324 200 L324 205" stroke-width="1"/><text class="s" x="324" y="219" text-anchor="middle">70</text><text class="s" x="170" y="238" text-anchor="middle">minutes (bins 10 wide)</text><path class="d-ink" d="M36 200 L36 40" stroke-width="1"/><text class="s" x="30" y="52" text-anchor="end">27</text><text class="s" x="30" y="204" text-anchor="end">0</text><text class="s" x="330" y="70" text-anchor="end">long tail</text><text class="s" x="330" y="86" text-anchor="end">to the right →</text></svg>', alt:"A histogram of 60 exhibit visit times with bins 10 minutes wide. Bar heights: 16 for 0 to 10 minutes, 27 for 10 to 20, 11 for 20 to 30, 3 for 30 to 40, then 1 each for 40 to 50, 50 to 60 and 60 to 70. The tallest bar is near the left and a long, low tail stretches to the right.", cap:"Most visits were short, with a long tail of a few long visits. This is a right-skewed distribution."},
      {warn:"A histogram isn’t a bar chart. A bar chart compares separate categories (bus, car, bicycle), so its bars can be in any order, with gaps between them. A histogram’s bars follow the number line in a fixed order."},
      "Spreadsheets can also draw a histogram straight from the list of values. But they choose their own bins. Excel, for example, starts its first bin at your smallest value, so its bars may not match your table. The Apply task shows the safe way: draw the chart from your own table.",
      {lab:"fl-countifnum", t:"Practice: count values with a comparison in COUNTIF (Formula Lab)"},
      {h:"Your turn 4"},
      "In your clinic sheet, change the bins to 5 minutes wide. In C2:C10 type 0, 5, 10, 15, 20, 25, 30, 35, 40. In D2:D10 type 5, 10, 15, 20, 25, 30, 35, 40, 45. Copy the formula in E2 down to E10 (in the Practice sheet: select E2, type 8 in the **rows** box, and tap **Copy down ↓**). This replaces the SUM in E7 with a count, so type `=SUM(E2:E10)` in E11 instead. Write down the nine counts and the total, then compare with the answers on the next card."
    ]},
    {h:"Bin width changes the picture", body:[
      {ex:"0 to under 5:    1\n5 to under 10:   5\n10 to under 15:  5\n15 to under 20:  2\n20 to under 25:  1\n25 to 40:        0, 0, 0\n40 to under 45:  1\nTotal:           15", label:"Answers to Your turn 4", mono:true},
      "With narrower bins, the table shows more detail. With 15 values, it also shows more gaps and bumps that may be chance. The same thing happens with bigger data sets. Here are the 60 museum visits with bins 5 minutes wide and 30 minutes wide:",
      {fig:'<svg viewBox="0 0 340 370"><text x="170" y="18" text-anchor="middle">Bins 5 minutes wide</text><rect class="d-gold" x="30" y="110" width="16.4" height="30" stroke-width="1.5"/><rect class="d-gold" x="46.4" y="74" width="16.5" height="66" stroke-width="1.5"/><rect class="d-gold" x="62.9" y="74" width="16.4" height="66" stroke-width="1.5"/><rect class="d-gold" x="79.3" y="44" width="16.5" height="96" stroke-width="1.5"/><rect class="d-gold" x="95.8" y="116" width="16.4" height="24" stroke-width="1.5"/><rect class="d-gold" x="112.2" y="98" width="16.5" height="42" stroke-width="1.5"/><rect class="d-gold" x="128.7" y="128" width="16.4" height="12" stroke-width="1.5"/><rect class="d-gold" x="145.1" y="134" width="16.5" height="6" stroke-width="1.5"/><rect class="d-gold" x="161.6" y="134" width="16.4" height="6" stroke-width="1.5"/><rect class="d-gold" x="210.9" y="134" width="16.4" height="6" stroke-width="1.5"/><rect class="d-gold" x="227.3" y="134" width="16.5" height="6" stroke-width="1.5"/><path class="d-ink" d="M30 140 L326 140" stroke-width="1.5"/><path class="d-ink" d="M30 140 L30 145" stroke-width="1"/><text class="s" x="30" y="159" text-anchor="middle">0</text><path class="d-ink" d="M62.9 140 L62.9 145" stroke-width="1"/><path class="d-ink" d="M95.8 140 L95.8 145" stroke-width="1"/><path class="d-ink" d="M128.7 140 L128.7 145" stroke-width="1"/><text class="s" x="128.7" y="159" text-anchor="middle">30</text><path class="d-ink" d="M161.6 140 L161.6 145" stroke-width="1"/><path class="d-ink" d="M194.4 140 L194.4 145" stroke-width="1"/><path class="d-ink" d="M227.3 140 L227.3 145" stroke-width="1"/><text class="s" x="227.3" y="159" text-anchor="middle">60</text><path class="d-ink" d="M260.2 140 L260.2 145" stroke-width="1"/><path class="d-ink" d="M293.1 140 L293.1 145" stroke-width="1"/><path class="d-ink" d="M326 140 L326 145" stroke-width="1"/><text class="s" x="326" y="159" text-anchor="middle">90</text><text x="170" y="198" text-anchor="middle">Bins 30 minutes wide</text><rect class="d-sage" x="30" y="225.5" width="98.7" height="94.5" stroke-width="1.5"/><text class="s" x="79.3" y="219.5" text-anchor="middle">54</text><rect class="d-sage" x="128.7" y="311.2" width="98.6" height="8.8" stroke-width="1.5"/><text class="s" x="178" y="305.2" text-anchor="middle">5</text><rect class="d-sage" x="227.3" y="318.2" width="98.7" height="1.8" stroke-width="1.5"/><text class="s" x="276.7" y="312.2" text-anchor="middle">1</text><path class="d-ink" d="M30 320 L326 320" stroke-width="1.5"/><path class="d-ink" d="M30 320 L30 325" stroke-width="1"/><text class="s" x="30" y="339" text-anchor="middle">0</text><path class="d-ink" d="M62.9 320 L62.9 325" stroke-width="1"/><path class="d-ink" d="M95.8 320 L95.8 325" stroke-width="1"/><path class="d-ink" d="M128.7 320 L128.7 325" stroke-width="1"/><text class="s" x="128.7" y="339" text-anchor="middle">30</text><path class="d-ink" d="M161.6 320 L161.6 325" stroke-width="1"/><path class="d-ink" d="M194.4 320 L194.4 325" stroke-width="1"/><path class="d-ink" d="M227.3 320 L227.3 325" stroke-width="1"/><text class="s" x="227.3" y="339" text-anchor="middle">60</text><path class="d-ink" d="M260.2 320 L260.2 325" stroke-width="1"/><path class="d-ink" d="M293.1 320 L293.1 325" stroke-width="1"/><path class="d-ink" d="M326 320 L326 325" stroke-width="1"/><text class="s" x="326" y="339" text-anchor="middle">90</text><text class="s" x="170" y="360" text-anchor="middle">minutes (same 60 visitors in both)</text></svg>', alt:"Two histograms of the same 60 visit times on a 0 to 90 minute axis. With bins 5 minutes wide there are many narrow bars, peaking at 15 to 20 minutes, with a gap and a few isolated bars beyond 40 minutes. With bins 30 minutes wide there are only three bars: 54, 5 and 1.", cap:"Narrow bins show detail and noise; wide bins hide the shape. Neither is “the” true picture."},
      "With 30-minute bins, almost everything falls in the first bar, and the long tail on the right disappears. With 5-minute bins you see more detail, but also some bumps that are probably just chance with only 60 people. A width in between, like 10 minutes, usually tells the clearest story.",
      {list:[
        "Try two or three bin widths before you choose. If a feature appears with every width, it’s probably real.",
        "Use round, sensible boundaries, and say which bin a boundary value goes in.",
        "Somewhere between about 5 and 20 bins is a common starting point. That’s a rule of thumb, not a standard.",
        "When you show a histogram to others, say what the bin width is."
      ]},
      {key:"A distribution is every value at once. Dot plots show each value; frequency tables and histograms group values into bins of one width. Count carefully, check the total, and try more than one bin width."}
    ]}
   ],
   try:[
    {id:"t3u5-l1-x8", after:2, type:"mcq", q:"A frequency table uses the bins “0 to under 10”, “10 to under 20”, “20 to under 30”. Which bin does a wait of exactly 20 minutes go in?", options:[
      {t:"20 to under 30", ok:true, why:"“10 to under 20” stops just before 20, so a wait of 20 minutes starts the next bin. With this rule, every value goes in only one bin."},
      {t:"10 to under 20", why:"That bin goes up to 20 but doesn’t include it. A wait of 20 minutes belongs to the next bin."},
      {t:"Both bins, so it isn’t lost", why:"You should count each value only once. If you counted this wait twice, the total would be 1 more than the number of patients."},
      {t:"Neither: leave boundary values out", why:"You have to count every value, or the total won’t match the number of cases. The boundary rule tells you where this one goes."}
    ]},
    {id:"t3u5-l1-x9", after:2, type:"number", q:"The clinic waits are in A2:A16: 4, 6, 7, 8, 8, 9, 10, 11, 12, 12, 14, 15, 18, 22, 41. A cell has the formula `=COUNTIFS($A$2:$A$16,\">=\"&C3,$A$2:$A$16,\"<\"&D3)`, with 15 in C3 and 25 in D3. What number does it show?", answer:3, tol:0, unit:"waits", hint2:"Count the waits that are at least 15 and less than 25.", why:"The tests become `>=15` and `<25`. Three waits are at least 15 but less than 25 minutes: 15, 18 and 22.", wrongs:[
      {v:2, tol:0, why:"You left out the 15. `>=` means “at least”, so a wait of 15 minutes counts too."},
      {v:4, tol:0, why:"You may have counted the 14 or the 41. Only 15, 18 and 22 are at least 15 and under 25."},
      {v:7, tol:0, why:"You’d get 7 for the bin from 10 to under 20, as in Your turn 3. The bin here is 15 to under 25."}
    ]},
    {id:"t3u5-l1-x1", after:4, type:"number", q:"Look at the museum frequency table: 16 visitors under 10 minutes, 27 from 10 to under 20, 11 from 20 to under 30, then 3, 1, 1, 1. How many of the 60 visitors stayed **less than 20 minutes**?", answer:43, tol:0, unit:"visitors", why:"Add the two bins below 20 minutes: 16 (0 to under 10) + 27 (10 to under 20) = 43. You’d also find 43 as the running total at the end of the second row. 43 ÷ 60 ≈ 72% of visitors.", wrongs:[
      {v:27, tol:0, why:"27 is only the bin from 10 to under 20. Visitors who stayed under 10 minutes also stayed less than 20, so add those 16 too."},
      {v:54, tol:0, why:"You included the bin from 20 to under 30, but those visitors stayed 20 minutes or more. Stop at the bin that ends at 20."},
      {v:16, tol:0, why:"You counted only the 16 visitors who stayed under 10 minutes. Add the next bin as well."}
    ], hint2:"Add up the counts of every bin that ends at or before 20 minutes."},
    {id:"t3u5-l1-x10", after:4, type:"match", q:"Match each picture or table to what it shows best.", pairs:[
      ["Dot plot","Every single value, for a small data set","A dot plot has one dot for each case, so you can see every value. With a lot of values, it gets crowded."],
      ["Frequency table","How many values fall in each bin, as numbers","A frequency table lists the bins and their counts, so you can check that the counts add up to the total."],
      ["Histogram","The same bin counts, drawn as touching bars","A histogram shows the counts from a frequency table as bars that follow the number line."],
      ["Bar chart","Counts for separate categories, such as bus, car and bicycle","A bar chart compares categories. Its bars have gaps between them and can be in any order."]
    ]},
    {id:"t3u5-l1-x2", after:4, type:"mcq", q:"Two charts show the same 60 visit times. One uses bins 5 minutes wide, the other bins 30 minutes wide. Which statement is right?", options:[
      {t:"Both are honest; they just show different detail.", ok:true, why:"Wide bins hide the long right tail. Narrow bins show more detail, but also more chance bumps. Neither chart is false, but they emphasize different things. That’s why you try several bin widths and report the one you use."},
      {t:"The 30-minute version is more accurate because it has fewer bars.", why:"With fewer bars, you see less detail, and the chart doesn’t get more accurate. Here, 54 of the 60 visitors end up in one bar, so you can’t see the shape."},
      {t:"The 5-minute version is always best because narrower bins mean more precision.", why:"With only 60 values, very narrow bins show random bumps that may not mean anything. More bins aren’t automatically better."},
      {t:"They can’t both be right, so one must contain an error.", why:"Both charts count the same values correctly. They only cut the number line into bins in different ways."}
    ]}
   ],
   apply:{intro:"Make a frequency table of numbers from your own life, then draw it.", tasks:[
     {t:"A frequency table of your own numbers", app:{all:[
       "Collect 15 to 30 numbers of one kind. Examples: the minutes of each bus or train trip you take for two weeks, the prices of 20 items in one category of an online store, or your daily step counts.",
       "Type them in column A of a new sheet, with a heading in A1.",
       "Choose round bin edges that cover your smallest and largest values, with 4 to 8 bins. Type the bottoms in column C and the tops in column D.",
       "Use the COUNTIFS formula from the lesson in column E, with your own range (for 20 values, `$A$2:$A$21`). Copy it down.",
       "Check: `=SUM(…)` of your counts equals the number of values you typed."
     ]}, appNote:"If a formula is rejected, check that the quotes are straight (\"), and try `;` instead of `,` between the parts. That is an app setting, not your mistake. Use a spreadsheet app for your own numbers if you can: the Practice sheet is a single sheet, and later lessons clear it. If you only have the Practice sheet, also keep your numbers in a note, so you can type them again.", write:"My variable, my bin width, my counts, and whether they add up"},
     {t:"Draw the table as a histogram (best on a computer; optional)", app:{
       ms:["In B2 to B6 (or as many rows as you have bins), type a label for each bin, such as `0 to 10`, `10 to 20`.","Select the labels, hold [[kbd:Ctrl]] ([[kbd:Cmd]] on a Mac), and select the counts. Choose **Insert → Insert Column or Bar Chart → Clustered Column**.","Right-click a bar, choose **Format Data Series**, and set **Gap Width** to 0 so the bars touch.","Excel also has a Histogram chart that bins the raw values. It starts its first bin at your smallest value, so for the clinic data with **Bin width** set to 10 you would see bars from 4 to 14, 14 to 24 and so on, with counts 11, 3, 0, 1. It’s the same data, cut into different bins."],
       google:["In B2 to B6 (or as many rows as you have bins), type a label for each bin, such as `0 to 10`, `10 to 20`.","Select the labels and the counts, then choose **Insert → Chart**. In the Chart editor, set **Chart type** to **Column chart**.","Google Sheets also has a **Histogram chart** type that makes its own bins from the raw values, so its bars may not match your table."],
       libre:["In B2 to B6 (or as many rows as you have bins), type a label for each bin, such as `0 to 10`, `10 to 20`.","Select the labels, hold [[kbd:Ctrl]], and select the counts. Choose **Insert → Chart…**, pick **Column**, and click **Finish**.","To make the bars touch, double-click a bar, open **Options**, and set the spacing to 0."],
       apple:["In B2 to B6 (or as many rows as you have bins), type a label for each bin, such as `0 to 10`, `10 to 20`.","Select the labels and the counts. Tap or click **Chart** in the toolbar and choose a 2D column chart.","If your version offers it, reduce the gap between columns in the chart’s format options."]},
       appNote:"Phone only? Sketch the histogram on paper from your table: one bar per bin, bars touching, with the bin edges written under the bars.", write:"What the chart shows: where most values are, and any values far from the rest"}
   ], proof:"A frequency table of your own numbers whose counts add up to the total, and a histogram or a paper sketch of it."},
   read:[
     {book:"ostat", where:"Chapter 2, Section 2.2 “Histograms, Frequency Polygons, and Time Series Graphs”"},
     {book:"openintro", where:"Chapter 2, Section 2.1.3 “Histograms and shape”"}
   ]
  },
  /* ===================== LESSON 2 · Describing shape ===================== */
  {id:"t3u5-l6", title:"Describing shape: skew, peaks and outliers", minutes:85,
   hook:{q:"Ten people are in a room. Nine earn 3,000 a month and one earns 63,000. The mean income is 9,000. How many of the ten earn less than the mean?", options:["None","5 (half of them)","9","All 10"], answer:2, reveal:"**Nine of the ten.** One very large value drags the mean far above what almost everyone earns. A picture of these ten incomes would show a tall pile at 3,000 and one dot far away on the right. This lesson gives you the words for shapes like that, and shows what each shape does to the mean and the median."},
   goals:[
     "Describe a distribution as symmetric, skewed right or skewed left, with one peak or two",
     "Predict from the shape whether the mean will be above or below the median, and check it",
     "Explain what two peaks usually mean",
     "Decide what to do first when you find an outlier"
   ],
   learn:[
    {h:"Words for shape", body:[
      {lead:"Most histograms you meet have one of four shapes. Each shape has a name, and each name tells you something useful."},
      {fig:'<svg viewBox="0 0 340 310"><rect class="d-lup" x="18" y="100" width="18" height="10" stroke-width="1.2"/><rect class="d-lup" x="36" y="80" width="18" height="30" stroke-width="1.2"/><rect class="d-lup" x="54" y="50" width="18" height="60" stroke-width="1.2"/><rect class="d-lup" x="72" y="20" width="18" height="90" stroke-width="1.2"/><rect class="d-lup" x="90" y="20" width="18" height="90" stroke-width="1.2"/><rect class="d-lup" x="108" y="50" width="18" height="60" stroke-width="1.2"/><rect class="d-lup" x="126" y="80" width="18" height="30" stroke-width="1.2"/><rect class="d-lup" x="144" y="100" width="18" height="10" stroke-width="1.2"/><path class="d-ink" d="M12 110 L168 110" stroke-width="1.5"/><text x="90" y="132" text-anchor="middle">Symmetric</text><rect class="d-gold" x="186" y="60" width="18" height="50" stroke-width="1.2"/><rect class="d-gold" x="204" y="20" width="18" height="90" stroke-width="1.2"/><rect class="d-gold" x="222" y="30" width="18" height="80" stroke-width="1.2"/><rect class="d-gold" x="240" y="50" width="18" height="60" stroke-width="1.2"/><rect class="d-gold" x="258" y="70" width="18" height="40" stroke-width="1.2"/><rect class="d-gold" x="276" y="90" width="18" height="20" stroke-width="1.2"/><rect class="d-gold" x="294" y="100" width="18" height="10" stroke-width="1.2"/><rect class="d-gold" x="312" y="100" width="18" height="10" stroke-width="1.2"/><path class="d-ink" d="M180 110 L336 110" stroke-width="1.5"/><text x="258" y="132" text-anchor="middle">Skewed right</text><rect class="d-sage" x="18" y="250" width="18" height="10" stroke-width="1.2"/><rect class="d-sage" x="36" y="250" width="18" height="10" stroke-width="1.2"/><rect class="d-sage" x="54" y="240" width="18" height="20" stroke-width="1.2"/><rect class="d-sage" x="72" y="220" width="18" height="40" stroke-width="1.2"/><rect class="d-sage" x="90" y="200" width="18" height="60" stroke-width="1.2"/><rect class="d-sage" x="108" y="180" width="18" height="80" stroke-width="1.2"/><rect class="d-sage" x="126" y="170" width="18" height="90" stroke-width="1.2"/><rect class="d-sage" x="144" y="210" width="18" height="50" stroke-width="1.2"/><path class="d-ink" d="M12 260 L168 260" stroke-width="1.5"/><text x="90" y="282" text-anchor="middle">Skewed left</text><rect class="d-rose" x="186" y="240" width="18" height="20" stroke-width="1.2"/><rect class="d-rose" x="204" y="190" width="18" height="70" stroke-width="1.2"/><rect class="d-rose" x="222" y="170" width="18" height="90" stroke-width="1.2"/><rect class="d-rose" x="240" y="230" width="18" height="30" stroke-width="1.2"/><rect class="d-rose" x="258" y="230" width="18" height="30" stroke-width="1.2"/><rect class="d-rose" x="276" y="180" width="18" height="80" stroke-width="1.2"/><rect class="d-rose" x="294" y="190" width="18" height="70" stroke-width="1.2"/><rect class="d-rose" x="312" y="240" width="18" height="20" stroke-width="1.2"/><path class="d-ink" d="M180 260 L336 260" stroke-width="1.5"/><text x="258" y="282" text-anchor="middle">Bimodal</text><text class="s" x="90" y="148" text-anchor="middle">mirror halves</text><text class="s" x="258" y="148" text-anchor="middle">tail to the right</text><text class="s" x="90" y="298" text-anchor="middle">tail to the left</text><text class="s" x="258" y="298" text-anchor="middle">two peaks</text></svg>', alt:"Four small histograms. Symmetric: bars rise to a peak in the middle and fall away evenly on both sides. Skewed right: the peak is on the left and a long tail stretches right. Skewed left: the peak is on the right and a long tail stretches left. Bimodal: two separate peaks with a dip between them.", cap:"The four shapes you’ll describe most often. Skew is named after the side with the long tail."},
      {list:[
        "**Symmetric**: the left and right halves are roughly mirror images. Measurement errors from a good instrument are often like this.",
        "**Skewed right**: most values are low, and a long **tail** of fewer, larger values stretches to the right. This is very common for things that can’t go below zero but can be very large: incomes, house prices, waiting times, file sizes.",
        "**Skewed left**: most values are high, and a long tail stretches to the left. Scores on an easy quiz are like this: most people score near the top, and a few score low.",
        "**Two peaks** ([[bimodal]]): two separate humps with a dip between them. A shape with one hump is called **unimodal**."
      ]}
    ]},
    {h:"Skew is named after the tail", body:[
      "The general word for a lack of symmetry is [[skewness]]. The name of the skew is the side the **tail** points to, not the side with the peak. A right-skewed distribution has its peak on the left. This confuses many people, so say “long tail to the right” if it helps.",
      "Left skew is less common, but you will meet it. Another example is the age people die at, in a country where most people live long lives. Most die old, and a few die young, so the long tail points toward low ages: skewed left.",
      {h:"Your turn 1"},
      "Here are three small data sets. For each one, find the mean and the median with a calculator, and look at the values to name the shape. Write down your answers, then compare with the answers on the next card.",
      {ex:"a) 11 values:  4 5 6 6 7 7 7 8 8 9 10\nb) 20 call lengths, in minutes (from Lesson 1):\n   1 2 2 3 3 3 4 4 5 5 6 7 7 8 9 11 12 15 19 26\nc) 11 quiz scores out of 10:  3 6 8 8 9 9 9 10 10 10 10", label:"Your turn 1", mono:true}
    ]},
    {h:"Shape pulls the mean, not the median", body:[
      {h:"Answers to Your turn 1"},
      {table:[["Data set","Mean","Median","Shape"],["a)","77 ÷ 11 = 7","7 (the 6th value)","Symmetric"],["b) calls","152 ÷ 20 = 7.6","(5 + 6) ÷ 2 = 5.5","Skewed right"],["c) quiz","92 ÷ 11 ≈ 8.4","9 (the 6th value)","Skewed left"]]},
      "Unit 1’s lesson “Mean, median and mode” showed that one big value pulls the mean toward it, while the median hardly moves. Shape tells you which way the pull goes. The median only depends on the **order** of the values. The mean uses their **sizes**, so a long tail drags it out toward the tail.",
      {table:[["Shape","Usual pattern","In Your turn 1"],["Symmetric","mean ≈ median","7 and 7"],["Skewed right","mean > median","7.6 and 5.5"],["Skewed left","mean < median","8.4 and 9"]]},
      "This explains the warm-up: the incomes were strongly skewed right, so the mean (9,000) was far above the median (3,000). It is also why reports of “average” income or house prices usually give the median.",
      {warn:"“Mean above median means right skew” is a usual pattern, not a law. It can fail, especially with whole-number counts. Use the gap between the mean and the median as a clue, and confirm with a picture."}
    ]},
    {h:"See the pull in a spreadsheet", body:[
      {lab:"fl-average", t:"Practice: AVERAGE in the Formula Lab"},
      {h:"Your turn 2"},
      "On a new sheet (a spreadsheet app, or the Practice sheet: clear it, then tap **+ Row** nine times so it reaches row 21), type `Minutes` in A1 and the 20 call lengths in A2 to A21. In C1 type `=AVERAGE(A2:A21)` and in C2 type `=MEDIAN(A2:A21)`.",
      {lab:"practice", t:"Your turn 2: mean and median of the call lengths (practice sheet)"},
      {ex:"C1:  7.6\nC2:  5.5", label:"Expected result", mono:true},
      "Now change the 26 in A21 to 260, as if someone had typed an extra 0. The mean jumps to 19.3. The median stays at 5.5. One wrong value made the mean useless, but the median didn’t notice. Change it back to 26."
    ]},
    {h:"Two peaks usually mean two groups", body:[
      "A histogram with two clear peaks usually means two different groups are mixed together in the data. A café that plots the arrival time of every customer may see a breakfast rush and a lunch rush. A swim class for parents and young children has heights in two clusters: children near 130 cm and adults near 170 cm.",
      "With two groups, one average describes nobody. The mean often falls in the empty gap between the peaks. The better summary is to describe each group on its own.",
      {tip:"Mixing groups doesn’t always give two peaks. Adult heights, with men and women together, usually show just one wide peak, because the two groups overlap so much. Two peaks appear only when the groups are far apart compared with the spread inside each group."},
      {h:"Your turn 3"},
      "This time you use Python. Tap **Try in Python Lab**. The program opens in the Python Lab’s Scratchpad. Tap ▶ **Run**, and the result appears under **Output**. Then use your browser’s Back button, or the lab’s link back to the lesson.",
      "`quiz = [3, 6, …]` stores a list of numbers under the name `quiz`, and `print(…)` shows a result under **Output**. `import statistics` loads Python’s statistics tools, so `statistics.mean()` and `statistics.median()` work. `kids + adults` joins the two lists into one.",
      {code:['import statistics','quiz = [3, 6, 8, 8, 9, 9, 9, 10, 10, 10, 10]','print(statistics.mean(quiz))','print(statistics.median(quiz))','kids = [126, 128, 130, 131, 133]','adults = [165, 168, 170, 172, 175]','everyone = kids + adults','print(everyone)','print(statistics.mean(everyone))','print(statistics.median(everyone))'].join("\n"), lang:"py", label:"shape.py", pylab:"pl-hello"},
      {ex:"8.363636363636363\n9\n[126, 128, 130, 131, 133, 165, 168, 170, 172, 175]\n149.8\n149.0", label:"Output", mono:true},
      "The first two lines are the quiz from Your turn 1. The last two are the swim class: a mean of 149.8 cm and a median of 149 cm. Nobody in the class is close to 149 cm. Now type one more line yourself at the end: `print(statistics.mean(kids))`. Run it again. The new last line should be `129.6`: a useful center for the children."
    ]},
    {h:"Outliers: look before you act", body:[
      "An [[outlier]] is a value far from the rest of the distribution, like the 41-minute wait at our practice clinic. Lesson 6 gives a standard rule for flagging one. For now, think about what to do when you find one. An outlier can be:",
      {list:[
        "**A mistake**: a typing error (410 instead of 41), a mix-up of units (seconds recorded as minutes), or a test entry. Fix it if you can confirm the right value. If you can’t, remove it and say so.",
        "**From a different group**: for example, a patient who was waiting for a different service. It may belong in a separate summary.",
        "**Real and important**: the person who really did wait 41 minutes may be exactly what the clinic needs to know about."
      ]},
      "Never delete an outlier without saying so, just because it spoils a neat result. Report what you found, what you did, and, if it matters, the results with and without it. Summaries that hardly react to outliers, like the median, help.",
      {key:"Describe a distribution in one sentence with four parts: shape, center, spread and unusual values. For example: “The call lengths were skewed right, with a median of 5.5 minutes; most calls lasted under 10 minutes, and one lasted 26 minutes.”"}
    ]}
   ],
   try:[
    {id:"t3u5-l1-x3", after:3, type:"sort", q:"Which shape would you expect for each variable?", buckets:["Skewed right","Roughly symmetric","Skewed left"], items:[
      {t:"Monthly incomes of everyone in a city", b:0, why:"Nobody earns less than zero, but a few people have very large incomes. They make a long tail on the right."},
      {t:"How long phone calls to a help line last", b:0, why:"Most calls are short, but a few go on for a very long time. Data about how long things last are typically skewed right."},
      {t:"Small measurement errors when many people weigh the same 1 kg bag on good scales", b:1, why:"On a good scale, random errors tend to be too high as often as too low, so the shape is roughly symmetric."},
      {t:"Scores on a very easy quiz, out of 10", b:2, why:"Most people score near the top and a few score low, so there’s a long tail on the left. Nobody can get more than 10, so there’s no tail on the right."},
      {t:"The number of years people live, in a country where most people reach old age", b:2, why:"Most people live to old age, but some die young. Those low ages make a long tail on the left."}
    ]},
    {id:"t3u5-l1-x4", after:3, type:"mcq", q:"Fatima’s histogram of house prices in a town has its peak near the left and a long tail stretching to the right. Which is most likely?", options:[
      {t:"The mean price is higher than the median price.", ok:true, why:"The tail is on the right, so this distribution is right-skewed. The few very expensive houses pull the mean up, while the median stays near the typical house."},
      {t:"The median is higher than the mean.", why:"You’d usually see that with left skew. Here the tail is on the right, so it pulls the mean up, not down."},
      {t:"The mean and median must be exactly equal.", why:"The mean and median are equal or close when a distribution is symmetric. A long tail on one side usually separates them."},
      {t:"The distribution is skewed left, because the peak is on the left.", why:"Skew is named after the tail, not the peak. If the peak is on the left and the tail goes to the right, the distribution is skewed right."}
    ]},
    {id:"t3u5-l6-x1", after:3, type:"number", q:"Nine people’s weekly hours of volunteering are 2, 3, 3, 4, 5, 5, 5, 6, 30. What is the **mean**? (The median is 5.)", answer:7, tol:0.01, unit:"hours", hint2:"Add all nine values, then divide by 9.", why:"The total is 63, and 63 ÷ 9 = 7. The mean (7) is above the median (5) because the 30 makes a long tail on the right. Eight of the nine people gave less time than the mean.", wrongs:[
      {v:5, tol:0.01, why:"5 is the median, the middle value. For the mean, add all the values and divide by 9."},
      {v:4.125, tol:0.03, why:"You left out the 30, because 33 ÷ 8 = 4.125. Include all nine values: 63 ÷ 9 = 7."},
      {v:6.3, tol:0.01, why:"You divided 63 by 10. There are 9 values, so divide by 9."}
    ]},
    {id:"t3u5-l1-x7", after:4, type:"explain", q:"A café plots the arrival time of every customer over a day, and the histogram has two clear peaks. Explain what that shape probably means, and why a single average arrival time would mislead.", model:"Two peaks, a bimodal shape, usually mean two groups are mixed together: here probably a breakfast rush and a lunch rush. The mean arrival time would fall in the quiet gap between the peaks, a time when hardly anyone arrives, so it describes no real customer. It’s better to describe each peak separately, or split the data by group, and to show the histogram so the two rushes are visible.", points:["Names the shape as bimodal (two peaks)", "Says it suggests two groups mixed together", "Explains that the average falls between the peaks, where few values are", "Suggests describing the groups separately or showing the picture"]},
    {id:"t3u5-l1-x6", after:5, type:"mcq", q:"Kenji is analyzing the times volunteers took to sort a box of donations. One entry says 410 minutes; every other entry is between 15 and 60. What should he do first?", options:[
      {t:"Check where the value came from before deciding.", ok:true, why:"The 410 could be a typing error for 41, or a real case that needs explaining. If the original record says 41, Kenji should fix it and note the change. If 410 is real, he should keep it and report it."},
      {t:"Delete it, because outliers always distort the analysis.", why:"Kenji could throw away a real and important case if he doesn’t check first. And if he deletes it without saying so, nobody knows what he did."},
      {t:"Keep it and report only the mean, so every value counts.", why:"If 410 is a typo, the mean would be badly wrong. When there may be an outlier, the median is the safer summary."},
      {t:"Replace it with the mean of the other values.", why:"Kenji would be inventing a value, and that hides the problem. He should only change the number if the source confirms the right one."}
    ]}
   ],
   apply:{intro:"Describe the shape of your own numbers from Lesson 1.", tasks:[
     {t:"Shape, mean and median of your own data", app:{all:[
       "Open the sheet with your own numbers from Lesson 1 (or collect 15 to 30 new ones).",
       "In two empty cells, type `=AVERAGE(…)` and `=MEDIAN(…)` with your range, for example `=AVERAGE(A2:A21)`.",
       "Look at your frequency table or histogram. Name the shape: symmetric, skewed right, skewed left, or two peaks.",
       "Check that the mean and median fit the shape: mean above the median for right skew, below it for left skew, close for symmetric."
     ]}, write:"Shape… Mean… Median… Do they fit the usual pattern?"},
     {t:"One sentence with four parts", how:[
       "Write one sentence about your data with its shape, a typical value (the median), the range where most values are, and any unusual values.",
       "If you have an unusual value, write what it might be: a mistake, a different group, or real and important. Say how you could check."
     ], write:"My sentence… What my unusual value might be…"}
   ], proof:"The mean, median and shape of your own data, and a one-sentence description with shape, center, spread and unusual values."},
   read:[
     {book:"ostat", where:"Chapter 2, Section 2.6 “Skewness and the Mean, Median, and Mode”"},
     {book:"openintro", where:"Chapter 2, Section 2.1.3 “Histograms and shape”"}
   ]
  },
  /* ===================== LESSON 3 · Spread ===================== */
  {id:"t3u5-l2", title:"Spread: the range and the standard deviation", minutes:90,
   hook:{q:"Two classes both have a mean test score of 70. In class A every score is between 68 and 72. In class B the scores go from 40 to 100. You meet one student from each class. Whose score can you guess better?", options:["The student from class A","The student from class B","Both equally well, because the means are the same","Neither, because a mean tells you nothing"], answer:0, reveal:"**The student from class A.** Their score is almost certainly within 2 points of 70. In class B, a guess of 70 could be off by 30 points. The mean is the same, but the **spread** is very different. This lesson measures spread in two ways: the quick range, and the standard deviation, which most reports use."},
   goals:[
     "Calculate the range, and explain why it depends on just two values",
     "Calculate a standard deviation by hand, step by step",
     "Calculate it in a spreadsheet and in Python, and choose between the sample and population versions",
     "Predict what adding or multiplying does to the standard deviation"
   ],
   learn:[
    {h:"Same center, different spread", body:[
      {lead:"A center says where the values are. A spread says how far apart they are. You need both."},
      "You need a calculator with a square root key.",
      "Here are two tiny data sets with the same mean, 5. Set A is 1, 5, 9. Set B is 4, 5, 6. The red lines show how far each value is from the mean.",
      {fig:'<svg viewBox="0 0 340 250"><text x="30" y="24">A: 1, 5, 9   mean 5</text><path class="d-soft" d="M170 34 L170 76" stroke-width="1.5" stroke-dasharray="4 3"/><path class="d-rose" d="M170 56 L58 56" stroke-width="2"/><text class="s" x="114" y="50" text-anchor="middle">−4</text><circle class="d-lup" cx="58" cy="70" r="6" stroke-width="1.5"/><circle class="d-lup" cx="170" cy="70" r="6" stroke-width="1.5"/><path class="d-rose" d="M170 56 L282 56" stroke-width="2"/><text class="s" x="226" y="50" text-anchor="middle">+4</text><circle class="d-lup" cx="282" cy="70" r="6" stroke-width="1.5"/><path class="d-ink" d="M30 80 L310 80" stroke-width="1.5"/><path class="d-ink" d="M30 80 L30 85" stroke-width="1"/><text class="s" x="30" y="99" text-anchor="middle">0</text><path class="d-ink" d="M58 80 L58 85" stroke-width="1"/><path class="d-ink" d="M86 80 L86 85" stroke-width="1"/><text class="s" x="86" y="99" text-anchor="middle">2</text><path class="d-ink" d="M114 80 L114 85" stroke-width="1"/><path class="d-ink" d="M142 80 L142 85" stroke-width="1"/><text class="s" x="142" y="99" text-anchor="middle">4</text><path class="d-ink" d="M170 80 L170 85" stroke-width="1"/><path class="d-ink" d="M198 80 L198 85" stroke-width="1"/><text class="s" x="198" y="99" text-anchor="middle">6</text><path class="d-ink" d="M226 80 L226 85" stroke-width="1"/><path class="d-ink" d="M254 80 L254 85" stroke-width="1"/><text class="s" x="254" y="99" text-anchor="middle">8</text><path class="d-ink" d="M282 80 L282 85" stroke-width="1"/><path class="d-ink" d="M310 80 L310 85" stroke-width="1"/><text class="s" x="310" y="99" text-anchor="middle">10</text><text x="330" y="24" text-anchor="end">SD = 4</text><text x="30" y="154">B: 4, 5, 6   mean 5</text><path class="d-soft" d="M170 164 L170 206" stroke-width="1.5" stroke-dasharray="4 3"/><path class="d-rose" d="M170 186 L142 186" stroke-width="2"/><text class="s" x="156" y="180" text-anchor="middle">−1</text><circle class="d-lup" cx="142" cy="200" r="6" stroke-width="1.5"/><circle class="d-lup" cx="170" cy="200" r="6" stroke-width="1.5"/><path class="d-rose" d="M170 186 L198 186" stroke-width="2"/><text class="s" x="184" y="180" text-anchor="middle">+1</text><circle class="d-lup" cx="198" cy="200" r="6" stroke-width="1.5"/><path class="d-ink" d="M30 210 L310 210" stroke-width="1.5"/><path class="d-ink" d="M30 210 L30 215" stroke-width="1"/><text class="s" x="30" y="229" text-anchor="middle">0</text><path class="d-ink" d="M58 210 L58 215" stroke-width="1"/><path class="d-ink" d="M86 210 L86 215" stroke-width="1"/><text class="s" x="86" y="229" text-anchor="middle">2</text><path class="d-ink" d="M114 210 L114 215" stroke-width="1"/><path class="d-ink" d="M142 210 L142 215" stroke-width="1"/><text class="s" x="142" y="229" text-anchor="middle">4</text><path class="d-ink" d="M170 210 L170 215" stroke-width="1"/><path class="d-ink" d="M198 210 L198 215" stroke-width="1"/><text class="s" x="198" y="229" text-anchor="middle">6</text><path class="d-ink" d="M226 210 L226 215" stroke-width="1"/><path class="d-ink" d="M254 210 L254 215" stroke-width="1"/><text class="s" x="254" y="229" text-anchor="middle">8</text><path class="d-ink" d="M282 210 L282 215" stroke-width="1"/><path class="d-ink" d="M310 210 L310 215" stroke-width="1"/><text class="s" x="310" y="229" text-anchor="middle">10</text><text x="330" y="154" text-anchor="end">SD = 1</text></svg>', alt:"Two dot plots on a 0 to 10 scale with a dashed line at the mean of 5. Set A has dots at 1, 5 and 9, with red lines showing deviations of minus 4 and plus 4; its SD is 4. Set B has dots at 4, 5 and 6, with deviations of minus 1 and plus 1; its SD is 1.", cap:"Same mean, different spread. The SD summarizes the lengths of the red deviation lines."},
      "The simplest measure of spread is the [[range-stat|range]]: the largest value minus the smallest. Set A has range 9 − 1 = 8. Set B has range 6 − 4 = 2. For our practice clinic’s 15 waits from Lesson 1, the range is 41 − 4 = **37** minutes.",
      "The range is easy to explain, but it depends on just two values: the two most extreme ones. Remove the 41-minute wait, and the clinic range falls from 37 to 18, less than half. The range also tends to grow when you collect more data, because you have more chances to meet an extreme value. So report it together with another measure, not on its own.",
      {lab:"fl-minmax", t:"Practice: the range with MAX and MIN (Formula Lab)"}
    ]},
    {h:"The standard deviation, step by step", body:[
      "The [[standard-deviation|standard deviation]] (SD) uses every value. It answers: how far are the values from the mean, typically? It takes five steps. Each value’s distance from the mean, with its sign, is called its **deviation**.",
      {ol:[
        "Find the mean.",
        "Find each value’s deviation: the value minus the mean.",
        "Square each deviation (multiply it by itself).",
        "Add the squares, and divide by n − 1. Here **n** means the number of values. The result is called the [[variance-stat|variance]].",
        "Take the square root of the variance. That is the SD."
      ]},
      {ex:"Set A: 1, 5, 9\n1. Mean:        15 ÷ 3 = 5\n2. Deviations:  1 − 5 = −4,  5 − 5 = 0,  9 − 5 = +4\n3. Squares:     16, 0, 16\n4. Add:         32.  Divide by n − 1 = 2:  16  (the variance)\n5. Square root: √16 = 4  (the SD)\n\nSet B: 4, 5, 6\nDeviations −1, 0, +1  →  squares 1, 0, 1  →  sum 2\n2 ÷ 2 = 1  →  √1 = 1  (the SD)", label:"Example: two SDs by hand", mono:true},
      "Set A’s outer values are 4 away from the mean, and its SD is 4. Set B’s outer values are 1 away, and its SD is 1. Real data are messier, but the SD is always a kind of typical distance from the mean, in the same units as the data.",
      {h:"Your turn 1"},
      "Find the SD of 3, 5, 6, 10 by hand, with your calculator for the last step. Follow the five steps and write each one down. Give two decimal places. Then compare with the answer on the next card."
    ]},
    {h:"Why square, and why n − 1?", body:[
      {ex:"1. Mean:        24 ÷ 4 = 6\n2. Deviations:  −3, −1, 0, +4\n3. Squares:     9, 1, 0, 16\n4. Add:         26.  Divide by n − 1 = 3:  8.67\n5. Square root: √8.67 ≈ 2.94", label:"Answer to Your turn 1", mono:true},
      "If you got 2.55, you divided by 4 instead of 3. If you got 0, you added the deviations without squaring them: −3 − 1 + 0 + 4 = 0. The deviations always add up to zero, which is why step 3 squares them first.",
      "Squaring does two jobs. It makes every deviation positive, so they can’t cancel out. And it gives big deviations extra weight, so one value far from the mean raises the SD a lot. The square root at the end brings the answer back to the original units: the clinic SD, which you calculate in Your turn 2, is in **minutes**, not “minutes squared”.",
      "Why n − 1 and not n? Usually your data are a **sample**: some of the people or things you are interested in, not all of them. A sample’s values tend to be a little closer to the sample’s own mean than to the true mean of the whole group. Dividing by n − 1 instead of n corrects for that. This is the **sample SD**, and it is the one to use in most cases.",
      "If your data include **every** member of the group you want to describe, such as all 12 people on a team, use the **population SD**, which divides by n. For large data sets the two are almost the same.",
      {table:[["You want","Excel, Google Sheets, LibreOffice","Python (after `import statistics`)"],["Sample SD (n − 1)","`=STDEV.S(A2:A16)`","`statistics.stdev(list)`"],["Population SD (n)","`=STDEV.P(A2:A16)`","`statistics.pstdev(list)`"]]},
      "The older function `STDEV` gives the same result as `STDEV.S`, and Apple Numbers uses `STDEV` and `STDEVP`.",
      {h:"Your turn 2"},
      "Open your clinic sheet from Lesson 1 (waits in A2:A16). If the waits are gone, type them in A2:A16 again: 4, 6, 7, 8, 8, 9, 10, 11, 12, 12, 14, 15, 18, 22, 41. (In the Practice sheet, tap **+ Row** first until you can see row 16.) In three empty cells, type:",
      {ex:"=MAX(A2:A16)-MIN(A2:A16)\n=STDEV.S(A2:A16)\n=STDEV.P(A2:A16)", label:"Type these", mono:true},
      {lab:"practice", t:"Your turn 2: the range and two SDs (practice sheet)"},
      {ex:"37\n9.0306…\n8.7244…", label:"Expected result", mono:true},
      "The sample SD is 9.03 minutes and the population SD 8.72. Next, type `=STDEV.S(A2:A15)`, which leaves out the 41 in A16. It shows 4.88…: one long wait nearly doubled the SD."
    ]},
    {h:"What changes the SD, and what doesn’t", body:[
      "Learn these facts about the SD:",
      {list:[
        "The SD is **0** only if every value is the same. It can never be negative.",
        "**Adding** the same amount to every value (everyone gets 10 bonus points) moves the mean, but doesn’t change the SD. The values are just as far apart as before.",
        "**Multiplying** every value by the same number multiplies the SD by that number. Changing minutes to seconds multiplies the SD by 60.",
        "One extreme value can make the SD much bigger, because its deviation is squared."
      ]},
      {h:"Your turn 3"},
      "Here is a short Python program. List `b` is list `a` with 10 added to every value. List `c` is list `a` with every value multiplied by 10. Before you run it, write down what you think the three SDs will be. Then tap **Try in Python Lab** and ▶ **Run**. Compare with the output at the start of the next card.",
      {code:['import statistics','a = [3, 5, 6, 10]','b = [13, 15, 16, 20]','c = [30, 50, 60, 100]','print(statistics.stdev(a))','print(statistics.stdev(b))','print(statistics.stdev(c))'].join("\n"), lang:"py", label:"spread.py", pylab:"pl-hello"}
    ]},
    {h:"Reading a standard deviation", body:[
      {h:"Output of Your turn 3"},
      {ex:"2.943920288775949\n2.943920288775949\n29.43920288775949", label:"Output", mono:true},
      "The first line matches your hand calculation in Your turn 1: 2.94. Adding 10 didn’t change it. Multiplying by 10 made it 10 times bigger. Now type one more line at the end yourself: `print(statistics.pstdev(a))`. Run it. The new last line is `2.5495097567963922`, the population SD that divides by 4.",
      "Some common misreadings of the SD:",
      {list:[
        "**“The SD is the average distance from the mean.”** Close, but not exactly. It is the square root of the average **squared** distance (with n − 1), so big distances count extra. For set A, the average distance is (4 + 0 + 4) ÷ 3 ≈ 2.7, but the SD is 4.",
        "**“A large SD means bad data.”** No. Spread is often the most interesting finding: which patients wait longest, and why?",
        "**“Mean ± SD covers most of the data.”** Only for some shapes. Lesson 4 shows when this works, and what goes wrong for skewed data."
      ]},
      {key:"The range is quick but depends on two values. The SD is a typical distance from the mean, in the data’s own units. Use the sample SD (n − 1, STDEV.S) unless you have every member of the group."}
    ]}
   ],
   try:[
    {id:"t3u5-l2-x1", after:0, type:"number", q:"Daily rainfall (mm) at a weather station over a week: 0, 0, 2, 5, 0, 31, 4. What is the **range**?", answer:31, tol:0, unit:"mm", why:"The range is the largest value minus the smallest: 31 − 0 = 31 mm. One very wet day decides the whole range here.", wrongs:[
      {v:42, tol:0, why:"You added up all the rain for the week. For the range, take the largest value minus the smallest."},
      {v:6, tol:0.01, why:"6 is the mean (42 ÷ 7). The range tells you how far it is from the smallest to the largest value."},
      {v:2, tol:0, why:"You found the median, the middle of 0, 0, 0, 2, 4, 5, 31. The range is 31 − 0."}
    ], hint2:"Find the largest and smallest values and subtract."},
    {id:"t3u5-l2-x2", after:2, type:"number", q:"Calculate the **sample** standard deviation of 2, 4, 6, 8, 10. (Give two decimal places.)", answer:3.16, tol:0.01, unit:"", why:"The mean is 30 ÷ 5 = 6, so the deviations are −4, −2, 0, 2, 4. Their squares are 16, 4, 0, 4, 16, and they add up to 40. Divide by n − 1 = 4 to get the variance, 10. The square root is √10 ≈ 3.16.", wrongs:[
      {v:2.83, tol:0.01, why:"You divided 40 by n = 5 and got √8 ≈ 2.83, which is the population SD. For the sample SD, divide by n − 1 = 4."},
      {v:10, tol:0.01, why:"10 is the variance. Take the square root to get back to the original units."},
      {v:2.4, tol:0.01, why:"You found the average distance from the mean without squaring: 4 + 2 + 0 + 2 + 4 = 12, and 12 ÷ 5 = 2.4. For the SD, square the deviations first."},
      {v:6, tol:0.01, why:"6 is the mean. The SD tells you how far the values are from it."}
    ], hint2:"Mean, deviations, square them, add, ÷ (n − 1), square root."},
    {id:"t3u5-l2-x9", after:2, type:"mcq", q:"Ana records the ages of all 9 people who work in her small store. She wants to describe these 9 people, and nobody else. Which SD should she use?", options:[
      {t:"The population SD (STDEV.P), because she has every member of the group", ok:true, why:"Ana has data for the whole group that she wants to describe, so there’s nothing to correct for. She divides by n."},
      {t:"The sample SD (STDEV.S), because 9 people is too small a group for the other one", why:"What matters is whether Ana has the whole group, not how many values there are. Here she has all 9 people."},
      {t:"Either: they always give the same answer", why:"The two SDs are different, most of all for small data sets. With 9 values, the sample SD is about 6% bigger."},
      {t:"Neither: an SD needs at least 30 values", why:"You can calculate an SD for any 2 or more values, and the population SD even for 1."}
    ]},
    {id:"t3u5-l2-x4", after:4, type:"mcq", q:"A teacher adds 5 bonus points to every student’s test score. What happens to the mean and the standard deviation?", options:[
      {t:"The mean goes up by 5; the SD stays the same.", ok:true, why:"Every score moves up by 5, so the mean does too. The distances between the scores and the mean stay the same, so the SD doesn’t change."},
      {t:"Both go up by 5.", why:"The SD measures distances from the mean. When all the scores move together, those distances don’t change."},
      {t:"The mean stays the same; the SD goes up.", why:"If every score goes up by 5, the average has to go up by 5 too. The distances between the scores stay the same."},
      {t:"The SD goes up by a factor of 5.", why:"The SD would be 5 times as big if every score were multiplied by 5. Adding the same number to every score doesn’t change the spread."}
    ]},
    {id:"t3u5-l2-x8", after:4, type:"number", q:"The heights of a group of plants have an SD of 0.07 meters. What is the SD in **centimeters**? (1 meter = 100 centimeters.)", answer:7, tol:0.001, unit:"cm", hint2:"Changing meters to centimeters multiplies every value by 100.", why:"To change meters to centimeters, you multiply every height by 100. All the distances from the mean are multiplied by 100 too, and so is the SD: 0.07 × 100 = 7 cm.", wrongs:[
      {v:0.07, tol:0.0001, why:"When you change the units, you multiply every value by 100, so the SD changes too."},
      {v:100.07, tol:0.001, why:"You added 100 to the SD, but you need to multiply it by 100."},
      {v:700, tol:0.01, why:"0.07 × 100 is 7, not 700. Check where the decimal point goes."}
    ]}
   ],
   apply:{intro:"Measure the spread of your own numbers.", tasks:[
     {t:"Range and SD of your own data", app:{all:[
       "Open the sheet with your own numbers from Lesson 1.",
       "In three empty cells, type `=MAX(…)-MIN(…)`, `=STDEV.S(…)` and `=AVERAGE(…)` with your range.",
       "Copy your values, without the largest one, into an empty column. Type the three formulas again for that column, and see how much the range and the SD change."
     ]}, appNote:"Apple Numbers: use `STDEV` instead of `STDEV.S`.", write:"Range… SD… Mean… What happened without the largest value…"},
     {t:"SD by hand, checked by code", how:[
       "Choose any four or five of your values. Find their SD by hand, with the five steps.",
       "Check your answer in the Python Lab: change the list `a` in spread.py to your values and run it."
     ], write:"My values… My SD by hand… Python’s answer…"}
   ], proof:"The range and SD of your own data, with and without the largest value, and one SD worked by hand and checked in Python."},
   read:[
     {book:"ostat", where:"Chapter 2, Section 2.7 “Measures of the Spread of the Data”"},
     {book:"openintro", where:"Chapter 2, Section 2.1.4 “Variance and standard deviation”"}
   ]
  },
  /* ===================== LESSON 4 · The normal curve ===================== */
  {id:"t3u5-l7", title:"The normal curve and the 68–95–99.7 rule", minutes:95,
   hook:{q:"Exam scores in a big class have a mean of 65 and an SD of 10, and the histogram is a smooth, symmetric hill. Roughly what share of students scored between 55 and 75?", options:["About a third","About two thirds","About 95%","All of them"], answer:1, reveal:"**About two thirds (68%).** 55 and 75 are one SD below and above the mean. For data shaped like a symmetric hill, about 68% of values are within one SD of the mean. This lesson shows the rule behind that, how to use it, and how to check whether your data are the right shape for it."},
   goals:[
     "Say what the normal distribution is and what two numbers describe it",
     "Use the 68–95–99.7 rule to find intervals and shares",
     "Check the rule against real data in a spreadsheet",
     "Recognize data where the rule gives nonsense"
   ],
   learn:[
    {h:"A bell-shaped model", body:[
      {lead:"One symmetric, single-peaked shape is so useful that it has its own name: the normal distribution, or the “bell curve”."},
      "The [[normal-distribution|normal distribution]] is a mathematical model: a smooth, symmetric curve with one peak in the middle. Two numbers describe it completely: its **mean** (where the center is) and its **standard deviation** (how wide the bell is). You calculated SDs in the last lesson.",
      "Real data are never perfectly normal, but many measurements come close: heights of adults of one sex, errors in careful measurements, scores on many large tests. For data that are roughly normal, the **68–95–99.7 rule** gives a quick feel for the spread:",
      {list:[
        "about **68%** of values are within 1 SD of the mean",
        "about **95%** are within 2 SDs",
        "about **99.7%** are within 3 SDs"
      ]},
      {fig:'<svg viewBox="0 0 340 290"><text x="170" y="18" text-anchor="middle">A normal curve: mean 65, SD 10</text><path class="d-softf" d="M86.0 170.0 L86.0 153.1 L86.4 152.7 L86.8 152.4 L87.3 152.0 L87.7 151.7 L88.1 151.3 L88.5 151.0 L88.9 150.6 L89.4 150.2 L89.8 149.8 L90.2 149.4 L90.6 149.0 L91.0 148.6 L91.5 148.2 L91.9 147.8 L92.3 147.4 L92.7 147.0 L93.1 146.6 L93.6 146.1 L94.0 145.7 L94.4 145.3 L94.8 144.8 L95.2 144.4 L95.7 143.9 L96.1 143.4 L96.5 143.0 L96.9 142.5 L97.3 142.0 L97.8 141.5 L98.2 141.0 L98.6 140.5 L99.0 140.0 L99.4 139.5 L99.9 139.0 L100.3 138.5 L100.7 138.0 L101.1 137.4 L101.5 136.9 L102.0 136.3 L102.4 135.8 L102.8 135.2 L103.2 134.7 L103.6 134.1 L104.1 133.6 L104.5 133.0 L104.9 132.4 L105.3 131.8 L105.7 131.2 L106.2 130.6 L106.6 130.0 L107.0 129.4 L107.4 128.8 L107.8 128.2 L108.3 127.6 L108.7 126.9 L109.1 126.3 L109.5 125.7 L109.9 125.0 L110.4 124.4 L110.8 123.7 L111.2 123.1 L111.6 122.4 L112.0 121.8 L112.5 121.1 L112.9 120.4 L113.3 119.7 L113.7 119.1 L114.1 118.4 L114.6 117.7 L115.0 117.0 L115.4 116.3 L115.8 115.6 L116.2 114.9 L116.7 114.2 L117.1 113.5 L117.5 112.8 L117.9 112.1 L118.3 111.3 L118.8 110.6 L119.2 109.9 L119.6 109.2 L120.0 108.4 L120.4 107.7 L120.9 107.0 L121.3 106.2 L121.7 105.5 L122.1 104.7 L122.5 104.0 L123.0 103.2 L123.4 102.5 L123.8 101.7 L124.2 101.0 L124.6 100.2 L125.1 99.5 L125.5 98.7 L125.9 98.0 L126.3 97.2 L126.7 96.5 L127.2 95.7 L127.6 94.9 L128.0 94.2 L128.4 93.4 L128.8 92.7 L129.3 91.9 L129.7 91.2 L130.1 90.4 L130.5 89.6 L130.9 88.9 L131.4 88.1 L131.8 87.4 L132.2 86.6 L132.6 85.9 L133.0 85.1 L133.5 84.4 L133.9 83.6 L134.3 82.9 L134.7 82.2 L135.1 81.4 L135.6 80.7 L136.0 80.0 L136.4 79.2 L136.8 78.5 L137.2 77.8 L137.7 77.1 L138.1 76.4 L138.5 75.6 L138.9 74.9 L139.3 74.2 L139.8 73.5 L140.2 72.8 L140.6 72.2 L141.0 71.5 L141.4 70.8 L141.9 70.1 L142.3 69.5 L142.7 68.8 L143.1 68.1 L143.5 67.5 L144.0 66.9 L144.4 66.2 L144.8 65.6 L145.2 65.0 L145.6 64.4 L146.1 63.7 L146.5 63.1 L146.9 62.5 L147.3 62.0 L147.7 61.4 L148.2 60.8 L148.6 60.2 L149.0 59.7 L149.4 59.1 L149.8 58.6 L150.3 58.1 L150.7 57.5 L151.1 57.0 L151.5 56.5 L151.9 56.0 L152.4 55.6 L152.8 55.1 L153.2 54.6 L153.6 54.2 L154.0 53.7 L154.5 53.3 L154.9 52.8 L155.3 52.4 L155.7 52.0 L156.1 51.6 L156.6 51.2 L157.0 50.9 L157.4 50.5 L157.8 50.1 L158.2 49.8 L158.7 49.5 L159.1 49.2 L159.5 48.8 L159.9 48.5 L160.3 48.3 L160.8 48.0 L161.2 47.7 L161.6 47.5 L162.0 47.2 L162.4 47.0 L162.9 46.8 L163.3 46.6 L163.7 46.4 L164.1 46.2 L164.5 46.1 L165.0 45.9 L165.4 45.8 L165.8 45.6 L166.2 45.5 L166.6 45.4 L167.1 45.3 L167.5 45.2 L167.9 45.2 L168.3 45.1 L168.7 45.1 L169.2 45.0 L169.6 45.0 L170.0 45.0 L170.4 45.0 L170.8 45.0 L171.3 45.1 L171.7 45.1 L172.1 45.2 L172.5 45.2 L172.9 45.3 L173.4 45.4 L173.8 45.5 L174.2 45.6 L174.6 45.8 L175.0 45.9 L175.5 46.1 L175.9 46.2 L176.3 46.4 L176.7 46.6 L177.1 46.8 L177.6 47.0 L178.0 47.2 L178.4 47.5 L178.8 47.7 L179.2 48.0 L179.7 48.3 L180.1 48.5 L180.5 48.8 L180.9 49.2 L181.3 49.5 L181.8 49.8 L182.2 50.1 L182.6 50.5 L183.0 50.9 L183.4 51.2 L183.9 51.6 L184.3 52.0 L184.7 52.4 L185.1 52.8 L185.5 53.3 L186.0 53.7 L186.4 54.2 L186.8 54.6 L187.2 55.1 L187.6 55.6 L188.1 56.0 L188.5 56.5 L188.9 57.0 L189.3 57.5 L189.7 58.1 L190.2 58.6 L190.6 59.1 L191.0 59.7 L191.4 60.2 L191.8 60.8 L192.3 61.4 L192.7 62.0 L193.1 62.5 L193.5 63.1 L193.9 63.7 L194.4 64.4 L194.8 65.0 L195.2 65.6 L195.6 66.2 L196.0 66.9 L196.5 67.5 L196.9 68.1 L197.3 68.8 L197.7 69.5 L198.1 70.1 L198.6 70.8 L199.0 71.5 L199.4 72.2 L199.8 72.8 L200.2 73.5 L200.7 74.2 L201.1 74.9 L201.5 75.6 L201.9 76.4 L202.3 77.1 L202.8 77.8 L203.2 78.5 L203.6 79.2 L204.0 80.0 L204.4 80.7 L204.9 81.4 L205.3 82.2 L205.7 82.9 L206.1 83.6 L206.5 84.4 L207.0 85.1 L207.4 85.9 L207.8 86.6 L208.2 87.4 L208.6 88.1 L209.1 88.9 L209.5 89.6 L209.9 90.4 L210.3 91.2 L210.7 91.9 L211.2 92.7 L211.6 93.4 L212.0 94.2 L212.4 94.9 L212.8 95.7 L213.3 96.5 L213.7 97.2 L214.1 98.0 L214.5 98.7 L214.9 99.5 L215.4 100.2 L215.8 101.0 L216.2 101.7 L216.6 102.5 L217.0 103.2 L217.5 104.0 L217.9 104.7 L218.3 105.5 L218.7 106.2 L219.1 107.0 L219.6 107.7 L220.0 108.4 L220.4 109.2 L220.8 109.9 L221.2 110.6 L221.7 111.3 L222.1 112.1 L222.5 112.8 L222.9 113.5 L223.3 114.2 L223.8 114.9 L224.2 115.6 L224.6 116.3 L225.0 117.0 L225.4 117.7 L225.9 118.4 L226.3 119.1 L226.7 119.7 L227.1 120.4 L227.5 121.1 L228.0 121.8 L228.4 122.4 L228.8 123.1 L229.2 123.7 L229.6 124.4 L230.1 125.0 L230.5 125.7 L230.9 126.3 L231.3 126.9 L231.7 127.6 L232.2 128.2 L232.6 128.8 L233.0 129.4 L233.4 130.0 L233.8 130.6 L234.3 131.2 L234.7 131.8 L235.1 132.4 L235.5 133.0 L235.9 133.6 L236.4 134.1 L236.8 134.7 L237.2 135.2 L237.6 135.8 L238.0 136.3 L238.5 136.9 L238.9 137.4 L239.3 138.0 L239.7 138.5 L240.1 139.0 L240.6 139.5 L241.0 140.0 L241.4 140.5 L241.8 141.0 L242.2 141.5 L242.7 142.0 L243.1 142.5 L243.5 143.0 L243.9 143.4 L244.3 143.9 L244.8 144.4 L245.2 144.8 L245.6 145.3 L246.0 145.7 L246.4 146.1 L246.9 146.6 L247.3 147.0 L247.7 147.4 L248.1 147.8 L248.5 148.2 L249.0 148.6 L249.4 149.0 L249.8 149.4 L250.2 149.8 L250.6 150.2 L251.1 150.6 L251.5 151.0 L251.9 151.3 L252.3 151.7 L252.7 152.0 L253.2 152.4 L253.6 152.7 L254.0 153.1 L254.0 170.0 Z" stroke-width="0"/><path class="d-lup" d="M128.0 170.0 L128.0 94.2 L128.4 93.4 L128.8 92.7 L129.3 91.9 L129.7 91.2 L130.1 90.4 L130.5 89.6 L130.9 88.9 L131.4 88.1 L131.8 87.4 L132.2 86.6 L132.6 85.9 L133.0 85.1 L133.5 84.4 L133.9 83.6 L134.3 82.9 L134.7 82.2 L135.1 81.4 L135.6 80.7 L136.0 80.0 L136.4 79.2 L136.8 78.5 L137.2 77.8 L137.7 77.1 L138.1 76.4 L138.5 75.6 L138.9 74.9 L139.3 74.2 L139.8 73.5 L140.2 72.8 L140.6 72.2 L141.0 71.5 L141.4 70.8 L141.9 70.1 L142.3 69.5 L142.7 68.8 L143.1 68.1 L143.5 67.5 L144.0 66.9 L144.4 66.2 L144.8 65.6 L145.2 65.0 L145.6 64.4 L146.1 63.7 L146.5 63.1 L146.9 62.5 L147.3 62.0 L147.7 61.4 L148.2 60.8 L148.6 60.2 L149.0 59.7 L149.4 59.1 L149.8 58.6 L150.3 58.1 L150.7 57.5 L151.1 57.0 L151.5 56.5 L151.9 56.0 L152.4 55.6 L152.8 55.1 L153.2 54.6 L153.6 54.2 L154.0 53.7 L154.5 53.3 L154.9 52.8 L155.3 52.4 L155.7 52.0 L156.1 51.6 L156.6 51.2 L157.0 50.9 L157.4 50.5 L157.8 50.1 L158.2 49.8 L158.7 49.5 L159.1 49.2 L159.5 48.8 L159.9 48.5 L160.3 48.3 L160.8 48.0 L161.2 47.7 L161.6 47.5 L162.0 47.2 L162.4 47.0 L162.9 46.8 L163.3 46.6 L163.7 46.4 L164.1 46.2 L164.5 46.1 L165.0 45.9 L165.4 45.8 L165.8 45.6 L166.2 45.5 L166.6 45.4 L167.1 45.3 L167.5 45.2 L167.9 45.2 L168.3 45.1 L168.7 45.1 L169.2 45.0 L169.6 45.0 L170.0 45.0 L170.4 45.0 L170.8 45.0 L171.3 45.1 L171.7 45.1 L172.1 45.2 L172.5 45.2 L172.9 45.3 L173.4 45.4 L173.8 45.5 L174.2 45.6 L174.6 45.8 L175.0 45.9 L175.5 46.1 L175.9 46.2 L176.3 46.4 L176.7 46.6 L177.1 46.8 L177.6 47.0 L178.0 47.2 L178.4 47.5 L178.8 47.7 L179.2 48.0 L179.7 48.3 L180.1 48.5 L180.5 48.8 L180.9 49.2 L181.3 49.5 L181.8 49.8 L182.2 50.1 L182.6 50.5 L183.0 50.9 L183.4 51.2 L183.9 51.6 L184.3 52.0 L184.7 52.4 L185.1 52.8 L185.5 53.3 L186.0 53.7 L186.4 54.2 L186.8 54.6 L187.2 55.1 L187.6 55.6 L188.1 56.0 L188.5 56.5 L188.9 57.0 L189.3 57.5 L189.7 58.1 L190.2 58.6 L190.6 59.1 L191.0 59.7 L191.4 60.2 L191.8 60.8 L192.3 61.4 L192.7 62.0 L193.1 62.5 L193.5 63.1 L193.9 63.7 L194.4 64.4 L194.8 65.0 L195.2 65.6 L195.6 66.2 L196.0 66.9 L196.5 67.5 L196.9 68.1 L197.3 68.8 L197.7 69.5 L198.1 70.1 L198.6 70.8 L199.0 71.5 L199.4 72.2 L199.8 72.8 L200.2 73.5 L200.7 74.2 L201.1 74.9 L201.5 75.6 L201.9 76.4 L202.3 77.1 L202.8 77.8 L203.2 78.5 L203.6 79.2 L204.0 80.0 L204.4 80.7 L204.9 81.4 L205.3 82.2 L205.7 82.9 L206.1 83.6 L206.5 84.4 L207.0 85.1 L207.4 85.9 L207.8 86.6 L208.2 87.4 L208.6 88.1 L209.1 88.9 L209.5 89.6 L209.9 90.4 L210.3 91.2 L210.7 91.9 L211.2 92.7 L211.6 93.4 L212.0 94.2 L212.0 170.0 Z" stroke-width="0"/><path class="d-ink" fill="none" d="M23.0 169.7 L25.1 169.7 L27.2 169.6 L29.3 169.5 L31.4 169.5 L33.5 169.4 L35.6 169.3 L37.7 169.1 L39.8 169.0 L41.9 168.8 L44.0 168.6 L46.1 168.4 L48.2 168.1 L50.3 167.8 L52.4 167.5 L54.5 167.2 L56.6 166.7 L58.7 166.3 L60.8 165.7 L62.9 165.2 L65.0 164.5 L67.1 163.8 L69.2 163.0 L71.3 162.1 L73.4 161.1 L75.5 160.1 L77.6 158.9 L79.7 157.6 L81.8 156.2 L83.9 154.7 L86.0 153.1 L88.1 151.3 L90.2 149.4 L92.3 147.4 L94.4 145.3 L96.5 143.0 L98.6 140.5 L100.7 138.0 L102.8 135.2 L104.9 132.4 L107.0 129.4 L109.1 126.3 L111.2 123.1 L113.3 119.7 L115.4 116.3 L117.5 112.8 L119.6 109.2 L121.7 105.5 L123.8 101.7 L125.9 98.0 L128.0 94.2 L130.1 90.4 L132.2 86.6 L134.3 82.9 L136.4 79.2 L138.5 75.6 L140.6 72.2 L142.7 68.8 L144.8 65.6 L146.9 62.5 L149.0 59.7 L151.1 57.0 L153.2 54.6 L155.3 52.4 L157.4 50.5 L159.5 48.8 L161.6 47.5 L163.7 46.4 L165.8 45.6 L167.9 45.2 L170.0 45.0 L172.1 45.2 L174.2 45.6 L176.3 46.4 L178.4 47.5 L180.5 48.8 L182.6 50.5 L184.7 52.4 L186.8 54.6 L188.9 57.0 L191.0 59.7 L193.1 62.5 L195.2 65.6 L197.3 68.8 L199.4 72.2 L201.5 75.6 L203.6 79.2 L205.7 82.9 L207.8 86.6 L209.9 90.4 L212.0 94.2 L214.1 98.0 L216.2 101.7 L218.3 105.5 L220.4 109.2 L222.5 112.8 L224.6 116.3 L226.7 119.7 L228.8 123.1 L230.9 126.3 L233.0 129.4 L235.1 132.4 L237.2 135.2 L239.3 138.0 L241.4 140.5 L243.5 143.0 L245.6 145.3 L247.7 147.4 L249.8 149.4 L251.9 151.3 L254.0 153.1 L256.1 154.7 L258.2 156.2 L260.3 157.6 L262.4 158.9 L264.5 160.1 L266.6 161.1 L268.7 162.1 L270.8 163.0 L272.9 163.8 L275.0 164.5 L277.1 165.2 L279.2 165.7 L281.3 166.3 L283.4 166.7 L285.5 167.2 L287.6 167.5 L289.7 167.8 L291.8 168.1 L293.9 168.4 L296.0 168.6 L298.1 168.8 L300.2 169.0 L302.3 169.1 L304.4 169.3 L306.5 169.4 L308.6 169.5 L310.7 169.5 L312.8 169.6 L314.9 169.7 L317.0 169.7" stroke-width="2"/><path class="d-ink" d="M20 170 L320 170" stroke-width="1.5"/><path class="d-ink" d="M44.0 170 L44.0 176" stroke-width="1"/><text class="s" x="44.0" y="190" text-anchor="middle">35</text><path class="d-ink" d="M86.0 170 L86.0 176" stroke-width="1"/><text class="s" x="86.0" y="190" text-anchor="middle">45</text><path class="d-ink" d="M128.0 170 L128.0 176" stroke-width="1"/><text class="s" x="128.0" y="190" text-anchor="middle">55</text><path class="d-ink" d="M170.0 170 L170.0 176" stroke-width="1"/><text class="s" x="170.0" y="190" text-anchor="middle">65</text><path class="d-ink" d="M212.0 170 L212.0 176" stroke-width="1"/><text class="s" x="212.0" y="190" text-anchor="middle">75</text><path class="d-ink" d="M254.0 170 L254.0 176" stroke-width="1"/><text class="s" x="254.0" y="190" text-anchor="middle">85</text><path class="d-ink" d="M296.0 170 L296.0 176" stroke-width="1"/><text class="s" x="296.0" y="190" text-anchor="middle">95</text><text class="s" x="170" y="120" text-anchor="middle">68%</text><path class="d-ink" fill="none" d="M128.0 207 L128.0 212 L212.0 212 L212.0 207" stroke-width="1.5"/><text class="s" x="170" y="228" text-anchor="middle">within 1 SD (55 to 75): about 68%</text><path class="d-ink" fill="none" d="M86.0 237 L86.0 242 L254.0 242 L254.0 237" stroke-width="1.5"/><text class="s" x="170" y="258" text-anchor="middle">within 2 SD (45 to 85): about 95%</text><path class="d-ink" fill="none" d="M44.0 267 L44.0 272 L296.0 272 L296.0 267" stroke-width="1.5"/><text class="s" x="170" y="288" text-anchor="middle">within 3 SD (35 to 95): about 99.7%</text></svg>', alt:"A smooth bell-shaped curve over a number line marked 35, 45, 55, 65, 75, 85 and 95. The area from 55 to 75 is shaded darker and labeled 68%. A lighter band reaches from 45 to 85. Brackets under the axis say: within 1 SD (55 to 75) about 68%, within 2 SD (45 to 85) about 95%, within 3 SD (35 to 95) about 99.7%.", cap:"The 68–95–99.7 rule for exam scores with mean 65 and SD 10."},
      {ex:"Exam scores: roughly normal, mean 65, SD 10\n\nWithin 1 SD:  65 − 10 = 55  to  65 + 10 = 75   → about 68%\nWithin 2 SD:  65 − 20 = 45  to  65 + 20 = 85   → about 95%\nWithin 3 SD:  65 − 30 = 35  to  65 + 30 = 95   → about 99.7%", label:"Example: the three intervals", mono:true},
      {h:"Your turn 1"},
      "Delivery times on one busy route are roughly normal, with mean 40 minutes and SD 6 minutes. Write down the three intervals: within 1, 2 and 3 SDs of the mean. Then compare with the answers on the next card."
    ]},
    {h:"Using the rule for shares", body:[
      {ex:"Within 1 SD:  34 to 46 minutes   (about 68%)\nWithin 2 SD:  28 to 52 minutes   (about 95%)\nWithin 3 SD:  22 to 58 minutes   (about 99.7%)", label:"Answers to Your turn 1", mono:true},
      "Because the curve is symmetric, you can split each share in half. This lets you answer questions about one side.",
      {table:[["Question","Working","Share"],["Between the mean and 1 SD above","68% ÷ 2","34%"],["More than 1 SD above the mean","(100% − 68%) ÷ 2","16%"],["More than 2 SDs above the mean","(100% − 95%) ÷ 2","2.5%"],["More than 3 SDs above the mean","(100% − 99.7%) ÷ 2","0.15%"]]}
    ]},
    {h:"One side of the curve, step by step", body:[
      {ex:"Exam scores: mean 65, SD 10. What share scored above 85?\n\n85 = 65 + 20, so 85 is 2 SDs above the mean.\nAbout 95% are within 2 SDs, so 5% are outside.\nHalf of them are above 85: about 2.5% of students.", label:"Example: one side of the curve", mono:true},
      {tip:"The rule’s numbers are rounded even for a perfect normal curve: more exactly 68.3%, 95.4% and 99.7%. For real data that are only roughly normal, treat them as a rough guide."},
      {h:"Your turn 2"},
      "A machine fills bags of rice. The weights are roughly normal, with mean 1,000 g and SD 5 g. About what share of bags are:",
      {ex:"a) heavier than 1,010 g?\nb) lighter than 995 g?\nc) between 990 g and 1,005 g?", label:"Your turn 2", mono:true},
      "Draw a quick bell curve and shade each part if it helps. Compare with the answers on the next card."
    ]},
    {h:"Check the rule on real data", body:[
      {ex:"a) 1,010 is 2 SDs above the mean:  (100% − 95%) ÷ 2 = 2.5%\nb) 995 is 1 SD below the mean:      (100% − 68%) ÷ 2 = 16%\nc) 990 is 2 SDs below, 1,005 is 1 SD above:\n   47.5% (from 990 to 1,000) + 34% (from 1,000 to 1,005) = 81.5%", label:"Answers to Your turn 2", mono:true},
      "For c), the two sides are different widths, so add two halves: half of 95% on the left and half of 68% on the right.",
      "You don’t have to take the rule on trust. With a spreadsheet you can count how many values really are within 1 or 2 SDs of the mean. Put the mean in one cell and the SD in another, then use COUNTIFS with two tests, as in Lesson 1.",
      {ex:"Values in A2:A21, mean in D1, SD in D2.\n\nWithin 1 SD:\n=COUNTIFS(A2:A21,\">=\"&D1-D2,A2:A21,\"<=\"&D1+D2)\nWithin 2 SD:\n=COUNTIFS(A2:A21,\">=\"&D1-2*D2,A2:A21,\"<=\"&D1+2*D2)", label:"Counting values near the mean", mono:true},
      {lab:"fl-countifs-bins", t:"Practice: COUNTIFS with two tests on one range (Formula Lab)"},
      "The spreadsheet works out `D1-D2` first, then joins the result to the sign with `&`. So with a mean of 18.3 and an SD of 3.6, the first test becomes “at least 14.7”.",
      {h:"Your turn 3"},
      "On a new sheet (a spreadsheet app, or the Practice sheet: clear it, then tap **+ Row** nine times so it reaches row 21), type `Height` in A1 and these 20 seedling heights in cm in A2 to A21: 12, 13, 14, 15, 16, 16, 17, 17, 18, 18, 18, 18, 19, 19, 20, 21, 22, 23, 24, 26.",
      "In D1 type `=AVERAGE(A2:A21)` and in D2 type `=STDEV.S(A2:A21)`. In D3 and D4 type the two COUNTIFS formulas from the box above.",
      {lab:"practice", t:"Your turn 3: count the heights within 1 and 2 SDs (practice sheet)"},
      {ex:"D1:  18.3\nD2:  3.6288…\nD3:  13     (13 of 20 = 65% within 1 SD)\nD4:  19     (19 of 20 = 95% within 2 SD)", label:"Expected result", mono:true},
      "65% and 95%: close to the rule’s 68% and 95%. These heights have a roughly symmetric, single-peaked shape, so the rule works well."
    ]},
    {h:"When the rule fails", body:[
      "The rule is only for roughly normal data. Use it on skewed data and it gives nonsense. Take our practice clinic’s waits: mean 13.1 minutes, SD 9.0 minutes.",
      {list:[
        "Mean − 2 SD is 13.1 − 18.1 = −5 minutes. Nobody waits a negative time.",
        "13 of the 15 waits (87%) are within 1 SD of the mean, not 68%.",
        "The one long wait is more than 3 SDs above the mean, which the rule says should almost never happen."
      ]},
      "Here is a quick warning sign. When mean − 2 SD, or even mean − 1 SD, falls below a natural floor such as zero, the data are probably skewed right. Then mean ± SD is the wrong summary. Nine people’s volunteer hours of 2, 3, 3, 4, 5, 5, 5, 6, 30 have mean 7 and SD 8.7, so mean − 1 SD is already negative.",
      {h:"Your turn 4"},
      "On a new sheet (in the Practice sheet: clear it, then tap **+ Row** four times), type the 15 clinic waits in A2:A16: 4, 6, 7, 8, 8, 9, 10, 11, 12, 12, 14, 15, 18, 22, 41. In D1 and D2, find the mean and the SD (AVERAGE and STDEV.S). In D3 and D4, type the two COUNTIFS formulas from the box above, with `A2:A21` changed to `A2:A16` everywhere.",
      {lab:"practice", t:"Your turn 4: test the rule on the clinic waits (practice sheet)"},
      {ex:"Mean:          13.13…\nSD:            9.03…\nWithin 1 SD:   13   (87%, not 68%)\nWithin 2 SD:   14   (93%, not 95%)", label:"Expected result", mono:true},
      "The counts don’t match the rule, because the waits are skewed right with one long wait. Look at the shape first; use the rule only for roughly symmetric, single-peaked data.",
      {key:"For roughly normal data, about 68%, 95% and 99.7% of values are within 1, 2 and 3 SDs of the mean. Check the shape first: for skewed data the rule gives impossible or wrong answers. Unit 6, “Chance and distributions”, shows how to find exact shares under the curve."}
    ]}
   ],
   try:[
    {id:"t3u5-l1-x5", after:3, type:"number", q:"Suppose reaction times in a large study are roughly normal with mean 250 milliseconds and SD 30 milliseconds. About what **percentage** of people have reaction times between 190 and 310 milliseconds?", answer:95, tol:0.5, unit:"%", why:"190 is 250 − 60, and 310 is 250 + 60. Since 60 ÷ 30 = 2, this interval reaches 2 standard deviations on each side of the mean. The 68–95–99.7 rule says that about 95% of values are within 2 SD.", wrongs:[
      {v:68, tol:0.5, why:"68% of people are within **1** SD of the mean (220 to 280). This interval goes 60 ms to each side, and that’s 2 SD."},
      {v:99.7, tol:0.2, why:"99.7% of people are within **3** SD of the mean (160 to 340). This interval goes 2 SD to each side."},
      {v:47.5, tol:0.5, why:"You found the share on only one side, from the mean to 2 SD. The interval covers both sides."}
    ], hint2:"How many standard deviations is 60 milliseconds?"},
    {id:"t3u5-l7-x1", after:3, type:"number", q:"Adult heights in one group are roughly normal, with mean 170 cm and SD 7 cm. About what **percentage** are taller than 177 cm?", answer:16, tol:0.5, unit:"%", hint2:"177 is how many SDs above the mean? Then split what is left over between the two sides.", why:"177 cm is 170 + 7, so it’s one SD above the mean. About 68% of people are within 1 SD, which leaves 32% outside. Half of those are on the tall side, so about 16% are taller than 177 cm.", wrongs:[
      {v:32, tol:0.5, why:"32% of people are more than 1 SD away on **both** sides together. Only half of them are on the tall side: 16%."},
      {v:34, tol:0.5, why:"34% of people are between the mean and 1 SD above it (170 to 177 cm). The question asks about people taller than 177."},
      {v:68, tol:0.5, why:"68% of people are within 1 SD of the mean (163 to 177 cm). The question asks about people taller than 177."}
    ]},
    {id:"t3u5-l7-x2", after:4, type:"mcq", q:"For which of these data sets would the 68–95–99.7 rule give a sensible rough answer?", options:[
      {t:"Weights of 500 apples from one orchard, with a symmetric, single-peaked histogram", ok:true, why:"The histogram of the apple weights has the bell-like shape that the rule needs, and there are plenty of values."},
      {t:"The incomes of everyone in a city", why:"Incomes are strongly skewed right. If you used the rule here, mean − 2 SD would give you negative incomes."},
      {t:"Arrival times at a café with a breakfast rush and a lunch rush", why:"A bell shape has only one peak, and these arrival times have two. The rule describes one symmetric hill."},
      {t:"The 15 clinic waits, with one 41-minute wait", why:"These waits are skewed right and have an outlier. In fact, 87% of them are within 1 SD, not 68%."}
    ]},
    {id:"t3u5-l2-x6", after:4, type:"mcq", q:"A report says: “Volunteers gave a mean of 7 hours (SD 8.7).” Lucía notices that the mean minus one SD is negative. What does that tell her?", options:[
      {t:"The hours are probably strongly skewed right.", ok:true, why:"Hours can’t be negative. When the SD of such data is larger than the mean, there’s probably a long tail on the right. Here, one person gave 30 hours. In Lesson 7, you’ll see summaries that suit such data better."},
      {t:"There must be a calculation error, because an SD can’t be bigger than the mean.", why:"An SD can be bigger than the mean. The data are then very spread out compared with their center, often because of a long tail."},
      {t:"Some volunteers gave negative hours.", why:"Nobody can give negative hours. You get the negative number when you use a symmetric summary for skewed data."},
      {t:"The sample is too small for an SD.", why:"You can calculate an SD for any data set with 2 or more values. The problem here is the shape of the data, not the size of the sample."}
    ]}
   ],
   apply:{intro:"Test the rule on your own numbers.", tasks:[
     {t:"Does the rule fit your data?", app:{all:[
       "Open the sheet with your own numbers from Lesson 1. Put the mean and the SD (AVERAGE and STDEV.S) in two empty cells.",
       "Write the two COUNTIFS formulas from the lesson for your range, pointing at your mean and SD cells.",
       "Turn each count into a percentage of your number of values. Compare with 68% and 95%.",
       "Look at your histogram from Lesson 1. Is the shape roughly a symmetric hill?"
     ]}, appNote:"If a formula is rejected, check that the quotes are straight (\"), and try `;` instead of `,` between the parts.", write:"Within 1 SD… Within 2 SD… Does the rule fit, and does the shape explain why?"}
   ], proof:"The share of your own values within 1 and 2 SDs of the mean, compared with the 68–95–99.7 rule, with a sentence on whether the shape suits the rule."},
   read:[
     {book:"ostat", where:"Chapter 6, Section 6.1 “The Standard Normal Distribution”", note:"For the empirical (68–95–99.7) rule. The rest of the chapter goes further than this lesson."},
     {book:"openintro", where:"Chapter 4, Section 4.1 “Normal distribution” (subsection “68-95-99.7 rule”)"}
   ]
  },
  /* ===================== LESSON 5 · Percentiles and quartiles ===================== */
  {id:"t3u5-l3", title:"Percentiles and quartiles", minutes:85,
   hook:{q:"A doctor tells a parent that their 9-year-old is at the 90th percentile for height. What does that mean?", options:["About 90% of children of the same age and sex in the chart’s comparison group are as tall as the child or shorter","The child has reached 90% of their expected adult height","The child is 90% likely to be tall as an adult","The child scored 90 out of 100 on a health check"], answer:0, reveal:"**About 90%** of the children the chart compares them with are the same height or shorter. A [[percentile]] tells you where a value stands within a group, not a percentage of anything else. This lesson shows how percentiles and quartiles are found, by hand, in a spreadsheet and in Python, and why the three don’t always agree."},
   goals:[
     "Explain what a percentile and a percentile rank tell you, and what they don’t",
     "Find the quartiles and the IQR by hand with the textbook method",
     "Find them with QUARTILE.INC and QUARTILE.EXC, and in Python",
     "Explain why different methods give slightly different answers, and what to do about it"
   ],
   learn:[
    {h:"Where a value stands", body:[
      {lead:"A percentile is a place in a line: line everyone up from smallest to largest, and ask how far along a value is."},
      "The 75th [[percentile]] is a value with about 75% of the data at or below it. If your test score is at the 75th percentile, about 75% of the people who took the test scored the same as you or lower. It does **not** mean you got 75% of the questions right. On a very hard test, a score of 52% could be at the 90th percentile.",
      "A [[percentile-rank|percentile rank]] asks the question the other way round: for one value, what percentage of the group is at or below it? Count, divide and multiply by 100.",
      {ex:"Eight test scores, sorted: 52 60 63 67 70 74 81 95\nWhat is the percentile rank of 74?\n\nValues at or below 74: 52 60 63 67 70 74  → 6\n6 ÷ 8 = 0.75, × 100 = 75\nA score of 74 is at the 75th percentile of this group.", label:"Example: a percentile rank", mono:true},
      "Three percentiles have their own names. The [[quartile|quartiles]] cut sorted data into four quarters:",
      {list:[
        "**Q1** (the first quartile) is the 25th percentile.",
        "**Q2** is the 50th percentile: the median.",
        "**Q3** (the third quartile) is the 75th percentile."
      ]},
      "The distance from Q1 to Q3 is the [[interquartile-range|interquartile range]] (IQR): **IQR = Q3 − Q1**. It is the width of the middle half of the data, a measure of spread that ignores the lowest and highest quarters.",
      {h:"Your turn 1"},
      "Use the 20 call lengths from Lesson 1: 1, 2, 2, 3, 3, 3, 4, 4, 5, 5, 6, 7, 7, 8, 9, 11, 12, 15, 19, 26. What is the percentile rank of a 4-minute call? Of a 12-minute call? Compare with the answers on the next card."
    ]},
    {h:"Finding quartiles by hand", body:[
      {ex:"4 minutes:  8 calls at or below (1 2 2 3 3 3 4 4)    8 ÷ 20 = 40%\n12 minutes: 17 calls at or below (all except 15 19 26)  17 ÷ 20 = 85%", label:"Answers to Your turn 1", mono:true},
      "The textbook used in this course (OpenStax *Introductory Statistics*, Section 2.3) finds quartiles in a way that is easy on paper: find the median, then find the median of each half. When the number of values is odd, the median itself is left out of both halves.",
      {ex:"Clinic waits, sorted (15 values):\n4 6 7 8 8 9 10 | 11 | 12 12 14 15 18 22 41\n\nMedian: the 8th value = 11\nLower half (the 7 values below it): 4 6 7 8 8 9 10\n   → Q1 = its middle value = 8\nUpper half (the 7 values above it): 12 12 14 15 18 22 41\n   → Q3 = 15\nIQR = 15 − 8 = 7", label:"Example (practice data): an odd number of values", mono:true},
      "With an even number of values, the data split cleanly into two halves:",
      {ex:"Eight test scores, sorted: 52 60 63 67 | 70 74 81 95\nMedian = (67 + 70) ÷ 2 = 68.5\nLower half: 52 60 63 67  → Q1 = (60 + 63) ÷ 2 = 61.5\nUpper half: 70 74 81 95  → Q3 = (74 + 81) ÷ 2 = 77.5\nIQR = 77.5 − 61.5 = 16", label:"Example: an even number of values", mono:true},
      {tip:"Sort first, every time. Most mistakes with medians and quartiles come from forgetting to sort."},
      {h:"Your turn 2"},
      "Eleven deliveries took these numbers of minutes: 12, 15, 17, 18, 20, 21, 23, 25, 28, 30, 45. On paper, find the median, Q1, Q3 and the IQR with the textbook method. Keep your answers: you use them again in Lesson 6. Compare with the answers on the next card."
    ]},
    {h:"Why apps give slightly different answers", body:[
      {ex:"Median: the 6th of 11 values = 21\nLower half: 12 15 17 18 20  → Q1 = 17\nUpper half: 23 25 28 30 45  → Q3 = 28\nIQR = 28 − 17 = 11", label:"Answers to Your turn 2", mono:true},
      "Type the eight test scores into a spreadsheet and you may get a different Q1. That isn’t a mistake. With a short list, “the 25th percentile” often falls **between** two values, and there is no single agreed rule for exactly where. Statisticians have described at least nine methods, and different apps use different ones.",
      {table:[["Method","Q1","Q3"],["Textbook (median of each half)","61.5","77.5"],["QUARTILE.INC (and the older QUARTILE)","62.25","75.75"],["QUARTILE.EXC","60.75","79.25"]]},
      "All three answers are reasonable, and they are close. The differences are biggest in small data sets and shrink as data grow.",
      {key:"Quartiles from different methods differ a little. None is wrong. Pick one method, say which you used, and use the same one when you compare groups."},
      {h:"How the apps do it (optional)"},
      "Each spreadsheet function first finds a **position** in the sorted list, then goes part of the way between the two values on either side. In the rules below, **p** is the percentile written as a decimal (0.25 for Q1) and **n** is the number of values.",
      {list:[
        "QUARTILE.INC: position = 1 + p × (n − 1). For Q1 of 8 values: 1 + 0.25 × 7 = 2.75. That is three quarters of the way from the 2nd value (60) to the 3rd (63): 60 + 0.75 × 3 = 62.25.",
        "QUARTILE.EXC: position = p × (n + 1). For Q1: 0.25 × 9 = 2.25. That is a quarter of the way from 60 to 63: 60.75.",
        "The textbook method takes the middle of the lower half, which here is halfway (position 2.5): 61.5."
      ]},
      {fig:'<svg viewBox="0 0 340 170"><text x="170" y="18" text-anchor="middle">Q1 of the 8 scores: between 60 and 63</text><path class="d-ink" d="M30 90 L320 90" stroke-width="1.5"/><path class="d-ink" d="M100.0 90 L100.0 96" stroke-width="1"/><text class="s" x="100.0" y="112" text-anchor="middle">60</text><path class="d-ink" d="M170.0 90 L170.0 96" stroke-width="1"/><text class="s" x="170.0" y="112" text-anchor="middle">61</text><path class="d-ink" d="M240.0 90 L240.0 96" stroke-width="1"/><text class="s" x="240.0" y="112" text-anchor="middle">62</text><path class="d-ink" d="M310.0 90 L310.0 96" stroke-width="1"/><text class="s" x="310.0" y="112" text-anchor="middle">63</text><circle class="d-inkf" cx="100.0" cy="90" r="5"/><text class="s" x="100.0" y="130" text-anchor="middle">2nd value</text><circle class="d-inkf" cx="310.0" cy="90" r="5"/><text class="s" x="310.0" y="130" text-anchor="middle">3rd value</text><path class="d-gold" d="M152.5 54 L152.5 84" stroke-width="2"/><circle class="d-gold" cx="152.5" cy="90" r="5" stroke-width="2"/><text class="s" x="152.5" y="48" text-anchor="middle">EXC 60.75</text><path class="d-sage" d="M205.0 72 L205.0 84" stroke-width="2"/><circle class="d-sage" cx="205.0" cy="90" r="5" stroke-width="2"/><text class="s" x="205.0" y="66" text-anchor="middle">book 61.5</text><path class="d-rose" d="M257.5 54 L257.5 84" stroke-width="2"/><circle class="d-rose" cx="257.5" cy="90" r="5" stroke-width="2"/><text class="s" x="257.5" y="48" text-anchor="middle">INC 62.25</text><text class="s" x="170" y="156" text-anchor="middle">position 2.25, 2.5 and 2.75 in the sorted list</text></svg>', alt:"A number line from 60 to 63. The 2nd sorted score, 60, and the 3rd, 63, are marked as dots. Between them are three marks: EXC at 60.75, the textbook at 61.5 and INC at 62.25.", cap:"Three methods, three places between the 2nd and 3rd scores."},
      "The .EXC functions refuse percentiles too close to the ends of a small list. For the 90th percentile of 8 values, PERCENTILE.EXC would need position 0.9 × 9 = 8.1, past the last value, so it shows an error."
    ]},
    {h:"Two quartile methods in a spreadsheet", body:[
      {h:"Your turn 3"},
      "On a new sheet (a spreadsheet app, or the Practice sheet linked below), type the eight scores 52, 60, 63, 67, 70, 74, 81, 95 in A2 to A9. Then type these formulas in C2 to C7:",
      {ex:"C2:  =QUARTILE.INC(A2:A9,1)\nC3:  =QUARTILE.EXC(A2:A9,1)\nC4:  =QUARTILE.INC(A2:A9,3)\nC5:  =QUARTILE.EXC(A2:A9,3)\nC6:  =PERCENTILE.INC(A2:A9,0.9)\nC7:  =PERCENTILE.EXC(A2:A9,0.9)", label:"Type these", mono:true},
      {lab:"practice", t:"Your turn 3: quartiles and percentiles two ways (practice sheet)"},
      {ex:"C2:  62.25\nC3:  60.75\nC4:  75.75\nC5:  79.25\nC6:  85.2\nC7:  an error (#NUM! in Excel and Google Sheets, Err:504 in LibreOffice)", label:"Expected result", mono:true},
      "The number after the range says which quartile you want: 1 for Q1, 3 for Q3. PERCENTILE takes the percentile as a decimal: 0.9 for the 90th. Apple Numbers has QUARTILE and PERCENTILE, which work like the .INC versions."
    ]},
    {h:"Quartiles in Python", body:[
      "Python’s `statistics.quantiles()` cuts a list into equal parts and returns the cut points. With `n=4` it gives the three quartiles. It uses the same method as the .EXC functions unless you ask for `method='inclusive'`.",
      {h:"Your turn 4"},
      "Tap **Try in Python Lab**, then ▶ **Run**.",
      {code:['import statistics','scores = [52, 60, 63, 67, 70, 74, 81, 95]','print(statistics.quantiles(scores, n=4))','print(statistics.quantiles(scores, n=4, method=\'inclusive\'))'].join("\n"), lang:"py", label:"quartiles.py", pylab:"pl-hello"},
      {ex:"[60.75, 68.5, 79.25]\n[62.25, 68.5, 75.75]", label:"Output", mono:true},
      "Each line is a list: Q1, the median, Q3. The first line matches QUARTILE.EXC and the second QUARTILE.INC. Now add two lines yourself, at the end, for the delivery times from Your turn 2:",
      {ex:"deliveries = [12, 15, 17, 18, 20, 21, 23, 25, 28, 30, 45]\nprint(statistics.quantiles(deliveries, n=4))", label:"Type these", mono:true},
      "Run it again. The new last line should be `[17.0, 21.0, 28.0]`: the same as your answers by hand. For this list, the exclusive method and the textbook agree. They often do when the number of values is odd; check rather than assume."
    ]}
   ],
   try:[
    {id:"t3u5-l3-x1", after:3, type:"mcq", q:"Tomás’s exam result is reported as “68%, 85th percentile”. Which statement is correct?", options:[
      {t:"He scored 68%, and about 85% scored the same or lower.", ok:true, why:"68% is Tomás’s own score, and the percentile is his position in the group. On a hard exam, 68% can be one of the higher scores."},
      {t:"He answered 85% of the questions correctly.", why:"The percentile doesn’t say how many questions Tomás got right. It tells you the percentage of candidates at or below his score."},
      {t:"85% of candidates scored higher than him.", why:"You have it the wrong way round. At the 85th percentile, about 85% scored the same or lower, so only about 15% scored higher."},
      {t:"The two numbers contradict each other, so one is a mistake.", why:"One number is Tomás’s score out of 100, and the other is his rank within the group. Both can be true."}
    ]},
    {id:"t3u5-l3-x9", after:3, type:"number", q:"Ten runners finished a race in these numbers of minutes: 21, 23, 24, 24, 26, 27, 29, 31, 34, 40. What is the **percentile rank** of a time of 27 minutes?", answer:60, tol:0.1, unit:"%", hint2:"Count the times at or below 27, divide by 10, and multiply by 100.", why:"Six times are at or below 27 minutes: 21, 23, 24, 24, 26 and 27. 6 ÷ 10 = 0.6, so 27 minutes is at the 60th percentile of this group.", wrongs:[
      {v:50, tol:0.1, why:"You counted only the times **below** 27. A percentile rank counts the times at or below it, so include the 27 too. That makes 6 of 10."},
      {v:6, tol:0.1, why:"You counted 6 times correctly. Now divide by the 10 runners and multiply by 100 to get 60%."},
      {v:40, tol:0.1, why:"40% of the runners were slower than 27 minutes. The percentile rank counts the times at or below 27, and that’s 60%."}
    ]},
    {id:"t3u5-l3-x2", after:3, type:"number", q:"Using the textbook method (median of each half, leaving out the median when n is odd), find **Q1** for: 3, 5, 7, 8, 10, 12, 13, 15, 20.", answer:6, tol:0, unit:"", why:"There are 9 values, so the median is the 5th one, 10. The lower half has the four values below it: 3, 5, 7, 8. Its middle is (5 + 7) ÷ 2 = 6. (Q3 is (13 + 15) ÷ 2 = 14, so the IQR is 8.)", wrongs:[
      {v:7, tol:0, why:"QUARTILE.INC gives 7 (position 1 + 0.25 × 8 = 3, the 3rd value). That method is valid too, but this question asks for the textbook method. Find the middle of the lower half: 3, 5, 7, 8."},
      {v:5, tol:0, why:"5 is one of the two middle values of the lower half. When there are four values, take the average of the middle two: (5 + 7) ÷ 2."},
      {v:10, tol:0, why:"10 is the median (Q2). Q1 is the middle of the lower half."},
      {v:14, tol:0, why:"You found Q3, the middle of the upper half. For Q1, look at the lower half."}
    ], hint2:"Find the median first, then the middle of the values below it."},
    {id:"t3u5-l3-x4", after:4, type:"match", q:"Eight test scores: 52, 60, 63, 67, 70, 74, 81, 95. Match each method to the result it gives.", pairs:[
      ["Q1 by the textbook method (median of the lower half)","61.5","The lower half is 52, 60, 63, 67. Its median is (60 + 63) ÷ 2 = 61.5."],
      ["QUARTILE.INC(scores, 1)","62.25","The position is 1 + 0.25 × 7 = 2.75. So you go three quarters of the way from the 2nd value, 60, to the 3rd, 63."],
      ["QUARTILE.EXC(scores, 1)","60.75","The position is 0.25 × 9 = 2.25. So you go a quarter of the way from the 2nd value, 60, to the 3rd, 63."],
      ["PERCENTILE.EXC(scores, 0.9)","An error (#NUM! in Excel)","The position is 0.9 × 9 = 8.1. There are only 8 values, so the exclusive method can’t give an answer."]
    ]}
   ],
   apply:{intro:"Find where values stand in your own data.", tasks:[
     {t:"Quartiles of your own data, two ways", app:{all:[
       "Open the sheet with your own numbers from Lesson 1.",
       "In empty cells, type `=QUARTILE.INC(…,1)`, `=MEDIAN(…)`, `=QUARTILE.INC(…,3)` with your range. Then the same with `QUARTILE.EXC`.",
       "Work out the IQR (Q3 − Q1) for each method. How big is the difference between the two IQRs?",
       "Pick one of your values and work out its percentile rank with `=COUNTIF(…,\"<=\"&A5)/COUNT(…)`, using the cell that holds it in place of A5. The result is a decimal such as 0.75: multiply by 100 for the percentage, or show the cell as a percent."
     ]}, appNote:"Apple Numbers has QUARTILE (like QUARTILE.INC) but no .EXC version; find the textbook quartiles by hand instead.", write:"Q1, median, Q3 and IQR by each method… One value’s percentile rank…"},
     {t:"Find a percentile in real life (optional)", how:["Find a published percentile: a growth chart, a test score report, an income table from a statistics office, or an internet speed test (“faster than 80% of users”).","Write what it means in one plain sentence, including who the comparison group is."], write:"Source… What it means… The comparison group…"}
   ], proof:"Quartiles and the IQR of your own data by two methods, one percentile rank, and (optionally) one real percentile explained in a sentence."},
   read:[
     {book:"ostat", where:"Chapter 2, Section 2.3 “Measures of the Location of the Data”"},
     {book:"openintro", where:"Chapter 2, Section 2.1.5 “Box plots, quartiles, and the median”"}
   ]
  },
  /* ===================== LESSON 6 · Boxplots ===================== */
  {id:"t3u5-l8", title:"Five-number summaries and boxplots", minutes:85,
   hook:{q:"A boxplot squeezes a whole data set into a box and two lines. Which of these can you still read from it?", options:["Every single value","The middle value and where the middle half of the data is","The mean","How many values there are"], answer:1, reveal:"**The middle value and the middle half.** A boxplot draws five numbers: the smallest and largest values, the quartiles and the median. It also marks values that are unusually far out. It can’t show every value, the mean or the number of values. This lesson shows how to draw one, read one, and say what it hides."},
   goals:[
     "Give the five-number summary of a data set and read it as a story",
     "Work out the 1.5 × IQR fences and find values beyond them",
     "Draw a boxplot by hand and read one",
     "Say what a boxplot hides, and what a point beyond a fence does and doesn’t mean"
   ],
   learn:[
    {h:"The five-number summary", body:[
      {lead:"Five numbers can tell the main story of a data set: where it starts, where its quarters fall, and where it ends."},
      "You need paper and a pencil for one drawing.",
      "The [[five-number-summary|five-number summary]] lists the minimum, Q1, the median, Q3 and the maximum. For our practice clinic’s 15 waits (with the textbook quartiles from Lesson 5) it is:",
      {table:[["Part","Clinic waits (minutes)"],["Minimum","4"],["Q1","8"],["Median","11"],["Q3","15"],["Maximum","41"]]},
      "Read it like a story: about a quarter of the patients waited 8 minutes or less, half waited 11 or less, about three quarters waited 15 or less, and the longest wait was 41. With only 15 values the fractions are rough. (Count them: 5 of the 15 waited 8 minutes or less.)",
      "The gaps between the five numbers say something about shape. From Q3 to the maximum is 26 minutes; from the minimum to Q1 is only 4. A long stretch at the top is a sign of right skew.",
      {h:"Your turn 1"},
      "Use your quartiles of the 11 delivery times from Lesson 5, Your turn 2: 12, 15, 17, 18, 20, 21, 23, 25, 28, 30, 45. Write the five-number summary, and one sentence that reads it as a story. Compare with the answers on the next card."
    ]},
    {h:"Fences: which values are far out?", body:[
      {ex:"Minimum 12, Q1 17, median 21, Q3 28, maximum 45\n\n“About a quarter of the deliveries took 17 minutes or less, half took 21 or less, about three quarters took 28 or less, and the slowest took 45.”", label:"Answers to Your turn 1", mono:true},
      "A common rule marks values that are unusually far from the middle half. It draws two invisible lines called [[boxplot-fence|fences]], each 1.5 IQRs beyond a quartile:",
      {ex:"lower fence = Q1 − 1.5 × IQR\nupper fence = Q3 + 1.5 × IQR", label:"The 1.5 × IQR rule", mono:true},
      "A value beyond a fence is a **potential [[outlier]]**: worth a closer look. The rule became popular through the statistician John Tukey’s work in the 1970s, and most software uses it.",
      {ex:"Clinic waits: Q1 = 8, Q3 = 15\nIQR = 15 − 8 = 7\n1.5 × IQR = 1.5 × 7 = 10.5\nLower fence = 8 − 10.5 = −2.5    (no wait is below it)\nUpper fence = 15 + 10.5 = 25.5   (41 is above it)\n\nSo the 41-minute wait is a potential outlier.", label:"Example: the fences", mono:true},
      "Some handbooks also use outer fences 3 IQRs beyond the quartiles. They call values beyond the inner fences **mild outliers** and values beyond the outer fences **extreme outliers**.",
      {h:"Your turn 2"},
      "Work out the IQR and the two fences for the delivery times (Q1 = 17, Q3 = 28). Which deliveries, if any, are beyond a fence? Compare with the answers on the next card."
    ]},
    {h:"Drawing a boxplot", body:[
      {ex:"IQR = 28 − 17 = 11\n1.5 × IQR = 16.5\nLower fence = 17 − 16.5 = 0.5\nUpper fence = 28 + 16.5 = 44.5\nThe 45-minute delivery is beyond the upper fence, only just.", label:"Answers to Your turn 2", mono:true},
      "A [[boxplot]] (also called a box-and-whisker plot) draws the five-number summary, with values beyond the fences shown as separate points:",
      {ol:[
        "Draw a number line with an even scale.",
        "Draw a box from Q1 to Q3, and a line across it at the median.",
        "Work out the fences.",
        "Draw each **whisker** (a line out from the box) to the most extreme data value that is still inside its fence.",
        "Mark any values beyond the fences as separate points."
      ]},
      {ex:"Clinic waits: box from 8 to 15, median line at 11\nLower whisker: from 8 down to 4 (the smallest wait; all are inside −2.5)\nUpper whisker: from 15 up to 22 (the largest wait inside 25.5)\nSeparate point: 41", label:"Example: the parts of the boxplot", mono:true},
      {fig:'<svg viewBox="0 0 340 256"><text class="s" x="170" y="16" text-anchor="middle">The 15 waiting times</text><circle class="d-lup" cx="46.7" cy="46" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="60" cy="46" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="66.7" cy="46" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="73.3" cy="46" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="73.3" cy="38" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="80" cy="46" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="86.7" cy="46" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="93.3" cy="46" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="100" cy="46" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="100" cy="38" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="113.3" cy="46" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="120" cy="46" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="140" cy="46" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="166.7" cy="46" r="3.3" stroke-width="1.5"/><circle class="d-lup" cx="293.3" cy="46" r="3.3" stroke-width="1.5"/><path class="d-ink" d="M46.7 122 L73.3 122" stroke-width="2"/><path class="d-ink" d="M120 122 L166.7 122" stroke-width="2"/><path class="d-ink" d="M46.7 113 L46.7 131" stroke-width="2"/><path class="d-ink" d="M166.7 113 L166.7 131" stroke-width="2"/><rect class="d-gold" x="73.3" y="104" width="46.7" height="36" stroke-width="2"/><path class="d-ink" d="M93.3 104 L93.3 140" stroke-width="3"/><circle class="d-rose" cx="293.3" cy="122" r="5" stroke-width="2"/><path class="d-soft" d="M190 70 L190 172" stroke-width="1.5" stroke-dasharray="4 3"/><text class="s" x="93.3" y="96" text-anchor="middle">median 11</text><text class="s" x="73.3" y="158" text-anchor="end">Q1 = 8</text><text class="s" x="120" y="158">Q3 = 15</text><text class="s" x="46.7" y="108" text-anchor="middle">4</text><text class="s" x="166.7" y="108" text-anchor="middle">22</text><text class="s" x="293.3" y="110" text-anchor="middle">41</text><text class="s" x="194" y="186">fence 25.5</text><text class="s" x="293.3" y="144" text-anchor="middle">outlier</text><path class="d-ink" d="M20 206 L320 206" stroke-width="1.5"/><path class="d-ink" d="M20 206 L20 211" stroke-width="1"/><text class="s" x="20" y="225" text-anchor="middle">0</text><path class="d-ink" d="M53.3 206 L53.3 211" stroke-width="1"/><path class="d-ink" d="M86.7 206 L86.7 211" stroke-width="1"/><text class="s" x="86.7" y="225" text-anchor="middle">10</text><path class="d-ink" d="M120 206 L120 211" stroke-width="1"/><path class="d-ink" d="M153.3 206 L153.3 211" stroke-width="1"/><text class="s" x="153.3" y="225" text-anchor="middle">20</text><path class="d-ink" d="M186.7 206 L186.7 211" stroke-width="1"/><path class="d-ink" d="M220 206 L220 211" stroke-width="1"/><text class="s" x="220" y="225" text-anchor="middle">30</text><path class="d-ink" d="M253.3 206 L253.3 211" stroke-width="1"/><path class="d-ink" d="M286.7 206 L286.7 211" stroke-width="1"/><text class="s" x="286.7" y="225" text-anchor="middle">40</text><path class="d-ink" d="M320 206 L320 211" stroke-width="1"/><text class="s" x="170" y="244" text-anchor="middle">minutes waited</text></svg>', alt:"A dot plot of the 15 waiting times above a boxplot on the same 0 to 45 minute scale. The box runs from Q1 = 8 to Q3 = 15 with a thick line at the median, 11. The left whisker reaches 4 and the right whisker reaches 22. A dashed vertical line marks the upper fence at 25.5, and the value 41 beyond it is drawn as a separate point labeled outlier.", cap:"The boxplot of the clinic waits, drawn under the dot plot so you can see which values make each part."},
      {h:"Your turn 3"},
      "Draw a boxplot of the 11 delivery times on paper. Use a number line from 10 to 50, with a mark every 5 minutes. Label Q1, the median and Q3. Then compare with the description on the next card."
    ]},
    {h:"Reading a boxplot", body:[
      {h:"Answer to Your turn 3"},
      "Your drawing should have a box from 17 to 28 with a line at 21. The lower whisker goes from 17 down to 12. The upper whisker goes from 28 up to **30**, not 45, because 30 is the largest delivery inside the fence of 44.5. The 45 is a separate point just past the end of the whisker.",
      "When you read a boxplot, start in the middle and work outward:",
      {list:[
        "**The median line**: the center.",
        "**The length of the box** (the IQR): the spread of the middle half.",
        "**Balance**: a longer upper whisker and a longer upper half of the box suggest right skew; a longer lower part suggests left skew.",
        "**Separate points**: potential outliers, worth checking (Lesson 2 showed what to do)."
      ]}
    ]},
    {h:"The five numbers in a spreadsheet", body:[
      {h:"Your turn 4"},
      "On a new sheet (a spreadsheet app, or the Practice sheet linked below), type the 11 delivery times (12, 15, 17, 18, 20, 21, 23, 25, 28, 30, 45) in A2 to A12. Then type these formulas in C2 to C8:",
      {ex:"C2:  =MIN(A2:A12)\nC3:  =QUARTILE.EXC(A2:A12,1)\nC4:  =MEDIAN(A2:A12)\nC5:  =QUARTILE.EXC(A2:A12,3)\nC6:  =MAX(A2:A12)\nC7:  =C3-1.5*(C5-C3)\nC8:  =C5+1.5*(C5-C3)", label:"Type these", mono:true},
      {lab:"practice", t:"Your turn 4: a five-number summary and fences (practice sheet)"},
      {ex:"C2:  12\nC3:  17\nC4:  21\nC5:  28\nC6:  45\nC7:  0.5\nC8:  44.5", label:"Expected result", mono:true},
      "C7 and C8 are the fences. `C5-C3` is the IQR; the parentheses make the spreadsheet work it out before multiplying by 1.5. Now change C3 and C5 to `QUARTILE.INC`. Q1 becomes 17.5 and Q3 26.5, and the upper fence moves to 40: with this method, the 45 is clearly beyond it. Quartile methods can decide whether a borderline value is flagged."
    ]},
    {h:"What a boxplot hides", body:[
      "A boxplot is compact, which makes it excellent for comparing groups side by side (Lesson 9). But it throws information away:",
      {list:[
        "**Shape details.** It can’t show two peaks: a [[bimodal]] data set and a flat one can have the same box.",
        "**How many values there are.** A boxplot of 6 values looks as convincing as one of 6,000. Show the dots too (as in the figure above), or give the number of values."
      ]},
      "The 1.5 × IQR rule is a first check, not proof. For data from a normal distribution, the fences are about 2.7 SDs from the mean, and about 0.7% of values land beyond them by chance. So a data set of 10,000 normal values will show about 70 “outliers” that are completely ordinary.",
      "You will also meet two styles of boxplot. Some draw the whiskers all the way to the minimum and maximum, with no separate points. Others, like the one in this lesson, stop at the fences. Check which style a chart uses before you read its whiskers as the extremes.",
      {tip:"Recent versions of Excel have a **Box and Whisker** chart (Insert → Insert Statistic Chart). To change its quartile method, right-click the box, choose **Format Data Series**, and look under **Series Options** for **Quartile Calculation**: inclusive or exclusive median. In other apps, draw the boxplot yourself from the five numbers; it is quick on paper."},
      {key:"A boxplot draws the five-number summary and marks values beyond the 1.5 × IQR fences. A point beyond a fence is “worth a look”, not “wrong”. When there are only a few values, show the dots too."}
    ]}
   ],
   try:[
    {id:"t3u5-l3-x3", after:4, type:"number", q:"For a set of delivery times, Q1 = 20 minutes and Q3 = 32 minutes. Using the 1.5 × IQR rule, what is the **upper fence**?", answer:50, tol:0, unit:"minutes", why:"The IQR is 32 − 20 = 12, and 1.5 × 12 = 18. Add this to Q3: 32 + 18 = 50 minutes. If a delivery takes longer than 50 minutes, the boxplot shows it as a separate point.", wrongs:[
      {v:44, tol:0, why:"You added only 1 × IQR to Q3. The rule uses 1.5 × IQR: 1.5 × 12 = 18."},
      {v:38, tol:0, why:"You added 1.5 × IQR to Q1. For the upper fence, start from Q3."},
      {v:18, tol:0, why:"You found 1.5 × IQR, which is 18. Now add it to Q3 to get the fence."},
      {v:68, tol:0, why:"You added 3 × IQR to Q3. That gives the outer fence for “extreme outliers”. The usual boxplot fence uses 1.5 × IQR."}
    ], hint2:"IQR first, then multiply by 1.5, then add to Q3."},
    {id:"t3u5-l3-x5", after:4, type:"order", q:"Put these steps for working out a boxplot’s whiskers and outlier points in order. Each step needs the result of the one before.", items:[
      {t:"Sort the data", why:"You need the values in order before you can find the median, the quartiles and the extremes."},
      {t:"Find Q1 and Q3", why:"You find the quartiles in the sorted data, and you need them for the IQR."},
      {t:"Calculate the IQR (Q3 − Q1)", why:"You need both quartiles to calculate the IQR, and you need the IQR for the fences."},
      {t:"Work out the fences: Q1 − 1.5 × IQR and Q3 + 1.5 × IQR", why:"You need the IQR to work out the fences. The fences then decide how far the whiskers may reach."},
      {t:"Draw whiskers to the most extreme values inside the fences, and plot anything beyond them as points", why:"This step comes last, because you need the fences to tell which values are inside them and which are beyond."}
    ]},
    {id:"t3u5-l3-x6", after:4, type:"sort", q:"For the clinic data, Q1 = 8, Q3 = 15 and the fences are −2.5 and 25.5 minutes. If each of these new waits were added, would the boxplot draw it as a separate point? (Assume the quartiles don’t change.)", buckets:["Beyond a fence: drawn as a point","Inside the fences: within a whisker"], items:[
      {t:"26 minutes", b:0, why:"The upper fence is 25.5, and 26 is just above it. The boxplot shows this wait as a separate point."},
      {t:"25 minutes", b:1, why:"25 is just below the upper fence of 25.5, so the upper whisker would get longer to reach it."},
      {t:"1 minute", b:1, why:"The lower fence is −2.5, so every real wait of zero minutes or more is above it."},
      {t:"60 minutes", b:0, why:"60 minutes is far beyond the upper fence of 25.5, so this wait is clearly a potential outlier."},
      {t:"19 minutes", b:1, why:"19 minutes is well inside the fences, between Q3 and the end of the whisker."}
    ]},
    {id:"t3u5-l8-x1", after:4, type:"number", q:"Eight bus trips took 14, 16, 17, 18, 19, 21, 22, 35 minutes. By the textbook method, Q1 = 16.5 and Q3 = 21.5. Where does the **upper whisker** end?", answer:22, tol:0, unit:"minutes", hint2:"Work out the upper fence first. Then find the largest trip that is not above it.", why:"The IQR is 21.5 − 16.5 = 5, and 1.5 × 5 = 7.5. So the upper fence is 21.5 + 7.5 = 29. The longest trip inside the fence took 22 minutes, so the whisker ends there. The 35 is a separate point.", wrongs:[
      {v:35, tol:0, why:"35 is the maximum, but it’s beyond the upper fence (29). The whisker stops at the largest value inside the fence, which is 22."},
      {v:29, tol:0, why:"29 is the fence, and no trip took 29 minutes. The whisker stops at a real data value inside the fence, which is 22."},
      {v:21.5, tol:0, why:"21.5 is Q3, where the box ends. The whisker goes on from the box to 22."}
    ]},
    {id:"t3u5-l3-x7", after:5, type:"mcq", q:"Ana compares two boxplots that look identical: same median, same box, same whiskers. What could still be very different about the two data sets?", options:[
      {t:"Their shapes and their numbers of values could differ.", ok:true, why:"A boxplot shows only five numbers and the outliers. One data set could have two peaks and the other only one, or one could have many more values, and you wouldn’t see it. It helps to show the dots or n too."},
      {t:"Their medians could be different.", why:"The line inside the box is the median, so identical boxplots have identical medians."},
      {t:"Their interquartile ranges could be different.", why:"The length of the box is the IQR, so identical boxes have identical IQRs."},
      {t:"Nothing: identical boxplots always mean identical data.", why:"Many different data sets can have the same five-number summary."}
    ]},
    {id:"t3u5-l3-x8", after:5, type:"explain", q:"A delivery company’s times have the five-number summary 12, 17, 21, 28, 45 minutes, and the 45 is beyond the upper fence. Write a short report for a manager: what the boxplot shows, and what you would check next.", model:"The typical delivery took 21 minutes (the median), and the middle half took between 17 and 28 minutes, an IQR of 11. The fastest took 12 minutes. The upper part of the box and whisker is longer than the lower part, which suggests a slight right skew. One delivery took 45 minutes, beyond the upper fence of 44.5, so it is a potential outlier. It is only just beyond the fence, so I would check the record for that delivery: was it a typing error, a different kind of order, or a real delay worth fixing? With only 11 deliveries, I would also show the individual times.", points:["Gives the median and the middle half (Q1 to Q3, or the IQR) with numbers", "Mentions the shape or the balance of the plot", "Names the 45 as a potential outlier beyond the fence, not as an error", "Says what to check next, such as the original record, and notes the small number of values"]}
   ],
   apply:{intro:"Draw a boxplot of your own numbers.", tasks:[
     {t:"Boxplot of your own data", app:{all:[
       "Open the sheet with your own numbers from Lesson 1.",
       "In seven empty cells, find the five-number summary and the two fences with the formulas from Your turn 4, using your own range.",
       "Draw the boxplot on paper with an even scale. Mark any values beyond the fences as separate points.",
       "Optional, in recent desktop Excel: select your values and choose **Insert → Insert Statistic Chart → Box and Whisker**. Compare its whiskers and points with your drawing."
     ]}, appNote:"Apple Numbers has no QUARTILE.EXC; use `QUARTILE` (the inclusive method) and say so.", write:"My five numbers… My fences… Values beyond the fences, and what they might be…"}
   ], proof:"A five-number summary, fences and a hand-drawn boxplot of your own data, with any potential outliers named."},
   read:[
     {book:"ostat", where:"Chapter 2, Section 2.4 “Box Plots”"},
     {book:"openintro", where:"Chapter 2, Section 2.1.5 “Box plots, quartiles, and the median”"}
   ]
  },
  /* ===================== LESSON 7 · Choosing a summary ===================== */
  {id:"t3u5-l9", title:"Choosing a summary that fits the data", minutes:90,
   hook:{q:"You delete the one 41-minute wait from our practice clinic’s 15 waits. Which summary do you think will change the most?", options:["The median","The interquartile range (IQR)","The standard deviation","None of them will change much"], answer:2, reveal:"**The standard deviation.** It falls from 9.0 to 4.9 minutes, almost half. The median moves from 11 to 10.5, and the IQR hardly changes. You will check this yourself in a moment. Summaries that hardly react to a few extreme values are called robust, and this lesson shows when to use them."},
   goals:[
     "Show, with numbers, which summaries react strongly to one extreme value",
     "Choose the right pair to report: mean with SD, or median with IQR",
     "Calculate a trimmed mean, and round results honestly",
     "Avoid common misreadings of spread"
   ],
   learn:[
    {h:"One value, two kinds of summary", body:[
      {lead:"Some summaries use the size of every value. Others only use the order. The difference matters as soon as one value is extreme."},
      "Here are the clinic waits with and without the one 41-minute wait:",
      {table:[["Summary","All 15 waits","Without the 41"],["Mean","13.1","11.1"],["Median","11","10.5"],["Range","37","18"],["Standard deviation","9.0","4.9"],["IQR (textbook method)","7","6"]]},
      "One value roughly halved the SD and the range, but hardly moved the median and the IQR. A summary that changes little when a few values are extreme is called a [[robust-statistic|robust statistic]]. The median and the IQR are robust, because they depend on the order of the values, not their sizes. The mean, the SD and the range are not robust.",
      "Neither kind is wrong. They answer different questions. The SD says “waits were very unpredictable, partly because of one long one.” The IQR says “the middle half of the patients waited within a 7-minute band.”"
    ]},
    {h:"Check it: the summaries without the 41", body:[
      {h:"Your turn 1"},
      "Open your clinic sheet (waits in A2:A16). If the waits are gone, type them in A2:A16 again: 4, 6, 7, 8, 8, 9, 10, 11, 12, 12, 14, 15, 18, 22, 41. In the Practice sheet, tap **+ Row** until you can see row 16, and **+ Column** three times so you can see column I.",
      "Next, put the 14 waits **without** the 41 in column G. You don’t need to type them again. In G2 type `=A2`, which shows the value in A2. Copy G2 down to G15 (in the Practice sheet: select G2, type 13 in the **rows** box, and tap **Copy down ↓**). G2 to G15 now show A2 to A15: every wait except the 41 in A16. Then type these in I2 to I6:",
      {ex:"I2:  =AVERAGE(G2:G15)\nI3:  =MEDIAN(G2:G15)\nI4:  =MAX(G2:G15)-MIN(G2:G15)\nI5:  =STDEV.S(G2:G15)\nI6:  =QUARTILE.EXC(G2:G15,3)-QUARTILE.EXC(G2:G15,1)", label:"Type these", mono:true},
      {lab:"practice", t:"Your turn 1: the summaries without the 41 (practice sheet)"},
      {ex:"I2:  11.142…\nI3:  10.5\nI4:  18\nI5:  4.881…\nI6:  6.5", label:"Expected result", mono:true},
      "The IQR is 6.5 rather than the textbook’s 6, because QUARTILE.EXC uses a different method (Lesson 5). Either way, it hardly moved from 7."
    ]},
    {h:"Which pair to report", body:[
      "A center and a spread belong together. These pairs match:",
      {table:[["The data look like…","Report","Why"],["Roughly symmetric, no strong outliers","Mean and SD","Uses all the information; for roughly normal data the 68–95–99.7 rule helps readers"],["Skewed, or with outliers","Median and IQR (or the two quartiles)","Both are robust; they describe the typical case"],["Only a few values","The values themselves, or a dot plot","With five numbers, a summary hides more than it shows"]]},
      {ex:"Clinic waits (15 patients): median 11 minutes (quartiles 8 and 15); one patient waited 41 minutes.\nExam scores (120 students, roughly symmetric): mean 64.8 (SD 11.2).", label:"Example: two honest summaries (practice data)", mono:true},
      {tip:"When readers might not know your data are skewed, give both centers: “mean 13.1, median 11”. The gap itself tells them there is a long tail."},
      {h:"Your turn 2"},
      "The 20 call lengths are skewed right. Run this program to see both pairs. `q[0]` means the first item in the list `q`, and `q[2]` the third, because Python counts list places from 0.",
      {code:['import statistics','calls = [1, 2, 2, 3, 3, 3, 4, 4, 5, 5, 6, 7, 7, 8, 9, 11, 12, 15, 19, 26]','print(statistics.mean(calls), statistics.stdev(calls))','q = statistics.quantiles(calls, n=4)','print(statistics.median(calls), q)','print(q[2] - q[0])'].join("\n"), lang:"py", label:"which_pair.py", pylab:"pl-hello"},
      {ex:"7.6 6.361065782927955\n5.5 [3.0, 5.5, 10.5]\n7.5", label:"Output", mono:true},
      "The mean and SD say “7.6 minutes, give or take 6.4”, which suggests that most calls last between about 1 and 14 minutes. The median and IQR say “a typical call is 5.5 minutes, and the middle half last 3 to 10.5 minutes”. For these skewed data, the second pair describes a typical call better."
    ]},
    {h:"A middle path: the trimmed mean", body:[
      "A **[[trimmed-mean|trimmed mean]]** drops a fixed share of the smallest and largest values, then takes the mean of the rest. Some sports judging drops the highest and lowest scores for the same reason. A trimmed mean reacts less to extremes than the mean, but it uses more of the data than the median.",
      {ex:"Clinic waits: drop the smallest (4) and the largest (41).\nThe other 13 add up to 197 − 4 − 41 = 152.\nTrimmed mean = 152 ÷ 13 ≈ 11.7", label:"Example: dropping one value from each end", mono:true},
      "Spreadsheets have a function for it: `=TRIMMEAN(range, share)`. The share is the **total** you want to drop, from both ends together. `=TRIMMEAN(A2:A16,0.2)` asks to drop 20% of 15 values, which is 3. The function rounds this down to an even number, 2, so it drops one value from each end.",
      {h:"Your turn 3"},
      "TRIMMEAN works in Excel, Google Sheets, LibreOffice, Numbers and the Practice sheet. In your clinic sheet, type `=TRIMMEAN(A2:A16,0.2)`. Then type `=TRIMMEAN(A2:A16,0.4)`, which drops 6 values (3 from each end).",
      {lab:"practice", t:"Your turn 3: two trimmed means (practice sheet)"},
      {ex:"=TRIMMEAN(A2:A16,0.2)   11.69…\n=TRIMMEAN(A2:A16,0.4)   11", label:"Expected result", mono:true},
      "The second one is the mean of the middle 9 waits: 8, 8, 9, 10, 11, 12, 12, 14, 15. Check it with your calculator: they add up to 99, and 99 ÷ 9 = 11."
    ]},
    {h:"Round honestly", body:[
      "A mean of 13.1333 minutes claims more precision than 15 waiting times can give. 13.1 or 13 is enough. A common rule of thumb is to report at most one more decimal place than the raw data have.",
      "Formatting a cell to show one decimal place only **hides** the extra digits; the cell still holds 13.1333…, and later formulas use it. The function `ROUND(value, places)` really rounds the number. Use it when a rounded result will be reused or exported.",
      {lab:"fl-round", t:"Practice: round a result with ROUND (Formula Lab)"},
      {h:"Your turn 4"},
      "In your clinic sheet (waits in A2:A16), type `=ROUND(AVERAGE(A2:A16),1)` and `=ROUND(STDEV.S(A2:A16),1)`.",
      {lab:"practice", t:"Your turn 4: round the mean and the SD (practice sheet)"},
      {ex:"13.1\n9", label:"Expected result", mono:true},
      "The SD may show as 9, not 9.0: most apps don’t show a final zero after the decimal point. In a report, write “SD 9.0 minutes” to show you rounded to one place."
    ]},
    {h:"Common misreadings of spread", body:[
      {list:[
        "**“A bigger sample gives a smaller SD.”** No. The SD describes how varied the individuals are, and collecting more people doesn’t make them more alike. What shrinks with more data is the uncertainty in the **mean**, called the [[standard-error|standard error]]. Unit 7, “Samples, uncertainty and inference”, explains it.",
        "**“The robust summary is always better.”** No. If you need a total, such as the water a whole village will use, you need the mean: mean × number of households = total. Choose the summary that answers the question.",
        "**“Remove the outlier, and the problem is gone.”** Only if you have checked it is a mistake. Otherwise keep it, choose robust summaries, and report it."
      ]},
      {key:"Pick the pair that suits the shape: mean and SD for roughly symmetric data, median and IQR for skewed data or data with outliers. Round to a precision your data can support, and say what you did."}
    ]}
   ],
   try:[
    {id:"t3u5-l2-x3", after:1, type:"sort", q:"Sione adds one very large value to a data set of 20 delivery times. Which summaries are likely to change **a lot**, and which **hardly at all**?", buckets:["Changes a lot","Hardly changes"], items:[
      {t:"Mean", b:0, why:"The mean uses the size of every value, so one huge value pulls it up."},
      {t:"Standard deviation", b:0, why:"The SD squares the deviation of the new value, so one extreme value can make it much bigger."},
      {t:"Range", b:0, why:"The range is the largest value minus the smallest. A new largest value changes it directly."},
      {t:"Median", b:1, why:"The median depends only on the order of the values. One extra value moves it by half a step at most."},
      {t:"Interquartile range", b:1, why:"The IQR ignores the top and bottom quarters, so one extreme value hardly affects Q1 and Q3."}
    ]},
    {id:"t3u5-l2-x5", after:2, type:"match", q:"Match each data set to the summary that describes it best.", pairs:[
      ["Household incomes in a region, strongly skewed right","Median and IQR","These incomes are skewed. The median and IQR describe the typical household, and the very rich don’t pull them up."],
      ["Heights of 500 adult women, roughly symmetric","Mean and SD","These heights are symmetric and have no strong outliers, so the mean and SD work well. They use all the information in the data."],
      ["Four measurements from a first small test","List the values","There are only four values, so you can show them all. A summary would hide more than it shows."],
      ["Favorite type of library event (talks, films, crafts)","Mode and percentages","These are categories without an order, so they have no mean or SD. Report the most common one and the percentages."]
    ]},
    {id:"t3u5-l2-x7", after:2, type:"explain", q:"Clinic waiting times are skewed right, with one patient who waited 41 minutes. A report gives them as “mean 13.1 minutes, SD 9.0”. Explain why the median and interquartile range would be a better pair here.", hint:"Think about what happens to each summary if the 41-minute wait is removed.", model:"The mean and SD use the size of every value, so one long wait pulls the mean up and, because its deviation is squared, makes the SD much bigger. Removing the 41-minute wait cuts the mean from 13.1 to 11.1 and nearly halves the SD, from 9.0 to 4.9. The median and IQR depend only on the order of the values and ignore the top and bottom quarters, so they barely move (11 to 10.5, and 7 to 6). For skewed data with outliers they describe the typical patient fairly.", points:["Says the mean and SD are pulled by extreme values", "Uses the numbers to show how much one value changes them", "Says the median and IQR are robust (based on order, ignore the extremes)", "Concludes median and IQR suit skewed data; mean and SD suit symmetric data"]},
    {id:"t3u5-l9-x1", after:3, type:"number", q:"Seven judges give a diver these scores: 6.5, 7.0, 7.0, 7.5, 7.5, 8.0, 9.5. The competition drops the highest and lowest score and takes the mean of the rest. What is the diver’s score?", answer:7.4, tol:0.001, unit:"points", hint2:"Cross out 6.5 and 9.5, then find the mean of the five scores left.", why:"Without 6.5 and 9.5, the scores are 7.0, 7.0, 7.5, 7.5 and 8.0. They add up to 37, and 37 ÷ 5 = 7.4.", wrongs:[
      {v:7.571, tol:0.01, why:"You took the mean of all seven scores (53 ÷ 7). The competition drops the highest and the lowest score first."},
      {v:7.5, tol:0.001, why:"7.5 is the median. Here you need the mean of the five middle scores: 37 ÷ 5 = 7.4."},
      {v:5.286, tol:0.01, why:"You divided the total of the five scores (37) by 7. Two scores were dropped, so divide by 5."}
    ]},
    {id:"t3u5-l9-x2", after:4, type:"mcq", q:"Priya’s cell shows 13.1 after she formatted it to one decimal place. A formula elsewhere multiplies that cell by 1,000 and shows 13,133.3. Why?", options:[
      {t:"Formatting only hides digits; the cell still holds 13.1333…", ok:true, why:"Priya’s cell shows a rounded number, but it still holds the full value. With `ROUND(…,1)`, the value would really change to 13.1, and the product would be 13,100."},
      {t:"Multiplying by 1,000 adds extra decimal places", why:"Multiplying by 1,000 only moves the decimal point. The extra digits were already in the cell, but the formatting hid them."},
      {t:"The spreadsheet made an arithmetic mistake", why:"The spreadsheet calculated correctly with the value that the cell really holds, 13.1333…"},
      {t:"Formatting to one decimal place rounds the value down", why:"Formatting changes only what you see. The value in the cell stays the same."}
    ]}
   ],
   apply:{intro:"Choose and write an honest summary of your own data.", tasks:[
     {t:"Two pairs, one choice", app:{all:[
       "Open the sheet with your own numbers from Lesson 1.",
       "Find the mean and SD, and the median and IQR, with the formulas from this lesson.",
       "Remove your most extreme value (in a copy of the column) and find all four again.",
       "Decide which pair suits your data, using the shape from Lesson 2 and what happened without the extreme value."
     ]}, write:"Mean and SD… Median and IQR… Without the extreme value… My choice and why…"},
     {t:"Write two honest summary sentences", how:[
       "Write one sentence about your data with the pair you chose, rounded sensibly, and with the number of values.",
       "If you have an unusual value, mention it in the sentence, as in the clinic example."
     ], write:"My summary sentence…"}
   ], proof:"Both summary pairs for your own data, with and without the extreme value, and one honest summary sentence."},
   read:[
     {book:"ostat", where:"Chapter 2, Section 2.5 “Measures of the Center of the Data” and Section 2.7 “Measures of the Spread of the Data”"},
     {book:"openintro", where:"Chapter 2, Section 2.1.6 “Robust statistics”"}
   ]
  },
  /* ===================== LESSON 8 · z-scores ===================== */
  {id:"t3u5-l4", title:"z-scores: comparing values on different scales", minutes:85,
   hook:{q:"Amara scored 78 in chemistry, where the class mean was 70 with SD 8, and 85 in history, where the mean was 80 with SD 10. Compared with her classmates, in which subject did she do better?", options:["History, because 85 is higher than 78","Chemistry","Equally well in both","It can’t be compared, because the tests are different"], answer:1, reveal:"**Chemistry.** Her 78 is 8 points, exactly **1 standard deviation**, above the chemistry mean. Her 85 is 5 points, half a standard deviation, above the history mean. Measuring distance in standard deviations, a [[z-score]], lets you compare positions on different scales. This lesson shows how."},
   goals:[
     "Calculate a z-score, and read its sign and size",
     "Go back from a z-score to the original units",
     "Calculate a column of z-scores in a spreadsheet and in Python",
     "Explain the limits of z-scores for skewed data and for finding outliers"
   ],
   learn:[
    {h:"Standing out: the z-score", body:[
      {lead:"A z-score turns “how far from average” into one shared unit: standard deviations."},
      "The [[z-score]] of a value says how many standard deviations it is above or below the mean. Subtract the mean, then divide by the SD:",
      {ex:"z = (value − mean) ÷ SD\n\nChemistry: (78 − 70) ÷ 8  = 8 ÷ 8  = 1.0\nHistory:   (85 − 80) ÷ 10 = 5 ÷ 10 = 0.5", label:"The formula, with Amara’s scores", mono:true},
      {fig:'<svg viewBox="0 0 340 290"><text x="20" y="22">Chemistry: mean 70, SD 8</text><path class="d-ink" d="M35.6 52 L304.4 52" stroke-width="1.5"/><path class="d-ink" d="M58 52 L58 57" stroke-width="1"/><text class="s" x="58" y="71" text-anchor="middle">54</text><path class="d-ink" d="M114 52 L114 57" stroke-width="1"/><text class="s" x="114" y="71" text-anchor="middle">62</text><path class="d-ink" d="M170 52 L170 57" stroke-width="1"/><text class="s" x="170" y="71" text-anchor="middle">70</text><path class="d-ink" d="M226 52 L226 57" stroke-width="1"/><text class="s" x="226" y="71" text-anchor="middle">78</text><path class="d-ink" d="M282 52 L282 57" stroke-width="1"/><text class="s" x="282" y="71" text-anchor="middle">86</text><circle class="d-rose" cx="226" cy="52" r="6" stroke-width="2"/><text class="s" x="226" y="40" text-anchor="middle">78 (z = 1)</text><text x="20" y="114">History: mean 80, SD 10</text><path class="d-ink" d="M35.6 144 L304.4 144" stroke-width="1.5"/><path class="d-ink" d="M58 144 L58 149" stroke-width="1"/><text class="s" x="58" y="163" text-anchor="middle">60</text><path class="d-ink" d="M114 144 L114 149" stroke-width="1"/><text class="s" x="114" y="163" text-anchor="middle">70</text><path class="d-ink" d="M170 144 L170 149" stroke-width="1"/><text class="s" x="170" y="163" text-anchor="middle">80</text><path class="d-ink" d="M226 144 L226 149" stroke-width="1"/><text class="s" x="226" y="163" text-anchor="middle">90</text><path class="d-ink" d="M282 144 L282 149" stroke-width="1"/><text class="s" x="282" y="163" text-anchor="middle">100</text><circle class="d-lup" cx="198" cy="144" r="6" stroke-width="2"/><text class="s" x="198" y="132" text-anchor="middle">85 (z = 0.5)</text><text x="20" y="206">Both on one scale: z-scores</text><path class="d-ink" d="M35.6 236 L304.4 236" stroke-width="1.5"/><path class="d-ink" d="M58 236 L58 241" stroke-width="1"/><text class="s" x="58" y="255" text-anchor="middle">−2</text><path class="d-ink" d="M114 236 L114 241" stroke-width="1"/><text class="s" x="114" y="255" text-anchor="middle">−1</text><path class="d-ink" d="M170 236 L170 241" stroke-width="1"/><text class="s" x="170" y="255" text-anchor="middle">0</text><path class="d-ink" d="M226 236 L226 241" stroke-width="1"/><text class="s" x="226" y="255" text-anchor="middle">+1</text><path class="d-ink" d="M282 236 L282 241" stroke-width="1"/><text class="s" x="282" y="255" text-anchor="middle">+2</text><circle class="d-rose" cx="226" cy="236" r="6" stroke-width="2"/><circle class="d-lup" cx="198" cy="236" r="6" stroke-width="2"/><text class="s" x="226" y="224" text-anchor="middle">chem</text><text class="s" x="194" y="224" text-anchor="end">hist</text><text class="s" x="170" y="276" text-anchor="middle">standard deviations from the mean</text></svg>', alt:"Three aligned number lines. Chemistry, mean 70, SD 8, with tick marks at 54, 62, 70, 78, 86 and Amara’s 78 marked at z = 1. History, mean 80, SD 10, with tick marks at 60, 70, 80, 90, 100 and her 85 marked at z = 0.5. A third line in z-scores from −2 to +2 shows chemistry at +1 and history at +0.5.", cap:"Lining the scales up by standard deviations shows that the chemistry score stands further above its class."},
      {list:[
        "**The sign** says which side of the mean: positive is above, negative is below, zero is exactly at the mean.",
        "**The size** says how far, in SDs. A z of 2 is twice as far from the mean as a z of 1.",
        "**No units.** You divide points by points, or minutes by minutes. So you can compare z-scores from completely different measurements."
      ]},
      "Turning values into z-scores is called **standardizing** them.",
      {h:"Your turn 1"},
      "Kenji scored 72 on a math test (class mean 60, SD 8) and 30 on a spelling test (class mean 25, SD 2). Work out both z-scores with your calculator. On which test did he stand out more? Compare with the answers on the next card."
    ]},
    {h:"Back to the original units", body:[
      {ex:"Math:     (72 − 60) ÷ 8 = 12 ÷ 8 = 1.5\nSpelling: (30 − 25) ÷ 2 = 5 ÷ 2  = 2.5\nHe stood out more on spelling: 2.5 SDs above the mean, against 1.5.", label:"Answers to Your turn 1", mono:true},
      "If you got 12 and 5, you stopped after subtracting. Divide by the SD to get the distance in SDs.",
      "You can also go the other way. To find the value that has a given z-score, reverse the formula:",
      {ex:"value = mean + z × SD\n\nHeights: mean 165 cm, SD 7 cm. Which height has z = −1.5?\n165 + (−1.5 × 7) = 165 − 10.5 = 154.5 cm", label:"Example: from z back to a value", mono:true},
      {h:"Your turn 2"},
      "Bags of rice have mean weight 1,000 g and SD 5 g. Which weight has z = −2? Which has z = 1.4? Compare with the answers on the next card."
    ]},
    {h:"z-scores in a spreadsheet", body:[
      {ex:"z = −2:   1,000 + (−2 × 5)  = 1,000 − 10 = 990 g\nz = 1.4:  1,000 + (1.4 × 5) = 1,000 + 7  = 1,007 g", label:"Answers to Your turn 2", mono:true},
      "In a spreadsheet, work out the mean and the SD once, in two cells. Then point every row at those two cells. Lock them with `$` so they stay fixed when you copy the formula down:",
      {ex:"Values in A2:A16, mean in D1, SD in D2.\n\nIn B2:  =(A2-$D$1)/$D$2\nCopy B2 down to B16.", label:"A column of z-scores", mono:true},
      "The parentheses make the spreadsheet subtract before it divides. `A2` has no `$`, so it changes to A3, A4… as you copy down; `$D$1` and `$D$2` stay the same. The function `=STANDARDIZE(A2,$D$1,$D$2)` does the same calculation.",
      {lab:"fl-abs", t:"Practice: lock a cell with $ before copying down (Formula Lab)"},
      {h:"Your turn 3"},
      "Your Lesson 1 clinic sheet uses column D for the bins, so start a new sheet (in the Practice sheet: clear it, then tap **+ Row** four times). Type our practice clinic’s 15 waits in A2:A16: 4, 6, 7, 8, 8, 9, 10, 11, 12, 12, 14, 15, 18, 22, 41. In D1 type `=AVERAGE(A2:A16)` and in D2 type `=STDEV.S(A2:A16)`. In B2 type `=(A2-$D$1)/$D$2` and copy it down to B16 (in the Practice sheet: select B2, type 14 in the **rows** box, and tap **Copy down ↓**).",
      {lab:"practice", t:"Your turn 3: a column of z-scores (practice sheet)"},
      {ex:"B2   (the 4):    −1.011…\nB10  (the 12):   −0.125…\nB16  (the 41):    3.085…", label:"Expected result", mono:true},
      "Now type `=AVERAGE(B2:B16)` in an empty cell. It shows 0, or a tiny number written with an e, such as 1.18424e-16 (other apps may show 1.18E-16). The e-16 means “move the decimal point 16 places to the left”, so this is 0.000000000000000118…: a number extremely close to 0. It is a rounding leftover. The z-scores of any data set average to zero. This makes a good check: if yours don’t, a reference slipped when you copied the formula down."
    ]},
    {h:"Reading z-scores sensibly", body:[
      "For roughly normal data, the 68–95–99.7 rule from Lesson 4 tells you how unusual a z-score is. About 95% of values have z between −2 and +2. A z beyond ±3 (more than 3 above or below) is rare: about 3 in 1,000. That is why some reports flag values with z beyond ±2 or ±3. Those cut-offs are conventions, not laws.",
      "You will sometimes see this written with bars: **|z| > 3**. The bars mean “the size of z without its sign”, so |−3.5| is 3.5 and |z| > 3 means “z above 3 or below −3”.",
      "For skewed data, the same z means different things on the two sides. In the clinic data, the 41-minute wait has z ≈ **3.1**, while the shortest wait, 4 minutes, has z ≈ **−1.0**. A long tail to the right allows big positive z-scores; the floor at zero makes big negative ones impossible. For skewed data, percentiles usually describe a value’s position better.",
      {tip:"Use the same SD for every z-score you compare. A z-score built with the sample SD (STDEV.S) is a little smaller than one built with the population SD (STDEV.P)."},
      {h:"Your turn 4"},
      "Here is the same z-score calculation in Python. Run it.",
      {code:['import statistics','waits = [4, 6, 7, 8, 8, 9, 10, 11, 12, 12, 14, 15, 18, 22, 41]','mean = statistics.mean(waits)','sd = statistics.stdev(waits)','print(mean, sd)','print((41 - mean) / sd)','print((4 - mean) / sd)'].join("\n"), lang:"py", label:"zscores.py", pylab:"pl-hello"},
      {ex:"13.133333333333333 9.030635689273538\n3.0857923656212045\n-1.011372138971543", label:"Output", mono:true},
      "Now add a line yourself that prints the z-score of an 11-minute wait, rounded to 2 decimal places: `print(round((11 - mean) / sd, 2))`. The new last line should be `-0.24`."
    ]},
    {h:"Two outlier rules that can disagree", body:[
      "There are two common ways to flag outliers: the 1.5 × IQR fences from Lesson 6, and a z-score cut-off such as “z beyond ±3”. They don’t always agree.",
      "The z-score rule has a weakness. An extreme value pulls the mean toward it and makes the SD bigger, and both changes shrink its own z-score. In small data sets this is serious. With 10 values, no value can have a z-score above about 2.85 or below −2.85 (with the sample SD), however extreme it is. So “flag z beyond ±3” can never flag anything in 10 values. This problem is called **masking**. The IQR fences don’t have it, because quartiles are robust.",
      {key:"Use z-scores to compare positions on different scales. To look for outliers, prefer the 1.5 × IQR fences or a plot, especially in small or skewed data sets."}
    ]}
   ],
   try:[
    {id:"t3u5-l4-x1", after:2, type:"number", q:"A test has mean 50 and standard deviation 8. What is the z-score of a score of 62?", answer:1.5, tol:0.01, unit:"", why:"z = (62 − 50) ÷ 8 = 12 ÷ 8 = 1.5. So a score of 62 is one and a half standard deviations above the mean.", wrongs:[
      {v:12, tol:0.01, why:"You found the distance from the mean in points, which is 12. Divide it by the SD (8) to get the number of standard deviations."},
      {v:-1.5, tol:0.01, why:"62 is above the mean, so the z-score is positive. Subtract the mean from the value, not the other way round."},
      {v:7.75, tol:0.01, why:"You divided 62 by 8. Subtract the mean first: (62 − 50) ÷ 8."}
    ], hint2:"Subtract the mean, then divide by the SD."},
    {id:"t3u5-l4-x3", after:2, type:"number", q:"Heights in a group have mean 170 cm and SD 8 cm. What height has a z-score of −1.5?", answer:158, tol:0.05, unit:"cm", why:"Start at the mean and add z × SD: 170 + (−1.5 × 8) = 170 − 12 = 158 cm.", wrongs:[
      {v:182, tol:0.05, why:"182 cm is 1.5 SDs **above** the mean. A negative z-score means that the height is below the mean."},
      {v:168.5, tol:0.05, why:"You subtracted 1.5 cm, but the z-score counts standard deviations. Multiply by the SD first: 1.5 × 8 = 12."},
      {v:12, tol:0.05, why:"12 cm is the distance from the mean. Now subtract it from 170."}
    ], hint2:"value = mean + z × SD, and z is negative here."},
    {id:"t3u5-l4-x7", after:2, type:"explain", q:"Tomás scored 62 on a math test (class mean 50, SD 6) and 81 on an English test (class mean 75, SD 12). Explain which is his stronger result compared with his class, even though 81 is the higher score.", model:"Scores from different tests can’t be compared directly, because the tests have different averages and spreads. A z-score measures distance from the mean in standard deviations: math (62 − 50) ÷ 6 = **2.0**, English (81 − 75) ÷ 12 = **0.5**. His math score is two SDs above the class mean, far more unusual than his English score, which is only half an SD above. Because z-scores have no units, they put both results on the same scale.", points:["Says raw scores on different tests aren’t directly comparable", "Defines a z-score as distance from the mean in SDs", "Calculates z = 2.0 for math and 0.5 for English", "Concludes the math result is stronger relative to the class"]},
    {id:"t3u5-l4-x2", after:4, type:"mcq", q:"In Hana’s running club, 5 km times have mean 28 minutes and SD 2 minutes; she ran 24. In her swimming club, 400 m times have mean 9 minutes and SD 0.5 minutes; she swam 8.25. Lower times are better. In which did she do better relative to her club?", options:[
      {t:"Running: her z-score is −2, further below the mean than swimming’s −1.5.", ok:true, why:"For running, Hana’s z-score is (24 − 28) ÷ 2 = −2. For swimming, it’s (8.25 − 9) ÷ 0.5 = −1.5. With times, a more negative z-score means faster than typical, so running is the stronger result."},
      {t:"Swimming, because −1.5 is bigger than −2.", why:"Lower times are better, so the more negative z-score (−2) is the better result."},
      {t:"Equally well, because both of her times are faster than her club’s mean time.", why:"Both of Hana’s times are below the mean, but by different numbers of SDs: 2 for running and 1.5 for swimming. A z-score tells you how far a value is from the mean, not only on which side."},
      {t:"They can’t be compared because the sports are different.", why:"With z-scores, you can compare different sports, because each result is measured against its own club’s mean and spread."}
    ]},
    {id:"t3u5-l4-x4", after:5, type:"mcq", q:"Dmitri has 10 measurements, one of which is clearly a wild error. He flags as an outlier any value with z above 3 or below −3, and nothing is flagged. Why?", options:[
      {t:"The extreme value inflates the mean and SD, and with only 10 values no z-score can go beyond about ±2.85.", ok:true, why:"This problem is called masking. With 10 values and the sample SD, no z-score can go beyond about 2.85 in either direction, so none can reach the cut-off of 3. The IQR fences would catch the wild value."},
      {t:"The value can’t be an outlier, because the z-score rule is exact.", why:"The z-score rule is only a convention, and in small samples it can miss obvious problems."},
      {t:"He should have used the population SD, which makes z-scores much bigger.", why:"The population SD makes z-scores only slightly bigger. With 10 values, they could reach 3 but never go above it, so Dmitri would still have the problem."},
      {t:"z-scores only work for negative values.", why:"You can use z-scores on both sides of the mean. The problem here is that the outlier makes its own z-score smaller."}
    ]}
   ],
   apply:{intro:"Use z-scores on numbers that matter to you.", tasks:[
     {t:"A z-score column for your own data", app:{all:[
       "Open the sheet with your own numbers from Lesson 1. Put the mean and the SD (AVERAGE and STDEV.S) in two empty cells.",
       "In the column next to your values, type the z-score formula with `$` on the mean and SD cells, and copy it down.",
       "Check that the z-scores average to about 0.",
       "Find your largest and smallest z-scores. Are any beyond ±2? Compare with your 1.5 × IQR fences from Lesson 6."
     ]}, write:"Largest z… Smallest z… Do the z-score rule and the fences agree?"},
     {t:"Compare two of your own results (optional)", how:[
       "Find two results of yours on different scales, each with a group mean and SD: two test scores, two race times, or two measurements compared with a published average.",
       "Work out both z-scores and say which result stands out more. If lower is better for one of them, say so."
     ], write:"Result 1 and its z… Result 2 and its z… Which stands out more…"}
   ], proof:"A z-score column for your own data that averages to about 0, and a note on whether the z-score rule and the IQR fences agree."},
   read:[
     {book:"ostat", where:"Chapter 2, Section 2.7 “Measures of the Spread of the Data”", note:"Introduces z-scores as the number of standard deviations from the mean, with a worked comparison example."},
     {book:"openintro", where:"Chapter 4, Section 4.1.2 “Standardizing with Z-scores”"}
   ]
  },
  /* ===================== LESSON 9 · Comparing groups ===================== */
  {id:"t3u5-l10", title:"Comparing two groups fairly", minutes:85,
   hook:{q:"Imagine a city where District A fixes reported streetlights in a mean of 6.4 days, and District B in 9.1 days. District A’s SD is 5.1 days and B’s is 3.8. Is it fair to say A’s repair times are “more unpredictable”?", options:["Yes: A’s SD is bigger","Not yet: one very slow repair could be making A’s SD big","No: the SDs are too close to compare","Yes: a smaller mean always comes with a bigger SD"], answer:1, reveal:"**Not yet.** In this lesson’s data, one repair in District A took 21 days. Without it, A’s SD is only 2.2 days, smaller than B’s. Comparing groups fairly means comparing the same four things you use for one distribution, with summaries that suit the data. This lesson shows how."},
   goals:[
     "Compare two groups by center, spread, shape and unusual values, on one shared scale",
     "Use side-by-side boxplots and matching summaries",
     "Judge the size of a difference against the spread inside each group",
     "Describe a difference without claiming more than the data show"
   ],
   learn:[
    {h:"Same four features, one shared scale", body:[
      {lead:"Comparing groups is where describing data becomes useful: are waits longer at one clinic, or repairs slower in one district?"},
      "To compare groups, compare the same four features you use for one distribution: **center**, **spread**, **shape** and **unusual values**. Draw the groups on the **same scale**, and use the same summaries and the same quartile method for both.",
      "A city recorded how many days it took to repair 12 reported streetlight faults in each of two districts (practice data):",
      {ex:"District A: 2 3 3 4 4 5 5 6 7 8 9 21\nDistrict B: 3 5 6 7 8 8 9 10 11 12 14 16", label:"The data (already sorted)", mono:true},
      {ex:"District A (12 values, so the halves have 6 each):\nLower half: 2 3 3 4 4 5   Upper half: 5 6 7 8 9 21\nMedian = (5 + 5) ÷ 2 = 5\nQ1 = (3 + 4) ÷ 2 = 3.5    Q3 = (7 + 8) ÷ 2 = 7.5\nIQR = 4.   Fences: 3.5 − 6 = −2.5 and 7.5 + 6 = 13.5\nThe 21-day repair is beyond the upper fence.", label:"Example: District A by the textbook method", mono:true},
      {h:"Your turn 1"},
      "Do the same for District B on paper: the median, Q1, Q3, the IQR and the two fences. Is any repair beyond a fence? Compare with the answers on the next card."
    ]},
    {h:"Side-by-side boxplots", body:[
      {ex:"Lower half: 3 5 6 7 8 8   Upper half: 9 10 11 12 14 16\nMedian = (8 + 9) ÷ 2 = 8.5\nQ1 = (6 + 7) ÷ 2 = 6.5    Q3 = (11 + 12) ÷ 2 = 11.5\nIQR = 5.   Fences: 6.5 − 7.5 = −1 and 11.5 + 7.5 = 19\nNo repair in B is beyond a fence.", label:"Answers to Your turn 1", mono:true},
      {table:[["Summary","District A","District B"],["Median","5","8.5"],["Q1 to Q3 (IQR)","3.5 to 7.5 (4)","6.5 to 11.5 (5)"],["Mean","6.4","9.1"],["SD","5.1","3.8"],["Beyond the fences","21 days","none"]]},
      {fig:'<svg viewBox="0 0 340 286"><text x="24" y="24">District A: median 5, IQR 4</text><path class="d-ink" d="M49 51 L67.8 51" stroke-width="2"/><path class="d-ink" d="M117.8 51 L136.5 51" stroke-width="2"/><path class="d-ink" d="M49 43 L49 59" stroke-width="2"/><path class="d-ink" d="M136.5 43 L136.5 59" stroke-width="2"/><rect class="d-lup" x="67.8" y="34" width="50" height="34" stroke-width="2"/><path class="d-ink" d="M86.5 34 L86.5 68" stroke-width="3"/><circle class="d-rose" cx="286.5" cy="51" r="5" stroke-width="2"/><text class="s" x="286.5" y="75" text-anchor="middle">21</text><text x="24" y="120">District B: median 8.5, IQR 5</text><path class="d-ink" d="M61.5 147 L105.2 147" stroke-width="2"/><path class="d-ink" d="M167.8 147 L224 147" stroke-width="2"/><path class="d-ink" d="M61.5 139 L61.5 155" stroke-width="2"/><path class="d-ink" d="M224 139 L224 155" stroke-width="2"/><rect class="d-sage" x="105.2" y="130" width="62.6" height="34" stroke-width="2"/><path class="d-ink" d="M130.2 130 L130.2 164" stroke-width="3"/><path class="d-ink" d="M24 236 L324 236" stroke-width="1.5"/><path class="d-ink" d="M24 236 L24 241" stroke-width="1"/><text class="s" x="24" y="255" text-anchor="middle">0</text><path class="d-ink" d="M49 236 L49 241" stroke-width="1"/><path class="d-ink" d="M74 236 L74 241" stroke-width="1"/><text class="s" x="74" y="255" text-anchor="middle">4</text><path class="d-ink" d="M99 236 L99 241" stroke-width="1"/><path class="d-ink" d="M124 236 L124 241" stroke-width="1"/><text class="s" x="124" y="255" text-anchor="middle">8</text><path class="d-ink" d="M149 236 L149 241" stroke-width="1"/><path class="d-ink" d="M174 236 L174 241" stroke-width="1"/><text class="s" x="174" y="255" text-anchor="middle">12</text><path class="d-ink" d="M199 236 L199 241" stroke-width="1"/><path class="d-ink" d="M224 236 L224 241" stroke-width="1"/><text class="s" x="224" y="255" text-anchor="middle">16</text><path class="d-ink" d="M249 236 L249 241" stroke-width="1"/><path class="d-ink" d="M274 236 L274 241" stroke-width="1"/><text class="s" x="274" y="255" text-anchor="middle">20</text><path class="d-ink" d="M299 236 L299 241" stroke-width="1"/><path class="d-ink" d="M324 236 L324 241" stroke-width="1"/><text class="s" x="324" y="255" text-anchor="middle">24</text><text class="s" x="170" y="274" text-anchor="middle">days to repair a reported streetlight</text></svg>', alt:"Two horizontal boxplots on the same scale of 0 to 24 days. District A: box from 3.5 to 7.5 with median 5, whiskers from 2 to 9, and a separate point at 21. District B: box from 6.5 to 11.5 with median 8.5, whiskers from 3 to 16, and no separate points. B’s box is to the right of A’s.", cap:"Side-by-side boxplots on one scale. B’s typical repair takes longer; A has one very slow repair."}
    ]},
    {h:"Reading side-by-side boxplots", body:[
      {list:[
        "**Center**: the typical repair took longer in B (median 8.5 days, against 5).",
        "**Spread**: the middle halves are about as wide (IQR 4 and 5). A’s SD looks bigger only because of the one 21-day repair.",
        "**Shape**: A is skewed right by its slow repair; B is roughly symmetric.",
        "**Unusual values**: one repair in A took 21 days. Worth asking why: a missing part, or a fault reported in the wrong district?"
      ]},
      "Because A has an outlier, medians and IQRs give the fairer picture here (Lesson 7). Comparing SDs (5.1 and 3.8) would suggest A is “more unpredictable”, which is mostly the effect of one value.",
      {h:"Your turn 2"},
      "On a new sheet (a spreadsheet app, or the Practice sheet linked below), type `A` in A1 and `B` in B1, and the two districts’ repair times in A2:A13 and B2:B13. (In the Practice sheet, tap **+ Row** once so it reaches row 13.) In D2 type `=MEDIAN(A2:A13)` and in D3 `=STDEV.S(A2:A13)`. In E2 and E3 type the same for column B.",
      {lab:"practice", t:"Your turn 2: medians and SDs of the two districts (practice sheet)"},
      {ex:"D2:  5       E2:  8.5\nD3:  5.053…   E3:  3.752…", label:"Expected result", mono:true},
      "Now type `=STDEV.S(A2:A12)` in D4. This leaves out A13, the 21. It shows 2.211…: without that one repair, A’s spread is smaller than B’s."
    ]},
    {h:"How big is the difference?", body:[
      "A difference matters more when it is large **compared with the spread inside each group**. Here the medians differ by 3.5 days, close to a whole IQR. B’s median (8.5) is even above A’s Q3 (7.5).",
      "Another clear way to show the size of a difference is to count across the groups. How many of B’s repairs took longer than A’s typical repair? How many of A’s took longer than B’s typical one? A COUNTIF with a comparison answers each question.",
      "Researchers also measure the size of a difference in SDs, much like a z-score: the difference in means divided by a typical SD. This is one kind of [[effect-size|effect size]]. With an outlier in the data, though, counts and medians are easier to trust.",
      {h:"Your turn 3"},
      "In your streetlight sheet, type `=COUNTIF(B2:B13,\">5\")` and `=COUNTIF(A2:A13,\">8.5\")` in two empty cells.",
      {lab:"practice", t:"Your turn 3: count across the two districts (practice sheet)"},
      {ex:"=COUNTIF(B2:B13,\">5\")     10   (10 of B’s 12 repairs took longer than A’s median)\n=COUNTIF(A2:A13,\">8.5\")   2    (2 of A’s 12 took longer than B’s median)", label:"Expected result", mono:true},
      "10 of 12 against 2 of 12 is a clear difference. It also shows the overlap: some of A’s repairs were slower than many of B’s. Saying how much two groups overlap keeps a comparison honest."
    ]},
    {h:"Describe, don’t overclaim", body:[
      "Be careful what you claim from a comparison like this:",
      {list:[
        "**A description isn’t a test.** With 12 repairs in each district, chance alone could make some difference. Whether this one is bigger than chance would explain is a question for Unit 7, “Samples, uncertainty and inference”.",
        "**A difference isn’t a cause.** District B might have more complex faults, fewer repair crews, or longer travel distances. Groups that differ in one way often differ in others. A third factor that affects both what you compare and the result is called a [[confounder]].",
        "**Fair comparisons** use the same units and time period, and rates rather than counts when the groups are different sizes. Unit 1’s lesson “Rates: fair comparisons between groups” shows how."
      ]},
      {warn:"A comparison between groups can even reverse when you split the data by a third factor. Unit 1’s lesson “Averages of groups and Simpson’s paradox” shows how. If one district has many more complex faults, compare like with like before you draw conclusions."},
      {key:"Compare center, spread, shape and unusual values on one scale, with matching summaries. Judge a difference against the spread inside the groups, say how much they overlap, and give the number of cases in each group. Describe the difference; don’t claim to know its cause."}
    ]}
   ],
   try:[
    {id:"t3u5-l4-x6", after:2, type:"match", q:"Match each part of a side-by-side boxplot to what it lets you compare.", pairs:[
      ["The median lines","Typical values (center)","The line inside each box marks the median."],
      ["The box lengths","Spread of the middle half","Each box goes from Q1 to Q3, so its length is the IQR."],
      ["Points beyond the whiskers","Potential outliers","The boxplot shows values beyond the 1.5 × IQR fences as separate points."],
      ["Uneven whiskers and box halves","Skew","A longer upper part suggests right skew, and a longer lower part suggests left skew."]
    ]},
    {id:"t3u5-l10-x1", after:2, type:"number", q:"Two cafés record service times in minutes. Café P: 3, 4, 4, 5, 6, 6, 7, 30. Café Q: 5, 6, 6, 7, 7, 8, 9, 10. What is the difference between the two **medians** (Q’s minus P’s)?", answer:1.5, tol:0.01, unit:"minutes", hint2:"Each café has 8 values, so each median is halfway between the 4th and 5th values.", why:"P’s median is (5 + 6) ÷ 2 = 5.5, and Q’s is (7 + 7) ÷ 2 = 7. The difference is 7 − 5.5 = 1.5 minutes. (The means, 8.1 and 7.25, would wrongly suggest that P is slower, because of its one 30-minute order.)", wrongs:[
      {v:-0.875, tol:0.01, why:"You compared the **means** (7.25 − 8.125). One 30-minute order pulls P’s mean up. Use the medians."},
      {v:0.875, tol:0.01, why:"You found the gap between the means. The question asks about the medians: 7 − 5.5."},
      {v:2, tol:0.01, why:"With 8 values, the median is halfway between the 4th and the 5th. P’s median is (5 + 6) ÷ 2 = 5.5, not 5."}
    ]},
    {id:"t3u5-l4-x5", after:3, type:"sort", q:"From the streetlight repair data (A: median 5, IQR 4, one 21-day repair; B: median 8.5, IQR 5, no outliers; 12 repairs each), which statements are justified?", buckets:["Justified by the data","Not justified"], items:[
      {t:"The typical repair took longer in District B than in District A.", b:0, why:"B’s median (8.5 days) is well above A’s (5 days). It’s even above A’s Q3."},
      {t:"The middle halves of the two districts are similarly spread out.", b:0, why:"The IQRs are 4 and 5 days, so the middle halves are about equally spread out."},
      {t:"District B’s crews are slower workers.", b:1, why:"The data show that there’s a difference, but not why. The types of faults, the distances or the number of staff could explain it."},
      {t:"District A’s repairs are far more variable, because its SD is larger.", b:1, why:"A’s SD is larger mostly because of one 21-day repair. A’s IQR is actually slightly smaller than B’s."},
      {t:"Every repair in B took longer than every repair in A.", b:1, why:"The two groups overlap a lot. A’s 21-day repair is the slowest of all, and B’s fastest repair took 3 days."},
      {t:"One repair in A was unusually slow and is worth investigating.", b:0, why:"21 days is beyond A’s upper fence (13.5), so this repair is a potential outlier and worth checking."}
    ]},
    {id:"t3u5-l10-x2", after:4, type:"mcq", q:"Suppose Town North had 120 bicycle thefts last year and Town South had 60. North has 200,000 people and South has 50,000. Which comparison is fairest?", options:[
      {t:"Compare thefts per 1,000 people: North 0.6, South 1.2", ok:true, why:"The towns have very different sizes, so compare rates. 120 ÷ 200,000 × 1,000 = 0.6 and 60 ÷ 50,000 × 1,000 = 1.2. South has half as many thefts, but twice the rate."},
      {t:"North has twice as many thefts, so North has the bigger problem", why:"North also has four times as many people. When groups have different sizes, comparing the counts isn’t fair."},
      {t:"They can’t be compared, because the towns are different sizes", why:"You can compare towns of different sizes if you use rates per person or per 1,000 people."},
      {t:"Compare the counts, then say South is safer because it has fewer thefts", why:"South has fewer thefts because fewer people live there. Per person, its theft rate is twice as high as North’s."}
    ]}
   ],
   apply:{intro:"Compare two groups that matter to you.", tasks:[
     {t:"Compare two groups of your own", app:{all:[
       "Collect one kind of number for two groups, at least 8 values each. Examples: two routes to work, two weeks of sleep, prices of the same items in two stores.",
       "Put each group in its own column. For each, find the five-number summary with the formulas from Lesson 6, using the same quartile function for both.",
       "Draw side-by-side boxplots on paper, on one shared scale.",
       "Use COUNTIF to count how many values in each group are above the other group’s median."
     ]}, write:"Group 1 summary… Group 2 summary… The overlap counts…"},
     {t:"Write the comparison", how:[
       "Write one sentence each about center, spread and unusual values, with numbers and the number of values in each group.",
       "Write one sentence about what your data can’t show: the cause, or whether the difference is more than chance."
     ], write:"My comparison… What I can’t conclude…"}
   ], proof:"Five-number summaries and side-by-side boxplots of two groups of your own, overlap counts, and a written comparison with one honest limitation."},
   read:[
     {book:"openintro", where:"Chapter 2, Section 2.2.6 “Comparing numerical data across groups”"},
     {book:"ostat", where:"Chapter 2, Section 2.4 “Box Plots”"}
   ]
  },
  /* ===================== LESSON 10 · Scatterplots and r ===================== */
  {id:"t3u5-l5", title:"Scatterplots and Pearson’s r", minutes:85,
   hook:{q:"Suppose six learners recorded their hours of practice per week and their test scores. The learner who practiced most scored highest, and the one who practiced least scored lowest. Can one number describe how closely scores follow practice?", options:["No: you can only describe it in words","Yes: a number from −1 to +1","Yes: the mean score","Yes: the number of learners"], answer:1, reveal:"**Yes: a number from −1 to +1.** It is called Pearson’s r, the correlation coefficient. For these six learners it is 0.95: a strong, rising, straight-line pattern. This lesson shows how to read a scatterplot and how r is built from the z-scores you met in Lesson 8."},
   goals:[
     "Describe a scatterplot by direction, form, strength and unusual points",
     "Calculate Pearson’s r from z-scores by hand",
     "Calculate r with CORREL and in Python",
     "Read the sign and size of r"
   ],
   learn:[
    {h:"Reading a scatterplot", body:[
      {lead:"A scatterplot is a map of pairs: each point is one case, placed by two measurements at once."},
      "Sometimes you measure two numeric variables on the same cases, such as hours of practice and test score for each learner. A [[scatterplot]] puts one variable on each axis and draws one point per case. If one variable might help explain the other, it usually goes on the horizontal axis (the x-axis).",
      "Describe the [[scatter-pattern|pattern]] with four words:",
      {list:[
        "**Direction**: positive (rising to the right: more practice, higher scores), negative (falling to the right: older cars, lower prices), or neither.",
        "**Form**: roughly a straight line (**linear**), a curve, or separate clusters.",
        "**Strength**: how closely the points follow the form. A tight band is strong; a loose cloud is weak.",
        "**Unusual points**: cases far from the overall pattern."
      ]},
      "For example, the age of second-hand cars plotted against their price usually shows a negative, curved pattern: prices fall fastest in the first few years, then level off.",
      {h:"Your turn 1"},
      "Six learners: hours of practice per week 1, 2, 3, 4, 5, 6, and test scores 52, 58, 55, 66, 70, 72. On paper, draw an x-axis for hours (0 to 7) and a y-axis for score (50 to 75). Plot the six points. Describe the direction, form and strength. Then compare with the plot on the next card."
    ]},
    {h:"Pearson’s r, built from z-scores", body:[
      {h:"Answer to Your turn 1"},
      {fig:'<svg viewBox="0 0 340 282"><path class="d-ink" d="M56 230 L312 230" stroke-width="1.5"/><path class="d-ink" d="M56 230 L56 40" stroke-width="1.5"/><path class="d-ink" d="M77.3 230 L77.3 235" stroke-width="1"/><text class="s" x="77.3" y="249" text-anchor="middle">1</text><path class="d-ink" d="M120 230 L120 235" stroke-width="1"/><text class="s" x="120" y="249" text-anchor="middle">2</text><path class="d-ink" d="M162.7 230 L162.7 235" stroke-width="1"/><text class="s" x="162.7" y="249" text-anchor="middle">3</text><path class="d-ink" d="M205.3 230 L205.3 235" stroke-width="1"/><text class="s" x="205.3" y="249" text-anchor="middle">4</text><path class="d-ink" d="M248 230 L248 235" stroke-width="1"/><text class="s" x="248" y="249" text-anchor="middle">5</text><path class="d-ink" d="M290.7 230 L290.7 235" stroke-width="1"/><text class="s" x="290.7" y="249" text-anchor="middle">6</text><path class="d-ink" d="M51 216.4 L56 216.4" stroke-width="1"/><text class="s" x="48" y="220.4" text-anchor="end">50</text><path class="d-ink" d="M51 148.6 L56 148.6" stroke-width="1"/><text class="s" x="48" y="152.6" text-anchor="end">60</text><path class="d-ink" d="M51 80.7 L56 80.7" stroke-width="1"/><text class="s" x="48" y="84.7" text-anchor="end">70</text><path class="d-soft" d="M184 40 L184 230" stroke-width="1.5" stroke-dasharray="4 3"/><path class="d-soft" d="M56 133.9 L312 133.9" stroke-width="1.5" stroke-dasharray="4 3"/><text class="s" x="235.2" y="56" text-anchor="middle">+ × + = +</text><text class="s" x="124.3" y="222" text-anchor="middle">− × − = +</text><text class="s" x="115.7" y="56" text-anchor="middle">− × + = −</text><text class="s" x="260.8" y="222" text-anchor="middle">+ × − = −</text><circle class="d-rose" cx="77.3" cy="202.9" r="5.5" stroke-width="2"/><circle class="d-rose" cx="120" cy="162.1" r="5.5" stroke-width="2"/><circle class="d-rose" cx="162.7" cy="182.5" r="5.5" stroke-width="2"/><circle class="d-rose" cx="205.3" cy="107.9" r="5.5" stroke-width="2"/><circle class="d-rose" cx="248" cy="80.7" r="5.5" stroke-width="2"/><circle class="d-rose" cx="290.7" cy="67.1" r="5.5" stroke-width="2"/><text class="s" x="184" y="30" text-anchor="middle">mean x = 3.5</text><text class="s" x="312" y="127.9" text-anchor="end">mean y = 62.2</text><text class="s" x="190" y="272" text-anchor="middle">hours of practice per week</text><text class="s" x="8" y="30">score</text></svg>', alt:"A scatterplot of six learners: hours of practice per week from 1 to 6 on the x-axis and score from 50 to 75 on the y-axis. Dashed lines mark the mean of x at 3.5 and the mean of y at 62.2. They divide the plot into four regions, labeled with the sign of the z-score product. Top right is plus times plus equals plus. Bottom left is minus times minus equals plus. Top left and bottom right are negative. Three points are in the bottom left and three in the top right.", cap:"Every point here lies in a region where the product of z-scores is positive, so r is positive."},
      "Your plot should show a **positive**, roughly **linear** and fairly **strong** pattern: the points rise from left to right, close to a straight line, with one small dip at 3 hours. The dashed lines in the figure mark the two means. You need them next.",
      "The [[pearson-r|Pearson correlation coefficient]], **r**, measures the direction and strength of a **straight-line** pattern with one number from −1 to +1. ([[correlation|Correlation]] means that two variables tend to move together.) It is built from z-scores:",
      {ol:[
        "Turn every x into a z-score, and every y into a z-score, using the **sample** SD (STDEV.S) as in Lesson 8.",
        "Multiply each case’s two z-scores together.",
        "Add the products and divide by n − 1 (n is the number of cases)."
      ]},
      "Why multiply? Look at the four regions in the figure. A point above average on both variables (top right) gives + × + = +. A point below average on both (bottom left) gives − × − = +. Points in the other two regions give negative products. If most points are top right and bottom left, the products add up to a large positive number, and r is close to +1.",
      {ex:"Hours (x):  1     2     3     4     5     6     mean 3.5, SD 1.87\nScore (y): 52    58    55    66    70    72     mean 62.2, SD 8.30\nz of x:  −1.34 −0.80 −0.27  0.27  0.80  1.34\nz of y:  −1.22 −0.50 −0.86  0.46  0.94  1.18\nproduct:  1.64  0.40  0.23  0.12  0.76  1.58   sum 4.73\nr = 4.73 ÷ (6 − 1) = 0.946", label:"Example (practice data)", mono:true},
      {warn:"Use the sample SD for the z-scores when you divide by n − 1. If you make the z-scores with the population SD (STDEV.P) instead, the sum of products comes out bigger (5.68 here), and dividing by 5 gives 1.14: impossible, because r is never above 1."},
      {h:"Your turn 2"},
      "Four cases have these z-scores (already worked out with the sample SD). Multiply each pair, add the four products, and divide by n − 1. Give r to two decimal places. Compare with the answer on the next card.",
      {ex:"z of x:  −1.16  −0.39   0.39   1.16\nz of y:  −0.93   0.00  −0.46   1.39", label:"Your turn 2", mono:true}
    ]},
    {h:"r with one function", body:[
      {ex:"products:  1.08   0.00   −0.18   1.61\nsum:       2.51\nr = 2.51 ÷ (4 − 1) ≈ 0.84", label:"Answer to Your turn 2", mono:true},
      "If you got 0.63, you divided by n = 4 instead of n − 1 = 3. The third product is negative: that point is above average on x but below average on y, so it pulls r down a little.",
      "Spreadsheets calculate r with one function: `=CORREL(range1, range2)`. PEARSON does the same in Excel, Google Sheets and LibreOffice, and Apple Numbers has CORREL. Python has `statistics.correlation(x, y)`.",
      {table:[["r","What it means"],["+1","All points exactly on a rising straight line"],["near +1","Strong rising straight-line pattern"],["near 0","No straight-line pattern (there may still be a curve)"],["near −1","Strong falling straight-line pattern"],["−1","All points exactly on a falling straight line"]]},
      {tip:"Words like “strong” or “moderate” for particular values of r differ between fields and textbooks. Give the number and show the plot, rather than relying on a label."}
    ]},
    {h:"r in a spreadsheet and in Python", body:[
      {h:"Your turn 3"},
      "On a new sheet (a spreadsheet app, or the Practice sheet linked below), type `Hours` in A1 and `Score` in B1. In A2:A7 type 1, 2, 3, 4, 5, 6 and in B2:B7 type 52, 58, 55, 66, 70, 72. In D2 type `=CORREL(A2:A7,B2:B7)`. In D3 type `=CORREL(B2:B7,A2:A7)`, with the two ranges swapped.",
      {lab:"practice", t:"Your turn 3: r with CORREL (practice sheet)"},
      {ex:"D2:  0.946…\nD3:  0.946…", label:"Expected result", mono:true},
      "Swapping the variables gives exactly the same r. So r alone can’t tell you which variable affects which. Keep this sheet for the next lesson.",
      {h:"Your turn 4"},
      "Run the same calculation in Python.",
      {code:['import statistics','hours = [1, 2, 3, 4, 5, 6]','scores = [52, 58, 55, 66, 70, 72]','print(statistics.correlation(hours, scores))'].join("\n"), lang:"py", label:"correlation.py", pylab:"pl-hello"},
      {ex:"0.9461580627721095", label:"Output", mono:true},
      "Now add two lines yourself: a list `x = [1, 2, 3, 4]`, and a list `y = [10, 14, 12, 20]` with `print(round(statistics.correlation(x, y), 2))`. These are the four cases from Your turn 2. The new last line should be `0.84`."
    ]},
    {h:"Making a scatterplot in an app", body:[
      "Most spreadsheet apps draw a scatterplot from two columns. Select both columns, with their headings, and insert a chart of the type called **Scatter** (Excel and Google Sheets), **XY (Scatter)** (LibreOffice) or **Scatter** (Numbers). The first column goes on the x-axis.",
      "Chart editing is easiest on a computer or tablet. On a phone, a paper sketch like the one in Your turn 1 is enough for six points.",
      {key:"A scatterplot shows direction, form, strength and unusual points. Pearson’s r is the sum of the z-score products divided by n − 1: one number from −1 to +1 for how closely the points follow a straight line. Always look at the plot as well; the next lesson shows why."}
    ]}
   ],
   try:[
    {id:"t3u5-l5-x1", after:3, type:"mcq", q:"Priya plots the age of 40 second-hand cars (x) against their price (y). The points fall steeply for the first few years and then level off, with little scatter around that curve. Which description fits best?", options:[
      {t:"Negative, curved and fairly strong.", ok:true, why:"Prices go down as age goes up, so the relationship is negative. The pattern bends, so it’s curved. The points stay close to it, so it’s fairly strong."},
      {t:"Positive and linear.", why:"When a pattern falls, it’s negative. And because this one levels off, it’s curved and not a straight line."},
      {t:"No relationship, because it isn’t a straight line.", why:"A curve is a relationship too, and here it’s a strong one. But r measures only straight-line patterns, so it might make the relationship look weaker than it is."},
      {t:"Negative and weak, because the points level off.", why:"Leveling off tells you about the form of the pattern, which is curved. Strength is about how closely the points follow the pattern, and here they follow it closely."}
    ]},
    {id:"t3u5-l5-x2", after:3, type:"number", q:"For 5 cases, the products of the x and y z-scores add up to 3.6. What is Pearson’s r?", answer:0.9, tol:0.001, unit:"", why:"To get r, divide the sum of the products by n − 1: 3.6 ÷ 4 = 0.9. This is a strong positive linear relationship.", wrongs:[
      {v:0.72, tol:0.001, why:"You divided by n = 5. When the z-scores use sample SDs, you divide by n − 1 = 4."},
      {v:3.6, tol:0.001, why:"3.6 is the sum of the products, and you still have to divide it by n − 1. (Remember that r can never be above 1.)"},
      {v:0.81, tol:0.001, why:"0.81 is the square of 0.9. The question asks for r itself."}
    ], hint2:"Divide the sum by one less than the number of cases."},
    {id:"t3u5-l5-x8", after:3, type:"mcq", q:"In a scatterplot with dashed lines at the two means, a point is in the top-left region: below average on x, above average on y. What does it add to the sum that makes r?", options:[
      {t:"A negative product, which pulls r down", ok:true, why:"The point’s x z-score is negative and its y z-score is positive, and − × + = −. Points in the top-left and bottom-right regions pull r toward −1."},
      {t:"A positive product, which pushes r up", why:"You only get a positive product when a point is above average on both or below average on both. Here the signs are different."},
      {t:"Nothing, because it is on the left", why:"Every point adds a product. It’s only zero for a point that lies right on one of the mean lines."},
      {t:"It depends on the units of x and y", why:"z-scores have no units. The sign of the product depends only on which side of each mean the point is."}
    ]},
    {id:"t3u5-l5-x9", after:4, type:"match", q:"Match each value of r to the pattern it describes.", pairs:[
      ["r = −1","Every point exactly on a falling straight line","−1 is the lowest value that r can have. It means the points fall along a perfectly straight line."],
      ["r = −0.8","A strong falling pattern, with some scatter","−0.8 is close to −1, so the points follow a falling line fairly closely."],
      ["r = 0.1","Hardly any straight-line pattern","0.1 is close to 0, so there’s no clear rising or falling line. The plot might still show a curve, though."],
      ["r = 0.9","A strong rising pattern, with a little scatter","0.9 is close to +1, so the points stay close to a rising line."]
    ]}
   ],
   apply:{intro:"Look for a straight-line pattern in two things you can measure.", tasks:[
     {t:"r for two of your own variables", app:{all:[
       "Collect pairs of numbers for at least 8 cases: for example, the distance and the time of each trip you make, or the price and the size of products in a store.",
       "Put one variable in column A and the other in column B, one case per row.",
       "In an empty cell, type `=CORREL(…,…)` with your two ranges.",
       "Sketch a scatterplot on paper, or draw one in your app. Describe its direction, form, strength and any unusual points."
     ]}, write:"My two variables… r… What the plot shows…"}
   ], proof:"r for two variables of your own, with a scatterplot or sketch and a four-part description."},
   read:[
     {book:"ostat", where:"Chapter 12, Section 12.2 “Scatter Plots” and Section 12.3 “The Regression Equation” (the part on the correlation coefficient r)"},
     {book:"openintro", where:"Chapter 8, Section 8.1.4 “Describing linear relationships with correlation”, and Section 2.1.1 “Scatterplots for paired data”"}
   ]
  },
  /* ===================== LESSON 11 · When r misleads ===================== */
  {id:"t3u5-l11", title:"When r misleads: curves, outliers and causes", minutes:85,
   hook:{q:"Four small data sets each have the same mean of x, the same mean of y, the same SDs, and the same correlation, r = 0.82. Do their scatterplots have to look alike?", options:["Yes: identical summaries mean identical plots","Roughly: they’ll be similar clouds of points","No: they can look completely different","That’s impossible: data sets with the same r must be the same data"], answer:2, reveal:"**No, they can look completely different.** The statistician Francis Anscombe built exactly these four data sets in 1973. One is a loose straight-line cloud, one is a smooth curve, one is a near-perfect line with one stray point, and one is a vertical stack with a single far point. Same numbers, four different stories. This lesson shows what r misses, and why you always plot first."},
   goals:[
     "Show that a strong curve can have r near 0",
     "Show how one point can completely change r",
     "Explain Anscombe’s quartet, and what r doesn’t tell you",
     "Explain why a correlation, however strong, doesn’t show cause"
   ],
   learn:[
    {h:"r only sees straight lines", body:[
      {lead:"r is a good summary of a straight-line pattern. For anything else, it can be badly wrong."},
      "Pearson’s r measures how closely points follow a **straight line**. Points on a perfect U-shaped curve can have r = 0, even though each y is completely decided by its x. Half the points are in regions that push r up, and the other half are in regions that pull it down by exactly as much.",
      {h:"Your turn 1"},
      "On a new sheet (a spreadsheet app, or the Practice sheet linked below), type these x values in A2:A8: −3, −2, −1, 0, 1, 2, 3 (type the minus sign with your keyboard’s - key). In B2:B8 type y = x × x: 9, 4, 1, 0, 1, 4, 9. In D2 type `=CORREL(A2:A8,B2:B8)`.",
      {lab:"practice", t:"Your turn 1: r for a perfect curve (practice sheet)"},
      {ex:"D2:  0", label:"Expected result", mono:true},
      "Some apps show a tiny number such as 1E-17 instead of 0: a rounding leftover. A plot of these points is a perfect U. So r near 0 means “no straight-line pattern”, not “no relationship”."
    ]},
    {h:"One point can completely change r", body:[
      "Because r is built from z-scores, which use the mean and the SD, one unusual point can change it a lot.",
      {fig:'<svg viewBox="0 0 340 212"><rect class="d-panel" x="6" y="12" width="156" height="150" stroke-width="1"/><circle class="d-lup" cx="23.7" cy="43.8" r="4.5" stroke-width="1.5"/><circle class="d-lup" cx="43.1" cy="102.8" r="4.5" stroke-width="1.5"/><circle class="d-lup" cx="62.6" cy="138.2" r="4.5" stroke-width="1.5"/><circle class="d-lup" cx="82" cy="150" r="4.5" stroke-width="1.5"/><circle class="d-lup" cx="101.4" cy="138.2" r="4.5" stroke-width="1.5"/><circle class="d-lup" cx="120.9" cy="102.8" r="4.5" stroke-width="1.5"/><circle class="d-lup" cx="140.3" cy="43.8" r="4.5" stroke-width="1.5"/><text x="84" y="182" text-anchor="middle">Strong curve</text><text class="s" x="84" y="200" text-anchor="middle">r = 0</text><rect class="d-panel" x="176" y="12" width="156" height="150" stroke-width="1"/><circle class="d-rose" cx="194" cy="82.5" r="4.5" stroke-width="1.5"/><circle class="d-rose" cx="214" cy="67.5" r="4.5" stroke-width="1.5"/><circle class="d-rose" cx="234" cy="75" r="4.5" stroke-width="1.5"/><circle class="d-rose" cx="254" cy="47.5" r="4.5" stroke-width="1.5"/><circle class="d-rose" cx="274" cy="37.5" r="4.5" stroke-width="1.5"/><circle class="d-rose" cx="294" cy="32.5" r="4.5" stroke-width="1.5"/><circle class="d-gold" cx="314" cy="137.5" r="5.5" stroke-width="2"/><text x="254" y="182" text-anchor="middle">One added point</text><text class="s" x="254" y="200" text-anchor="middle">r: 0.95 → −0.12</text></svg>', alt:"Two small scatterplots. Left: seven points forming a perfect U-shaped curve, labeled strong curve, r = 0. Right: the six practice and score points rising steadily, plus one extra point far to the right and far below the others. It is labeled one added point, r changes from 0.95 to −0.12.", cap:"Two ways r misleads: a strong curve with r = 0, and one point that flips the sign of r."},
      "In the right panel, a seventh learner practiced 7 hours but scored 30. Perhaps they were ill on the test day, or the score was typed wrongly. Adding this one learner changes r from **0.95 to −0.12**. The other six points haven’t changed at all.",
      "It works the other way too. A cloud with no pattern plus one point far away can show a high r. So when you see a correlation, ask to see the scatterplot. If one point controls the result, report r with and without it, and say what is known about that point.",
      {h:"Your turn 2"},
      "Open your sheet from the last lesson (hours in A2:A7, scores in B2:B7, CORREL in D2). If Your turn 1 replaced it, type the six learners again: 1, 2, 3, 4, 5, 6 in A2:A7 and 52, 58, 55, 66, 70, 72 in B2:B7. Add a seventh learner: 7 in A8 and 30 in B8. In D2 type `=CORREL(A2:A8,B2:B8)`.",
      {lab:"practice", t:"Your turn 2: add one learner and watch r (practice sheet)"},
      {ex:"D2:  −0.123…", label:"Expected result", mono:true},
      "One point turned a strong positive r into a weak negative one. Change the formula back to rows 2 to 7, and r is 0.946 again."
    ]},
    {h:"Anscombe’s quartet: always plot", body:[
      "In 1973 Francis Anscombe published four small data sets of 11 points each to make this point. Their summaries are almost the same:",
      {table:[["Summary","All four sets"],["Mean of x","9"],["SD of x","3.32"],["Mean of y","7.50"],["SD of y","2.03"],["Correlation r","0.82"]]},
      {fig:'<svg viewBox="0 0 340 328"><rect class="d-panel" x="8" y="8" width="156" height="134" stroke-width="1"/><path class="d-soft" d="M24.2 107.8 L155.8 30.5" stroke-width="1.5"/><circle class="d-rose" cx="81.8" cy="73.6" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="65.3" cy="84.2" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="106.4" cy="78.1" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="73.6" cy="66.2" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="90" cy="70.8" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="114.7" cy="55.1" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="48.9" cy="81.3" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="32.4" cy="110.2" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="98.2" cy="46.5" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="57.1" cy="104.7" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="40.7" cy="96.4" r="3.5" stroke-width="1.5"/><text x="18" y="28">I</text><text class="s" x="86" y="160" text-anchor="middle">r = 0.82</text><rect class="d-panel" x="176" y="8" width="156" height="134" stroke-width="1"/><path class="d-soft" d="M192.2 107.8 L323.8 30.5" stroke-width="1.5"/><circle class="d-rose" cx="249.8" cy="63" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="233.3" cy="72.6" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="274.4" cy="66.8" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="241.6" cy="66.6" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="258" cy="61.8" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="282.7" cy="73" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="216.9" cy="92.1" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="200.4" cy="121.4" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="266.2" cy="63.1" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="225.1" cy="81.2" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="208.7" cy="105.5" r="3.5" stroke-width="1.5"/><text x="186" y="28">II</text><text class="s" x="254" y="160" text-anchor="middle">r = 0.82</text><rect class="d-panel" x="8" y="168" width="156" height="134" stroke-width="1"/><path class="d-soft" d="M24.2 267.8 L155.8 190.5" stroke-width="1.5"/><circle class="d-rose" cx="81.8" cy="239.2" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="65.3" cy="245.9" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="106.4" cy="188.2" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="73.6" cy="242.6" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="90" cy="235.8" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="114.7" cy="225.9" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="48.9" cy="252.6" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="32.4" cy="259.2" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="98.2" cy="232.6" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="57.1" cy="249.3" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="40.7" cy="255.9" r="3.5" stroke-width="1.5"/><text x="18" y="188">III</text><text class="s" x="86" y="320" text-anchor="middle">r = 0.82</text><rect class="d-panel" x="176" y="168" width="156" height="134" stroke-width="1"/><path class="d-soft" d="M192.2 267.8 L323.8 190.5" stroke-width="1.5"/><circle class="d-rose" cx="233.3" cy="247.7" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="233.3" cy="255.7" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="233.3" cy="236.8" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="233.3" cy="225.9" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="233.3" cy="229.5" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="233.3" cy="243.3" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="233.3" cy="260.6" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="323.8" cy="190.5" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="233.3" cy="257.6" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="233.3" cy="234.9" r="3.5" stroke-width="1.5"/><circle class="d-rose" cx="233.3" cy="244.7" r="3.5" stroke-width="1.5"/><text x="186" y="188">IV</text><text class="s" x="254" y="320" text-anchor="middle">r = 0.82</text></svg>', alt:"Four small scatterplots labeled I to IV, each with the same rising straight line drawn through it and labeled r = 0.82. I: a loose, roughly linear cloud. II: points following a smooth arch-shaped curve. III: ten points on an almost perfect straight line plus one point far above it. IV: ten points stacked vertically at the same x value, plus one point far to the right.", cap:"Anscombe’s quartet (Anscombe, 1973). The same r and the same best-fitting line, four different stories."},
      {list:[
        "**I** is what r = 0.82 “should” look like: a straight-line trend with scatter.",
        "**II**: the points follow a smooth curve almost exactly. The relationship is very strong, but not straight.",
        "**III**: an almost perfect straight line, plus one point that pulls r down to 0.82.",
        "**IV**: ten of the eleven points have the same x. One far point creates the whole correlation."
      ]},
      "The line drawn through each panel is the straight line that fits each set best. It is the same line for all four sets. Unit 7 shows how such a line is found.",
      {h:"Your turn 3"},
      "Check two of Anscombe’s sets in Python. They share the same x values.",
      {code:['import statistics','x = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5]','y1 = [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]','y2 = [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74]','print(round(statistics.mean(y1), 2), round(statistics.mean(y2), 2))','print(round(statistics.stdev(y1), 2), round(statistics.stdev(y2), 2))','print(round(statistics.correlation(x, y1), 3), round(statistics.correlation(x, y2), 3))'].join("\n"), lang:"py", label:"anscombe.py", pylab:"pl-hello"},
      {ex:"7.5 7.5\n2.03 2.03\n0.816 0.816", label:"Output", mono:true},
      "Same means, same SDs, same r. But set I is a cloud and set II is a curve. Only a plot tells them apart."
    ]},
    {h:"Other things r doesn’t tell you", body:[
      {list:[
        "**r isn’t a percentage.** r = 0.6 doesn’t mean “60% related”.",
        "**r isn’t the steepness of the line.** r = 0.9 can come from a steep line or a shallow one. Changing units, such as minutes to hours, doesn’t change r at all.",
        "**r has no direction.** The correlation of x with y is the same as y with x, as you saw with CORREL in the last lesson.",
        "**r depends on the range you look at.** If you measure only a narrow slice of x (for example, only learners who all practice 3 to 4 hours), r usually shrinks, even if the relationship is just as real."
      ]},
      {key:"Summaries describe a picture. Look at the picture first."}
    ]},
    {h:"Correlation is not causation", body:[
      "Two variables can move together without one causing the other. A strong r leaves three other explanations open:",
      {list:[
        "**A third variable** can drive both. Across a year, ice-cream sales and drownings both rise in hot weather. A correlation produced this way is called a [[spurious-correlation|spurious correlation]].",
        "**The direction** may run the other way. A strong r between exercise and good health doesn’t tell you whether exercise improves health, or healthy people exercise more.",
        "**Chance**: compare enough pairs of unrelated variables, and some will show a high r by luck, most of all with few data points."
      ]},
      "A strong r is a reason to look further, not a conclusion. Showing [[causation]] needs a study designed for it, such as an experiment, or careful comparisons that rule out other explanations. Codex page: {{correlation-causation}}.",
      {tip:"Unit 7, “Samples, uncertainty and inference”, goes from r to the best-fit line, and asks when a correlation is too large to be chance."}
    ]}
   ],
   try:[
    {id:"t3u5-l5-x4", after:0, type:"mcq", q:"Oluwaseun finds r = 0.02 between the daily outdoor temperature and an office building’s daily energy use over a year. He concludes the two are unrelated. What should he do before concluding that?", options:[
      {t:"Look at a scatterplot, since a curve can give r near 0.", ok:true, why:"Energy use may be high on cold days for heating and on hot days for cooling. r measures only straight-line patterns, so a strong U-shape or another curve can have an r close to zero."},
      {t:"Nothing: r = 0.02 proves there is no relationship of any kind.", why:"r = 0.02 tells you that there’s hardly any straight-line relationship. There could still be a curve."},
      {t:"Multiply r by 100 to get the real strength.", why:"r isn’t a percentage, and multiplying it doesn’t show you a curve. You can only see that in a plot."},
      {t:"Swap the axes, which will give a different r.", why:"You can swap x and y, and r keeps the same value."}
    ]},
    {id:"t3u5-l5-x6", after:2, type:"match", q:"Match each data set in Anscombe’s quartet to what its scatterplot shows. (All four have r ≈ 0.82.)", pairs:[
      ["Set I","A loose straight-line cloud","Set I looks like a typical linear relationship with some scatter."],
      ["Set II","A smooth curve","The points in Set II follow an arch, so a straight line describes them badly."],
      ["Set III","A near-perfect line plus one outlier","Ten points are almost on one line, but a single stray point pulls r down."],
      ["Set IV","One far point creating the correlation","Ten points have the same x value. Without the one far point, there would be no correlation."]
    ]},
    {id:"t3u5-l5-x3", after:3, type:"sort", q:"Which of these can Pearson’s r tell you on its own?", buckets:["r tells you this","r doesn’t tell you this"], items:[
      {t:"Whether the linear trend is upward or downward", b:0, why:"The sign of r tells you if the linear trend goes up or down."},
      {t:"How closely points follow a straight line", b:0, why:"The closer r is to +1 or −1, the closer the points are to a straight line."},
      {t:"Whether x causes y", b:1, why:"A correlation alone can’t tell you if x causes y. There could also be a third variable, the reverse direction or chance."},
      {t:"How steep the best-fit line is", b:1, why:"How steep a line is depends on the units. Very different lines can have the same r."},
      {t:"Whether there is a strong curved relationship", b:1, why:"A strong curve can have an r near 0. You only see it in a plot."},
      {t:"Whether one outlier is driving the result", b:1, why:"You can’t see an outlier in r. In Anscombe’s set IV, a single point is the reason that r is 0.82."}
    ]},
    {id:"t3u5-l5-x5", after:4, type:"spot", q:"Imagine Kenji is checking a news article about a study of 300 towns. Tap each sentence that misreads the correlation.", ask:"misreads the correlation", parts:[
      {t:"“Towns with more cafés per resident had higher average incomes (r = 0.6).”", flag:false, why:"This sentence describes a positive correlation fairly, and it reports r."},
      "\n",
      {t:"“So opening cafés makes towns richer.”", flag:true, why:"The article reads a correlation as a cause. Richer towns may attract more cafés (reverse direction), or a third factor such as tourism may be behind both."},
      "\n",
      {t:"“With r = 0.6, café numbers explain 60% of the difference in incomes.”", flag:true, why:"r isn’t a percentage, and a correlation doesn’t explain anything."},
      "\n",
      {t:"“The researchers published a scatterplot, and no single town dominated the pattern.”", flag:false, why:"The researchers did well here. With a plot, readers can check for curves and outliers."},
      "\n",
      {t:"“Because r is positive, every town with more cafés is richer than every town with fewer.”", flag:true, why:"r = 0.6 describes a tendency with plenty of scatter. Many individual towns won’t follow the trend."}
    ]},
    {id:"t3u5-l5-x7", after:4, type:"explain", q:"Across many towns, the number of cafés and the number of burglaries have a strong positive correlation (r = 0.8). Explain why this doesn’t show that cafés cause burglaries.", model:"Correlation only says the two counts move together. A third variable can drive both: bigger towns have more people, so more cafés and more burglaries. Reverse direction and chance are other explanations that a correlation alone can’t rule out. A strong r is a reason to look further. For example, compare rates per person, which removes the effect of town size, or use a study design that rules out other explanations. It isn’t evidence of cause on its own.", points:["Says correlation shows the variables move together, not cause", "Names a likely third variable, such as population", "Mentions another explanation: reverse direction or chance", "Suggests a fairer check, such as rates per person or a better design"]}
   ],
   apply:{intro:"Test a correlation of your own, and one from the news.", tasks:[
     {t:"With and without your most unusual point", app:{all:[
       "Open your sheet from the last lesson’s Apply task (two variables, with CORREL).",
       "Find the point that is furthest from the pattern in your scatterplot.",
       "Work out r without that point (copy the two columns without it, and use CORREL on the copies).",
       "Write a sentence you could put in a report that gives r with and without the point."
     ]}, write:"r with the point… r without… My report sentence…"},
     {t:"A correlation in the news (optional)", how:[
       "Find a news story that says two things are “linked” or “associated”.",
       "Write down: is there a plot? Could a third variable drive both? Could the direction run the other way? What kind of study would show cause?"
     ], write:"The claim… A possible third variable… What would show cause…"}
   ], proof:"r for your own data with and without its most unusual point, with a report sentence, and (optionally) notes on one correlation from the news."},
   read:[
     {book:"ostat", where:"Chapter 12, Section 12.3 “The Regression Equation” (the part on the correlation coefficient r)"},
     {book:"openintro", where:"Chapter 8, Section 8.1.4 “Describing linear relationships with correlation”"}
   ]
  }
  ],

  checkpoint:["t3u5-q07","t3u5-q02","t3u5-q08","t3u5-q11","t3u5-q54","t3u5-q20","t3u5-q23","t3u5-q15","t3u5-q31","t3u5-q35","t3u5-q64","t3u5-q44"],
  cpBank:[
   {id:"t3u5-cp01", lesson:"t3u5-l6", level:1, q:"A school records the share of days each student attended. Most students are at 95–100%, and a few are far lower, around 40–60%. What shape is this?", options:[
     {t:"Skewed right, because the peak is at the high end", why:"Skew is named after the side where the tail is, not the peak. Here the tail points to the low values."},
     {t:"Skewed left: a tail stretches toward low values", ok:true, why:"The peak is near 100%, and a few low values make a tail on the left. You often see this shape when values are bunched against an upper limit."},
     {t:"Symmetric, because the values stay between 0 and 100%", why:"Data can have a lowest and a highest possible value and still not be symmetric. The two sides of the peak look very different here."},
     {t:"Bimodal, because there are high values and low values", why:"Bimodal means that there are two separate peaks. A few scattered low values make a tail, not a second peak."}]},
   {id:"t3u5-cp02", lesson:"t3u5-l7", level:2, q:"A phone’s battery life is roughly normal, with mean 20 hours and SD 1.5 hours. About what percentage of phones last **more than 23 hours**?", options:[
     {t:"About 2.5%", ok:true, why:"23 hours is 2 SDs above the mean. About 95% of phones are within 2 SDs, so 5% are outside. Half of those are above, which is about 2.5%."},
     {t:"About 5%", why:"5% of phones are outside 2 SDs on both sides together. Only half of them, about 2.5%, last more than 23 hours."},
     {t:"About 16%", why:"About 16% of phones are more than 1 SD above the mean (21.5 hours). 23 hours is 2 SDs above it."},
     {t:"About 0.15%", why:"About 0.15% of phones are more than 3 SDs above the mean (24.5 hours). 23 hours is only 2 SDs above it."}]},
   {id:"t3u5-cp03", lesson:"t3u5-l2", level:2, q:"Daily temperatures have mean 20 °C and SD 4 °C. Converted to Fahrenheit (multiply by 1.8, then add 32), what is the new standard deviation?", options:[
     {t:"4 °F, because the spread of the days hasn’t changed", why:"When you multiply every temperature by 1.8, the gaps between them get bigger. So the SD is multiplied by 1.8 too."},
     {t:"39.2 °F", why:"You used the whole formula (4 × 1.8 + 32). Adding 32 moves every value by the same amount, so it doesn’t change the SD."},
     {t:"68 °F", why:"68 °F is the new mean (20 × 1.8 + 32). For the SD, only the multiplication counts."},
     {t:"7.2 °F", ok:true, why:"When you multiply by 1.8, the SD is multiplied by 1.8 too. Adding 32 doesn’t change it. So the new SD is 4 × 1.8 = 7.2."}]},
   {id:"t3u5-cp04", lesson:"t3u5-l9", level:3, q:"Nine people’s monthly mobile data use, in GB: 1, 2, 2, 3, 3, 4, 5, 6, 46. Which summary describes a typical person best? (Use the textbook quartile method.)", options:[
     {t:"Mean 8 GB with SD about 14 GB", why:"The 46 pulls the mean above eight of the nine people, and it makes the SD much bigger. For skewed data, use the median and IQR."},
     {t:"Median 3 GB with IQR 45 GB", why:"45 is the range (46 − 1). The IQR is Q3 − Q1 = 5.5 − 2 = 3.5."},
     {t:"Median 3 GB with IQR 3.5 GB", ok:true, why:"The median is the 5th value, 3. The lower half is 1, 2, 2, 3, so Q1 = 2. The upper half is 4, 5, 6, 46, so Q3 = 5.5. The IQR is 5.5 − 2 = 3.5."},
     {t:"Mean 8 GB with IQR 3.5 GB", why:"The IQR is right, but it belongs with the median. One value pulls the mean up to 8."}]},
   {id:"t3u5-cp05", lesson:"t3u5-l8", level:2, q:"Repair times have Q1 = 25 and Q3 = 41 minutes. The five largest values are 52, 58, 63, 67 and 80. In a boxplot that marks outliers, where does the upper whisker end?", options:[
     {t:"At 80, the largest value in the whole data set", why:"There’s a simpler style of boxplot where the whisker goes this far. But a boxplot that marks outliers shows values beyond Q3 + 1.5 × IQR as points."},
     {t:"At 65, exactly on the upper fence", why:"The fence is a cut-off, and no repair took 65 minutes. The whisker stops at the largest value inside the fence."},
     {t:"At 63, with 67 and 80 as separate points", ok:true, why:"The IQR is 41 − 25 = 16, so the upper fence is 41 + 1.5 × 16 = 65. The largest value inside it is 63, and 67 and 80 are beyond it."},
     {t:"At 41, the third quartile (Q3)", why:"The box ends at Q3. The whisker goes on from there to the most extreme value inside the fence."}]},
   {id:"t3u5-cp06", lesson:"t3u5-l3", level:1, q:"A city report says the third quartile (Q3) of commute times is 40 minutes. What does that tell you?", options:[
     {t:"About 75% of commuters take 40 minutes or less", ok:true, why:"Q3 is the 75th percentile, so about three quarters of the values are at or below it."},
     {t:"The average commute is 40 minutes", why:"Q3 isn’t an average. The median is Q2, and Q3 is a quarter of the way down from the top."},
     {t:"About 25% of commuters take 40 minutes or less", why:"You’re thinking of Q1, the 25th percentile. At Q3, about 75% are at or below."},
     {t:"Three commuters took 40 minutes", why:"“Third” tells you which quartile it is. It doesn’t count people."}]},
   {id:"t3u5-cp07", lesson:"t3u5-l4", level:2, q:"Lina scored 31 on a reading test (mean 40, SD 6). What score on a math test (mean 70, SD 12) would be equally far below average?", options:[
     {t:"61: the same 9 points below the mean", why:"You compared the raw points, but the two tests have different spreads. 9 points are 1.5 SDs in reading but only 0.75 SDs in math."},
     {t:"52: z = −1.5 on both tests", ok:true, why:"In reading, z = (31 − 40) ÷ 6 = −1.5. The math score with the same z is 70 − 1.5 × 12 = 70 − 18 = 52."},
     {t:"58: one SD below the math mean", why:"58 is one SD below the math mean (70 − 12). But Lina was 1.5 SDs below the mean in reading."},
     {t:"54: the same share of the mean (77.5%)", why:"31 is 77.5% of 40, and 77.5% of 70 is about 54. But percentages of the mean ignore the spread, and z-scores use it."}]},
   {id:"t3u5-cp08", lesson:"t3u5-l10", level:3, q:"Cafés P and Q have median service times of 6 and 8 minutes, with IQRs of 7 and 8. Cafés R and S also have medians of 6 and 8, with IQRs of 1 and 1.5. Where is the 2-minute gap clearer?", options:[
     {t:"Equally clear: both gaps are 2 minutes", why:"Both gaps are 2 minutes, but a gap matters more when it’s large compared with the spread within each group."},
     {t:"Between P and Q, because their times vary more widely", why:"When times vary a lot, a gap of 2 minutes is small by comparison. The boxes of P and Q overlap a lot."},
     {t:"R and S: 2 minutes is large next to IQRs of 1 and 1.5", ok:true, why:"The middle halves of R and S are so narrow that S’s median is well above R’s box. For P and Q, 2 minutes is small next to IQRs of 7 and 8."},
     {t:"Neither: only means can be compared, not medians", why:"You can compare groups fairly with medians and IQRs, especially when the data are skewed."}]},
   {id:"t3u5-cp09", lesson:"t3u5-l5", level:1, q:"The correlation between the hours a store is open (x) and its daily sales (y) is r = 0.62. What is the correlation between sales (as x) and opening hours (as y)?", options:[
     {t:"−0.62, because the axes are swapped", why:"The direction stays the same when you swap the axes. Points that are high on one axis are still high on the other."},
     {t:"0.62", ok:true, why:"The correlation of x with y is the same as that of y with x. That’s also why r alone can’t show which one affects the other."},
     {t:"0.38, because 1 − 0.62 = 0.38", why:"There’s no rule like this. If you swap the variables, r stays the same."},
     {t:"It depends on which variable causes the other", why:"r tells you nothing about which variable is the cause, and it doesn’t change when you swap the two."}]},
   {id:"t3u5-cp10", lesson:"t3u5-l11", level:2, q:"A coach finds r close to 0 between height and points scored, using only players in a professional league, who are all very tall. What is the best explanation?", options:[
     {t:"Height probably has no link with scoring in this sport", why:"The coach has data for only a narrow range of heights. There could still be a link across all players."},
     {t:"r can’t be used with heights measured in centimeters", why:"r is the same in any units. The problem is the narrow range of heights."},
     {t:"The relationship is probably negative instead", why:"An r near 0 doesn’t point to a negative link. It means that there’s no straight-line pattern in these data."},
     {t:"A narrow range of heights usually shrinks r", ok:true, why:"r depends on the range that you look at. If the coach measures only very tall players, a pattern that may exist across all players stays hidden."}]},
   {id:"t3u5-cp11", lesson:"t3u5-l11", level:3, q:"Suppose that across 60 days, umbrella sales and the number of traffic accidents in a city have r = 0.7. A blogger says umbrellas make people drive badly. What is the strongest objection?", options:[
     {t:"An r of 0.7 is too weak to mean anything", why:"0.7 shows a fairly strong straight-line pattern. The size of r isn’t the problem. Ask what is behind the pattern."},
     {t:"Rainy days bring both: check whether the link remains on days with the same weather", ok:true, why:"Rain is a likely third variable, because it raises both umbrella sales and accidents. Compare days with similar weather before you say anything about the cause."},
     {t:"With only 60 days, r can’t be trusted at all", why:"You can see a clear pattern in 60 days. But even a reliable r can’t show the cause on its own."},
     {t:"The accidents probably cause people to buy umbrellas", why:"You’ve only turned the direction around, and that’s another guess. A third factor, rain, is much more likely."}
   ]},
   {id:"t3u5-cp12", lesson:"t3u5-l6", level:3, q:"A parent-and-child swim class has children about 130 cm tall and adults about 170 cm. A report calls the mean, 150 cm, “a typical height”. What is wrong?", options:[
     {t:"Nothing: the mean is the typical value of any set of heights", why:"The mean is a balance point. When two groups are far apart, the mean can be at a height that almost nobody has."},
     {t:"The mean must be miscalculated, because no one is 150 cm tall", why:"The calculation can be right. If nobody is near the mean, there are probably two groups mixed together."},
     {t:"It is bimodal: few are near 150, so describe each group", ok:true, why:"Two peaks usually mean that there are two groups, and one center can’t describe both. Give the center and spread of each group, and show the histogram."},
     {t:"Only the choice of average: the median would be typical", why:"When there are two peaks, the median can also be in the gap between them. It still doesn’t describe either group, so describe them separately."}]},
  ],
  codex:[
   {id:"distributions", title:"Distributions and their shapes", aka:["distribution","histogram","dot plot","skew","skewness","bimodal","normal distribution","bell curve","68–95–99.7 rule","empirical rule"], tags:["statistics","data","charts"],
    summary:"What a distribution is, how dot plots and histograms show it, the words for its shape, and the normal distribution with its 68–95–99.7 rule.",
    levels:{
     starter:[
      "A [[distribution]] is the pattern a set of values makes: which values occur, and how often. Think of it as the crowd photo rather than a single portrait.",
      "A **dot plot** puts one dot per value on a number line. A **[[histogram-chart|histogram]]** groups values into equal-width bins and draws a bar for each count, with the bars touching.",
      "Describe a distribution with four things: **shape**, **center**, **spread** and **unusual values**. Common shapes: **symmetric** (mirror halves), **skewed right** (a long tail to the right, like incomes or waiting times), **skewed left** (a long tail to the left, like scores on an easy test), and [[bimodal]] (two peaks, often two groups mixed together).",
      {key:"Skew is named after the side of the long tail, not the side of the peak."}
     ],
     builder:[
      "**Bins.** Use equal widths with round boundaries and say which bin a boundary value goes in (for example, “10 to under 20”). Try more than one [[bin-width|bin width]]: wide bins hide shape, narrow ones show chance bumps. Somewhere between about 5 and 20 bins is a common starting point (a rule of thumb). In spreadsheets, COUNTIFS builds the counts; Excel (Insert → Insert Statistic Chart → Histogram) and Google Sheets (Insert → Chart → Histogram chart) draw histograms directly.",
      "**Shape and averages.** The mean is pulled toward a long tail; the median isn’t. So right skew usually gives mean > median, left skew mean < median, and symmetric data mean ≈ median. OpenStax Section 2.6 notes this is a usual pattern rather than a rule, especially for discrete data.",
      "**The normal distribution** is a symmetric, bell-shaped model described by its mean and standard deviation. For roughly normal data, about 68% of values lie within 1 SD of the mean, 95% within 2 and 99.7% within 3 (the empirical rule).",
      "**Outliers** may be errors, cases from a different group, or real and important. Investigate before you change anything, and report what you did.",
      "**Which picture?** A dot plot suits small data sets (up to a few dozen values) because it shows every value. A histogram suits larger ones. A boxplot is compact and best for comparing groups, but hides shape details such as two peaks. Many analysts look at more than one."
     ],
     pro:[
      "**Skewness as a number.** Software reports a skewness coefficient (based on cubed deviations from the mean); positive means right skew. Different programs use slightly different small-sample adjustments, and with small samples the value is unstable, so a plot is usually more informative.",
      "**The empirical rule’s exact values** for a normal distribution are 68.27%, 95.45% and 99.73%. Within ±1.96 SD is 95% (to three significant figures), which is where the 1.96 in confidence intervals comes from (Unit 7, “Samples, uncertainty and inference”).",
      "**Checking normality.** A histogram with a bell shape is a start; a normal quantile plot (Q–Q plot), which should be roughly a straight line for normal data, is more sensitive. Many methods need only approximate normality, and sample means are close to normal for large samples even when the data aren’t (the central limit theorem).",
      "**Kernel density plots** smooth a histogram into a curve; they avoid bin edges but introduce a bandwidth choice that plays the same role as bin width.",
      "**Transformations.** Strongly right-skewed positive data (incomes, concentrations) often look roughly symmetric after taking logarithms, which can make summaries and models more sensible. OpenIntro Section 2.1.7 introduces this.",
      "**Unequal bins.** If bins must have different widths (for example, income bands published by a statistics office), bar heights should show density (count ÷ bin width), not raw counts; otherwise wide bins look misleadingly large. Equal widths avoid the problem."
     ]},
    related:["centre-spread","boxplots","averages-misleading","chart-types"],
    read:[{book:"ostat", where:"Chapter 2, Sections 2.2 and 2.6"},{book:"openintro", where:"Chapter 2, Section 2.1.3 “Histograms and shape”"}],
    sources:[{t:"OpenStax Introductory Statistics 2e, 2.2 Histograms, Frequency Polygons, and Time Series Graphs", url:"https://openstax.org/books/introductory-statistics-2e/pages/2-2-histograms-frequency-polygons-and-time-series-graphs"},{t:"OpenStax Introductory Statistics 2e, 2.6 Skewness and the Mean, Median, and Mode", url:"https://openstax.org/books/introductory-statistics-2e/pages/2-6-skewness-and-the-mean-median-and-mode"},{t:"OpenStax Introductory Statistics 2e, 6.1 The Standard Normal Distribution", url:"https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution"}], checked:"2026-11"},

   {id:"centre-spread", title:"Center and spread", aka:["measures of center","measures of spread","range","standard deviation","interquartile range","IQR","robust statistics","trimmed mean","variability"], tags:["statistics","data"],
    summary:"Choosing a typical value and a measure of spread that suit the data: mean with SD, or median with IQR, and why the range is fragile.",
    levels:{
     starter:[
      "Every summary of numbers needs two parts: a **center** (a typical value) and a **spread** (how far values range around it).",
      {list:[
        "Center: the [[mean-stat|mean]] or the [[median-stat|median]] (see {{averages-misleading}}).",
        "Spread: the [[range-stat|range]] (largest minus smallest), the [[standard-deviation|standard deviation]] (typical distance from the mean) or the [[interquartile-range|interquartile range]] (width of the middle half)."
      ]},
      "Example (practice data): 15 clinic waits (4 to 41 minutes) have mean 13.1 and median 11, range 37, SD 9.0 and IQR 7. Remove the one 41-minute wait and the range and SD roughly halve, while the median and IQR barely move.",
      {key:"Mean with SD for roughly symmetric data; median with IQR for skewed data or data with outliers."},
      "Why it matters: two classes can have the same average score while one has everyone close together and the other has a huge gap between strong and struggling students. Center alone can’t tell them apart."
     ],
     builder:[
      "**Robust or not.** A [[robust-statistic|robust statistic]] changes little when a few values are extreme. The median, quartiles and IQR are robust; the mean, SD and range are not. A trimmed mean (dropping a set percentage from each end) is in between.",
      "**SD in practice.** Sample SD divides by n − 1 (STDEV.S in Excel, Google Sheets and LibreOffice Calc; STDEV also works there and in Numbers); population SD divides by n (STDEV.P, or STDEVP). The SD is 0 only if all values are equal, is unchanged when you add a constant to every value, and is multiplied by k when every value is multiplied by k.",
      "**Warning signs.** If mean − SD falls below a natural floor such as zero, the data are probably strongly right-skewed and mean ± SD is a poor summary.",
      "**Range.** Easy but depends on two values and tends to grow with sample size. Use MAX − MIN, and report it with another measure.",
      "**Reporting.** “Median 11 minutes (quartiles 8 and 15; IQR 7), n = 15”. Many papers write this as “IQR 8–15”, giving the two quartiles rather than their difference. For symmetric data: “mean 64.8 (SD 11.2), n = 120”. Round to a precision the data support.",
      "**Show it too.** Summaries are best read next to a dot plot, histogram or boxplot, so readers can see the shape that justified your choice of summary."
     ],
     pro:[
      "**Variance** (the SD squared) adds up nicely for independent variables, which is why theory uses it, but it is in squared units; report the SD.",
      "**Other robust spreads.** The median absolute deviation (MAD), the median of the distances from the median (each taken without its sign), is very resistant to outliers; multiplied by about 1.4826 it estimates the SD for normal data.",
      "**SD is not the standard error.** The SD describes individuals and does not shrink as n grows; the [[standard-error|standard error]] of the mean (SD ÷ √n) describes uncertainty in the mean and does.",
      "**Coefficient of variation** (SD ÷ mean) compares spread across variables with different units or scales, but only makes sense for data on a ratio scale with a true zero.",
      "**Precision.** A common rule of thumb is to report summary statistics to no more than one decimal place beyond the raw data. Excess digits suggest precision a sample can’t provide.",
      "**Trimmed means in software.** A 10% trimmed mean drops the lowest 10% and highest 10% of values. Spreadsheets with a TRIMMEAN function usually take the **total** fraction to remove (0.2 for 10% from each end), and round the number of values removed down to an even count, so check the help page for your app before comparing results.",
      "**Ordinal data.** For ratings such as 1 to 5, the median and quartiles are safer than the mean and SD, because the distances between categories aren’t known to be equal (see {{likert-scales}})."
     ]},
    related:["distributions","percentiles-quartiles","z-scores","averages-misleading","common-functions"],
    read:[{book:"ostat", where:"Chapter 2, Sections 2.5 and 2.7"},{book:"openintro", where:"Chapter 2, Sections 2.1.4 and 2.1.6"}],
    sources:[{t:"OpenStax Introductory Statistics 2e, 2.7 Measures of the Spread of the Data", url:"https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data"},{t:"OpenIntro Statistics 4e (source files)", url:"https://github.com/OpenIntroStat/openintro-statistics"}], checked:"2026-11"},

   {id:"percentiles-quartiles", title:"Percentiles and quartiles", aka:["percentile","quartile","Q1","Q3","percentile rank","QUARTILE.INC","QUARTILE.EXC","PERCENTILE.INC","PERCENTILE.EXC","quantile"], tags:["statistics","data","spreadsheets"],
    summary:"Where a value stands in a data set, how quartiles are found by hand and in apps, and why different methods give slightly different answers.",
    levels:{
     starter:[
      "The k-th [[percentile]] is a value with about k% of the data at or below it. The 90th percentile on a test means about 90% of test-takers scored the same or lower; it says nothing about the percentage of questions answered correctly.",
      "The [[quartile|quartiles]] split sorted data into four quarters: **Q1** (25th percentile), **Q2** (the median) and **Q3** (75th percentile). Q3 − Q1 is the [[interquartile-range|IQR]].",
      "By hand (the OpenStax method): sort, find the median, then Q1 is the median of the lower half and Q3 the median of the upper half, leaving the median out of both halves when the number of values is odd.",
      {tip:"Different apps and books calculate quartiles slightly differently. That’s expected; say which method you used."},
      "Percentiles are everywhere: growth charts for children, test reports, income statistics (“the top 10%”) and internet speed tests (“faster than 80% of users”). Always ask who the comparison group is."
     ],
     builder:[
      "**Spreadsheet functions.** Excel, Google Sheets and LibreOffice Calc have QUARTILE.INC and PERCENTILE.INC (same as the older QUARTILE and PERCENTILE), which use the sorted position 1 + p(n − 1), and QUARTILE.EXC and PERCENTILE.EXC, which use position p(n + 1). Both interpolate between neighboring values. Apple Numbers has QUARTILE and PERCENTILE; its help example matches the inclusive method.",
      {ex:"Scores: 52 60 63 67 70 74 81 95  (n = 8)\nTextbook:      Q1 61.5   Q3 77.5\nQUARTILE.INC:  Q1 62.25  Q3 75.75\nQUARTILE.EXC:  Q1 60.75  Q3 79.25", label:"Same data, three answers", mono:true},
      "**Errors.** The .EXC functions return #NUM! (Err:504 in LibreOffice) when the position falls outside the data, for example the 90th percentile of 8 values (0.9 × 9 = 8.1). QUARTILE.EXC also rejects quart values 0 and 4.",
      "**Percentile rank** of a value: OpenStax uses (x + 0.5y) ÷ n × 100, where x counts values below it and y values equal to it. Spreadsheets offer PERCENTRANK functions (such as PERCENTRANK.INC), which use their own definitions, so results can differ slightly from the textbook formula.",
      "**Checking your app.** Type a small list such as 52, 60, 63, 67, 70, 74, 81, 95 and compare QUARTILE.INC and QUARTILE.EXC with the table above. If an app or a statistics package gives a third answer, it is using another of the standard methods."
     ],
     pro:[
      "**There is no single standard.** NIST’s e-Handbook (Section 7.2.6.2) states there is no universally accepted way to interpolate percentiles. Hyndman and Fan (1996, *The American Statistician*) described nine sample-quantile definitions (types 1 to 9). Excel’s .INC method is type 7, which is also R’s default; the .EXC method is type 6, the default in NIST’s e-Handbook (and its Dataplot software); Hyndman and Fan recommended type 8. Types 6 to 8 give similar results, differing mainly in small samples.",
      "**Textbook methods.** The median-of-halves method is close to Tukey’s hinges, but Tukey’s hinges **include** the median in both halves when n is odd, so they can differ. OpenStax also gives a percentile formula with position (k ÷ 100)(n + 1), averaging the two neighbors when the position isn’t a whole number (not proportional interpolation), so it can disagree slightly with PERCENTILE.EXC.",
      "**Why it matters.** Quartiles feed IQRs, boxplot fences and outlier flags. In small data sets a different method can move a fence enough to change whether a value is flagged. Use one method consistently and state it, especially when comparing groups or reproducing someone else’s results.",
      "**Large data.** With thousands of values, the methods differ by tiny amounts, often less than the precision of the measurements.",
      "**Grouped data.** When only a frequency table is available (counts per band), percentiles are estimated by interpolating within the band that contains them, which assumes values are spread evenly inside it."
     ]},
    related:["boxplots","centre-spread","distributions","common-functions"],
    read:[{book:"ostat", where:"Chapter 2, Section 2.3 “Measures of the Location of the Data”"},{book:"openintro", where:"Chapter 2, Section 2.1.5"}],
    sources:[{t:"OpenStax Introductory Statistics 2e, 2.3 Measures of the Location of the Data", url:"https://openstax.org/books/introductory-statistics-2e/pages/2-3-measures-of-the-location-of-the-data"},{t:"NIST/SEMATECH e-Handbook of Statistical Methods, 7.2.6.2 Percentiles", url:"https://www.itl.nist.gov/div898/handbook/prc/section2/prc262.htm"},{t:"Microsoft Support: QUARTILE.EXC function", url:"https://support.microsoft.com/en-us/office/quartile-exc-function-5a355b7a-840b-4a01-b0f1-f538c2864cad"}], checked:"2026-11"},

   {id:"boxplots", title:"Boxplots and the 1.5 × IQR rule", aka:["box plot","box-and-whisker plot","five-number summary","whiskers","fences","Tukey","outlier rule","mild outlier","extreme outlier"], tags:["statistics","charts","data"],
    summary:"The five-number summary, how to draw a boxplot with fences and outliers, how to read one, and what it hides.",
    levels:{
     starter:[
      "A [[boxplot]] draws the [[five-number-summary|five-number summary]]: minimum, Q1, median, Q3 and maximum. The **box** runs from Q1 to Q3, with a line at the median; **whiskers** reach out toward the smallest and largest values.",
      "Most software also marks unusual values separately. Values more than 1.5 × IQR beyond the box are drawn as individual points: potential [[outlier|outliers]].",
      "Example (practice data): clinic waits with Q1 = 8, median 11 and Q3 = 15. The IQR is 7, so the fences are 8 − 10.5 = −2.5 and 15 + 10.5 = 25.5. The whiskers reach 4 and 22, and the 41-minute wait is drawn as a separate point.",
      {key:"Boxplots are excellent for comparing groups side by side on one scale."},
      "Read a boxplot from the middle out: the median line, then the box (the middle half), then the whiskers, then any points."
     ],
     builder:[
      "**Drawing one.** Sort; find Q1, median and Q3; compute the IQR and fences (Q1 − 1.5 × IQR, Q3 + 1.5 × IQR); draw the box and median; extend each whisker to the most extreme value **inside** its fence; plot values beyond the fences as points.",
      "**Two styles.** OpenStax Section 2.4 first draws whiskers to the minimum and maximum, then notes that many boxplots mark outliers with dots instead. Check which style a chart uses before reading its whiskers as the extremes.",
      "**Reading one.** Median line = center; box length = IQR; uneven halves and whiskers suggest skew; points = values worth checking.",
      "**In apps.** Excel’s Box and Whisker chart (Insert → Insert Statistic Chart; Microsoft 365 and Excel 2016 or later on Windows, Excel 2021 or later on Mac, and Excel on iPad and iPhone) offers “Inclusive median” and “Exclusive median” quartile calculations. Elsewhere, draw it from the five numbers.",
      "**What it hides.** The number of values and any multiple peaks. Show the points or give n when data are few.",
      "**Orientation.** Boxplots can be drawn horizontally (easier to label on a phone) or vertically. Either is fine, as long as the axis is evenly scaled, labeled with units, and shared by every group being compared."
     ],
     pro:[
      "**Fences and names.** The NIST/SEMATECH e-Handbook (Section 7.1.6) calls points beyond the inner fences (1.5 × IQR) mild outliers and beyond the outer fences (3 × IQR) extreme outliers. The 1.5 × IQR convention comes from John Tukey’s exploratory data analysis work in the 1970s.",
      "**Flag rates.** For normally distributed data, the inner fences fall at about ±2.7 SD, so about 0.7% of values are flagged by chance. Large data sets therefore show many points that are perfectly ordinary; for skewed data the rate is higher on the long-tail side.",
      "**Quartile method matters.** The fences depend on Q1 and Q3, so the quartile method (see {{percentiles-quartiles}}) can decide whether a borderline value is drawn as a point in small samples.",
      "**Variants.** Notched boxplots add notches showing approximate uncertainty around the median; variable-width boxplots scale box width by sample size; violin plots and jittered dots (or a “raincloud” of points) show the full shape. Adjusted boxplots for skewed data exist in specialist software.",
      "**Honest use.** Label the axis and units, use one scale for all groups, and say what the whiskers represent.",
      "**Software differences.** Besides the quartile method, programs differ in whether whiskers reach the most extreme value inside the fence or the fence itself, and in whether means are marked (Excel can show a mean marker). The caption should say what is drawn."
     ]},
    related:["percentiles-quartiles","comparing-groups","distributions","chart-types"],
    read:[{book:"ostat", where:"Chapter 2, Section 2.4 “Box Plots”"},{book:"openintro", where:"Chapter 2, Section 2.1.5 “Box plots, quartiles, and the median”"}],
    sources:[{t:"OpenStax Introductory Statistics 2e, 2.4 Box Plots", url:"https://openstax.org/books/introductory-statistics-2e/pages/2-4-box-plots"},{t:"NIST/SEMATECH e-Handbook of Statistical Methods, 7.1.6 What are outliers in the data?", url:"https://www.itl.nist.gov/div898/handbook/prc/section1/prc16.htm"},{t:"Microsoft Support: Create a box and whisker chart", url:"https://support.microsoft.com/en-us/office/create-a-box-and-whisker-chart-62f4219f-db4b-4754-aca8-4743f6190f0d"}], checked:"2026-11"},

   {id:"z-scores", title:"z-scores (standardized scores)", aka:["z-score","standard score","standardizing","STANDARDIZE","standard deviations from the mean"], tags:["statistics","data"],
    summary:"Measuring how far a value is from the mean in standard deviations, to compare values on different scales, with the limits for skewed data and outlier screening.",
    levels:{
     starter:[
      "A [[z-score]] says how many standard deviations a value is above or below the mean: **z = (value − mean) ÷ SD**.",
      "Amara scored 78 in chemistry (mean 70, SD 8) and 85 in history (mean 80, SD 10). Her z-scores are 1.0 and 0.5, so her chemistry result stands further above its class, even though the raw score is lower.",
      "Positive z is above the mean, negative below, zero at the mean. z-scores have no units, so results from different tests, sports or measurements can be compared.",
      {tip:"To go back to the original units: value = mean + z × SD."},
      "Everyday uses include comparing a child’s measurements with a reference group, comparing results from tests with different maximum scores, and spotting values that are unusually far from the rest."
     ],
     builder:[
      "**Spreadsheets.** Put the mean and SD in fixed cells and use absolute references: `=(A2-$D$1)/$D$2`, or STANDARDIZE(value, mean, SD) in Excel, Google Sheets, LibreOffice Calc and Numbers. Use the same SD (sample or population) for every z-score you compare.",
      "**Interpreting size.** For roughly [[normal-distribution|normal]] data, about 68% of z-scores lie between −1 and 1, 95% between −2 and 2 and 99.7% between −3 and 3. Flags such as “z beyond ±2” or “z beyond ±3” are conventions. (You may see this written |z| > 3: the bars mean the size of z without its sign.)",
      "**Skewed data.** z-scores are less meaningful: in right-skewed waiting times, a 41-minute wait has z ≈ 3.1 but the shortest wait only z ≈ −1.0. Percentiles describe position better for skewed data.",
      "**Lower can be better.** For times, a more negative z means faster than typical. Say which direction is good.",
      "**z-scores average to zero.** In any data set, the z-scores (using that data set’s own mean and SD) have mean 0 and SD 1. That makes a quick check of a spreadsheet column: if your z-scores don’t average to about 0, a reference probably slipped when you filled the formula down.",
      "**Compare like with like.** A z-score is relative to its group. A z of 1 in a class of beginners and a z of 1 in a class of experts are equally far above their own averages, but not equal performances in absolute terms."
     ],
     pro:[
      "**Masking.** An extreme value inflates the mean and SD used to judge it. With the sample SD, the largest possible z (ignoring its sign) in a data set of n values is (n − 1) ÷ √n (Shiffler, 1988): about 1.79 for n = 5, 2.85 for n = 10, and just over 3 only from n = 11. So “z beyond ±3” can never flag anything in 10 or fewer values. Robust alternatives standardize with the median and MAD, or use IQR fences.",
      "**Standardizing a variable** (converting every value to z) gives it mean 0 and SD 1 but does **not** change its shape: skewed data stay skewed. It is common before combining variables measured in different units, or in some statistical models.",
      "**Population versus sample.** Theory writes z = (x − μ) ÷ σ with population values; with data you use the sample mean and SD, as OpenStax Section 2.7 shows. For large n the difference is negligible.",
      "**Related scales.** IQ-style scores (mean 100, SD 15), T-scores (mean 50, SD 10) and many test scales are z-scores rescaled to avoid negatives and decimals.",
      "**From z to percentile.** Only for approximately normal data does a z-score convert to a percentile with a normal table (z = 1 is about the 84th percentile). For other shapes, use the actual percentile instead."
     ]},
    related:["centre-spread","comparing-groups","distributions","correlation-coefficient"],
    read:[{book:"ostat", where:"Chapter 2, Section 2.7, and Chapter 6, Section 6.1"},{book:"openintro", where:"Chapter 4, Section 4.1.2 “Standardizing with Z-scores”"}],
    sources:[{t:"OpenStax Introductory Statistics 2e, 6.1 The Standard Normal Distribution", url:"https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution"},{t:"Google Docs Editors Help: Google Sheets function list (STANDARDIZE)", url:"https://support.google.com/docs/table/25273"}], checked:"2026-11"},

   {id:"comparing-groups", title:"Comparing groups", aka:["side-by-side boxplots","group comparison","difference in medians","effect size","Simpson’s paradox"], tags:["statistics","data","research"],
    summary:"Comparing distributions across groups by center, spread, shape and outliers, judging a difference against the spread, and avoiding overclaiming.",
    levels:{
     starter:[
      "To compare groups (two clinics, two classes, two districts), compare the same four features you use for one distribution: **center**, **spread**, **shape** and **unusual values**, on one shared scale.",
      "Side-by-side [[boxplot|boxplots]] make this quick. Example (practice data): streetlight repairs took a median of 5 days in District A and 8.5 days in District B, with similar IQRs (4 and 5 days), and one very slow 21-day repair in A.",
      "A difference matters more when it is large compared with the spread inside each group.",
      {key:"A difference between groups is a description, not an explanation. Ask what else differs between them."},
      "Always give the number of cases in each group. A difference between two groups of 6 is much less trustworthy than the same difference between two groups of 600."
     ],
     builder:[
      "**Use matching summaries.** If either group is skewed or has outliers, compare medians and IQRs. In the streetlight data, A’s SD (5.1) is bigger than B’s (3.8) only because of one value; without it, A’s SD is 2.2.",
      "**Judge size against spread.** Here the medians differ by 3.5 days, close to one IQR, and B’s median is above A’s Q3. An [[effect-size|effect size]] such as a standardized mean difference expresses this in SD units.",
      "**Be fair.** Same units, same time period, rates rather than counts when group sizes differ, and the same quartile method for every group. Give n for each group.",
      "**Don’t overclaim.** With small groups, chance alone produces differences; whether a difference is bigger than chance is an inference question (Unit 7, “Samples, uncertainty and inference”). And groups often differ in other ways ([[confounder|confounders]]), so a difference doesn’t show cause.",
      "**Pictures.** Side-by-side boxplots on one axis are the standard. For small groups, add the individual points (jittered dot plots). OpenIntro also shows hollow histograms, outlines of each group’s histogram drawn over each other.",
      "**Write it up.** One sentence each for center, spread and unusual values, with numbers, then one sentence on what the comparison can’t show.",
      "**Overlap matters.** Even when medians differ clearly, many individuals in the “slower” group may do better than many in the “faster” one. Saying how much the boxes overlap keeps a comparison honest."
     ],
     pro:[
      "**Standardized mean difference.** Cohen’s d divides the difference in means by a pooled SD. For the streetlight data, d ≈ (9.08 − 6.42) ÷ 4.45 ≈ 0.60, but the outlier distorts both the means and the pooled SD, so a median-based description is more trustworthy here. Rules of thumb for “small” or “large” d are context-dependent.",
      "**Overlap.** Many readers misjudge how much two groups overlap. Showing the individual points, or stating something like “B’s median exceeds 75% of A’s repairs”, makes overlap concrete.",
      "**[[simpsons-paradox|Simpson’s paradox]].** An overall comparison can reverse within every subgroup when the groups have different make-ups (for example, if one district has a much larger share of complex faults). Stratify by plausible third variables before interpreting a difference.",
      "**Many groups.** With many groups, order them by median, use one axis, and beware of drawing conclusions from the most extreme of many small groups, which are extreme partly by chance.",
      "**Inference.** Confidence intervals for a difference, t-tests, and rank-based tests (such as the Mann–Whitney test) come next; descriptive comparisons should always accompany them.",
      "**Paired data.** When the same people are measured twice (before and after), compare the differences within each person, not two separate groups; the pairing removes much of the person-to-person spread."
     ]},
    related:["boxplots","z-scores","centre-spread","crosstabs"],
    read:[{book:"openintro", where:"Chapter 2, Section 2.2.6 “Comparing numerical data across groups”"},{book:"ostat", where:"Chapter 2, Section 2.4 “Box Plots”"}],
    sources:[{t:"OpenStax Introductory Statistics 2e, 2.4 Box Plots", url:"https://openstax.org/books/introductory-statistics-2e/pages/2-4-box-plots"},{t:"OpenIntro Statistics 4e (source files)", url:"https://github.com/OpenIntroStat/openintro-statistics"}], checked:"2026-11"},

   {id:"correlation-coefficient", title:"Pearson’s correlation coefficient", aka:["Pearson’s r","correlation coefficient","r","CORREL","PEARSON","scatterplot","Anscombe’s quartet","linear association"], tags:["statistics","data","research"],
    summary:"How r measures the direction and strength of a straight-line relationship, how to calculate and read it, and why it needs a scatterplot and doesn’t show cause.",
    levels:{
     starter:[
      "[[pearson-r|Pearson’s r]] is a number from −1 to +1 that measures how closely two variables follow a **straight line**. Positive r means one tends to rise as the other rises; negative r means one falls as the other rises; r near 0 means no straight-line pattern.",
      "Always look at the **scatterplot** too. A strong curve can have r near 0, and one unusual point can create or destroy a correlation.",
      "Anscombe’s quartet (1973) is four small data sets with the same means, SDs and r (0.82) but completely different scatterplots.",
      {key:"A [[correlation]] is not [[causation]]. See {{correlation-causation}}."},
      "Example (practice data): six learners’ weekly hours of practice and test scores give r = 0.95, a strong positive straight-line pattern. Adding one learner who practiced a lot but scored very low drops r to −0.12."
     ],
     builder:[
      "**Definition.** Convert x and y to z-scores (using the sample SD), multiply each pair, add the products and divide by n − 1. Points above or below average on **both** variables push r up; points above on one and below on the other push it down.",
      {ex:"Hours 1–6, scores 52 58 55 66 70 72\nSum of z-score products = 4.73\nr = 4.73 ÷ 5 = 0.946", label:"Example", mono:true},
      "**In apps.** CORREL(range1, range2) or PEARSON(range1, range2) in Excel, Google Sheets and LibreOffice Calc; CORREL in Numbers.",
      "**r is not:** a percentage, the slope, or evidence of direction. It is unchanged by changes of units and by swapping x and y. It shrinks when you look at only a narrow range of x.",
      "**Outliers.** Report r with and without dominant points, and show the plot. In the example, adding one point (7 hours, score 30) changes r from 0.95 to −0.12.",
      "**Describing strength.** Different fields use different words for the same r, so give the number. In a careful report: “r = 0.62 (n = 48); the scatterplot shows a roughly linear pattern with no dominant points.”",
      "**Correlation and cause.** A strong r may come from a third variable, reverse causation or chance; see {{correlation-causation}}.",
      "**Check the plot for:** a curve (r understates it), clusters (two groups can create a correlation that doesn’t exist within either), and one or two points far from the rest."
     ],
     pro:[
      "**Anscombe’s values.** In all four sets: mean of x = 9, variance of x = 11, mean of y ≈ 7.50, variance of y ≈ 4.12–4.13, r ≈ 0.816, and least-squares line y ≈ 3.00 + 0.500x. The data ship with R as `datasets::anscombe` (from Anscombe, 1973, *The American Statistician* 27(1)).",
      "**r and regression.** The slope of the least-squares line is r × (SD of y ÷ SD of x), and r² is the share of the variance in y accounted for by the linear fit (simple linear regression, Unit 7, “Samples, uncertainty and inference”).",
      "**Alternatives.** Spearman’s rank correlation (Pearson’s r computed on ranks) measures monotonic relationships and resists outliers; Kendall’s tau is another rank-based measure.",
      "**Ecological correlations.** Correlations between group averages (countries, towns) are usually much stronger than between individuals, and don’t describe individuals (the ecological fallacy).",
      "**Significance versus size.** With very large n, tiny r values become “statistically significant” (OpenStax Section 12.4 tests r); with small n, large r values can arise by chance. Report r with n and, ideally, a confidence interval.",
      "**Range restriction.** Studies that only include a narrow slice of people (for example, admitted students only) usually find weaker correlations than in the full population, which can make a useful predictor look useless."
     ]},
    related:["correlation-causation","z-scores","linear-regression","chart-types"],
    read:[{book:"ostat", where:"Chapter 12, Sections 12.2 “Scatter Plots” and 12.3 “The Regression Equation”"},{book:"openintro", where:"Chapter 8, Section 8.1.4 “Describing linear relationships with correlation”"}],
    sources:[{t:"OpenStax Introductory Statistics 2e, 12.3 The Regression Equation", url:"https://openstax.org/books/introductory-statistics-2e/pages/12-3-the-regression-equation"},{t:"R source: the anscombe data set (datasets package)", url:"https://github.com/wch/r-source/blob/trunk/src/library/datasets/data/anscombe.R"}], checked:"2026-11"}
  ],
  terms:[
   {id:"distribution", term:"Distribution", def:"The pattern a set of values makes: which values occur and how often. Shown with dot plots, histograms or boxplots.", codex:"distributions"},
   {id:"skewness", term:"Skewness", def:"Lack of symmetry in a distribution. Skewed right means a long tail toward high values; skewed left, a long tail toward low values.", codex:"distributions"},
   {id:"bimodal", term:"Bimodal", def:"Having two clear peaks. Often a sign that two different groups are mixed together in the data.", codex:"distributions"},
   {id:"bin-width", term:"Bin width", def:"The width of each interval a histogram counts values in. Changing it can make the same data look quite different.", codex:"distributions"},
   {id:"normal-distribution", term:"Normal distribution", def:"A symmetric, bell-shaped model described by its mean and standard deviation. About 68%, 95% and 99.7% of values lie within 1, 2 and 3 SDs of the mean.", codex:"distributions"},
   {id:"outlier", term:"Outlier", def:"A value far from the rest of the data. It may be an error, a case from a different group, or real and important, so investigate before acting.", codex:"boxplots"},
   {id:"range-stat", term:"Range", def:"The largest value minus the smallest. Easy to calculate, but depends entirely on the two most extreme values.", codex:"centre-spread"},
   {id:"robust-statistic", term:"Robust statistic", def:"A summary that changes little when a few values are extreme or wrong, such as the median or the interquartile range.", codex:"centre-spread"},
   {id:"interquartile-range", term:"Interquartile range (IQR)", def:"Q3 minus Q1: the width of the middle half of the data. A robust measure of spread.", codex:"centre-spread"},
   {id:"percentile", term:"Percentile", def:"A value with about a given percentage of the data at or below it. The 90th percentile has about 90% of values at or below it.", codex:"percentiles-quartiles"},
   {id:"percentile-rank", term:"Percentile rank", def:"For a given value, the percentage of the data at or below it. The reverse question to finding a percentile.", codex:"percentiles-quartiles"},
   {id:"quartile", term:"Quartile", def:"One of three values that split sorted data into quarters: Q1 (25th percentile), the median and Q3 (75th percentile). Methods differ slightly between apps.", codex:"percentiles-quartiles"},
   {id:"five-number-summary", term:"Five-number summary", def:"The minimum, Q1, median, Q3 and maximum of a data set: the numbers a boxplot draws.", codex:"boxplots"},
   {id:"boxplot", term:"Boxplot", def:"A chart of the five-number summary: a box from Q1 to Q3 with a median line, whiskers, and points for potential outliers beyond 1.5 × IQR.", codex:"boxplots"},
   {id:"z-score", term:"z-score", def:"How many standard deviations a value lies above (positive) or below (negative) the mean: (value − mean) ÷ SD.", codex:"z-scores"},
   {id:"pearson-r", term:"Pearson’s r", def:"The correlation coefficient: a number from −1 to +1 measuring the direction and strength of a straight-line relationship between two numeric variables.", codex:"correlation-coefficient"},
   {id:"scatter-pattern", term:"Scatterplot pattern", def:"How the points in a scatterplot are arranged, described by direction, form (straight or curved), strength and unusual points.", codex:"correlation-coefficient"},
    {id:"variance-stat", term:"Variance", def:"The average squared distance from the mean (dividing by n − 1 for a sample). Its square root is the standard deviation. It is in squared units, so reports usually give the SD instead.", codex:"centre-spread"},
    {id:"boxplot-fence", term:"Fence (boxplot)", def:"A cut-off 1.5 IQRs beyond a quartile: Q1 − 1.5 × IQR and Q3 + 1.5 × IQR. Values beyond a fence are drawn as separate points, as potential outliers.", codex:"boxplots"},
    {id:"trimmed-mean", term:"Trimmed mean", def:"The mean after dropping a fixed share of the smallest and largest values. It reacts less to extreme values than the ordinary mean.", codex:"centre-spread"}
  ],
  bank:[
   /* ---- Lesson 1 · Seeing a distribution ---- */
   {id:"t3u5-q01", lesson:"t3u5-l1", level:1, q:"What does a histogram show?", options:[
     {t:"How many values fall in each equal-width interval", ok:true, why:"A histogram cuts the number line into bins, counts the values in each one and shows the counts as touching bars. That way, you see the shape of a numeric distribution."},
     {t:"How separate categories compare, with gaps between the bars", why:"You’re describing a bar chart. The bars of a histogram follow a number line, so their order is fixed."},
     {t:"How one variable changes over time", why:"To show change over time, you’d usually use a line chart (a time series)."},
     {t:"How two numeric variables relate", why:"To see how two numeric variables relate, you’d use a scatterplot."}
   ]},
   {id:"t3u5-q07", lesson:"t3u5-l1", level:3, q:"Mei shows her manager a histogram of delivery times with bins one hour wide; almost every delivery falls in a single bar. Her manager wants to know whether some deliveries are much slower than others. What should Mei try?", options:[
     {t:"Narrower bins, such as 10 minutes, to reveal the shape and any long tail", ok:true, why:"One-hour bins are so wide that almost all deliveries end up in one bar. With narrower bins, Mei can show her manager if some deliveries are much slower."},
     {t:"Even wider bins, so the chart looks simpler", why:"Wider bins hide even more, and the manager wants to see the differences between deliveries."},
     {t:"Unequal bins, with narrow ones only where the slow deliveries are", why:"When bins have different widths, the heights of the bars can mislead people. Keep all bins the same width."},
     {t:"A pie chart of the bins instead", why:"A pie chart loses the order of the number line. A histogram with a sensible bin width works better here."}
   ]},
   {id:"t3u5-q09", lesson:"t3u5-l1", level:1, q:"What does a dot plot show that a single average can’t?", options:[
     {t:"Every value, so you can see clusters, gaps and spread", ok:true, why:"A dot plot keeps every value, so you see the whole distribution. You also notice unusual values."},
     {t:"The exact mean, more accurately than a calculation could", why:"A dot plot doesn’t calculate anything. You get the mean from a formula."},
     {t:"Which variable causes which", why:"A dot plot shows how the values of one variable are distributed. It can’t show a cause."},
     {t:"How values change over time", why:"A dot plot usually ignores the order in time. You’d use a line chart to show change over time."}
   ]},
   {id:"t3u5-q46", lesson:"t3u5-l1", level:2, q:"Kenji makes a frequency table of 40 delivery times. His counts are 9, 14, 10, 5 and 3. What should he check?", options:[
     {t:"The counts add up to 41, so one delivery was counted twice", ok:true, why:"9 + 14 + 10 + 5 + 3 = 41, but there are only 40 deliveries. Kenji probably put a value on a boundary into two bins. Each value goes in only one."},
     {t:"Nothing: the counts look sensible", why:"Add up the counts. You get 41, but there are only 40 deliveries, and the two numbers must match."},
     {t:"Whether his bins are too wide", why:"Wide bins change the picture, but they can’t make the total wrong. The total is 41, so Kenji made a mistake when he counted."},
     {t:"Whether he should use a bar chart instead", why:"Another type of chart doesn’t fix a counting error. Kenji first has to make the counts add up to 40."}
   ]},
   {id:"t3u5-q47", lesson:"t3u5-l1", level:2, q:"Waits are in A2:A16, with 20 in C4 and 30 in D4. What does `=COUNTIFS($A$2:$A$16,\">=\"&C4,$A$2:$A$16,\"<\"&D4)` count?", options:[
     {t:"The waits of at least 20 and under 30 minutes", ok:true, why:"The `&` joins each sign to the number in its cell, so the tests become `>=20` and `<30`. COUNTIFS counts the waits that pass both tests."},
     {t:"The waits of exactly 20 or exactly 30 minutes", why:"The signs `>=` and `<` describe a range from 20 up to (not including) 30, not two single values."},
     {t:"The waits above 20 and up to and including 30", why:"`>=` includes 20, and `<` leaves out 30. So you get the bin “20 to under 30”."},
     {t:"The cells C4 and D4 themselves", why:"COUNTIFS counts cells in the range A2:A16. C4 and D4 only give it the numbers for the two tests."}
   ]},
   {id:"t3u5-q48", lesson:"t3u5-l1", level:1, q:"Why do the bars of a histogram touch, while the bars of a bar chart usually have gaps?", options:[
     {t:"A histogram’s bins follow each other along a number line with no gaps", ok:true, why:"Each bin starts where the last one ended, so the bars touch. A bar chart shows separate categories, so it makes sense to leave gaps between them."},
     {t:"Histograms always have more bars than bar charts, so they need to save space", why:"The number of bars isn’t the reason. Even a histogram with only three bins has touching bars."},
     {t:"It is only a style choice with no meaning", why:"The touching bars do have a meaning. They show that the bins cover a continuous number line."},
     {t:"Bar charts show bigger numbers than histograms", why:"Both charts can show any counts. But a histogram has bins on a number line, and a bar chart has separate categories."}
   ]},
   /* ---- Lesson 2 · Describing shape ---- */
   {id:"t3u5-q02", lesson:"t3u5-l6", level:1, q:"A distribution has its peak on the left and a long tail stretching to the right. What is it called?", options:[
     {t:"Skewed right", ok:true, why:"Skew is named after the long tail. If the tail is on the right, the distribution is skewed right (positive skew)."},
     {t:"Skewed left (negatively skewed)", why:"The peak is on the left, but skew is named after the tail, and the tail is on the right."},
     {t:"Symmetric", why:"In a symmetric distribution, the two halves match. Here there’s a long tail on one side only."},
     {t:"Bimodal", why:"Bimodal means that there are two peaks. This distribution has one peak and a long tail."}
   ]},
   {id:"t3u5-q03", lesson:"t3u5-l6", level:2, q:"Which variable is most likely to be skewed right?", options:[
     {t:"The time customers spend on hold before a help line answers", ok:true, why:"Waiting times can’t be negative. Most of them are short, and a few are very long, so there’s a long tail on the right."},
     {t:"Scores on a very easy quiz", why:"Most people score near the maximum on an easy quiz. The few low scores make a tail on the left."},
     {t:"Heights of adult men in one country", why:"The heights of one sex are roughly symmetric."},
     {t:"The last digit of randomly chosen phone numbers", why:"Each digit from 0 to 9 is about equally likely. That gives a flat (uniform) shape, not a skewed one."}
   ]},
   {id:"t3u5-q04", lesson:"t3u5-l6", level:2, q:"In a right-skewed distribution, which is usually true?", options:[
     {t:"The mean is greater than the median.", ok:true, why:"The long tail on the right pulls the mean up. The median depends only on the order, so it stays closer to most of the data. OpenStax notes that this is usual, but not guaranteed."},
     {t:"The median is greater than the mean.", why:"You’d usually see this with left skew."},
     {t:"The mean and median are always exactly equal.", why:"The mean and the median are roughly equal when the data are symmetric. Skew separates them."},
     {t:"The mode is always the largest of the three.", why:"In right-skewed data, the mode is usually the smallest of the three. It’s at the peak on the left."}
   ]},
   {id:"t3u5-q05", lesson:"t3u5-l6", level:3, q:"Lucía’s histogram of the ages of everyone attending a community festival shows two clear peaks, one around age 8 and one around age 38. What is the most likely explanation?", options:[
     {t:"The crowd mixes two groups, such as children and parents.", ok:true, why:"Two peaks often mean that two groups are mixed together. Children and the adults who bring them would be a natural explanation, and Lucía can check it."},
     {t:"The ages must have been entered wrongly.", why:"Two peaks are common in real data. They don’t point to an error, but they do tell you something about who was there."},
     {t:"The distribution is skewed right.", why:"A skewed distribution has one peak with a long tail. This one has two separate peaks, so it’s bimodal."},
     {t:"The mean age, about 23, describes a typical attendee well.", why:"When there are two peaks, very few people may be near the mean. It’s better to describe both groups."}
   ]},
   {id:"t3u5-q08", lesson:"t3u5-l6", level:3, q:"In a survey of household sizes, one entry is 47 people; every other entry is between 1 and 9. Lucía checks the original form and finds it is real: a care home was recorded as one household. What should her report do?", options:[
     {t:"Keep it, describe it separately or say clearly how it was handled, and use summaries that it doesn’t change much", ok:true, why:"The care home is real, so deleting it would hide a true case. It may belong in a separate group. Either way, the report should say what Lucía did, and the median is better for a typical household."},
     {t:"Delete it without comment, because it would distort the mean", why:"Lucía would be deleting a real value, and her readers wouldn’t know about it."},
     {t:"Replace it with the median household size", why:"47 is the real value. If Lucía invents another one, she only hides the problem."},
     {t:"Keep it and report only the mean household size", why:"The 47 would pull the mean up, so a typical household would look bigger than it is. The median describes it better."}
   ]},
   {id:"t3u5-q49", lesson:"t3u5-l6", level:2, q:"In a data set, the mean is 42 and the median is 30. Without seeing the data, which shape is most likely?", options:[
     {t:"Skewed right", ok:true, why:"The mean is well above the median, and that’s the usual sign of a long tail on the right. It’s a clue but not proof, so check with a picture."},
     {t:"Skewed left", why:"With left skew, the mean is usually below the median. Here it’s above."},
     {t:"Symmetric", why:"When data are symmetric, the mean and median are close. Here they’re 12 apart, which is a lot."},
     {t:"It is impossible for the mean to be above the median", why:"You’ll see this very often. One long tail of large values is enough to pull the mean above the median."}
   ]},
   /* ---- Lesson 3 · Spread ---- */
   {id:"t3u5-q10", lesson:"t3u5-l2", level:1, q:"What is the range of 7, 3, 12, 9, 5?", options:[
     {t:"9", ok:true, why:"Take the largest value minus the smallest: 12 − 3 = 9."},
     {t:"12", why:"12 is the largest value. Now subtract the smallest one (3)."},
     {t:"7", why:"7 is the median. The range is 12 − 3."},
     {t:"36", why:"You added up all the values. The range is the largest value minus the smallest."}
   ]},
   {id:"t3u5-q11", lesson:"t3u5-l2", level:2, q:"Every value in a data set is converted from meters to centimeters (multiplied by 100). What happens to the standard deviation?", options:[
     {t:"It is multiplied by 100.", ok:true, why:"When you multiply every value by 100, every distance from the mean is multiplied by 100 too. So the SD is also 100 times as big."},
     {t:"It stays the same.", why:"The SD stays the same when you add a number to every value. When you multiply, the distances between the values get bigger."},
     {t:"It increases by 100.", why:"The SD is multiplied by a number. It doesn’t go up by a fixed amount."},
     {t:"It is multiplied by 10,000.", why:"The variance is multiplied by 10,000, because it’s the square of the SD. The SD itself is multiplied by 100."}
   ]},
   {id:"t3u5-q13", lesson:"t3u5-l2", level:2, q:"What is the sample standard deviation of 4, 4, 4, 4, 4?", options:[
     {t:"0", ok:true, why:"Every value is equal to the mean, so every deviation is 0. This is the only way that an SD can be 0."},
     {t:"4", why:"4 is the mean. The SD measures the spread around it, and here there isn’t any."},
     {t:"1", why:"All the values are the same, so there’s no spread at all. The SD can’t be 1."},
     {t:"It can’t be calculated.", why:"You can calculate it. All deviations are 0, so the SD is 0. (You can’t calculate the sample SD of a single value, though.)"}
   ]},
   {id:"t3u5-q17", lesson:"t3u5-l2", level:1, q:"When should you use the population standard deviation (dividing by n, STDEV.P) rather than the sample SD (dividing by n − 1, STDEV.S)?", options:[
     {t:"When your data include every member of the group you want to describe", ok:true, why:"If you have the whole population, there’s nothing to estimate, so you divide by n. If you use a sample to describe a bigger group, divide by n − 1."},
     {t:"Whenever the data are skewed", why:"Skew helps you decide which summary fits the data. It doesn’t tell you whether to divide by n or n − 1."},
     {t:"Whenever you have more than 30 values", why:"What matters is whether you have a sample or the whole population. There’s no cut-off for the size."},
     {t:"Never: the population SD is always wrong.", why:"The population SD is correct when you really have the whole population, for example every employee of a small firm."}
   ]},
   {id:"t3u5-q50", lesson:"t3u5-l2", level:2, q:"Ana works out the deviations from the mean for 4, 6, 8, 10 (mean 7) and adds them up. She gets 0. What has she found?", options:[
     {t:"Deviations always add to zero, which is why the SD squares them first", ok:true, why:"The values above the mean always balance the ones below it. When you square the deviations, none of them is negative, so they can’t cancel out."},
     {t:"The SD of these values is 0", why:"The four values are different, so the SD can’t be 0. The deviations only cancel out because some of them are negative."},
     {t:"She made an arithmetic mistake", why:"Ana’s calculation is right: −3, −1, +1 and +3 add up to 0. This happens with every data set."},
     {t:"The data have no spread", why:"The values go from 4 to 10, so there is spread. If you add deviations without squaring them, you always get 0."}
   ]},
   {id:"t3u5-q51", lesson:"t3u5-l2", level:2, q:"Which spreadsheet formula gives the **sample** standard deviation of the values in B2:B30?", options:[
     {t:"`=STDEV.S(B2:B30)`", ok:true, why:"STDEV.S divides by n − 1, so it gives the sample SD. The older function STDEV does the same."},
     {t:"`=STDEV.P(B2:B30)`", why:"STDEV.P divides by n. It gives the population SD, which you use when you have every member of the group."},
     {t:"`=MAX(B2:B30)-MIN(B2:B30)`", why:"With this formula, you get the range, not the SD."},
     {t:"`=AVERAGE(B2:B30)`", why:"AVERAGE gives you the mean, which is the center. The SD measures the spread around it."}
   ]},
   /* ---- Lesson 4 · The normal curve ---- */
   {id:"t3u5-q06", lesson:"t3u5-l7", level:2, q:"Exam scores are roughly normal with mean 60 and SD 12. About what percentage of students scored between 48 and 72?", options:[
     {t:"About 68%", ok:true, why:"48 is 1 SD below the mean and 72 is 1 SD above it (60 ± 12). In roughly normal data, about 68% of the values are within 1 SD."},
     {t:"About 95%", why:"About 95% of students are within 2 SD of the mean. Here that would be from 36 to 84."},
     {t:"About 50%", why:"50% of the values are below the mean. The interval from 48 to 72 covers ±1 SD, so it holds about 68%."},
     {t:"About 99.7%", why:"About 99.7% of students are within 3 SD of the mean. Here that would be from 24 to 96."}
   ]},
   {id:"t3u5-q16", lesson:"t3u5-l7", level:2, q:"Ten people report the hours they spent on a hobby last week. The mean is 6 hours and the SD is 9 hours. What does this suggest?", options:[
     {t:"The data are probably strongly skewed right.", ok:true, why:"A few people probably spent many hours on their hobby. Hours can’t be negative, but mean − SD is −3. When data can’t go below zero and the SD is larger than the mean, there’s probably a long tail on the right."},
     {t:"There’s an error, because an SD can’t be bigger than the mean.", why:"An SD can be bigger than the mean. The SD measures spread, and that can be large when the values are very uneven."},
     {t:"Most people spent between −3 and 15 hours.", why:"Nobody can spend negative hours on a hobby. Mean ± SD is the wrong summary for strongly skewed data."},
     {t:"The data are roughly normal.", why:"Normal data with a mean of 6 and an SD of 9 would include many negative values. Nobody can have negative hours."}
   ]},
   {id:"t3u5-q52", lesson:"t3u5-l7", level:2, q:"Bottle volumes are roughly normal with mean 500 ml and SD 2 ml. About what share of bottles hold less than 496 ml?", options:[
     {t:"About 2.5%", ok:true, why:"496 ml is 2 SDs below the mean. About 95% of bottles are within 2 SDs, so 5% are outside. Half of those are below, which is 2.5%."},
     {t:"About 5%", why:"5% of bottles are outside 2 SDs on both sides together. Only half of them hold less than 496 ml."},
     {t:"About 16%", why:"16% of bottles are more than 1 SD below the mean (under 498 ml). 496 ml is 2 SDs below."},
     {t:"About 47.5%", why:"47.5% of bottles hold between 496 and 500 ml. The question asks about those below 496."}
   ]},
   {id:"t3u5-q53", lesson:"t3u5-l7", level:1, q:"Which two numbers describe a normal distribution completely?", options:[
     {t:"Its mean and its standard deviation", ok:true, why:"The mean tells you where the center of the bell is, and the SD tells you how wide it is."},
     {t:"Its median and its range", why:"A normal curve has no smallest or largest value, so it doesn’t have a range."},
     {t:"Its mode and the number of values in it", why:"The curve is a model and not a list of values, so you can’t count them. The mean and the SD decide its shape."},
     {t:"Its mean alone", why:"The mean tells you where the center is. But two bells with the same center can be narrow or wide, so you also need the SD."}
   ]},
   {id:"t3u5-q54", lesson:"t3u5-l7", level:3, q:"Kenji counts how many of his 50 values are within 1 SD of the mean: 44 of them (88%). What is the most likely reason it isn’t close to 68%?", options:[
     {t:"The data are not roughly normal, for example skewed with a few far values", ok:true, why:"The 68% rule works only for bell-shaped data. If most values are close together and a few are far away, the SD gets big. Then far more than 68% of the values are within 1 SD."},
     {t:"He must have used the wrong formula", why:"Kenji may have counted correctly. The rule doesn’t fit every shape of data."},
     {t:"50 values are too few to count", why:"With 50 values, you can see if about two thirds are within 1 SD. The shape of the data is the problem."},
     {t:"The rule only works for data in centimeters", why:"The rule works in any units, but it doesn’t work for every shape."}
   ]},
   {id:"t3u5-q55", lesson:"t3u5-l7", level:2, q:"Test scores are roughly normal with mean 70 and SD 5. About what share of students scored between 70 and 80?", options:[
     {t:"About 47.5%", ok:true, why:"80 is 2 SDs above the mean. About 95% of students are within 2 SDs, and half of them are on the upper side: 47.5%."},
     {t:"About 95%", why:"About 95% of students scored between 60 and 80, on both sides of the mean. From 70 to 80, you have only the upper half."},
     {t:"About 34%", why:"About 34% of students scored between 70 and 75, which is 1 SD. 80 is 2 SDs above the mean."},
     {t:"About 2.5%", why:"About 2.5% of students scored **above** 80. The question asks about scores from 70 to 80."}
   ]},
   /* ---- Lesson 5 · Percentiles and quartiles ---- */
   {id:"t3u5-q19", lesson:"t3u5-l3", level:1, q:"Which percentile is the same as the median?", options:[
     {t:"The 50th percentile", ok:true, why:"Half of the data are at or below the median, so it’s the 50th percentile. It’s also called Q2."},
     {t:"The 25th percentile", why:"The 25th percentile is Q1, the first quartile."},
     {t:"The 75th percentile", why:"The 75th percentile is Q3, the third quartile."},
     {t:"The 100th percentile", why:"The 100th percentile is the maximum."}
   ]},
   {id:"t3u5-q20", lesson:"t3u5-l3", level:2, q:"Using the textbook method, what are Q1 and Q3 of 2, 4, 5, 7, 9, 11, 12, 15?", options:[
     {t:"Q1 = 4.5, Q3 = 11.5", ok:true, why:"The 8 values split into two halves: 2, 4, 5, 7 and 9, 11, 12, 15. Their medians are (4 + 5) ÷ 2 = 4.5 and (11 + 12) ÷ 2 = 11.5."},
     {t:"Q1 = 4, Q3 = 12", why:"Each half has four values, so its median is the average of the middle two. That gives 4.5 and 11.5."},
     {t:"Q1 = 5, Q3 = 11", why:"You took one single value from each half. Take the average of the middle two values in each half."},
     {t:"Q1 = 7, Q3 = 9", why:"7 and 9 are the middle two values of the whole set. Their average, 8, is the median."}
   ]},
   {id:"t3u5-q22", lesson:"t3u5-l3", level:3, q:"Ana and Tomás calculate Q1 for the same 8 values. Ana uses QUARTILE.INC and gets 62.25; Tomás uses QUARTILE.EXC and gets 60.75. What should they conclude?", options:[
     {t:"Both are right; they should pick one method, say which, and use it every time.", ok:true, why:"The two functions use different standard methods when Q1 falls between two values. You see the difference most in small data sets."},
     {t:"One of them typed the data wrongly.", why:"Ana and Tomás can have the same data and still get different answers, because the two functions use different methods."},
     {t:"QUARTILE.EXC is broken and should never be used.", why:"QUARTILE.EXC is a standard method too. It only refuses percentiles that are too close to the ends of a small list."},
     {t:"They should average the two results and report that number as the one true quartile.", why:"A small list doesn’t have one “true” quartile. If they average the two results, they just make up another method. It’s better to say which one they used."}
   ]},
   {id:"t3u5-q26", lesson:"t3u5-l3", level:3, q:"Sione is told a reaction time is “at the 30th percentile” and that lower times are better. What does this mean?", options:[
     {t:"It was quicker than about 70% of the group.", ok:true, why:"About 30% of the times are at or below this one. Lower times are better here, so about 70% of the group were slower."},
     {t:"The time was 30% slower than average.", why:"A percentile is a position in the group. It doesn’t say how many percent a time is above or below the mean."},
     {t:"The person was slower than about 70% of the group.", why:"About 70% of the group had higher times, so they were slower than this person."},
     {t:"It was 30 milliseconds.", why:"A percentile is a rank in the group. It doesn’t tell you the time itself."}
   ]},
   {id:"t3u5-q27", lesson:"t3u5-l3", level:2, q:"`=PERCENTILE.EXC(A2:A11,0.95)` shows an error for a list of 10 values, but `=PERCENTILE.INC(A2:A11,0.95)` gives a number. Why?", options:[
     {t:"The exclusive method can’t reach that close to the end of a short list", ok:true, why:"For 10 values, the exclusive method would need a position after the last value, so it shows an error. The inclusive method always stays inside the list."},
     {t:"The data must contain text", why:"If the data contained text, both functions would have the same problem. The two methods are different."},
     {t:"Percentiles above 90 can never be calculated", why:"PERCENTILE.INC can calculate it. Only the exclusive method needs more data for extreme percentiles."},
     {t:"The percentile must be written as 95, not 0.95", why:"Both functions take a decimal from 0 to 1, so 0.95 is right."}
   ]},
   {id:"t3u5-q56", lesson:"t3u5-l3", level:2, q:"Five friends’ step counts yesterday were 3,000, 5,000, 6,000, 8,000 and 12,000. What is the percentile rank of 8,000?", options:[
     {t:"80%", ok:true, why:"Four of the five values are at or below 8,000: 3,000, 5,000, 6,000 and 8,000. 4 ÷ 5 = 0.8, or 80%."},
     {t:"60%", why:"You counted only the values **below** 8,000. A percentile rank includes the value itself."},
     {t:"8%", why:"You divided the value by 1,000. A percentile rank tells you what share of the group is at or below the value."},
     {t:"4%", why:"You counted 4 values correctly. Now divide by the 5 friends and multiply by 100."}
   ]},
   /* ---- Lesson 6 · Boxplots ---- */
   {id:"t3u5-q21", lesson:"t3u5-l8", level:2, q:"Q1 = 12 and Q3 = 20. Which value would a 1.5 × IQR boxplot draw as a separate point?", options:[
     {t:"33", ok:true, why:"The IQR is 8, and 1.5 × 8 = 12, so the fences are 0 and 32. 33 is above the upper fence."},
     {t:"31", why:"The upper fence is 32, and 31 is below it, so the whisker would reach this value."},
     {t:"1", why:"The lower fence is 12 − 12 = 0, so 1 is still inside it."},
     {t:"28", why:"The fences are 0 and 32, so 28 is well inside them."}
   ]},
   {id:"t3u5-q23", lesson:"t3u5-l8", level:2, q:"In a boxplot that marks outliers, where does the upper whisker end?", options:[
     {t:"At the largest value still inside the upper fence", ok:true, why:"The fence is at Q3 + 1.5 × IQR. The whisker goes to the most extreme value inside it, and the boxplot shows values beyond it as points."},
     {t:"Exactly at the upper fence itself, at Q3 + 1.5 × IQR", why:"You usually don’t see the fence in the chart. The whisker stops at a real data value inside it."},
     {t:"Always at the maximum", why:"The whisker only ends there in the simpler style without outlier points, or when no value is beyond the fence."},
     {t:"At the 90th percentile", why:"Some charts do it in other ways, but the standard (Tukey-style) boxplot uses the fences."}
   ]},
   {id:"t3u5-q24", lesson:"t3u5-l8", level:3, q:"Fatima analyzes 20,000 sensor readings that look roughly normal. Her boxplot flags about 140 points as outliers. What’s the most sensible interpretation?", options:[
     {t:"That’s about what the rule flags by chance in normal data.", ok:true, why:"For normal data, the 1.5 × IQR fences are near ±2.7 SD, and about 0.7% of the values are beyond them: 0.007 × 20,000 = 140. Most of these points are probably ordinary, but Fatima should look into any that are far beyond the fences."},
     {t:"All 140 are errors and should be deleted.", why:"The rule only shows you which values to check. In large data sets, it flags many values that are real."},
     {t:"The data can’t be normal, because normal data have no outliers.", why:"Normal data have tails too, so some values will always be beyond the fences."},
     {t:"She should switch to a method that flags nothing.", why:"If Fatima hides the flags, she learns nothing. She needs to understand what they mean."}
   ]},
   {id:"t3u5-q25", lesson:"t3u5-l8", level:1, q:"Which five values make up the five-number summary?", options:[
     {t:"Minimum, Q1, median, Q3, maximum", ok:true, why:"A boxplot is built from these five values."},
     {t:"Mean, median, mode, range, SD", why:"These are other summaries of center and spread. They aren’t part of the five-number summary."},
     {t:"Q1, Q2, Q3, IQR, mean", why:"The IQR and the mean don’t belong to it, but the minimum and the maximum do."},
     {t:"The five most common values", why:"The five-number summary is about positions in the sorted data, not about how often a value appears."}
   ]},
   {id:"t3u5-q57", lesson:"t3u5-l8", level:2, q:"A boxplot of 30 test scores has a long upper whisker and a short lower one, and the median line is near the bottom of the box. What does that suggest?", options:[
     {t:"The scores are skewed right", ok:true, why:"The upper part of the plot is stretched out. So most scores are close together lower down, and a few high ones make a long tail."},
     {t:"The scores are skewed left", why:"Left skew stretches the **lower** part of the plot. Here the upper part is longer."},
     {t:"The scores are symmetric", why:"If the data were symmetric, the two halves of the box and the two whiskers would be roughly balanced."},
     {t:"There are two peaks", why:"You can’t see two peaks in a boxplot. When its parts are uneven, that shows skew."}
   ]},
   {id:"t3u5-q58", lesson:"t3u5-l8", level:2, q:"A data set has Q1 = 40 and Q3 = 60. Which value is beyond the **lower** fence?", options:[
     {t:"8", ok:true, why:"The IQR is 20, and 1.5 × 20 = 30. The lower fence is 40 − 30 = 10, and 8 is below it."},
     {t:"12", why:"The lower fence is 10, and 12 is above it, so this value is inside."},
     {t:"25", why:"The fences are 10 and 90, so 25 is well inside them."},
     {t:"88", why:"The upper fence is 60 + 30 = 90, and 88 is below it, so this value is inside."}
   ]},
   /* ---- Lesson 7 · Choosing a summary ---- */
   {id:"t3u5-q12", lesson:"t3u5-l9", level:1, q:"Which pair of summaries is most robust to a few extreme values?", options:[
     {t:"Median and interquartile range", ok:true, why:"Both depend on the order of the values, not on their sizes, so extreme values hardly affect them."},
     {t:"Mean and standard deviation, which use every value", why:"Both use the size of every value, so one extreme value can change them a lot."},
     {t:"Mean and range", why:"Extreme values affect both of them. The range even depends entirely on the two most extreme values."},
     {t:"Range and standard deviation", why:"Extreme values change both of these a lot."}
   ]},
   {id:"t3u5-q14", lesson:"t3u5-l9", level:3, q:"A housing report gives the mean house price in a city with its standard deviation. A few mansions sold that year for many times the typical price. What would describe a typical house better?", options:[
     {t:"The median price with the interquartile range", ok:true, why:"House prices are right-skewed, and the mansions push up the mean and SD. The median describes the typical house, and the IQR describes the middle half of the market."},
     {t:"The mean with a larger number of decimal places", why:"The mansions still pull the mean up, and more decimals don’t change that."},
     {t:"The range", why:"The range depends only on the cheapest house and the most expensive mansion, so extreme prices affect it even more."},
     {t:"The mode price", why:"Almost every house has a different price, so the mode rarely tells you anything useful."}
   ]},
   {id:"t3u5-q15", lesson:"t3u5-l9", level:3, q:"Mei runs a community survey. She says: “Our survey had 50 people last year and 500 this year. So the standard deviation of ages should be much smaller this year.” Is she right?", options:[
     {t:"No. The SD measures how varied people are, not how many were asked.", ok:true, why:"When Mei asks more people, they don’t become more alike, so the SD stays about the same. With more people, the uncertainty in the mean gets smaller. This uncertainty is called the standard error."},
     {t:"Yes. The SD always falls as the sample size grows.", why:"You’re thinking of the standard error. The SD of ages stays about the same if the people are similar."},
     {t:"Yes, because dividing by n − 1 makes a bigger difference with large samples.", why:"The n − 1 correction matters more in small samples, and even there the change is small."},
     {t:"No, because the SD always grows with sample size.", why:"The SD doesn’t keep growing either. (The range does tend to grow when you have more data.)"}
   ]},
   {id:"t3u5-q18", lesson:"t3u5-l9", level:2, q:"Before one extreme value is removed, a data set has range 37 and IQR 7. After removing it, which pair of results is most plausible?", options:[
     {t:"Range 18, IQR 6", ok:true, why:"The range depends on the extreme value, so it gets much smaller. The IQR depends on the middle half, so it hardly moves. (These numbers come from the clinic data.)"},
     {t:"Range 37, IQR 3", why:"If you remove the most extreme value, the range has to change. The IQR is robust, so it shouldn’t fall to less than half."},
     {t:"Range 36, IQR 18", why:"One extreme value can’t make the IQR jump like that when it’s removed. And the range would fall by more than one."},
     {t:"Range and IQR both unchanged", why:"The range depends directly on the most extreme value, so it has to change."}
   ]},
   {id:"t3u5-q59", lesson:"t3u5-l9", level:2, q:"Ten judges score a performance. The competition uses a trimmed mean that drops the highest and lowest score. Why?", options:[
     {t:"So one very generous or very harsh judge can’t move the result much", ok:true, why:"Without the highest and lowest score, one unusual judge can’t change the result much. The other eight scores still count."},
     {t:"To make the arithmetic easier", why:"The calculation doesn’t get much easier with two fewer scores. The rule is there to limit the effect of extreme scores."},
     {t:"Because the highest and the lowest scores are always mistakes by the judges", why:"The judges may really mean these scores. The trimmed mean only stops one judge from deciding the result."},
     {t:"To make the score higher", why:"When you drop both ends, the result can go up or down. It gets steadier, not higher."}
   ]},
   {id:"t3u5-q60", lesson:"t3u5-l9", level:3, q:"A village plans its water supply and needs the total use of its 400 households. Use per household is strongly skewed right. Which summary should the planners use?", options:[
     {t:"The mean, because mean × number of households gives the total", ok:true, why:"For a total, the households that use a lot of water matter, and the mean includes them. With the median, the planners would expect too little."},
     {t:"The median, because the data are skewed", why:"The median is good for a question about a typical household. If you use it for a total, you leave out the effect of the big users."},
     {t:"The IQR", why:"The IQR tells you about the spread, not the center, so you can’t get a total from it."},
     {t:"The mode", why:"The most common amount tells you nothing about the total."}
   ]},
   /* ---- Lesson 8 · z-scores ---- */
   {id:"t3u5-q28", lesson:"t3u5-l4", level:1, q:"What does a z-score of −2 mean?", options:[
     {t:"The value is 2 standard deviations below the mean.", ok:true, why:"The minus sign tells you that the value is below the mean. The 2 tells you how many SDs away it is."},
     {t:"The value is 2 units of measurement, such as 2 cm, below the mean.", why:"A z-score measures the distance in standard deviations, not in the original units."},
     {t:"The value is negative.", why:"The value itself can be positive. The minus sign tells you on which side of the mean it is."},
     {t:"The value is 2% below the mean.", why:"A z-score isn’t a percentage, so −2 doesn’t mean 2% here."}
   ]},
   {id:"t3u5-q29", lesson:"t3u5-l4", level:2, q:"Times for a puzzle have mean 120 seconds and SD 15 seconds. What is the z-score of a time of 90 seconds?", options:[
     {t:"−2", ok:true, why:"(90 − 120) ÷ 15 = −30 ÷ 15 = −2. The time is 2 SDs below the mean, so it’s faster."},
     {t:"2", why:"90 seconds is below the mean, so the z-score is negative."},
     {t:"−30", why:"−30 is the difference in seconds. Now divide it by the SD."},
     {t:"6", why:"You divided 90 by 15. Subtract the mean first."}
   ]},
   {id:"t3u5-q30", lesson:"t3u5-l4", level:2, q:"Test A has mean 500 and SD 100; Test B has mean 25 and SD 5. Priya scored 650 on A and 33 on B. On which did she do better relative to other test-takers?", options:[
     {t:"Test B: z = 1.6, compared with z = 1.5 on Test A", ok:true, why:"On Test A, Priya’s z-score is (650 − 500) ÷ 100 = 1.5. On Test B, it’s (33 − 25) ÷ 5 = 1.6, which is slightly higher."},
     {t:"Test A, because 650 is a much bigger number", why:"The two tests use different scales, so you can’t compare the raw scores directly."},
     {t:"Test A: z = 1.6, compared with z = 1.5 on Test B", why:"You swapped the two results. Test A gives 150 ÷ 100 = 1.5, and Test B gives 8 ÷ 5 = 1.6."},
     {t:"Exactly equal on both", why:"The z-scores are close (1.5 and 1.6), but they aren’t equal."}
   ]},
   {id:"t3u5-q31", lesson:"t3u5-l4", level:3, q:"In the clinic data (mean 13.1, SD 9.0), the 41-minute wait has z ≈ 3.1 and the 4-minute wait has z ≈ −1.0. Why are these two z-scores so different in size, although both are the most extreme values?", options:[
     {t:"The waits are skewed right: a long tail allows big positive z-scores, and the floor at zero stops big negative ones", ok:true, why:"In skewed data, the same z-score means different things on the two sides of the mean. Percentiles describe a position better here."},
     {t:"One of the z-scores must be miscalculated", why:"Both calculations are right: (41 − 13.1) ÷ 9.0 ≈ 3.1 and (4 − 13.1) ÷ 9.0 ≈ −1.0."},
     {t:"Negative z-scores are always smaller", why:"When data are symmetric, you find large negative z-scores as often as large positive ones."},
     {t:"The SD was calculated with the wrong function", why:"You’d see the same pattern with either SD. The reason is the shape of the data."}
   ]},
   {id:"t3u5-q32", lesson:"t3u5-l4", level:2, q:"Weights in a group have mean 70 kg and SD 12 kg. What weight has z = 0.5?", options:[
     {t:"76 kg", ok:true, why:"Start at the mean and add z × SD: 70 + 0.5 × 12 = 76 kg."},
     {t:"70.5 kg", why:"You added 0.5 kg, but you need to add half a standard deviation."},
     {t:"64 kg", why:"64 kg is half an SD below the mean, but z = 0.5 is above it."},
     {t:"82 kg", why:"82 kg is one full SD above the mean, so its z-score is 1."}
   ]},
   {id:"t3u5-q36", lesson:"t3u5-l4", level:1, q:"In the formula `=(A2-$D$1)/$D$2`, filled down a column to calculate z-scores, why do D1 and D2 have $ signs?", options:[
     {t:"So every row keeps using the same mean (D1) and SD (D2) while A2 changes to A3, A4…", ok:true, why:"When you fill the formula down, references with $ stay the same. A2 has no $, so it changes in each new row."},
     {t:"To show that the values are in a currency", why:"In a formula, $ marks an absolute reference. It has nothing to do with money."},
     {t:"To make the result positive", why:"The $ doesn’t change whether the result is positive or negative."},
     {t:"Because z-scores are always calculated in cell D", why:"The mean and SD could be in any cells. The $ signs lock the references wherever they are."}
   ]},
   /* ---- Lesson 9 · Comparing groups ---- */
   {id:"t3u5-q33", lesson:"t3u5-l10", level:3, q:"Two clinics report waiting times. Clinic North: median 12 minutes, IQR 6, mean 18, SD 20 (a few very long waits). Clinic South: median 15, IQR 7, mean 15.5, SD 5. Which comparison is fairest?", options:[
     {t:"North’s typical wait is shorter, but it has some very long waits.", ok:true, why:"The medians are 12 and 15, so a typical wait is shorter at North. A few very long waits push up North’s mean and SD, so it’s fairer to compare the medians and report the long waits separately."},
     {t:"South is faster, because its mean is lower.", why:"A few long waits pull North’s mean up. The typical (median) wait is shorter at North."},
     {t:"North is four times as variable, because its SD is four times larger.", why:"North’s SD is large mostly because of a few long waits. The IQRs (6 and 7) show that the middle halves are about equally spread out."},
     {t:"The clinics can’t be compared because they have different shapes.", why:"You can compare groups with different shapes. Use the medians and IQRs, and describe the tail."}
   ]},
   {id:"t3u5-q34", lesson:"t3u5-l10", level:3, q:"Suppose a report finds that students at schools with breakfast clubs score higher, on average, than students at schools without. What’s the most careful conclusion from this comparison alone?", options:[
     {t:"Other differences between the schools could explain it.", ok:true, why:"The schools could also differ in funding or in the students’ backgrounds, and such confounders could affect both the breakfast clubs and the scores. To show a cause, you need a design that rules them out."},
     {t:"Breakfast clubs raise test scores.", why:"This sentence names a cause, and the comparison alone can’t support that."},
     {t:"Breakfast clubs make no difference.", why:"The data don’t show this either. They show a difference, but not where it comes from."},
     {t:"The difference between the schools must be due to chance.", why:"Part of the difference might be chance, but you’d need an inferential test to find out. And chance isn’t the only other explanation."}
   ]},
   {id:"t3u5-q35", lesson:"t3u5-l10", level:2, q:"Why should you put side-by-side boxplots on the same scale?", options:[
     {t:"So differences you see reflect the data, not different axes", ok:true, why:"You can only compare two groups by eye when both are drawn on the same axis."},
     {t:"Because boxplot software requires a shared scale to draw them", why:"Software can also draw two separate axes, but then the comparison can mislead people."},
     {t:"So both boxes are the same size", why:"If the data are different, the boxes should be different too. On a shared scale, you can see that."},
     {t:"To hide outliers", why:"You can still see all the outliers on a shared scale. It also shows the differences between the groups fairly."}
   ]},
   {id:"t3u5-q61", lesson:"t3u5-l10", level:2, q:"Two groups of 12 have medians of 5 and 8.5 days. In the slower group, 10 of the 12 values are above the faster group’s median. What does that count show?", options:[
     {t:"A clear difference, with some overlap between the groups", ok:true, why:"Most of the slower group is above the faster group’s typical value. But 2 of the 12 values aren’t, so the groups overlap."},
     {t:"Every value in the slower group is above every value in the faster group", why:"Only 10 of the 12 values are above the other group’s median. And you don’t know anything about the faster group’s highest values from this count."},
     {t:"The difference is caused by the groups", why:"A count can describe a difference, but it can’t show the cause."},
     {t:"Nothing, because only means can compare groups", why:"You can compare groups fairly with medians and counts, especially when there are outliers."}
   ]},
   {id:"t3u5-q62", lesson:"t3u5-l10", level:3, q:"Clinic A’s waits have median 10 minutes and Clinic B’s 14. Clinic B serves an area with many older patients who need longer visits. What is the best conclusion?", options:[
     {t:"B’s typical wait is longer, but the patient mix may explain some or all of it", ok:true, why:"The patient mix is a possible confounder. It affects which clinic people use and also how long they wait. Compare similar patients before you blame the clinic."},
     {t:"Clinic B is worse run", why:"You’re making a claim about the cause here, but the patient mix could explain the difference."},
     {t:"The difference must be chance", why:"Part of the difference might be chance, but you’d need a test for that. The patient mix is another explanation."},
     {t:"The medians can’t be compared", why:"You can compare the medians. But be careful when you say what the difference means."}
   ]},
   {id:"t3u5-q63", lesson:"t3u5-l10", level:1, q:"When you compare two groups, which of these should you always report?", options:[
     {t:"The number of cases in each group", ok:true, why:"You can trust a difference between two groups of 600 much more than the same difference between two groups of 6."},
     {t:"Only the group with the higher center", why:"Readers can only compare the groups if they see the summaries of both."},
     {t:"Only the means, because they use every value", why:"When data are skewed or have outliers, it’s fairer to compare medians and IQRs."},
     {t:"The cause of the difference", why:"A description usually can’t show the cause. You can tell your readers that instead."}
   ]},
   /* ---- Lesson 10 · Scatterplots and r ---- */
   {id:"t3u5-q37", lesson:"t3u5-l5", level:1, q:"What range of values can Pearson’s r take?", options:[
     {t:"From −1 to +1", ok:true, why:"When r is +1 or −1, all the points are on a straight line. When r is 0, there’s no straight-line pattern."},
     {t:"From 0 to 1", why:"r can also be negative. That happens when one variable falls as the other rises."},
     {t:"From 0 to 100", why:"r isn’t a percentage, so it doesn’t go up to 100."},
     {t:"Any number", why:"r has limits. It can never be below −1 or above +1."}
   ]},
   {id:"t3u5-q38", lesson:"t3u5-l5", level:2, q:"For 6 cases, the sum of the products of the x and y z-scores is −4.0. What is r?", options:[
     {t:"−0.8", ok:true, why:"Divide the sum by n − 1: −4.0 ÷ 5 = −0.8. This is a strong negative linear relationship."},
     {t:"−0.67", why:"You divided by n = 6. Divide by n − 1 = 5."},
     {t:"0.8", why:"The sum is negative, so r is negative."},
     {t:"−4.0", why:"−4.0 is the sum of the products. r can’t be below −1."}
   ]},
   {id:"t3u5-q45", lesson:"t3u5-l5", level:1, q:"When describing a scatterplot, what does “form” mean?", options:[
     {t:"Whether the pattern is roughly a straight line, a curve, or clusters", ok:true, why:"Form means the overall shape of the pattern. You describe its direction and strength separately."},
     {t:"Whether the trend goes up or down", why:"Whether the trend goes up or down is called the direction."},
     {t:"How tightly the points follow the pattern", why:"How closely the points follow the pattern is called the strength."},
     {t:"The color and size of the dots", why:"The color and size of the dots belong to the style of the chart. They don’t tell you anything about the data."}
   ]},
   {id:"t3u5-q64", lesson:"t3u5-l5", level:2, q:"Which description fits a scatterplot of house size (x) against price (y) where the points rise from left to right in a fairly tight, straight band?", options:[
     {t:"Positive, linear and strong", ok:true, why:"The points rise, so the pattern is positive. The band is straight, so it’s linear, and it’s tight, so it’s strong."},
     {t:"Negative, linear and strong", why:"When points rise from left to right, the direction is positive."},
     {t:"Positive, curved and weak", why:"The band is straight, so the pattern is linear. And because the band is tight, the pattern is strong."},
     {t:"No pattern", why:"The points make a tight band that rises, and that’s a clear pattern."}
   ]},
   {id:"t3u5-q65", lesson:"t3u5-l5", level:2, q:"For 6 cases, the z-score products add up to 2.5. What is r?", options:[
     {t:"0.5", ok:true, why:"Divide the sum by n − 1: 2.5 ÷ 5 = 0.5."},
     {t:"0.42", why:"You divided by n = 6. Divide by n − 1 = 5."},
     {t:"2.5", why:"2.5 is the sum of the products. r can never be above 1."},
     {t:"−0.5", why:"The sum is positive, so r is positive."}
   ]},
   {id:"t3u5-q66", lesson:"t3u5-l5", level:1, q:"What does r = −0.9 mean?", options:[
     {t:"A strong falling straight-line pattern: as x goes up, y tends to go down", ok:true, why:"The minus sign tells you that the pattern falls. The size, 0.9, is close to 1, so the pattern is strong."},
     {t:"A weak pattern, because the number is negative", why:"The sign tells you the direction, not the strength. A size of 0.9 is strong."},
     {t:"90% of the points are on a line", why:"r isn’t a percentage, and it doesn’t count points."},
     {t:"x causes y to fall", why:"r describes a pattern, but it can’t show a cause."}
   ]},
   /* ---- Lesson 11 · When r misleads ---- */
   {id:"t3u5-q39", lesson:"t3u5-l11", level:3, q:"Hana finds r = 0.9 between two variables measured on 12 stores. Her scatterplot shows 11 stores in a shapeless cloud and one very large store far up and to the right. What should she report?", options:[
     {t:"That one store creates the correlation: give r with and without it, and show the plot", ok:true, why:"Without the far point, there’s no pattern. A single case can create a high r, as in Anscombe’s set IV."},
     {t:"A strong relationship, because r = 0.9", why:"In the plot, the 11 other stores have no pattern. If Hana reports only r, nobody will see that."},
     {t:"Delete the large store and report only the new r", why:"If Hana deletes the store without saying so, she hides a real case. She should report both values and explain them."},
     {t:"That bigger stores cause the other variable to rise", why:"A correlation can’t show a cause, and this one depends on a single store."}
   ]},
   {id:"t3u5-q40", lesson:"t3u5-l11", level:2, q:"Which change leaves r exactly the same?", options:[
     {t:"Converting x from kilograms to pounds", ok:true, why:"r has no units. You can multiply all the values by a positive number or add a number to them, and r doesn’t change."},
     {t:"Adding one point far from the others", why:"One unusual point can change r dramatically."},
     {t:"Keeping only cases with x between 3 and 4", why:"If you keep only a narrow range of x, r usually gets smaller in size."},
     {t:"Replacing one value with a wrongly typed one", why:"If you change the data, r changes too, sometimes a lot."}
   ]},
   {id:"t3u5-q41", lesson:"t3u5-l11", level:1, q:"What is the main lesson of Anscombe’s quartet?", options:[
     {t:"Always plot the data: summaries can hide their shape.", ok:true, why:"Anscombe’s four data sets have the same means, variances and line, and r ≈ 0.82 in all of them. But their scatterplots look completely different, and you only notice that when you plot the data."},
     {t:"r is always wrong.", why:"r is calculated correctly for all four sets. But it can’t describe curves, outliers or a single point that decides the result."},
     {t:"Small data sets can’t have high correlations.", why:"Each of these sets has only 11 points, and r is still about 0.82."},
     {t:"Correlation proves causation when r is above 0.8.", why:"No value of r can prove a cause, however high it is."}
   ]},
   {id:"t3u5-q42", lesson:"t3u5-l11", level:3, q:"Suppose a blog reports, across 50 countries, r = 0.7 between the number of public libraries per person and life expectancy. What’s the best response?", options:[
     {t:"It’s a correlation; national wealth could drive both.", ok:true, why:"National wealth is a third variable that could plausibly raise both numbers. The data don’t show that libraries make anyone live longer, and a correlation between countries doesn’t describe single people."},
     {t:"Using a library more will make you live longer.", why:"The data compare countries. You can’t use them to say what will happen to one person, or what the cause is."},
     {t:"r = 0.7 means 70% of life expectancy is explained by libraries.", why:"r isn’t a percentage, and a correlation doesn’t explain anything."},
     {t:"With 50 countries the correlation must be a coincidence.", why:"Chance is only one possibility. It’s more likely that both numbers have a shared cause."}
   ]},
   {id:"t3u5-q43", lesson:"t3u5-l11", level:2, q:"Adding a single point to six well-behaved points changes r from 0.95 to −0.12. What should a report do?", options:[
     {t:"Show the plot and report r with and without the point.", ok:true, why:"Readers need to see that one case decides the result, and the report should say what is known about it. First check whether the point is an error or a real case. Then you can decide what to do with it."},
     {t:"Report only r = −0.12, because all data must be included.", why:"If the report doesn’t mention the point, nobody will know that it controls the result."},
     {t:"Report only r = 0.95 and delete the point without comment.", why:"If you delete the point without saying so, you hide a decision from your readers. The point might be real and important."},
     {t:"Average the two values of r.", why:"The average of 0.95 and −0.12 has no meaning. It doesn’t describe the data with the point or without it."}
   ]},
   {id:"t3u5-q44", lesson:"t3u5-l11", level:3, q:"Suppose that in a study of 200 adults, people who walk more have lower blood pressure (r = −0.4). Tomás says this proves walking lowers blood pressure. What is the strongest objection?", options:[
     {t:"Other factors, such as age, could affect both.", ok:true, why:"Age or overall health could affect both walking and blood pressure, and people with health problems may walk less. So a third variable or reverse causation could be behind the correlation. To show that walking lowers blood pressure, you’d need an experiment or careful control of these factors."},
     {t:"A negative r means there is no relationship.", why:"When r is negative, one variable tends to fall as the other rises. Here that’s a moderate relationship."},
     {t:"r = −0.4 is too small to mean anything.", why:"A moderate correlation in 200 people is worth looking at. The size isn’t the problem, but Tomás’s claim about the cause is."},
     {t:"r should be positive for a healthy relationship.", why:"The sign of r shows the direction. It doesn’t tell you if something is good or bad."}
   ]},
  ]
});
